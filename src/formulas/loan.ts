// Amortizing loan maths. Shared by the loan, mortgage, car loan and personal
// loan calculators and by any script that generates article figures, so the
// numbers in an article can never drift from what the calculator shows.

export type LoanResult = {
  /** Monthly payment (unrounded). */
  payment: number;
  /** Total of all payments. */
  total: number;
  /** Total interest: total - principal. */
  interest: number;
  months: number;
};

/**
 * Fixed monthly payment that repays `principal` over `years` at
 * `annualRatePct` percent per year, compounded monthly.
 */
export function amortizingLoan(principal: number, annualRatePct: number, years: number): LoanResult {
  const r = annualRatePct / 12 / 100;
  const n = years * 12;
  // No term means nothing is repaid: report zeros, never a negative interest
  // of -principal. The calculators show a notice for this case.
  if (!(n > 0)) return { payment: 0, total: 0, interest: 0, months: 0 };
  let payment: number;
  if (r === 0) payment = n ? principal / n : 0;
  else payment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  if (!isFinite(payment)) payment = 0;
  const total = payment * n;
  return { payment, total, interest: total - principal, months: n };
}

export type AmortizationYear = { year: number; principalPaid: number; interestPaid: number; balance: number };

/**
 * Year-by-year schedule for the loan above. Exact port of the static
 * mortgage page's loop: whole years only (y <= years), 12 payments a year.
 * `balance` may go fractionally negative in the final year from rounding;
 * display it with Math.max(0, ...).
 */
export function amortizationSchedule(principal: number, annualRatePct: number, years: number): AmortizationYear[] {
  const { payment } = amortizingLoan(principal, annualRatePct, years);
  const r = annualRatePct / 12 / 100;
  const rows: AmortizationYear[] = [];
  let balance = principal;
  for (let y = 1; y <= years; y++) {
    let principalPaid = 0;
    let interestPaid = 0;
    for (let m = 0; m < 12; m++) {
      const interest = balance * r;
      const princ = payment - interest;
      balance -= princ;
      principalPaid += princ;
      interestPaid += interest;
    }
    rows.push({ year: y, principalPaid, interestPaid, balance });
  }
  return rows;
}
