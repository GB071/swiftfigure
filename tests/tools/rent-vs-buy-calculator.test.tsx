// Rent vs buy calculator: formula checked against closed-form values worked
// out separately (annuity and loan-balance formulas), plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import RentVsBuy from "@/calculators/financial/rent-vs-buy-calculator";
import { monthlyRate, rentBuyProblem, rentVsBuy, type RentBuyInput } from "@/formulas/rent-vs-buy";

const base: RentBuyInput = {
  homePrice: 400000,
  deposit: 80000,
  ratePct: 6,
  monthlyRent: 1800,
  years: 7,
  termYears: 30,
  homeGrowthPct: 3,
  rentIncreasePct: 3,
  investReturnPct: 5,
  buyingCostsPct: 3,
  sellingCostsPct: 6,
  ownerCostsPct: 1.5,
};

// Closed forms, independent of the module's month-by-month loop.
const r = 0.06 / 12;
const pmt = (320000 * r) / (1 - Math.pow(1 + r, -360));
const balanceAfter = (n: number) => 320000 * Math.pow(1 + r, n) - (pmt * (Math.pow(1 + r, n) - 1)) / r;

afterEach(() => window.history.replaceState({}, "", "/"));

describe("rent vs buy formula", () => {
  it("monthly rate compounds to the yearly rate", () => {
    expect(Math.pow(1 + monthlyRate(5), 12)).toBeCloseTo(1.05, 12);
  });

  it("year 1 by hand", () => {
    const res = rentVsBuy(base);
    expect(res.monthlyPayment).toBeCloseTo(1918.56, 2);
    const y1 = res.rows[0];
    // Renter: invests 80,000 + 12,000 on day one, then (payment + 500 owner costs - 1,800 rent) each month.
    const saving = pmt + 500 - 1800;
    const m = Math.pow(1.05, 1 / 12) - 1;
    const pot = 92000 * 1.05 + (saving * 0.05) / m;
    const growth = pot - 92000 - 12 * saving;
    expect(y1.rentNetCost).toBeCloseTo(21600 - growth, 6);
    // Buyer: sells at 412,000 less 6%, repays the balance after 12 payments.
    const equity = 412000 - balanceAfter(12) - 24720;
    expect(y1.equity).toBeCloseTo(equity, 6);
    expect(y1.buyNetCost).toBeCloseTo(80000 + 12000 + 12 * pmt + 6000 - equity, 6);
    expect(y1.buyNetCost.toFixed(0)).toBe("49813");
  });

  it("buying side after 7 years by hand, and the two sides balance", () => {
    const res = rentVsBuy(base);
    const f = res.final;
    let owner = 0;
    for (let k = 0; k < 7; k++) owner += 6000 * Math.pow(1.03, k);
    const value = 400000 * Math.pow(1.03, 7);
    const equity = value * 0.94 - balanceAfter(84);
    expect(f.buyerGrowth).toBe(0); // buying costs more every month here
    expect(f.buyNetCost).toBeCloseTo(92000 + 84 * pmt + owner - equity, 6);
    // Both paths spend the same cash, so the gap is the difference in wealth.
    expect(res.buyingSaves).toBeCloseTo(f.equity + f.buyerInvestments - f.renterInvestments, 6);
    expect(res.buyingSaves).toBeLessThan(0);
    expect(res.breakEvenYear).toBeNull();
    expect(rentVsBuy({ ...base, years: 15 }).breakEvenYear).toBe(8);
  });

  it("no loan and zero growth", () => {
    // Cash purchase, no growth, no costs, no return: buying costs nothing net, renting costs the rent.
    const res = rentVsBuy({
      ...base,
      deposit: 400000,
      homeGrowthPct: 0,
      rentIncreasePct: 0,
      investReturnPct: 0,
      buyingCostsPct: 0,
      sellingCostsPct: 0,
      ownerCostsPct: 0,
      years: 2,
    });
    expect(res.loan).toBe(0);
    expect(res.final.buyNetCost).toBeCloseTo(0, 9);
    expect(res.final.rentNetCost).toBeCloseTo(43200, 9);
    expect(res.breakEvenYear).toBe(1);
  });

  it("stay longer than the mortgage term", () => {
    const res = rentVsBuy({ ...base, termYears: 5, years: 6 });
    expect(res.rows[4].loanBalance).toBeCloseTo(0, 4);
    expect(res.rows[5].mortgage).toBe(0);
  });

  it("problems", () => {
    expect(rentBuyProblem(base)).toBeNull();
    expect(rentBuyProblem({ ...base, homePrice: 0 })).toMatch(/home price/);
    expect(rentBuyProblem({ ...base, deposit: 500000 })).toMatch(/deposit/);
    expect(rentBuyProblem({ ...base, monthlyRent: 0 })).toMatch(/rent/);
    expect(rentBuyProblem({ ...base, years: 0 })).toMatch(/stay/);
    expect(rentBuyProblem({ ...base, termYears: 0 })).toMatch(/term/);
    expect(rentBuyProblem({ ...base, sellingCostsPct: -1 })).toMatch(/selling/);
  });
});

describe("rent vs buy component", () => {
  function mount() {
    const { container } = render(<RentVsBuy />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: renting cheaper over 7 years", () => {
    const d = mount();
    expect(d.text("#verdict")).toBe("Renting");
    expect(d.text("#saving")).toBe("$4,199");
    expect(d.text("#break-even")).toBe("Not within 7 years");
    expect(d.text("#buy-cost")).toBe("$123,547");
    expect(d.text("#payment")).toBe("$1,918.56");
    expect(d.text("#year-table")).toContain("$49,813");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link with a 15-year stay", () => {
    window.history.replaceState({}, "", "/financial/rent-vs-buy-calculator?years=15");
    const d = mount();
    expect(d.text("#verdict")).toBe("Buying");
    expect(d.text("#break-even")).toBe("Year 8");
  });

  it("no rent shows a notice and dashes", () => {
    const d = mount();
    d.set("#rent", "0");
    expect(d.text("#verdict")).toBe("-");
    expect(d.text("#problem")).toMatch(/rent/);
    expect(d.q("#year-table")).toBeNull();
  });
});
