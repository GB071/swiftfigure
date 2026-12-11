// Business loan calculator: formula checked against hand-worked values and an
// independent rate solver, plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import BusinessLoanCalculator from "@/calculators/business/business-loan-calculator";
import {
  businessLoan,
  businessLoanProblem,
  businessLoanSchedule,
  paymentCount,
  solveRatePerPeriod,
  type BusinessLoanInput,
} from "@/formulas/business-loan";
import { amortizingLoan } from "@/formulas/loan";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: BusinessLoanInput = { amount: 100000, ratePct: 9, years: 5, frequency: "monthly", fee: 0, feeType: "percent", feePaid: "upfront" };

/** Annuity payment written out by hand. */
const annuity = (p: number, r: number, n: number) => (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);

/** Independent solver: Newton's method on PV(i) - received. */
function newtonRate(received: number, pmt: number, n: number) {
  let i = 0.01;
  for (let k = 0; k < 100; k++) {
    const v = (1 + i) ** -n;
    const f = (pmt * (1 - v)) / i - received;
    const df = (pmt * (n * (1 + i) ** (-n - 1) * i - (1 - v))) / (i * i);
    i -= f / df;
  }
  return i;
}

afterEach(() => window.history.replaceState({}, "", "/"));

describe("business loan formula", () => {
  it("default: 100,000 at 9% over 5 years, monthly", () => {
    const r = businessLoan(base);
    expect(r.n).toBe(60);
    close(r.payment, annuity(100000, 0.0075, 60));
    expect(r.payment.toFixed(2)).toBe("2075.84");
    close(r.payment, amortizingLoan(100000, 9, 5).payment, 9);
    close(r.interest, r.payment * 60 - 100000);
    close(r.effectiveRatePct, 9, 9);
  });

  it("weekly and every-two-weeks payments", () => {
    const w = businessLoan({ ...base, frequency: "weekly" });
    expect(w.n).toBe(260);
    close(w.payment, annuity(100000, 0.09 / 52, 260));
    const b = businessLoan({ ...base, frequency: "biweekly" });
    expect(b.n).toBe(130);
    close(b.payment, annuity(100000, 0.09 / 26, 130));
    expect(w.interest).toBeLessThan(b.interest);
    expect(b.interest).toBeLessThan(businessLoan(base).interest);
  });

  it("3% fee paid upfront: same payment, less received, higher effective rate", () => {
    const r = businessLoan({ ...base, fee: 3 });
    expect(r.fee).toBe(3000);
    expect(r.received).toBe(97000);
    close(r.payment, annuity(100000, 0.0075, 60));
    close(r.totalCost, r.payment * 60 + 3000);
    close(r.effectiveRatePct, newtonRate(97000, r.payment, 60) * 1200, 8);
    expect(r.effectiveRatePct.toFixed(2)).toBe("10.31");
  });

  it("fee added to the loan: payment on 103,000, effective rate on 100,000", () => {
    const r = businessLoan({ ...base, fee: 3000, feeType: "amount", feePaid: "financed" });
    expect(r.principal).toBe(103000);
    expect(r.received).toBe(100000);
    close(r.payment, annuity(103000, 0.0075, 60));
    close(r.totalCost, r.payment * 60);
    close(r.effectiveRatePct, newtonRate(100000, r.payment, 60) * 1200, 8);
  });

  it("rate solver at 0% interest with a fee", () => {
    // 12 payments of 1,000 for 11,000 received.
    const i = solveRatePerPeriod(11000, 1000, 12);
    close(i, newtonRate(11000, 1000, 12), 10);
    expect(solveRatePerPeriod(12000, 1000, 12)).toBe(0);
  });

  it("schedule: months term, partial final year, balance to zero", () => {
    const i = { ...base, years: 18 / 12 };
    expect(paymentCount(i.years, "monthly")).toBe(18);
    const rows = businessLoanSchedule(i);
    expect(rows.length).toBe(2);
    expect(rows[1].balance).toBe(0);
    const r = businessLoan(i);
    close(rows.reduce((s, y) => s + y.principalPaid, 0), 100000, 6);
    close(rows.reduce((s, y) => s + y.interestPaid, 0), r.interest, 6);
    // First year interest of the default loan: sum of 12 months by hand.
    let bal = 100000, int = 0;
    const pmt = annuity(100000, 0.0075, 60);
    for (let m = 0; m < 12; m++) {
      int += bal * 0.0075;
      bal -= pmt - bal * 0.0075;
    }
    close(businessLoanSchedule(base)[0].interestPaid, int, 6);
  });

  it("problems", () => {
    expect(businessLoanProblem(base)).toBeNull();
    expect(businessLoanProblem({ ...base, amount: 0 })).toMatch(/amount/);
    expect(businessLoanProblem({ ...base, ratePct: -1 })).toMatch(/rate/);
    expect(businessLoanProblem({ ...base, years: 0 })).toMatch(/term/);
    expect(businessLoanProblem({ ...base, fee: 100000, feeType: "amount" })).toMatch(/fee/);
  });
});

describe("business loan calculator component", () => {
  function mount() {
    const { container } = render(<BusinessLoanCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $100,000 at 9% over 5 years", () => {
    const d = mount();
    expect(d.text("#payment")).toBe("$2,075.84");
    expect(d.text("#interest")).toBe("$24,550.13");
    expect(d.text("#total-cost")).toBe("$124,550.13");
    expect(d.q("#effective-rate")).toBeNull();
    expect(d.text("#schedule-table")).toContain("$8,327.02");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link with a 3% upfront fee", () => {
    window.history.replaceState({}, "", "/business/business-loan-calculator?fee=3");
    const d = mount();
    expect(d.text("#fee-amount")).toBe("$3,000.00");
    expect(d.text("#total-cost")).toBe("$127,550.13");
    expect(d.text("#effective-rate")).toBe("10.31%");
    // UK/EU APR: the same rate per payment compounded over 12 months.
    expect(d.text("#effective-rate-uk")).toBe(`${(((1 + 10.31 / 1200) ** 12 - 1) * 100).toFixed(2)}%`); // 10.81%
  });

  it("switching to months keeps the term", () => {
    const d = mount();
    act(() => {
      fireEvent.click(d.q('[data-mode="months"]')!);
    });
    expect((d.q("#term") as HTMLInputElement).value).toBe("60");
    expect(d.text("#payment")).toBe("$2,075.84");
  });

  it("zero amount shows a notice and dashes", () => {
    const d = mount();
    d.set("#amount", "0");
    expect(d.text("#payment")).toBe("-");
    expect(d.text("#problem")).toMatch(/amount/);
  });
});
