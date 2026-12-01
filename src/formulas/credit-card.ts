// Credit card payoff maths. Shared by the credit card payoff calculator and
// its article-figure script (tools/figures/credit-card-payoff-calculator.mts).
//
// Simplification: each month, interest = balance x APR / 12, added before the
// payment. Real cards charge interest on the average daily balance, may round
// to the cent and may charge different rates on purchases, cash advances and
// balance transfers, so a statement will differ slightly.

import { amortizingLoan } from "./loan.ts";

/** Longest schedule simulated: 100 years. Longer counts as never paid off. */
export const MAX_MONTHS = 1200;

export type PayoffMonth = { month: number; payment: number; interest: number; balance: number };

export type PayoffResult = {
  /** False when the payment never clears the balance (it does not beat the interest). */
  paysOff: boolean;
  months: number;
  totalInterest: number;
  totalPaid: number;
  /** The final, usually smaller, payment. */
  lastPayment: number;
  /** One row per month. Empty when the balance is never paid off. */
  rows: PayoffMonth[];
};

/** Why these inputs cannot be used, or null when they can. */
export function cardProblem(balance: number, aprPct: number): string | null {
  if (!Number.isFinite(balance) || balance <= 0) return "Enter a card balance above zero.";
  if (!Number.isFinite(aprPct) || aprPct < 0 || aprPct > 100) return "The APR must be between 0% and 100%.";
  return null;
}

/** One month's interest on a balance: balance x APR / 12. */
export function monthlyInterest(balance: number, aprPct: number): number {
  return (balance * aprPct) / 100 / 12;
}

const DONE = 1e-9;
/** A balance under half a cent after a payment is paid off with it. */
const SETTLE = 0.005;
const NEVER: PayoffResult = { paysOff: false, months: Infinity, totalInterest: Infinity, totalPaid: Infinity, lastPayment: 0, rows: [] };

function simulate(balance: number, aprPct: number, paymentFor: (owed: number) => number): PayoffResult {
  const i = aprPct / 100 / 12;
  const rows: PayoffMonth[] = [];
  let bal = balance;
  let totalInterest = 0;
  let totalPaid = 0;
  let lastPayment = 0;
  for (let m = 1; m <= MAX_MONTHS; m++) {
    const interest = bal * i;
    const owed = bal + interest;
    let pay = Math.min(paymentFor(owed), owed);
    // A payment that only covers the interest (or less) never reduces the balance.
    if (pay <= interest || pay <= 0) return NEVER;
    bal = owed - pay;
    // Settle a floating-point residue of under half a cent into this payment,
    // so an exact amortizing payment cannot leave a phantom $0.00 payment.
    if (bal < SETTLE) {
      pay += bal;
      bal = 0;
    }
    totalInterest += interest;
    totalPaid += pay;
    lastPayment = pay;
    rows.push({ month: m, payment: pay, interest, balance: bal });
    if (bal <= DONE) return { paysOff: true, months: m, totalInterest, totalPaid, lastPayment, rows };
  }
  return NEVER;
}

/** Pay a fixed amount every month until the balance is cleared. */
export function payoffFixed(balance: number, aprPct: number, payment: number): PayoffResult {
  return simulate(balance, aprPct, () => payment);
}

/**
 * Pay only the minimum each month: the larger of `minPct`% of the balance
 * (after that month's interest is added) and `floor`, or the whole balance
 * if that is less. Issuers' rules vary; this is one common shape.
 */
export function payoffMinimum(balance: number, aprPct: number, minPct: number, floor: number): PayoffResult {
  return simulate(balance, aprPct, (owed) => Math.max((owed * minPct) / 100, floor));
}

/** Fixed monthly payment that clears the balance in exactly `months` months. */
export function requiredPayment(balance: number, aprPct: number, months: number): number {
  return amortizingLoan(balance, aprPct, months / 12).payment;
}

/**
 * Schedule for paying off in exactly `months` equal payments (the "pay off
 * by a date" mode). Balances use the closed form
 * B_k = B (g^n - g^k) / (g^n - 1), g = 1 + APR/12, which stays exact where a
 * month-by-month simulation of the same payment drifts: at a high APR over a
 * long term the payment barely exceeds the interest and floating-point error
 * grows by g each month (e.g. 99% APR over 300 months).
 */
export function payoffInMonths(balance: number, aprPct: number, months: number): PayoffResult {
  const n = Math.round(months);
  if (!(balance > 0) || !(n >= 1)) return NEVER;
  const i = aprPct / 100 / 12;
  const payment = requiredPayment(balance, aprPct, n);
  const gn = Math.pow(1 + i, n);
  const balAfter = (k: number) =>
    k >= n ? 0 : i === 0 ? (balance * (n - k)) / n : (balance * (gn - Math.pow(1 + i, k))) / (gn - 1);
  if (!Number.isFinite(payment) || !Number.isFinite(gn)) return NEVER;
  const rows: PayoffMonth[] = [];
  let prev = balance;
  let totalInterest = 0;
  for (let m = 1; m <= n; m++) {
    const interest = prev * i;
    const bal = balAfter(m);
    totalInterest += interest;
    rows.push({ month: m, payment, interest, balance: bal });
    prev = bal;
  }
  return { paysOff: true, months: n, totalInterest, totalPaid: payment * n, lastPayment: payment, rows };
}

export type PayoffYear = { year: number; paid: number; interest: number; balance: number };

/** Sum monthly rows into years (the last year may be partial). */
export function yearlySummary(rows: PayoffMonth[]): PayoffYear[] {
  const years: PayoffYear[] = [];
  for (const r of rows) {
    const y = Math.ceil(r.month / 12);
    const row = years[y - 1] ?? (years[y - 1] = { year: y, paid: 0, interest: 0, balance: 0 });
    row.paid += r.payment;
    row.interest += r.interest;
    row.balance = r.balance;
  }
  return years;
}
