// Runway and burn rate calculator: formula checked against hand-worked values
// (closed-form geometric sums, not the module's own loop), plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import RunwayCalculator from "@/calculators/business/runway-calculator";
import { addMonths, groupPeriods, horizonMonths, runOutDate, runway, runwayProblem, yearsAndMonths } from "@/formulas/runway";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { cash: 500000, monthlyExpenses: 60000, monthlyRevenue: 25000, revenueGrowth: 0, expenseGrowth: 0 };
// Sum of x * (1+g)^k for k = 0..n-1.
const geo = (x: number, g: number, n: number) => (g === 0 ? x * n : (x * ((1 + g) ** n - 1)) / g);

afterEach(() => {
  window.history.replaceState({}, "", "/");
  vi.useRealTimers();
});

describe("runway formula", () => {
  it("no growth: runway = cash / net burn", () => {
    const r = runway(base);
    expect(r.grossBurn).toBe(60000);
    expect(r.netBurn).toBe(35000);
    expect(r.status).toBe("runs-out");
    close(r.runwayMonths!, 500000 / 35000);
    expect(r.breakEvenMonth).toBeNull();
    expect(yearsAndMonths(r.runwayMonths!)).toEqual({ years: 1, months: 2 });
    close(runway({ ...base, cash: 250000, monthlyExpenses: 20000, monthlyRevenue: 0 }).runwayMonths!, 12.5);
  });

  it("exact whole-month runway and zero cash", () => {
    // 120,000 / 6,000 = 20 months exactly.
    close(runway({ ...base, cash: 120000, monthlyExpenses: 15000, monthlyRevenue: 9000 }).runwayMonths!, 20);
    expect(runway({ ...base, cash: 0 }).runwayMonths).toBe(0);
  });

  it("revenue covering expenses: cash grows", () => {
    const r = runway({ ...base, monthlyRevenue: 70000 });
    expect(r.status).toBe("profitable");
    expect(r.netBurn).toBe(-10000);
    expect(r.runwayMonths).toBeNull();
    close(r.months[11].cashEnd, 500000 + 12 * 10000);
  });

  it("8% revenue growth, 2% expense growth breaks even in month 17", () => {
    const r = runway({ ...base, revenueGrowth: 8, expenseGrowth: 2 });
    // (1.08/1.02)^(m-1) >= 60/25 first holds at m - 1 = 16 (ln 2.4 / ln(1.08/1.02) = 15.3).
    expect(r.breakEvenMonth).toBe(17);
    expect(r.status).toBe("breaks-even");
    const after16 = 500000 + geo(25000, 0.08, 16) - geo(60000, 0.02, 16);
    close(r.months[15].cashEnd, after16, 4);
    expect(after16.toFixed(2)).toBe("139749.96");
    expect(r.lowest.month).toBe(16);
    expect(r.shortfallToBreakEven).toBe(0);
  });

  it("3% revenue growth runs out before break-even in month 31", () => {
    const r = runway({ ...base, revenueGrowth: 3 });
    expect(r.status).toBe("runs-out");
    expect(r.breakEvenMonth).toBe(31); // 25000 * 1.03^30 = 60,681 >= 60,000; 1.03^29 x 25000 = 58,914
    // Cash after 18 months is still positive, after 19 it is not.
    const c18 = 500000 + geo(25000, 0.03, 18) - 18 * 60000;
    const c19 = 500000 + geo(25000, 0.03, 19) - 19 * 60000;
    expect(c18).toBeGreaterThan(0);
    expect(c19).toBeLessThan(0);
    close(r.runwayMonths!, 18 + c18 / (60000 - 25000 * 1.03 ** 18));
    const c30 = 500000 + geo(25000, 0.03, 30) - 30 * 60000;
    close(r.shortfallToBreakEven!, -c30, 4);
  });

  it("still burning after 120 months", () => {
    const r = runway({ ...base, cash: 5000000 }); // 142.9 months of cash
    expect(r.status).toBe("beyond");
    expect(r.runwayMonths).toBeNull();
    expect(horizonMonths(r)).toBe(120);
    const g = groupPeriods(r.months.slice(0, 120));
    expect(g.by).toBe("quarter");
    expect(g.periods).toHaveLength(40);
    expect(g.periods[0]).toMatchObject({ label: "Q1", from: 1, to: 3, revenue: 75000, expenses: 180000, cashEnd: 5000000 - 3 * 35000 });
  });

  it("monthly table up to 24 months, at least 12", () => {
    const r = runway(base);
    expect(horizonMonths(r)).toBe(15);
    expect(groupPeriods(r.months.slice(0, 15)).by).toBe("month");
    expect(horizonMonths(runway({ ...base, cash: 50000 }))).toBe(12);
  });

  it("run-out date from a fixed today", () => {
    // 14 months after 1 Jan 2027 is 1 Mar 2028; 0.2857 of March's 31 days rounds to 9.
    const d = runOutDate(new Date(2027, 0, 1), 500000 / 35000);
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2028, 2, 10]);
    const e = addMonths(new Date(2027, 0, 31), 1);
    expect([e.getFullYear(), e.getMonth(), e.getDate()]).toEqual([2027, 1, 28]);
  });

  it("problems", () => {
    expect(runwayProblem({ ...base, monthlyExpenses: 0 })).toMatch(/expenses/);
    expect(runwayProblem({ ...base, cash: -1 })).toMatch(/cash/);
    expect(runwayProblem({ ...base, revenueGrowth: 101 })).toMatch(/revenue growth/);
    expect(runwayProblem(base)).toBeNull();
  });
});

describe("runway calculator component", () => {
  function mount() {
    const { container } = render(<RunwayCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $500,000 cash, $60,000 out, $25,000 in", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2027, 0, 1, 12));
    const d = mount();
    expect(d.text("#runway")).toBe("14.3 months");
    expect(d.text("#gross-burn")).toBe("$60,000.00");
    expect(d.text("#net-burn")).toBe("$35,000.00");
    expect(d.text("#runway-ym")).toBe("1 year 2 months");
    expect(d.text("#run-out")).toBe("March 2028");
    expect(d.q("#runway-table tbody")!.children).toHaveLength(15);
    expect(d.text("#runway-table")).toContain("$10,000.00");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link where revenue beats expenses", () => {
    window.history.replaceState({}, "", "/business/runway-calculator?revenue=70000");
    const d = mount();
    expect(d.text("#runway")).toBe("Cash grows");
    expect(d.text("#net-burn")).toBe("$10,000.00");
    expect(d.text("#status-note")).toMatch(/grows/);
  });

  it("growth that runs out before break-even shows the shortfall", () => {
    window.history.replaceState({}, "", "/business/runway-calculator?revgrowth=3");
    const d = mount();
    expect(d.text("#runway")).toBe("18.3 months");
    expect(d.text("#break-even")).toBe("Month 31");
    expect(d.text("#status-note")).toContain("$110,615");
  });

  it("zero expenses shows a notice and dashes", () => {
    const d = mount();
    d.set("#expenses", "0");
    expect(d.text("#runway")).toBe("-");
    expect(d.text("#problem")).toMatch(/expenses/);
  });
});
