// Stock average calculator: formula against hand-worked averages, share-link
// rows, and a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import StockAverageCalculator from "@/calculators/financial/stock-average-calculator";
import { averageAfter, decodePurchases, encodePurchases, stockAverage, stockAverageProblem } from "@/formulas/stock-average";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
afterEach(() => window.history.replaceState({}, "", "/"));

describe("stock average formula", () => {
  it("100 at 50 and 50 at 40: 7000 / 150", () => {
    const r = stockAverage({ purchases: [{ shares: 100, price: 50 }, { shares: 50, price: 40 }], currentPrice: 0 });
    close(r.totalShares, 150);
    close(r.totalCost, 7000);
    close(r.average, 140 / 3); // 46.666...
  });

  it("gain and loss at a current price", () => {
    const purchases = [{ shares: 100, price: 50 }, { shares: 50, price: 40 }];
    const up = stockAverage({ purchases, currentPrice: 48 });
    close(up.currentValue, 7200);
    close(up.gain, 200);
    close(up.gainPct, (200 / 7000) * 100);
    const down = stockAverage({ purchases, currentPrice: 45 });
    close(down.gain, -250);
    close(down.gainPct, -3.5714, 3);
  });

  it("fractional shares", () => {
    // 10.5 x 95 = 997.5, 12.25 x 82 = 1004.5, 4 x 101.5 = 406; 2408 / 26.75
    const r = stockAverage({ purchases: [{ shares: 10.5, price: 95 }, { shares: 12.25, price: 82 }, { shares: 4, price: 101.5 }], currentPrice: 0 });
    close(r.totalShares, 26.75);
    close(r.totalCost, 2408);
    close(r.average, 2408 / 26.75);
  });

  it("averaging down", () => {
    close(averageAfter(100, 50, 100, 30), 40);
    close(averageAfter(100, 50, 0, 30), 50);
    close(averageAfter(100, 50, 25, 40), 48); // (5000 + 1000) / 125
  });

  it("problems", () => {
    expect(stockAverageProblem({ purchases: [{ shares: 0, price: 50 }], currentPrice: 0 })).toMatch(/shares for purchase 1/);
    expect(stockAverageProblem({ purchases: [{ shares: 10, price: 50 }, { shares: 5, price: 0 }], currentPrice: 0 })).toMatch(/price per share for purchase 2/);
    expect(stockAverageProblem({ purchases: [{ shares: 10, price: 50 }], currentPrice: -1 })).toMatch(/negative/);
    expect(stockAverageProblem({ purchases: [{ shares: 10, price: 50 }], currentPrice: 0 })).toBeNull();
  });

  it("purchases survive a share link and bad ones are refused", () => {
    const rows = [
      { shares: "100", price: "50" },
      { shares: "12.25", price: "82.5" },
    ];
    expect(encodePurchases(rows)).toBe("100x50_12.25x82.5");
    expect(decodePurchases("100x50_12.25x82.5")).toEqual(rows);
    expect(decodePurchases("100")).toBeNull();
    expect(decodePurchases("100x50x3")).toBeNull();
    expect(decodePurchases("-1x50")).toBeNull();
    expect(decodePurchases("1x2;alert(1)")).toBeNull();
  });
});

describe("stock average component", () => {
  const mount = () => {
    const { container } = render(<StockAverageCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) => act(() => void fireEvent.change(q(s)!, { target: { value } }));
    const click = (s: string) => act(() => void fireEvent.click(q(s)!));
    return { q, text, set, click };
  };

  it("defaults: 100 at $50 and 50 at $40", () => {
    const d = mount();
    expect(d.text("#average")).toBe("$46.67");
    expect(d.text("#total-shares")).toBe("150");
    expect(d.text("#total-cost")).toBe("$7,000.00");
    expect(d.q("#gain")).toBeNull();
  });

  it("adding a purchase and a current price", () => {
    const d = mount();
    d.click("#add-purchase");
    d.set("#shares-2", "50");
    d.set("#price-2", "30");
    // 5000 + 2000 + 1500 = 8500 for 200 shares
    expect(d.text("#average")).toBe("$42.50");
    d.set("#current", "40");
    expect(d.text("#current-value")).toBe("$8,000.00");
    expect(d.text("#gain")).toBe("-$500.00 (-5.88%)");
  });

  it("a shared link fills the rows", () => {
    window.history.replaceState({}, "", "/financial/stock-average-calculator?buys=20x180_15x150_25x120&now=140");
    const d = mount();
    expect(d.text("#average")).toBe("$147.50");
    expect(d.text("#gain")).toBe("-$450.00 (-5.08%)");
  });

  it("an empty row shows a notice and dashes", () => {
    const d = mount();
    d.set("#shares-1", "");
    expect(d.text("#average")).toBe("-");
    expect(d.text("#problem")).toMatch(/purchase 2/);
  });
});
