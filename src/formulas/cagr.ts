// CAGR (compound annual growth rate): the steady yearly rate that turns a
// beginning value into an ending value over a number of years.
// Used by the CAGR Calculator and its figure script
// (tools/figures/cagr-calculator.mts).
//
//   CAGR = (end / start)^(1 / years) - 1
//
// Years may be fractional (2.5 years). A fall gives a negative CAGR.

export type CagrInput = { start: number; end: number; years: number };

/** Longest period the calculator accepts (keeps the yearly table short). */
export const MAX_YEARS = 100;

/** Reason the inputs cannot be used, or null. */
export function cagrProblem(i: CagrInput): string | null {
  if (!(i.start > 0)) return "Enter a beginning value above zero.";
  if (!(i.end > 0))
    return "Enter an ending value above zero. If everything was lost, the value fell by 100% and there is no yearly rate to work out.";
  if (!(i.years > 0)) return "Enter a number of years above zero.";
  if (i.years > MAX_YEARS) return `Enter a number of years up to ${MAX_YEARS}.`;
  return null;
}

/** CAGR as a fraction (0.1247 for 12.47% a year). */
export const cagrRate = (start: number, end: number, years: number) => Math.pow(end / start, 1 / years) - 1;

export function cagr(i: CagrInput) {
  const rate = cagrRate(i.start, i.end, i.years);
  return {
    /** Fraction per year. */
    rate,
    /** Total growth over the whole period as a fraction (0.8 for +80%). */
    totalGrowth: i.end / i.start - 1,
    /** End divided by start (1.8 for 1.8×). */
    multiple: i.end / i.start,
    gain: i.end - i.start,
  };
}

export type CagrRow = { year: number; value: number; change: number; totalGrowth: number };

/**
 * The value growing at the CAGR: one row per whole year, plus a final row at
 * the exact years when it has a fraction. The final row equals the end value.
 */
export function cagrSchedule(i: CagrInput): CagrRow[] {
  const rate = cagrRate(i.start, i.end, i.years);
  const points: number[] = [];
  for (let y = 1; y <= Math.floor(i.years); y++) points.push(y);
  if (i.years > Math.floor(i.years)) points.push(i.years);
  let prev = i.start;
  return points.map((year) => {
    const value = i.start * Math.pow(1 + rate, year);
    const row = { year, value, change: value - prev, totalGrowth: value / i.start - 1 };
    prev = value;
    return row;
  });
}

/** Simple average of yearly returns (fractions), for comparison with CAGR. */
export const averageReturn = (returns: number[]) => returns.reduce((a, r) => a + r, 0) / returns.length;

/** Value after applying each yearly return (fraction) in turn. */
export const applyReturns = (start: number, returns: number[]) => returns.reduce((v, r) => v * (1 + r), start);

/** CAGR needed to multiply a value by `multiple` in `years` (2 for doubling). */
export const rateForMultiple = (multiple: number, years: number) => Math.pow(multiple, 1 / years) - 1;
