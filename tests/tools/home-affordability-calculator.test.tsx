// Home affordability calculator: the solver checked against closed-form
// answers and an independent annuity formula, plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomeAffordability from "@/calculators/financial/home-affordability-calculator";
import { affordProblem, affordability, housingCost, type AffordInput } from "@/formulas/home-affordability";

afterEach(() => window.history.replaceState({}, "", "/"));

const plain: AffordInput = {
  income: 120000,
  debts: 0,
  down: 0,
  ratePct: 0,
  years: 10,
  taxMode: "percent",
  taxValue: 0,
  insuranceAnnual: 0,
  hoaMonthly: 0,
  pmiPct: 0,
  frontPct: 25,
  backPct: 100,
};
const example: AffordInput = {
  income: 90000,
  debts: 500,
  down: 40000,
  ratePct: 6.5,
  years: 30,
  taxMode: "percent",
  taxValue: 1,
  insuranceAnnual: 1500,
  hoaMonthly: 0,
  pmiPct: 0.5,
  frontPct: 28,
  backPct: 36,
};

// Written out here rather than imported, so the test does not lean on loan.ts.
const annuity = (loan: number, ratePct: number, years: number) => {
  const r = ratePct / 1200;
  const n = years * 12;
  return r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
};
const handCost = (i: AffordInput, price: number) => {
  const loan = Math.max(0, price - i.down);
  const pmi = loan > 0.8 * price ? (loan * i.pmiPct) / 1200 : 0;
  return annuity(loan, i.ratePct, i.years) + (price * i.taxValue) / 1200 + i.insuranceAnnual / 12 + i.hoaMonthly + pmi;
};

describe("home affordability formula", () => {
  it("zero rate, no extras: price = budget x months", () => {
    // 25% of $10,000 a month = $2,500 x 120 payments = $300,000.
    const r = affordability(plain);
    expect(r.budget).toBe(2500);
    expect(r.binding).toBe("front");
    expect(r.maxPrice).toBe(300000);
  });

  it("6% for 30 years with a down payment matches the annuity formula", () => {
    // Budget $2,000: loan = 2000 x (1 - 1.005^-360) / 0.005 = 333,583.24.
    const i = { ...plain, income: 96000, ratePct: 6, years: 30, down: 50000 };
    const loan = (2000 * (1 - Math.pow(1.005, -360))) / 0.005;
    expect(loan).toBeCloseTo(333583.24, 1);
    expect(affordability(i).maxPrice).toBe(Math.floor(loan + 50000));
  });

  it("debts make the back-end limit bind", () => {
    // $5,000 a month: front 28% = $1,400; back 36% = $1,800 - $1,000 = $800.
    const r = affordability({ ...plain, income: 60000, debts: 1000, frontPct: 28, backPct: 36 });
    expect(r.frontLimit).toBeCloseTo(1400, 9);
    expect(r.backLimit).toBeCloseTo(800, 9);
    expect(r.binding).toBe("back");
    expect(r.maxPrice).toBe(96000); // $800 x 120
    expect(r.backDti).toBeCloseTo(36, 6);
  });

  it("example: the largest whole-dollar price that fits, with tax, insurance and PMI", () => {
    const r = affordability(example);
    expect(r.binding).toBe("front");
    expect(handCost(example, r.maxPrice)).toBeLessThanOrEqual(2100);
    expect(handCost(example, r.maxPrice + 1)).toBeGreaterThan(2100);
    expect(r.cost.total).toBeCloseTo(handCost(example, r.maxPrice), 8);
    expect(r.maxPrice).toBe(296471);
    expect(r.cost.pmi).toBeCloseTo((256471 * 0.005) / 12, 8);
    expect(r.frontDti).toBeCloseTo((r.cost.total / 7500) * 100, 8);
  });

  it("stops at the 20% down point when PMI would break the limit", () => {
    const i = { ...example, down: 65000 };
    const r = affordability(i);
    expect(r.maxPrice).toBe(325000); // 5 x down: loan is exactly 80%
    expect(r.cost.pmi).toBe(0);
    expect(r.pmiStep).toBe(true);
    expect(handCost(i, 325000)).toBeLessThan(2100);
    expect(handCost(i, 325001)).toBeGreaterThan(2100);
  });

  it("property tax as a yearly amount", () => {
    const i: AffordInput = { ...example, taxMode: "amount", taxValue: 4000 };
    expect(housingCost(i, 300000).tax).toBeCloseTo(4000 / 12, 9);
  });

  it("nothing fits when debts use the whole budget", () => {
    const r = affordability({ ...example, debts: 2800 });
    expect(r.none).toBe(true);
    expect(r.maxPrice).toBe(0);
  });

  it("problems", () => {
    expect(affordProblem(example)).toBeNull();
    expect(affordProblem({ ...example, income: 0 })).toMatch(/income/);
    expect(affordProblem({ ...example, years: 0 })).toMatch(/term/);
    expect(affordProblem({ ...example, ratePct: -1 })).toMatch(/rate/);
    expect(affordProblem({ ...example, backPct: 0 })).toMatch(/limits/);
  });
});

describe("home affordability component", () => {
  function mount() {
    const { container } = render(<HomeAffordability />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults in dollars", () => {
    const d = mount();
    expect(d.text("#max-price")).toBe("$296,471");
    expect(d.text("#loan-amount")).toBe("$256,471");
    expect(d.text("#total-monthly")).toBe("$2,099.99");
    expect(d.text("#front-dti")).toBe("28.0%");
    expect(d.text("#back-dti")).toBe("34.7%");
    expect(d.text("#binding")).toMatch(/housing limit/);
    // Rate table: 5.5% row from the figure script.
    expect(d.text("#rate-table")).toContain("$320,268");
  });

  it("a link with heavier debts: the total debt limit binds", () => {
    window.history.replaceState({}, "", "/financial/home-affordability-calculator?debts=900");
    const d = mount();
    expect(d.text("#max-price")).toBe("$256,845");
    expect(d.text("#binding")).toMatch(/total debt limit/);
  });

  it("debts too high and zero income show a notice and dashes", () => {
    const d = mount();
    d.set("#debts", "2800");
    expect(d.text("#max-price")).toBe("-");
    expect(d.text("#problem")).toMatch(/no home price fits/);
    d.set("#debts", "500");
    d.set("#income", "0");
    expect(d.text("#max-price")).toBe("-");
    expect(d.text("#problem")).toMatch(/income/);
  });
});
