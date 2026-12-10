// Heat pump vs gas boiler calculator: formula checked against hand-worked
// values, plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HeatPumpCalculator from "@/calculators/financial/heat-pump-calculator";
import { heatPump, heatPumpOverTime, heatPumpProblem, type HeatPumpInput } from "@/formulas/heat-pump";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: HeatPumpInput = {
  gasKwh: 12000,
  gasPrice: 0.1096,
  electricityPrice: 0.3269,
  boilerEfficiency: 85,
  scop: 3,
  disconnectGas: false,
  gasStandingPerDay: 0.2965,
  installCost: 0,
  grant: 0,
};

afterEach(() => window.history.replaceState({}, "", "/"));

describe("heat pump formula", () => {
  it("12,000 kWh gas, 85% boiler, SCOP 3", () => {
    const r = heatPump(base);
    close(r.heatKwh, 10200); // 12000 x 0.85
    close(r.heatPumpKwh, 3400); // 10200 / 3
    close(r.costNow, 1315.2); // 12000 x 0.1096
    close(r.costHeatPump, 1111.46); // 3400 x 0.3269
    close(r.saving, 203.74);
    close(r.breakEvenElectricity, 1315.2 / 3400);
    expect(r.payback).toBeNull();
  });

  it("disconnecting the gas adds a year of standing charge", () => {
    const r = heatPump({ ...base, disconnectGas: true });
    close(r.standingSaved, 108.2225); // 0.2965 x 365
    close(r.saving, 311.9625);
  });

  it("payback after a grant", () => {
    const r = heatPump({ ...base, scop: 3.5, disconnectGas: true, installCost: 13000, grant: 7500 });
    close(r.netInstall, 5500);
    close(r.costHeatPump, (10200 / 3.5) * 0.3269); // 952.68
    close(r.payback!, 5500 / (1423.4225 - 952.68), 4); // 11.684
    expect(heatPump({ ...base, scop: 2, installCost: 5000 }).payback).toBeNull(); // costs more
    expect(heatPump({ ...base, installCost: 5000, grant: 7500 }).netInstall).toBe(0);
  });

  it("cumulative totals start with the net installation cost", () => {
    const rows = heatPumpOverTime({ ...base, installCost: 13000, grant: 7500 });
    expect(rows).toHaveLength(16);
    close(rows[0].heatPump, 5500);
    close(rows[0].boiler, 0);
    close(rows[15].boiler, 1315.2 * 15);
    close(rows[15].heatPump, 5500 + 1111.46 * 15);
  });

  it("problems", () => {
    expect(heatPumpProblem(base)).toBeNull();
    expect(heatPumpProblem({ ...base, gasKwh: 0 })).toMatch(/gas you use/);
    expect(heatPumpProblem({ ...base, electricityPrice: 0 })).toMatch(/electricity/);
    expect(heatPumpProblem({ ...base, boilerEfficiency: 120 })).toMatch(/efficiency/);
    expect(heatPumpProblem({ ...base, scop: 0 })).toMatch(/SCOP/);
    expect(heatPumpProblem({ ...base, grant: -1 })).toMatch(/negative/);
  });
});

describe("heat pump calculator component", () => {
  function mount() {
    const { container } = render(<HeatPumpCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set, container };
  }

  it("defaults", () => {
    const d = mount();
    expect(d.text("#saving")).toBe("$203.74");
    expect(d.text("#cost-now")).toBe("$1,315.20");
    expect(d.text("#cost-heat-pump")).toBe("$1,111.46");
    expect(d.text("#heat-pump-kwh")).toBe("3,400 kWh");
    expect(d.q("#payback")).toBeNull();
    // Year 15: 15 x 1315.20 = 19,728.00 and 15 x 1111.46 = 16,671.90
    expect(d.text("#year-table")).toContain("$19,728.00");
    expect(d.text("#year-table")).toContain("$16,671.90");
    expect(d.q("#over-time-chart")).not.toBeNull();
  });

  it("a link with gas disconnected, a quote and a grant", () => {
    window.history.replaceState({}, "", "/financial/heat-pump-calculator?scop=3.5&disconnect=1&install=13000&grant=7500");
    const d = mount();
    expect(d.text("#saving")).toBe("$470.74");
    expect(d.text("#standing-saved")).toBe("$108.22");
    expect(d.text("#net-install")).toBe("$5,500.00");
    expect(d.text("#payback")).toBe("11.7 years");
  });

  it("a low SCOP shows the extra cost", () => {
    window.history.replaceState({}, "", "/financial/heat-pump-calculator?scop=2");
    const d = mount();
    expect(d.container.textContent).toContain("Extra yearly cost with a heat pump");
    expect(d.text("#saving")).toBe("$351.99"); // 5100 x 0.3269 - 1315.20
  });

  it("zero gas use shows a notice and dashes", () => {
    const d = mount();
    d.set("#gas", "0");
    expect(d.text("#saving")).toBe("-");
    expect(d.text("#problem")).toMatch(/gas you use/);
    expect(d.q("#year-table")).toBeNull();
  });
});
