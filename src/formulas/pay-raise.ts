// Pay raise: new pay from current pay and a raise given as a percentage or an
// amount, with the raise broken down per year, month, week and hour. Used by
// the Pay Raise Calculator and its figure script
// (tools/figures/pay-raise-calculator.mts).
//
// new pay = current pay × (1 + r / 100)
// raise % = (new pay - current pay) / current pay × 100
//
// Hourly and yearly pay are converted with the hours worked per week and 52
// weeks a year (a year of paid weeks, as for a salaried job). A month is a
// twelfth of a year.

export const WEEKS_PER_YEAR = 52;
export const MONTHS_PER_YEAR = 12;

export type PayPeriod = "year" | "hour";
export type RaiseMode = "percent" | "amount";

export type RaiseInput = {
  /** Current pay in `period`. */
  pay: number;
  period: PayPeriod;
  mode: RaiseMode;
  /** Percent (4 for 4%) or an amount in `period`. */
  raise: number;
  hoursPerWeek: number;
};

/** Raise percentages compared in the calculator's table. */
export const COMPARE_PERCENTS = [2, 3, 4, 5, 10] as const;

export const hoursPerYear = (hoursPerWeek: number) => hoursPerWeek * WEEKS_PER_YEAR;

/** Yearly pay from pay in `period`. */
export const toYearly = (pay: number, period: PayPeriod, hoursPerWeek: number) =>
  period === "year" ? pay : pay * hoursPerYear(hoursPerWeek);

/** Pay in `period` from yearly pay. */
export const fromYearly = (yearly: number, period: PayPeriod, hoursPerWeek: number) =>
  period === "year" ? yearly : yearly / hoursPerYear(hoursPerWeek);

/** New pay after a raise of `percent`. */
export const applyRaise = (pay: number, percent: number) => pay * (1 + percent / 100);

/** The raise as a percentage of the old pay (null if the old pay is not above zero). */
export const raisePercent = (oldPay: number, newPay: number) => (oldPay > 0 ? ((newPay - oldPay) / oldPay) * 100 : null);

export function payRaise(i: RaiseInput) {
  const oldYearly = toYearly(i.pay, i.period, i.hoursPerWeek);
  const raiseYearly = i.mode === "percent" ? (oldYearly * i.raise) / 100 : toYearly(i.raise, i.period, i.hoursPerWeek);
  const newYearly = oldYearly + raiseYearly;
  const hours = hoursPerYear(i.hoursPerWeek);
  return {
    oldYearly,
    newYearly,
    /** New pay in the chosen period. */
    newPay: fromYearly(newYearly, i.period, i.hoursPerWeek),
    newHourly: newYearly / hours,
    perYear: raiseYearly,
    perMonth: raiseYearly / MONTHS_PER_YEAR,
    perWeek: raiseYearly / WEEKS_PER_YEAR,
    perHour: raiseYearly / hours,
    percent: oldYearly > 0 ? (raiseYearly / oldYearly) * 100 : 0,
  };
}

/** Reason the inputs cannot be used, or null. */
export function raiseProblem(i: RaiseInput): string | null {
  if (!(i.pay > 0)) return "Enter your current pay above zero.";
  if (!(i.raise >= 0)) return "Enter a raise of zero or more.";
  if (!(i.hoursPerWeek > 0) || i.hoursPerWeek > 168) return "Enter hours per week above zero and no more than 168.";
  return null;
}
