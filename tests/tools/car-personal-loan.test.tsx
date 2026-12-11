// Car and personal loan extras (2026-12-10): down payment, trade-in, sales
// tax and fees on the car loan; origination fee and APR on the personal loan.
// Figures are checked against hand-worked values.
import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CarLoanCalculator from "@/calculators/financial/car-loan-calculator";
import PersonalLoanCalculator from "@/calculators/financial/personal-loan-calculator";
import { CAR_LOAN_EXTRAS_OFF, carLoan, carLoanProblem, type CarLoanInput } from "@/formulas/car-loan";

/** Annuity payment written out by hand. */
const annuity = (p: number, r: number, n: number) => (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
const money = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const base: CarLoanInput = { price: 25000, ratePct: 7, years: 5, ...CAR_LOAN_EXTRAS_OFF };

describe("car loan formula", () => {
  it("with no extras the price is the amount financed (the page's original result)", () => {
    const r = carLoan(base);
    expect(r.financed).toBe(25000);
    expect(r.payment).toBeCloseTo(annuity(25000, 0.07 / 12, 60), 9);
  });

  it("price 30,000, 3,000 down, 8,000 trade-in with 5,000 owed, 6% tax after trade-in, 500 fees", () => {
    const r = carLoan({ ...base, price: 30000, down: 3000, tradeIn: 8000, owed: 5000, taxPct: 6, fees: 500, ratePct: 6 });
    // Tax on 30,000 - 8,000 = 22,000 -> 1,320. Equity 3,000.
    // Financed = 30,000 + 1,320 + 500 - 3,000 - 3,000 = 25,820.
    expect(r.tax).toBeCloseTo(1320, 9);
    expect(r.equity).toBe(3000);
    expect(r.financed).toBeCloseTo(25820, 9);
    expect(r.payment).toBeCloseTo(annuity(25820, 0.005, 60), 9);
    // Total cost = price + tax + fees + interest = down + equity + payments.
    expect(r.totalCost).toBeCloseTo(3000 + 3000 + r.payment * 60, 6);
  });

  it("tax on the full price where the trade-in is not credited; negative equity is rolled in", () => {
    const r = carLoan({ ...base, price: 30000, tradeIn: 8000, owed: 10000, taxPct: 7.25, taxAfterTradeIn: false });
    expect(r.tax).toBeCloseTo(2175, 9);
    expect(r.equity).toBe(-2000);
    expect(r.financed).toBeCloseTo(30000 + 2175 + 2000, 9);
  });

  it("problems", () => {
    expect(carLoanProblem(base)).toBeNull();
    expect(carLoanProblem({ ...base, price: 0 })).toContain("vehicle price");
    expect(carLoanProblem({ ...base, down: 25000 })).toContain("nothing to finance");
    expect(carLoanProblem({ ...base, taxPct: 40 })).toContain("sales tax");
    expect(carLoanProblem({ ...base, fees: -1 })).toContain("fees");
  });
});

describe("car and personal loan pages", () => {
  const setVal = (c: HTMLElement, id: string, v: string) =>
    act(() => {
      fireEvent.change(c.querySelector("#" + id)!, { target: { value: v } });
    });
  const read = (c: HTMLElement, id: string) => c.querySelector("#" + id)?.textContent ?? null;

  it("car: extras change the amount financed and add tax and total cost rows", () => {
    const { container: c, unmount } = render(<CarLoanCalculator />);
    expect(read(c, "principal")).toBe("$25,000.00");
    expect(read(c, "total-cost")).toBeNull();
    setVal(c, "amount", "30000");
    setVal(c, "rate", "6");
    setVal(c, "down", "3000");
    setVal(c, "tradein", "8000");
    setVal(c, "owed", "5000");
    setVal(c, "tax", "6");
    setVal(c, "fees", "500");
    expect(read(c, "principal")).toBe("$25,820.00");
    expect(read(c, "sales-tax")).toBe("$1,320.00");
    const pmt = annuity(25820, 0.005, 60);
    expect(read(c, "emi")).toBe(money(pmt));
    expect(read(c, "total-cost")).toBe(money(6000 + pmt * 60));
    setVal(c, "down", "40000");
    expect(read(c, "problem")).toContain("nothing to finance");
    unmount();
  });

  it("personal: a 5% fee taken from a 10,000 loan leaves 9,500 and raises the APR", () => {
    const { container: c, unmount } = render(<PersonalLoanCalculator />);
    expect(read(c, "apr")).toBeNull();
    setVal(c, "fee", "5");
    const pmt = annuity(10000, 0.01, 36);
    expect(read(c, "emi")).toBe(money(pmt));
    expect(read(c, "fee-amount")).toBe("$500.00");
    expect(read(c, "received")).toBe("$9,500.00");
    // The APR is the rate at which the 36 payments are worth 9,500 today.
    const apr = parseFloat(read(c, "apr")!);
    const i = apr / 100 / 12;
    const pv = (pmt * (1 - (1 + i) ** -36)) / i;
    expect(Math.abs(pv - 9500)).toBeLessThan(2); // APR shown to 2 decimals
    expect(apr).toBeGreaterThan(15);
    expect(apr).toBeLessThan(16);
    // UK/EU APR: the same rate per payment compounded over 12 months
    // (independent of our formula: (1 + i)^12 - 1 from the US figure).
    const uk = parseFloat(read(c, "apr-uk")!);
    expect(Math.abs(uk - ((1 + apr / 1200) ** 12 - 1) * 100)).toBeLessThan(0.01);
    expect(read(c, "apr-uk")).toBe("16.77%");
    unmount();
  });
});
