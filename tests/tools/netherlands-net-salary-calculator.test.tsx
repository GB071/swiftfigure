// Netherlands net salary (2026): formula checked against hand-worked values
// from the Belastingdienst tables, plus a render test of the component.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/netherlands-net-salary-calculator";
import { generalCredit, labourCredit, nlNetSalary, nlProblem, type NlInput } from "@/formulas/nl-tax";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const run = (salary: number, o: Partial<NlInput> = {}) => nlNetSalary({ salary, includesHoliday: true, ruling: false, ...o });

afterEach(() => window.history.replaceState({}, "", "/"));

describe("box 1 brackets 2026", () => {
  it("35.75% in the first bracket, of which 27.65% national insurance", () => {
    const r = run(30000);
    close(r.taxBeforeCredits, 30000 * 0.3575);
    close(r.nationalInsurance, 30000 * 0.2765);
    close(r.incomeTax, 30000 * 0.081);
  });

  it("37.56% from 38,883 and 49.50% from 78,426", () => {
    close(run(38883).taxBeforeCredits, 38883 * 0.3575); // 13,900.6725
    close(run(78426).taxBeforeCredits, 13900.6725 + (78426 - 38883) * 0.3756);
    close(run(100000).taxBeforeCredits, 13900.6725 + 39543 * 0.3756 + 21574 * 0.495);
    // National insurance stops at the first bracket's top.
    close(run(100000).nationalInsurance, 38883 * 0.2765);
  });
});

describe("tax credits 2026", () => {
  it("general tax credit: 3,115, then minus 6.398% above 29,736", () => {
    expect(generalCredit(20000)).toBe(3115);
    expect(generalCredit(29736)).toBe(3115);
    close(generalCredit(50000), 3115 - 0.06398 * 20264); // 1,818.509...
    expect(generalCredit(78426)).toBe(0);
  });

  it("labour tax credit: build-up, plateau and phase-out", () => {
    close(labourCredit(10000), 832.4);
    close(labourCredit(20000), 996 + 0.31009 * 8035);
    close(labourCredit(40000), 5300 + 0.0195 * 14155);
    close(labourCredit(50000), 5685 - 0.0651 * 4408); // 5,398.0392
    expect(labourCredit(132921)).toBe(0);
    expect(labourCredit(0)).toBe(0);
  });
});

describe("net salary", () => {
  it("50,000 including holiday allowance", () => {
    const r = run(50000);
    const before = 13900.6725 + 11117 * 0.3756;
    const credits = 3115 - 0.06398 * 20264 + (5685 - 0.0651 * 4408);
    close(r.taxAfterCredits, before - credits);
    close(r.net, 50000 - before + credits);
    expect(r.net.toFixed(2)).toBe("39140.33");
    close(r.holiday, (50000 * 8) / 108);
    // 37.56% + 6.398% general credit phase-out + 6.51% labour credit phase-out
    close(r.marginalRate, 50.468);
  });

  it("holiday allowance added on top when not included", () => {
    const r = run(48000, { includesHoliday: false });
    close(r.gross, 51840);
    close(r.holiday, 3840);
  });

  it("30% ruling: 30% of pay untaxed, capped at 78,600", () => {
    const r = run(80000, { ruling: true });
    close(r.rulingAllowance, 24000);
    close(r.taxable, 56000);
    expect(r.belowRulingThreshold).toBe(false);
    close(r.marginalRate, (37.56 + 6.398 + 6.51) * 0.7);
    const big = run(300000, { ruling: true });
    close(big.rulingAllowance, 78600);
    close(big.marginalRate, 49.5);
    expect(run(40000, { ruling: true }).belowRulingThreshold).toBe(true); // 28,000 taxable
  });

  it("credits never take the tax below zero", () => {
    const r = run(10000);
    expect(r.creditsCapped).toBe(true);
    close(r.creditsUsed, 3575);
    expect(r.taxAfterCredits).toBe(0);
    expect(r.net).toBe(10000);
    expect(r.marginalRate).toBe(0);
  });

  it("rejects invalid input", () => {
    expect(nlProblem(-1)).toMatch(/salary/);
    expect(nlProblem(NaN)).toMatch(/salary/);
    expect(nlProblem(0)).toBeNull();
    expect(run(0).effectiveRate).toBe(0);
  });
});

describe("Netherlands net salary component", () => {
  function mount() {
    const { container } = render(<Calculator />);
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

  it("defaults: 50,000 including holiday allowance", () => {
    const d = mount();
    expect(d.text("#net-year")).toBe("€39,140.33");
    expect(d.text("#net-month")).toBe("€3,261.69"); // 39,140.33 / 12
    expect(d.text("#effective-rate")).toBe("21.7%");
    expect(d.text("#marginal-rate")).toBe("50.5%");
    expect(d.text("#salary-table")).toContain("€39,140");
  });

  it("the 30% ruling from a share link", () => {
    window.history.replaceState({}, "", "/financial/netherlands-net-salary-calculator?salary=80000&ruling=1");
    const d = mount();
    expect(d.q("#row-ruling")).not.toBeNull();
    expect(d.text("#row-ruling")).toContain("€24,000.00");
  });

  it("negative salary shows a notice and dashes", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.text("#net-month")).toBe("-");
    expect(d.text("#problem")).toMatch(/salary/);
  });
});
