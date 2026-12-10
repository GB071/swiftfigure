// EV vs petrol cost calculator: formula checked against hand-worked values,
// plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import EvCalculator from "@/calculators/financial/ev-vs-petrol-calculator";
import {
  costOverTime,
  evProblem,
  evRunningCost,
  evToKWhPer100,
  fuelFromLPer100,
  fuelToLPer100,
  MILE_KM,
  pricePerLiter,
  UK_GALLON_L,
  US_GALLON_L,
  type EvInput,
} from "@/formulas/ev-running-cost";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const uk: EvInput = { units: "uk", distance: 8000, fuelEfficiency: 45, fuelPrice: 1.4, evEfficiency: 3.5, homePrice: 0.25, homeShare: 100, publicPrice: 0.7, lossPercent: 10 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("EV running cost formula", () => {
  it("exact unit definitions and conversions", () => {
    expect(UK_GALLON_L).toBe(4.54609);
    expect(US_GALLON_L).toBe(3.785411784);
    expect(MILE_KM).toBe(1.609344);
    // 45 UK mpg: 100 x 4.54609 / (45 x 1.609344) = 6.2774 L/100 km
    close(fuelToLPer100(45, "uk"), 454.609 / 72.42048);
    // and in US mpg: 45 x 3.785411784 / 4.54609 = 37.4703
    close(fuelFromLPer100(fuelToLPer100(45, "uk"), "us"), (45 * 3.785411784) / 4.54609);
    close(evToKWhPer100(4, "uk"), 100 / 6.437376);
    close(pricePerLiter(3.785411784, "us"), 1);
    close(fuelToLPer100(6, "metric"), 6);
  });

  it("UK default: 8,000 miles, 45 mpg, 1.40/L vs 3.5 mi/kWh at 0.25", () => {
    const r = evRunningCost(uk);
    // 8000 / 45 gallons x 4.54609 L = 808.1938 L; x 1.40 = 1131.4711
    close(r.fuelLiters, (8000 / 45) * 4.54609);
    expect(r.fuelYear.toFixed(2)).toBe("1131.47");
    // 8000 / 3.5 = 2285.714 kWh; / 0.9 = 2539.683 kWh; x 0.25 = 634.9206
    close(r.boughtKWh, 8000 / 3.5 / 0.9);
    expect(r.evYear.toFixed(2)).toBe("634.92");
    expect(r.saving.toFixed(2)).toBe("496.55");
    close(r.evMonth, 634.920634 / 12, 4);
    close(r.fuelPerDistance, 1131.4711 / 8000, 6);
  });

  it("US gallons and metric", () => {
    // 12,000 / 30 = 400 gallons at $3.50 = $1,400
    close(evRunningCost({ ...uk, units: "us", distance: 12000, fuelEfficiency: 30, fuelPrice: 3.5 }).fuelYear, 1400);
    // 15,000 km at 6 L/100 km = 900 L at 1.75 = 1575; 17 kWh/100 km = 2550 kWh / 0.9 x 0.30 = 850
    const eu = evRunningCost({ ...uk, units: "metric", distance: 15000, fuelEfficiency: 6, fuelPrice: 1.75, evEfficiency: 17, homePrice: 0.3 });
    close(eu.fuelYear, 1575);
    close(eu.evYear, 850);
  });

  it("home and public charging mix, no losses", () => {
    // 1000 kWh, half at 0.20 and half at 0.60 -> average 0.40 -> 400
    const r = evRunningCost({ ...uk, distance: 3500, homePrice: 0.2, homeShare: 50, publicPrice: 0.6, lossPercent: 0 });
    close(r.boughtKWh, 1000);
    close(r.blendedPrice, 0.4);
    close(r.evYear, 400);
  });

  it("running totals and problems", () => {
    const rows = costOverTime(evRunningCost(uk), 10);
    expect(rows).toHaveLength(10);
    expect(rows[9].saving.toFixed(2)).toBe("4965.51");
    expect(evProblem({ ...uk, distance: 0 })).toMatch(/miles/);
    expect(evProblem({ ...uk, fuelEfficiency: 0 })).toMatch(/economy/);
    expect(evProblem({ ...uk, homeShare: 120 })).toMatch(/home charging/);
    expect(evProblem({ ...uk, lossPercent: 50 })).toMatch(/losses/);
    expect(evProblem(uk)).toBeNull();
  });
});

describe("EV vs petrol calculator component", () => {
  function mount() {
    const { container } = render(<EvCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { container, q, text, set };
  }

  it("defaults (UK units)", () => {
    const d = mount();
    expect(d.text("#saving-year")).toBe("$496.55");
    expect(d.text("#fuel-year")).toBe("$1,131.47");
    expect(d.text("#ev-year")).toBe("$634.92");
    expect(d.text("#fuel-per")).toBe("$0.14");
    expect(d.text("#ev-per")).toBe("$0.08");
    expect(d.text("#years-table")).toContain("$4,965.51");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("switching to km converts the car, so the result barely moves", () => {
    const d = mount();
    act(() => {
      fireEvent.click(d.container.querySelector('[data-mode="metric"]')!);
    });
    expect((d.q("#distance") as HTMLInputElement).value).toBe("12875");
    expect((d.q("#fuel") as HTMLInputElement).value).toBe("6.3");
    expect((d.q("#ev") as HTMLInputElement).value).toBe("17.8");
    expect(d.text("#saving-year")).toMatch(/^\$4\d\d\.\d\d$/);
  });

  it("a link with all public charging shows the extra cost", () => {
    window.history.replaceState({}, "", "/financial/ev-vs-petrol-calculator?share=0");
    const d = mount();
    // 2539.683 kWh x 0.70 = 1777.78; 1131.47 - 1777.78 = -646.31
    expect(d.text("#saving-year")).toBe("$646.31");
    expect(d.container.textContent).toContain("Extra cost a year");
  });

  it("zero distance shows a notice and dashes", () => {
    const d = mount();
    d.set("#distance", "0");
    expect(d.text("#saving-year")).toBe("-");
    expect(d.text("#problem")).toMatch(/miles/);
  });
});
