// Germany net salary 2026: formula checked against values worked out by hand
// from Section 32a EStG and the 2026 contribution rates, plus render tests.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import GermanyNetCalculator from "@/calculators/financial/germany-net-salary-calculator";
import {
  careEmployeeRate,
  churchRate,
  germanyNet,
  germanyProblem,
  incomeTax2026,
  PENSION_DEDUCTION_CAP,
  soli,
  type GermanyInput,
} from "@/formulas/germany-net-salary";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: GermanyInput = { gross: 50000, state: "be", church: false, children: 0, healthExtra: 2.9 };
const run = (o: Partial<GermanyInput> = {}) => germanyNet({ ...base, ...o });

afterEach(() => window.history.replaceState({}, "", "/"));

describe("income tax tariff 2026", () => {
  it("zone 1: nothing up to the basic allowance", () => {
    expect(incomeTax2026(0)).toBe(0);
    expect(incomeTax2026(12348)).toBe(0);
  });
  it("zone 2: 15,000", () => {
    // y = 0.2652; (914.51 x 0.2652 + 1,400) x 0.2652 = 435.598
    expect(incomeTax2026(15000)).toBe(435);
  });
  it("zone 3: 50,000 and 38,684", () => {
    // z = 3.2201; (173.10 z + 2,397) z + 1,034.87 = 10,548.33
    expect(incomeTax2026(50000)).toBe(10548);
    // z = 2.0885 gives 6,796.04
    expect(incomeTax2026(38684)).toBe(6796);
  });
  it("zones 4 and 5", () => {
    expect(incomeTax2026(100000)).toBe(30864); // 42,000 - 11,135.63
    expect(incomeTax2026(300000)).toBe(115529); // 135,000 - 19,470.38
  });
  it("rounds taxable income down to the euro first", () => {
    expect(incomeTax2026(50000.99)).toBe(incomeTax2026(50000));
  });
});

describe("solidarity surcharge and church tax", () => {
  it("exemption threshold and phase-in", () => {
    expect(soli(20350)).toBe(0);
    close(soli(21000), 650 * 0.119); // 77.35, below 5.5% of 21,000
    close(soli(40000), 2200); // full 5.5%
  });
  it("church tax rates by state", () => {
    expect(churchRate("by")).toBe(8);
    expect(churchRate("bw")).toBe(8);
    expect(churchRate("be")).toBe(9);
    expect(churchRate("sn")).toBe(9);
  });
});

describe("social insurance 2026", () => {
  it("care rates by children, and in Saxony", () => {
    expect([0, 1, 2, 3, 4, 5, 7].map((c) => careEmployeeRate(c, false))).toEqual([2.4, 1.8, 1.55, 1.3, 1.05, 0.8, 0.8]);
    expect([0, 1, 2, 5].map((c) => careEmployeeRate(c, true))).toEqual([2.9, 2.3, 2.05, 1.3]);
  });
  it("pension deduction cap is 24.7% of 124,800 rounded up", () => {
    expect(PENSION_DEDUCTION_CAP).toBe(30826);
  });
  it("contributions stop at the ceilings", () => {
    const r = run({ gross: 110000 });
    close(r.pension, 101400 * 0.093);
    close(r.unemployment, 101400 * 0.013);
    close(r.health, 69750 * 0.0875);
    close(r.care, 69750 * 0.024);
    close(r.social, 18525.525);
  });
});

describe("net salary", () => {
  it("50,000 in Berlin, no church, no children", () => {
    const r = run();
    close(r.pension, 4650);
    close(r.unemployment, 650);
    close(r.health, 4375);
    close(r.care, 1200);
    close(r.social, 10875);
    // 4,650 pension + (4,375 x 0.96 + 1,200) health and care
    close(r.deductibleProvisions, 10050);
    expect(r.taxableIncome).toBe(38684); // 50,000 - 1,230 - 36 - 10,050
    expect(r.incomeTax).toBe(6796);
    expect(r.soli).toBe(0);
    expect(r.churchTax).toBe(0);
    close(r.net, 32329);
  });
  it("church tax at 9% and 8%", () => {
    close(run({ church: true }).churchTax, 611.64);
    close(run({ church: true, state: "by" }).churchTax, 543.68);
  });
  it("problems", () => {
    expect(germanyProblem(-1, 2.9, 0)).toMatch(/salary/);
    expect(germanyProblem(50000, 11, 0)).toMatch(/additional rate/);
    expect(germanyProblem(50000, 2.9, 0)).toBeNull();
  });
});

describe("GermanyNetCalculator", () => {
  function mount() {
    const { container } = render(<GermanyNetCalculator />);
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

  it("shows the default result in euros", () => {
    const d = mount();
    expect(d.text("#net-month")).toBe("€2,694.08");
    expect(d.text("#net-year")).toBe("€32,329.00");
    expect(d.text("#social-year")).toBe("€10,875.00");
    expect(d.text("#row-tax")).toContain("€6,796.00");
    expect(d.q("#row-church")).toBeNull();
    expect(d.q("#low-pay-note")).toBeNull();
  });

  it("church tax follows the state", () => {
    const d = mount();
    d.click("#church");
    expect(d.text("#row-church")).toContain("€611.64");
    d.set("#state", "by");
    expect(d.text("#row-church")).toContain("€543.68");
  });

  it("invalid input shows a notice and dashes; low pay shows a note", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#net-month")).toBe("-");
    d.set("#salary", "20000");
    expect(d.q("#problem")).toBeNull();
    expect(d.q("#low-pay-note")).not.toBeNull();
  });
});
