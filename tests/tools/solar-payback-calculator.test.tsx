// Solar payback calculator: formula checked against hand-worked values, plus
// a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import SolarCalculator from "@/calculators/financial/solar-payback-calculator";
import { estimateGeneration, paybackYears, solarPayback, solarProblem, solarSchedule, type SolarInput } from "@/formulas/solar";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: SolarInput = {
  systemCost: 12000,
  yearlyKwh: 7008,
  price: 0.25,
  selfUsePct: 50,
  exportPrice: 0.08,
  priceRisePct: 3,
  lossPct: 0.5,
  batteryCost: 0,
  batteryExtraPct: 0,
  grants: 0,
};
const flat = { ...base, priceRisePct: 0, lossPct: 0 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("solar formula", () => {
  it("generation estimate: 6 kW x 4 h x 365 x 0.8", () => {
    close(estimateGeneration(6, 4, 80), 7008);
  });

  it("first-year saving: 3504 x 0.25 + 3504 x 0.08", () => {
    const r = solarPayback(base);
    close(r.firstYearSaving, 876 + 280.32);
    close(r.rows[0].homeSaving, 876);
    close(r.rows[0].exportIncome, 280.32);
  });

  it("flat case: payback is cost / saving and 25 years is 25 x saving", () => {
    const r = solarPayback(flat);
    close(r.payback!, 12000 / 1156.32);
    expect(r.paybackYear).toBe(11);
    close(r.totalSavings, 25 * 1156.32);
    close(r.profit, 25 * 1156.32 - 12000);
    close(r.simpleReturn!, ((25 * 1156.32 - 12000) / 12000) * 100);
  });

  it("year 2 applies one year of price rise and output loss", () => {
    const y2 = solarSchedule(base)[1];
    const kwh = 7008 * 0.995;
    close(y2.kwh, kwh);
    close(y2.price, 0.25 * 1.03);
    close(y2.saving, kwh * 0.5 * 0.2575 + kwh * 0.5 * 0.08);
  });

  it("battery adds to cost and home share, capped at 100%", () => {
    const r = solarPayback({ ...flat, batteryCost: 4000, batteryExtraPct: 30 });
    close(r.netCost, 16000);
    close(r.firstYearSaving, 7008 * 0.8 * 0.25 + 7008 * 0.2 * 0.08);
    const capped = solarPayback({ ...flat, selfUsePct: 90, batteryExtraPct: 30 });
    close(capped.firstYearSaving, 7008 * 0.25);
  });

  it("grants reduce the cost; no payback within the period returns null", () => {
    close(solarPayback({ ...flat, grants: 2000 }).payback!, 10000 / 1156.32);
    const slow = solarPayback({ ...flat, systemCost: 40000 });
    expect(slow.payback).toBeNull();
    expect(slow.paybackYear).toBeNull();
    expect(paybackYears(solarSchedule(flat), 0)).toBe(0);
  });

  it("problems", () => {
    expect(solarProblem(base)).toBeNull();
    expect(solarProblem({ ...base, systemCost: 0 })).toMatch(/cost/);
    expect(solarProblem({ ...base, yearlyKwh: 0 })).toMatch(/generation/);
    expect(solarProblem({ ...base, price: 0 })).toMatch(/price/);
    expect(solarProblem({ ...base, selfUsePct: 120 })).toMatch(/home use/);
    expect(solarProblem({ ...base, grants: 12000 })).toMatch(/Grants/);
  });
});

describe("solar calculator component", () => {
  function mount() {
    const { container } = render(<SolarCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: $12,000, 6 kW, 4 sun hours, $0.25", () => {
    const d = mount();
    expect(d.text("#first-year")).toBe("$1,156.32");
    expect(d.text("#net-cost")).toBe("$12,000.00");
    expect(d.text("#payback")).toBe("9.6 years");
    expect(d.text("#payback-year")).toBe("Year 10");
    expect(d.q("#year-table tbody")!.children.length).toBe(25);
    expect(d.text("#year-table")).toContain("$1,156.32");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link with a known yearly kWh and no rise or loss", () => {
    window.history.replaceState({}, "", "/financial/solar-payback-calculator?mode=known&kwh=8000&rise=0&loss=0");
    const d = mount();
    // 4000 x 0.25 + 4000 x 0.08 = 1320; 12000 / 1320 = 9.09
    expect(d.text("#first-year")).toBe("$1,320.00");
    expect(d.text("#payback")).toBe("9.1 years");
    expect(d.text("#total-savings")).toBe("$33,000.00");
  });

  it("zero cost shows a notice and dashes", () => {
    const d = mount();
    d.set("#cost", "0");
    expect(d.text("#payback")).toBe("-");
    expect(d.text("#problem")).toMatch(/cost/);
  });
});
