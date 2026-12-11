// Overtime calculator: formula checked against hand-worked values, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import OvertimeCalculator from "@/calculators/financial/overtime-calculator";
import { overtimePay, overtimeProblem } from "@/formulas/overtime";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { rate: 20, regularHours: 40, overtimeHours: 5, multiplier: 1.5, doubleHours: 0 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("overtime formula", () => {
  it("$20, 40 + 5 hours at time and a half", () => {
    const r = overtimePay(base);
    close(r.overtimeRate, 30);
    close(r.regularPay, 800);
    close(r.overtimePay, 150);
    close(r.doublePay, 0);
    close(r.total, 950);
    expect(r.totalHours).toBe(45);
    close(r.averageRate!, 950 / 45); // 21.111...
    close(r.extraPay, 50);
  });

  it("double time and extra double-time hours", () => {
    close(overtimePay({ ...base, multiplier: 2 }).total, 1000);
    // 18.50 x 40 = 740; 27.75 x 8 = 222; 37 x 4 = 148
    const r = overtimePay({ rate: 18.5, regularHours: 40, overtimeHours: 8, multiplier: 1.5, doubleHours: 4 });
    close(r.doubleRate, 37);
    close(r.total, 1110);
    close(r.averageRate!, 1110 / 52);
  });

  it("problems", () => {
    expect(overtimeProblem(base)).toBeNull();
    expect(overtimeProblem({ ...base, rate: 0 })).toMatch(/hourly rate/);
    expect(overtimeProblem({ ...base, overtimeHours: -1 })).toMatch(/negative/);
    expect(overtimeProblem({ ...base, multiplier: 0.5 })).toMatch(/multiplier/);
    expect(overtimeProblem({ ...base, regularHours: 0, overtimeHours: 0 })).toMatch(/hours/);
    expect(overtimeProblem({ ...base, regularHours: 160, overtimeHours: 10 })).toMatch(/168/);
  });
});

describe("overtime calculator component", () => {
  function mount() {
    const { container } = render(<OvertimeCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $20, 40 + 5 at 1.5x", () => {
    const d = mount();
    expect(d.text("#total-value")).toBe("$950.00");
    expect(d.text("#ot-rate-value")).toBe("$30.00");
    expect(d.text("#regular-value")).toBe("$800.00");
    expect(d.text("#overtime-value")).toBe("$150.00");
    expect(d.text("#average-value")).toBe("$21.11");
    expect(d.q("#double-value")).toBeNull();
    // Table: 10 hours at 2x = 10 x 40 = $400.00
    expect(d.text("#hours-table")).toContain("$400.00");
  });

  it("a link with double time, a custom multiplier and double-time hours", () => {
    window.history.replaceState({}, "", "/financial/overtime-calculator?ot=other&custom=1.25&double=2");
    const d = mount();
    // 800 + 5 x 25 + 2 x 40 = 1005
    expect(d.text("#ot-rate-value")).toBe("$25.00");
    expect(d.text("#double-value")).toBe("$80.00");
    expect(d.text("#total-value")).toBe("$1,005.00");
  });

  it("zero rate shows a notice and dashes", () => {
    const d = mount();
    d.set("#rate", "0");
    expect(d.text("#total-value")).toBe("-");
    expect(d.text("#problem")).toMatch(/hourly rate/);
  });
});
