// Rental yield calculator: formula checked against hand-worked values, plus
// render tests of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import RentalYieldCalculator from "@/calculators/financial/rental-yield-calculator";
import { grossYield, rentalProblem, rentalYield, rentForYield } from "@/formulas/rental-yield";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base = { price: 250000, monthlyRent: 1250, yearlyCosts: 3000, emptyMonths: 0, cashInvested: 0, monthlyMortgage: 0 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("rental yield formula", () => {
  it("defaults: 15,000 a year on 250,000", () => {
    const r = rentalYield(base);
    expect(r.yearlyRent).toBe(15000);
    expect(r.netIncome).toBe(12000);
    close(r.grossYield, 6); // 15000 / 250000
    close(r.netYield, 4.8); // 12000 / 250000
    expect(r.cashOnCash).toBeNull();
  });

  it("empty months lower net yield only", () => {
    const r = rentalYield({ ...base, emptyMonths: 1 });
    expect(r.rentLost).toBe(1250);
    expect(r.netIncome).toBe(10750);
    close(r.grossYield, 6);
    close(r.netYield, 4.3);
  });

  it("cash-on-cash with a mortgage", () => {
    // 1100 x 11 = 12100; - 3600 = 8500; - 650 x 12 = 700; 700 / 62000
    const r = rentalYield({ price: 220000, monthlyRent: 1100, yearlyCosts: 3600, emptyMonths: 1, cashInvested: 62000, monthlyMortgage: 650 });
    expect(r.cashFlow).toBe(700);
    close(r.cashOnCash!, 1.1290322, 5);
    close(r.netYield, 3.8636363, 5);
  });

  it("negative cash flow gives a negative return", () => {
    const r = rentalYield({ ...base, cashInvested: 50000, monthlyMortgage: 1200 });
    // 12000 - 14400 = -2400; / 50000 = -4.8%
    close(r.cashOnCash!, -4.8);
  });

  it("helpers and problems", () => {
    close(grossYield(2000, 250000), 9.6);
    close(rentForYield(8, 250000), 1666.666667, 4);
    expect(rentalProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(rentalProblem({ ...base, monthlyRent: 0 })).toMatch(/rent/);
    expect(rentalProblem({ ...base, emptyMonths: 13 })).toMatch(/Empty/);
    expect(rentalProblem({ ...base, yearlyCosts: -1 })).toMatch(/costs/);
    expect(rentalProblem(base)).toBeNull();
  });
});

describe("rental yield calculator component", () => {
  function mount() {
    const { container } = render(<RentalYieldCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: 6% gross, 4.8% net", () => {
    const d = mount();
    expect(d.text("#gross-yield")).toBe("6.00%");
    expect(d.text("#net-yield")).toBe("4.80%");
    expect(d.text("#yearly-rent")).toBe("$15,000.00");
    expect(d.text("#net-income")).toBe("$12,000.00");
    expect(d.q("#cash-on-cash")).toBeNull();
    expect(d.q("#rent-lost")).toBeNull();
    // Table: 1,500 a month (120%) is 18,000 a year, 7.2% gross.
    expect(d.text("#rent-table")).toContain("7.20%");
  });

  it("a link with a mortgage and cash put in", () => {
    window.history.replaceState({}, "", "/financial/rental-yield-calculator?cash=60000&mortgage=800");
    const d = mount();
    // 12000 - 9600 = 2400; / 60000 = 4%
    expect(d.text("#cash-flow")).toBe("$2,400.00");
    expect(d.text("#cash-on-cash")).toBe("4.00%");
  });

  it("zero price shows a notice and dashes", () => {
    const d = mount();
    d.set("#price", "0");
    expect(d.text("#gross-yield")).toBe("-");
    expect(d.text("#problem")).toMatch(/price/);
  });
});
