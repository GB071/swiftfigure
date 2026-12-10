// Cash runway and burn rate for a startup or small business. Used by the
// Runway and Burn Rate Calculator and its figure script
// (tools/figures/runway-calculator.mts).
//
// Gross burn = monthly expenses. Net burn = expenses - revenue.
// With no growth, runway = cash / net burn (in months).
// With growth, revenue and expenses grow by a fixed percentage each month and
// the balance is simulated month by month:
//   revenue in month m  = revenue × (1 + g_r)^(m - 1)
//   expenses in month m = expenses × (1 + g_e)^(m - 1)
//   cash at end of m    = cash at end of m - 1 + revenue_m - expenses_m
// Cash runs out part-way through the first month whose ending balance is below
// zero: runway = (m - 1) + cash at start of m / net burn in m. With no growth
// this is exactly cash / net burn, so one rule covers both cases.

/** How far ahead the month-by-month simulation looks. */
export const MAX_MONTHS = 120;

export type RunwayInput = {
  cash: number;
  monthlyExpenses: number;
  monthlyRevenue: number;
  /** Percent per month, e.g. 5 for 5%. */
  revenueGrowth: number;
  /** Percent per month. */
  expenseGrowth: number;
};

export type RunwayMonth = { month: number; revenue: number; expenses: number; netCashFlow: number; cashEnd: number };

export type RunwayStatus =
  /** Cash runs out within MAX_MONTHS. */
  | "runs-out"
  /** Revenue already covers expenses and keeps doing so: cash never falls. */
  | "profitable"
  /** Burning now, but revenue overtakes expenses before the cash runs out. */
  | "breaks-even"
  /** Still burning after MAX_MONTHS with cash left. */
  | "beyond";

export function runway(i: RunwayInput, maxMonths = MAX_MONTHS) {
  const gr = i.revenueGrowth / 100;
  const ge = i.expenseGrowth / 100;
  const months: RunwayMonth[] = [];
  let cash = i.cash;
  let runwayMonths: number | null = null;
  /** First month in which revenue is at least expenses, after a month of burning. */
  let breakEvenMonth: number | null = null;
  let burnedBefore = false;
  let lowest = { cash: i.cash, month: 0 };
  for (let m = 1; m <= maxMonths; m++) {
    const revenue = i.monthlyRevenue * (1 + gr) ** (m - 1);
    const expenses = i.monthlyExpenses * (1 + ge) ** (m - 1);
    const net = revenue - expenses;
    if (net < 0) burnedBefore = true;
    else if (burnedBefore && breakEvenMonth === null) breakEvenMonth = m;
    const start = cash;
    cash += net;
    if (runwayMonths === null && cash < 0) runwayMonths = m - 1 + start / (expenses - revenue);
    if (cash < lowest.cash) lowest = { cash, month: m };
    months.push({ month: m, revenue, expenses, netCashFlow: net, cashEnd: cash });
  }
  const netBurn = i.monthlyExpenses - i.monthlyRevenue;
  // Extra cash needed to get through the burning months to break-even.
  const beforeBreakEven = breakEvenMonth === null ? [] : months.slice(0, breakEvenMonth - 1).map((m) => m.cashEnd);
  const shortfallToBreakEven = breakEvenMonth === null ? null : Math.max(0, -Math.min(0, ...beforeBreakEven));
  const last = months[months.length - 1];
  let status: RunwayStatus;
  if (runwayMonths !== null) status = "runs-out";
  else if (last && last.netCashFlow < 0) status = "beyond";
  else status = netBurn > 0 ? "breaks-even" : "profitable";
  return {
    /** This month's expenses. */
    grossBurn: i.monthlyExpenses,
    /** This month's expenses minus revenue; below zero means cash is growing. */
    netBurn,
    status,
    /** Months of cash left (fractional), or null if it lasts past the horizon. */
    runwayMonths,
    breakEvenMonth,
    /** Lowest balance at the end of any month, and that month (0 = today). */
    lowest,
    /** Extra cash needed to reach breakEvenMonth (0 if the cash is enough), or null with no break-even. */
    shortfallToBreakEven,
    months,
  };
}

/**
 * The date cash runs out: `months` (fractional) after `today`. Whole months are
 * added on the calendar; the fraction is a share of the days in the month
 * that follows.
 */
export function runOutDate(today: Date, months: number): Date {
  const whole = Math.floor(months);
  const base = addMonths(today, whole);
  const next = addMonths(today, whole + 1);
  const days = (next.getTime() - base.getTime()) / 86400000;
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + Math.round((months - whole) * days));
}

/** Calendar month add that keeps the day of month where it can (31 Jan + 1 = 28/29 Feb). */
export function addMonths(d: Date, n: number): Date {
  const y = d.getFullYear(), mo = d.getMonth() + n;
  const lastDay = new Date(y, mo + 1, 0).getDate();
  return new Date(y, mo, Math.min(d.getDate(), lastDay));
}

/** Runway as years and months for display: 14.29 -> { years: 1, months: 2 } (whole months only). */
export function yearsAndMonths(months: number) {
  const whole = Math.floor(months + 1e-9);
  return { years: Math.floor(whole / 12), months: whole % 12 };
}

export type RunwayPeriod = { label: string; from: number; to: number; revenue: number; expenses: number; netCashFlow: number; cashEnd: number };

/**
 * Months grouped for the chart and table: one row per month, or per quarter
 * when there are more than `monthlyUpTo` months. Revenue and expenses are
 * summed; cash is the balance at the end of the period.
 */
export function groupPeriods(months: RunwayMonth[], monthlyUpTo = 24): { by: "month" | "quarter"; periods: RunwayPeriod[] } {
  const size = months.length > monthlyUpTo ? 3 : 1;
  const periods: RunwayPeriod[] = [];
  for (let k = 0; k < months.length; k += size) {
    const chunk = months.slice(k, k + size);
    const revenue = chunk.reduce((s, m) => s + m.revenue, 0);
    const expenses = chunk.reduce((s, m) => s + m.expenses, 0);
    const from = chunk[0].month, to = chunk[chunk.length - 1].month;
    periods.push({
      label: size === 1 ? String(from) : `Q${k / 3 + 1}`,
      from,
      to,
      revenue,
      expenses,
      netCashFlow: revenue - expenses,
      cashEnd: chunk[chunk.length - 1].cashEnd,
    });
  }
  return { by: size === 1 ? "month" : "quarter", periods };
}

/**
 * How many months to show in the chart and table: through the month cash runs
 * out, or a year past break-even, at least 12 and 24 when cash keeps growing;
 * never past the simulation.
 */
export function horizonMonths(r: ReturnType<typeof runway>): number {
  let h: number;
  if (r.status === "runs-out") h = Math.max(12, Math.ceil(r.runwayMonths!));
  else if (r.status === "breaks-even") h = Math.max(24, (r.breakEvenMonth ?? 0) + 12);
  else if (r.status === "beyond") h = r.months.length;
  else h = 24;
  return Math.min(h, r.months.length);
}

/** Reason the inputs cannot be used, or null. */
export function runwayProblem(i: RunwayInput): string | null {
  if (!(i.cash >= 0)) return "Enter the cash you have now, zero or more.";
  if (!(i.monthlyExpenses > 0)) return "Enter your monthly expenses above zero.";
  if (!(i.monthlyRevenue >= 0)) return "Enter monthly revenue of zero or more.";
  if (!(i.revenueGrowth >= -50 && i.revenueGrowth <= 100)) return "Enter revenue growth between -50% and 100% a month.";
  if (!(i.expenseGrowth >= -50 && i.expenseGrowth <= 100)) return "Enter expense growth between -50% and 100% a month.";
  return null;
}
