// Gold value calculator: formula checked against hand-worked values, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import GoldCalculator from "@/calculators/financial/gold-value-calculator";
import { goldProblem, goldValue, offerPercent, PENNYWEIGHT_G, pricePerGram, toGrams, TROY_OUNCE_G } from "@/formulas/gold";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { weight: 10, weightUnit: "g" as const, fineness: 585, price: 3800, priceUnit: "ozt" as const };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("gold formula", () => {
  it("exact unit definitions", () => {
    expect(TROY_OUNCE_G).toBe(31.1034768);
    close(PENNYWEIGHT_G, 1.55517384, 10);
    close(toGrams(1, "oz"), 28.349523125, 10);
    close(toGrams(2, "kg"), 2000);
    close(toGrams(20, "dwt"), TROY_OUNCE_G, 10);
  });

  it("10 g of 14k (585) at 3,800 per troy ounce", () => {
    const r = goldValue(base);
    close(r.pureGrams, 5.85);
    close(r.perGramPure, 3800 / 31.1034768);
    close(r.value, (5.85 * 3800) / 31.1034768); // 714.7108...
    expect(r.value.toFixed(2)).toBe("714.71");
    close(r.perGramItem, (0.585 * 3800) / 31.1034768);
    close(r.pureTroyOunces, 5.85 / 31.1034768);
  });

  it("price per gram gives the same answer as the per-ounce price", () => {
    const perGram = pricePerGram(3800, "ozt");
    close(goldValue({ ...base, price: perGram, priceUnit: "g" }).value, goldValue(base).value);
  });

  it("a troy ounce of 999 is worth 99.9% of the ounce price", () => {
    close(goldValue({ ...base, weight: 1, weightUnit: "ozt", fineness: 999 }).value, 3796.2);
  });

  it("offer percentage and problems", () => {
    close(offerPercent(500, 714.71)!, 69.9584, 3);
    expect(offerPercent(500, 0)).toBeNull();
    expect(goldProblem({ ...base, weight: 0 })).toMatch(/weight/);
    expect(goldProblem({ ...base, fineness: 1001 })).toMatch(/purity/);
    expect(goldProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(goldProblem(base)).toBeNull();
  });
});

describe("gold calculator component", () => {
  function mount() {
    const { container } = render(<GoldCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: 10 g of 14k at $3,800/oz t", () => {
    const d = mount();
    expect(d.text("#melt-value")).toBe("$714.71");
    expect(d.text("#pure-value")).toBe("5.85 g");
    expect(d.text("#pure-gram-value")).toBe("$122.17");
    expect(d.text("#item-gram-value")).toBe("$71.47");
    // Purity table: 9k row matches the figure script ($458.15).
    expect(d.text("#purity-table")).toContain("$458.15");
  });

  it("a link with pennyweights and 18k", () => {
    window.history.replaceState({}, "", "/financial/gold-value-calculator?weight=15&unit=dwt&purity=750");
    const d = mount();
    // 15 dwt = 23.3276076 g; x 0.75 x 3800 / 31.1034768 = 2137.5
    expect(d.text("#melt-value")).toBe("$2,137.50");
  });

  it("zero weight shows a notice and dashes", () => {
    const d = mount();
    d.set("#weight", "0");
    expect(d.text("#melt-value")).toBe("-");
    expect(d.text("#problem")).toMatch(/weight/);
  });
});
