// Paying a mortgage off early: extra monthly payments and a one-time lump
// sum, compared with keeping to the normal schedule. One engine for two
// regional pages (roadmap 3d, "regional variants from one engine"):
//   - Mortgage Payoff Calculator (US, dollars)
//   - UK Mortgage Overpayment Calculator (pounds), which adds the yearly
//     overpayment allowance and early repayment charge (ERC) and the choice
//     to reduce the term or the monthly payment after a lump sum.
// Both article-figure scripts use it: tools/figures/mortgage-payoff-calculator.mts
// prints the figures for both pages.
//
// Model:
// - Interest each month is balance x annual rate / 12, as in
//   src/formulas/mortgage.ts. The normal payment is the standard amortizing
//   payment for the balance over the months left; the schedule without
//   overpayments is repaymentMonths() from mortgage.ts.
// - Each month the normal payment is made, then the extra monthly amount,
//   then (in its month) the lump sum. The total never exceeds what is owed;
//   the last scheduled month pays off whatever is left.
// - "term" (default): the payment stays the same and the loan ends sooner.
//   "payment": after the lump sum the payment is recalculated so the loan
//   still ends on its original date. Regular monthly overpayments always
//   shorten the term. When and how a lender recalculates varies.
// - UK allowance and ERC: no rate is built in. Both are user inputs because
//   they are set by each lender in the mortgage offer (no official source
//   gives a single rule). The allowance is a percentage of the balance at the
//   start of each year of the calculation; overpayments in that year above it
//   are charged the ERC percentage, only in the years the deal's charges
//   apply. The charge is treated as a separate cost: the full overpayment
//   still reduces the balance.
//
// US prepayment penalties: 12 CFR 1026.43(g) (Regulation Z), checked
// 2026-12-10 at https://www.law.cornell.edu/cfr/text/12/1026.43
// - allowed only on a fixed-rate qualified mortgage that is not a
//   higher-priced loan, and only if otherwise permitted by law;
// - never after three years from closing; at most 2% of the balance prepaid
//   in the first two years and 1% in the third.
// The calculator does not charge a US penalty; the article explains the rule.

import { amortizingLoan } from "./loan.ts";
import { repaymentMonths } from "./mortgage.ts";

export type LumpEffect = "term" | "payment";

export type OverpaymentInput = {
  /** Balance owed today. */
  balance: number;
  ratePct: number;
  /** Years left on the mortgage (rounded to whole months). */
  years: number;
  extraMonthly?: number;
  lumpSum?: number;
  /** Month the lump sum is paid, 1 = with the next payment. */
  lumpMonth?: number;
  lumpEffect?: LumpEffect;
  /** Yearly overpayment allowance, % of the balance at the start of each year (UK). */
  allowancePct?: number;
  /** Early repayment charge, % of the overpayment above the allowance (UK). */
  ercPct?: number;
  /** Years from now in which the ERC applies (UK; the rest of the fixed deal). */
  ercYears?: number;
};

export type OverpaymentMonth = {
  month: number;
  /** Normal monthly payment due this month (before overpayments). */
  payment: number;
  interest: number;
  /** Principal repaid, including overpayments. */
  principal: number;
  /** Overpayment actually applied this month (extra plus lump sum, capped at what was owed). */
  overpaid: number;
  balance: number;
};

export type OverpaymentYear = {
  year: number;
  /** Balance at the start of the year (with overpayments). */
  opening: number;
  interest: number;
  principal: number;
  overpaid: number;
  /** Balance at the end of the year with overpayments. */
  balance: number;
  /** Balance at the end of the year on the normal schedule. */
  baseBalance: number;
  /** Interest in the year on the normal schedule. */
  baseInterest: number;
  /** Penalty-free overpayment allowed this year (allowance % x opening balance). */
  allowance: number;
  /** This year is inside the ERC years (the allowance and charge apply). */
  inDeal: boolean;
  /** Overpayment above the allowance (0 outside the ERC years). */
  overAllowance: number;
  /** Early repayment charge on it (0 outside the ERC years). */
  erc: number;
};

export type OverpaymentResult = {
  /** Normal monthly payment today (unrounded). */
  payment: number;
  /** Monthly payment after the lump sum ("payment" mode); otherwise the same as payment. */
  newPayment: number;
  baseMonths: number;
  months: number;
  monthsSaved: number;
  baseInterest: number;
  interest: number;
  interestSaved: number;
  totalOverpaid: number;
  /** Total early repayment charges. */
  erc: number;
  /** Interest saved minus early repayment charges. */
  netSaving: number;
  /** Years (1-based, inside the ERC years) whose overpayments exceed the allowance. */
  yearsOverAllowance: number[];
  monthsList: OverpaymentMonth[];
  yearly: OverpaymentYear[];
};

/** Whole months for a term in years. */
export const termMonths = (years: number) => Math.round(Math.max(0, years || 0) * 12);

/**
 * Month-by-month repayment with overpayments. With no extra and no lump sum
 * it matches repaymentMonths() in mortgage.ts month for month.
 */
export function overpaymentMonths(i: OverpaymentInput): OverpaymentMonth[] {
  const n = termMonths(i.years);
  const r = i.ratePct / 12 / 100;
  const out: OverpaymentMonth[] = [];
  let payment = amortizingLoan(i.balance, i.ratePct, n / 12).payment;
  if (!(i.balance > 0) || !(n > 0) || !(payment > 0)) return out;
  const extra = Math.max(0, i.extraMonthly || 0);
  const lump = Math.max(0, i.lumpSum || 0);
  const lumpMonth = Math.round(i.lumpMonth || 1);
  let balance = i.balance;
  for (let k = 1; k <= n && balance > 1e-6; k++) {
    const interest = balance * r;
    const scheduled = payment - interest;
    const isLump = lump > 0 && k === lumpMonth;
    let principal = scheduled + extra + (isLump ? lump : 0);
    if (principal > balance || k === n) principal = balance;
    const overpaid = Math.max(0, principal - Math.max(0, scheduled));
    balance -= principal;
    out.push({ month: k, payment, interest, principal, overpaid, balance });
    if (isLump && i.lumpEffect === "payment" && k < n && balance > 1e-6) {
      payment = amortizingLoan(balance, i.ratePct, (n - k) / 12).payment;
    }
  }
  return out;
}

export function mortgageOverpayment(i: OverpaymentInput): OverpaymentResult {
  const n = termMonths(i.years);
  const payment = amortizingLoan(i.balance, i.ratePct, n / 12).payment;
  const base = repaymentMonths(i.balance, i.ratePct, n / 12, 0);
  const actual = overpaymentMonths(i);
  const baseInterest = base.reduce((s, m) => s + m.interest, 0);
  const interest = actual.reduce((s, m) => s + m.interest, 0);
  const totalOverpaid = actual.reduce((s, m) => s + m.overpaid, 0);

  const allowancePct = Math.max(0, i.allowancePct || 0);
  const ercPct = Math.max(0, i.ercPct || 0);
  const ercYears = Math.max(0, i.ercYears || 0);
  const yearCount = Math.ceil(base.length / 12);
  const yearly: OverpaymentYear[] = [];
  for (let y = 1; y <= yearCount; y++) {
    const months = actual.filter((m) => Math.ceil(m.month / 12) === y);
    const baseMonths = base.filter((m) => Math.ceil(m.month / 12) === y);
    const prev = yearly[y - 2];
    const opening = prev ? prev.balance : i.balance;
    const overpaid = months.reduce((s, m) => s + m.overpaid, 0);
    const allowance = (opening * allowancePct) / 100;
    const inDeal = y <= ercYears;
    const overAllowance = inDeal ? Math.max(0, overpaid - allowance) : 0;
    yearly.push({
      year: y,
      opening,
      interest: months.reduce((s, m) => s + m.interest, 0),
      principal: months.reduce((s, m) => s + m.principal, 0),
      overpaid,
      balance: months.length ? Math.max(0, months[months.length - 1].balance) : 0,
      baseBalance: Math.max(0, baseMonths[baseMonths.length - 1].balance),
      baseInterest: baseMonths.reduce((s, m) => s + m.interest, 0),
      allowance,
      inDeal,
      overAllowance,
      erc: (overAllowance * ercPct) / 100,
    });
  }
  const erc = yearly.reduce((s, y) => s + y.erc, 0);
  const lumpRow = actual.find((m) => m.month === Math.round(i.lumpMonth || 1));
  const after = lumpRow ? actual.find((m) => m.month === lumpRow.month + 1) : undefined;
  return {
    payment,
    newPayment: i.lumpEffect === "payment" && (i.lumpSum || 0) > 0 && after ? after.payment : payment,
    baseMonths: base.length,
    months: actual.length,
    monthsSaved: base.length - actual.length,
    baseInterest,
    interest,
    interestSaved: baseInterest - interest,
    totalOverpaid,
    erc,
    netSaving: baseInterest - interest - erc,
    yearsOverAllowance: yearly.filter((y) => y.overAllowance > 1e-6).map((y) => y.year),
    monthsList: actual,
    yearly,
  };
}

/** Reason the inputs cannot be used, or null. */
export function overpaymentProblem(i: OverpaymentInput): string | null {
  if (!(i.balance > 0)) return "Enter the balance you still owe, above zero.";
  if (!(i.ratePct >= 0) || i.ratePct > 30) return "Enter an interest rate between 0% and 30%.";
  const n = termMonths(i.years);
  if (!(n >= 1) || i.years > 50) return "Enter the time left on the mortgage, between 1 month and 50 years.";
  if ((i.extraMonthly ?? 0) < 0 || !isFinite(i.extraMonthly ?? 0)) return "The extra monthly payment cannot be negative.";
  if ((i.lumpSum ?? 0) < 0 || !isFinite(i.lumpSum ?? 0)) return "The lump sum cannot be negative.";
  if ((i.lumpSum ?? 0) > 0) {
    const m = i.lumpMonth ?? 1;
    if (!Number.isInteger(m) || m < 1 || m > n) return `Pay the lump sum in a month between 1 and ${n}.`;
  }
  if ((i.allowancePct ?? 0) < 0 || (i.allowancePct ?? 0) > 100) return "Enter an overpayment allowance between 0% and 100%.";
  if ((i.ercPct ?? 0) < 0 || (i.ercPct ?? 0) > 20) return "Enter an early repayment charge between 0% and 20%.";
  if ((i.ercYears ?? 0) < 0) return "The years the charge applies cannot be negative.";
  return null;
}

/** Calendar month a number of monthly payments from now. month0 is 0-11. */
export function monthsFrom(year: number, month0: number, months: number): { year: number; month0: number } {
  const t = year * 12 + month0 + Math.max(0, Math.round(months));
  return { year: Math.floor(t / 12), month0: t % 12 };
}

// Shown as the US article's Sources section.
export const US_PREPAYMENT_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-12-10" },
  note: "Federal limits on prepayment penalties from Regulation Z, 12 CFR 1026.43(g), checked 10 December 2026. The payoff figures use the standard loan amortization formula.",
  links: [
    { label: "12 CFR 1026.43, Minimum standards for transactions secured by a dwelling", publisher: "Cornell Law School LII", url: "https://www.law.cornell.edu/cfr/text/12/1026.43" },
  ],
};
