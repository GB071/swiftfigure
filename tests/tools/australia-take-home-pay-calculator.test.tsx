// Australian take-home pay (2026-27): hand-checked formula cases plus render
// tests of the component. Expected values are worked out by hand in comments.
import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/australia-take-home-pay-calculator";
import {
  auIncomeTax,
  auTakeHome,
  auTakeHomeProblem,
  lowIncomeOffset,
  medicareLevy,
  mlsRate,
  salaryFromPackage,
  superGuarantee,
} from "@/formulas/au-tax";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);
const run = (amount: number, includesSuper = false, surcharge = false) => auTakeHome({ amount, includesSuper, surcharge });

describe("income tax 2026-27", () => {
  it("brackets", () => {
    expect(auIncomeTax(18200)).toBe(0);
    close(auIncomeTax(45000), 26800 * 0.15); // 4,020
    close(auIncomeTax(135000), 4020 + 90000 * 0.3); // 31,020
    close(auIncomeTax(190000), 31020 + 55000 * 0.37); // 51,370
    close(auIncomeTax(200000), 51370 + 10000 * 0.45); // 55,870
  });

  it("low income tax offset", () => {
    expect(lowIncomeOffset(37500)).toBe(700);
    close(lowIncomeOffset(40000), 700 - 2500 * 0.05); // 575
    close(lowIncomeOffset(45000), 325);
    close(lowIncomeOffset(55000), 325 - 10000 * 0.015); // 175
    expect(lowIncomeOffset(70000)).toBe(0);
  });

  it("Medicare levy with the low-income reduction", () => {
    expect(medicareLevy(28011)).toBe(0);
    close(medicareLevy(30000), (30000 - 28011) * 0.1); // 198.90
    close(medicareLevy(35013), (35013 - 28011) * 0.1); // 700.20, just under 2% (700.26)
    close(medicareLevy(35014), 35014 * 0.02);
    close(medicareLevy(80000), 1600);
  });

  it("surcharge tiers", () => {
    expect(mlsRate(105000)).toBe(0);
    expect(mlsRate(105001)).toBe(1);
    expect(mlsRate(123001)).toBe(1.25);
    expect(mlsRate(164001)).toBe(1.5);
  });

  it("super and packages", () => {
    close(superGuarantee(80000), 9600);
    close(superGuarantee(300000), 270830 * 0.12); // capped
    close(salaryFromPackage(112000), 100000);
    close(salaryFromPackage(400000), 400000 - 270830 * 0.12);
  });
});

describe("auTakeHome", () => {
  it("80,000 excluding super", () => {
    const r = run(80000);
    close(r.incomeTax, 4020 + 35000 * 0.3); // 14,520
    close(r.medicare, 1600);
    close(r.takeHome, 80000 - 14520 - 1600); // 63,880
    close(r.super, 9600);
    expect(r.marginalRate).toBe(32);
  });

  it("40,000 uses the offset", () => {
    const r = run(40000);
    close(r.taxBeforeOffsets, 21800 * 0.15); // 3,270
    close(r.offset, 575);
    close(r.takeHome, 40000 - (3270 - 575) - 800); // 36,505
    expect(r.marginalRate).toBe(22); // 15 + 5 + 2
  });

  it("offset cannot make tax negative", () => {
    const r = run(20000);
    expect(r.incomeTax).toBe(0);
    close(r.offset, 1800 * 0.15); // 270
    expect(r.marginalRate).toBe(0);
  });

  it("package including super", () => {
    const r = run(100000, true);
    close(r.salary, 100000 / 1.12);
    close(r.pkg, 100000);
  });

  it("surcharge on the whole income", () => {
    const r = run(110000, false, true);
    close(r.surcharge, 1100);
    expect(r.marginalRate).toBe(33);
  });

  it("rejects bad input", () => {
    expect(auTakeHomeProblem(-1)).not.toBeNull();
    expect(auTakeHomeProblem(NaN)).not.toBeNull();
    expect(auTakeHomeProblem(0)).toBeNull();
  });
});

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

describe("AustraliaTakeHomeCalculator", () => {
  it("shows the default result in Australian dollars", () => {
    const d = mount();
    expect(d.text("#net-year")).toBe("A$63,880.00");
    expect(d.text("#net-month")).toBe("A$5,323.33"); // 63,880 / 12
    expect(d.text("#net-fortnight")).toBe("A$2,456.92"); // 63,880 / 26
    expect(d.text("#net-week")).toBe("A$1,228.46"); // 63,880 / 52
    expect(d.text("#super-year")).toBe("A$9,600.00");
    expect(d.text("#effective-rate")).toBe("20.2%"); // 16,120 / 80,000
    expect(d.text("#marginal-rate")).toBe("32%");
    expect(d.q("#row-mls")).toBeNull();
  });

  it("package and surcharge options", () => {
    const d = mount();
    d.set("#super-mode", "includes");
    d.set("#salary", "112000");
    expect(d.text("#row-salary")).toContain("A$100,000.00");
    expect(d.text("#net-year")).toBe("A$77,480.00"); // 100,000 - 20,520 - 2,000
    d.set("#super-mode", "excludes");
    d.set("#salary", "110000");
    d.click("#mls");
    expect(d.text("#row-mls")).toContain("A$1,100.00");
    expect(d.text("#mls-rate")).toBe("1%");
  });

  it("warns on invalid input", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#net-month")).toBe("-");
  });
});
