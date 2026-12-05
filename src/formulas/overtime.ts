// Overtime pay for one week: regular hours at the hourly rate, overtime hours
// at the rate times a multiplier (1.5 for time and a half), and optional
// double-time hours at twice the rate. Used by the Overtime Calculator and its
// figure script (tools/figures/overtime-calculator.mts).
//
// The calculator does not decide which hours count as overtime; the user
// enters them. US federal law (FLSA) requires at least 1.5 times the regular
// rate for hours over 40 in a workweek for covered, non-exempt employees
// (US Department of Labor, dol.gov/agencies/whd/overtime, checked 2026-12-05).

/** Overtime rate choices: time and a half, double time or another multiplier. */
export const OVERTIME_RATES = [
  { value: "1.5", label: "Time and a half (1.5×)" },
  { value: "2", label: "Double time (2×)" },
  { value: "other", label: "Other" },
] as const;

/** Hours in a week: the inputs cannot add up to more. */
export const HOURS_IN_WEEK = 168;

export type OvertimeInput = {
  /** Regular hourly rate. */
  rate: number;
  regularHours: number;
  overtimeHours: number;
  /** Overtime multiplier: 1.5 for time and a half. */
  multiplier: number;
  /** Extra hours paid at double time, on top of the overtime hours. */
  doubleHours: number;
};

export function overtimePay(i: OvertimeInput) {
  const overtimeRate = i.rate * i.multiplier;
  const doubleRate = i.rate * 2;
  const regularPay = i.rate * i.regularHours;
  const overtimePayAmount = overtimeRate * i.overtimeHours;
  const doublePay = doubleRate * i.doubleHours;
  const total = regularPay + overtimePayAmount + doublePay;
  const totalHours = i.regularHours + i.overtimeHours + i.doubleHours;
  return {
    overtimeRate,
    doubleRate,
    regularPay,
    overtimePay: overtimePayAmount,
    doublePay,
    total,
    totalHours,
    /** Total pay divided by all hours worked (null with no hours). */
    averageRate: totalHours > 0 ? total / totalHours : null,
    /** Pay above what the same hours would earn at the regular rate. */
    extraPay: total - i.rate * totalHours,
  };
}

/** Reason the inputs cannot be used, or null. */
export function overtimeProblem(i: OvertimeInput): string | null {
  if (!(i.rate > 0)) return "Enter an hourly rate above zero.";
  if (i.regularHours < 0 || i.overtimeHours < 0 || i.doubleHours < 0) return "Hours cannot be negative.";
  if (!(i.multiplier >= 1)) return "Enter an overtime multiplier of 1 or more, such as 1.5.";
  const hours = i.regularHours + i.overtimeHours + i.doubleHours;
  if (!(hours > 0)) return "Enter the hours you worked.";
  if (hours > HOURS_IN_WEEK) return `A week has only ${HOURS_IN_WEEK} hours. Check the hours you entered.`;
  return null;
}
