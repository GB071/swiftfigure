// Investment growth maths, shared by the investment calculator and any script
// that generates article figures.

/**
 * Future value of a monthly contribution paid at the start of each month,
 * compounded monthly, with an optional yearly percentage increase to the
 * contribution ("step-up").
 */
export function monthlyContributionFV(monthly: number, annualRatePct: number, years: number, stepUpPct = 0): number {
  const r = annualRatePct / 12 / 100;
  const step = 1 + stepUpPct / 100;
  let fv = 0;
  let inst = monthly;
  for (let yr = 0; yr < years; yr++) {
    for (let m = 0; m < 12; m++) {
      const monthsLeft = (years - yr) * 12 - m;
      fv += inst * (r === 0 ? 1 : Math.pow(1 + r, monthsLeft));
    }
    inst *= step;
  }
  return fv;
}

/** Total paid in by the contributions above. */
export function totalContributed(monthly: number, years: number, stepUpPct = 0): number {
  const step = 1 + stepUpPct / 100;
  let total = 0;
  let inst = monthly;
  for (let yr = 0; yr < years; yr++) {
    total += inst * 12;
    inst *= step;
  }
  return total;
}

/** A single sum compounded once a year. */
export function lumpSumFV(amount: number, annualRatePct: number, years: number): number {
  return amount * Math.pow(1 + annualRatePct / 100, years);
}
