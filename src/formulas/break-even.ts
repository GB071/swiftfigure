// Break-even point: how many units a business must sell in a month for sales
// to cover its fixed and variable costs. Used by the Break-Even Calculator
// and its figure script (tools/figures/break-even-calculator.mts).
//
//   contribution margin per unit = price - variable cost per unit
//   contribution margin ratio    = contribution margin / price
//   break-even units             = fixed costs / contribution margin
//   break-even sales (revenue)   = fixed costs / contribution margin ratio
//   units for a target profit    = (fixed costs + target profit) / contribution margin
//   profit at N units            = N × contribution margin - fixed costs
//   margin of safety             = expected units - break-even units
//
// You cannot sell part of a unit, so unit counts are rounded up to the next
// whole unit; the exact figure is kept for the revenue and margin of safety.

export type BreakEvenInput = {
  /** Fixed costs per month (rent, wages, insurance, software). */
  fixedCosts: number;
  /** Selling price per unit. */
  price: number;
  /** Variable cost per unit (materials, packaging, fees). */
  variableCost: number;
  /** Profit wanted per month; 0 = not used. */
  targetProfit: number;
  /** Units you expect to sell per month; 0 = not used. */
  expectedUnits: number;
};

/**
 * Round a unit count up to a whole unit, ignoring floating-point noise
 * (300 / (3 - 2.7) is 1000.0000000000002, which is 1,000 units, not 1,001).
 */
export function wholeUnits(exact: number): number {
  const r = Math.round(exact);
  if (Math.abs(exact - r) < 1e-9 * Math.max(1, Math.abs(exact))) return r;
  return Math.ceil(exact);
}

export const contributionMargin = (i: Pick<BreakEvenInput, "price" | "variableCost">) => i.price - i.variableCost;

/** Profit (negative = loss) per month at a number of units sold. */
export const profitAt = (i: Pick<BreakEvenInput, "fixedCosts" | "price" | "variableCost">, units: number) =>
  units * contributionMargin(i) - i.fixedCosts;

export function breakEven(i: BreakEvenInput) {
  const margin = contributionMargin(i);
  const marginRatio = i.price > 0 ? (margin / i.price) * 100 : 0;
  const exactUnits = margin > 0 ? i.fixedCosts / margin : Infinity;
  const units = wholeUnits(exactUnits);
  const revenue = exactUnits * i.price;

  const target =
    i.targetProfit > 0 && margin > 0
      ? (() => {
          const exact = (i.fixedCosts + i.targetProfit) / margin;
          const whole = wholeUnits(exact);
          return { exactUnits: exact, units: whole, revenue: exact * i.price };
        })()
      : null;

  const expected =
    i.expectedUnits > 0
      ? {
          units: i.expectedUnits,
          revenue: i.expectedUnits * i.price,
          profit: profitAt(i, i.expectedUnits),
          /** Units above break-even (negative = short of it). */
          safetyUnits: i.expectedUnits - exactUnits,
          /** Share of expected sales that could be lost before a loss, %. */
          safetyPercent: ((i.expectedUnits - exactUnits) / i.expectedUnits) * 100,
        }
      : null;

  return { margin, marginRatio, exactUnits, units, revenue, target, expected };
}

/**
 * Unit counts for the chart and table: 0 then round steps (1, 2 or 5 × 10^k)
 * up to about twice break-even, or past the expected or target units if
 * those are higher. Always 11 points (0 plus 10 steps).
 */
export function salesSteps(breakEvenUnits: number, extraUnits = 0, points = 10): number[] {
  const top = Math.max(breakEvenUnits * 2, extraUnits * 1.1, 1);
  const raw = top / points;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= raw - 1e-9) ?? 10 * pow;
  const s = Math.max(1, step);
  return Array.from({ length: points + 1 }, (_, k) => k * s);
}

/** Reason the inputs cannot be used, or null. */
export function breakEvenProblem(i: BreakEvenInput): string | null {
  if (!(i.fixedCosts >= 0)) return "Enter fixed costs of zero or more.";
  if (!(i.price > 0)) return "Enter a selling price above zero.";
  if (!(i.variableCost >= 0)) return "Enter a variable cost per unit of zero or more.";
  if (i.price <= i.variableCost)
    return "The price does not cover the variable cost of each unit, so every sale loses money and you never break even. Raise the price or cut the cost per unit.";
  if (!(i.targetProfit >= 0)) return "Enter a target profit of zero or more.";
  if (!(i.expectedUnits >= 0)) return "Enter expected sales of zero or more.";
  return null;
}
