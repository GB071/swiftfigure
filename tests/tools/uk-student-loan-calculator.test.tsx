// UK student loan calculator: rules and projection checked against hand-worked
// values and the gov.uk Plan 2 interest examples, plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/uk-student-loan-calculator";
import {
  PLANS,
  plan2Interest,
  studentLoanProblem,
  studentLoanProjection,
  yearlyRepayment,
  type StudentLoanInput,
} from "@/formulas/uk-student-loan";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: StudentLoanInput = { plan: "plan2", balance: 45000, salary: 35000, salaryGrowth: 3, thresholdGrowth: 0, yearsSince: 0, customRate: null };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("plan rules (gov.uk, 2026/27)", () => {
  it("thresholds, rates and write-off periods", () => {
    expect([PLANS.plan1.threshold, PLANS.plan2.threshold, PLANS.plan4.threshold, PLANS.plan5.threshold, PLANS.pgl.threshold]).toEqual([
      26900, 29385, 33795, 25000, 21000,
    ]);
    expect([PLANS.plan1.repayRate, PLANS.plan2.repayRate, PLANS.pgl.repayRate]).toEqual([9, 9, 6]);
    expect([PLANS.plan1.interest, PLANS.plan4.interest, PLANS.plan5.interest, PLANS.pgl.interest]).toEqual([4.1, 4.1, 4.1, 6]);
    expect([PLANS.plan1.writeOffYears, PLANS.plan2.writeOffYears, PLANS.plan4.writeOffYears, PLANS.plan5.writeOffYears, PLANS.pgl.writeOffYears]).toEqual([
      25, 30, 30, 40, 30,
    ]);
  });

  it("Plan 2 interest matches the gov.uk examples", () => {
    expect(plan2Interest(29385)).toBe(4.1);
    expect(plan2Interest(20000)).toBe(4.1);
    expect(plan2Interest(35000).toFixed(2)).toBe("4.82");
    expect(plan2Interest(40000).toFixed(2)).toBe("5.46");
    close(plan2Interest(40000), 4.1 + (3 * 10615) / 23500);
    expect(plan2Interest(45000)).toBe(6); // 6.09% before the cap
    expect(plan2Interest(80000)).toBe(6);
  });

  it("repayments: 9% (6% postgraduate) of income over the threshold", () => {
    close(yearlyRepayment("plan2", 35000), 0.09 * 5615);
    close(yearlyRepayment("pgl", 35000), 0.06 * 14000);
    expect(yearlyRepayment("plan4", 30000)).toBe(0);
  });
});

describe("projection", () => {
  it("no interest: 1,000 cleared at 90 a month in 12 months", () => {
    const r = studentLoanProjection({ ...base, balance: 1000, salary: 29385 + 12000, salaryGrowth: 0, customRate: 0 });
    close(r.monthlyNow, 90);
    expect(r.monthsToClear).toBe(12);
    close(r.totalRepaid, 1000);
    expect(r.writtenOff).toBe(0);
    expect(r.rows).toHaveLength(1);
  });

  it("no repayments: the balance grows at 1% a month and is written off", () => {
    const r = studentLoanProjection({ ...base, balance: 12000, salary: 0, yearsSince: 29, customRate: 12 });
    expect(r.yearsLeft).toBe(1);
    expect(r.monthsToClear).toBeNull();
    close(r.writtenOff, 12000 * 1.01 ** 12, 4);
    close(r.totalInterest, 12000 * (1.01 ** 12 - 1), 4);
    expect(r.totalRepaid).toBe(0);
  });

  it("write-off counts from the April you were first due to repay", () => {
    expect(studentLoanProjection({ ...base, plan: "plan5", salary: 0 }).rows).toHaveLength(40);
    expect(studentLoanProjection({ ...base, plan: "plan1", salary: 0, yearsSince: 10 }).yearsLeft).toBe(15);
  });

  it("first-year interest on Plan 2 follows salary", () => {
    expect(studentLoanProjection(base).rateNow.toFixed(2)).toBe("4.82");
    expect(studentLoanProjection({ ...base, salary: 60000 }).rateNow).toBe(6);
  });

  it("problems", () => {
    expect(studentLoanProblem({ ...base, balance: 0 })).toMatch(/owe/);
    expect(studentLoanProblem({ ...base, plan: "plan1", yearsSince: 25 })).toMatch(/written off/);
    expect(studentLoanProblem({ ...base, customRate: 25 })).toMatch(/interest/);
    expect(studentLoanProblem(base)).toBeNull();
  });
});

describe("component", () => {
  function mount() {
    const { container } = render(<Calculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: Plan 2, 45,000 owed, 35,000 salary", () => {
    const d = mount();
    expect(d.text("#monthly-value")).toBe("£42.11"); // 9% of 5,615 / 12
    expect(d.text("#rate-value")).toBe("4.82%");
    expect(d.text("#clear-value")).toBe("Written off after 30 years");
    expect(d.q("#year-table tbody")!.children).toHaveLength(30);
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a loan cleared in a year, and invalid input", () => {
    const d = mount();
    d.set("#balance", "1000");
    d.set("#salary", "41385");
    act(() => {
      fireEvent.click(d.q("#own-rate")!);
    });
    d.set("#rate", "0");
    expect(d.text("#monthly-value")).toBe("£90.00");
    expect(d.text("#clear-value")).toBe("1 year");
    expect(d.text("#repaid-value")).toBe("£1,000.00");
    d.set("#balance", "0");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#monthly-value")).toBe("-");
  });
});
