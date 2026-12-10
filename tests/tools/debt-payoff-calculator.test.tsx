// Debt payoff calculator: snowball and avalanche checked against hand-worked
// schedules, plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import DebtCalculator from "@/calculators/financial/debt-payoff-calculator";
import {
  DEBTS_PATTERN,
  compareStrategies,
  debtProblem,
  decodeDebts,
  encodeDebts,
  payoffDuration,
  simulate,
  targetOrder,
  yearlySummary,
  type Debt,
} from "@/formulas/debt-payoff";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

afterEach(() => {
  window.history.replaceState({}, "", "/");
  vi.useRealTimers();
});

// A: 1,000 at 24% (2% a month), B: 500 at 12% (1% a month), no minimums, 1,000 a month.
const AB: Debt[] = [
  { name: "A", balance: 1000, ratePct: 24, minimum: 0 },
  { name: "B", balance: 500, ratePct: 12, minimum: 0 },
];

describe("debt payoff formula", () => {
  it("orders: snowball by balance, avalanche by rate", () => {
    expect(targetOrder(AB, "snowball")).toEqual([1, 0]);
    expect(targetOrder(AB, "avalanche")).toEqual([0, 1]);
    // Blank rows (zero balance) are skipped.
    expect(targetOrder([...AB, { name: "", balance: 0, ratePct: 0, minimum: 0 }], "snowball")).toEqual([1, 0]);
  });

  it("avalanche by hand", () => {
    // m1: A 1020, B 505; 1000 to A -> A 20. m2: A 20.40, B 510.05; both cleared.
    const r = simulate(AB, 1000, "avalanche");
    expect(r.months).toBe(2);
    close(r.totalInterest, 20 + 5 + 0.4 + 5.05);
    expect(r.order.map((e) => [e.name, e.month])).toEqual([["A", 2], ["B", 2]]);
  });

  it("snowball by hand", () => {
    // m1: A 1020, B 505; 505 to B, 495 to A -> A 525. m2: A 535.50, cleared.
    const r = simulate(AB, 1000, "snowball");
    expect(r.months).toBe(2);
    close(r.totalInterest, 20 + 5 + 10.5);
    expect(r.order.map((e) => [e.name, e.month])).toEqual([["B", 1], ["A", 2]]);
    const c = compareStrategies(AB, 1000);
    close(c.interestSaved, 5.05);
    expect(c.tie).toBe(false);
  });

  it("freed minimums roll into the next debt (0% rates)", () => {
    // Budget 200. m1: A 300-50-100 = 150, B 950. m2: A cleared, B 900.
    // Then 200 a month on B: 700, 500, 300, 100, 0 -> month 7.
    const debts: Debt[] = [
      { name: "A", balance: 300, ratePct: 0, minimum: 50 },
      { name: "B", balance: 1000, ratePct: 0, minimum: 50 },
    ];
    const r = simulate(debts, 100, "snowball");
    expect(r.months).toBe(7);
    expect(r.order.map((e) => e.month)).toEqual([2, 7]);
    close(r.totalPaid, 1300);
    close(r.totalInterest, 0);
    const years = yearlySummary(r.rows);
    expect(years).toHaveLength(1);
    close(years[0].paid, 1300);
  });

  it("never paid off when payments do not beat the interest", () => {
    // 10,000 at 24% is 200 interest a month; 150 + 40 = 190.
    const r = simulate([{ name: "Card", balance: 10000, ratePct: 24, minimum: 150 }], 40, "avalanche");
    expect(r.paysOff).toBe(false);
  });

  it("durations and problems", () => {
    expect(payoffDuration(34)).toBe("2 years 10 months");
    expect(payoffDuration(12)).toBe("1 year");
    expect(payoffDuration(1)).toBe("1 month");
    expect(debtProblem([{ name: "", balance: 0, ratePct: 0, minimum: 0 }], 100)).toMatch(/at least one debt/);
    expect(debtProblem([{ name: "Card", balance: 100, ratePct: 120, minimum: 10 }], 0)).toMatch(/Card: the interest rate/);
    expect(debtProblem([{ name: "", balance: 100, ratePct: 10, minimum: -1 }], 0)).toMatch(/Debt 1: enter a minimum/);
    expect(debtProblem(AB, -5)).toMatch(/extra payment/);
    expect(debtProblem([{ name: "", balance: 100, ratePct: 10, minimum: 0 }], 0)).toMatch(/minimum payments or an extra/);
    expect(debtProblem(AB, 1000)).toBeNull();
  });

  it("share encoding round trip", () => {
    const rows = [
      { name: "Credit card", balance: "7500", rate: "22.9", minimum: "225" },
      { name: "Car_loan~x", balance: "", rate: "7.5", minimum: "320" },
    ];
    const s = encodeDebts(rows);
    expect(s).toBe("7500~22.9~225~Credit card_0~7.5~320~Car loan x");
    expect(DEBTS_PATTERN.test(s)).toBe(true);
    expect(decodeDebts(s)).toEqual([
      { name: "Credit card", balance: "7500", rate: "22.9", minimum: "225" },
      { name: "Car loan x", balance: "0", rate: "7.5", minimum: "320" },
    ]);
    expect(decodeDebts("abc")).toBeNull();
    expect(decodeDebts("1~2~3")).toBeNull();
  });
});

describe("debt payoff calculator component", () => {
  function mount() {
    const { container } = render(<DebtCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { container, q, text, set };
  }

  it("opens with three example debts and $200 extra", () => {
    const d = mount();
    expect(d.container.querySelectorAll("fieldset.sqft-row")).toHaveLength(3);
    // 225 + 320 + 110 + 200
    expect(d.text("#budget-value")).toBe("$855.00");
    expect(d.text("#saved-value")).toMatch(/^\$\d/);
    expect(d.q("#year-table")).not.toBeNull();
    expect(d.q("#order-table")).not.toBeNull();
  });

  it("a shared link with the hand-worked debts, and the debt-free date", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 15));
    window.history.replaceState({}, "", "/financial/debt-payoff-calculator?debts=1000~24~0~A_500~12~0~B&extra=1000");
    const d = mount();
    expect(d.text("#saved-value")).toBe("$5.05");
    expect(d.text("#avalanche-interest")).toBe("$30.45");
    expect(d.text("#snowball-interest")).toBe("$35.50");
    expect(d.text("#avalanche-time")).toBe("2 months (February 2027)");
    expect(d.text("#order-table")).toContain("B, paid off in month 1");
  });

  it("add and remove debts", () => {
    const d = mount();
    act(() => {
      fireEvent.click(d.q("#add-debt")!);
    });
    expect(d.container.querySelectorAll("fieldset.sqft-row")).toHaveLength(4);
    // The new blank row is ignored, so results still show.
    expect(d.text("#budget-value")).toBe("$855.00");
    act(() => {
      fireEvent.click(d.q('[aria-label="Remove debt 1"]')!);
    });
    expect(d.container.querySelectorAll("fieldset.sqft-row")).toHaveLength(3);
    expect(d.text("#budget-value")).toBe("$630.00");
  });

  it("payments below the interest show a notice and dashes", () => {
    window.history.replaceState({}, "", "/financial/debt-payoff-calculator?debts=10000~24~150~Card&extra=40");
    const d = mount();
    expect(d.text("#problem")).toMatch(/never be paid off/);
    expect(d.text("#avalanche-time")).toBe("-");
    expect(d.text("#saved-value")).toBe("-");
  });
});
