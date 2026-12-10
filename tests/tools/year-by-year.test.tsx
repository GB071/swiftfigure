// Year-by-year tables and charts on the loan, personal loan, car loan,
// investment, CD and savings calculators (roadmap 3d, 2026-12-10). The
// formulas are checked against closed forms worked out independently; the
// pages are checked so the table's last row (or total row) shows exactly
// what the result panel shows.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import LoanCalculator from "@/calculators/financial/loan-calculator";
import PersonalLoanCalculator from "@/calculators/financial/personal-loan-calculator";
import CarLoanCalculator from "@/calculators/financial/car-loan-calculator";
import InvestmentCalculator from "@/calculators/financial/investment-calculator";
import CdCalculator from "@/calculators/financial/cd-calculator";
import SavingsCalculator from "@/calculators/financial/savings-calculator";
import { amortizationSchedule, amortizingLoan, loanYearByYear } from "@/formulas/loan";
import { lumpSumByYear, monthlyContributionByYear } from "@/formulas/investment";
import { cdByYear, regularSavingsByYear, yearPoints } from "@/formulas/savings";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

/* ------------------------------------------------------------ Formulas */

describe("loanYearByYear", () => {
  // Balance after k payments, closed form: P(1+r)^k - M((1+r)^k - 1)/r.
  const owed = (P: number, ratePct: number, years: number, k: number) => {
    const r = ratePct / 1200;
    const n = years * 12;
    const M = (P * r) / (1 - Math.pow(1 + r, -n));
    return P * Math.pow(1 + r, k) - (M * (Math.pow(1 + r, k) - 1)) / r;
  };

  it("balances match the closed form and the loan is cleared", () => {
    const rows = loanYearByYear(25000, 7.5, 5);
    expect(rows.map((r) => r.year)).toEqual([1, 2, 3, 4, 5]);
    for (const row of rows.slice(0, -1)) close(row.balance, owed(25000, 7.5, 5, row.year * 12));
    expect(rows[4].balance).toBe(0);
    close(rows.reduce((s, r) => s + r.principalPaid, 0), 25000);
    close(rows.reduce((s, r) => s + r.interestPaid, 0), amortizingLoan(25000, 7.5, 5).interest);
    // Closed-form payment M = Pr / (1 - (1+r)^-n); 60 payments less the loan.
    const r = 7.5 / 1200;
    const M = (25000 * r) / (1 - Math.pow(1 + r, -60));
    expect(rows.reduce((s, row) => s + row.interestPaid, 0).toFixed(2)).toBe((60 * M - 25000).toFixed(2));
  });

  it("whole-year terms agree with amortizationSchedule before the last year", () => {
    const a = loanYearByYear(10000, 12, 3);
    const b = amortizationSchedule(10000, 12, 3);
    expect(a.slice(0, 2)).toEqual(b.slice(0, 2));
    close(a[2].principalPaid, b[2].principalPaid);
    close(a[2].interestPaid, b[2].interestPaid);
  });

  it("a 2.5-year term ends with a 6-month year", () => {
    const rows = loanYearByYear(18000, 6, 2.5);
    expect(rows).toHaveLength(3);
    const M = amortizingLoan(18000, 6, 2.5).payment;
    close(rows[2].principalPaid + rows[2].interestPaid, 6 * M);
    close(rows[1].balance, owed(18000, 6, 2.5, 24));
  });

  it("0% interest, no amount, no term or a part-month term", () => {
    expect(loanYearByYear(12000, 0, 2)).toEqual([
      { year: 1, principalPaid: 6000, interestPaid: 0, balance: 6000 },
      { year: 2, principalPaid: 6000, interestPaid: 0, balance: 0 },
    ]);
    expect(loanYearByYear(0, 5, 5)).toEqual([]);
    expect(loanYearByYear(10000, 5, 0)).toEqual([]);
    expect(loanYearByYear(10000, 5, 2.55)).toEqual([]);
  });
});

describe("growth year by year", () => {
  it("yearPoints ends at the exact term", () => {
    expect(yearPoints(3)).toEqual([1, 2, 3]);
    expect(yearPoints(2.5)).toEqual([1, 2, 2.5]);
    expect(yearPoints(0.5)).toEqual([0.5]);
    expect(yearPoints(0)).toEqual([]);
  });

  it("CD: P(1 + r/n)^(n y) each year", () => {
    const rows = cdByYear(10000, 7, 5, 4);
    expect(rows).toHaveLength(5);
    rows.forEach((row) => {
      close(row.value, 10000 * Math.pow(1 + 0.07 / 4, 4 * row.year));
      expect(row.paidIn).toBe(10000);
      close(row.growth, row.value - 10000);
    });
  });

  it("savings: annuity due m((1+i)^n - 1)/i (1+i) each year", () => {
    const i = 0.07 / 12;
    regularSavingsByYear(200, 7, 5).forEach((row) => {
      const n = row.year * 12;
      close(row.value, (200 * (Math.pow(1 + i, n) - 1) * (1 + i)) / i);
      expect(row.paidIn).toBe(200 * n);
    });
  });

  it("investment: monthly (no step-up) and lump sum", () => {
    const i = 0.07 / 12;
    monthlyContributionByYear(500, 7, 10).forEach((row) => {
      const n = row.year * 12;
      close(row.value, (500 * (Math.pow(1 + i, n) - 1) * (1 + i)) / i);
      close(row.paidIn, 500 * n);
    });
    // With a 10% step-up the second year pays 550 a month.
    expect(monthlyContributionByYear(500, 7, 2, 10).map((r) => r.paidIn)).toEqual([6000, 12600]);
    lumpSumByYear(10000, 7, 3).forEach((row) => close(row.value, 10000 * Math.pow(1.07, row.year)));
  });
});

/* ------------------------------------------------------------ Pages */

function mount(Component: ComponentType) {
  window.history.replaceState({}, "", "/");
  const { container } = render(<Component />);
  const q = (s: string) => container.querySelector(s) as HTMLElement | null;
  const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
  const set = (id: string, value: string) =>
    act(() => {
      fireEvent.change(q("#" + id)!, { target: { value } });
    });
  const click = (s: string) =>
    act(() => {
      fireEvent.click(q(s)!);
    });
  const lastRow = (table: string) => {
    const rows = container.querySelectorAll(`${table} tbody tr`);
    return [...rows[rows.length - 1].querySelectorAll("td")].map((td) => (td.textContent ?? "").trim());
  };
  return { q, text, set, click, lastRow, rows: (table: string) => container.querySelectorAll(`${table} tbody tr`).length };
}

type Inputs = Record<string, string>;

const LOAN_PAGES: [string, ComponentType, { principal: string; interest: string }, number][] = [
  ["loan", LoanCalculator, { principal: "#principal-value", interest: "#interest-value" }, 5],
  ["personal loan", PersonalLoanCalculator, { principal: "#principal", interest: "#interest" }, 3],
  ["car loan", CarLoanCalculator, { principal: "#principal", interest: "#interest" }, 5],
];

describe("loan pages: the schedule totals match the result", () => {
  const cases: Inputs[] = [
    {},
    { amount: "61250.5", rate: "9.45", tenure: "4" },
    { amount: "18000", rate: "0", tenure: "2" },
    { amount: "1234567", rate: "19.9", tenure: "2.5" },
  ];
  for (const [name, Component, ids, defaultYears] of LOAN_PAGES) {
    it(name, () => {
      for (const inputs of cases) {
        const d = mount(Component);
        for (const [k, v] of Object.entries(inputs)) d.set(k, v);
        const years = inputs.tenure ? Number(inputs.tenure) : defaultYears;
        expect(d.rows("#schedule"), JSON.stringify(inputs)).toBe(Math.ceil(years));
        expect(d.text("#schedule-principal")).toBe(d.text(ids.principal));
        expect(d.text("#schedule-interest")).toBe(d.text(ids.interest));
        expect(d.lastRow("#schedule")[3]).toMatch(/^\$0\.00$/);
        expect(d.q("#over-time-chart")).not.toBeNull();
      }
    });
  }

  it("no term or no amount: no schedule", () => {
    for (const [, Component] of LOAN_PAGES) {
      const d = mount(Component);
      d.set("tenure", "0");
      expect(d.q("#schedule")).toBeNull();
      d.set("tenure", "3");
      d.set("amount", "");
      expect(d.q("#schedule")).toBeNull();
    }
  });

  it("only the loan calculator (embedded elsewhere) hides the section in embeds", () => {
    expect(mount(LoanCalculator).q(".calc-extra")!.classList.contains("embed-hide")).toBe(true);
    expect(mount(CarLoanCalculator).q(".calc-extra")!.classList.contains("embed-hide")).toBe(false);
  });
});

describe("growth pages: the last row matches the result", () => {
  const check = (d: ReturnType<typeof mount>, rows: number, paidIn: string, growth: string, value: string) => {
    expect(d.rows("#growth-table")).toBe(rows);
    expect(d.lastRow("#growth-table").slice(1)).toEqual([d.text(paidIn), d.text(growth), d.text(value)]);
    expect(d.q("#over-time-chart")).not.toBeNull();
  };

  it("investment, monthly and lump sum", () => {
    const cases: [Inputs, number, boolean][] = [
      [{}, 10, false],
      [{ amount: "750", rate: "8.5", years: "25", stepup: "5" }, 25, false],
      [{ amount: "300", rate: "0", years: "3.5" }, 4, false],
      [{}, 10, true],
      [{ lump: "25000", rate: "6.2", years: "12.5" }, 13, true],
    ];
    for (const [inputs, rows, lump] of cases) {
      const d = mount(InvestmentCalculator);
      if (lump) d.click('[data-mode="lumpsum"]');
      for (const [k, v] of Object.entries(inputs)) d.set(k, v);
      check(d, rows, "#invested", "#returns", "#fv");
    }
  });

  it("CD", () => {
    const cases: [Inputs, number][] = [
      [{}, 5],
      [{ amount: "50000", rate: "4.35", years: "2.5", freq: "12" }, 3],
      [{ amount: "2500", rate: "5", years: "0.5", freq: "1" }, 1],
    ];
    for (const [inputs, rows] of cases) {
      const d = mount(CdCalculator);
      for (const [k, v] of Object.entries(inputs)) d.set(k, v);
      check(d, rows, "#invested", "#returns", "#fv");
    }
  });

  it("savings", () => {
    const cases: [Inputs, number][] = [
      [{}, 5],
      [{ amount: "450", rate: "4.1", years: "10" }, 10],
      [{ amount: "125", rate: "3", years: "2.55" }, 3],
    ];
    for (const [inputs, rows] of cases) {
      const d = mount(SavingsCalculator);
      for (const [k, v] of Object.entries(inputs)) d.set(k, v);
      check(d, rows, "#invested", "#returns", "#fv");
    }
  });
});
