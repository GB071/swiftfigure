// Discount maths: one or two stacked percentage discounts, then optional sales
// tax or VAT. Shared by the discount calculator and its article-figure script.

export type DiscountResult = {
  /** Price after the first discount only. */
  afterFirst: number;
  /** Price after all discounts, before tax. */
  beforeTax: number;
  /** Tax added on the discounted price. */
  tax: number;
  /** What you pay: discounted price plus tax. */
  finalPrice: number;
  /** Original price minus the discounted price (pre-tax). */
  saved: number;
  /** Saved as a percentage of the original price; 0 when the price is 0. */
  effectivePct: number;
};

/**
 * Why these inputs cannot be used, or null when they can. Discounts must be
 * 0-100%; tax must be 0-100%; the price must be zero or more.
 */
export function discountProblem(price: number, pct1: number, pct2 = 0, taxPct = 0): string | null {
  if (!Number.isFinite(price) || price < 0) return "Enter an original price of zero or more.";
  if (!Number.isFinite(pct1) || pct1 < 0 || pct1 > 100) return "The discount must be between 0% and 100%.";
  if (!Number.isFinite(pct2) || pct2 < 0 || pct2 > 100) return "The extra discount must be between 0% and 100%.";
  if (!Number.isFinite(taxPct) || taxPct < 0 || taxPct > 100) return "Sales tax or VAT must be between 0% and 100%.";
  return null;
}

/**
 * Apply `pct1`, then `pct2` to what is left, then add `taxPct` on the
 * discounted price. Stacked discounts multiply: 20% then 10% is 28% off, not 30%.
 */
export function applyDiscounts(price: number, pct1: number, pct2 = 0, taxPct = 0): DiscountResult {
  const afterFirst = price * (1 - pct1 / 100);
  const beforeTax = afterFirst * (1 - pct2 / 100);
  const tax = beforeTax * (taxPct / 100);
  const finalPrice = beforeTax + tax;
  const saved = price - beforeTax;
  const effectivePct = price ? (saved / price) * 100 : 0;
  return { afterFirst, beforeTax, tax, finalPrice, saved, effectivePct };
}

/** Single discount equal to two stacked ones, in percent. */
export function combinedDiscountPct(pct1: number, pct2: number): number {
  return (1 - (1 - pct1 / 100) * (1 - pct2 / 100)) * 100;
}
