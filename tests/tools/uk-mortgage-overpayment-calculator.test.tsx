// UK Mortgage Overpayment Calculator: allowance, early repayment charge and
// reduce-term vs reduce-payment, checked against hand-worked values, plus a
// render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import UkCalculator from "@/calculators/financial/uk-mortgage-overpayment-calculator";
import { mortgageOverpayment, overpaymentMonths } from "@/formulas/mortgage-overpayment";

afterEach(() => window.history.replaceState({}, "", "/"));

function payment(P: number, ratePct: number, n: number) {
  const r = ratePct / 1200;
  return (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

const uk = { balance: 200000, ratePct: 4.5, years: 25, allowancePct: 10, ercPct: 2, ercYears: 2 };

describe("UK overpayment rules", () => {
  it("normal payment for GBP 200,000 at 4.5% over 25 years", () => {
    expect(mortgageOverpayment(uk).payment.toFixed(2)).toBe("1111.66");
  });

  it("a GBP 30,000 lump sum in year 1 is GBP 10,000 over a 10% allowance: 2% charge = GBP 200", () => {
    const r = mortgageOverpayment({ ...uk, lumpSum: 30000, lumpMonth: 1 });
    expect(r.yearly[0].allowance).toBeCloseTo(20000, 8);
    expect(r.yearly[0].overAllowance).toBeCloseTo(10000, 6);
    expect(r.yearly[0].erc).toBeCloseTo(200, 6);
    expect(r.erc).toBeCloseTo(200, 6);
    expect(r.yearsOverAllowance).toEqual([1]);
    expect(r.netSaving).toBeCloseTo(r.interestSaved - 200, 6);
  });

  it("exactly the allowance costs nothing; after the deal ends there is no charge", () => {
    expect(mortgageOverpayment({ ...uk, lumpSum: 20000, lumpMonth: 1 }).erc).toBeCloseTo(0, 6);
    const later = mortgageOverpayment({ ...uk, lumpSum: 30000, lumpMonth: 25 });
    expect(later.erc).toBe(0);
    expect(later.yearsOverAllowance).toEqual([]);
    expect(later.yearly[2].inDeal).toBe(false);
  });

  it("GBP 2,000 a month: year 1 is 24,000 against a 20,000 allowance (charge 80)", () => {
    const r = mortgageOverpayment({ ...uk, extraMonthly: 2000 });
    expect(r.yearly[0].overpaid).toBeCloseTo(24000, 8);
    expect(r.yearly[0].erc).toBeCloseTo(80, 6);
    // Year 2 allowance is 10% of the balance at the end of year 1.
    expect(r.yearly[1].allowance).toBeCloseTo(r.yearly[0].balance * 0.1, 6);
    expect(r.yearly[1].erc).toBeCloseTo((24000 - r.yearly[0].balance * 0.1) * 0.02, 6);
    expect(r.yearsOverAllowance).toEqual([1, 2]);
  });

  it("reduce the payment: recalculated over the months left, same end date", () => {
    const r = mortgageOverpayment({ ...uk, lumpSum: 10000, lumpMonth: 1, lumpEffect: "payment" });
    const pay = payment(200000, 4.5, 300);
    const after1 = 200000 * (1 + 4.5 / 1200) - pay - 10000;
    expect(r.newPayment).toBeCloseTo(payment(after1, 4.5, 299), 6);
    expect(r.months).toBe(300);
    expect(r.monthsSaved).toBe(0);
    expect(r.interestSaved).toBeGreaterThan(0);
    const term = mortgageOverpayment({ ...uk, lumpSum: 10000, lumpMonth: 1, lumpEffect: "term" });
    expect(term.newPayment).toBe(term.payment);
    expect(term.interestSaved).toBeGreaterThan(r.interestSaved);
    const months = overpaymentMonths({ ...uk, lumpSum: 10000, lumpMonth: 1, lumpEffect: "payment" });
    expect(months.at(-1)!.balance).toBeCloseTo(0, 6);
  });
});

describe("UK overpayment calculator component", () => {
  function mount() {
    const { container } = render(<UkCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    const click = (s: string) =>
      act(() => {
        fireEvent.click(q(s)!);
      });
    return { q, text, set, click };
  }

  it("defaults: GBP 200,000, 4.5%, 25 years, GBP 200 a month, no warning", () => {
    const d = mount();
    expect(d.text("#payment")).toBe("£1,111.66");
    expect(d.text("#headline")).toMatch(/^\d+ yr \d+ mo$/);
    expect(d.q("#allowance-warning")).toBeNull();
    expect(d.q("#over-time-chart")).not.toBeNull();
    expect(d.q("#year-table tbody")!.children.length).toBe(25);
  });

  it("lump sum, reduce the payment", () => {
    const d = mount();
    d.click('[data-mode="lump"]');
    d.click('[data-mode="payment"]');
    const pay = payment(200000, 4.5, 300);
    const after1 = 200000 * (1 + 4.5 / 1200) - pay - 10000;
    const expected = payment(after1, 4.5, 299);
    expect(d.text("#headline")).toBe("£" + expected.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  });

  it("a GBP 30,000 lump sum warns and shows the GBP 200 charge", () => {
    window.history.replaceState({}, "", "/financial/uk-mortgage-overpayment-calculator?type=lump&lump=30000");
    const d = mount();
    expect(d.text("#allowance-warning")).toContain("£10,000.00 over");
    expect(d.text("#allowance-warning")).toContain("£200.00");
    expect(d.text("#erc-total")).toBe("-£200.00");
  });

  it("zero years shows a notice and dashes", () => {
    const d = mount();
    d.set("#years", "0");
    expect(d.text("#headline")).toBe("-");
    expect(d.text("#problem")).toMatch(/time left/);
  });
});
