// CAGR calculator: formula checked against hand-worked values (logarithms:
// 1.8^(1/5) = e^(ln 1.8 / 5) = e^0.1175573 = 1.1247461), plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import CagrCalculator from "@/calculators/financial/cagr-calculator";
import { applyReturns, averageReturn, cagr, cagrProblem, cagrSchedule, rateForMultiple } from "@/formulas/cagr";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { start: 10000, end: 18000, years: 5 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("cagr formula", () => {
  it("$10,000 to $18,000 in 5 years", () => {
    const r = cagr(base);
    close(r.rate, 0.1247461, 6);
    close(r.totalGrowth, 0.8);
    close(r.multiple, 1.8);
    close(r.gain, 8000);
  });

  it("a fall is negative: 20,000 to 15,000 in 3 years", () => {
    // 0.75^(1/3) = 0.9085603
    const r = cagr({ start: 20000, end: 15000, years: 3 });
    close(r.rate, -0.0914397, 6);
    close(r.gain, -5000);
    close(r.totalGrowth, -0.25);
  });

  it("one year equals simple growth; fractional years", () => {
    close(cagr({ start: 100, end: 110, years: 1 }).rate, 0.1);
    // 1.21 over 2 years is exactly 10%
    close(cagr({ start: 100, end: 121, years: 2 }).rate, 0.1);
    // 1.2^(1/2.5) = 1.2^0.4 = 1.0756538
    close(cagr({ start: 5000, end: 6000, years: 2.5 }).rate, 0.0756538, 6);
  });

  it("schedule: whole years, a final row at the exact years, ending at the end value", () => {
    const s = cagrSchedule(base);
    expect(s.map((r) => r.year)).toEqual([1, 2, 3, 4, 5]);
    close(s[0].value, 11247.461, 2);
    close(s[4].value, 18000, 6);
    const f = cagrSchedule({ start: 5000, end: 6000, years: 2.5 });
    expect(f.map((r) => r.year)).toEqual([1, 2, 2.5]);
    close(f[2].value, 6000, 6);
    close(f[0].change + f[1].change + f[2].change, 1000, 6);
    expect(cagrSchedule({ start: 100, end: 110, years: 0.5 }).map((r) => r.year)).toEqual([0.5]);
  });

  it("average return vs CAGR, and doubling rate", () => {
    const rets = [0.6, -0.3, 0.2];
    close(applyReturns(10000, rets), 13440); // 1.6 x 0.7 x 1.2 = 1.344
    close(averageReturn(rets), 0.5 / 3);
    close(rateForMultiple(2, 10), 0.0717735, 6); // 2^0.1 = 1.0717735
  });

  it("problems", () => {
    expect(cagrProblem(base)).toBeNull();
    expect(cagrProblem({ ...base, start: 0 })).toMatch(/beginning/);
    expect(cagrProblem({ ...base, end: 0 })).toMatch(/ending/);
    expect(cagrProblem({ ...base, end: -5 })).toMatch(/ending/);
    expect(cagrProblem({ ...base, years: 0 })).toMatch(/years/);
    expect(cagrProblem({ ...base, years: 101 })).toMatch(/years/);
  });
});

describe("cagr calculator component", () => {
  function mount() {
    const { container } = render(<CagrCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set, container };
  }

  it("defaults: $10,000 to $18,000 in 5 years", () => {
    const d = mount();
    expect(d.text("#cagr-value")).toBe("12.47% a year");
    expect(d.text("#total-value")).toBe("80.00%");
    expect(d.text("#multiple-value")).toBe("1.80×");
    expect(d.text("#gain-value")).toBe("$8,000.00");
    expect(d.container.querySelectorAll("#year-table tbody tr").length).toBe(5);
    expect(d.text("#year-table")).toContain("$11,247.46");
    expect(d.text("#year-table")).toContain("$18,000.00");
  });

  it("a link with a fall and fractional years", () => {
    window.history.replaceState({}, "", "/financial/cagr-calculator?start=20000&end=15000&years=2.5");
    const d = mount();
    // 0.75^(1/2.5) = 0.75^0.4 = 0.8913012 -> -10.87%
    expect(d.text("#cagr-value")).toBe("-10.87% a year");
    expect(d.text("#gain-value")).toBe("-$5,000.00");
    expect(d.container.querySelectorAll("#year-table tbody tr").length).toBe(3);
  });

  it("zero ending value shows a notice and dashes", () => {
    const d = mount();
    d.set("#end", "0");
    expect(d.text("#cagr-value")).toBe("-");
    expect(d.text("#problem")).toMatch(/ending value/);
    expect(d.q("#year-table")).toBeNull();
  });
});
