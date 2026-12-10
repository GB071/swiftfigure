// Break-even calculator: formula checked against hand-worked values, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import BreakEvenCalculator from "@/calculators/business/break-even-calculator";
import { breakEven, breakEvenProblem, profitAt, salesSteps, wholeUnits } from "@/formulas/break-even";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { fixedCosts: 3000, price: 25, variableCost: 11, targetProfit: 0, expectedUnits: 0 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("break-even formula", () => {
  it("default: 3,000 fixed, 25 price, 11 cost", () => {
    const r = breakEven(base);
    expect(r.margin).toBe(14);
    close(r.marginRatio, 56);
    close(r.exactUnits, 3000 / 14); // 214.2857...
    expect(r.units).toBe(215);
    close(r.revenue, 3000 / 0.56); // 5357.142857...
    expect(r.target).toBeNull();
    expect(r.expected).toBeNull();
  });

  it("whole units ignore floating-point noise", () => {
    expect(wholeUnits(300 / (3 - 2.7))).toBe(1000);
    expect(wholeUnits(750)).toBe(750);
    expect(wholeUnits(85.0001)).toBe(86);
  });

  it("target profit: (2,400 + 3,000) / 3.20 = 1,687.5, so 1,688 cups", () => {
    const r = breakEven({ fixedCosts: 2400, price: 4.5, variableCost: 1.3, targetProfit: 3000, expectedUnits: 0 });
    expect(r.units).toBe(750);
    close(r.target!.exactUnits, 1687.5);
    expect(r.target!.units).toBe(1688);
    close(r.target!.revenue, 1687.5 * 4.5);
  });

  it("expected sales: profit and margin of safety", () => {
    const r = breakEven({ fixedCosts: 1800, price: 35, variableCost: 14, targetProfit: 0, expectedUnits: 120 });
    close(r.expected!.profit, 120 * 21 - 1800); // 720
    close(r.expected!.safetyUnits, 120 - 1800 / 21);
    close(r.expected!.safetyPercent, ((120 - 1800 / 21) / 120) * 100); // 28.57%
    const short = breakEven({ fixedCosts: 1800, price: 35, variableCost: 14, targetProfit: 0, expectedUnits: 70 });
    close(short.expected!.profit, -330);
    expect(short.expected!.safetyUnits).toBeLessThan(0);
  });

  it("profit at a volume and chart steps", () => {
    expect(profitAt(base, 0)).toBe(-3000);
    expect(profitAt(base, 250)).toBe(500);
    expect(salesSteps(3000 / 14)).toEqual([0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500]);
    expect(salesSteps(750)).toEqual([0, 200, 400, 600, 800, 1000, 1200, 1400, 1600, 1800, 2000]);
    expect(salesSteps(0.5)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("problems, including a price at or below the cost per unit", () => {
    expect(breakEvenProblem(base)).toBeNull();
    expect(breakEvenProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(breakEvenProblem({ ...base, fixedCosts: -1 })).toMatch(/fixed/);
    expect(breakEvenProblem({ ...base, price: 11 })).toMatch(/never break even/);
    expect(breakEvenProblem({ ...base, price: 10 })).toMatch(/never break even/);
    expect(breakEvenProblem({ ...base, fixedCosts: 0 })).toBeNull();
    expect(breakEven({ ...base, fixedCosts: 0 }).units).toBe(0);
  });
});

describe("break-even calculator component", () => {
  function mount() {
    const { container } = render(<BreakEvenCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: 215 units, $5,357.14", () => {
    const d = mount();
    expect(d.text("#break-even-units")).toBe("215 units");
    expect(d.text("#exact-units")).toBe("214.29 units");
    expect(d.text("#break-even-revenue")).toBe("$5,357.14");
    expect(d.text("#margin")).toBe("$14.00");
    expect(d.text("#margin-ratio")).toBe("56.00%");
    expect(d.q("#target-units")).toBeNull();
    // 200 units: 5,000 sales - 5,200 costs = -200; 215 units: 5,375 - 5,365 = 10.
    const table = d.text("#profit-table");
    expect(table).toContain("215 (break-even)");
    expect(table).toContain("$10.00");
    expect(table).toContain("-$200.00");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link with target profit and expected sales", () => {
    window.history.replaceState({}, "", "/business/break-even-calculator?fixed=1800&price=35&variable=14&target=1000&expected=120");
    const d = mount();
    expect(d.text("#break-even-units")).toBe("86 units");
    // (1,800 + 1,000) / 21 = 133.33, so 134 units; sales 133.33 x 35 = 4,666.67
    expect(d.text("#target-units")).toBe("134 units");
    expect(d.text("#target-revenue")).toBe("$4,666.67");
    expect(d.text("#expected-profit")).toBe("$720.00");
    expect(d.text("#safety")).toBe("34.29 units (28.6%)");
  });

  it("price at or below cost shows the notice and dashes", () => {
    const d = mount();
    d.set("#price", "10");
    expect(d.text("#break-even-units")).toBe("-");
    expect(d.text("#problem")).toMatch(/never break even/);
    expect(d.q("#profit-table")).toBeNull();
  });
});
