// Retirement calculator drawdown phase: the formula checked against closed
// forms (future value of the savings, present value of the withdrawals),
// plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import RetirementCalculator from "@/calculators/financial/retirement-calculator";
import { DRAWDOWN_MAX_AGE, retirementDrawdown, retirementPlan } from "@/formulas/savings";

const base = {
  age: 30, retireAge: 65, lifeExpectancy: 85, monthlyExpense: 3000, saved: 0,
  inflationPct: 3, preReturnPct: 7, postReturnPct: 5, monthlySaving: null, yearlyWithdrawal: null,
};
// The monthly rate that compounds to 7% a year (one convention since 2026-12-11).
const r = 1.07 ** (1 / 12) - 1;
/** Monthly saving at the start of each month for 35 years, compounding monthly. */
const fvSaving = (m: number) => m * ((Math.pow(1 + r, 420) - 1) / r) * (1 + r);
/** Present value at 65 of withdrawals at the end of years 1..k, W today's money rising at 3% from age 30. */
const pvWithdrawals = (w: number, k: number) => {
  let s = 0;
  for (let j = 1; j <= k; j++) s += (w * Math.pow(1.03, 35 + j)) / Math.pow(1.05, j);
  return s;
};

afterEach(() => window.history.replaceState({}, "", "/"));

describe("retirement drawdown formula", () => {
  it("defaults: the required saving builds exactly the target and lasts to the life expectancy", () => {
    const d = retirementDrawdown(base);
    const plan = retirementPlan(base);
    expect(d.monthly).toBeCloseTo(plan.monthly, 9);
    expect(d.pot).toBeCloseTo(plan.needed, 4);
    expect(d.pot).toBeCloseTo(pvWithdrawals(36000, 20), 4);
    expect(d.lastsToAge).toBe(85);
    expect(d.sustainable).toBeCloseTo(36000, 6);
    // 35 saving years and 20 drawing years; the balance ends at zero.
    expect(d.rows.filter((x) => x.phase === "saving")).toHaveLength(35);
    expect(d.rows.filter((x) => x.phase === "drawing")).toHaveLength(20);
    expect(d.rows.at(-1)!.end).toBe(0);
    // First withdrawal at 66 is 36,000 × 1.03^36.
    expect(d.rows[35].withdrawal).toBeCloseTo(36000 * Math.pow(1.03, 36), 6);
  });

  it("each year's balance = start + contributions + growth - withdrawal", () => {
    for (const x of retirementDrawdown({ ...base, monthlySaving: 1000, saved: 20000 }).rows)
      expect(x.end).toBeCloseTo(x.start + x.contributions + x.growth - x.withdrawal, 6);
  });

  it("$500 a month: pot is the annuity-due future value and lasts while it covers the withdrawals", () => {
    const d = retirementDrawdown({ ...base, monthlySaving: 500 });
    expect(d.pot).toBeCloseTo(fvSaving(500), 6);
    const last = d.lastsToAge!;
    expect(pvWithdrawals(36000, last - 65)).toBeLessThanOrEqual(d.pot);
    expect(pvWithdrawals(36000, last - 65 + 1)).toBeGreaterThan(d.pot);
    expect(last).toBe(74);
    // The sustainable withdrawal to 85 has a present value equal to the pot.
    expect(pvWithdrawals(d.sustainable, 20)).toBeCloseTo(d.pot, 4);
  });

  it("existing savings grow at the yearly pre-retirement return", () => {
    const d = retirementDrawdown({ ...base, saved: 100000, monthlySaving: 0 });
    expect(d.pot).toBeCloseTo(100000 * Math.pow(1.07, 35), 6);
  });

  it("no withdrawal: money lasts past the last age shown", () => {
    const d = retirementDrawdown({ ...base, yearlyWithdrawal: 0 });
    expect(d.lastsToAge).toBeNull();
    expect(d.rows.at(-1)!.age).toBe(DRAWDOWN_MAX_AGE);
  });

  it("a pot too small for the first withdrawal lasts only to the retirement age", () => {
    expect(retirementDrawdown({ ...base, monthlySaving: 1 }).lastsToAge).toBe(65);
  });
});

describe("retirement calculator component", () => {
  const set = (c: HTMLElement, id: string, v: string) => act(() => fireEvent.change(c.querySelector(`#${id}`)!, { target: { value: v } }));
  const text = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)?.textContent ?? "";

  it("shows how long the money lasts, the table and the existing results", () => {
    const { container: c } = render(<RetirementCalculator />);
    expect(text(c, "lasts")).toBe("Age 85");
    expect(text(c, "corpus")).toBe("$1,665,733.90");
    expect(text(c, "sustain")).toBe("$36,000.00");
    expect(c.querySelectorAll("#drawdown-table tbody tr")).toHaveLength(55);
    set(c, "save", "500");
    expect(text(c, "lasts")).toBe("Age 74");
    // The required-saving result does not depend on what you plan to save.
    expect(text(c, "corpus")).toBe("$1,665,733.90");
    set(c, "withdraw", "0");
    expect(text(c, "lasts")).toBe(`Past age ${DRAWDOWN_MAX_AGE}`);
  });

  it("a negative withdrawal shows a notice and dashes", () => {
    const { container: c } = render(<RetirementCalculator />);
    set(c, "withdraw", "-5");
    expect(text(c, "problem")).toContain("cannot be negative");
    expect(text(c, "lasts")).toBe("-");
    expect(c.querySelector("#drawdown-table")).toBeNull();
  });
});
