// Business loan maths: a fixed-payment (amortizing) loan with a choice of
// payment frequency and an optional upfront fee (origination, arrangement or
// guarantee fee) that is either paid upfront or added to the loan. Used by the
// Business Loan Calculator and its figure script
// (tools/figures/business-loan-calculator.mts).
//
// Rate convention: the yearly rate is a nominal rate divided evenly over the
// payments, so the rate per payment is rate / payments per year (the usual
// US convention for installment loans). Monthly payments use the same
// formula as every other loan page (amortizingLoan in ./loan).
//
// Effective rate: the yearly rate at which the payments, discounted back to
// today, equal the money the borrower actually receives (the loan amount
// minus a fee paid upfront). It is quoted the same way as the loan rate
// (rate per payment × payments per year), like a US APR (Regulation Z,
// Appendix J). Found by bisection. The UK and EU quote APR as an annual
// effective rate instead (the same rate per payment compounded over a year:
// (1 + i)^payments per year - 1), so the same loan has a higher UK/EU APR.

import { amortizingLoan } from "./loan.ts";

export type Frequency = "monthly" | "biweekly" | "weekly";
export const FREQUENCIES: Record<Frequency, { label: string; perYear: number; noun: string }> = {
  monthly: { label: "Monthly", perYear: 12, noun: "month" },
  biweekly: { label: "Every 2 weeks", perYear: 26, noun: "2 weeks" },
  weekly: { label: "Weekly", perYear: 52, noun: "week" },
};

export type FeeType = "percent" | "amount";
export type FeePaid = "upfront" | "financed";

export type BusinessLoanInput = {
  /** Amount borrowed (before any fee). */
  amount: number;
  /** Yearly interest rate, percent. */
  ratePct: number;
  /** Loan term in years (months / 12 for a term in months). */
  years: number;
  frequency: Frequency;
  /** Fee as a percent of the amount, or a fixed amount, per feeType. */
  fee: number;
  feeType: FeeType;
  feePaid: FeePaid;
};

/** Number of payments: whole payments, rounded to the nearest one. */
export const paymentCount = (years: number, frequency: Frequency) => Math.round(years * FREQUENCIES[frequency].perYear);

/** The fee in money. */
export const feeAmount = (i: Pick<BusinessLoanInput, "amount" | "fee" | "feeType">) =>
  i.feeType === "percent" ? (i.amount * i.fee) / 100 : i.fee;

/** Fixed payment for `principal` over `n` payments at `ratePerPeriod` (a fraction). */
export function periodicPayment(principal: number, ratePerPeriod: number, n: number): number {
  // amortizingLoan works in months: feed it the rate per payment as a
  // monthly rate (× 12) and n payments as n / 12 years.
  return amortizingLoan(principal, ratePerPeriod * 12 * 100, n / 12).payment;
}

/** Present value of n payments of `payment` at `ratePerPeriod`. */
export function presentValue(payment: number, ratePerPeriod: number, n: number): number {
  if (ratePerPeriod === 0) return payment * n;
  return (payment * (1 - Math.pow(1 + ratePerPeriod, -n))) / ratePerPeriod;
}

/**
 * Rate per payment at which n payments are worth `received` today.
 * Bisection on [0, 1]; present value falls as the rate rises.
 */
export function solveRatePerPeriod(received: number, payment: number, n: number): number {
  if (!(n > 0) || !(payment > 0) || !(received > 0)) return 0;
  if (received >= payment * n) return 0;
  let lo = 0;
  let hi = 1;
  while (presentValue(payment, hi, n) > received && hi < 1e6) hi *= 2;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (presentValue(payment, mid, n) > received) lo = mid;
    else hi = mid;
    if (hi - lo < 1e-15) break;
  }
  return (lo + hi) / 2;
}

export function businessLoan(i: BusinessLoanInput) {
  const perYear = FREQUENCIES[i.frequency].perYear;
  const n = paymentCount(i.years, i.frequency);
  const fee = feeAmount(i);
  const financed = i.feePaid === "financed";
  /** What the payments repay. */
  const principal = financed ? i.amount + fee : i.amount;
  /** Money in the borrower's hands on day one. */
  const received = financed ? i.amount : i.amount - fee;
  const ratePerPeriod = i.ratePct / 100 / perYear;
  const payment = n > 0 ? periodicPayment(principal, ratePerPeriod, n) : 0;
  const totalPaid = payment * n;
  const interest = totalPaid - principal;
  /** Every dollar paid out: payments plus a fee paid upfront. */
  const totalCost = totalPaid + (financed ? 0 : fee);
  /** Interest plus fee: what borrowing costs beyond the amount borrowed. */
  const costOfBorrowing = totalCost - i.amount;
  const ratePerPayment = solveRatePerPeriod(received, payment, n);
  /** APR the US way: rate per payment × payments per year. */
  const effectiveRatePct = ratePerPayment * perYear * 100;
  /** APR the UK and EU way: rate per payment compounded over a year. */
  const effectiveAnnualPct = (Math.pow(1 + ratePerPayment, perYear) - 1) * 100;
  return { n, perYear, fee, principal, received, payment, totalPaid, interest, totalCost, costOfBorrowing, effectiveRatePct, effectiveAnnualPct };
}

export type BusinessLoanYear = { year: number; principalPaid: number; interestPaid: number; balance: number };

/**
 * Year-by-year schedule. A term that is not a whole number of years ends
 * with a shorter final year. The last balance is clamped to zero (it can be
 * a fraction of a cent off from floating point).
 */
export function businessLoanSchedule(i: BusinessLoanInput): BusinessLoanYear[] {
  const r = businessLoan(i);
  const rate = i.ratePct / 100 / r.perYear;
  const rows: BusinessLoanYear[] = [];
  let balance = r.principal;
  for (let start = 0, year = 1; start < r.n; start += r.perYear, year++) {
    let principalPaid = 0;
    let interestPaid = 0;
    for (let k = start; k < Math.min(start + r.perYear, r.n); k++) {
      const interest = balance * rate;
      const princ = r.payment - interest;
      balance -= princ;
      principalPaid += princ;
      interestPaid += interest;
    }
    rows.push({ year, principalPaid, interestPaid, balance: Math.abs(balance) < 1e-6 ? 0 : balance });
  }
  return rows;
}

/** Reason the inputs cannot be used, or null. */
export function businessLoanProblem(i: BusinessLoanInput): string | null {
  if (!(i.amount > 0)) return "Enter a loan amount above zero.";
  if (!(i.ratePct >= 0) || i.ratePct > 100) return "Enter an interest rate between 0% and 100%.";
  if (!(paymentCount(i.years, i.frequency) >= 1)) return "Enter a loan term of at least one payment.";
  if (i.years > 40) return "Enter a loan term of 40 years or less.";
  if (!(i.fee >= 0)) return "Enter a fee of zero or more.";
  if (feeAmount(i) >= i.amount && i.feePaid === "upfront") return "The fee must be less than the loan amount.";
  if (i.feeType === "percent" && i.fee > 100) return "Enter a fee of 100% or less.";
  return null;
}

// Checked on sba.gov on 10 December 2026. Only the facts below were
// confirmed there; guarantee fees and rate caps were not stated clearly
// enough to publish, and the 504 page gives two different maximums.
export const SBA_7A_MAX = 5_000_000;
export const BUSINESS_LOAN_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-12-10" },
  note: "US Small Business Administration loan program pages, checked 10 December 2026. The calculator itself works for any lender and currency.",
  links: [
    { label: "7(a) loans", publisher: "U.S. Small Business Administration", url: "https://www.sba.gov/loans/7a-loans/" },
    { label: "504 loans", publisher: "U.S. Small Business Administration", url: "https://www.sba.gov/loans/504-loans/" },
  ],
};
