// Car loan maths (2026-12-10): from the vehicle price to the amount financed,
// then a standard monthly amortizing loan (amortizingLoan in ./loan, the
// same formula as every loan page). Used by the Car Loan Calculator and its
// figure script (tools/figures/car-loan-calculator.mts).
//
// Amount financed = price + sales tax + fees - down payment - trade-in equity
// Trade-in equity  = trade-in value - amount still owed on it (negative
//                    equity is rolled into the new loan)
// Sales tax        = rate x (price - trade-in value) in states that credit
//                    the trade-in, or rate x price where the trade-in is not
//                    credited. In the UK and most of Europe VAT is already in
//                    the price, so the tax rate is left at 0.
//
// Fees are those paid to the dealer and the state (documentation, title,
// registration) and are financed with the car, so they are not finance
// charges and do not change the APR.

import { amortizingLoan } from "./loan.ts";

export type CarLoanInput = {
  price: number;
  down: number;
  tradeIn: number;
  owed: number;
  taxPct: number;
  /** Sales tax on the price after the trade-in value (most US states). */
  taxAfterTradeIn: boolean;
  fees: number;
  ratePct: number;
  years: number;
};

export const CAR_LOAN_EXTRAS_OFF = { down: 0, tradeIn: 0, owed: 0, taxPct: 0, taxAfterTradeIn: true, fees: 0 };

export function carLoan(i: CarLoanInput) {
  const taxable = Math.max(0, i.taxAfterTradeIn ? i.price - i.tradeIn : i.price);
  const tax = (taxable * i.taxPct) / 100;
  const equity = i.tradeIn - i.owed;
  const financed = i.price + tax + i.fees - i.down - equity;
  const { payment, total, interest } = amortizingLoan(financed, i.ratePct, i.years);
  /** Everything the car costs: price, tax, fees and interest (down payment and trade-in equity included). */
  const totalCost = i.price + tax + i.fees + interest;
  return { tax, equity, financed, payment, totalPaid: total, interest, totalCost };
}

/** Reason the inputs cannot be used, or null. */
export function carLoanProblem(i: CarLoanInput): string | null {
  if (!(i.price > 0)) return "Enter a vehicle price above zero.";
  if (!(i.years > 0)) return "Enter a loan term above zero.";
  if (!(i.ratePct >= 0) || i.ratePct > 100) return "Enter an interest rate between 0% and 100%.";
  for (const [v, name] of [
    [i.down, "down payment"],
    [i.tradeIn, "trade-in value"],
    [i.owed, "amount owed on the trade-in"],
    [i.fees, "fees"],
  ] as const)
    if (!(v >= 0)) return `Enter a ${name} of zero or more.`;
  if (!(i.taxPct >= 0) || i.taxPct > 30) return "Enter a sales tax rate between 0% and 30%.";
  if (!(carLoan(i).financed > 0)) return "The down payment and trade-in cover the whole price: there is nothing to finance.";
  return null;
}
