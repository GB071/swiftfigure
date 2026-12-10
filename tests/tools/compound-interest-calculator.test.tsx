// Compound interest: dividend yield (reinvested or paid out) and the
// year-by-year schedule. Expected values are worked out independently
// (closed forms or a month-by-month loop), not taken from the module.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import CompoundCalculator from "@/calculators/financial/compound-interest-calculator";
import { compoundInterest, compoundSchedule, compoundWithDividends, type DividendInput } from "@/formulas/savings";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: DividendInput = { mode: "lumpsum", principal: 10000, monthly: 0, ratePct: 5, years: 20, freq: 12, dividendPct: 3, reinvest: true };
const money = (s: string) => Number(s.replace(/[^0-9.-]/g, ""));

afterEach(() => window.history.replaceState({}, "", "/"));

describe("dividends", () => {
  it("a yield of 0 gives exactly the plain compound interest result", () => {
    for (const mode of ["lumpsum", "both"] as const)
      for (const freq of [1, 4, 12, 365])
        for (const reinvest of [true, false]) {
          const r = compoundWithDividends({ ...base, mode, monthly: 200, freq, years: 7.5, dividendPct: 0, reinvest });
          const plain = compoundInterest(mode, 10000, 200, 5, 7.5, freq);
          expect(r.total).toBe(plain.total);
          expect(r.deposited).toBe(plain.deposited);
          expect(r.dividends).toBe(0);
        }
  });

  it("reinvested: 10,000 at 5% + 3% yield, monthly, 20 years = 10,000 (1 + 0.08/12)^240", () => {
    const r = compoundWithDividends(base);
    close(r.total, 10000 * (1 + 0.08 / 12) ** 240, 4);
    expect(Math.round(r.total)).toBe(49268);
    expect(r.dividends).toBe(0);
  });

  it("paid out: balance grows at 5%, dividends = sum of balance x 0.25% each month", () => {
    const r = compoundWithDividends({ ...base, reinvest: false });
    const g = 1 + 0.05 / 12;
    close(r.total, 10000 * g ** 240, 4);
    // Geometric series: 25 x (g^240 - 1) / (g - 1).
    close(r.dividends, (25 * (g ** 240 - 1)) / (g - 1), 4);
    expect(Math.round(r.dividends)).toBe(10276);
  });

  it("paid out with monthly contributions matches a month-by-month loop", () => {
    const i: DividendInput = { ...base, mode: "both", monthly: 300, ratePct: 6, years: 15, dividendPct: 4, reinvest: false };
    let b = 10000;
    let lump = 10000;
    let paid = 0;
    for (let m = 0; m < 180; m++) {
      b += 300;
      paid += (b * 0.04) / 12;
      b *= 1 + 0.06 / 12;
      lump *= 1 + 0.06 / 12;
    }
    const r = compoundWithDividends(i);
    close(r.total, b, 4);
    close(r.dividends, paid, 4);
    expect(lump).toBeLessThan(b);
  });
});

describe("year-by-year schedule", () => {
  it("default 10,000 at 8% quarterly: year 1 ends at 10,000 x 1.02^4, year 10 at 1.02^40", () => {
    const rows = compoundSchedule({ ...base, ratePct: 8, years: 10, freq: 4, dividendPct: 0 });
    expect(rows).toHaveLength(10);
    close(rows[0].balance, 10000 * 1.02 ** 4, 6);
    expect(rows[0].paidIn).toBe(10000);
    close(rows[0].interest, 10000 * 1.02 ** 4 - 10000, 6);
    close(rows[9].balance, 10000 * 1.02 ** 40, 6);
    expect(rows[1].paidIn).toBe(0);
  });

  it("rows add up to the main result, also for a part year", () => {
    const i: DividendInput = { ...base, mode: "both", monthly: 250, years: 7.5, freq: 365, dividendPct: 2, reinvest: false };
    const rows = compoundSchedule(i);
    const r = compoundWithDividends(i);
    expect(rows).toHaveLength(8);
    close(rows[7].balance, r.total, 6);
    close(rows.reduce((s, x) => s + x.paidIn, 0), 10000 + 250 * 90, 6);
    close(rows.reduce((s, x) => s + x.interest, 0), r.interest, 6);
    close(rows.reduce((s, x) => s + x.dividends, 0), r.dividends, 6);
    // Year 1 of contributions: 12 months.
    expect(rows[0].paidIn).toBe(10000 + 250 * 12);
  });

  it("no rows for a zero period", () => {
    expect(compoundSchedule({ ...base, years: 0 })).toEqual([]);
  });
});

describe("compound interest calculator component", () => {
  function mount() {
    const { container } = render(<CompoundCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set, container };
  }

  it("default shows the year-by-year table ending at 22,080.40 and no dividends row", () => {
    const d = mount();
    expect(d.text("#fv")).toBe("$22,080.40");
    expect(d.container.querySelectorAll("#schedule tbody tr")).toHaveLength(10);
    expect(d.text("#schedule")).toContain("$22,080.40");
    expect(d.q("#dividends")).toBeNull();
    expect(d.q("section.calc-extra.embed-hide")).not.toBeNull();
  });

  it("a link with a dividend yield taken as cash", () => {
    window.history.replaceState({}, "", "/financial/compound-interest-calculator?rate=5&years=20&freq=12&dividend=3&reinvest=0");
    const d = mount();
    const g = 1 + 0.05 / 12;
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * g ** 240, 2);
    expect(money(d.text("#dividends"))).toBeCloseTo((25 * (g ** 240 - 1)) / (g - 1), 2);
  });

  it("switching to reinvest compounds the dividends", () => {
    window.history.replaceState({}, "", "/financial/compound-interest-calculator?rate=5&years=20&freq=12&dividend=3&reinvest=0");
    const d = mount();
    act(() => {
      fireEvent.click(d.q('[data-mode="reinvest"]')!);
    });
    expect(d.q("#dividends")).toBeNull();
    expect(money(d.text("#fv"))).toBeCloseTo(10000 * (1 + 0.08 / 12) ** 240, 2);
  });

  it("a negative yield shows a notice and dashes", () => {
    const d = mount();
    d.set("#dividend", "-1");
    expect(d.text("#fv")).toBe("-");
    expect(d.text("#problem")).toMatch(/negative/);
  });
});
