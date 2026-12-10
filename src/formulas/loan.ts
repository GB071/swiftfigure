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

/**
 * Year-by-year schedule for any term that is a whole number of months (a
 * 2.5-year term ends with a 6-month year). Each year's principal and interest
 * come from the same monthly loop as amortizationSchedule; the final year
 * closes the loan, so its principal is what was still owed and its interest
 * is the rest of that year's payments. The rows therefore add up to the
 * amount borrowed and to amortizingLoan's total interest, and the last
 * balance is exactly 0. Returns [] when there is nothing to repay or the term
 * is not a whole number of months.
 */
export function loanYearByYear(principal: number, annualRatePct: number, years: number): AmortizationYear[] {
  const { payment, months } = amortizingLoan(principal, annualRatePct, years);
  const n = Math.round(months);
  if (!(principal > 0) || n <= 0 || Math.abs(months - n) > 1e-9) return [];
  const r = annualRatePct / 12 / 100;
  const rows: AmortizationYear[] = [];
  let balance = principal;
  for (let start = 0, year = 1; start < n; start += 12, year++) {
    const count = Math.min(12, n - start);
    if (start + count === n) {
      rows.push({ year, principalPaid: balance, interestPaid: payment * count - balance, balance: 0 });
      break;
    }
    let principalPaid = 0;
    let interestPaid = 0;
    for (let m = 0; m < count; m++) {
      const interest = balance * r;
      const princ = payment - interest;
      balance -= princ;
      principalPaid += princ;
      interestPaid += interest;
    }
    rows.push({ year, principalPaid, interestPaid, balance });
  }
  return rows;
}
