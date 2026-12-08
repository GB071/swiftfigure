// Mortgage calculator extras: home price and down payment, tax, insurance,
// PMI (US Homeowners Protection Act rules), HOA and extra monthly payments.
// The plain loan figures are covered by the parity tests in
// tests/parity/financial.test.tsx.
import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MortgageCalculator from "@/calculators/financial/mortgage-calculator";
import { amortizationSchedule, amortizingLoan } from "@/formulas/loan";
import { annualPropertyTax, downPaymentAmount, mortgage, repaymentMonths, yearsMonths, type MortgageInput } from "@/formulas/mortgage";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);

const DEFAULTS: MortgageInput = {
  loan: 360000,
  ratePct: 6.5,
  years: 30,
  homePrice: 400000,
  propertyTaxAnnual: 4000,
  insuranceAnnual: 1500,
  pmiRatePct: 0.5,
  pmiRule: "auto78",
  hoaMonthly: 0,
};

/* ------------------------------------------------------------ Formulas */

describe("mortgage formula", () => {
  it("down payment and property tax from a percentage or an amount", () => {
    close(downPaymentAmount("percent", 10, 400000), 40000);
    close(downPaymentAmount("amount", 25000, 400000), 25000);
    close(annualPropertyTax("percent", 1.2, 350000), 4200);
    close(annualPropertyTax("amount", 3600, 350000), 3600);
    close(annualPropertyTax("percent", -1, 350000), 0);
  });

  it("with no extra payment it reuses the loan.ts figures exactly", () => {
    for (const [P, rate, years] of [
      [360000, 6.5, 30],
      [150000, 0, 15],
      [18000, 6.25, 2.5],
    ]) {
      const r = mortgage({ loan: P, ratePct: rate, years, homePrice: P / 0.9 });
      const base = amortizingLoan(P, rate, years);
      expect(r.payment).toBe(base.payment);
      expect(r.interest).toBe(base.interest);
      expect(r.total).toBe(base.total);
      if (Number.isInteger(years)) {
        expect(r.yearly).toEqual(amortizationSchedule(P, rate, years));
      } else {
        // Fractional terms (fixed 2026-12-01): the table covers every payment,
        // including a partial final year, and ends at a zero balance.
        expect(r.yearly).toHaveLength(Math.ceil(years));
        expect(Math.round(r.yearly[r.yearly.length - 1].balance)).toBe(0);
      }
      expect(r.monthsSaved).toBe(0);
      expect(r.interestSaved).toBe(0);
    }
  });

  it("the month-by-month repayment agrees with the formula", () => {
    const months = repaymentMonths(360000, 6.5, 30);
    expect(months).toHaveLength(360);
    close(months.reduce((s, m) => s + m.principal, 0), 360000);
    close(months.reduce((s, m) => s + m.interest, 0), amortizingLoan(360000, 6.5, 30).interest, 4);
    expect(months[359].balance).toBe(0);
  });

  it("monthly breakdown adds up", () => {
    const r = mortgage(DEFAULTS);
    close(r.taxMonthly, 4000 / 12);
    close(r.insuranceMonthly, 125);
    close(r.pmiMonthly, 150);
    close(r.monthlyTotal, r.payment + 4000 / 12 + 125 + 150);
    close(r.monthlyTotalAfterPmi, r.monthlyTotal - 150);
    close(r.ltvPct, 90);
    expect(Math.round(r.payment)).toBe(2275);
    expect(Math.round(r.monthlyTotal)).toBe(2884);
  });

  it("HOA is added to the monthly total", () => {
    const a = mortgage(DEFAULTS);
    const b = mortgage({ ...DEFAULTS, hoaMonthly: 250 });
    close(b.monthlyTotal - a.monthlyTotal, 250);
  });

  it("no PMI at 80% loan-to-value or less", () => {
    expect(mortgage({ ...DEFAULTS, loan: 320000 }).pmiMonthly).toBe(0);
    expect(mortgage({ ...DEFAULTS, loan: 320000 }).pmiMonths).toBe(0);
    expect(mortgage({ ...DEFAULTS, loan: 320001 }).pmiMonthly).toBeGreaterThan(0);
  });

  it("automatic PMI ends when the original schedule reaches 78%", () => {
    const r = mortgage(DEFAULTS);
    const base = repaymentMonths(360000, 6.5, 30);
    const k = r.pmiMonths;
    expect(base[k - 1].balance).toBeLessThanOrEqual(0.78 * 400000);
    expect(base[k - 2].balance).toBeGreaterThan(0.78 * 400000);
    expect(r.monthsList[k - 1].pmi).toBe(150);
    expect(r.monthsList[k].pmi).toBe(0);
    close(r.pmiTotal, 150 * k);
    // Extra payments do not move the automatic date.
    expect(mortgage({ ...DEFAULTS, extraMonthly: 500 }).pmiMonths).toBe(k);
  });

  it("PMI on request at 80% counts actual payments", () => {
    const plain = mortgage({ ...DEFAULTS, pmiRule: "request80" });
    const base = repaymentMonths(360000, 6.5, 30);
    expect(base[plain.pmiMonths - 1].balance).toBeLessThanOrEqual(320000);
    expect(base[plain.pmiMonths - 2].balance).toBeGreaterThan(320000);
    const extra = mortgage({ ...DEFAULTS, pmiRule: "request80", extraMonthly: 200 });
    const actual = repaymentMonths(360000, 6.5, 30, 200);
    expect(extra.pmiMonths).toBeLessThan(plain.pmiMonths);
    expect(actual[extra.pmiMonths - 1].balance).toBeLessThanOrEqual(320000);
    expect(actual[extra.pmiMonths - 2].balance).toBeGreaterThan(320000);
    expect(plain.pmiMonths).toBeLessThan(mortgage(DEFAULTS).pmiMonths);
  });

  it("PMI always ends at the midpoint of the term", () => {
    // At 15% the balance falls so slowly that 78% comes after year 15.
    const inp = { ...DEFAULTS, ratePct: 15, loan: 388000 };
    const base = repaymentMonths(388000, 15, 30);
    expect(base[179].balance).toBeGreaterThan(0.78 * 400000);
    expect(mortgage(inp).pmiMonths).toBe(180);
  });

  it("extra payments shorten the loan and cut interest", () => {
    const r = mortgage({ ...DEFAULTS, extraMonthly: 200 });
    expect(r.baseMonths).toBe(360);
    expect(r.months).toBe(287);
    expect(r.monthsSaved).toBe(73);
    expect(Math.round(r.interestSaved)).toBe(108917);
    close(r.total, 360000 + r.interest);
    close(r.monthsList.reduce((s, m) => s + m.principal, 0), 360000);
    close(r.yearly.reduce((s, y) => s + y.principalPaid, 0), 360000);
    expect(r.yearly).toHaveLength(24);
    expect(r.yearly[23].balance).toBe(0);
    // Every month except the last pays the full P&I plus the extra.
    for (const m of r.monthsList.slice(0, -1)) close(m.principal + m.interest, r.payment + 200);
  });

  it("an extra payment larger than the balance pays the loan off in one month", () => {
    const r = mortgage({ loan: 1000, ratePct: 5, years: 10, homePrice: 2000, extraMonthly: 5000 });
    expect(r.months).toBe(1);
    close(r.interest, 1000 * (5 / 1200));
  });

  it("zero or empty inputs give an empty schedule rather than NaN", () => {
    for (const inp of [
      { loan: 0, ratePct: 6, years: 30, homePrice: 0 },
      { loan: 100000, ratePct: 6, years: 0, homePrice: 200000, extraMonthly: 100 },
    ]) {
      const r = mortgage(inp);
      expect(r.months).toBe(0);
      expect(Number.isFinite(r.monthlyTotal)).toBe(true);
      expect(r.pmiMonths).toBe(0);
    }
  });

  it("yearsMonths", () => {
    expect(yearsMonths(287)).toEqual({ years: 23, months: 11 });
    expect(yearsMonths(360)).toEqual({ years: 30, months: 0 });
  });
});

/* ---------------------------------------------------------- Component */

function mount() {
  const { container } = render(<MortgageCalculator />);
  const q = (s: string) => container.querySelector(s) as HTMLElement | null;
  const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
  const value = (s: string) => (q(s) as HTMLInputElement).value;
  const set = (s: string, v: string) =>
    act(() => {
      fireEvent.change(q(s)!, { target: { value: v } });
    });
  const click = (s: string) =>
    act(() => {
      fireEvent.click(q(s)!);
    });
  return { q, text, value, set, click };
}

describe("MortgageCalculator extras", () => {
  it("shows the default full payment and breakdown", () => {
    const d = mount();
    expect(d.value("#home-price")).toBe("400000");
    expect(d.value("#down")).toBe("10");
    expect(d.value("#amount")).toBe("360000");
    expect(d.text("#monthly-total")).toBe("$2,883.78");
    expect(d.text("#emi")).toBe("$2,275.44");
    expect(d.text("#tax-monthly")).toBe("$333.33");
    expect(d.text("#insurance-monthly")).toBe("$125.00");
    expect(d.text("#pmi-monthly")).toBe("$150.00");
    expect(d.text("#pmi-total")).toBe("$16,350.00");
    expect(d.text("#pmi-note")).toContain("109 payments");
    expect(d.text("#pmi-note")).toContain("$2,733.78");
    expect(d.text("#interest")).toBe("$459,160.16");
    expect(d.text("#payoff")).toMatch(/^30 yr/);
    expect(d.q("#hoa-monthly")).toBeNull();
    expect(d.q("#interest-saved")).toBeNull();
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(30);
  });

  it("links home price, down payment and loan amount", () => {
    const d = mount();
    d.set("#home-price", "500000");
    expect(d.value("#amount")).toBe("450000");
    d.set("#down", "20");
    expect(d.value("#amount")).toBe("400000");
    expect(d.q("#pmi-total")).toBeNull();
    // Typing the loan keeps the down payment percentage and moves the price.
    d.set("#amount", "300000");
    expect(d.value("#home-price")).toBe("375000");
    expect(d.value("#down")).toBe("20");
    // Switch the down payment to an amount: same money.
    d.click('[data-mode="amount"]');
    expect(d.value("#down")).toBe("75000");
    d.set("#down", "25000");
    expect(d.value("#amount")).toBe("350000");
    d.set("#amount", "400000");
    expect(d.value("#home-price")).toBe("425000");
  });

  it("warns when the down payment is more than the price", () => {
    const d = mount();
    expect(d.q("#down-problem")).toBeNull();
    d.set("#down", "120");
    expect(d.q("#down-problem")).not.toBeNull();
    expect(d.value("#amount")).toBe("0");
  });

  it("adds HOA and can switch the costs off", () => {
    const d = mount();
    d.set("#hoa", "250");
    expect(d.text("#hoa-monthly")).toBe("$250.00");
    expect(d.text("#monthly-total")).toBe("$3,133.78");
    d.click("#use-costs");
    expect(d.text("#monthly-total")).toBe("$2,275.44");
    expect(d.q("#tax-monthly")).toBeNull();
    expect(d.q("#pmi-total")).toBeNull();
  });

  it("property tax as a yearly amount", () => {
    const d = mount();
    d.click('[aria-label="Property tax as"] [data-mode="amount"]');
    expect(d.value("#property-tax")).toBe("4000");
    d.set("#property-tax", "6000");
    expect(d.text("#tax-monthly")).toBe("$500.00");
  });

  it("PMI on request with an extra payment", () => {
    const d = mount();
    d.click("#use-extra");
    d.set("#extra", "200");
    expect(d.text("#pmi-total")).toBe("$16,350.00");
    d.set("#pmi-rule", "request80");
    expect(d.text("#pmi-total")).toBe("$9,600.00");
  });

  it("an extra payment shows time and interest saved and shortens the schedule", () => {
    const d = mount();
    d.click("#use-extra");
    d.set("#extra", "200");
    expect(d.text("#time-saved")).toBe("6 yr 1 mo");
    expect(d.text("#interest-saved")).toBe("$108,916.85");
    expect(d.text("#interest")).toBe("$350,243.31");
    expect(d.text("#payoff")).toMatch(/^23 yr 11 mo/);
    expect(d.text("#monthly-with-extra")).toBe("$3,083.78");
    expect(d.text("#emi")).toBe("$2,275.44");
    const rows = d.q("#schedule")!.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(24);
    expect(rows[9].textContent).toContain("$271,513");
    expect(d.text("#schedule-note")).toContain("287 payments instead of 360");
  });
});
