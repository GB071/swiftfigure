// Mortgage maths beyond the plain loan payment: home price and down payment,
// property tax, homeowners insurance, PMI, HOA and extra monthly payments
// (overpayments). Shared by the mortgage calculator and its article-figure
// script (tools/figures/mortgage-calculator.mts).
//
// The principal-and-interest payment and, with no overpayment, the totals
// and the yearly schedule come straight from src/formulas/loan.ts, so the
// page still matches the old static mortgage page exactly.
//
// PMI rules: US Homeowners Protection Act of 1998, 12 U.S.C. 4901-4902,
// checked 2026-11-30 at
//   https://www.law.cornell.edu/uscode/text/12/4901
//   https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/
// - Cancellation on request ("cancellation date", 4901(2)(A)): when the
//   balance is first scheduled to reach 80% of the original value under the
//   initial amortization schedule, or, based solely on actual payments,
//   reaches 80%. Needs a written request, a good payment history and other
//   conditions the calculator cannot check.
// - Automatic termination ("termination date", 4901(18)(A)): when the
//   balance, based solely on the initial amortization schedule and
//   irrespective of the actual balance, is first scheduled to reach 78% of
//   the original value (borrower must be current). Overpayments therefore do
//   not bring this date forward.
// - Final termination (4902(c)): the month after the midpoint of the
//   amortization period, whatever the balance.
// "Original value" is the lower of the contract price and the appraisal; the
// calculator uses the home price. The Act covers loans on a principal
// residence closed on or after July 29, 1999; FHA and VA loans have their
// own rules. Charging PMI only when the loan is above 80% of the home price
// is the usual conventional-loan practice, not a requirement of the Act.

import { amortizationSchedule, amortizingLoan, type AmortizationYear } from "./loan.ts";

export type PmiRule = "auto78" | "request80";

/** Annual property tax from a rate (% of home price) or a fixed amount. */
export function annualPropertyTax(mode: "percent" | "amount", value: number, homePrice: number): number {
  const v = Math.max(0, value || 0);
  return mode === "percent" ? (Math.max(0, homePrice) * v) / 100 : v;
}

/** Down payment in money, from an amount or a percentage of the home price. */
export function downPaymentAmount(mode: "percent" | "amount", value: number, homePrice: number): number {
  const v = Math.max(0, value || 0);
  return mode === "percent" ? (Math.max(0, homePrice) * v) / 100 : v;
}

export type MortgageMonth = {
  month: number;
  interest: number;
  /** Principal repaid this month, including any overpayment. */
  principal: number;
  /** Balance after this month's payment. */
  balance: number;
  pmi: number;
};

/**
 * Month-by-month repayment with a fixed principal-and-interest payment plus
 * `extra` each month toward principal. Interest each month is balance x
 * annual rate / 12. The payment that would take the balance below zero, and
 * the last scheduled payment, pay off exactly what is left.
 */
export function repaymentMonths(loan: number, annualRatePct: number, years: number, extra = 0): Omit<MortgageMonth, "pmi">[] {
  const { payment } = amortizingLoan(loan, annualRatePct, years);
  const r = annualRatePct / 12 / 100;
  const last = Math.ceil(years * 12 - 1e-9);
  const out: Omit<MortgageMonth, "pmi">[] = [];
  if (!(loan > 0) || !(last > 0) || !(payment > 0)) return out;
  const add = Math.max(0, extra || 0);
  let balance = loan;
  for (let k = 1; k <= last && balance > 1e-6; k++) {
    const interest = balance * r;
    let principal = payment - interest + add;
    if (principal > balance || k === last) principal = balance;
    balance -= principal;
    out.push({ month: k, interest, principal, balance });
  }
  return out;
}

/** First month (1-based) whose closing balance is at or below `limit`; `months.length` if none. */
function firstMonthAtOrBelow(months: { balance: number }[], limit: number): number {
  const i = months.findIndex((m) => m.balance <= limit + 1e-9);
  return i < 0 ? months.length : i + 1;
}

export type MortgageInput = {
  /** Loan amount (home price minus down payment). */
  loan: number;
  ratePct: number;
  years: number;
  /** Home price: the "original value" for PMI. */
  homePrice: number;
  propertyTaxAnnual?: number;
  insuranceAnnual?: number;
  /** PMI as an annual percentage of the original loan amount. */
  pmiRatePct?: number;
  pmiRule?: PmiRule;
  hoaMonthly?: number;
  /** Extra paid toward principal every month. */
  extraMonthly?: number;
};

export type MortgageResult = {
  /** Principal-and-interest payment (unrounded). */
  payment: number;
  /** Payments on the original schedule (no overpayment). */
  baseMonths: number;
  /** Total interest on the original schedule. */
  baseInterest: number;
  /** Payments actually needed, with any overpayment. */
  months: number;
  /** Total interest with any overpayment. */
  interest: number;
  /** Loan amount plus total interest. */
  total: number;
  monthsSaved: number;
  interestSaved: number;
  taxMonthly: number;
  insuranceMonthly: number;
  hoaMonthly: number;
  extraMonthly: number;
  /** Monthly PMI while it is charged; 0 when the loan is 80% of the price or less. */
  pmiMonthly: number;
  /** Number of payments that include PMI. */
  pmiMonths: number;
  pmiTotal: number;
  /** Required first payment: P&I + tax + insurance + PMI + HOA (no overpayment). */
  monthlyTotal: number;
  /** The same after PMI has stopped. */
  monthlyTotalAfterPmi: number;
  /** Loan amount as a percentage of the home price. */
  ltvPct: number;
  monthsList: MortgageMonth[];
  /** Yearly schedule as the page shows it. */
  yearly: AmortizationYear[];
};

/** Sum monthly repayments into years (the last year may be partial). */
function yearlyFromMonths(months: Omit<MortgageMonth, "pmi">[]): AmortizationYear[] {
  const yearly: AmortizationYear[] = [];
  for (const m of months) {
    const y = Math.ceil(m.month / 12);
    let row = yearly[yearly.length - 1];
    if (!row || row.year !== y) yearly.push((row = { year: y, principalPaid: 0, interestPaid: 0, balance: 0 }));
    row.principalPaid += m.principal;
    row.interestPaid += m.interest;
    row.balance = m.balance;
  }
  return yearly;
}

export function mortgage(input: MortgageInput): MortgageResult {
  const { loan, ratePct, years, homePrice } = input;
  const extra = Math.max(0, input.extraMonthly || 0);
  const base = amortizingLoan(loan, ratePct, years);
  const baseList = repaymentMonths(loan, ratePct, years, 0);
  const actual = extra > 0 ? repaymentMonths(loan, ratePct, years, extra) : baseList;

  // With no overpayment, keep the loan.ts figures (the old page's maths).
  const interest = extra > 0 ? actual.reduce((s, m) => s + m.interest, 0) : base.interest;
  const total = extra > 0 ? loan + interest : base.total;

  const pmiRate = Math.max(0, input.pmiRatePct || 0);
  const needsPmi = pmiRate > 0 && homePrice > 0 && loan > 0.8 * homePrice;
  const pmiMonthly = needsPmi ? (loan * pmiRate) / 100 / 12 : 0;
  let pmiMonths = 0;
  if (needsPmi) {
    const rule = input.pmiRule ?? "auto78";
    let k =
      rule === "auto78"
        ? firstMonthAtOrBelow(baseList, 0.78 * homePrice)
        : Math.min(firstMonthAtOrBelow(baseList, 0.8 * homePrice), firstMonthAtOrBelow(actual, 0.8 * homePrice));
    k = Math.min(k, Math.ceil((years * 12) / 2 - 1e-9), actual.length);
    pmiMonths = Math.max(0, k);
  }
  const monthsList: MortgageMonth[] = actual.map((m) => ({ ...m, pmi: m.month <= pmiMonths ? pmiMonthly : 0 }));

  const taxMonthly = Math.max(0, input.propertyTaxAnnual || 0) / 12;
  const insuranceMonthly = Math.max(0, input.insuranceAnnual || 0) / 12;
  const hoaMonthly = Math.max(0, input.hoaMonthly || 0);
  const others = taxMonthly + insuranceMonthly + hoaMonthly;

  // Whole-year terms without overpayment keep the old page's yearly loop
  // (the parity test compares it row by row). Otherwise the table is built
  // from the monthly repayments, so a fractional term (e.g. 15.5 years) gets
  // its partial final year and ends at a zero balance.
  const yearly: AmortizationYear[] =
    extra > 0 || !Number.isInteger(years) ? yearlyFromMonths(actual) : amortizationSchedule(loan, ratePct, years);

  return {
    payment: base.payment,
    baseMonths: baseList.length,
    baseInterest: base.interest,
    months: actual.length,
    interest,
    total,
    monthsSaved: baseList.length - actual.length,
    interestSaved: base.interest - interest,
    taxMonthly,
    insuranceMonthly,
    hoaMonthly,
    extraMonthly: extra,
    pmiMonthly,
    pmiMonths,
    pmiTotal: pmiMonthly * pmiMonths,
    monthlyTotal: base.payment + others + pmiMonthly,
    monthlyTotalAfterPmi: base.payment + others,
    ltvPct: homePrice > 0 ? (loan / homePrice) * 100 : 0,
    monthsList,
    yearly,
  };
}

/** "29 yr 4 mo" style split of a number of monthly payments. */
export function yearsMonths(months: number): { years: number; months: number } {
  const m = Math.max(0, Math.round(months));
  return { years: Math.floor(m / 12), months: m % 12 };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const MORTGAGE_SOURCES = {
  review: { checked: "2026-11-30", by: "2027-11-30" },
  note: "PMI cancellation and automatic termination rules from the US Homeowners Protection Act of 1998, checked 30 November 2026. The payment itself uses the standard loan amortization formula.",
  links: [
    { label: "12 U.S. Code 4901, Definitions (Homeowners Protection Act)", publisher: "Cornell Law School LII", url: "https://www.law.cornell.edu/uscode/text/12/4901" },
    { label: "12 U.S. Code 4902, Termination of private mortgage insurance (high-risk exception)", publisher: "Cornell Law School LII", url: "https://www.law.cornell.edu/uscode/text/12/4902" },
    { label: "When can I remove private mortgage insurance (PMI) from my loan?", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" },
  ],
};
