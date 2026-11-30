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
 * Gross = (target + expenses) / (1 - tax). Callers pass weeks and hours
 * already defaulted to 1 when empty, as the old page did, and check the tax
 * rate with taxRateProblem first.
 */
export function freelanceRate(target: number, expenses: number, taxPct: number, weeks: number, hours: number) {
  const tx = taxPct / 100;
  const gross = (target + expenses) / (1 - tx);
  const billableHours = weeks * hours;
  const rate = billableHours ? gross / billableHours : 0;
  return { gross, billableHours, rate, daily: rate * 8, project: rate * 40 };
}

/** Margin is profit / price, markup is profit / cost, both in percent (0 when the divisor is 0). */
export function profitMargin(cost: number, price: number) {
  const profit = price - cost;
  const margin = price ? (profit / price) * 100 : 0;
  const markup = cost ? (profit / cost) * 100 : 0;
  return { profit, margin, markup };
}

/** ROI and CAGR in percent. CAGR is 0 unless cost and final value are both positive. */
export function roi(cost: number, finalValue: number, years: number) {
  const gain = finalValue - cost;
  const roiPct = cost ? (gain / cost) * 100 : 0;
  const cagr = cost > 0 && finalValue > 0 ? (Math.pow(finalValue / cost, 1 / years) - 1) * 100 : 0;
  const multiplier = cost ? finalValue / cost : 0;
  return { gain, roi: roiPct, cagr, multiplier };
}

export type PayPeriod = "hour" | "day" | "week" | "month" | "year";

/** Annual pay from an amount per period. A day is 1/5 of a working week. */
export function salaryBreakdown(amount: number, period: string, hoursPerWeek: number, weeksPerYear: number) {
  const hoursPerYear = hoursPerWeek * weeksPerYear;
  let annual: number;
  if (period === "hour") annual = amount * hoursPerYear;
  else if (period === "day") annual = amount * 5 * weeksPerYear;
  else if (period === "week") annual = amount * weeksPerYear;
  else if (period === "month") annual = amount * 12;
  else annual = amount;
  const perHour = hoursPerYear ? annual / hoursPerYear : 0;
  return { annual, perHour, perDay: perHour * 8, perWeek: annual / weeksPerYear, perMonth: annual / 12 };
}

/** Tip and split. */
export function tipSplit(bill: number, tipPct: number, people: number) {
  const tip = (bill * tipPct) / 100;
  const total = bill + tip;
  return { tip, total, each: total / people };
}
