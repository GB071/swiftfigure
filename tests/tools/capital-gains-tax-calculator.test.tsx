// US capital gains tax calculator: formula checked against hand-worked 2026
// figures (Rev. Proc. 2025-32), plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/capital-gains-tax-calculator";
import { capitalGainsTax, cgtProblem, LT_BREAKPOINTS, type CgtInput } from "@/formulas/capital-gains-us";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);
const base: CgtInput = { cost: 20000, sale: 50000, longTerm: true, status: "single", otherIncome: 60000 };

afterEach(() => window.history.replaceState({}, "", "/"));

describe("capital gains formula", () => {
  it("2026 breakpoints from Rev. Proc. 2025-32 s. 4.03", () => {
    expect(LT_BREAKPOINTS.single).toEqual({ zeroTop: 49450, fifteenTop: 545500 });
    expect(LT_BREAKPOINTS.mfj).toEqual({ zeroTop: 98900, fifteenTop: 613700 });
    expect(LT_BREAKPOINTS.hoh).toEqual({ zeroTop: 66200, fifteenTop: 579600 });
  });

  it("long-term gain stacks on ordinary income", () => {
    // 60,000 - 16,100 = 43,900 ordinary. 0% up to 49,450: 5,550 free.
    // 30,000 - 5,550 = 24,450 at 15% = 3,667.50.
    const r = capitalGainsTax(base);
    close(r.ordinaryTaxable, 43900);
    close(r.totalTaxable, 73900);
    close(r.tax, 3667.5);
    close(r.effectiveRate!, (3667.5 / 30000) * 100);
    close(r.afterTax, 50000 - 3667.5);
    expect(r.slices.map((s) => [s.rate, s.amount])).toEqual([
      [0, 5550],
      [0.15, 24450],
    ]);
  });

  it("short-term gain is taxed at ordinary rates", () => {
    // 43,900 to 50,400 at 12% = 780; 50,400 to 73,900 at 22% = 5,170.
    close(capitalGainsTax({ ...base, longTerm: false }).tax, 5950);
  });

  it("20% band for high incomes", () => {
    // ordinary 483,900; 15% to 545,500 = 61,600 x 0.15 = 9,240; 138,400 x 0.2 = 27,680.
    close(capitalGainsTax({ cost: 0, sale: 200000, longTerm: true, status: "single", otherIncome: 500000 }).tax, 36920);
  });

  it("deduction larger than other income shelters the gain", () => {
    // mfj, other 10,000 < 32,200; taxable = 10,000 + 100,000 - 32,200 = 77,800, all under 98,900.
    const r = capitalGainsTax({ cost: 0, sale: 100000, longTerm: true, status: "mfj", otherIncome: 10000 });
    close(r.totalTaxable, 77800);
    close(r.tax, 0);
  });

  it("itemized deductions only count when larger", () => {
    close(capitalGainsTax({ ...base, itemized: 10000 }).deduction, 16100);
    close(capitalGainsTax({ ...base, itemized: 20000 }).deduction, 20000);
  });

  it("NIIT: 3.8% of the lesser of the gain and MAGI over the threshold", () => {
    // MAGI 250,000 + 100,000 = 350,000; over 200,000 by 150,000; gain 100,000 is smaller.
    const on = capitalGainsTax({ cost: 0, sale: 100000, longTerm: true, status: "single", otherIncome: 250000, niit: true });
    close(on.niit, 3800);
    // MAGI 180,000 + 50,000 = 230,000; excess 30,000 < gain.
    close(capitalGainsTax({ cost: 0, sale: 50000, longTerm: true, status: "single", otherIncome: 180000, niit: true }).niit, 1140);
    close(capitalGainsTax({ cost: 0, sale: 50000, longTerm: true, status: "single", otherIncome: 180000 }).niit, 0);
  });

  it("regular-tax cap where 15% would exceed the 12% bracket", () => {
    // ordinary taxable 49,500 (above 49,450, below 50,400): 500 gain at 12% = 60, not 75.
    const r = capitalGainsTax({ cost: 0, sale: 500, longTerm: true, status: "single", otherIncome: 65600 });
    expect(r.regularTaxCap).toBe(true);
    close(r.tax, 60);
  });

  it("a loss has no tax", () => {
    const r = capitalGainsTax({ ...base, sale: 15000 });
    close(r.gain, -5000);
    close(r.tax, 0);
    expect(r.effectiveRate).toBeNull();
  });

  it("problems", () => {
    expect(cgtProblem({ ...base, cost: -1 })).toMatch(/purchase/);
    expect(cgtProblem({ ...base, otherIncome: -1 })).toMatch(/income/i);
    expect(cgtProblem(base)).toBeNull();
  });
});

describe("capital gains calculator component", () => {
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

  it("defaults", () => {
    const d = mount();
    expect(d.text("#tax")).toBe("$3,667.50");
    expect(d.text("#gain")).toBe("$30,000.00");
    expect(d.text("#effective-rate")).toBe("12.22%");
    expect(d.text("#after-tax")).toBe("$46,332.50");
    expect(d.text("#slice-table")).toContain("$24,450");
    // gain table: 10,000 long 667.50, short 1,550.00
    expect(d.text("#gain-table")).toContain("$667.50");
    expect(d.text("#gain-table")).toContain("$1,550.00");
  });

  it("short-term and NIIT from a link", () => {
    window.history.replaceState({}, "", "/financial/capital-gains-tax-calculator?held=short");
    expect(mount().text("#tax")).toBe("$5,950.00");
    window.history.replaceState({}, "", "/financial/capital-gains-tax-calculator?cost=0&sale=100000&income=250000&niit=1");
    expect(mount().text("#tax")).toBe("$18,800.00");
  });

  it("negative price shows a notice and dashes", () => {
    const d = mount();
    d.set("#cost", "-5");
    expect(d.text("#tax")).toBe("-");
    expect(d.text("#problem")).toMatch(/purchase/);
  });
});
