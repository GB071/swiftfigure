// Business maths: freelance rate, profit margin, ROI, salary conversion and
// tips. Exact ports of the static pages' scripts, shared by the calculators
// and by any script that generates article figures.

/**
 * Why a tax rate cannot be used, or null when it can. At 100% or more the
 * gross formula divides by zero or goes negative (the old page showed $0 or
 * negative rates).
 */
export function taxRateProblem(taxPct: number): string | null {
  if (!(taxPct >= 0 && taxPct < 100)) return "Tax rate must be at least 0% and below 100%.";
  return null;
}

/**
 * Hourly rate needed to take home `target` after `expenses` and tax.
 * Gross = target / (1 - tax) + expenses: tax is charged on profit after
 * allowable business expenses (GOV.UK "Expenses if you're self-employed";
 * IRS self-employment tax is on net earnings), so expenses are not grossed
 * up. Changed 2026-12-11 from (target + expenses) / (1 - tax), the old page's
 * formula, which taxed the expenses too. Callers pass weeks and hours
 * already defaulted to 1 when empty, as the old page did, and check the tax
 * rate with taxRateProblem first.
 */
export function freelanceRate(target: number, expenses: number, taxPct: number, weeks: number, hours: number) {
  const tx = taxPct / 100;
  const gross = target / (1 - tx) + expenses;
  const billableHours = weeks * hours;
  const rate = billableHours ? gross / billableHours : 0;
  return { gross, billableHours, rate, daily: rate * 8, project: rate * 40 };
}

/** A freelance rate quoted per day (8 hours, as freelanceRate's daily) or per hour. */
export type RateUnit = "day" | "hour";

/** Hours in a billable day, the same 8 that freelanceRate uses for its day rate. */
export const HOURS_PER_DAY = 8;

/**
 * The reverse of freelanceRate: what a rate is worth as a yearly salary.
 * Revenue = rate × billable days (or hours) a year; salary before tax =
 * revenue - business costs. This is freelanceRate run backwards with a 0%
 * tax rate, so freelanceRate(salary, costs, 0, hours, 1).rate gives the
 * hourly rate back.
 */
export function freelanceSalary(rate: number, unit: RateUnit, billablePerYear: number, costs: number) {
  const revenue = rate * billablePerYear;
  const billableHours = unit === "day" ? billablePerYear * HOURS_PER_DAY : billablePerYear;
  const hourly = unit === "day" ? rate / HOURS_PER_DAY : rate;
  const salary = revenue - costs;
  return { revenue, billableHours, hourly, daily: hourly * HOURS_PER_DAY, salary, monthly: salary / 12 };
}

/** Why rate-to-salary inputs cannot be used, or null. Negative values make no sense. */
export function freelanceSalaryProblem(rate: number, billablePerYear: number, costs: number): string | null {
  if (rate < 0 || billablePerYear < 0 || costs < 0) return "Rate, billable time and costs cannot be negative.";
  return null;
}

/** Margin is profit / price, markup is profit / cost, both in percent (0 when the divisor is 0). */
export function profitMargin(cost: number, price: number) {
  const profit = price - cost;
  const margin = price ? (profit / price) * 100 : 0;
  const markup = cost ? (profit / cost) * 100 : 0;
  return { profit, margin, markup };
}

/**
 * ROI and CAGR in percent. CAGR needs a positive cost, a final value of zero
 * or more and a positive number of years; otherwise it is 0 (callers check
 * holdingPeriodProblem first). A total loss (final value 0) is a CAGR of
 * -100%; the old page showed 0% there.
 */
export function roi(cost: number, finalValue: number, years: number) {
  const gain = finalValue - cost;
  const roiPct = cost ? (gain / cost) * 100 : 0;
  const cagr = cost > 0 && finalValue >= 0 && years > 0 ? (Math.pow(finalValue / cost, 1 / years) - 1) * 100 : 0;
  const multiplier = cost ? finalValue / cost : 0;
  return { gain, roi: roiPct, cagr, multiplier };
}

/** Why a holding period cannot give an annualized return, or null. Empty is "". */
export function holdingPeriodProblem(years: string): string | null {
  if (years.trim() === "") return "Enter a holding period to see the annualized return.";
  if (!(+years > 0)) return "The holding period must be more than 0 years.";
  return null;
}

/** Why weeks or hours cannot be used, or null. Empty or 0 still counts as 1, as on the old page. */
export function workTimeProblem(weeks: number, hours: number): string | null {
  if (weeks < 0 || hours < 0) return "Weeks and hours cannot be negative.";
  return null;
}

/** People to split between: below 1 (or empty) counts as 1. */
export function splitPeople(people: number): number {
  return people >= 1 ? people : 1;
}

export type PayPeriod = "hour" | "day" | "week" | "month" | "year";

/** Annual pay from an amount per period. A day is 1/5 of a working week, on input and output. */
export function salaryBreakdown(amount: number, period: string, hoursPerWeek: number, weeksPerYear: number) {
  const hoursPerYear = hoursPerWeek * weeksPerYear;
  let annual: number;
  if (period === "hour") annual = amount * hoursPerYear;
  else if (period === "day") annual = amount * 5 * weeksPerYear;
  else if (period === "week") annual = amount * weeksPerYear;
  else if (period === "month") annual = amount * 12;
  else annual = amount;
  const perHour = hoursPerYear ? annual / hoursPerYear : 0;
  return { annual, perHour, perDay: weeksPerYear ? annual / (5 * weeksPerYear) : 0, perWeek: annual / weeksPerYear, perMonth: annual / 12 };
}

/** Tip and split. */
export function tipSplit(bill: number, tipPct: number, people: number) {
  const tip = (bill * tipPct) / 100;
  const total = bill + tip;
  return { tip, total, each: total / people };
}
