// UK mortgage calculator: formula checked against closed-form values worked
// out here (not taken from the module), plus render tests of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import UkMortgageCalculator from "@/calculators/financial/uk-mortgage-calculator";
import { depositAmount, ukMortgage, ukMortgageProblem, type UkMortgageInput } from "@/formulas/uk-mortgage";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

// Independent closed forms.
const pmt = (p: number, annualPct: number, n: number) => {
  const r = annualPct / 1200;
  return r === 0 ? p / n : (p * r) / (1 - Math.pow(1 + r, -n));
};
const balanceAfter = (p: number, annualPct: number, n: number, k: number) => {
  const r = annualPct / 1200;
  const a = pmt(p, annualPct, n);
  return p * Math.pow(1 + r, k) - (a * (Math.pow(1 + r, k) - 1)) / r;
};

const base: UkMortgageInput = {
  price: 300000,
  deposit: 30000,
  ratePct: 4.5,
  revertRatePct: 7.5,
  dealYears: 5,
  years: 25,
  type: "repayment",
  fee: 0,
  feeMode: "add",
};

afterEach(() => window.history.replaceState({}, "", "/"));

describe("UK mortgage formula", () => {
  it("deposit from percent or amount", () => {
    close(depositAmount("percent", 10, 300000), 30000);
    close(depositAmount("amount", 45000, 300000), 45000);
  });

  it("no deal: plain amortization at one rate", () => {
    const r = ukMortgage({ ...base, dealYears: 0 });
    close(r.paymentDeal, pmt(270000, 4.5, 300));
    expect(r.paymentDeal.toFixed(2)).toBe("1500.75");
    expect(r.hasRevert).toBe(false);
    close(r.paymentAfter, r.paymentDeal);
    close(r.interest, pmt(270000, 4.5, 300) * 300 - 270000, 4);
    close(r.ltvPct, 90);
    close(r.owedAtEnd, 0);
  });

  it("5-year deal then revert rate: payment recalculated on the balance and months left", () => {
    const r = ukMortgage(base);
    const a1 = pmt(270000, 4.5, 300);
    const b60 = balanceAfter(270000, 4.5, 300, 60);
    const a2 = pmt(b60, 7.5, 240);
    close(r.paymentDeal, a1);
    close(r.balanceAtDealEnd, b60, 4);
    close(r.paymentAfter, a2, 4);
    // Total interest: payments minus the loan.
    close(r.interest, a1 * 60 + a2 * 240 - 270000, 3);
    close(r.totalPaid, a1 * 60 + a2 * 240, 3);
    expect(r.yearly).toHaveLength(25);
    close(r.yearly[24].balance, 0);
  });

  it("interest-only: interest each month, the loan still owed at the end", () => {
    const r = ukMortgage({ ...base, type: "interest-only" });
    close(r.paymentDeal, (270000 * 0.045) / 12); // 1012.50
    close(r.paymentAfter, (270000 * 0.075) / 12); // 1687.50
    close(r.owedAtEnd, 270000);
    close(r.interest, 1012.5 * 60 + 1687.5 * 240);
    close(r.totalPaid, 1012.5 * 60 + 1687.5 * 240 + 270000);
  });

  it("arrangement fee added to the loan or paid upfront", () => {
    const added = ukMortgage({ ...base, dealYears: 0, fee: 999, feeMode: "add" });
    close(added.loan, 270999);
    close(added.paymentDeal, pmt(270999, 4.5, 300));
    close(added.ltvPct, 90); // LTV on the borrowing before the fee
    const up = ukMortgage({ ...base, dealYears: 0, fee: 999, feeMode: "upfront" });
    close(up.loan, 270000);
    close(up.totalPaid, pmt(270000, 4.5, 300) * 300 + 999, 4);
  });

  it("deal as long as the term means one rate", () => {
    const r = ukMortgage({ ...base, years: 2, dealYears: 5 });
    expect(r.hasRevert).toBe(false);
    close(r.paymentDeal, pmt(270000, 4.5, 24));
  });

  it("problems", () => {
    expect(ukMortgageProblem(base)).toBeNull();
    expect(ukMortgageProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(ukMortgageProblem({ ...base, deposit: 300000 })).toMatch(/deposit/i);
    expect(ukMortgageProblem({ ...base, years: 41 })).toMatch(/term/);
    expect(ukMortgageProblem({ ...base, years: 0 })).toMatch(/term/);
  });
});

describe("UK mortgage calculator component", () => {
  function mount() {
    const { container } = render(<UkMortgageCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: £300,000, 10% deposit, 25 years, 5-year fix at 4.5% then 7.5%", () => {
    const d = mount();
    expect(d.text("#monthly-payment")).toBe("£1,500.75");
    expect(d.text("#payment-after")).toBe(`£${pmt(balanceAfter(270000, 4.5, 300, 60), 7.5, 240).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
    expect(d.text("#loan-amount")).toBe("£270,000.00");
    expect(d.text("#ltv")).toBe("90%");
    expect(d.q("#schedule tbody")!.children).toHaveLength(25);
    expect(d.q("#over-time-chart")).not.toBeNull();
    // Pounds fixed: no currency picker.
    expect(d.q(".currency-picker-wrap")).toBeNull();
  });

  it("a link with interest-only and no deal", () => {
    window.history.replaceState({}, "", "/financial/uk-mortgage-calculator?type=interest-only&deal=0");
    const d = mount();
    expect(d.text("#monthly-payment")).toBe("£1,012.50");
    expect(d.text("#owed-at-end")).toBe("£270,000.00");
    expect(d.q("#payment-after")).toBeNull();
  });

  it("a deposit of the whole price shows a notice and dashes", () => {
    const d = mount();
    d.set("#deposit", "100");
    expect(d.text("#monthly-payment")).toBe("-");
    expect(d.text("#problem")).toMatch(/deposit/i);
  });
});
