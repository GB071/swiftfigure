// Debt payoff: snowball vs avalanche. Shared by the Debt Payoff Calculator
// and its article-figure script (tools/figures/debt-payoff-calculator.mts).
//
// Model, the same simplification as the credit card payoff calculator:
//  - each month every unpaid debt is charged balance x rate / 12;
//  - the minimum payment is paid on every unpaid debt (or the whole balance
//    if that is less);
//  - everything left of the monthly budget (sum of all minimums + extra)
//    goes to the target debt, then the next one in order if it clears.
// The budget stays the same every month, so when a debt is paid off its
// minimum rolls into the next target automatically.
//
// Snowball: target the smallest starting balance first.
// Avalanche: target the highest interest rate first.
// The order is fixed at the start. No cent rounding; real statements charge
// interest on the daily balance and round, so they will differ slightly.

export type Debt = { name: string; balance: number; ratePct: number; minimum: number };
export type Strategy = "snowball" | "avalanche";

/** Longest schedule simulated: 100 years. Longer counts as never paid off. */
export const MAX_MONTHS = 1200;
const SETTLE = 0.005;

export type PayoffEvent = { index: number; name: string; month: number };
export type DebtMonth = { month: number; interest: number; paid: number; balance: number };
export type DebtYear = { year: number; interest: number; paid: number; balance: number };

export type StrategyResult = {
  paysOff: boolean;
  months: number;
  totalInterest: number;
  totalPaid: number;
  /** Debts in the order they are cleared, with the month each one is. */
  order: PayoffEvent[];
  /** One row per month (empty when never paid off). */
  rows: DebtMonth[];
};

/** Debts that take part: a balance above zero. Blank rows are skipped. */
export const activeDebts = (debts: Debt[]) => debts.filter((d) => d.balance > 0);

export const startingBalance = (debts: Debt[]) => activeDebts(debts).reduce((s, d) => s + d.balance, 0);
export const totalMinimums = (debts: Debt[]) => activeDebts(debts).reduce((s, d) => s + d.minimum, 0);
/** First month's interest on all debts. */
export const firstMonthInterest = (debts: Debt[]) => activeDebts(debts).reduce((s, d) => s + (d.balance * d.ratePct) / 100 / 12, 0);

/** Indices into `debts` (active ones only) in the order the strategy targets them. */
export function targetOrder(debts: Debt[], strategy: Strategy): number[] {
  const idx = debts.map((d, i) => i).filter((i) => debts[i].balance > 0);
  return idx.sort((a, b) => {
    const A = debts[a], B = debts[b];
    if (strategy === "snowball") return A.balance - B.balance || B.ratePct - A.ratePct || a - b;
    return B.ratePct - A.ratePct || A.balance - B.balance || a - b;
  });
}

const NEVER = (order: PayoffEvent[] = []): StrategyResult => ({ paysOff: false, months: Infinity, totalInterest: Infinity, totalPaid: Infinity, order, rows: [] });

export function simulate(debts: Debt[], extra: number, strategy: Strategy): StrategyResult {
  const order = targetOrder(debts, strategy);
  if (!order.length) return NEVER();
  const budget = totalMinimums(debts) + extra;
  const bal = debts.map((d) => (d.balance > 0 ? d.balance : 0));
  const events: PayoffEvent[] = [];
  const rows: DebtMonth[] = [];
  let totalInterest = 0;
  let totalPaid = 0;
  for (let m = 1; m <= MAX_MONTHS; m++) {
    let interest = 0;
    for (const i of order) {
      if (bal[i] <= 0) continue;
      const c = (bal[i] * debts[i].ratePct) / 100 / 12;
      bal[i] += c;
      interest += c;
    }
    // A budget that does not beat the interest never reduces the total.
    if (budget <= interest) return NEVER(events);
    let left = budget;
    for (const i of order) {
      if (bal[i] <= 0) continue;
      const pay = Math.min(debts[i].minimum, bal[i], left);
      bal[i] -= pay;
      left -= pay;
    }
    for (const i of order) {
      if (left <= 0) break;
      if (bal[i] <= 0) continue;
      const pay = Math.min(bal[i], left);
      bal[i] -= pay;
      left -= pay;
    }
    // Settle floating-point residue under half a cent.
    for (const i of order) {
      if (bal[i] > 0 && bal[i] < SETTLE) {
        left -= bal[i];
        bal[i] = 0;
      }
    }
    const paid = budget - left;
    totalInterest += interest;
    totalPaid += paid;
    for (const i of order) {
      if (bal[i] <= 0 && !events.some((e) => e.index === i)) events.push({ index: i, name: debts[i].name, month: m });
    }
    const balance = order.reduce((s, i) => s + Math.max(0, bal[i]), 0);
    rows.push({ month: m, interest, paid, balance });
    if (balance <= 0) return { paysOff: true, months: m, totalInterest, totalPaid, order: events, rows };
  }
  return NEVER(events);
}

/** Sum monthly rows into years (the last year may be partial). */
export function yearlySummary(rows: DebtMonth[]): DebtYear[] {
  const years: DebtYear[] = [];
  for (const r of rows) {
    const y = Math.ceil(r.month / 12);
    const row = years[y - 1] ?? (years[y - 1] = { year: y, interest: 0, paid: 0, balance: 0 });
    row.interest += r.interest;
    row.paid += r.paid;
    row.balance = r.balance;
  }
  return years;
}

export type Comparison = {
  snowball: StrategyResult;
  avalanche: StrategyResult;
  /** Snowball interest minus avalanche interest (0 or more in practice). */
  interestSaved: number;
  /** Snowball months minus avalanche months. */
  monthsSaved: number;
  /** True when the two cost the same to within a cent. */
  tie: boolean;
};

export function compareStrategies(debts: Debt[], extra: number): Comparison {
  const snowball = simulate(debts, extra, "snowball");
  const avalanche = simulate(debts, extra, "avalanche");
  const interestSaved = snowball.totalInterest - avalanche.totalInterest;
  return {
    snowball,
    avalanche,
    interestSaved,
    monthsSaved: snowball.months - avalanche.months,
    tie: Math.abs(interestSaved) < 0.005,
  };
}

/** "2 years 5 months", "8 months", "3 years". */
export function payoffDuration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} ${y === 1 ? "year" : "years"}`);
  if (m || !y) parts.push(`${m} ${m === 1 ? "month" : "months"}`);
  return parts.join(" ");
}

/** Why the inputs cannot be used, or null. Never-paid-off is checked separately. */
export function debtProblem(debts: Debt[], extra: number): string | null {
  for (const [i, d] of debts.entries()) {
    const label = d.name.trim() || `Debt ${i + 1}`;
    if (!Number.isFinite(d.balance) || d.balance < 0) return `${label}: enter a balance of zero or more.`;
    if (d.balance > 0 && (!Number.isFinite(d.ratePct) || d.ratePct < 0 || d.ratePct > 100)) return `${label}: the interest rate must be between 0% and 100%.`;
    if (d.balance > 0 && (!Number.isFinite(d.minimum) || d.minimum < 0)) return `${label}: enter a minimum payment of zero or more.`;
  }
  if (!activeDebts(debts).length) return "Enter at least one debt with a balance above zero.";
  if (!Number.isFinite(extra) || extra < 0) return "Enter an extra payment of zero or more.";
  if (!(totalMinimums(debts) + extra > 0)) return "Enter the minimum payments or an extra payment above zero.";
  return null;
}

// Share links: debts as "balance~rate~minimum~name" joined by "_".
const NUM = "\\d{1,9}(?:\\.\\d{1,4})?";
const NAME = "[\\p{L}\\p{N} .,'&()-]{0,40}";
const ONE = `${NUM}~${NUM}~${NUM}~${NAME}`;
export const MAX_DEBTS = 12;
export const DEBTS_PATTERN = new RegExp(`^${ONE}(?:_${ONE}){0,${MAX_DEBTS - 1}}$`, "u");

export type DebtRow = { name: string; balance: string; rate: string; minimum: string };

const cleanName = (s: string) => s.replace(/[^\p{L}\p{N} .,'&()-]/gu, " ").slice(0, 40);
const cleanNum = (s: string) => (new RegExp(`^${NUM}$`).test(s) ? s : String(Math.max(0, Math.round((Number(s) || 0) * 10000) / 10000)));

export const encodeDebts = (rows: DebtRow[]) =>
  rows.map((r) => [cleanNum(r.balance), cleanNum(r.rate), cleanNum(r.minimum), cleanName(r.name)].join("~")).join("_");

/** Rows from a shared link, or null if it does not fit the pattern. */
export function decodeDebts(s: string): DebtRow[] | null {
  if (!DEBTS_PATTERN.test(s)) return null;
  return s.split("_").map((part) => {
    const [balance, rate, minimum, ...name] = part.split("~");
    return { name: name.join("~"), balance, rate, minimum };
  });
}
