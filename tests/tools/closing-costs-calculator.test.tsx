// Closing costs calculator: formula checked against hand-worked values, plus
// a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ClosingCostsCalculator from "@/calculators/financial/closing-costs-calculator";
import { closingCosts, closingProblem, dailyInterest, type ClosingInput } from "@/formulas/closing-costs";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: ClosingInput = {
  price: 400000,
  downPayment: 80000,
  rate: 6.5,
  originationPct: 1,
  appraisal: 600,
  titleInsurance: 1500,
  recording: 150,
  transferPct: 0,
  taxMode: "pct",
  taxValue: 1,
  taxMonths: 3,
  insuranceYearly: 1800,
  insuranceMonths: 12,
  interestDays: 15,
  other: 0,
};
const item = (r: ReturnType<typeof closingCosts>, key: string) => r.items.find((x) => x.key === key)!.amount;

afterEach(() => window.history.replaceState({}, "", "/"));

describe("closing costs formula", () => {
  it("default example by hand", () => {
    const r = closingCosts(base);
    expect(r.loan).toBe(320000);
    close(item(r, "lender"), 3200);
    close(item(r, "tax"), 1000); // 4,000 a year x 3/12
    close(item(r, "insurance"), 1800);
    // 320,000 x 0.065 = 20,800 a year; / 365 = 56.98630...; x 15 = 854.7945...
    close(r.dailyInterest, 20800 / 365);
    close(item(r, "interest"), 312000 / 365);
    const total = 3200 + 600 + 1500 + 150 + 1000 + 1800 + 312000 / 365;
    close(r.total, total);
    expect(r.total.toFixed(2)).toBe("9104.79");
    close(r.pctOfPrice, (total / 400000) * 100);
    close(r.cashToClose, 80000 + total);
  });

  it("transfer tax and property tax in dollars", () => {
    const r = closingCosts({ ...base, transferPct: 1, taxMode: "usd", taxValue: 3600, taxMonths: 2 });
    close(item(r, "transfer"), 4000);
    close(item(r, "tax"), 600);
    expect(r.yearlyTax).toBe(3600);
  });

  it("zero rate means no prepaid interest; daily interest helper", () => {
    expect(item(closingCosts({ ...base, rate: 0 }), "interest")).toBe(0);
    close(dailyInterest(365000, 10), 100);
  });

  it("problems", () => {
    expect(closingProblem(base)).toBeNull();
    expect(closingProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(closingProblem({ ...base, downPayment: 500000 })).toMatch(/more than/);
    expect(closingProblem({ ...base, rate: 31 })).toMatch(/rate/);
    expect(closingProblem({ ...base, interestDays: 40 })).toMatch(/days/);
    expect(closingProblem({ ...base, appraisal: -1 })).toMatch(/zero or more/);
  });
});

describe("closing costs calculator component", () => {
  function mount() {
    const { container } = render(<ClosingCostsCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $400,000 home, $80,000 down, 6.5%", () => {
    const d = mount();
    expect(d.text("#total-costs")).toBe("$9,104.79");
    expect(d.text("#pct-of-price")).toBe("2.28%");
    expect(d.text("#cash-to-close")).toBe("$89,104.79");
    expect(d.text("#loan-amount")).toBe("$320,000");
    expect(d.text("#cost-table")).toContain("$854.79");
  });

  it("a link with a transfer tax", () => {
    window.history.replaceState({}, "", "/financial/closing-costs-calculator?transfer=1");
    const d = mount();
    // 9,104.79 + 1% of 400,000
    expect(d.text("#total-costs")).toBe("$13,104.79");
  });

  it("a down payment above the price shows a notice and dashes", () => {
    const d = mount();
    d.set("#down", "500000");
    expect(d.text("#total-costs")).toBe("-");
    expect(d.text("#problem")).toMatch(/down payment/);
  });
});
