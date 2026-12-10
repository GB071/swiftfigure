// Canada take-home pay (2026): formula checked against hand-worked values
// from the CRA rates (see src/formulas/canada-tax.ts), plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/canada-take-home-pay-calculator";
import {
  bracketTax,
  canadaProblem,
  canadaTakeHome,
  cpp2Contribution,
  cppContribution,
  eiPremium,
  federalBpa,
  FEDERAL_BRACKETS,
  ontarioHealthPremium,
  ontarioSurtax,
  type Province,
} from "@/formulas/canada-tax";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const run = (gross: number, province: Province = "on", rrsp = 0) => canadaTakeHome({ gross, province, rrsp });

afterEach(() => window.history.replaceState({}, "", "/"));

describe("CPP, CPP2 and EI 2026", () => {
  it("CPP 5.95% between 3,500 and 74,600, max 4,230.45", () => {
    close(cppContribution(60000), 56500 * 0.0595);
    close(cppContribution(74600), 4230.45);
    close(cppContribution(200000), 4230.45);
    expect(cppContribution(3000)).toBe(0);
  });
  it("CPP2 4% between 74,600 and 85,000, max 416", () => {
    expect(cpp2Contribution(74600)).toBe(0);
    close(cpp2Contribution(75000), 16);
    close(cpp2Contribution(85000), 416);
    close(cpp2Contribution(300000), 416);
  });
  it("EI 1.63% up to 68,900, max 1,123.07", () => {
    close(eiPremium(60000), 978);
    close(eiPremium(68900), 1123.07);
    close(eiPremium(100000), 1123.07);
  });
});

describe("federal tax 2026", () => {
  it("14% / 20.5% / 26% / 29% / 33% brackets", () => {
    close(bracketTax(58523, FEDERAL_BRACKETS), 58523 * 0.14);
    close(bracketTax(100000, FEDERAL_BRACKETS), 58523 * 0.14 + 41477 * 0.205);
    close(bracketTax(300000, FEDERAL_BRACKETS), 58523 * 0.14 + 58522 * 0.205 + 64395 * 0.26 + 77042 * 0.29 + 41518 * 0.33);
  });
  it("basic personal amount 16,452 falling to 14,829", () => {
    expect(federalBpa(100000)).toBe(16452);
    expect(federalBpa(300000)).toBe(14829);
    close(federalBpa((181440 + 258482) / 2), (16452 + 14829) / 2);
  });
});

describe("Ontario rules", () => {
  it("health premium steps", () => {
    expect(ontarioHealthPremium(20000)).toBe(0);
    close(ontarioHealthPremium(24785), 287.1);
    expect(ontarioHealthPremium(59435)).toBe(600);
    expect(ontarioHealthPremium(74273)).toBe(750);
    expect(ontarioHealthPremium(500000)).toBe(900);
  });
  it("surtax 20% over 5,818 plus 36% over 7,446", () => {
    expect(ontarioSurtax(5000)).toBe(0);
    close(ontarioSurtax(10000), 0.2 * 4182 + 0.36 * 2554);
  });
});

describe("take-home pay", () => {
  it("default: 60,000 in Ontario", () => {
    const r = run(60000);
    // Enhanced CPP (1/5.95) is deducted from income; the base part is a credit.
    close(r.taxableIncome, 60000 - (56500 * 0.0595) / 5.95);
    close(r.federalCredits, 0.14 * (16452 + 56500 * 0.0495 + 978 + 1501));
    expect(r.federalTax.toFixed(2)).toBe("5338.29");
    expect(r.provincial.healthPremium).toBe(600);
    expect(r.provincialTax.toFixed(2)).toBe("2982.20");
    expect(r.takeHome.toFixed(2)).toBe("47339.75");
    expect(r.marginalTotal).toBe(35.7);
  });

  it("worked example: Ontario 75,000 with 5,000 RRSP", () => {
    const r = run(75000, "on", 5000);
    expect(r.taxableIncome.toFixed(2)).toBe("69273.00");
    expect(r.federalTax.toFixed(2)).toBe("7233.60");
    expect(r.provincialTax.toFixed(2)).toBe("3838.56");
    expect(r.takeHome.toFixed(2)).toBe("53558.33");
    expect((run(75000).incomeTax - r.incomeTax).toFixed(2)).toBe("1632.50");
  });

  it("province comparison at 100,000", () => {
    expect(run(100000, "on").takeHome.toFixed(2)).toBe("74206.13");
    expect(run(100000, "bc").takeHome.toFixed(2)).toBe("75548.89");
    expect(run(100000, "ab").takeHome.toFixed(2)).toBe("74458.50");
  });

  it("low-income reductions", () => {
    const on = run(25000, "on");
    close(on.provincial.reduction, 600 - on.provincial.basic);
    expect(on.provincial.reduction.toFixed(2)).toBe("78.63");
    const bc = run(30000, "bc");
    close(bc.provincial.reduction, 575 - 0.0356 * (bc.taxableIncome - 25570));
    expect(bc.provincialTax.toFixed(2)).toBe("318.02");
    expect(run(25000, "bc").provincialTax).toBe(0);
    for (const p of ["on", "bc", "ab"] as Province[]) expect(run(20000, p).takeHome.toFixed(2)).toBe("18588.76");
    expect(run(15000, "ab").incomeTax).toBe(0);
  });

  it("top marginal rates", () => {
    expect(run(300000, "on").marginalTotal).toBe(53.5);
    expect(run(300000, "bc").marginalTotal).toBe(53.5);
    expect(run(300000, "ab").marginalTotal).toBe(47);
  });

  it("rejects invalid input", () => {
    expect(canadaProblem(-1, 0)).toMatch(/salary/);
    expect(canadaProblem(NaN, 0)).toMatch(/salary/);
    expect(canadaProblem(50000, -1)).toMatch(/RRSP/);
    expect(canadaProblem(50000, 60000)).toMatch(/RRSP/);
    expect(canadaProblem(0, 0)).toBeNull();
    expect(run(0).effectiveRate).toBe(0);
    expect(run(0).takeHome).toBe(0);
  });
});

describe("Canada take-home pay component", () => {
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

  it("defaults: 60,000 in Ontario", () => {
    const d = mount();
    expect(d.text("#net-month")).toBe("$3,944.98");
    expect(d.text("#net-year")).toBe("$47,339.75");
    expect(d.text("#net-biweekly")).toBe("$1,820.76");
    expect(d.text("#federal-tax")).toBe("$5,338.29");
    expect(d.text("#provincial-tax")).toBe("$2,982.20");
    expect(d.text("#effective-rate")).toBe("21.1%");
    expect(d.text("#marginal-rate")).toBe("35.7%");
    expect(d.text("#compare-bc")).toContain("$47,934.78");
    expect(d.text("#ontario-parts")).toContain("$600.00");
    expect(d.q("#row-rrsp")).toBeNull();
  });

  it("province and RRSP from a share link", () => {
    window.history.replaceState({}, "", "/financial/canada-take-home-pay-calculator?salary=75000&rrsp=5000");
    const d = mount();
    expect(d.text("#net-year")).toBe("$53,558.33");
    expect(d.text("#row-rrsp")).toContain("$5,000.00");
    expect(d.text("#row-cpp2")).toContain("$16.00");
  });

  it("British Columbia from a share link", () => {
    window.history.replaceState({}, "", "/financial/canada-take-home-pay-calculator?salary=30000&province=bc");
    const d = mount();
    expect(d.text("#provincial-tax")).toBe("$318.02");
    expect(d.text("#bc-parts")).toContain("$426.73");
    expect(d.q("#ontario-parts")).toBeNull();
  });

  it("negative salary shows a notice and dashes", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.text("#net-month")).toBe("-");
    expect(d.text("#problem")).toMatch(/salary/);
  });
});
