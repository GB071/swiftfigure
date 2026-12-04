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

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

/* ------------------------------------------------------------- us-tax */

describe("2027 federal parameters", () => {
  it("standard deductions", () => {
    expect(STANDARD_DEDUCTION).toEqual({ single: 16600, mfj: 33200, hoh: 24925 });
  });

  it("tax at each bracket top matches the base amounts in Rev. Proc. 2026-35", () => {
    // "The Tax Is: $X plus N% of the excess over $T" - $X is the tax at $T.
    const bases: Record<FilingStatus, number[]> = {
      single: [0, 1280, 5987, 18549, 42357, 60349, 199237.75],
      mfj: [0, 2560, 11974, 37098, 84714, 120698, 213290.5],
      hoh: [0, 1825, 7993, 16672, 40480, 58480, 197360],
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
    expect(SOCIAL_SECURITY_WAGE_BASE).toBe(192300);
    close(socialSecurityTax(100000), 6200);
    close(socialSecurityTax(192300), 11922.6);
    close(socialSecurityTax(192301), 11922.6);
    close(socialSecurityTax(1e7), 11922.6);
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
    close(r.taxableIncome, 58400);
    close(r.annual.federal, 7389.5); // 1,280 + 12% x 39,225 + 22% x 6,375
    close(r.annual.socialSecurity, 4650);
    close(r.annual.medicare, 1087.5);
    close(r.annual.net, 61873);
    close(r.perPeriod.net, 61873 / 26);
    expect(r.marginalFederalPct).toBe(22);
    close(r.marginalCombinedPct, 29.65);
  });

  it("401(k) cuts income tax but not FICA; Section 125 cuts both", () => {
    const k = paycheck({ ...base, retirementPct: 10 });
    close(k.annual.retirement, 7500);
    close(k.annual.federal, 5852); // taxable 50,900, now inside the 12% band: 1,280 + 12% x 38,100
    close(k.annual.socialSecurity, 4650);
    close(k.annual.medicare, 1087.5);

    const h = paycheck({ ...base, otherPreTaxPerPeriod: 200 });
    close(h.annual.otherPreTax, 5200);
    close(h.ficaWages, 69800);
    close(h.annual.socialSecurity, 69800 * 0.062);
    close(h.annual.medicare, 69800 * 0.0145);
    close(h.annual.federal, 7389.5 - 0.22 * 5200);
  });

  it("worked example: $60,000, 6% 401(k), $100 a paycheck health, 5% state", () => {
    const r = paycheck({ ...base, annualGross: 60000, retirementPct: 6, otherPreTaxPerPeriod: 100, stateRatePct: 5 });
    close(r.taxableIncome, 37200);
    close(r.annual.federal, 4208);
    close(r.annual.state, 2690);
    close(r.annual.net, 42510.9);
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
      close(r.annual.socialSecurity, 11922.6);
    }
    // The marginal rate drops Social Security above the wage base and adds 0.9% above $200,000.
    close(paycheck({ ...base, annualGross: 195000 }).marginalCombinedPct, 24 + 1.45);
    close(paycheck({ ...base, annualGross: 250000 }).marginalCombinedPct, 32 + 1.45 + 0.9);
  });

  it("caps the 401(k) at the limit for the age band", () => {
    const u = paycheck({ ...base, annualGross: 200000, retirementPct: 15 });
    expect(u.retirementCapped).toBe(true);
    close(u.annual.retirement, 25500);
    const o = paycheck({ ...base, annualGross: 200000, retirementPct: 15, catchUp: "50plus" });
    expect(o.retirementCapped).toBe(false);
    close(o.annual.retirement, 30000);
    const s = paycheck({ ...base, annualGross: 200000, retirementPct: 20, catchUp: "60to63" });
    close(s.annual.retirement, 37250);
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
  it("2027 limits with catch-ups by age", () => {
    expect(deferralLimit("under50")).toBe(25500);
    expect(deferralLimit("50plus")).toBe(34000);
    expect(deferralLimit("60to63")).toBe(37250);
    expect([49, 50, 59, 60, 63, 64].map(catchUpBand)).toEqual(["under50", "50plus", "50plus", "60to63", "60to63", "50plus"]);
  });

  it("match applies only up to the cap", () => {
    expect(yearContributions(75000, 35, 6, 50, 6)).toEqual({ employee: 4500, employer: 2250, capped: false });
    expect(yearContributions(75000, 35, 8, 50, 6).employer).toBe(2250);
    expect(yearContributions(75000, 35, 3, 50, 6).employer).toBe(1125);
  });

  it("deferral cap and the match on the capped amount", () => {
    expect(yearContributions(200000, 45, 30, 50, 6)).toEqual({ employee: 25500, employer: 6000, capped: true });
    expect(yearContributions(200000, 61, 30, 50, 6).employee).toBe(37250);
    expect(yearContributions(200000, 64, 30, 50, 6).employee).toBe(34000);
  });

  it("annual additions limit of $75,000 caps the employer (catch-ups excluded)", () => {
    // 200% match up to 50% of $300,000 would be $51,000 on a $25,500 deferral.
    const c = yearContributions(300000, 40, 50, 200, 50);
    expect(c.employee).toBe(25500);
    expect(c.employer).toBe(75000 - 25500);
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
    expect(d.text("#net-value")).toBe("$2,157.62");
    expect(d.text("#effective-rate")).toBe("20.2%");
    expect(d.text("#marginal-federal")).toBe("22%");
    expect(d.text("#marginal-combined")).toBe("33.65%");
    expect(d.text('[data-annual="net"]')).toBe("$56,098.00");
    expect(d.text('[data-annual="federal"]')).toBe("-$6,564.50");
    expect(d.q("#problem")).toBeNull();
  });

  it("switches filing status, frequency and hourly mode", () => {
    const d = mount(PaycheckCalculator);
    d.set("#k401", "0");
    d.set("#state-rate", "0");
    d.set("#salary", "90000");
    d.set("#frequency", "monthly");
    d.set("#status", "hoh");
    expect(d.text("#net-value")).toBe("$6,305.92");
    d.click('[data-mode="hourly"]');
    d.set("#hourly-rate", "22");
    d.set("#hours", "40");
    d.set("#frequency", "weekly");
    d.set("#status", "single");
    expect(d.text("#net-value")).toBe("$750.31");
  });

  it("shows the 401(k) cap notice and a problem notice", () => {
    const d = mount(PaycheckCalculator);
    d.set("#salary", "200000");
    d.set("#k401", "15");
    expect(d.text("#capped")).toMatch(/\$25,500/);
    d.set("#age", "50plus");
    expect(d.q("#capped")).toBeNull();
    d.set("#state-rate", "30");
    expect(d.q("#problem")?.getAttribute("role")).toBe("alert");
    expect(d.text("#net-value")).toBe("-");
  });
});

describe("401(k) Calculator", () => {
  it("shows the default projection", () => {
    const d = mount(K401Calculator);
    expect(d.text("#final-balance")).toBe("$1,293,602");
    expect(d.text("#total-employee")).toBe("$285,452");
    expect(d.text("#total-employer")).toBe("$107,045");
    expect(d.text("#total-growth")).toBe("$876,105");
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
    expect(d.text("#final-balance")).toBe("$1,505,035");
    expect(d.q("#capped")).not.toBeNull();
    d.set("#retire-age", "50");
    expect(d.text("#problem")).toMatch(/later than your current age/);
    expect(d.text("#final-balance")).toBe("-");
    expect(d.q("#schedule")).toBeNull();
  });
});
