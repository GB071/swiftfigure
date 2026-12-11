// Investment growth maths, shared by the investment calculator and any script
// that generates article figures.

import { yearPoints, type GrowthYear } from "./savings.ts";

/** Number of monthly contributions in a term: round(years x 12), never negative. */
export function contributionMonths(years: number): number {
  return Math.max(0, Math.round(years * 12));
}

/**
 * Future value of a monthly contribution paid at the start of each month,
 * compounded monthly, with an optional yearly percentage increase to the
 * contribution ("step-up") applied after every 12 contributions. A
 * fractional term is rounded to whole months; for whole years this is the
 * old page's loop exactly.
 */
export function monthlyContributionFV(monthly: number, annualRatePct: number, years: number, stepUpPct = 0): number {
  const r = annualRatePct / 12 / 100;
  const step = 1 + stepUpPct / 100;
  const n = contributionMonths(years);
  let fv = 0;
  let inst = monthly;
  for (let k = 0; k < n; k++) {
    if (k > 0 && k % 12 === 0) inst *= step;
    fv += inst * (r === 0 ? 1 : Math.pow(1 + r, n - k));
  }
  return fv;
}

/** Total paid in by the contributions above: one per month actually made. */
export function totalContributed(monthly: number, years: number, stepUpPct = 0): number {
  const step = 1 + stepUpPct / 100;
  const n = contributionMonths(years);
  let total = 0;
  let inst = monthly;
  for (let k = 0; k < n; k += 12) {
    total += inst * Math.min(12, n - k);
    inst *= step;
  }
  return total;
}

/** A single sum compounded once a year. */
export function lumpSumFV(amount: number, annualRatePct: number, years: number): number {
  return amount * Math.pow(1 + annualRatePct / 100, years);
}

/**
 * monthlyContributionFV and totalContributed at the end of each year (the
 * value after y years of contributions is the same formula with term y). The
 * last row uses the page's own inputs, so it equals the displayed result.
 */
export function monthlyContributionByYear(monthly: number, annualRatePct: number, years: number, stepUpPct = 0): GrowthYear[] {
  return yearPoints(years).map((year) => {
    const value = monthlyContributionFV(monthly, annualRatePct, year, stepUpPct);
    const paidIn = totalContributed(monthly, year, stepUpPct);
    return { year, paidIn, growth: value - paidIn, value };
  });
}

/** lumpSumFV at the end of each year; the last row is lumpSumFV itself. */
export function lumpSumByYear(amount: number, annualRatePct: number, years: number): GrowthYear[] {
  return yearPoints(years).map((year) => {
    const value = lumpSumFV(amount, annualRatePct, year);
    return { year, paidIn: amount, growth: value - amount, value };
  });
}
