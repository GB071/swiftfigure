// Independent correctness checks for the tax tools: US paycheck, UK take-home
// pay, UK property purchase taxes (SDLT / LBTT / LTT) and VAT.
//
// Expected values come from primary sources, NOT from src/formulas:
// - IRS Rev. Proc. 2025-32, s. 4.01 Tables 1-3 ("$X plus N% of the excess over
//   $T") and s. 4.14 standard deductions, https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
//   (fetched 2026-12-01; the tables are re-typed below as [over, base, rate]).
// - SSA 2026 contribution and benefit base $184,500, https://www.ssa.gov/oact/COLA/cbb.html
//   (max employee OASDI tax $11,439). Medicare 1.45%, Additional Medicare 0.9%
//   withheld over $200,000: IRS Topic 560 / Pub 15.
// - gov.uk "Rates and thresholds for employers 2026 to 2027" (fetched 2026-12-01):
//   PA 12,570; rUK bands 37,700 / 125,140; Scottish bands 3,967 / 16,956 /
//   31,092 / 62,430 / 125,140 at 19/20/21/42/45/48%; NI PT 12,570, UEL 50,270,
//   8% and 2%; student loan thresholds P1 26,900, P2 29,385, P4 33,795,
//   P5 25,000, PGL 21,000 at 9% / 6%.
// - gov.uk SDLT residential rates + worked examples (295,000 -> 4,750;
//   FTB 500,000 -> 10,000); higher rates guidance (300,000 -> 20,000, 40,000
//   minimum); non-resident guidance (Fifi, 700,000 FTB over the cap -> 39,000).
// - revenue.scot LBTT residential examples (135,000 -> 0; 235,000 -> 1,800;
//   875,000 -> 63,350), FTB max saving 600; ADS 8% from 5 Dec 2024, not below 40,000.
// - gov.wales LTT examples (main 280,000 -> 3,300; higher 260,000 -> 15,950).
// - gov.uk/vat-rates (20 / 5 / 0) and the HMRC VAT fraction (1/6 at 20%, 1/21 at 5%).
// Other figures are hand-calculated band by band in the comments.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import PaycheckCalculator from "@/calculators/financial/paycheck-calculator";
import UkTakeHomeCalculator from "@/calculators/financial/uk-take-home-pay-calculator";
import StampDutyCalculator from "@/calculators/financial/stamp-duty-calculator";
import VatCalculator from "@/calculators/business/vat-calculator";
import { federalIncomeTax, paycheck, paycheckProblem, annualFromHourly, type FilingStatus, type PaycheckInput } from "@/formulas/us-tax";
import { personalAllowance, ukTakeHome, takeHomeProblem, type TakeHomeInput } from "@/formulas/uk-tax";
import { propertyTax, propertyTaxProblem, type BuyerType, type Nation } from "@/formulas/property-tax-uk";
import { addVat, removeVat, vatFractionOfGross, vatProblem } from "@/formulas/vat";

const cents = (a: number, b: number) => expect(a).toBeCloseTo(b, 2); // money shown to the cent
const exact = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);

/* =================================================================== US */

// Rev. Proc. 2025-32 tables re-typed: [over, base tax at "over", rate].
const IRS: Record<FilingStatus, [number, number, number][]> = {
  mfj: [
    [0, 0, 0.1],
    [24800, 2480, 0.12],
    [100800, 11600, 0.22],
    [211400, 35932, 0.24],
    [403550, 82048, 0.32],
    [512450, 116896, 0.35],
    [768700, 206583.5, 0.37],
  ],
  hoh: [
    [0, 0, 0.1],
    [17700, 1770, 0.12],
    [67450, 7740, 0.22],
    [105700, 16155, 0.24],
    [201750, 39207, 0.32],
    [256200, 56631, 0.35],
    [640600, 191171, 0.37],
  ],
  single: [
    [0, 0, 0.1],
    [12400, 1240, 0.12],
    [50400, 5800, 0.22],
    [105700, 17966, 0.24],
    [201775, 41024, 0.32],
    [256225, 58448, 0.35],
    [640600, 192979.25, 0.37],
  ],
};
const STD: Record<FilingStatus, number> = { single: 16100, mfj: 32200, hoh: 24150 };

/** Tax from the IRS table form: base + rate x (taxable - over) for the last row with over < taxable. */
function irsTax(taxable: number, s: FilingStatus): number {
  if (taxable <= 0) return 0;
  let row = IRS[s][0];
  for (const r of IRS[s]) if (taxable > r[0]) row = r;
  return row[1] + row[2] * (taxable - row[0]);
}

/** Independent annual paycheck: returns the annual amounts. */
function refPaycheck(gross: number, s: FilingStatus, k401Pct: number, otherAnnual: number, statePct: number, limit = 24500) {
  const fica = gross - otherAnnual;
  const k = Math.min((gross * k401Pct) / 100, limit, fica);
  const itw = fica - k;
  const fed = irsTax(Math.max(0, itw - STD[s]), s);
  const ss = Math.min(fica, 184500) * 0.062;
  const med = fica * 0.0145 + Math.max(0, fica - 200000) * 0.009;
  const state = (itw * statePct) / 100;
  return { k, fed, ss, med, state, net: gross - k - otherAnnual - fed - ss - med - state };
}

const pin = (o: Partial<PaycheckInput>): PaycheckInput => ({
  annualGross: 75000,
  frequency: "biweekly",
  status: "single",
  retirementPct: 0,
  otherPreTaxPerPeriod: 0,
  stateRatePct: 0,
  ...o,
});

describe("US federal income tax 2026 vs Rev. Proc. 2025-32", () => {
  const statuses: FilingStatus[] = ["single", "mfj", "hoh"];
  it("matches the IRS table at every threshold, $1 below and $1 above, and mid-bracket", () => {
    for (const s of statuses)
      for (const [over] of IRS[s]) {
        for (const t of [over - 1, over, over + 1, over + 12345.67]) if (t >= 0) cents(federalIncomeTax(t, s), irsTax(t, s));
      }
  });
  it("zero and very large taxable income", () => {
    for (const s of statuses) {
      expect(federalIncomeTax(0, s)).toBe(0);
      cents(federalIncomeTax(10_000_000, s), irsTax(10_000_000, s));
    }
    // 10M single: 192,979.25 + 0.37 x 9,359,400 = 3,655,957.25
    cents(federalIncomeTax(10_000_000, "single"), 3655957.25);
  });
  it("standard deduction applied per status (income exactly at the deduction owes nothing)", () => {
    for (const s of statuses) {
      const r = paycheck(pin({ annualGross: STD[s], status: s }));
      expect(r.annual.federal).toBe(0);
      expect(r.marginalFederalPct).toBe(10); // next dollar is taxed
      const r2 = paycheck(pin({ annualGross: STD[s] - 1, status: s }));
      expect(r2.marginalFederalPct).toBe(0);
    }
  });
});

describe("US paycheck: full results vs independent calculation", () => {
  it("article default: $75k single biweekly, 5% 401(k), 4% state", () => {
    // taxable 71,250-16,100 = 55,150 -> 5,800 + 22% x 4,750 = 6,845
    const r = paycheck(pin({ retirementPct: 5, stateRatePct: 4 }));
    cents(r.annual.federal, 6845);
    cents(r.annual.socialSecurity, 4650);
    cents(r.annual.medicare, 1087.5);
    cents(r.annual.state, 2850);
    cents(r.annual.net, 55817.5);
    cents(r.perPeriod.net, 55817.5 / 26); // 2,146.83
    expect(r.marginalFederalPct).toBe(22);
    exact(r.marginalCombinedPct, 22 + 7.65 + 4);
  });

  it("article worked example: $60k, 6% 401(k), $100/paycheck Section 125, 5% state", () => {
    const r = paycheck(pin({ annualGross: 60000, retirementPct: 6, otherPreTaxPerPeriod: 100, stateRatePct: 5 }));
    cents(r.annual.socialSecurity, 3558.8);
    cents(r.annual.medicare, 832.3);
    cents(r.taxableIncome, 37700);
    cents(r.annual.federal, 4276);
    cents(r.annual.state, 2690);
    cents(r.annual.net, 42442.9);
    cents(r.perPeriod.net, 1632.42);
  });

  it("HoH $120k weekly, 10% 401(k), $50/week Section 125, 3% state", () => {
    // fica 117,400; 401k 12,000; itw 105,400; taxable 81,250 -> 7,740 + 22% x 13,800 = 10,776
    const r = paycheck(pin({ annualGross: 120000, frequency: "weekly", status: "hoh", retirementPct: 10, otherPreTaxPerPeriod: 50, stateRatePct: 3 }));
    cents(r.annual.federal, 10776);
    cents(r.annual.socialSecurity, 7278.8);
    cents(r.annual.medicare, 1702.3);
    cents(r.annual.state, 3162);
    cents(r.annual.net, 82480.9);
    cents(r.perPeriod.net, 82480.9 / 52);
    const ref = refPaycheck(120000, "hoh", 10, 2600, 3);
    cents(r.annual.net, ref.net);
  });

  it("MFJ $900k monthly: 37% bracket, wage base, Additional Medicare", () => {
    // taxable 867,800 -> 206,583.50 + 37% x 99,100 = 243,250.50
    const r = paycheck(pin({ annualGross: 900000, frequency: "monthly", status: "mfj" }));
    cents(r.annual.federal, 243250.5);
    cents(r.annual.socialSecurity, 11439);
    cents(r.annual.additionalMedicare, 6300);
    cents(r.annual.medicare, 13050 + 6300);
    cents(r.annual.net, 625960.5);
    cents(r.perPeriod.net, 625960.5 / 12);
    exact(r.marginalCombinedPct, 37 + 1.45 + 0.9);
  });

  it("single $250k semimonthly, above the wage base", () => {
    // taxable 233,900 -> 41,024 + 32% x 32,125 = 51,304
    const r = paycheck(pin({ annualGross: 250000, frequency: "semimonthly" }));
    cents(r.annual.federal, 51304);
    cents(r.annual.medicare, 4075);
    cents(r.annual.net, 183182);
    cents(r.perPeriod.net, 183182 / 24);
  });

  it("wage base and Additional Medicare boundaries", () => {
    expect(paycheck(pin({ annualGross: 184500 })).annual.socialSecurity).toBeCloseTo(11439, 6);
    expect(paycheck(pin({ annualGross: 184501 })).annual.socialSecurity).toBeCloseTo(11439, 6);
    expect(paycheck(pin({ annualGross: 200000 })).annual.additionalMedicare).toBe(0);
    cents(paycheck(pin({ annualGross: 200001 })).annual.additionalMedicare, 0.009);
    // Section 125 reduces FICA wages; 401(k) does not.
    cents(paycheck(pin({ annualGross: 210000, retirementPct: 10 })).annual.additionalMedicare, 90);
    cents(paycheck(pin({ annualGross: 210000, otherPreTaxPerPeriod: 10000 / 26 })).annual.additionalMedicare, 0);
  });

  it("every frequency: per period = annual / periods", () => {
    const periods = { weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12, annual: 1 } as const;
    for (const [f, n] of Object.entries(periods)) {
      const r = paycheck(pin({ annualGross: 87654, frequency: f as PaycheckInput["frequency"], retirementPct: 7, stateRatePct: 4.5 }));
      expect(r.periods).toBe(n);
      for (const k of Object.keys(r.annual) as (keyof typeof r.annual)[]) exact(r.perPeriod[k] * n, r.annual[k]);
      // Annual results do not depend on frequency when other pre-tax is 0.
      cents(r.annual.net, refPaycheck(87654, "single", 7, 0, 4.5).net);
    }
  });

  it("401(k) limits 2026: 24,500 / +8,000 / +11,250", () => {
    const u = paycheck(pin({ annualGross: 200000, retirementPct: 15 }));
    expect(u.annual.retirement).toBe(24500);
    expect(u.retirementCapped).toBe(true);
    const o = paycheck(pin({ annualGross: 200000, retirementPct: 15, catchUp: "50plus" }));
    expect(o.annual.retirement).toBe(30000);
    expect(o.retirementCapped).toBe(false);
    const s = paycheck(pin({ annualGross: 100000, retirementPct: 50, catchUp: "60to63" }));
    expect(s.annual.retirement).toBe(35750);
  });

  it("article tables and examples (hand-checked)", () => {
    // Single / MFJ federal tax and biweekly take-home, no 401k, no state.
    const rows: [number, number, number, number, number][] = [
      [30000, 1420, 1010.96, 0, 1065.58],
      [50000, 3820, 1629.04, 1780, 1707.5],
      [75000, 7670, 2368.94, 4640, 2485.48],
      [100000, 13170, 3045.38, 7640, 3258.08],
      [150000, 24734, 4376.58, 15340, 4737.88],
      [200000, 36734, 5727.96, 26340, 6127.73],
      [300000, 68134.25, 8276.03, 49468, 8993.96],
    ];
    for (const [g, fs, ns, fm, nm] of rows) {
      const s = refPaycheck(g, "single", 0, 0, 0);
      const m = refPaycheck(g, "mfj", 0, 0, 0);
      cents(s.fed, fs);
      cents(m.fed, fm);
      expect(Math.round((s.net / 26) * 100) / 100).toBeCloseTo(ns, 2);
      expect(Math.round((m.net / 26) * 100) / 100).toBeCloseTo(nm, 2);
      cents(paycheck(pin({ annualGross: g })).annual.federal, fs);
      cents(paycheck(pin({ annualGross: g, status: "mfj" })).perPeriod.net, m.net / 26);
    }
    // $90k monthly by status: 10,970 / 7,548 / 6,440; take-home 6,012.08 / 6,297.25 / 6,389.58
    const by: [FilingStatus, number, number][] = [
      ["single", 10970, 6012.08],
      ["hoh", 7548, 6297.25],
      ["mfj", 6440, 6389.58],
    ];
    for (const [s, fed, net] of by) {
      const r = paycheck(pin({ annualGross: 90000, status: s, frequency: "monthly" }));
      cents(r.annual.federal, fed);
      expect(r.perPeriod.net).toBeCloseTo(net, 2);
    }
    // 401(k) 0 -> 10% on $75k: tax drops 1,650, take-home falls 5,850.
    const a = paycheck(pin({}));
    const b = paycheck(pin({ retirementPct: 10 }));
    cents(a.annual.federal - b.annual.federal, 1650);
    cents(a.annual.net - b.annual.net, 5850);
    // $200/paycheck Section 125 on $75k: take-home falls 3,658.20.
    cents(a.annual.net - paycheck(pin({ otherPreTaxPerPeriod: 200 })).annual.net, 3658.2);
    // Bracket example: taxable 58,900 single -> 7,670.
    cents(irsTax(58900, "single"), 7670);
    expect(annualFromHourly(22, 40)).toBe(45760);
  });

  it("sanity guards", () => {
    expect(paycheckProblem(pin({ annualGross: -1 }))).not.toBeNull();
    expect(paycheckProblem(pin({ annualGross: Infinity }))).not.toBeNull();
    expect(paycheckProblem(pin({ annualGross: NaN }))).not.toBeNull();
    expect(paycheckProblem(pin({ retirementPct: 101 }))).not.toBeNull();
    expect(paycheckProblem(pin({ stateRatePct: 21 }))).not.toBeNull();
    const z = paycheck(pin({ annualGross: 0, retirementPct: 10, otherPreTaxPerPeriod: 100, stateRatePct: 5 }));
    for (const v of Object.values(z.annual)) expect(v).toBe(0);
    expect(z.effectiveRatePct).toBe(0);
    // Section 125 bigger than pay: capped at pay, net never negative.
    const big = paycheck(pin({ annualGross: 10000, otherPreTaxPerPeriod: 1000, retirementPct: 50 }));
    expect(big.annual.otherPreTax).toBe(10000);
    expect(big.annual.retirement).toBe(0);
    expect(big.annual.net).toBeCloseTo(0, 9);
  });
});

/* =================================================================== UK */

const RUK: [number, number][] = [
  [0, 0.2],
  [37700, 0.4],
  [125140, 0.45],
];
const SCO: [number, number][] = [
  [0, 0.19],
  [3967, 0.2],
  [16956, 0.21],
  [31092, 0.42],
  [62430, 0.45],
  [125140, 0.48],
];
function bandTax(t: number, bands: [number, number][]): number {
  let tax = 0;
  for (let i = 0; i < bands.length; i++) {
    const hi = i + 1 < bands.length ? bands[i + 1][0] : Infinity;
    if (t > bands[i][0]) tax += (Math.min(t, hi) - bands[i][0]) * bands[i][1];
  }
  return tax;
}
/** ITA 2007 s.35: the allowance is reduced by one-half of the excess over 100,000. */
const refPA = (ani: number) => Math.max(0, 12570 - Math.max(0, ani - 100000) / 2);
const refIT = (ani: number, sco = false) => bandTax(Math.max(0, ani - refPA(ani)), sco ? SCO : RUK);
const refNI = (e: number) => Math.max(0, Math.min(e, 50270) - 12570) * 0.08 + Math.max(0, e - 50270) * 0.02;
const SL = { plan1: 26900, plan2: 29385, plan4: 33795, plan5: 25000 } as const;
const refSL = (e: number, p: keyof typeof SL) => Math.max(0, e - SL[p]) * 0.09;
const refPG = (e: number) => Math.max(0, e - 21000) * 0.06;

const ukIn = (gross: number, o: Partial<TakeHomeInput> = {}): TakeHomeInput => ({
  gross,
  region: "ruk",
  pensionPct: 0,
  pensionMethod: "netpay",
  plan: "none",
  postgrad: false,
  ...o,
});

describe("UK Income Tax 2026/27 vs gov.uk bands", () => {
  it("rUK and Scotland, wide sweep including every boundary and +/- GBP 1", () => {
    const pts = new Set<number>([0, 5000, 12569, 12570, 12571, 20000, 33493, 45000, 99999, 100000, 100001, 100002, 110000, 125139, 125140, 125141, 150000, 1e6]);
    for (const [b] of [...RUK, ...SCO]) for (const d of [-1, 0, 1]) pts.add(12570 + b + d); // taxable boundary with full PA
    for (const g of pts) {
      cents(ukTakeHome(ukIn(g)).incomeTax, refIT(g));
      cents(ukTakeHome(ukIn(g, { region: "scotland" })).incomeTax, refIT(g, true));
    }
  });
  it("boundary values written out", () => {
    exact(ukTakeHome(ukIn(50270)).incomeTax, 7540);
    exact(ukTakeHome(ukIn(50271)).incomeTax, 7540.4);
    // At 125,140 PA = 0: 7,540 + 40% x 87,440 = 42,516; 1 more pound at 45%.
    exact(ukTakeHome(ukIn(125140)).incomeTax, 42516);
    exact(ukTakeHome(ukIn(125141)).incomeTax, 42516.45);
    // Scottish starter band ends at salary 16,537: 19% x 3,967 = 753.73
    exact(ukTakeHome(ukIn(16537, { region: "scotland" })).incomeTax, 753.73);
    exact(ukTakeHome(ukIn(16538, { region: "scotland" })).incomeTax, 753.93);
    // Scottish higher rate starts on salary above 43,662 (12,570 + 31,092).
    const s43662 = ukTakeHome(ukIn(43662, { region: "scotland" })).incomeTax;
    exact(ukTakeHome(ukIn(43663, { region: "scotland" })).incomeTax - s43662, 0.42);
    // Scottish top rate above 125,140.
    const s = ukTakeHome(ukIn(125140, { region: "scotland" })).incomeTax;
    exact(ukTakeHome(ukIn(125141, { region: "scotland" })).incomeTax - s, 0.48);
  });
  it("taper: GBP 1 of allowance per GBP 2 over 100,000", () => {
    expect(personalAllowance(100000)).toBe(12570);
    expect(personalAllowance(100002)).toBe(12569);
    expect(personalAllowance(120000)).toBe(2570);
    expect(personalAllowance(125140)).toBe(0);
    expect(personalAllowance(125141)).toBe(0);
    // 60% / 67.5% effective in the taper, 62% with NI.
    const a = ukTakeHome(ukIn(110000));
    expect(a.marginalTax).toBe(60);
    expect(a.marginalTotal).toBe(62);
    exact(a.incomeTax - ukTakeHome(ukIn(100000)).incomeTax, 6000);
    expect(ukTakeHome(ukIn(110000, { region: "scotland" })).marginalTax).toBeCloseTo(67.5, 9);
    // Pension restores the allowance (net pay arrangement).
    const p = ukTakeHome(ukIn(110000, { pensionPct: (10000 / 110000) * 100 }));
    cents(p.allowance, 12570);
    cents(p.incomeTax, 27432);
  });
  it("Scotland crossover: Scots pay less below ~33,493 and more above", () => {
    // Difference = 0.01 x (taxable - 16,956) - 0.01 x 3,967 = 0 at taxable 20,923 -> salary 33,493.
    cents(ukTakeHome(ukIn(33493, { region: "scotland" })).incomeTax, ukTakeHome(ukIn(33493)).incomeTax);
    expect(ukTakeHome(ukIn(33000, { region: "scotland" })).incomeTax).toBeLessThan(ukTakeHome(ukIn(33000)).incomeTax);
    expect(ukTakeHome(ukIn(34000, { region: "scotland" })).incomeTax).toBeGreaterThan(ukTakeHome(ukIn(34000)).incomeTax);
  });
});

describe("UK NI, student loans and pension method", () => {
  it("NI at thresholds", () => {
    for (const g of [0, 12570, 12571, 30000, 50270, 50271, 150000]) cents(ukTakeHome(ukIn(g)).ni, refNI(g));
    exact(ukTakeHome(ukIn(50270)).ni, 3016);
    exact(ukTakeHome(ukIn(50271)).ni, 3016.02);
  });
  it("every plan and Postgraduate Loan, alone and combined, at threshold +/- 1", () => {
    for (const p of Object.keys(SL) as (keyof typeof SL)[]) {
      for (const g of [SL[p] - 1, SL[p], SL[p] + 1, 35000, 45000, 90000]) {
        const r = ukTakeHome(ukIn(g, { plan: p, postgrad: true }));
        cents(r.studentLoan, refSL(g, p));
        cents(r.postgradLoan, refPG(g));
        cents(r.loans, refSL(g, p) + refPG(g));
      }
    }
    // Article table: repayments at 35,000 and 45,000.
    const t: [keyof typeof SL, number, number][] = [
      ["plan1", 729, 1629],
      ["plan2", 505.35, 1405.35],
      ["plan4", 108.45, 1008.45],
      ["plan5", 900, 1800],
    ];
    for (const [p, a, b] of t) {
      cents(ukTakeHome(ukIn(35000, { plan: p })).studentLoan, a);
      cents(ukTakeHome(ukIn(45000, { plan: p })).studentLoan, b);
    }
    cents(ukTakeHome(ukIn(35000, { postgrad: true })).postgradLoan, 840);
    cents(ukTakeHome(ukIn(45000, { postgrad: true })).postgradLoan, 1440);
    // Marginal: 20 tax + 8 NI + 9 plan 2 + 6 PGL = 43 at 45,000.
    expect(ukTakeHome(ukIn(45000, { plan: "plan2", postgrad: true })).marginalTotal).toBe(43);
  });
  it("article worked example (Priya): salary sacrifice vs net pay", () => {
    const s = ukTakeHome(ukIn(45000, { pensionPct: 5, pensionMethod: "sacrifice", plan: "plan2" }));
    cents(s.pension, 2250);
    cents(s.incomeTax, 6036);
    cents(s.ni, 2414.4);
    cents(s.studentLoan, 1202.85);
    cents(s.takeHome, 33096.75);
    expect(s.takeHome / 12).toBeCloseTo(2758.06, 2);
    const n = ukTakeHome(ukIn(45000, { pensionPct: 5, pensionMethod: "netpay", plan: "plan2" }));
    cents(n.incomeTax, 6036);
    cents(n.ni, 2594.4);
    cents(n.studentLoan, 1405.35);
    cents(n.takeHome, 32714.25);
    cents(s.takeHome - n.takeHome, 382.5);
  });
  it("article default and common-salaries table", () => {
    const d = ukTakeHome(ukIn(35000, { pensionPct: 5 }));
    cents(d.incomeTax, 4136);
    cents(d.ni, 1794.4);
    cents(d.takeHome, 27319.6);
    expect(+d.effectiveRate.toFixed(1)).toBe(16.9);
    expect(d.marginalTotal).toBe(28);
    cents(ukTakeHome(ukIn(35000, { pensionPct: 5, pensionMethod: "sacrifice" })).takeHome - d.takeHome, 140);
    // [salary, tax, NI, take-home year, take-home month, Scotland month] (rounded to GBP 1 in the article).
    const rows: number[][] = [
      [20000, 1486, 594, 17920, 1493, 1497],
      [25000, 2486, 994, 21520, 1793, 1797],
      [30000, 3486, 1394, 25120, 2093, 2096],
      [35000, 4486, 1794, 28720, 2393, 2392],
      [40000, 5486, 2194, 32320, 2693, 2688],
      [50000, 7486, 2994, 39520, 3293, 3169],
      [60000, 11432, 3211, 45357, 3780, 3634],
      [75000, 17432, 3511, 54057, 4505, 4334],
      [100000, 27432, 4011, 68557, 5713, 5438],
      [125140, 42516, 4513, 78111, 6509, 6077],
      [150000, 53703, 5011, 91286, 7607, 7113],
    ];
    for (const [g, it_, ni, ty, tm, sm] of rows) {
      const refNet = g - refIT(g) - refNI(g);
      const refNetS = g - refIT(g, true) - refNI(g);
      expect(Math.round(refIT(g))).toBe(it_);
      expect(Math.round(refNI(g))).toBe(ni);
      expect(Math.round(refNet)).toBe(ty);
      expect(Math.round(refNet / 12)).toBe(tm);
      expect(Math.round(refNetS / 12)).toBe(sm);
      cents(ukTakeHome(ukIn(g)).takeHome, refNet);
      cents(ukTakeHome(ukIn(g, { region: "scotland" })).takeHome, refNetS);
    }
    // Scotland vs England at 45,000: 6,882.05 vs 6,486.00.
    cents(refIT(45000, true), 6882.05);
    cents(refIT(45000), 6486);
  });
  it("sanity guards", () => {
    expect(takeHomeProblem(-1, 0)).not.toBeNull();
    expect(takeHomeProblem(Infinity, 0)).not.toBeNull();
    expect(takeHomeProblem(30000, 101)).not.toBeNull();
    const z = ukTakeHome(ukIn(0));
    expect([z.incomeTax, z.ni, z.loans, z.takeHome, z.effectiveRate]).toEqual([0, 0, 0, 0, 0]);
    const all = ukTakeHome(ukIn(50000, { pensionPct: 100, pensionMethod: "sacrifice", plan: "plan1", postgrad: true }));
    expect(all.takeHome).toBe(0);
  });
});

/* ======================================================= Property taxes */

type B = [number, number][];
function slices(price: number, bands: B, extra = 0): number {
  let t = 0;
  for (let i = 0; i < bands.length; i++) {
    const hi = i + 1 < bands.length ? bands[i + 1][0] : Infinity;
    if (price > bands[i][0]) t += ((Math.min(price, hi) - bands[i][0]) * (bands[i][1] + extra)) / 100;
  }
  return t;
}
const SDLT: B = [[0, 0], [125000, 2], [250000, 5], [925000, 10], [1500000, 12]];
const SDLT_FTB: B = [[0, 0], [300000, 5]];
const LBTT: B = [[0, 0], [145000, 2], [250000, 5], [325000, 10], [750000, 12]];
const LBTT_FTB: B = [[0, 0], [175000, 2], [250000, 5], [325000, 10], [750000, 12]];
const LTT: B = [[0, 0], [225000, 6], [400000, 7.5], [750000, 10], [1500000, 12]];
const LTT_H: B = [[0, 5], [180000, 8.5], [250000, 10], [400000, 12.5], [750000, 15], [1500000, 17]];

function refProperty(p: number, n: Nation, b: BuyerType, nonRes = false): number {
  const sur = p >= 40000;
  if (n === "england") {
    const extra = (b === "additional" && sur ? 5 : 0) + (nonRes && sur ? 2 : 0);
    return b === "first" && p <= 500000 ? slices(p, SDLT_FTB, extra) : slices(p, SDLT, extra);
  }
  if (n === "scotland") return slices(p, b === "first" ? LBTT_FTB : LBTT) + (b === "additional" && sur ? p * 0.08 : 0);
  return slices(p, b === "additional" && sur ? LTT_H : LTT);
}
const total = (p: number, n: Nation, b: BuyerType, nr = false) => propertyTax(p, n, b, nr).total;

describe("Stamp duty: official worked examples", () => {
  it("gov.uk SDLT examples", () => {
    exact(total(295000, "england", "standard"), 4750);
    exact(total(500000, "england", "first"), 10000);
    exact(total(300000, "england", "additional"), 20000);
    // Non-resident guidance: Fifi, FTB at 700,000 (over the cap) -> 39,000.
    exact(total(700000, "england", "first", true), 39000);
  });
  it("Revenue Scotland LBTT examples and FTB max saving 600", () => {
    exact(total(135000, "scotland", "standard"), 0);
    exact(total(235000, "scotland", "standard"), 1800);
    exact(total(875000, "scotland", "standard"), 63350);
    for (const p of [175000, 300000, 2000000]) exact(total(p, "scotland", "standard") - total(p, "scotland", "first"), 600);
  });
  it("gov.wales LTT examples", () => {
    exact(total(280000, "wales", "standard"), 3300);
    exact(total(260000, "wales", "additional"), 15950);
  });
});

describe("Stamp duty: boundaries, surcharges and sweep", () => {
  it("first-time buyer cliff at 500,000", () => {
    exact(total(500000, "england", "first"), 10000);
    exact(total(500001, "england", "first"), 15000.05);
    expect(propertyTax(500001, "england", "first").firstTimeRelief).toBe(false);
    exact(total(300000, "england", "first"), 0);
    exact(total(300001, "england", "first"), 0.05);
  });
  it("40,000 minimum for higher rates, non-resident surcharge, ADS and LTT higher rates", () => {
    exact(total(39999, "england", "additional"), 0);
    exact(total(40000, "england", "additional"), 2000);
    exact(total(39999, "england", "standard", true), 0);
    exact(total(40000, "england", "standard", true), 800);
    exact(total(39999, "scotland", "additional"), 0);
    exact(propertyTax(40000, "scotland", "additional").supplement, 3200);
    exact(total(39999, "wales", "additional"), 0);
    exact(total(40000, "wales", "additional"), 2000);
    // Non-resident + higher rates stack: 7% on the first 125k etc.
    exact(total(295000, "england", "additional", true), 25400);
    // Non-resident FTB 400,000 -> 2% x 300k + 7% x 100k = 13,000 (article).
    exact(total(400000, "england", "first", true), 13000);
    // Non-resident flag ignored outside England/NI.
    exact(total(295000, "scotland", "standard", true), total(295000, "scotland", "standard"));
    exact(total(295000, "wales", "standard", true), total(295000, "wales", "standard"));
  });
  it("matches the reference at every band edge +/- 1 for every nation, buyer and residency", () => {
    const edges = new Set<number>([0, 1, 39999, 40000, 2e6, 1e8]);
    for (const b of [SDLT, SDLT_FTB, LBTT, LBTT_FTB, LTT, LTT_H]) for (const [f] of b) for (const d of [-1, 0, 1]) edges.add(f + d);
    for (const d of [-1, 0, 1]) edges.add(500000 + d);
    for (const p of edges) {
      if (p < 0) continue;
      for (const n of ["england", "scotland", "wales"] as Nation[])
        for (const b of ["standard", "first", "additional"] as BuyerType[])
          for (const nr of [false, true]) {
            const ref = n === "england" ? refProperty(p, n, b, nr) : refProperty(p, n, b);
            expect(total(p, n, b, nr)).toBeCloseTo(ref, 6);
          }
    }
  });
  it("article common-prices table (England)", () => {
    // [price, home mover, FTB, additional, non-resident home mover]
    const rows: number[][] = [
      [125000, 0, 0, 6250, 2500],
      [200000, 1500, 0, 11500, 5500],
      [250000, 2500, 0, 15000, 7500],
      [300000, 5000, 0, 20000, 11000],
      [400000, 10000, 5000, 30000, 18000],
      [500000, 15000, 10000, 40000, 25000],
      [600000, 20000, 20000, 50000, 32000],
      [750000, 27500, 27500, 65000, 42500],
      [925000, 36250, 36250, 82500, 54750],
      [1000000, 43750, 43750, 93750, 63750],
      [1500000, 93750, 93750, 168750, 123750],
      [2000000, 153750, 153750, 253750, 193750],
    ];
    for (const [p, hm, ftb, add, nr] of rows) {
      exact(refProperty(p, "england", "standard"), hm);
      exact(total(p, "england", "standard"), hm);
      exact(total(p, "england", "first"), ftb);
      exact(total(p, "england", "additional"), add);
      exact(total(p, "england", "standard", true), nr);
    }
    // Article LBTT/LTT on 295,000.
    exact(total(295000, "scotland", "standard"), 4350);
    exact(total(295000, "scotland", "first"), 3750);
    exact(propertyTax(295000, "scotland", "additional").supplement, 23600);
    exact(total(295000, "scotland", "additional"), 27950);
    exact(total(295000, "wales", "standard"), 4200);
    exact(total(295000, "wales", "first"), 4200);
    exact(total(295000, "wales", "additional"), 19450);
    exact(total(350000, "england", "first"), 2500);
    exact(total(350000, "england", "standard"), 7500);
    exact(total(505000, "england", "first"), 15250);
  });
  it("sanity guards", () => {
    expect(propertyTaxProblem(-1)).not.toBeNull();
    expect(propertyTaxProblem(NaN)).not.toBeNull();
    expect(propertyTaxProblem(Infinity)).not.toBeNull();
    const z = propertyTax(0, "england", "additional", true);
    expect(z.total).toBe(0);
    expect(z.effectiveRate).toBe(0);
  });
});

/* ================================================================== VAT */

describe("VAT", () => {
  it("add and remove at UK rates, HMRC VAT fraction", () => {
    const a = addVat(100, 20);
    exact(a.vat, 20);
    exact(a.gross, 120);
    const r = removeVat(120, 20);
    exact(r.net, 100);
    exact(r.vat, 20);
    exact(removeVat(105, 5).net, 100);
    exact(removeVat(210, 5).vat, 10); // 1/21 of 210
    exact(vatFractionOfGross(20), 1 / 6);
    exact(vatFractionOfGross(5), 1 / 21);
    const zero = removeVat(99.99, 0);
    expect([zero.net, zero.vat]).toEqual([99.99, 0]);
    // Round trip, odd rates (e.g. Hungary 27%, Luxembourg 17%).
    for (const rate of [17, 19, 21, 25, 27]) exact(removeVat(addVat(1234.56, rate).gross, rate).net, 1234.56);
    exact(addVat(1e9, 20).gross, 1.2e9);
    // NOT gross x (1 - rate): 120 x 0.8 = 96 would be wrong.
    expect(removeVat(120, 20).net).not.toBeCloseTo(96, 2);
  });
  it("sanity guards", () => {
    expect(vatProblem(-1, 20)).not.toBeNull();
    expect(vatProblem(100, -1)).not.toBeNull();
    expect(vatProblem(100, 101)).not.toBeNull();
    expect(vatProblem(Infinity, 20)).not.toBeNull();
    expect(vatProblem(0, 0)).toBeNull();
  });
});

/* ========================================================== Components */

function mount(C: ComponentType) {
  const { container } = render(<C />);
  const q = (s: string) => container.querySelector(s) as HTMLElement | null;
  const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
  const set = (s: string, value: string) =>
    act(() => {
      fireEvent.change(q(s)!, { target: { value } });
    });
  const click = (s: string) =>
    act(() => {
      fireEvent.click(q(s)!);
    });
  return { q, text, set, click };
}
const money = (s: string) => Number(s.replace(/[^0-9.\-]/g, ""));

describe("Rendered: PaycheckCalculator", () => {
  it("article worked example and per-period = annual / periods in the table", () => {
    const d = mount(PaycheckCalculator);
    expect(d.text("#net-value")).toBe("$2,146.83");
    d.set("#salary", "60000");
    d.set("#k401", "6");
    d.set("#other-pretax-input", "100");
    d.set("#state-rate", "5");
    expect(d.text("#net-value")).toBe("$1,632.42");
    expect(d.text('[data-annual="federal"]')).toBe("-$4,276.00");
    expect(d.text('[data-annual="net"]')).toBe("$42,442.90");
    for (const [f, n] of [["weekly", 52], ["semimonthly", 24], ["monthly", 12]] as const) {
      d.set("#frequency", f);
      for (const id of ["gross", "federal", "social-security", "medicare", "state", "net"]) {
        const per = money(d.text(`[data-period="${id}"]`));
        const yr = money(d.text(`[data-annual="${id}"]`));
        expect(Math.abs(per * n - yr)).toBeLessThanOrEqual(0.005 * n + 0.005);
      }
    }
    // Other pre-tax is per period: monthly $100 is $1,200 a year.
    expect(d.text('[data-annual="other-pretax"]')).toBe("-$1,200.00");
  });
  it("MFJ $900k shows the 37% bracket and Additional Medicare; invalid input shows a notice", () => {
    const d = mount(PaycheckCalculator);
    d.set("#salary", "900000");
    d.set("#status", "mfj");
    d.set("#k401", "0");
    d.set("#state-rate", "0");
    d.set("#frequency", "monthly");
    expect(d.text('[data-annual="federal"]')).toBe("-$243,250.50");
    expect(d.text('[data-annual="medicare"]')).toBe("-$19,350.00");
    expect(d.text("#net-value")).toBe("$52,163.38");
    expect(d.text("#marginal-federal")).toBe("37%");
    expect(d.text("#paycheck-notes")).toContain("$6,300.00");
    d.set("#state-rate", "25");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#net-value")).toBe("-");
  });
});

describe("Rendered: UkTakeHomeCalculator", () => {
  it("Scotland 45,000 with Plan 4 + PGL; month and week columns are year / 12 and / 52", () => {
    const d = mount(UkTakeHomeCalculator);
    d.set("#salary", "45000");
    d.set("#pension", "0");
    d.set("#region", "scotland");
    d.set("#plan", "plan4");
    d.click("#postgrad");
    // Tax 6,882.05; NI 2,594.40; Plan 4 (45,000-33,795) x 9% = 1,008.45; PGL 1,440.
    expect(d.text("#row-tax")).toContain("£6,882.05");
    expect(d.text("#row-ni")).toContain("£2,594.40");
    expect(d.text("#row-sl")).toContain("£1,008.45");
    expect(d.text("#row-pg")).toContain("£1,440.00");
    const net = 45000 - 6882.05 - 2594.4 - 1008.45 - 1440; // 33,075.10
    const cells = d.q("#row-net")!.querySelectorAll("td.num");
    expect(cells[0].textContent).toBe("£33,075.10");
    expect(money(cells[1].textContent!)).toBeCloseTo(net / 12, 2);
    expect(money(cells[2].textContent!)).toBeCloseTo(net / 52, 2);
    expect(d.text("#net-month")).toBe("£2,756.26");
  });
  it("taper at 120,000 rUK: allowance 2,570, marginal 60%", () => {
    const d = mount(UkTakeHomeCalculator);
    d.set("#pension", "0");
    d.set("#salary", "120000");
    expect(d.text("#allowance")).toBe("£2,570.00");
    expect(d.text("#marginal-tax")).toBe("60%");
    // Tax: taxable 117,430 -> 7,540 + 40% x 79,730 = 39,432.
    expect(d.text("#row-tax")).toContain("£39,432.00");
  });
});

describe("Rendered: StampDutyCalculator", () => {
  it("official examples on screen", () => {
    const d = mount(StampDutyCalculator);
    expect(d.text("#total")).toBe("£4,750");
    d.set("#price", "300000");
    d.set("#buyer", "additional");
    expect(d.text("#total")).toBe("£20,000");
    d.set("#nation", "scotland");
    d.set("#buyer", "standard");
    d.set("#price", "875000");
    expect(d.text("#total")).toBe("£63,350");
    d.set("#nation", "wales");
    d.set("#price", "260000");
    d.set("#buyer", "additional");
    expect(d.text("#total")).toBe("£15,950");
    d.set("#price", "-5");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#total")).toBe("-");
  });
});

describe("Rendered: VatCalculator", () => {
  it("removes VAT with the VAT fraction, not 1 - rate", () => {
    const d = mount(VatCalculator);
    d.click('[data-mode="remove"]');
    d.set("#amount", "210");
    d.click('[data-rate="5"]');
    expect(d.text("#net-value")).toBe("$200.00");
    expect(d.text("#vat-value")).toBe("$10.00");
    d.set("#amount", "99.99");
    d.click('[data-rate="20"]');
    // 99.99 / 1.2 = 83.325. In binary the VAT part is 16.66499..., so the
    // shown figures are 83.33 + 16.66, which add up to the gross on screen.
    expect(d.text("#net-value")).toBe("$83.33");
    expect(d.text("#vat-value")).toBe("$16.66");
    expect(money(d.text("#net-value")) + money(d.text("#vat-value"))).toBeCloseTo(money(d.text("#gross-value")), 6);
  });
});
