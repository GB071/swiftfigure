// US paycheck and 401(k) calculators: formula tests against hand-checkable
// cases, plus render tests of both components.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import PaycheckCalculator from "@/calculators/financial/paycheck-calculator";
import K401Calculator from "@/calculators/financial/401k-calculator";
import {
  ADDITIONAL_MEDICARE_THRESHOLD,
  BRACKETS,
  SOCIAL_SECURITY_WAGE_BASE,
  STANDARD_DEDUCTION,
  annualFromHourly,
  bracketRate,
  federalIncomeTax,
  medicareTax,
  paycheck,
  paycheckProblem,
  socialSecurityTax,
  type FilingStatus,
  type PaycheckInput,
} from "@/formulas/us-tax";
import {
  catchUpBand,
  deferralLimit,
  k401Problem,
  project401k,
  yearContributions,
  type K401Input,
} from "@/formulas/retirement-401k";
import { STATE_CODES, STATE_RULES, stateRule } from "@/formulas/us-state-tax";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

/* ------------------------------------------------------------- us-tax */

describe("2026 federal parameters", () => {
  it("standard deductions", () => {
    expect(STANDARD_DEDUCTION).toEqual({ single: 16100, mfj: 32200, hoh: 24150 });
  });

  it("tax at each bracket top matches the base amounts in Rev. Proc. 2025-32", () => {
    // "The Tax Is: $X plus N% of the excess over $T" - $X is the tax at $T.
    const bases: Record<FilingStatus, number[]> = {
      single: [0, 1240, 5800, 17966, 41024, 58448, 192979.25],
      mfj: [0, 2480, 11600, 35932, 82048, 116896, 206583.5],
      hoh: [0, 1770, 7740, 16155, 39207, 56631, 191171],
    };
    for (const s of ["single", "mfj", "hoh"] as FilingStatus[])
      BRACKETS[s].forEach((b, i) => close(federalIncomeTax(b.from, s), bases[s][i]));
  });

  it("a salary just inside each single bracket", () => {
    // $1 above each threshold: the base amount plus the bracket rate on $1.
    const b = BRACKETS.single;
    for (let i = 1; i < b.length; i++) {
      close(federalIncomeTax(b[i].from + 1, "single"), federalIncomeTax(b[i].from, "single") + b[i].rate);
      expect(bracketRate(b[i].from + 1, "single")).toBe(b[i].rate);
      // At the threshold itself the next dollar is already in the higher bracket.
      expect(bracketRate(b[i].from, "single")).toBe(b[i].rate);
      expect(bracketRate(b[i].from - 1, "single")).toBe(b[i - 1].rate);
    }
    expect(federalIncomeTax(0, "single")).toBe(0);
    expect(federalIncomeTax(1000, "single")).toBe(100);
  });

  it("Social Security stops at the wage base", () => {
    expect(SOCIAL_SECURITY_WAGE_BASE).toBe(184500);
    close(socialSecurityTax(100000), 6200);
    close(socialSecurityTax(184500), 11439);
    close(socialSecurityTax(184501), 11439);
    close(socialSecurityTax(1e7), 11439);
  });

  it("Additional Medicare Tax starts above $200,000", () => {
    expect(ADDITIONAL_MEDICARE_THRESHOLD).toBe(200000);
    expect(medicareTax(200000)).toEqual({ base: 2900, additional: 0 });
    const m = medicareTax(250000);
    close(m.base, 3625);
    close(m.additional, 450);
  });
});

const base: PaycheckInput = {
  annualGross: 75000,
  frequency: "biweekly",
  status: "single",
  retirementPct: 0,
  otherPreTaxPerPeriod: 0,
  stateRatePct: 0,
};

describe("paycheck", () => {
  it("$75,000 single, no deductions", () => {
    const r = paycheck(base);
    close(r.taxableIncome, 58900);
    close(r.annual.federal, 7670); // 1,240 + 12% x 38,000 + 22% x 8,500
    close(r.annual.socialSecurity, 4650);
    close(r.annual.medicare, 1087.5);
    close(r.annual.net, 61592.5);
    close(r.perPeriod.net, 61592.5 / 26);
    expect(r.marginalFederalPct).toBe(22);
    close(r.marginalCombinedPct, 29.65);
  });

  it("401(k) cuts income tax but not FICA; Section 125 cuts both", () => {
    const k = paycheck({ ...base, retirementPct: 10 });
    close(k.annual.retirement, 7500);
    close(k.annual.federal, 7670 - 0.22 * 7500);
    close(k.annual.socialSecurity, 4650);
    close(k.annual.medicare, 1087.5);

    const h = paycheck({ ...base, otherPreTaxPerPeriod: 200 });
    close(h.annual.otherPreTax, 5200);
    close(h.ficaWages, 69800);
    close(h.annual.socialSecurity, 69800 * 0.062);
    close(h.annual.medicare, 69800 * 0.0145);
    close(h.annual.federal, 7670 - 0.22 * 5200);
  });

  it("worked example: $60,000, 6% 401(k), $100 a paycheck health, 5% state", () => {
    const r = paycheck({ ...base, annualGross: 60000, retirementPct: 6, otherPreTaxPerPeriod: 100, stateRatePct: 5 });
    close(r.taxableIncome, 37700);
    close(r.annual.federal, 4276);
    close(r.annual.state, 2690);
    close(r.annual.net, 42442.9);
    close(r.marginalCombinedPct, 24.65);
  });

  it("income under the standard deduction pays no federal tax and has a 0% bracket", () => {
    const r = paycheck({ ...base, annualGross: 15000 });
    expect(r.annual.federal).toBe(0);
    expect(r.marginalFederalPct).toBe(0);
    close(r.effectiveRatePct, 7.65);
    expect(paycheck({ ...base, annualGross: 30000, status: "mfj" }).annual.federal).toBe(0);
  });

  it("Additional Medicare Tax is withheld above $200,000 whatever the filing status", () => {
    for (const status of ["single", "mfj", "hoh"] as FilingStatus[]) {
      const r = paycheck({ ...base, annualGross: 250000, status });
      close(r.annual.additionalMedicare, 450);
      close(r.annual.socialSecurity, 11439);
    }
    // The marginal rate drops Social Security above the wage base and adds 0.9% above $200,000.
    close(paycheck({ ...base, annualGross: 190000 }).marginalCombinedPct, 24 + 1.45);
    close(paycheck({ ...base, annualGross: 250000 }).marginalCombinedPct, 32 + 1.45 + 0.9);
  });

  it("caps the 401(k) at the limit for the age band", () => {
    const u = paycheck({ ...base, annualGross: 200000, retirementPct: 15 });
    expect(u.retirementCapped).toBe(true);
    close(u.annual.retirement, 24500);
    const o = paycheck({ ...base, annualGross: 200000, retirementPct: 15, catchUp: "50plus" });
    expect(o.retirementCapped).toBe(false);
    close(o.annual.retirement, 30000);
    const s = paycheck({ ...base, annualGross: 200000, retirementPct: 20, catchUp: "60to63" });
    close(s.annual.retirement, 35750);
  });

  it("deductions cannot exceed pay and per-period amounts sum to the year", () => {
    const r = paycheck({ ...base, annualGross: 10000, otherPreTaxPerPeriod: 1000, retirementPct: 50 });
    close(r.annual.otherPreTax, 10000);
    close(r.annual.retirement, 0);
    close(r.annual.net, 0);
    const m = paycheck({ ...base, frequency: "monthly", retirementPct: 5, stateRatePct: 4 });
    close(m.perPeriod.gross * 12, 75000);
    close(m.perPeriod.net * 12, m.annual.net);
  });

  it("hourly pay and validation", () => {
    expect(annualFromHourly(22, 40)).toBe(45760);
    expect(paycheckProblem(base)).toBeNull();
    expect(paycheckProblem({ ...base, annualGross: -1 })).toMatch(/zero or more/);
    expect(paycheckProblem({ ...base, retirementPct: 101 })).toMatch(/401\(k\)/);
    expect(paycheckProblem({ ...base, stateRatePct: 25 })).toMatch(/state/);
  });
});

/* ------------------------------------------------- state income tax */

// Expected values worked by hand from each state's published 2026 rate and
// deduction (sources in src/formulas/us-state-tax.ts).
describe("state income tax, stage 1", () => {
  const d75 = { ...base, retirementPct: 5 }; // $75,000 single, 5% 401(k): wages for income tax $71,250

  it("lists all 50 states and DC; only modeled states have rules", () => {
    expect(STATE_CODES.length).toBe(51);
    expect(Object.keys(STATE_RULES).sort()).toEqual([
      "AK", "CA", "FL", "GA", "IA", "IL", "KY", "MA", "MI", "MN", "NC", "NH", "NJ", "NV", "NY", "OH", "PA", "SD", "TN", "TX", "VA", "WA", "WY",
    ]);
    expect(stateRule("CO")).toBeNull();
    expect(stateRule("")).toBeNull();
  });

  it("no-tax states charge nothing and ignore the entered rate", () => {
    for (const st of ["TX", "FL", "WA", "NH", "TN"] as const) {
      const r = paycheck({ ...d75, state: st, stateRatePct: 4 });
      expect(r.annual.state).toBe(0);
      close(r.annual.net, 75000 - 3750 - 6845 - 4650 - 1087.5); // 58,667.50
      close(r.marginalCombinedPct, 22 + 7.65);
      expect(r.stateModeled).toBe(true);
    }
  });

  it("North Carolina: 3.99% after a $12,750 / $25,500 / $19,125 standard deduction", () => {
    close(paycheck({ ...d75, state: "NC" }).annual.state, (71250 - 12750) * 0.0399); // 2,334.15
    close(paycheck({ ...base, state: "NC", status: "mfj" }).annual.state, (75000 - 25500) * 0.0399);
    close(paycheck({ ...base, state: "NC", status: "hoh" }).annual.state, (75000 - 19125) * 0.0399);
    close(paycheck({ ...d75, state: "NC" }).marginalCombinedPct, 22 + 7.65 + 3.99);
  });

  it("Pennsylvania: 3.07% with no deduction, 401(k) taxed, Section 125 not", () => {
    close(paycheck({ ...d75, state: "PA" }).annual.state, 75000 * 0.0307); // 2,302.50
    close(paycheck({ ...base, state: "PA", otherPreTaxPerPeriod: 100 }).annual.state, (75000 - 2600) * 0.0307);
  });

  it("Georgia: 4.99% after $15,000 ($30,000 joint)", () => {
    close(paycheck({ ...base, annualGross: 100000, status: "mfj", state: "GA" }).annual.state, 70000 * 0.0499); // 3,493
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "GA" }).annual.state, 45000 * 0.0499);
  });

  it("Illinois: 4.95% after $2,925 per person, lost above $250,000 ($500,000 joint)", () => {
    close(paycheck({ ...base, annualGross: 60000, state: "IL" }).annual.state, 57075 * 0.0495);
    close(paycheck({ ...base, annualGross: 300000, state: "IL" }).annual.state, 300000 * 0.0495);
    close(paycheck({ ...base, annualGross: 300000, status: "mfj", state: "IL" }).annual.state, (300000 - 5850) * 0.0495);
  });

  it("Iowa: 3.8% of federal taxable income less a $40 / $80 credit, never below zero", () => {
    // $60,000 single: federal taxable 60,000 - 16,100 = 43,900.
    close(paycheck({ ...base, annualGross: 60000, state: "IA" }).annual.state, 43900 * 0.038 - 40); // 1,628.20
    close(paycheck({ ...base, annualGross: 60000, status: "mfj", state: "IA" }).annual.state, (60000 - 32200) * 0.038 - 80);
    expect(paycheck({ ...base, annualGross: 16500, state: "IA" }).annual.state).toBe(0); // 400 x 3.8% = 15.20 < 40
    expect(paycheck({ ...base, annualGross: 16500, state: "IA" }).marginalStatePct).toBe(0);
  });

  it("Michigan: 4.25% after $5,900 per person, on wages after 401(k) and Section 125", () => {
    // $75,000 single, 5% 401(k): wages 71,250; taxable 65,350; x 4.25% = 2,777.375.
    close(paycheck({ ...d75, state: "MI" }).annual.state, (71250 - 5900) * 0.0425);
    // $60,000 joint, no 401(k): taxable 48,200; x 4.25% = 2,048.50.
    close(paycheck({ ...base, annualGross: 60000, status: "mfj", state: "MI" }).annual.state, 2048.5);
    // Head of household gets one exemption, like single.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "MI" }).annual.state, (60000 - 5900) * 0.0425);
    expect(paycheck({ ...base, annualGross: 5000, state: "MI" }).annual.state).toBe(0);
  });

  it("Massachusetts: 5% after exemptions and up to $2,000 of FICA, 4% surtax over $1,107,750", () => {
    // $75,000 single, 5% 401(k): wages 71,250; FICA 75,000 x 7.65% = 5,737.50, capped at 2,000.
    // Taxable 71,250 - 4,400 - 2,000 = 64,850; x 5% = 3,242.50.
    close(paycheck({ ...d75, state: "MA" }).annual.state, 3242.5);
    // $20,000 single: FICA 1,530 (under the cap). Taxable 20,000 - 4,400 - 1,530 = 14,070; x 5% = 703.50.
    close(paycheck({ ...base, annualGross: 20000, state: "MA" }).annual.state, 703.5);
    // $60,000 joint: taxable 60,000 - 8,800 - 2,000 = 49,200; x 5% = 2,460.
    close(paycheck({ ...base, annualGross: 60000, status: "mfj", state: "MA" }).annual.state, 2460);
    // $60,000 head of household: 60,000 - 6,800 - 2,000 = 51,200; x 5% = 2,560.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "MA" }).annual.state, 2560);
    // $1,500,000 single: taxable 1,493,600; 74,680 + 4% x (1,493,600 - 1,107,750) = 74,680 + 15,434 = 90,114.
    const hi = paycheck({ ...base, annualGross: 1500000, state: "MA" });
    close(hi.annual.state, 90114);
    expect(hi.marginalStatePct).toBe(9);
  });

  it("Kentucky: 3.5% after $3,360, plus a local rate on the same wages", () => {
    // $50,000 head of household, $100 a paycheck Section 125: wages 47,400.
    close(paycheck({ ...base, annualGross: 50000, status: "hoh", otherPreTaxPerPeriod: 100, state: "KY" }).annual.state, 44040 * 0.035);
    const r = paycheck({ ...d75, state: "KY", localRatePct: 2.25 });
    close(r.annual.state, (71250 - 3360) * 0.035); // 2,376.15
    close(r.annual.local, 71250 * 0.0225); // 1,603.125
    close(r.annual.net, 58667.5 - 2376.15 - 1603.125);
    close(r.marginalCombinedPct, 22 + 7.65 + 3.5 + 2.25);
  });

  it("states not modeled yet use the entered rate; validation follows the state", () => {
    const co = paycheck({ ...d75, state: "CO", stateRatePct: 4 });
    expect(co.stateModeled).toBe(false);
    close(co.annual.state, 2850);
    expect(paycheckProblem({ ...base, state: "TX", stateRatePct: 30 })).toBeNull();
    expect(paycheckProblem({ ...base, state: "CA", stateRatePct: 30 })).toBeNull();
    expect(paycheckProblem({ ...base, state: "CO", stateRatePct: 30 })).toMatch(/state/);
    expect(paycheckProblem({ ...base, localRatePct: 11 })).toMatch(/local/);
  });
});

// Stage 2 bracket states. Expected values worked by hand from the published
// 2026 rate schedules (base amount + rate x excess), sources in us-state-tax.ts.
describe("state income tax, stage 2 brackets", () => {
  it("California: schedule X after $5,900, less the $158 credit", () => {
    // $75,000 single, 5% 401(k): CA taxable 71,250 - 5,900 = 65,350 (8% band from 59,498).
    const r = paycheck({ ...base, retirementPct: 5, state: "CA" });
    close(r.stateTaxable, 65350);
    close(r.annual.state, 2054.96 + 0.08 * (65350 - 59498) - 158); // 2,365.12
    close(r.marginalStatePct, 8);
    // $150,000 joint: 138,200 taxable in the 8% band of schedule Y, less $316.
    close(paycheck({ ...base, annualGross: 150000, status: "mfj", state: "CA" }).annual.state, 4109.92 + 0.08 * (138200 - 118996) - 316);
    // Head of household uses schedule Z with the $11,800 deduction and $158 credit.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "CA" }).annual.state, 229.27 + 0.02 * (48200 - 22927) - 158);
    // Low income: the credit cannot take the tax below zero.
    expect(paycheck({ ...base, annualGross: 15000, state: "CA" }).annual.state).toBe(0); // taxable 9,100: 1% = 91 < 158
    expect(paycheck({ ...base, annualGross: 15000, state: "CA" }).marginalStatePct).toBe(0);
  });

  it("California: 1% Behavioral Health Services Tax over $1 million of taxable income", () => {
    const r = paycheck({ ...base, annualGross: 1205900, frequency: "annual", state: "CA" }); // taxable 1,200,000
    close(r.annual.state, 74675.27 + 0.123 * (1200000 - 768213) - 158 + 0.01 * 200000);
    close(r.marginalStatePct, 13.3);
  });

  it("New York: table below $107,650 of AGI", () => {
    // $60,000 single: taxable 52,000 in the 5.4% band from 13,900.
    close(paycheck({ ...base, annualGross: 60000, state: "NY" }).annual.state, 586 + 0.054 * (52000 - 13900)); // 2,643.40
    close(paycheck({ ...base, annualGross: 60000, status: "mfj", state: "NY" }).annual.state, 1174 + 0.054 * (43950 - 27900));
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "NY" }).annual.state, 879 + 0.054 * (48800 - 20900));
    close(paycheck({ ...base, annualGross: 60000, state: "NY" }).marginalStatePct, 5.4);
  });

  it("New York: worksheet 7 phases in a flat 5.9% between $107,650 and $157,650 of AGI", () => {
    // $150,000 single: AGI 150,000, taxable 142,000. Table 4,191 + 5.9% x 61,350 = 7,810.65;
    // flat 5.9% x 142,000 = 8,378; phase-in (150,000 - 107,650) / 50,000 = 0.847.
    close(paycheck({ ...base, annualGross: 150000, state: "NY" }).annual.state, 7810.65 + (8378 - 7810.65) * 0.847); // 8,291.20
    // From $157,650 of AGI the whole taxable income is at 5.9%.
    close(paycheck({ ...base, annualGross: 200000, state: "NY" }).annual.state, 192000 * 0.059);
  });

  it("New York: worksheet 8 adds the recapture base and benefit above $215,400", () => {
    // $250,000 single: taxable 242,000. Table 12,141 + 6.85% x 26,600; + 567 + 2,047 x 0.692.
    const r = paycheck({ ...base, annualGross: 250000, state: "NY" });
    close(r.annual.state, 12141 + 0.0685 * 26600 + 567 + 2047 * 0.692); // 15,946.62
    // Fully phased in: about 6.85% of all taxable income (the published amounts are rounded).
    close(paycheck({ ...base, annualGross: 300000, state: "NY" }).annual.state, 12141 + 0.0685 * 76600 + 567 + 2047); // 20,002.10
    // Joint worksheet 2: $200,000 MFJ, taxable 183,950, AGI over 161,550 by 38,450.
    close(
      paycheck({ ...base, annualGross: 200000, status: "mfj", state: "NY" }).annual.state,
      8391 + 0.059 * (183950 - 161550) + 333 + 807 * 0.769,
    );
  });

  it("New York: 10.9% of all taxable income above $25 million of AGI", () => {
    close(paycheck({ ...base, annualGross: 30000000, frequency: "annual", state: "NY" }).annual.state, (30000000 - 8000) * 0.109);
  });
});

// Stage 3 bracket states. Expected values worked by hand from each state's
// published 2026 schedule, sources in us-state-tax.ts. No 401(k) or Section
// 125 deduction unless stated, so wages = federal AGI = gross.
describe("state income tax, stage 3 brackets", () => {
  it("Ohio: $332 plus 2.75% over $26,050, after an exemption that depends on income", () => {
    // $60,000 single: exemption $2,150 (MAGI $40,001 to $80,000), taxable 57,850.
    const r = paycheck({ ...base, annualGross: 60000, state: "OH" });
    close(r.stateTaxable, 57850);
    close(r.annual.state, 332 + 0.0275 * (57850 - 26050)); // 1,206.50
    close(r.marginalStatePct, 2.75);
    // $150,000 joint: two exemptions of $1,900, taxable 146,200.
    close(paycheck({ ...base, annualGross: 150000, status: "mfj", state: "OH" }).annual.state, 332 + 0.0275 * (146200 - 26050)); // 3,636.125
    // The booklet's example: taxable $68,050 owes $1,487 ($70,200 less the $2,150 exemption).
    close(paycheck({ ...base, annualGross: 70200, state: "OH" }).annual.state, 1487);
    // $30,000 single: exemption $2,400, taxable 27,600, under $30,000 so the $20 exemption credit applies.
    close(paycheck({ ...base, annualGross: 30000, state: "OH" }).annual.state, 332 + 0.0275 * 1550 - 20); // 354.625
    // Taxable income up to $26,050 is not taxed: $28,000 less $2,400 = 25,600.
    expect(paycheck({ ...base, annualGross: 28000, state: "OH" }).annual.state).toBe(0);
    // From $500,000 of MAGI there is no exemption.
    close(paycheck({ ...base, annualGross: 500000, frequency: "annual", state: "OH" }).annual.state, 332 + 0.0275 * (500000 - 26050)); // 13,365.625
  });

  it("New Jersey: Table A for single, Table B for joint and head of household, $1,000 exemptions", () => {
    // Checked with the published 'multiply, then subtract' form of each table.
    // $60,000 single: taxable 59,000 in the 5.525% band of Table A.
    close(paycheck({ ...base, annualGross: 60000, state: "NJ" }).annual.state, 59000 * 0.05525 - 1492.5); // 1,767.25
    // $150,000 joint: taxable 148,000 in the 5.525% band of Table B.
    close(paycheck({ ...base, annualGross: 150000, status: "mfj", state: "NJ" }).annual.state, 148000 * 0.05525 - 2775); // 5,402
    // $60,000 head of household: Table B, taxable 59,000 in the 2.45% band.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "NJ" }).annual.state, 59000 * 0.0245 - 420); // 1,025.50
    // $1.2 million single: the 10.75% band.
    close(paycheck({ ...base, annualGross: 1200000, frequency: "annual", state: "NJ" }).annual.state, 1199000 * 0.1075 - 32926.25); // 95,966.25
  });

  it("New Jersey: 401(k) excluded, Section 125 taxed, no tax at or below the filing threshold", () => {
    // $60,000 single, 5% 401(k) ($3,000), $100 a paycheck Section 125 ($2,600): NJ wages 57,000.
    const r = paycheck({ ...base, annualGross: 60000, retirementPct: 5, otherPreTaxPerPeriod: 100, state: "NJ" });
    close(r.stateTaxable, 56000);
    close(r.annual.state, 56000 * 0.05525 - 1492.5); // 1,601.50
    expect(paycheck({ ...base, annualGross: 10000, state: "NJ" }).annual.state).toBe(0);
    close(paycheck({ ...base, annualGross: 10001, state: "NJ" }).annual.state, 9001 * 0.014);
    expect(paycheck({ ...base, annualGross: 20000, status: "mfj", state: "NJ" }).annual.state).toBe(0);
  });

  it("Virginia: 2% to 5.75% after the $8,750 / $17,500 standard deduction and $930 exemptions", () => {
    // $60,000 single: taxable 60,000 - 8,750 - 930 = 50,320; $720 plus 5.75% over $17,000.
    close(paycheck({ ...base, annualGross: 60000, state: "VA" }).annual.state, 720 + 0.0575 * (50320 - 17000)); // 2,635.90
    // $150,000 joint: taxable 150,000 - 17,500 - 1,860 = 130,640.
    close(paycheck({ ...base, annualGross: 150000, status: "mfj", state: "VA" }).annual.state, 720 + 0.0575 * (130640 - 17000)); // 7,254.30
    // Head of household files as single in Virginia.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "VA" }).annual.state, 2635.9);
    // Low income through the lower brackets: $12,000 single, taxable 2,320 at 2%.
    close(paycheck({ ...base, annualGross: 12000, state: "VA" }).annual.state, 2320 * 0.02);
    close(paycheck({ ...base, annualGross: 60000, state: "VA" }).marginalStatePct, 5.75);
  });

  it("Minnesota: 5.35% to 9.85% after the standard deduction", () => {
    // $60,000 single: taxable 60,000 - 15,300 = 44,700.
    close(paycheck({ ...base, annualGross: 60000, state: "MN" }).annual.state, 0.0535 * 33310 + 0.068 * (44700 - 33310)); // 2,556.605
    // $150,000 joint: taxable 150,000 - 30,600 = 119,400.
    close(paycheck({ ...base, annualGross: 150000, status: "mfj", state: "MN" }).annual.state, 0.0535 * 48700 + 0.068 * (119400 - 48700)); // 7,413.05
    // $60,000 head of household: taxable 37,000, all in the 5.35% band.
    close(paycheck({ ...base, annualGross: 60000, status: "hoh", state: "MN" }).annual.state, 0.0535 * 37000);
    close(paycheck({ ...base, annualGross: 60000, state: "MN" }).marginalStatePct, 6.8);
  });

  it("Minnesota: the standard deduction shrinks above $244,400 of AGI", () => {
    // $300,000 single: cut 3% x 55,600 = 1,668; deduction 13,632; taxable 286,368.
    const r = paycheck({ ...base, annualGross: 300000, frequency: "annual", state: "MN" });
    close(r.stateTaxable, 286368);
    close(r.annual.state, 0.0535 * 33310 + 0.068 * (109430 - 33310) + 0.0785 * (203150 - 109430) + 0.0985 * (286368 - 203150)); // 22,512.238
    // $400,000 single: cut 3% x 93,400 + 10% x 62,200 = 9,022, under 80% of 15,300 (12,240).
    close(paycheck({ ...base, annualGross: 400000, frequency: "annual", state: "MN" }).stateTaxable, 400000 - (15300 - 9022));
    // $600,000 single: the cut is capped at 80%, leaving a $3,060 deduction.
    close(paycheck({ ...base, annualGross: 600000, frequency: "annual", state: "MN" }).stateTaxable, 600000 - 3060);
  });
});

/* ---------------------------------------------------- retirement-401k */

const K: K401Input = {
  currentAge: 35,
  retireAge: 65,
  balance: 25000,
  salary: 75000,
  raisePct: 3,
  employeePct: 8,
  matchPct: 50,
  matchUpToPct: 6,
  returnPct: 7,
};

describe("401(k) limits and contributions", () => {
  it("2026 limits with catch-ups by age", () => {
    expect(deferralLimit("under50")).toBe(24500);
    expect(deferralLimit("50plus")).toBe(32500);
    expect(deferralLimit("60to63")).toBe(35750);
    expect([49, 50, 59, 60, 63, 64].map(catchUpBand)).toEqual(["under50", "50plus", "50plus", "60to63", "60to63", "50plus"]);
  });

  it("match applies only up to the cap", () => {
    expect(yearContributions(75000, 35, 6, 50, 6)).toEqual({ employee: 4500, employer: 2250, capped: false });
    expect(yearContributions(75000, 35, 8, 50, 6).employer).toBe(2250);
    expect(yearContributions(75000, 35, 3, 50, 6).employer).toBe(1125);
  });

  it("deferral cap and the match on the capped amount", () => {
    expect(yearContributions(200000, 45, 30, 50, 6)).toEqual({ employee: 24500, employer: 6000, capped: true });
    expect(yearContributions(200000, 61, 30, 50, 6).employee).toBe(35750);
    expect(yearContributions(200000, 64, 30, 50, 6).employee).toBe(32500);
  });

  it("annual additions limit of $72,000 caps the employer (catch-ups excluded)", () => {
    // 200% match up to 50% of $300,000 would be $49,000 on a $24,500 deferral.
    const c = yearContributions(300000, 40, 50, 200, 50);
    expect(c.employee).toBe(24500);
    expect(c.employer).toBe(72000 - 24500);
  });
});

describe("401(k) projection", () => {
  it("0% return adds up contributions exactly", () => {
    const r = project401k({ ...K, returnPct: 0, raisePct: 0 });
    expect(r.years).toBe(30);
    close(r.totalEmployee, 180000);
    close(r.totalEmployer, 67500);
    close(r.finalBalance, 272500);
    close(r.totalGrowth, 0);
  });

  it("one year with no contributions grows by exactly the annual return", () => {
    close(project401k({ ...K, retireAge: 36, salary: 0 }).finalBalance, 26750);
  });

  it("first year: monthly deposits of a year's contributions", () => {
    // 25,000 x 1.07 + (8,250 / 12) x ((1.07 - 1) / monthly rate)
    const m = Math.pow(1.07, 1 / 12) - 1;
    const r = project401k(K);
    close(r.rows[0].endBalance, 26750 + (8250 / 12) * (0.07 / m));
    close(r.finalBalance, r.startBalance + r.totalEmployee + r.totalEmployer + r.totalGrowth);
    expect(Math.round(r.finalBalance)).toBe(1293602);
  });

  it("validation", () => {
    expect(k401Problem(K)).toBeNull();
    expect(k401Problem({ ...K, retireAge: 35 })).toMatch(/later/);
    expect(k401Problem({ ...K, salary: Number.NaN })).toMatch(/every field/);
  });
});

/* ---------------------------------------------------------- Components */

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

describe("PaycheckCalculator", () => {
  it("shows the default result in dollars", () => {
    const d = mount(PaycheckCalculator);
    expect(d.text("#net-value")).toBe("$2,146.83");
    expect(d.text("#effective-rate")).toBe("20.58%");
    expect(d.text("#marginal-federal")).toBe("22%");
    expect(d.text("#marginal-combined")).toBe("33.65%");
    expect(d.text('[data-annual="net"]')).toBe("$55,817.50");
    expect(d.text('[data-annual="federal"]')).toBe("-$6,845.00");
    expect(d.q("#problem")).toBeNull();
  });

  it("switches filing status, frequency and hourly mode", () => {
    const d = mount(PaycheckCalculator);
    d.set("#k401", "0");
    d.set("#state-rate", "0");
    d.set("#salary", "90000");
    d.set("#frequency", "monthly");
    d.set("#status", "hoh");
    expect(d.text("#net-value")).toBe("$6,297.25");
    d.click('[data-mode="hourly"]');
    d.set("#hourly-rate", "22");
    d.set("#hours", "40");
    d.set("#frequency", "weekly");
    d.set("#status", "single");
    expect(d.text("#net-value")).toBe("$749.00");
  });

  it("shows the 401(k) cap notice and a problem notice", () => {
    const d = mount(PaycheckCalculator);
    d.set("#salary", "200000");
    d.set("#k401", "15");
    expect(d.text("#capped")).toMatch(/\$24,500/);
    d.set("#age", "50plus");
    expect(d.q("#capped")).toBeNull();
    d.set("#state-rate", "30");
    expect(d.q("#problem")?.getAttribute("role")).toBe("alert");
    expect(d.text("#net-value")).toBe("-");
  });

  it("picks a state: exact tax for modeled states, a rate box for the rest", () => {
    const d = mount(PaycheckCalculator);
    d.set("#us-state", "TX");
    expect(d.q("#state-rate")).toBeNull();
    expect(d.text("#state-rule")).toMatch(/Texas has no state income tax/);
    expect(d.text("#net-value")).toBe("$2,256.44");
    d.set("#us-state", "NC");
    expect(d.text("#state-rule")).toMatch(/3.99%/);
    expect(d.text('[data-annual="state"]')).toBe("-$2,334.15");
    expect(d.text("#net-value")).toBe("$2,166.67");
    d.set("#us-state", "CA");
    expect(d.q("#state-rate")).toBeNull();
    expect(d.text("#state-rule")).toMatch(/12.3%/);
    expect(d.text('[data-annual="state"]')).toBe("-$2,365.12");
    expect(d.text("#net-value")).toBe("$2,165.48");
    d.set("#us-state", "NY");
    expect(d.text('[data-annual="state"]')).toBe("-$3,250.90");
    expect(d.text("#net-value")).toBe("$2,131.41");
    d.set("#us-state", "CO");
    expect(d.q("#state-rate")).not.toBeNull();
    expect(d.text(".calc-form")).toMatch(/Exact tables for Colorado are coming; enter your rate/);
    expect(d.text("#net-value")).toBe("$2,146.83");
    d.set("#us-state", "KY");
    d.set("#local-rate", "2.25");
    expect(d.text('[data-annual="local"]')).toBe("-$1,603.13");
    expect(d.text("#net-value")).toBe("$2,103.39");
  });
});

describe("401(k) Calculator", () => {
  it("shows the default projection", () => {
    const d = mount(K401Calculator);
    expect(d.text("#final-balance")).toBe("$1,293,602.06");
    expect(d.text("#total-employee")).toBe("$285,452.49");
    expect(d.text("#total-employer")).toBe("$107,044.69");
    expect(d.text("#total-growth")).toBe("$876,104.88");
    expect(d.q("#schedule")?.querySelectorAll("tbody tr").length).toBe(30);
    expect(d.q("#capped")).toBeNull();
  });

  it("marks capped years and rejects a retirement age before the current age", () => {
    const d = mount(K401Calculator);
    d.set("#current-age", "55");
    d.set("#retire-age", "67");
    d.set("#balance", "400000");
    d.set("#salary", "180000");
    d.set("#raise", "0");
    d.set("#employee-pct", "25");
    d.set("#return", "6");
    expect(d.text("#final-balance")).toBe("$1,479,041.12");
    expect(d.q("#capped")).not.toBeNull();
    d.set("#retire-age", "50");
    expect(d.text("#problem")).toMatch(/later than your current age/);
    expect(d.text("#final-balance")).toBe("-");
    expect(d.q("#schedule")).toBeNull();
  });
});
