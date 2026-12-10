// UK Capital Gains Tax calculator: formula checked against gov.uk's own worked
// examples and hand-worked values, plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/uk-capital-gains-tax-calculator";
import { ANNUAL_EXEMPT_AMOUNT, BASIC_RATE_BAND, cgtOnGain, cgtProblem, taxableIncomeFrom, ukCgt } from "@/formulas/uk-cgt";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);
const base = { cost: 20000, proceeds: 45000, income: 40000, costs: 0, lossesBroughtForward: 0 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("UK CGT formula (2026/27)", () => {
  it("rules from gov.uk", () => {
    expect(ANNUAL_EXEMPT_AMOUNT).toBe(3000);
    expect(BASIC_RATE_BAND).toBe(37700);
  });

  it("gov.uk example 1: taxable income 20,000, gains 12,600 -> 1,728", () => {
    // Income 32,570 less the 12,570 Personal Allowance = taxable income 20,000.
    expect(taxableIncomeFrom(32570)).toBe(20000);
    close(cgtOnGain(12600, 32570).tax, 1728);
  });

  it("gov.uk example 2: gains 52,600 -> 17,700 at 18% and 31,900 at 24% = 10,842", () => {
    const r = cgtOnGain(52600, 32570);
    close(r.atLower, 17700);
    close(r.atHigher, 31900);
    close(r.tax, 10842);
  });

  it("defaults: 25,000 gain on 40,000 income", () => {
    const r = ukCgt(base);
    close(r.gain, 25000);
    close(r.taxableGain, 22000);
    close(r.taxableIncome, 27430); // 40,000 - 12,570
    close(r.atLower, 10270); // 37,700 - 27,430
    close(r.atHigher, 11730);
    close(r.tax, 1848.6 + 2815.2);
    close(r.effectiveRate, (4663.8 / 25000) * 100);
    close(r.netProceeds, 45000 - 4663.8);
  });

  it("higher rate taxpayer pays 24% on all of it", () => {
    close(ukCgt({ ...base, cost: 15000, proceeds: 40000, income: 60000 }).tax, 22000 * 0.24);
  });

  it("costs reduce the gain", () => {
    const r = ukCgt({ ...base, costs: 5000 });
    close(r.gain, 20000);
    close(r.tax, 10270 * 0.18 + 6730 * 0.24);
  });

  it("earlier losses only bring the gain down to the allowance", () => {
    const r = ukCgt({ ...base, lossesBroughtForward: 30000 });
    close(r.lossesUsed, 22000);
    close(r.lossesLeft, 8000);
    close(r.tax, 0);
    const small = ukCgt({ ...base, lossesBroughtForward: 2000 });
    close(small.taxableGain, 20000);
    close(small.lossesLeft, 0);
  });

  it("gains under the allowance and losses pay nothing", () => {
    close(ukCgt({ ...base, proceeds: 22500 }).tax, 0);
    const loss = ukCgt({ ...base, proceeds: 15000, lossesBroughtForward: 1000 });
    close(loss.gain, -5000);
    close(loss.tax, 0);
    close(loss.lossesLeft, 1000);
    expect(loss.effectiveRate).toBe(0);
  });

  it("allowance tapers above 100,000 so taxable income rises faster", () => {
    expect(taxableIncomeFrom(110000)).toBe(110000 - (12570 - 5000));
    expect(taxableIncomeFrom(125140)).toBe(125140);
  });

  it("problems", () => {
    expect(cgtProblem({ ...base, proceeds: 0 })).toMatch(/sold/);
    expect(cgtProblem({ ...base, income: -1 })).toMatch(/income/);
    expect(cgtProblem(base)).toBeNull();
  });
});

describe("UK CGT calculator component", () => {
  function mount() {
    const { container } = render(<Calculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults in pounds", () => {
    const d = mount();
    expect(d.text("#cgt-tax")).toBe("£4,663.80");
    expect(d.text("#cgt-gain")).toBe("£25,000.00");
    expect(d.text("#cgt-taxable")).toBe("£22,000.00");
    expect(d.text("#cgt-lower")).toBe("£1,848.60");
    expect(d.text("#cgt-higher")).toBe("£2,815.20");
    expect(d.text("#cgt-rate")).toBe("18.66%");
    // Gain table: 100,000 at 40,000 income = 10,270 x 18% + 86,730 x 24% = 22,663.80
    expect(d.text("#gain-table")).toContain("£22,663.80");
  });

  it("a shared link with costs and losses", () => {
    window.history.replaceState({}, "", "/financial/uk-capital-gains-tax-calculator?paid=180000&sold=260000&income=35000&costs=12000");
    const d = mount();
    // gain 68,000; taxable 65,000; band left 37,700 - 22,430 = 15,270
    expect(d.text("#cgt-tax")).toBe("£14,683.80");
  });

  it("no sale price shows a notice and dashes", () => {
    const d = mount();
    d.set("#sold", "0");
    expect(d.text("#cgt-tax")).toBe("-");
    expect(d.text("#problem")).toMatch(/sold/);
  });
});
