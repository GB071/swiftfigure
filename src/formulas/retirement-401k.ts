// 401(k) projection: salary growth, employee deferrals capped at the IRS
// limit (with catch-ups), an employer match, and monthly compounding. Shared
// by the 401(k) calculator, the paycheck calculator's deferral cap and
// tools/figures/401k-calculator.mts.
//
// Limits for 2026 (checked 2026-11-30), held at these amounts in later years:
// - Elective deferral limit $24,500, age 50+ catch-up $8,000, age 60-63
//   catch-up $11,250: IR-2025-111,
//   https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500
//   and Notice 2025-67, https://www.irs.gov/pub/irs-drop/n-25-67.pdf
// - Annual additions limit (section 415(c)) $72,000 and annual compensation
//   limit (section 401(a)(17)) $360,000:
//   https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
// Roth catch-up rule (article only, not modeled in the math): catch-ups must
//   be Roth if prior-year wages with the plan sponsor exceeded $150,000 (2026):
//   https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-catch-up-contributions

export const LIMIT_YEAR = 2026;
export const DEFERRAL_LIMIT = 24500;
export const CATCH_UP_50 = 8000;
export const CATCH_UP_60_63 = 11250;
/** Employee deferrals (excluding catch-ups) plus employer contributions. */
export const ANNUAL_ADDITIONS_LIMIT = 72000;
/** Pay above this is ignored for deferral percentages and the match. */
export const COMPENSATION_LIMIT = 360000;

export type CatchUpAge = "under50" | "50plus" | "60to63";

/** Which catch-up band an age falls in (age reached by the end of the year). */
export function catchUpBand(age: number): CatchUpAge {
  if (age >= 60 && age <= 63) return "60to63";
  if (age >= 50) return "50plus";
  return "under50";
}

/** Catch-up amount for a band. */
export function catchUpAmount(band: CatchUpAge): number {
  return band === "60to63" ? CATCH_UP_60_63 : band === "50plus" ? CATCH_UP_50 : 0;
}

/** Total elective deferral limit for a band: the base limit plus any catch-up. */
export function deferralLimit(band: CatchUpAge): number {
  return DEFERRAL_LIMIT + catchUpAmount(band);
}

export type K401Input = {
  currentAge: number;
  retireAge: number;
  balance: number;
  salary: number;
  /** Annual pay rise, %. */
  raisePct: number;
  /** Employee deferral, % of salary. */
  employeePct: number;
  /** Employer matches this % of the employee's contributions... */
  matchPct: number;
  /** ...on contributions up to this % of salary. */
  matchUpToPct: number;
  /** Expected annual return, %. */
  returnPct: number;
};

export type K401Year = {
  /** 1 for the first year. */
  year: number;
  /** Current age + year - 1, treated as the age at the end of that year for catch-ups. */
  age: number;
  salary: number;
  employee: number;
  employer: number;
  growth: number;
  endBalance: number;
  /** True when the employee deferral was cut back to the limit. */
  capped: boolean;
};

export type K401Result = {
  years: number;
  rows: K401Year[];
  finalBalance: number;
  startBalance: number;
  totalEmployee: number;
  totalEmployer: number;
  totalGrowth: number;
};

export function k401Problem(i: K401Input): string | null {
  const nums = [i.currentAge, i.retireAge, i.balance, i.salary, i.raisePct, i.employeePct, i.matchPct, i.matchUpToPct, i.returnPct];
  if (nums.some((n) => !Number.isFinite(n))) return "Fill in every field with a number.";
  if (i.currentAge < 16 || i.currentAge > 80) return "Enter a current age between 16 and 80.";
  if (i.retireAge <= i.currentAge) return "Retirement age must be later than your current age.";
  if (i.retireAge > 85) return "Enter a retirement age of 85 or less.";
  if (i.balance < 0 || i.salary < 0) return "Balance and salary must be zero or more.";
  if (i.employeePct < 0 || i.employeePct > 100) return "Your contribution must be between 0% and 100% of salary.";
  if (i.matchPct < 0 || i.matchPct > 200) return "The employer match must be between 0% and 200%.";
  if (i.matchUpToPct < 0 || i.matchUpToPct > 100) return "The match limit must be between 0% and 100% of salary.";
  if (i.raisePct < -20 || i.raisePct > 30) return "Enter a salary increase between -20% and 30%.";
  if (i.returnPct < -20 || i.returnPct > 30) return "Enter an expected return between -20% and 30%.";
  return null;
}

/** One year's contributions for a salary and age, after the limits. */
export function yearContributions(
  salary: number,
  age: number,
  employeePct: number,
  matchPct: number,
  matchUpToPct: number,
): { employee: number; employer: number; capped: boolean } {
  const pay = Math.min(Math.max(salary, 0), COMPENSATION_LIMIT);
  const requested = (pay * employeePct) / 100;
  const band = catchUpBand(age);
  const employee = Math.min(requested, deferralLimit(band));
  const matched = Math.min(employee, (pay * matchUpToPct) / 100);
  let employer = (matched * matchPct) / 100;
  // Section 415(c): deferrals (catch-ups excluded) plus employer money may
  // not exceed the lesser of the dollar limit and 100% of compensation.
  const regular = Math.min(employee, DEFERRAL_LIMIT);
  const additionsCap = Math.min(ANNUAL_ADDITIONS_LIMIT, Math.max(salary, 0));
  employer = Math.max(0, Math.min(employer, additionsCap - regular));
  return { employee, employer, capped: employee < requested - 1e-9 };
}

/**
 * Year-by-year projection. Each year's contributions are paid in 12 equal
 * monthly amounts at the end of each month, and the balance compounds monthly
 * at (1 + r)^(1/12) - 1, so a full year with no contributions grows by
 * exactly the annual return r. Salary rises once a year, from year 2.
 */
export function project401k(i: K401Input): K401Result {
  const years = Math.max(0, Math.round(i.retireAge - i.currentAge));
  const m = Math.pow(1 + i.returnPct / 100, 1 / 12) - 1;
  let bal = Math.max(i.balance, 0);
  const rows: K401Year[] = [];
  let totalEmployee = 0;
  let totalEmployer = 0;
  for (let y = 1; y <= years; y++) {
    const salary = i.salary * Math.pow(1 + i.raisePct / 100, y - 1);
    const age = i.currentAge + y - 1;
    const c = yearContributions(salary, age, i.employeePct, i.matchPct, i.matchUpToPct);
    const monthly = (c.employee + c.employer) / 12;
    const start = bal;
    for (let k = 0; k < 12; k++) bal = bal * (1 + m) + monthly;
    totalEmployee += c.employee;
    totalEmployer += c.employer;
    rows.push({
      year: y,
      age,
      salary,
      employee: c.employee,
      employer: c.employer,
      growth: bal - start - c.employee - c.employer,
      endBalance: bal,
      capped: c.capped,
    });
  }
  const startBalance = Math.max(i.balance, 0);
  return {
    years,
    rows,
    finalBalance: bal,
    startBalance,
    totalEmployee,
    totalEmployer,
    totalGrowth: bal - startBalance - totalEmployee - totalEmployer,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const K401_SOURCES = {
  review: { checked: "2026-11-30", by: "2026-12-31", rates: "IRS 401(k) limits for 2026", years: ["2026"] },
  note: "401(k) contribution limits for 2026, checked 30 November 2026. Later years use the same limits until the IRS announces new ones.",
  links: [
    { label: "401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500", publisher: "IRS", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
    { label: "Notice 2025-67 (2026 retirement plan limits)", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/n-25-67.pdf" },
    { label: "COLA increases for dollar limitations on benefits and contributions", publisher: "IRS", url: "https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions" },
    { label: "Retirement topics: catch-up contributions", publisher: "IRS", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-catch-up-contributions" },
  ],
};
