// Independent correctness checks for the financial-maths calculators
// (loan, car loan, personal loan, mortgage, CD, savings, investment, mutual
// fund, compound interest, retirement, savings goal, inflation, credit card
// payoff, 401(k)).
//
// Expected values come from textbook closed forms written here from scratch
// (not from src/formulas), or from well-known published values:
// - Amortizing payment M = P r / (1 - (1 + r)^-n), r = APR / 12. Standard
//   check values: $200,000 at 6% for 30 years = $1,199.10 a month and
//   $100,000 at 5% for 30 years = $536.82 a month (published in countless
//   amortization tables, e.g. any bank mortgage table).
// - Balance after k payments: B_k = P (1 + r)^k - M ((1 + r)^k - 1) / r.
// - Compound interest A = P (1 + r/n)^(n t).
// - Future value of an annuity: ordinary FV = M ((1 + i)^n - 1) / i,
//   annuity due = ordinary x (1 + i).
// - Sinking fund (end-of-month deposits): D = gap x i / ((1 + i)^n - 1).
// - PMI: Homeowners Protection Act, 12 U.S.C. 4901-4902, as summarized by
//   the CFPB (checked 2026-12-01):
//   https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/
//   request at 80% of original value on the scheduled date, automatic at
//   78% scheduled, final termination the month after the midpoint.
// - 401(k) 2026 limits checked 2026-12-01 on irs.gov:
//   https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500
//   (402(g) $24,500, age 50+ catch-up $8,000, age 60-63 catch-up $11,250)
//   https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
//   (415(c) $72,000, 401(a)(17) $360,000). 415(c) is the LESSER of $72,000
//   and 100% of compensation (26 U.S.C. 415(c)(1)).
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import LoanCalculator from "@/calculators/financial/loan-calculator";
import CarLoanCalculator from "@/calculators/financial/car-loan-calculator";
import PersonalLoanCalculator from "@/calculators/financial/personal-loan-calculator";
import MortgageCalculator from "@/calculators/financial/mortgage-calculator";
import CdCalculator from "@/calculators/financial/cd-calculator";
import SavingsCalculator from "@/calculators/financial/savings-calculator";
import InvestmentCalculator from "@/calculators/financial/investment-calculator";
import MutualFundCalculator from "@/calculators/financial/mutual-fund-calculator";
import CompoundCalculator from "@/calculators/financial/compound-interest-calculator";
import RetirementCalculator from "@/calculators/financial/retirement-calculator";
import SavingsGoalCalculator from "@/calculators/financial/savings-goal-calculator";
import InflationCalculator from "@/calculators/financial/inflation-calculator";
import CreditCardCalculator from "@/calculators/financial/credit-card-payoff-calculator";
import K401Calculator from "@/calculators/financial/401k-calculator";

import { amortizationSchedule, amortizingLoan } from "@/formulas/loan";
import { mortgage, repaymentMonths } from "@/formulas/mortgage";
import { cdMaturity, compoundInterest, mutualFundLumpSum, mutualFundMonthly, regularSavings, retirementPlan } from "@/formulas/savings";
import { lumpSumFV, monthlyContributionFV, totalContributed } from "@/formulas/investment";
import { savingsGoal, savingsGoalSchedule } from "@/formulas/savings-goal";
import { cumulativeInflationPct, futureCost, purchasingPower, purchasingPowerLostPct, yearsToDouble } from "@/formulas/inflation";
import { payoffFixed, payoffInMonths, payoffMinimum, requiredPayment, yearlySummary } from "@/formulas/credit-card";
import {
  ANNUAL_ADDITIONS_LIMIT,
  CATCH_UP_50,
  CATCH_UP_60_63,
  COMPENSATION_LIMIT,
  DEFERRAL_LIMIT,
  catchUpBand,
  deferralLimit,
  project401k,
  yearContributions,
} from "@/formulas/retirement-401k";

/* ------------------------------------------------- Independent references */

/** Level payment, written as P r / (1 - (1 + r)^-n) (not the code's form). */
function refPayment(P: number, aprPct: number, months: number): number {
  const r = aprPct / 1200;
  if (r === 0) return P / months;
  return (P * r) / (1 - Math.pow(1 + r, -months));
}

/** Closed-form balance after k level payments. */
function refBalance(P: number, aprPct: number, months: number, k: number): number {
  const r = aprPct / 1200;
  const M = refPayment(P, aprPct, months);
  const g = Math.pow(1 + r, k);
  return P * g - (M * (g - 1)) / r;
}

/** First payment number whose scheduled closing balance is <= limit. */
function refFirstAtOrBelow(P: number, aprPct: number, months: number, limit: number): number {
  for (let k = 1; k <= months; k++) if (refBalance(P, aprPct, months, k) <= limit) return k;
  return months;
}

/** Ordinary annuity FV factor. */
const fvOrd = (i: number, n: number) => (i === 0 ? n : (Math.pow(1 + i, n) - 1) / i);
/** Annuity-due FV factor. */
const fvDue = (i: number, n: number) => fvOrd(i, n) * (1 + i);

/** Card payoff with a fixed payment, simulated here independently. */
function refCard(B: number, aprPct: number, pay: (owed: number) => number) {
  const i = aprPct / 1200;
  let bal = B;
  let interest = 0;
  let paid = 0;
  for (let m = 1; m <= 1200; m++) {
    const int = bal * i;
    const owed = bal + int;
    const p = Math.min(pay(owed), owed);
    if (p <= int) return null;
    interest += int;
    paid += p;
    bal = owed - p;
    if (bal < 1e-7) return { months: m, interest, paid, last: p };
  }
  return null;
}

/* ------------------------------------------------------------ DOM helper */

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
  return { q, text, set, click, container };
}

/** "$1,234" -> 1234; "-$5" -> -5. */
const money = (s: string) => {
  const neg = /^-|^\(|-\$/.test(s);
  const v = +s.replace(/[^0-9.]/g, "");
  return neg ? -v : v;
};

/* ======================================================= Amortizing loans */

describe("amortizingLoan vs the standard annuity formula", () => {
  it("matches published payment values", () => {
    expect(amortizingLoan(200000, 6, 30).payment).toBeCloseTo(1199.1, 2);
    expect(amortizingLoan(100000, 5, 30).payment).toBeCloseTo(536.82, 2);
    expect(refPayment(200000, 6, 360)).toBeCloseTo(1199.1, 2);
  });

  it("matches the reference over a grid of inputs, and totals add up", () => {
    for (const P of [1000, 25000, 360000, 5e7])
      for (const apr of [0.1, 3, 7.5, 12, 29.9, 100])
        for (const y of [1, 2.5, 5, 30, 50]) {
          const r = amortizingLoan(P, apr, y);
          const exp = refPayment(P, apr, y * 12);
          expect(r.payment / exp).toBeCloseTo(1, 10);
          expect(r.total).toBeCloseTo(r.payment * y * 12, 6);
          expect(r.interest + P).toBeCloseTo(r.total, 6);
        }
  });

  it("0% divides evenly", () => {
    const r = amortizingLoan(12000, 0, 2);
    expect(r.payment).toBe(500);
    expect(r.interest).toBe(0);
  });

  it("yearly schedule: principal sums to the loan, interest to total interest, balance ends at 0", () => {
    for (const [P, apr, y] of [
      [25000, 7.5, 5],
      [360000, 6.5, 30],
      [10000, 12, 3],
    ]) {
      const rows = amortizationSchedule(P, apr, y);
      expect(rows).toHaveLength(y);
      const princ = rows.reduce((s, x) => s + x.principalPaid, 0);
      const int = rows.reduce((s, x) => s + x.interestPaid, 0);
      expect(princ).toBeCloseTo(P, 4);
      expect(int).toBeCloseTo(amortizingLoan(P, apr, y).interest, 4);
      expect(Math.abs(rows[y - 1].balance)).toBeLessThan(1e-4);
      // Each year-end balance equals the closed form.
      rows.forEach((row, idx) => expect(row.balance).toBeCloseTo(refBalance(P, apr, y * 12, (idx + 1) * 12), 4));
    }
  });

  // Hand check of year 1 of the loan-calculator default (25,000 / 7.5% / 5y):
  // B_12 = 20,718 (article table) from the closed form.
  it("default loan year-1 figures match the article", () => {
    const row = amortizationSchedule(25000, 7.5, 5)[0];
    expect(Math.round(row.balance)).toBe(Math.round(refBalance(25000, 7.5, 60, 12)));
    expect(Math.round(row.balance)).toBe(20718);
    expect(Math.round(row.interestPaid)).toBe(1730);
  });
});

describe("Loan calculators (rendered)", () => {
  it("loan defaults: 25,000 at 7.5% over 5 years", () => {
    const d = mount(LoanCalculator);
    const M = refPayment(25000, 7.5, 60); // 500.95
    expect(money(d.text("#emi-value"))).toBeCloseTo(M, 2);
    expect(money(d.text("#interest-value"))).toBeCloseTo(M * 60 - 25000, 2); // 5,057
    expect(money(d.text("#total-value"))).toBeCloseTo(M * 60, 2); // 30,057
  });

  it("loan reacts to inputs (200,000 / 6% / 30y = 1,199)", () => {
    const d = mount(LoanCalculator);
    d.set("#amount", "200000");
    d.set("#rate", "6");
    d.set("#tenure", "30");
    expect(d.text("#emi-value")).toBe("$1,199.10");
    expect(money(d.text("#total-value"))).toBeCloseTo(refPayment(200000, 6, 360) * 360, 2);
  });

  // Fixed 2026-12-01: a 0-year term used to show total interest -25,000.
  it("loan with a 0-year term or no amount shows dashes and a notice, never negative interest", () => {
    expect(amortizingLoan(25000, 7.5, 0)).toEqual({ payment: 0, total: 0, interest: 0, months: 0 });
    for (const C of [LoanCalculator, CarLoanCalculator, PersonalLoanCalculator]) {
      const d = mount(C);
      const ids = C === LoanCalculator ? ["#emi-value", "#interest-value", "#total-value"] : ["#emi", "#interest", "#total"];
      d.set("#tenure", "0");
      for (const id of ids) expect(d.text(id)).toBe("-");
      expect(d.q("#problem")).not.toBeNull();
      d.set("#tenure", "5");
      d.set("#amount", "0");
      for (const id of ids) expect(d.text(id)).toBe("-");
      d.set("#amount", "25000");
      expect(d.q("#problem")).toBeNull();
      d.container.remove();
    }
  });

  it("mortgage with a 0-year term shows dashes, not negative interest", () => {
    const d = mount(MortgageCalculator);
    d.set("#tenure", "0");
    for (const id of ["#emi", "#interest", "#total", "#monthly-total"]) expect(d.text(id)).toBe("-");
    expect(d.q("#problem")).not.toBeNull();
  });

  it("car loan defaults: 25,000 at 7% over 5 years = 495 a month", () => {
    const d = mount(CarLoanCalculator);
    expect(money(d.text("#emi"))).toBeCloseTo(refPayment(25000, 7, 60), 2);
    expect(money(d.text("#interest"))).toBeCloseTo(refPayment(25000, 7, 60) * 60 - 25000, 2); // 4,701.80
    expect(money(d.text("#total"))).toBeCloseTo(refPayment(25000, 7, 60) * 60, 2); // 29,701.80
  });

  it("personal loan defaults: 10,000 at 12% over 3 years = 332 a month", () => {
    const d = mount(PersonalLoanCalculator);
    expect(money(d.text("#emi"))).toBeCloseTo(refPayment(10000, 12, 36), 2);
    expect(money(d.text("#interest"))).toBeCloseTo(refPayment(10000, 12, 36) * 36 - 10000, 2);
  });
});

/* ============================================================== Mortgage */

describe("mortgage maths", () => {
  const base = { loan: 360000, ratePct: 6.5, years: 30, homePrice: 400000 };

  it("P&I matches the annuity formula (360,000 / 6.5% / 30y = 2,275.44)", () => {
    expect(mortgage(base).payment).toBeCloseTo(2275.44, 2);
  });

  it("monthly breakdown: tax 1% of price, insurance /12, PMI 0.5% of loan /12", () => {
    const r = mortgage({ ...base, propertyTaxAnnual: 4000, insuranceAnnual: 1500, pmiRatePct: 0.5, hoaMonthly: 50 });
    expect(r.taxMonthly).toBeCloseTo(333.33, 2);
    expect(r.insuranceMonthly).toBe(125);
    expect(r.pmiMonthly).toBe(150);
    expect(r.monthlyTotal).toBeCloseTo(2275.44 + 333.33 + 125 + 150 + 50, 1);
    expect(r.monthlyTotalAfterPmi).toBeCloseTo(r.monthlyTotal - 150, 6);
    expect(r.ltvPct).toBe(90);
  });

  it("automatic PMI termination at 78% of value on the original schedule", () => {
    const r = mortgage({ ...base, pmiRatePct: 0.5, pmiRule: "auto78" });
    const k = refFirstAtOrBelow(360000, 6.5, 360, 0.78 * 400000);
    expect(k).toBe(109);
    expect(r.pmiMonths).toBe(k);
    expect(r.pmiTotal).toBeCloseTo(150 * k, 6);
  });

  it("PMI cancellation on request at 80% of value", () => {
    const r = mortgage({ ...base, pmiRatePct: 0.5, pmiRule: "request80" });
    expect(r.pmiMonths).toBe(refFirstAtOrBelow(360000, 6.5, 360, 320000)); // 95
    expect(r.pmiMonths).toBe(95);
  });

  it("overpayments do not bring the automatic 78% date forward, but do bring the 80% request date forward", () => {
    const auto = mortgage({ ...base, pmiRatePct: 0.5, pmiRule: "auto78", extraMonthly: 500 });
    expect(auto.pmiMonths).toBe(109);
    const req = mortgage({ ...base, pmiRatePct: 0.5, pmiRule: "request80", extraMonthly: 500 });
    // Independent: simulate the actual balance with $500 extra.
    const r = 6.5 / 1200;
    const M = refPayment(360000, 6.5, 360);
    let b = 360000;
    let k = 0;
    while (b > 320000) {
      k++;
      b -= M + 500 - b * r;
    }
    expect(req.pmiMonths).toBe(k);
  });

  it("final termination caps PMI at the midpoint (180 payments on 30 years)", () => {
    // 97% LTV at 12%: the scheduled 78% point is payment 208, past the midpoint.
    expect(refFirstAtOrBelow(388000, 12, 360, 312000)).toBe(208);
    const r = mortgage({ loan: 388000, ratePct: 12, years: 30, homePrice: 400000, pmiRatePct: 0.5 });
    expect(r.pmiMonths).toBe(180);
  });

  it("3% down at 6.5%: PMI for 144 payments (article down-payment table)", () => {
    expect(refFirstAtOrBelow(388000, 6.5, 360, 312000)).toBe(144);
    expect(mortgage({ loan: 388000, ratePct: 6.5, years: 30, homePrice: 400000, pmiRatePct: 0.5 }).pmiMonths).toBe(144);
  });

  it("no PMI at exactly 80% LTV or below", () => {
    expect(mortgage({ loan: 320000, ratePct: 6.5, years: 30, homePrice: 400000, pmiRatePct: 0.5 }).pmiMonthly).toBe(0);
    expect(mortgage({ loan: 300000, ratePct: 6.5, years: 30, homePrice: 400000, pmiRatePct: 0.5 }).pmiMonths).toBe(0);
  });

  it("extra payments: months, interest and totals match an independent simulation", () => {
    for (const extra of [100, 200, 500, 1000]) {
      const r = mortgage({ ...base, extraMonthly: extra });
      const rate = 6.5 / 1200;
      const M = refPayment(360000, 6.5, 360);
      let b = 360000;
      let n = 0;
      let I = 0;
      let lastPayment = 0;
      while (b > 1e-6) {
        n++;
        const i = b * rate;
        I += i;
        const pr = Math.min(M + extra - i, b);
        lastPayment = pr + i;
        b -= pr;
      }
      expect(r.months).toBe(n);
      expect(r.interest).toBeCloseTo(I, 4);
      expect(r.total).toBeCloseTo(360000 + I, 4);
      expect(r.interestSaved).toBeCloseTo(M * 360 - 360000 - I, 4);
      expect(r.monthsSaved).toBe(360 - n);
      // Final payment is the remainder, not a full payment.
      const lastRow = r.monthsList[r.monthsList.length - 1];
      expect(lastRow.principal + lastRow.interest).toBeCloseTo(lastPayment, 6);
      expect(lastPayment).toBeLessThanOrEqual(M + extra + 1e-9);
      // Yearly rows sum to the loan.
      expect(r.yearly.reduce((s, y) => s + y.principalPaid, 0)).toBeCloseTo(360000, 4);
      expect(r.yearly[r.yearly.length - 1].balance).toBeCloseTo(0, 6);
    }
    expect(mortgage({ ...base, extraMonthly: 200 }).months).toBe(287);
  });

  it("repaymentMonths without extra pays off exactly in n months", () => {
    const m = repaymentMonths(360000, 6.5, 30);
    expect(m).toHaveLength(360);
    expect(m.reduce((s, x) => s + x.principal, 0)).toBeCloseTo(360000, 6);
    expect(m[359].balance).toBe(0);
  });

  // Fixed 2026-12-01: the table used to stop after year 15 with $9,754 owing.
  it("yearly schedule for a 15.5-year term has a partial 16th year ending at zero", () => {
    const r = mortgage({ loan: 200000, ratePct: 6, years: 15.5, homePrice: 250000 });
    expect(r.months).toBe(186);
    expect(r.yearly).toHaveLength(16);
    expect(r.yearly[r.yearly.length - 1].balance).toBeCloseTo(0, 2);
    expect(r.yearly.reduce((s, y) => s + y.principalPaid, 0)).toBeCloseTo(200000, 4);
    expect(r.yearly[14].balance).toBeCloseTo(refBalance(200000, 6, 186, 180), 4);
    // Whole-year terms keep the old loop exactly.
    expect(mortgage({ loan: 200000, ratePct: 6, years: 15, homePrice: 250000 }).yearly).toEqual(amortizationSchedule(200000, 6, 15));
  });
});

describe("Mortgage calculator (rendered)", () => {
  it("defaults: 2,884 a month including tax, insurance and PMI; PMI stops after 109 payments", () => {
    const d = mount(MortgageCalculator);
    const pi = refPayment(360000, 6.5, 360);
    expect(money(d.text("#emi"))).toBeCloseTo(pi, 2);
    expect(money(d.text("#monthly-total"))).toBeCloseTo(pi + 4000 / 12 + 1500 / 12 + 150, 2);
    expect(money(d.text("#tax-monthly"))).toBeCloseTo(4000 / 12, 2);
    expect(money(d.text("#pmi-monthly"))).toBe(150);
    expect(d.text("#pmi-note")).toContain("109 payments");
    expect(money(d.text("#pmi-total"))).toBe(16350);
    expect(money(d.text("#interest"))).toBeCloseTo(pi * 360 - 360000, 2);
    expect(money(d.text("#total"))).toBeCloseTo(pi * 360, 2);
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(30);
  });

  it("extra 200 a month: 287 payments, schedule note and savings", () => {
    const d = mount(MortgageCalculator);
    d.click("#use-extra");
    expect(d.text("#payoff")).toContain("23 yr 11 mo");
    expect(d.text("#time-saved")).toBe("6 yr 1 mo");
    expect(money(d.text("#interest-saved"))).toBe(108916.85);
    expect(d.text("#schedule-note")).toContain("287 payments instead of 360");
  });
});

/* =========================================================== CD (lump) */

describe("cdMaturity = P(1 + r/n)^(nt)", () => {
  it("every compounding frequency, 10,000 at 5% for 5 years", () => {
    // Hand values: 10000*1.05^5 = 12762.82; 10000*1.025^10 = 12800.85;
    // 10000*1.0125^20 = 12820.37; 10000*(1+0.05/12)^60 = 12833.59.
    expect(cdMaturity(10000, 5, 5, 1).maturity).toBeCloseTo(12762.82, 2);
    expect(cdMaturity(10000, 5, 5, 2).maturity).toBeCloseTo(12800.85, 2);
    expect(cdMaturity(10000, 5, 5, 4).maturity).toBeCloseTo(12820.37, 2);
    expect(cdMaturity(10000, 5, 5, 12).maturity).toBeCloseTo(12833.59, 2);
  });

  it("interest = maturity - principal; 6-month term", () => {
    const r = cdMaturity(10000, 5, 0.5, 4);
    expect(r.maturity).toBeCloseTo(10000 * 1.0125 ** 2, 8);
    expect(r.interest).toBeCloseTo(r.maturity - 10000, 8);
  });

  it("renders the default (10,000 / 7% / 5y quarterly) and monthly option", () => {
    const d = mount(CdCalculator);
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * (1 + 0.07 / 4) ** 20, 2); // 14,148
    expect(money(d.text("#returns"))).toBeCloseTo(10000 * (1 + 0.07 / 4) ** 20 - 10000, 2);
  });
});

/* ===================================================== Regular savings */

describe("regularSavings = annuity due, monthly", () => {
  it("matches M((1+i)^n - 1)/i (1+i) and the article (200/mo, 5%, 5y = 13,658)", () => {
    const exp = 200 * fvDue(0.05 / 12, 60);
    expect(regularSavings(200, 5, 5).maturity).toBeCloseTo(exp, 6);
    expect(Math.round(exp)).toBe(13658);
    for (const [m, r, y] of [
      [10, 1, 1],
      [10000, 15, 10],
      [333, 7.3, 7],
    ]) {
      const s = regularSavings(m, r, y);
      expect(s.maturity).toBeCloseTo(m * fvDue(r / 1200, y * 12), 6);
      expect(s.deposited).toBe(m * y * 12);
      expect(s.interest).toBeCloseTo(s.maturity - s.deposited, 6);
    }
  });

  it("0% returns the deposits", () => {
    expect(regularSavings(200, 0, 5).maturity).toBe(12000);
  });

  // Fixed 2026-12-01: 2.55 years used to make 30 deposits but report 30.6.
  // Now months = round(years x 12) = 31, used for both.
  it("a term that is not whole months uses round(years x 12) deposits consistently", () => {
    const s = regularSavings(100, 5, 2.55);
    expect(s.deposited).toBe(3100);
    expect(s.maturity).toBeCloseTo(100 * fvDue(0.05 / 12, 31), 6);
    expect(regularSavings(100, 5, 2.5).deposited).toBe(3000);
    expect(mutualFundMonthly(100, 5, 2.55).invested).toBe(3100);
    expect(mutualFundMonthly(100, 5, 2.55).fv).toBeCloseTo(100 * fvDue(0.05 / 12, 31), 6);
  });

  it("renders the default (200/mo, 7%, 5y)", () => {
    const d = mount(SavingsCalculator);
    const exp = 200 * fvDue(0.07 / 12, 60);
    expect(money(d.text("#fv"))).toBeCloseTo(exp, 2);
    expect(money(d.text("#invested"))).toBe(12000);
    expect(money(d.text("#returns"))).toBeCloseTo(exp - 12000, 2);
  });
});

/* ========================================================== Investment */

describe("investment calculator maths", () => {
  it("monthly contribution = annuity due (500/mo, 7%, 10y = 87,047)", () => {
    const exp = 500 * fvDue(0.07 / 12, 120);
    expect(monthlyContributionFV(500, 7, 10)).toBeCloseTo(exp, 6);
    expect(Math.round(exp)).toBe(87047);
    expect(monthlyContributionFV(500, 0, 10)).toBe(60000);
  });

  it("step-up: each year's 12 deposits grow as an annuity due, then compound to the end", () => {
    // Year k (0-based) contributes inst_k * fvDue(i, 12) * (1+i)^(12*(Y-k-1)),
    // inst_k = M (1+s)^k. Contribution raised at the start of years 2, 3, ...
    for (const [M, rate, Y, s] of [
      [500, 7, 20, 3],
      [500, 7, 20, 10],
      [250, 4, 5, 25],
    ]) {
      const i = rate / 1200;
      let exp = 0;
      let inv = 0;
      for (let k = 0; k < Y; k++) {
        const inst = M * (1 + s / 100) ** k;
        exp += inst * fvDue(i, 12) * (1 + i) ** (12 * (Y - k - 1));
        inv += inst * 12;
      }
      expect(monthlyContributionFV(M, rate, Y, s)).toBeCloseTo(exp, 4);
      expect(totalContributed(M, Y, s)).toBeCloseTo(inv, 6);
    }
    // Article: second-year contribution at 3% step-up is 515.
    expect(500 * 1.03).toBe(515);
  });

  it("lump sum compounds yearly: 10,000 at 7% for 10y = 19,671.51", () => {
    expect(lumpSumFV(10000, 7, 10)).toBeCloseTo(19671.51, 2);
  });

  // Fixed 2026-12-01: 2.5 years used to give 36 contributions, some of them
  // discounted (negative months left): FV 3,836.73 instead of 3,244.14.
  it("2.5 years = 30 monthly contributions; step-up applies every 12", () => {
    expect(totalContributed(100, 2.5)).toBe(3000);
    expect(monthlyContributionFV(100, 6, 2.5)).toBeCloseTo(100 * fvDue(0.005, 30), 4);
    // With a 10% step-up: 12 x 100, 12 x 110, 6 x 121.
    expect(totalContributed(100, 2.5, 10)).toBeCloseTo(1200 + 1320 + 726, 6);
    const i = 0.005;
    const exp = 100 * fvDue(i, 12) * (1 + i) ** 18 + 110 * fvDue(i, 12) * (1 + i) ** 6 + 121 * fvDue(i, 6);
    expect(monthlyContributionFV(100, 6, 2.5, 10)).toBeCloseTo(exp, 6);
    expect(totalContributed(100, 0)).toBe(0);
    expect(monthlyContributionFV(100, 6, -1)).toBe(0);
  });

  it("renders monthly default and lump-sum mode", () => {
    const d = mount(InvestmentCalculator);
    expect(money(d.text("#fv"))).toBe(87047.23);
    expect(money(d.text("#invested"))).toBe(60000);
    expect(money(d.text("#returns"))).toBe(27047.23);
    d.set("#stepup", "3");
    d.set("#years", "20");
    expect(money(d.text("#fv"))).toBe(329030.17);
    d.click('[data-mode="lumpsum"]');
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * 1.07 ** 20, 2);
  });
});

/* ========================================================= Mutual fund */

describe("mutual fund maths", () => {
  it("monthly = annuity due; lump = yearly compounding", () => {
    expect(mutualFundMonthly(300, 6, 15).fv).toBeCloseTo(300 * fvDue(0.005, 180), 6);
    expect(Math.round(mutualFundMonthly(300, 6, 15).fv)).toBe(87682);
    expect(mutualFundMonthly(300, 0, 15).fv).toBe(54000);
    expect(mutualFundLumpSum(20000, 6, 10).fv).toBeCloseTo(20000 * 1.06 ** 10, 6);
    expect(Math.round(mutualFundLumpSum(20000, 6, 10).fv)).toBe(35817);
  });

  it("renders default and lump-sum mode (default 0.5% fee: grows at 7% - 0.5% = 6.5%)", () => {
    const d = mount(MutualFundCalculator);
    const net = 500 * fvDue(0.065 / 12, 120);
    const gross = 500 * fvDue(0.07 / 12, 120);
    expect(money(d.text("#fv"))).toBeCloseTo(net, 2);
    expect(money(d.text("#fee-cost"))).toBeCloseTo(gross - net, 2);
    d.click('[data-mode="lumpsum"]');
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * 1.065 ** 10, 2);
    expect(money(d.text("#returns"))).toBeCloseTo(10000 * 1.065 ** 10 - 10000, 2);
  });

  it("fee 0 gives the plain projection; a 0.1% fee grows at 6.9%", () => {
    const d = mount(MutualFundCalculator);
    d.set("#fee", "0");
    expect(money(d.text("#fv"))).toBeCloseTo(500 * fvDue(0.07 / 12, 120), 2);
    expect(money(d.text("#fee-cost"))).toBe(0);
    d.set("#fee", "0.1");
    expect(money(d.text("#fv"))).toBeCloseTo(500 * fvDue(0.069 / 12, 120), 2);
    expect(money(d.text("#invested"))).toBe(60000);
  });
});

/* ===================================================== Compound interest */

describe("compound interest A = P(1 + r/n)^(nt)", () => {
  it("every frequency on 10,000 at 5% for 10 years", () => {
    // Hand values: 1.05^10 = 1.628895; 1.025^20 = 1.638616; 1.0125^40 = 1.643619;
    // (1+.05/12)^120 = 1.647009; (1+.05/365)^3650 = 1.648665.
    const exp: Record<number, number> = { 1: 16288.95, 2: 16386.16, 4: 16436.19, 12: 16470.09, 365: 16486.65 };
    for (const n of [1, 2, 4, 12, 365]) expect(compoundInterest("lumpsum", 10000, 0, 5, 10, n).total).toBeCloseTo(exp[n], 1);
  });

  it("worked example: 5,000 at 6% monthly for 3 years = 5,983.40", () => {
    expect(compoundInterest("lumpsum", 5000, 0, 6, 3, 12).total).toBeCloseTo(5000 * 1.005 ** 36, 6);
    expect(5000 * 1.005 ** 36).toBeCloseTo(5983.4, 1);
  });

  it("lump + monthly with monthly compounding = lump growth + annuity due", () => {
    const r = compoundInterest("both", 10000, 200, 5, 20, 12);
    const exp = 10000 * (1 + 0.05 / 12) ** 240 + 200 * fvDue(0.05 / 12, 240);
    expect(r.total).toBeCloseTo(exp, 4);
    expect(Math.round(r.total)).toBe(109676);
    expect(r.deposited).toBe(10000 + 200 * 240);
    expect(r.interest).toBeCloseTo(r.total - r.deposited, 6);
  });

  it("lump + monthly with other frequencies uses the equivalent monthly rate", () => {
    for (const n of [1, 2, 4, 365]) {
      const j = (1 + 0.08 / n) ** (n / 12) - 1;
      const exp = 10000 * (1 + 0.08 / n) ** (n * 10) + 200 * fvDue(j, 120);
      expect(compoundInterest("both", 10000, 200, 8, 10, n).total).toBeCloseTo(exp, 4);
    }
  });

  it("renders default (10,000 / 8% / 10y quarterly = 22,080) and both mode", () => {
    const d = mount(CompoundCalculator);
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * 1.02 ** 40, 2);
    d.click('[data-mode="both"]');
    const j = 1.02 ** (4 / 12) - 1;
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * 1.02 ** 40 + 200 * fvDue(j, 120), 2);
    expect(money(d.text("#invested"))).toBe(10000 + 24000);
  });
});

/* =========================================================== Retirement */

describe("retirement plan", () => {
  const x = { age: 30, retireAge: 65, lifeExpectancy: 85, monthlyExpense: 3000, saved: 0, inflationPct: 3, preReturnPct: 7, postReturnPct: 5 };

  it("needed = sum over retirement years of a year's spending, inflated, discounted at the post-retirement return", () => {
    const p = retirementPlan(x);
    const E = 3000 * 1.03 ** 35;
    expect(p.futureExpense).toBeCloseTo(E, 6);
    // Independent sum: year t spending = 12 E (1.03)^t, paid at the end of year t,
    // discounted at 1.05^t. This is the convention the article formula encodes.
    let exp = 0;
    for (let t = 1; t <= 20; t++) exp += (12 * E * 1.03 ** t) / 1.05 ** t;
    expect(p.needed).toBeCloseTo(exp, 4);
    expect(Math.round(p.needed)).toBe(1665734);
  });

  it("monthly investment is an annuity due at the monthly rate equivalent to 7% a year", () => {
    // (1.07)^(1/12) - 1, so deposits grow at the same 7% a year as existing
    // savings (until 2026-12-11 this was 0.07 / 12, an effective 7.23%).
    const p = retirementPlan({ ...x, saved: 50000 });
    const shortfall = p.needed - 50000 * 1.07 ** 35;
    expect(p.monthly * fvDue(1.07 ** (1 / 12) - 1, 420)).toBeCloseTo(shortfall, 4);
    expect(Math.round(p.monthly)).toBe(658);
  });

  it("no shortfall gives 0 a month", () => {
    expect(retirementPlan({ ...x, saved: 1e7 }).monthly).toBe(0);
  });

  // Fixed 2026-12-01: these ages used to show "$0" a month (or $0 needed).
  it("retirement age <= current age, or life expectancy <= retirement age, shows a notice and dashes", () => {
    for (const [age, rage, life, msg] of [
      ["65", "65", "85", "Retirement age must be later"],
      ["70", "65", "85", "Retirement age must be later"],
      ["30", "65", "65", "Life expectancy must be later"],
    ]) {
      const d = mount(RetirementCalculator);
      d.set("#age", age);
      d.set("#rage", rage);
      d.set("#life", life);
      expect(d.text("#problem")).toContain(msg);
      for (const id of ["#corpus", "#sip", "#futureExp", "#retYears", "#toRet"]) expect(d.text(id)).toBe("-");
      d.container.remove();
    }
  });

  it("renders the defaults", () => {
    const d = mount(RetirementCalculator);
    expect(money(d.text("#corpus"))).toBe(1665733.9);
    expect(money(d.text("#futureExp"))).toBeCloseTo(3000 * 1.03 ** 35, 2);
    expect(d.text("#retYears")).toBe("20");
    expect(d.text("#toRet")).toBe("35");
    expect(money(d.text("#sip"))).toBe(967.84);
  });
});

/* ========================================================== Savings goal */

describe("savings goal (sinking fund, end-of-month deposits)", () => {
  it("default: 20,000 target, 2,000 saved, 4%, 36 months = 464.77", () => {
    const i = 0.04 / 12;
    const gap = 20000 - 2000 * (1 + i) ** 36;
    const D = gap / fvOrd(i, 36);
    const r = savingsGoal({ target: 20000, current: 2000, annualRatePct: 4, months: 36 });
    expect(r.monthly).toBeCloseTo(D, 8);
    expect(r.monthly).toBeCloseTo(464.77, 2);
    expect(r.interest + r.deposited + 2000).toBeCloseTo(20000, 6);
  });

  it("schedule reaches the target exactly and sums deposits", () => {
    const r = savingsGoal({ target: 30000, current: 5000, annualRatePct: 4.5, months: 54 });
    const rows = savingsGoalSchedule(5000, r.monthly, 4.5, 54);
    expect(rows.map((x) => x.month)).toEqual([12, 24, 36, 48, 54]);
    expect(rows[4].balance).toBeCloseTo(30000, 6);
    expect(rows[4].deposited).toBeCloseTo(r.monthly * 54, 6);
    expect(r.monthly).toBeCloseTo(399.78, 2);
  });

  it("0% and on-track cases", () => {
    expect(savingsGoal({ target: 20000, current: 2000, annualRatePct: 0, months: 36 }).monthly).toBe(500);
    const t = savingsGoal({ target: 5000, current: 4500, annualRatePct: 5, months: 36 });
    expect(t.onTrack).toBe(true);
    expect(t.finalBalance).toBeCloseTo(4500 * (1 + 0.05 / 12) ** 36, 6);
  });

  it("renders the default", () => {
    const d = mount(SavingsGoalCalculator);
    expect(d.text("#monthly-value")).toBe("$464.77");
    expect(d.text("#deposited-value")).toBe("$16,731.54");
    expect(d.text("#interest-value")).toBe("$1,268.46");
  });
});

/* ============================================================= Inflation */

describe("inflation", () => {
  it("future cost, purchasing power, cumulative and lost", () => {
    expect(futureCost(1000, 3, 10)).toBeCloseTo(1343.92, 2);
    expect(purchasingPower(1000, 3, 10)).toBeCloseTo(744.09, 2);
    expect(cumulativeInflationPct(3, 10)).toBeCloseTo(34.39, 2);
    expect(purchasingPowerLostPct(3, 10)).toBeCloseTo(25.59, 2);
    expect(yearsToDouble(3)).toBeCloseTo(23.45, 2);
    expect(futureCost(1000, -1, 10)).toBeCloseTo(1000 * 0.99 ** 10, 8);
  });

  it("renders the default", () => {
    const d = mount(InflationCalculator);
    expect(d.text("#headline")).toBe("$1,343.92");
    expect(d.text("#lost-value")).toBe("25.59%");
  });
});

/* =========================================================== Credit card */

describe("credit card payoff", () => {
  it("fixed payment: 5,000 at 22%, 200 a month = 34 payments, 1,749.88 interest", () => {
    const ref = refCard(5000, 22, () => 200)!;
    const r = payoffFixed(5000, 22, 200);
    expect(r.months).toBe(ref.months);
    expect(r.totalInterest).toBeCloseTo(ref.interest, 6);
    expect(r.totalPaid).toBeCloseTo(5000 + r.totalInterest, 6);
    expect(r.lastPayment).toBeCloseTo(ref.last, 6);
    // Closed form for the number of payments: n = -ln(1 - B i / P) / ln(1 + i).
    const i = 0.22 / 12;
    expect(Math.ceil(-Math.log(1 - (5000 * i) / 200) / Math.log(1 + i))).toBe(34);
    expect(r.totalInterest).toBeCloseTo(1749.88, 2);
  });

  it("yearly summary adds up", () => {
    const r = payoffFixed(5000, 22, 200);
    const y = yearlySummary(r.rows);
    expect(y.reduce((s, x) => s + x.paid, 0)).toBeCloseTo(r.totalPaid, 6);
    expect(y.reduce((s, x) => s + x.interest, 0)).toBeCloseTo(r.totalInterest, 6);
  });

  // Fixed 2026-12-01: pay-off-by mode used to simulate the exact amortizing
  // payment month by month, which left a floating-point residue after
  // payment N and a phantom payment N+1 of $0.00 in 5,653 of these 16,800
  // cases; at 99% APR over long terms the simulation drifted by whole dollars
  // or more. It now uses payoffInMonths (closed-form balances), and
  // simulate() settles any residue under half a cent into the last payment.
  it("pay-off-by mode: exactly N equal payments ending at zero (16,800 cases)", () => {
    let bad = 0;
    let fixedBad = 0;
    for (const B of [5000, 1234.56, 30000, 10000000])
      for (const apr of [0, 9.9, 18, 22, 24.9, 35, 99])
        for (let n = 1; n <= 600; n++) {
          const pay = requiredPayment(B, apr, n);
          expect(pay).toBeCloseTo(refPayment(B, apr, n), 6);
          const q = payoffInMonths(B, apr, n);
          const principal = q.rows.reduce((s, x, k) => s + (k ? q.rows[k - 1].balance : B) - x.balance, 0);
          if (
            q.months !== n ||
            q.rows.length !== n ||
            q.rows[n - 1].balance !== 0 ||
            q.lastPayment !== pay ||
            Math.abs(principal - B) > 1e-6 * B ||
            Math.abs(q.totalInterest + B - q.totalPaid) > 0.01 ||
            q.rows.some((x) => x.balance < 0)
          )
            bad++;
          // The fixed-payment simulation with the same payment, for realistic
          // inputs (cards up to $30,000 and 35% APR): no phantom payment.
          if (B <= 30000 && apr <= 35) {
            const r = payoffFixed(B, apr, pay);
            if (r.months !== n || Math.abs(r.lastPayment - pay) > 0.005) fixedBad++;
          }
        }
    expect(bad).toBe(0);
    expect(fixedBad).toBe(0);
    // Same figures as the fixed simulation where both are well conditioned.
    const q = payoffInMonths(5000, 22, 24);
    expect(q.totalInterest).toBeCloseTo(payoffFixed(5000, 22, requiredPayment(5000, 22, 24)).totalInterest, 6);
    expect(q.totalInterest).toBeCloseTo(1225.38, 2);
  });

  it("pay-off-by 300 months at 99% APR shows 300 payments", () => {
    const d = mount(CreditCardCalculator);
    d.click('[data-mode="months"]');
    d.set("#apr", "99");
    d.set("#months", "300");
    expect(d.text("#months-value")).toBe("300");
    expect(money(d.text("#headline"))).toBeCloseTo(refPayment(5000, 99, 300), 2);
  });

  it("pay-off-by 375 months at 9.9% shows 375 payments", () => {
    const d = mount(CreditCardCalculator);
    d.click('[data-mode="months"]');
    d.set("#apr", "9.9");
    d.set("#months", "375");
    expect(d.text("#months-value")).toBe("375");
    expect(money(d.text("#last-value"))).toBeGreaterThan(1);
  });

  it("minimum payments: max(3% of balance incl. interest, $25)", () => {
    const ref = refCard(5000, 22, (owed) => Math.max(0.03 * owed, 25))!;
    const r = payoffMinimum(5000, 22, 3, 25);
    expect(r.months).toBe(ref.months);
    expect(r.months).toBe(198);
    expect(r.totalInterest).toBeCloseTo(ref.interest, 6);
  });

  it("never pays off when the payment does not beat the interest", () => {
    expect(payoffFixed(5000, 22, 91.66).paysOff).toBe(false);
    expect(payoffMinimum(5000, 22, 1, 25).paysOff).toBe(false); // 1% of owed < interest
    expect(payoffFixed(5000, 0, 200).months).toBe(25);
  });

  it("renders both modes", () => {
    const d = mount(CreditCardCalculator);
    expect(d.text("#headline")).toBe("2 years 10 months");
    expect(d.text("#last-value")).toBe("$149.88");
    expect(d.text("#total-value")).toBe("$6,749.88");
    d.click('[data-mode="months"]');
    expect(money(d.text("#headline"))).toBeCloseTo(refPayment(5000, 22, 24), 2); // 259.39
    expect(d.text("#months-value")).toBe("24");
  });
});

/* ================================================================ 401(k) */

describe("401(k)", () => {
  it("2026 IRS limits", () => {
    expect(DEFERRAL_LIMIT).toBe(24500);
    expect(CATCH_UP_50).toBe(8000);
    expect(CATCH_UP_60_63).toBe(11250);
    expect(ANNUAL_ADDITIONS_LIMIT).toBe(72000);
    expect(COMPENSATION_LIMIT).toBe(360000);
  });

  it("catch-up bands: 50-59 and 64+ get 8,000; 60-63 get 11,250", () => {
    expect(catchUpBand(49)).toBe("under50");
    expect(deferralLimit(catchUpBand(50))).toBe(32500);
    expect(deferralLimit(catchUpBand(59))).toBe(32500);
    for (const a of [60, 61, 62, 63]) expect(deferralLimit(catchUpBand(a))).toBe(35750);
    expect(deferralLimit(catchUpBand(64))).toBe(32500);
  });

  it("deferral cap, match on capped deferral, compensation limit, 415(c)", () => {
    // 75,000 x 8% = 6,000; match 50% of min(6,000, 6% x 75,000 = 4,500) = 2,250.
    expect(yearContributions(75000, 35, 8, 50, 6)).toEqual({ employee: 6000, employer: 2250, capped: false });
    // 400,000 at 10%: pay capped at 360,000 -> 36,000 requested -> 24,500 at 40.
    const c = yearContributions(400000, 40, 10, 100, 6);
    expect(c.employee).toBe(24500);
    expect(c.employer).toBe(0.06 * 360000);
    expect(c.capped).toBe(true);
    // 415(c): 24,500 + 200% x 24,500 = 73,500 > 72,000 -> employer 47,500.
    expect(yearContributions(300000, 40, 10, 200, 100).employer).toBe(47500);
    // Catch-ups are outside 415(c): age 61 can defer 35,750 and still get 72,000 - 24,500.
    const old = yearContributions(300000, 61, 50, 200, 100);
    expect(old.employee).toBe(35750);
    expect(old.employer).toBe(72000 - 24500);
  });

  // Fixed 2026-12-01: 415(c) is the lesser of $72,000 and 100% of pay. A
  // $20,000 salary with a 100% deferral and a 100% match used to get $40,000.
  it("415(c) also limits additions to 100% of compensation", () => {
    const c = yearContributions(20000, 40, 100, 100, 100);
    expect(c.employee).toBe(20000);
    expect(c.employer).toBe(0);
    // 50% deferral on 20,000 = 10,000, match 100% -> 10,000: exactly 100% of pay, allowed.
    expect(yearContributions(20000, 40, 50, 100, 100).employer).toBe(10000);
    // 60% deferral = 12,000, match 100% -> capped at 20,000 - 12,000 = 8,000.
    expect(yearContributions(20000, 40, 60, 100, 100).employer).toBe(8000);
    // The dollar limit still applies to high earners (unchanged case).
    expect(yearContributions(300000, 40, 10, 200, 100).employer).toBe(47500);
  });

  it("year-by-year growth: monthly compounding at (1+R)^(1/12)-1, end-of-month deposits", () => {
    const r = project401k({ currentAge: 35, retireAge: 65, balance: 25000, salary: 75000, raisePct: 3, employeePct: 8, matchPct: 50, matchUpToPct: 6, returnPct: 7 });
    const m = 1.07 ** (1 / 12) - 1;
    // Year 1: 25,000 x 1.07 + (8,250/12) x ordinary FV factor over 12 months.
    const y1 = 25000 * 1.07 + (8250 / 12) * fvOrd(m, 12);
    expect(r.rows[0].endBalance).toBeCloseTo(y1, 6);
    expect(Math.round(y1)).toBe(35261);
    // Independent full projection.
    let bal = 25000;
    let emp = 0;
    let er = 0;
    for (let y = 1; y <= 30; y++) {
      const s = 75000 * 1.03 ** (y - 1);
      const e = s * 0.08;
      const k = Math.min(e, s * 0.06) * 0.5;
      emp += e;
      er += k;
      bal = bal * 1.07 + ((e + k) / 12) * fvOrd(m, 12);
    }
    expect(r.finalBalance).toBeCloseTo(bal, 4);
    expect(Math.round(bal)).toBe(1293602);
    expect(r.totalEmployee).toBeCloseTo(emp, 6);
    expect(r.totalEmployer).toBeCloseTo(er, 6);
    expect(r.startBalance + r.totalEmployee + r.totalEmployer + r.totalGrowth).toBeCloseTo(r.finalBalance, 6);
  });

  it("renders the default", () => {
    const d = mount(K401Calculator);
    expect(money(d.text("#final-balance"))).toBe(1293602.06);
    expect(money(d.text("#total-employee"))).toBe(285452.49);
    expect(money(d.text("#total-employer"))).toBe(107044.69);
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(30);
  });
});
