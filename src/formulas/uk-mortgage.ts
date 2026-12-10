// UK mortgage maths: property price and deposit, repayment or interest-only,
// an introductory fixed-rate deal followed by a revert rate, and an optional
// arrangement fee added to the loan or paid upfront. Shared by the UK
// Mortgage Calculator and its figure script
// (tools/figures/uk-mortgage-calculator.mts).
//
// The monthly repayment uses the standard amortization formula from
// src/formulas/loan.ts (amortizingLoan). When the deal ends, the payment is
// recalculated on the balance still owed, over the months left of the term,
// at the revert rate. Interest each month is balance x annual rate / 12.
// No lending rules (income multiples, affordability tests) and no market
// rates are built in: every rate is the user's input.

import { amortizingLoan } from "./loan.ts";

export type UkMortgageType = "repayment" | "interest-only";
export type FeeMode = "add" | "upfront";
export type DepositMode = "percent" | "amount";

/** Deal lengths offered on the page, in years (0 = no deal, one rate throughout). */
export const DEAL_YEARS = [0, 2, 5] as const;

export type UkMortgageInput = {
  price: number;
  /** Deposit in pounds. */
  deposit: number;
  /** Rate during the deal (or for the whole term with no deal), % a year. */
  ratePct: number;
  /** Rate after the deal ends, % a year. Ignored with no deal. */
  revertRatePct: number;
  /** Length of the introductory deal in years; 0 for none. */
  dealYears: number;
  years: number;
  type: UkMortgageType;
  fee: number;
  feeMode: FeeMode;
};

export type UkMortgageMonth = { month: number; payment: number; interest: number; principal: number; balance: number };
export type UkMortgageYear = { year: number; payments: number; principalPaid: number; interestPaid: number; balance: number };

export type UkMortgageResult = {
  /** Price minus deposit, before any fee is added. */
  borrowing: number;
  /** Amount borrowed: borrowing plus the fee when it is added to the loan. */
  loan: number;
  /** Borrowing (before any fee) as a % of the price. */
  ltvPct: number;
  /** Fee added to the loan, or paid upfront. */
  feeAdded: number;
  feeUpfront: number;
  months: number;
  /** Months at the deal rate (the whole term with no deal). */
  dealMonths: number;
  /** True when a deal ends before the term does, so there is a second payment. */
  hasRevert: boolean;
  /** Monthly payment during the deal (or throughout with no deal). */
  paymentDeal: number;
  /** Monthly payment after the deal; equals paymentDeal when there is no revert period. */
  paymentAfter: number;
  /** Balance owed when the deal ends. */
  balanceAtDealEnd: number;
  /** Interest paid over the whole term. */
  interest: number;
  /** Sum of the monthly payments. */
  monthlyTotal: number;
  /** Loan still owed at the end of the term (interest-only; ~0 for repayment). */
  owedAtEnd: number;
  /** Everything paid to the lender: monthly payments, any balance owed at the end and any upfront fee. */
  totalPaid: number;
  monthsList: UkMortgageMonth[];
  yearly: UkMortgageYear[];
};

/** Deposit in pounds from a percentage of the price or an amount. */
export function depositAmount(mode: DepositMode, value: number, price: number): number {
  const v = Math.max(0, value || 0);
  return mode === "percent" ? (Math.max(0, price) * v) / 100 : v;
}

/** Reason the inputs cannot be used, or null. */
export function ukMortgageProblem(i: UkMortgageInput): string | null {
  if (!(i.price > 0)) return "Enter a property price above zero.";
  if (!(i.deposit >= 0)) return "Enter a deposit of zero or more.";
  if (i.deposit >= i.price) return "The deposit is the whole price or more, so there is nothing to borrow.";
  if (!(i.years > 0) || i.years > 40) return "Enter a mortgage term between 1 and 40 years.";
  if (!(i.ratePct >= 0) || i.ratePct > 30) return "Enter an interest rate between 0% and 30%.";
  if (i.dealYears > 0 && (!(i.revertRatePct >= 0) || i.revertRatePct > 30)) return "Enter a rate after the deal between 0% and 30%.";
  if (!(i.fee >= 0)) return "Enter an arrangement fee of zero or more.";
  return null;
}

export function ukMortgage(i: UkMortgageInput): UkMortgageResult {
  const price = Math.max(0, i.price || 0);
  const borrowing = Math.max(0, price - Math.max(0, i.deposit || 0));
  const fee = Math.max(0, i.fee || 0);
  const feeAdded = i.feeMode === "add" ? fee : 0;
  const feeUpfront = i.feeMode === "upfront" ? fee : 0;
  const loan = borrowing + feeAdded;
  const months = Math.max(0, Math.round((i.years || 0) * 12));
  const dealMonths = i.dealYears > 0 ? Math.min(months, Math.round(i.dealYears * 12)) : months;
  const hasRevert = dealMonths < months;
  const rDeal = Math.max(0, i.ratePct || 0);
  const rAfter = hasRevert ? Math.max(0, i.revertRatePct || 0) : rDeal;

  const list: UkMortgageMonth[] = [];
  let balance = loan;
  let paymentDeal = 0;
  let paymentAfter = 0;
  let balanceAtDealEnd = loan;
  let payment = 0;
  for (let k = 1; k <= months && loan > 0; k++) {
    const ratePct = k <= dealMonths ? rDeal : rAfter;
    if (k === 1 || k === dealMonths + 1) {
      // Payment set at the start and recalculated when the rate changes, on
      // the balance owed and the months left.
      const left = months - k + 1;
      payment = i.type === "interest-only" ? (balance * ratePct) / 100 / 12 : amortizingLoan(balance, ratePct, left / 12).payment;
      if (k === 1) paymentDeal = payment;
      else paymentAfter = payment;
    }
    const interest = (balance * ratePct) / 100 / 12;
    let principal = payment - interest;
    let pay = payment;
    // Final repayment month: clear what is left (removes float residue).
    if (i.type === "repayment" && k === months) {
      principal = balance;
      pay = interest + principal;
    }
    balance -= principal;
    if (Math.abs(balance) < 1e-6) balance = 0;
    list.push({ month: k, payment: pay, interest, principal, balance });
    if (k === dealMonths) balanceAtDealEnd = balance;
  }
  if (!hasRevert) paymentAfter = paymentDeal;

  const yearly: UkMortgageYear[] = [];
  for (const m of list) {
    const y = Math.ceil(m.month / 12);
    let row = yearly[yearly.length - 1];
    if (!row || row.year !== y) yearly.push((row = { year: y, payments: 0, principalPaid: 0, interestPaid: 0, balance: 0 }));
    row.payments += m.payment;
    row.principalPaid += m.principal;
    row.interestPaid += m.interest;
    row.balance = m.balance;
  }

  const interest = list.reduce((s, m) => s + m.interest, 0);
  const monthlyTotal = list.reduce((s, m) => s + m.payment, 0);
  const owedAtEnd = list.length ? Math.max(0, list[list.length - 1].balance) : 0;
  return {
    borrowing,
    loan,
    ltvPct: price > 0 ? (borrowing / price) * 100 : 0,
    feeAdded,
    feeUpfront,
    months,
    dealMonths,
    hasRevert,
    paymentDeal,
    paymentAfter,
    balanceAtDealEnd,
    interest,
    monthlyTotal,
    owedAtEnd,
    totalPaid: monthlyTotal + owedAtEnd + feeUpfront,
    monthsList: list,
    yearly,
  };
}
