// France net salary calculator: formula checked against hand-worked values
// (and the BOFiP worked example), plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/france-net-salary-calculator";
import {
  childShares,
  employeeContributions,
  expenseDeduction,
  franceNetSalary,
  incomeTax,
  netSalaryProblem,
  shares,
  taxPerShare,
  type NetSalaryInput,
} from "@/formulas/france-tax";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const base: NetSalaryInput = { gross: 35000, status: "single", children: 0, singleParent: true, partnerGross: 0, alsace: false };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("france contributions", () => {
  it("35,000 gross, below the ceiling", () => {
    const c = employeeContributions(35000);
    close(c.oldAge, 35000 * 0.073); // 6.90% + 0.40%
    close(c.pension, 35000 * 0.0315);
    close(c.ceg, 35000 * 0.0086);
    expect(c.cet).toBe(0);
    const csgBase = 35000 * 0.9825; // 34,387.50
    close(c.csgDeductible, csgBase * 0.068);
    close(c.csgNonDeductible, csgBase * 0.024);
    close(c.crds, csgBase * 0.005);
    close(c.total, 2555 + 1102.5 + 301 + 2338.35 + 825.3 + 171.9375);
    close(c.netTaxable, 35000 - (2555 + 1102.5 + 301 + 2338.35));
  });

  it("70,000 gross uses T2 and the CET", () => {
    const c = employeeContributions(70000);
    const t1 = 48060;
    const t2 = 70000 - 48060;
    close(c.oldAge, t1 * 0.069 + 70000 * 0.004);
    close(c.pension, t1 * 0.0315 + t2 * 0.0864);
    close(c.ceg, t1 * 0.0086 + t2 * 0.0108);
    close(c.cet, 70000 * 0.0014);
  });

  it("CSG abatement stops at 4 times the ceiling", () => {
    const c = employeeContributions(250000);
    const csgBase = 0.9825 * 192240 + (250000 - 192240);
    close(c.crds, csgBase * 0.005);
  });

  it("Alsace-Moselle adds 1.30% of gross", () => {
    close(employeeContributions(35000, true).total - employeeContributions(35000).total, 455);
  });
});

describe("france income tax", () => {
  it("scale per share", () => {
    expect(taxPerShare(11600)).toBe(0);
    close(taxPerShare(29579), (29579 - 11600) * 0.11);
    close(taxPerShare(42000), 17979 * 0.11 + (42000 - 29579) * 0.3);
  });

  it("10% deduction within its minimum and maximum", () => {
    close(expenseDeduction(28703.15), 2870.315);
    expect(expenseDeduction(3000)).toBe(509);
    expect(expenseDeduction(300)).toBe(300);
    expect(expenseDeduction(200000)).toBe(14555);
    expect(expenseDeduction(0)).toBe(0);
  });

  it("shares", () => {
    expect(childShares(1)).toBe(0.5);
    expect(childShares(3)).toBe(2);
    expect(shares("couple", 2, false)).toBe(3);
    expect(shares("single", 1, true)).toBe(2);
    expect(shares("single", 1, false)).toBe(1.5);
    expect(shares("couple", 4, false)).toBe(5);
  });

  it("BOFiP example: married, four children, 130,000 is capped to 14,366", () => {
    const t = incomeTax(130000, "couple", 4, false);
    expect(t.capped).toBe(true);
    close(t.tax, 25207.98 - 6 * 1807, 2);
  });

  it("single parent cap of 4,262 on the first child's share", () => {
    // taxable 100,000: one share 24,800.52; two shares 2 x 8,103.99 = 16,207.98
    const t = incomeTax(100000, "single", 1, true);
    expect(t.capped).toBe(true);
    close(t.tax, 24800.52 - 4262, 2);
  });

  it("décote for a single person", () => {
    const t = incomeTax(25832.835, "single", 0, false);
    const gross = (25832.835 - 11600) * 0.11;
    close(t.decote, 897 - 0.4525 * gross);
    close(t.tax, gross - (897 - 0.4525 * gross));
    expect(incomeTax(14000, "single", 0, false).tax).toBe(0);
  });
});

describe("france net salary", () => {
  it("default 35,000 single", () => {
    const r = franceNetSalary(base);
    close(r.netBeforeTax, 27705.9125);
    close(r.incomeTax, 1565.61185 - (897 - 0.4525 * 1565.61185), 4);
    expect(r.netAfterTax.toFixed(2)).toBe("26328.86");
  });

  it("couple: the household rate is applied to each salary", () => {
    const r = franceNetSalary({ ...base, gross: 45000, status: "couple", children: 1, partnerGross: 35000 });
    const p = employeeContributions(35000);
    const share = r.netTaxable / (r.netTaxable + p.netTaxable);
    close(r.incomeTax, r.householdTax.tax * share);
    // A partner's salary is ignored for a single filer.
    expect(franceNetSalary({ ...base, partnerGross: 50000 }).incomeTax).toBeCloseTo(franceNetSalary(base).incomeTax, 6);
  });

  it("problems", () => {
    expect(netSalaryProblem(-1, 0, 0)).toMatch(/salary/);
    expect(netSalaryProblem(30000, 1.5, 0)).toMatch(/children/);
    expect(netSalaryProblem(30000, 0, 0)).toBeNull();
  });
});

describe("france net salary component", () => {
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

  it("defaults: 35,000 single", () => {
    const d = mount();
    expect(d.text("#net-after-month")).toBe("€2,194.07");
    expect(d.text("#net-before-month")).toBe("€2,308.83");
    expect(d.text("#tax-year")).toBe("€1,377.05");
    expect(d.text("#effective-rate")).toBe("24.8%");
    expect(d.text("#salary-table")).toContain("€1,913");
  });

  it("a link for a couple with a child and two salaries", () => {
    window.history.replaceState({}, "", "/financial/france-net-salary-calculator?salary=45000&status=couple&children=1&partner=35000");
    const d = mount();
    expect(d.text("#net-after-month")).toBe("€2,813.56");
    expect(d.text("#shares")).toBe("2.5");
  });

  it("a negative salary shows a notice and dashes", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.text("#net-after-month")).toBe("-");
    expect(d.text("#problem")).toMatch(/salary/);
  });
});
