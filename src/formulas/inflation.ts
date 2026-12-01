// Forward-looking inflation maths at a constant annual rate (no historical
// price index data). Shared by the inflation calculator and its article-figure
// script (tools/figures/inflation-calculator.mts).

/** Why these inputs cannot be used, or null when they can. */
export function inflationProblem(amount: number, ratePct: number, years: number): string | null {
  if (!Number.isFinite(amount) || amount < 0) return "Enter an amount of zero or more.";
  if (!Number.isFinite(ratePct) || ratePct <= -100 || ratePct > 100)
    return "The inflation rate must be above -100% and no more than 100%.";
  if (!Number.isFinite(years) || years < 0 || years > 100 || !Number.isInteger(years))
    return "Enter a whole number of years from 0 to 100.";
  return null;
}

/** What something costing `amount` today costs after `years`: A x (1 + r)^n. */
export function futureCost(amount: number, ratePct: number, years: number): number {
  return amount * Math.pow(1 + ratePct / 100, years);
}

/** What `amount` will buy after `years`, in today's money: A / (1 + r)^n. */
export function purchasingPower(amount: number, ratePct: number, years: number): number {
  return amount / Math.pow(1 + ratePct / 100, years);
}

/** Total price rise over the period, in percent: ((1 + r)^n - 1) x 100. */
export function cumulativeInflationPct(ratePct: number, years: number): number {
  return (Math.pow(1 + ratePct / 100, years) - 1) * 100;
}

/** Share of purchasing power lost, in percent: (1 - 1 / (1 + r)^n) x 100. */
export function purchasingPowerLostPct(ratePct: number, years: number): number {
  return (1 - 1 / Math.pow(1 + ratePct / 100, years)) * 100;
}

/** Years for prices to double (and money to lose half its value): ln 2 / ln(1 + r). */
export function yearsToDouble(ratePct: number): number {
  return ratePct > 0 ? Math.log(2) / Math.log(1 + ratePct / 100) : Infinity;
}

export type InflationRow = { year: number; futureCost: number; purchasingPower: number; cumulativePct: number };

/** One row per whole year from 1 to `years`. */
export function inflationSchedule(amount: number, ratePct: number, years: number): InflationRow[] {
  const rows: InflationRow[] = [];
  for (let y = 1; y <= years; y++) {
    rows.push({
      year: y,
      futureCost: futureCost(amount, ratePct, y),
      purchasingPower: purchasingPower(amount, ratePct, y),
      cumulativePct: cumulativeInflationPct(ratePct, y),
    });
  }
  return rows;
}
