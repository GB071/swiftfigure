// UK student loan repayment projection for Plans 1, 2, 4, 5 and the
// Postgraduate Loan (England and Wales). Used by the UK Student Loan
// Repayment Calculator and tools/figures/uk-student-loan-calculator.mts.
//
// Sources (all fetched and checked 2026-12-10):
// - Repayment thresholds for the 2026/27 tax year (Plan 1 26,900, Plan 2
//   29,385, Plan 4 33,795, Plan 5 25,000, Postgraduate 21,000) and the 9% and
//   6% rates. These are imported from uk-tax.ts, which holds the same figures
//   from https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027
//   and they match https://www.gov.uk/repaying-your-student-loan/what-you-pay
// - Interest from 1 September 2026 to 31 August 2027: RPI 4.1%; Plan 1, 4
//   and 5 at 4.1%; Postgraduate Loan RPI + 3% capped at 6%; Plan 2 from RPI
//   to RPI + 3% by income, capped at 6%:
//   https://www.gov.uk/repaying-your-student-loan/what-you-pay
//   https://www.gov.uk/government/news/student-loans-interest-rates-and-repayment-threshold-announcement--7 (10 August 2026)
// - Plan 2 sliding scale after the course: RPI at or below 29,385, RPI + 3%
//   at or above 52,885, and in between RPI + 3% x (income - 29,385) /
//   (52,885 - 29,385):
//   https://www.gov.uk/guidance/how-interest-is-calculated-plan-2
// - Write-off: Plan 1 25 years after the April you were first due to repay
//   (first loan on or after 1 September 2006; earlier loans at age 65),
//   Plan 2 30 years, Plan 4 30 years (first loan on or after 1 August 2007),
//   Plan 5 40 years, Postgraduate Loan 30 years:
//   https://www.gov.uk/repaying-your-student-loan/when-your-student-loan-gets-written-off-or-cancelled
//
// Simplifications (stated on the page): one plan at a time; yearly
// thresholds divided by 12 (payroll uses monthly thresholds); interest added
// monthly at a twelfth of the yearly rate; the 2026/27 interest rates and
// thresholds stay the same in later years unless the user sets a yearly rise
// for thresholds. The 6% cap is set for 2026/27 only; the page keeps it.

import { POSTGRAD_RATE, POSTGRAD_THRESHOLD, STUDENT_LOAN_RATE, STUDENT_LOAN_THRESHOLDS } from "./uk-tax.ts";

export const STUDENT_LOAN_TAX_YEAR = "2026/27";
export const INTEREST_PERIOD = "1 September 2026 to 31 August 2027";

/** RPI used for student loan interest, 1 September 2026 to 31 August 2027. */
export const RPI = 4.1;
/** Plan 2 and Postgraduate Loan interest cap for 2026/27. */
export const INTEREST_CAP = 6;
/** Plan 2 income at or above which the full RPI + 3% applies. */
export const PLAN2_UPPER_THRESHOLD = 52885;

export type LoanPlan = "plan1" | "plan2" | "plan4" | "plan5" | "pgl";

export type PlanRules = {
  label: string;
  /** Who is on the plan, in plain words. */
  who: string;
  /** Yearly repayment threshold, pounds. */
  threshold: number;
  /** Percent of income over the threshold. */
  repayRate: number;
  /** Yearly interest in percent; null for Plan 2 (depends on income). */
  interest: number | null;
  writeOffYears: number;
};

export const PLANS: Record<LoanPlan, PlanRules> = {
  plan1: {
    label: "Plan 1",
    who: "England or Wales before September 2012, or Northern Ireland",
    threshold: STUDENT_LOAN_THRESHOLDS.plan1,
    repayRate: STUDENT_LOAN_RATE,
    interest: RPI,
    writeOffYears: 25,
  },
  plan2: {
    label: "Plan 2",
    who: "England, September 2012 to July 2023, or Wales from September 2012",
    threshold: STUDENT_LOAN_THRESHOLDS.plan2,
    repayRate: STUDENT_LOAN_RATE,
    interest: null,
    writeOffYears: 30,
  },
  plan4: {
    label: "Plan 4 (Scotland)",
    who: "Scotland",
    threshold: STUDENT_LOAN_THRESHOLDS.plan4,
    repayRate: STUDENT_LOAN_RATE,
    interest: RPI,
    writeOffYears: 30,
  },
  plan5: {
    label: "Plan 5",
    who: "England, courses from August 2023",
    threshold: STUDENT_LOAN_THRESHOLDS.plan5,
    repayRate: STUDENT_LOAN_RATE,
    interest: RPI,
    writeOffYears: 40,
  },
  pgl: {
    label: "Postgraduate Loan",
    who: "Master's or doctoral loan, England or Wales",
    threshold: POSTGRAD_THRESHOLD,
    repayRate: POSTGRAD_RATE,
    interest: Math.min(RPI + 3, INTEREST_CAP),
    writeOffYears: 30,
  },
};

export const PLAN_ORDER: LoanPlan[] = ["plan2", "plan5", "plan1", "plan4", "pgl"];

/**
 * Plan 2 interest after the course for a year's income: RPI at or below the
 * lower threshold, RPI + 3% at or above the upper one, in proportion between,
 * then capped.
 */
export function plan2Interest(income: number, lower = PLANS.plan2.threshold, upper = PLAN2_UPPER_THRESHOLD): number {
  const share = Math.min(1, Math.max(0, (income - lower) / (upper - lower)));
  return Math.min(RPI + 3 * share, INTEREST_CAP);
}

/** The plan's official yearly interest rate for a year's income, percent. */
export function planInterest(plan: LoanPlan, income: number, lower?: number, upper?: number): number {
  const fixed = PLANS[plan].interest;
  return fixed ?? plan2Interest(income, lower, upper);
}

/** Yearly repayment on a salary for a plan (no cap for the balance). */
export function yearlyRepayment(plan: LoanPlan, salary: number, threshold = PLANS[plan].threshold): number {
  return (Math.max(0, salary - threshold) * PLANS[plan].repayRate) / 100;
}

export type StudentLoanInput = {
  plan: LoanPlan;
  balance: number;
  salary: number;
  /** Assumed yearly salary rise, percent. */
  salaryGrowth: number;
  /** Assumed yearly rise in the repayment (and Plan 2 interest) thresholds, percent. */
  thresholdGrowth: number;
  /** Whole years since the April you were first due to repay. */
  yearsSince: number;
  /** Your own yearly interest rate, percent, or null for the official rates. */
  customRate: number | null;
};

export type StudentLoanYear = {
  year: number;
  salary: number;
  /** Interest rate used this year, percent. */
  rate: number;
  repaid: number;
  interest: number;
  /** Balance at the end of the year (0 once repaid). */
  balance: number;
};

export type StudentLoanResult = {
  /** Repayment per month at today's salary. */
  monthlyNow: number;
  /** Interest rate in the first year, percent. */
  rateNow: number;
  /** Years left before the loan is written off. */
  yearsLeft: number;
  /** Months until repaid, or null if it is written off first. */
  monthsToClear: number | null;
  totalRepaid: number;
  totalInterest: number;
  /** Balance written off at the end (0 if repaid). */
  writtenOff: number;
  rows: StudentLoanYear[];
};

export function studentLoanProjection(i: StudentLoanInput): StudentLoanResult {
  const rules = PLANS[i.plan];
  const yearsLeft = Math.max(0, rules.writeOffYears - Math.floor(i.yearsSince));
  const g = 1 + i.salaryGrowth / 100;
  const tg = 1 + i.thresholdGrowth / 100;
  let bal = i.balance;
  let totalRepaid = 0;
  let totalInterest = 0;
  let monthsToClear: number | null = null;
  const rows: StudentLoanYear[] = [];
  let monthlyNow = 0;
  let rateNow = 0;
  for (let y = 1; y <= yearsLeft && monthsToClear === null; y++) {
    const salary = i.salary * g ** (y - 1);
    const threshold = rules.threshold * tg ** (y - 1);
    const rate = i.customRate ?? planInterest(i.plan, salary, PLANS.plan2.threshold * tg ** (y - 1), PLAN2_UPPER_THRESHOLD * tg ** (y - 1));
    const monthly = yearlyRepayment(i.plan, salary, threshold) / 12;
    if (y === 1) {
      monthlyNow = monthly;
      rateNow = rate;
    }
    let repaid = 0;
    let interest = 0;
    for (let m = 1; m <= 12; m++) {
      const add = (bal * rate) / 100 / 12;
      bal += add;
      interest += add;
      const pay = Math.min(monthly, bal);
      bal -= pay;
      repaid += pay;
      if (bal <= 1e-9) {
        bal = 0;
        monthsToClear = (y - 1) * 12 + m;
        break;
      }
    }
    totalRepaid += repaid;
    totalInterest += interest;
    rows.push({ year: y, salary, rate, repaid, interest, balance: bal });
  }
  return { monthlyNow, rateNow, yearsLeft, monthsToClear, totalRepaid, totalInterest, writtenOff: bal, rows };
}

/** Reason the inputs cannot be used, or null. */
export function studentLoanProblem(i: StudentLoanInput): string | null {
  if (!(i.balance > 0)) return "Enter what you owe, above zero.";
  if (!(i.salary >= 0)) return "Enter your salary (0 or more).";
  if (!(i.salaryGrowth >= -10 && i.salaryGrowth <= 20)) return "Enter a yearly salary rise between -10% and 20%.";
  if (!(i.thresholdGrowth >= 0 && i.thresholdGrowth <= 10)) return "Enter a yearly threshold rise between 0% and 10%.";
  if (!(i.yearsSince >= 0)) return "Enter the years since you were first due to repay (0 or more).";
  if (i.yearsSince >= PLANS[i.plan].writeOffYears)
    return `${PLANS[i.plan].label} loans are written off ${PLANS[i.plan].writeOffYears} years after the April you were first due to repay.`;
  if (i.customRate !== null && !(i.customRate >= 0 && i.customRate <= 20)) return "Enter an interest rate between 0% and 20%.";
  return null;
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const STUDENT_LOAN_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-04-05", rates: "UK student loan thresholds for 2026/27 and interest rates to 31 August 2027", years: ["2026/27"] },
  note: "Repayment thresholds for the 2026/27 tax year, interest rates for 1 September 2026 to 31 August 2027 and write-off rules, checked 10 December 2026.",
  links: [
    { label: "Repaying your student loan: what you pay", publisher: "GOV.UK", url: "https://www.gov.uk/repaying-your-student-loan/what-you-pay" },
    { label: "When your student loan gets written off or cancelled", publisher: "GOV.UK", url: "https://www.gov.uk/repaying-your-student-loan/when-your-student-loan-gets-written-off-or-cancelled" },
    { label: "How interest is calculated: Plan 2", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/how-interest-is-calculated-plan-2" },
    { label: "Student loans interest rates and repayment threshold announcement (10 August 2026)", publisher: "GOV.UK", url: "https://www.gov.uk/government/news/student-loans-interest-rates-and-repayment-threshold-announcement--7" },
    { label: "Which repayment plan you are on", publisher: "GOV.UK", url: "https://www.gov.uk/repaying-your-student-loan/which-repayment-plan-you-are-on" },
    { label: "Payroll technical specifications: collection of student loans from 6 April 2026", publisher: "GOV.UK (HMRC)", url: "https://www.gov.uk/government/publications/payroll-technical-specifications-student-loans/collection-of-student-loans-from-6-april-2026" },
    { label: "Rates and thresholds for employers 2026 to 2027", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027" },
  ],
};
