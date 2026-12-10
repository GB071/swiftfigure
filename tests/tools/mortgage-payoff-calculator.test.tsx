// Mortgage Payoff Calculator (US): the shared overpayment engine checked
// against hand-worked values and an independent month-by-month loop, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import PayoffCalculator from "@/calculators/financial/mortgage-payoff-calculator";
import { monthsFrom, mortgageOverpayment, overpaymentMonths, overpaymentProblem } from "@/formulas/mortgage-overpayment";
import { repaymentMonths } from "@/formulas/mortgage";

afterEach(() => window.history.replaceState({}, "", "/"));

// Independent reference: standard payment formula and a plain loop.
function payment(P: number, ratePct: number, n: number) {
  const r = ratePct / 1200;
  return r === 0 ? P / n : (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}
function simulate(P: number, ratePct: number, n: number, extra: number) {
  const r = ratePct / 1200;
  const pay = payment(P, ratePct, n);
  let bal = P, months = 0, interest = 0;
  while (bal > 1e-6 && months < n) {
    months++;
    const i = bal * r;
    interest += i;
    bal = Math.max(0, bal + i - pay - extra);
    if (months === n) bal = 0;
  }
  return { months, interest };
}

const us = { balance: 250000, ratePct: 6.5, years: 25 };

describe("mortgage overpayment engine (US use)", () => {
  it("normal payment for $250,000 at 6.5% over 25 years", () => {
    const r = mortgageOverpayment(us);
    expect(r.payment).toBeCloseTo(payment(250000, 6.5, 300), 8);
    expect(r.payment.toFixed(2)).toBe("1688.02");
    expect(r.baseMonths).toBe(300);
    // Total interest = 300 payments - principal.
    expect(r.baseInterest).toBeCloseTo(300 * payment(250000, 6.5, 300) - 250000, 4);
    expect(r.monthsSaved).toBe(0);
    expect(r.interestSaved).toBeCloseTo(0, 6);
  });

  it("with no overpayment it matches repaymentMonths month for month", () => {
    const a = overpaymentMonths(us);
    const b = repaymentMonths(250000, 6.5, 25, 0);
    expect(a.length).toBe(b.length);
    a.forEach((m, k) => expect(m.balance).toBeCloseTo(b[k].balance, 6));
  });

  it("$200 extra a month matches an independent loop", () => {
    const r = mortgageOverpayment({ ...us, extraMonthly: 200 });
    const ref = simulate(250000, 6.5, 300, 200);
    expect(r.months).toBe(ref.months);
    expect(r.interest).toBeCloseTo(ref.interest, 4);
    expect(r.monthsSaved).toBe(300 - ref.months);
    expect(r.interestSaved).toBeCloseTo(r.baseInterest - ref.interest, 4);
    // First year: 12 x $200 extra.
    expect(r.yearly[0].overpaid).toBeCloseTo(2400, 8);
    expect(r.yearly.at(-1)!.balance).toBe(0);
    // No allowance or charge on the US page.
    expect(r.erc).toBe(0);
    expect(r.yearsOverAllowance).toEqual([]);
  });

  it("a lump sum in month 1 lowers the balance by exactly that amount", () => {
    const m = overpaymentMonths({ ...us, lumpSum: 10000, lumpMonth: 1 });
    const pay = payment(250000, 6.5, 300);
    const expected = 250000 + 250000 * (6.5 / 1200) - pay - 10000;
    expect(m[0].balance).toBeCloseTo(expected, 6);
    expect(m[0].overpaid).toBeCloseTo(10000, 8);
  });

  it("a lump sum larger than the balance just clears the loan", () => {
    const r = mortgageOverpayment({ ...us, lumpSum: 1e7, lumpMonth: 1 });
    expect(r.months).toBe(1);
    expect(r.monthsList[0].balance).toBeCloseTo(0, 8);
  });

  it("zero interest rate", () => {
    const r = mortgageOverpayment({ balance: 12000, ratePct: 0, years: 1, extraMonthly: 1000 });
    expect(r.payment).toBe(1000);
    expect(r.months).toBe(6);
    expect(r.interest).toBe(0);
  });

  it("problems and the payoff month", () => {
    expect(overpaymentProblem({ ...us, balance: 0 })).toMatch(/balance/);
    expect(overpaymentProblem({ ...us, ratePct: 31 })).toMatch(/rate/);
    expect(overpaymentProblem({ ...us, years: 0 })).toMatch(/time left/);
    expect(overpaymentProblem({ ...us, extraMonthly: -1 })).toMatch(/negative/);
    expect(overpaymentProblem({ ...us, lumpSum: 100, lumpMonth: 301 })).toMatch(/month between 1 and 300/);
    expect(overpaymentProblem(us)).toBeNull();
    expect(monthsFrom(2026, 11, 1)).toEqual({ year: 2027, month0: 0 });
    expect(monthsFrom(2026, 11, 234)).toEqual({ year: 2046, month0: 5 });
  });
});

describe("mortgage payoff calculator component", () => {
  function mount() {
    const { container } = render(<PayoffCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $250,000 at 6.5%, 25 years left, $200 extra", () => {
    const d = mount();
    const ref = simulate(250000, 6.5, 300, 200);
    const yrs = Math.floor(ref.months / 12), mos = ref.months % 12;
    expect(d.text("#payoff-time")).toBe(`${yrs} yr ${mos} mo`);
    expect(d.text("#payment")).toBe("$1,688.02");
    expect(d.text("#monthly-total")).toBe("$1,888.02");
    expect(d.q("#year-table tbody")!.children.length).toBe(25);
    expect(d.q("#over-time-chart")).not.toBeNull();
    expect(d.text("#payoff-date")).toMatch(/\d{4}/);
  });

  it("a shared link with a lump sum", () => {
    window.history.replaceState({}, "", "/financial/mortgage-payoff-calculator?extra=0&lump=250000&month=1");
    const d = mount();
    expect(d.text("#payoff-time")).toBe("0 yr 1 mo");
  });

  it("zero balance shows a notice and dashes", () => {
    const d = mount();
    d.set("#balance", "0");
    expect(d.text("#payoff-time")).toBe("-");
    expect(d.text("#problem")).toMatch(/balance/);
    expect(d.q("#year-table")).toBeNull();
  });
});
