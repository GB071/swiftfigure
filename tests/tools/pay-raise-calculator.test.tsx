// Pay raise calculator: formula checked against hand-worked values, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import PayRaiseCalculator from "@/calculators/financial/pay-raise-calculator";
import { applyRaise, payRaise, raisePercent, raiseProblem, toYearly } from "@/formulas/pay-raise";
import content from "@/content/financial/pay-raise-calculator";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { pay: 60000, period: "year" as const, mode: "percent" as const, raise: 4, hoursPerWeek: 40 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("pay raise formula", () => {
  it("4% on 60,000 a year", () => {
    const r = payRaise(base);
    close(r.newPay, 62400);
    close(r.perYear, 2400);
    close(r.perMonth, 200);
    close(r.perWeek, 2400 / 52); // 46.1538...
    close(r.perHour, 2400 / 2080); // 1.1538...
    close(r.newHourly, 30);
    close(r.percent, 4);
  });

  it("a fixed amount gives its percentage", () => {
    const r = payRaise({ ...base, pay: 35000, mode: "amount", raise: 1500 });
    close(r.newPay, 36500);
    close(r.percent, (1500 / 35000) * 100); // 4.2857...
    close(r.perMonth, 125);
  });

  it("hourly pay and hourly raise", () => {
    const r = payRaise({ pay: 20, period: "hour", mode: "amount", raise: 1.5, hoursPerWeek: 40 });
    close(r.newPay, 21.5);
    close(r.perYear, 1.5 * 40 * 52); // 3120
    close(r.newYearly, 21.5 * 2080); // 44720
    close(r.percent, 7.5);
    close(toYearly(20, "hour", 37.5), 20 * 37.5 * 52);
  });

  it("percentage from old and new pay, and compounding", () => {
    close(raisePercent(52000, 55000)!, 5.769230769, 6);
    expect(raisePercent(0, 10)).toBeNull();
    close(applyRaise(applyRaise(60000, 5), 5), 66150);
  });

  it("problems", () => {
    expect(raiseProblem(base)).toBeNull();
    expect(raiseProblem({ ...base, pay: 0 })).toMatch(/current pay/);
    expect(raiseProblem({ ...base, raise: -1 })).toMatch(/raise/);
    expect(raiseProblem({ ...base, hoursPerWeek: 0 })).toMatch(/hours/);
    expect(raiseProblem({ ...base, hoursPerWeek: 169 })).toMatch(/hours/);
  });

  it("article title and description lengths", () => {
    expect(content.title.length).toBeLessThanOrEqual(65);
    expect(content.description.length).toBeGreaterThanOrEqual(110);
    expect(content.description.length).toBeLessThanOrEqual(155);
  });
});

describe("pay raise calculator component", () => {
  function mount() {
    const { container } = render(<PayRaiseCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    const click = (s: string) =>
      act(() => {
        fireEvent.click(q(s)!);
      });
    return { q, text, set, click };
  }

  it("defaults: $60,000 a year, 4%", () => {
    const d = mount();
    expect(d.text("#new-pay")).toBe("$62,400.00");
    expect(d.text("#raise-year")).toBe("$2,400.00");
    expect(d.text("#raise-month")).toBe("$200.00");
    expect(d.text("#raise-week")).toBe("$46.15");
    expect(d.text("#raise-hour")).toBe("$1.15");
    expect(d.text("#raise-pct")).toBe("4.00%");
    // 10% row: 66,000 and 500 a month.
    expect(d.text("#compare-table")).toContain("$66,000.00");
    expect(d.text("#compare-table")).toContain("$500.00");
  });

  it("raise by amount shows the percentage", () => {
    const d = mount();
    d.click('[data-mode="amount"]');
    d.set("#amount", "3000");
    expect(d.text("#new-pay")).toBe("$63,000.00");
    expect(d.text("#raise-pct")).toBe("5.00%");
  });

  it("switching to hourly converts the pay", () => {
    const d = mount();
    d.click('[data-mode="hour"]');
    // 60,000 / 2080 = 28.846 -> 28.85; x 1.04 = 30.004
    expect((d.q("#pay") as HTMLInputElement).value).toBe("28.85");
    expect(d.text("#new-pay")).toBe("$30.00");
  });

  it("a shared link with hourly pay and a raise amount", () => {
    window.history.replaceState({}, "", "/financial/pay-raise-calculator?pay=20&per=hour&by=amount&amount=1.5");
    const d = mount();
    expect(d.text("#new-pay")).toBe("$21.50");
    expect(d.text("#raise-year")).toBe("$3,120.00");
    expect(d.text("#raise-pct")).toBe("7.50%");
  });

  it("zero pay shows a notice and dashes", () => {
    const d = mount();
    d.set("#pay", "0");
    expect(d.text("#new-pay")).toBe("-");
    expect(d.text("#problem")).toMatch(/current pay/);
  });
});
