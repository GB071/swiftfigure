// Stock average: the average price paid per share across several purchases
// of the same stock or fund, and the gain or loss at a current price.
// Used by the Stock Average Calculator and its figure script
// (tools/figures/stock-average-calculator.mts).
//
// Average price = total cost / total shares, where total cost is the sum of
// shares × price for every purchase. It is a weighted average: a purchase of
// more shares counts for more. Fees are not included.

export type Purchase = { shares: number; price: number };

export type StockAverageInput = {
  purchases: Purchase[];
  /** Price per share today; 0 for none. */
  currentPrice: number;
};

export function stockAverage(i: StockAverageInput) {
  const totalShares = i.purchases.reduce((s, p) => s + p.shares, 0);
  const totalCost = i.purchases.reduce((s, p) => s + p.shares * p.price, 0);
  const average = totalShares > 0 ? totalCost / totalShares : 0;
  const currentValue = totalShares * i.currentPrice;
  const gain = currentValue - totalCost;
  return {
    totalShares,
    totalCost,
    /** Average price per share; also the break-even price. */
    average,
    currentValue,
    gain,
    gainPct: totalCost > 0 ? (gain / totalCost) * 100 : 0,
  };
}

/**
 * Average price after buying `more` shares at `price`, on top of a holding of
 * `shares` bought at an average of `average`.
 */
export const averageAfter = (shares: number, average: number, more: number, price: number) =>
  shares + more > 0 ? (shares * average + more * price) / (shares + more) : 0;

/** Reason the inputs cannot be used, or null. */
export function stockAverageProblem(i: StockAverageInput): string | null {
  for (const [n, p] of i.purchases.entries()) {
    if (!(p.shares > 0)) return `Enter the number of shares for purchase ${n + 1} above zero.`;
    if (!(p.price > 0)) return `Enter the price per share for purchase ${n + 1} above zero.`;
  }
  if (i.currentPrice < 0) return "The current price cannot be negative.";
  return null;
}

// Purchases in a shared link: "100x50_50x40" (shares x price, up to 20).
const NUM = "\\d{1,9}(?:\\.\\d{1,6})?";
export const PURCHASES_PATTERN = new RegExp(`^${NUM}x${NUM}(?:_${NUM}x${NUM}){0,19}$`);

export const encodePurchases = (rows: { shares: string; price: string }[]) =>
  rows.map((r) => `${r.shares || "0"}x${r.price || "0"}`).join("_");

/** Purchases from a shared link, or null if the text does not fit. */
export function decodePurchases(s: string): { shares: string; price: string }[] | null {
  if (!PURCHASES_PATTERN.test(s)) return null;
  return s.split("_").map((part) => {
    const [shares, price] = part.split("x");
    return { shares, price };
  });
}
