// Ireland take-home pay: formula checked against hand-worked values and the
// Department of Finance Budget 2027 examples, plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/ireland-take-home-pay-calculator";
import { ieProblem, ieTakeHome, pensionRelief, prsi, usc, type IeInput } from "@/formulas/ie-tax";

const close = (a: number, b: number, digits = 2) => expect(a).toBeCloseTo(b, digits);
const single = (gross: number, o: Partial<IeInput> = {}) =>
  ieTakeHome({ status: "single", gross, partnerGross: 0, pensionPct: 0, age: "30", ...o });

afterEach(() => window.history.replaceState({}, "", "/"));

describe("Ireland tax formula (2027)", () => {
  it("single on 45,000", () => {
    const r = single(45000);
    close(r.incomeTax, 45000 * 0.2 - 4250); // 4,750
    close(r.usc, 12012 * 0.005 + (30300 - 12012) * 0.02 + (45000 - 30300) * 0.03); // 866.82
    close(r.prsi, 45000 * (0.0435 * 0.75 + 0.045 * 0.25)); // 1,974.375
    close(r.takeHome, 45000 - 4750 - 866.82 - 1974.375);
    close(r.marginalTotal, 20 + 3 + 4.3875, 4);
  });

  it("matches the Department of Finance Table 2 (single, 2027) after rounding", () => {
    const rows: [number, number, number, number][] = [
      [30000, 1750, 1316, 420],
      [35000, 2750, 1536, 567],
      [50000, 6450, 2194, 1017],
      [75000, 16450, 3291, 2015],
      [100000, 26450, 4388, 4015],
    ];
    for (const [g, tax, pr, u] of rows) {
      const r = single(g);
      expect(Math.round(r.incomeTax)).toBe(tax);
      expect(Math.round(r.prsi)).toBe(pr);
      expect(Math.round(r.usc)).toBe(u);
    }
  });

  it("married, one and two incomes", () => {
    const one = ieTakeHome({ status: "married1", gross: 60000, partnerGross: 0, pensionPct: 0, age: "30" });
    close(one.incomeTax, 55500 * 0.2 + 4500 * 0.4 - 6375); // 6,525
    const two = ieTakeHome({ status: "married2", gross: 40000, partnerGross: 30000, pensionPct: 0, age: "30" });
    expect(two.band).toBe(85500);
    close(two.incomeTax, 70000 * 0.2 - 8500); // 5,500
    close(two.usc, usc(40000) + usc(30000));
    // Band increase is capped at 37,500.
    expect(ieTakeHome({ status: "married2", gross: 60000, partnerGross: 45000, pensionPct: 0, age: "30" }).band).toBe(93000);
  });

  it("USC exemption and PRSI credit", () => {
    expect(usc(13000)).toBe(0);
    close(usc(13001), 60.06 + 989 * 0.02);
    expect(prsi(352 * 52)).toBe(0);
    // 20,000 a year = 384.615 a week; credit 12 - (384.615 - 352.01) / 6.
    const w = 20000 / 52;
    const credit = 12 - (w - 352.01) / 6;
    close(prsi(20000), 39 * (w * 0.0435 - credit) + 13 * (w * 0.045 - credit));
    close(prsi(20000), 536.08);
  });

  it("pension relief limits", () => {
    close(pensionRelief(120000, 24000, "30"), 23000);
    close(pensionRelief(120000, 24000, "u30"), 17250);
    const r = single(55000, { pensionPct: 5 });
    close(r.incomeTax, 46500 * 0.2 + 5750 * 0.4 - 4250); // 7,350
    close(r.usc, usc(55000)); // no USC relief
    expect(ieProblem(-1, 0, "single", 0)).toMatch(/salary/);
    expect(ieProblem(1000, NaN, "married2", 0)).toMatch(/partner/);
    expect(ieProblem(1000, 0, "single", 120)).toMatch(/pension/);
  });
});

describe("Employee Tax Credit cap (Revenue: capped at 20% of PAYE income below the threshold)", () => {
  const couple = (partnerGross: number) =>
    ieTakeHome({ status: "married2", gross: 60000, partnerGross, pensionPct: 0, age: "40" });
  it("a partner on 5,000 gets a 1,000 credit, not 2,125", () => {
    // Band 55,500 + 5,000 = 60,500; taxable 65,000: 60,500 x 20% + 4,500 x 40% = 13,900.
    // Credits: married 4,250 + 2,125 + 5,000 x 20% = 7,375, so tax 6,525.
    expect(couple(5000).incomeTax).toBeCloseTo(6525, 6);
  });
  it("the full credit from 10,625 (2,125 / 20%)", () => {
    // Band 66,125; taxable 70,625: 13,225 + 1,800 = 15,025 - (4,250 + 4,250) = 6,525.
    expect(couple(10625).incomeTax).toBeCloseTo(6525, 6);
    // 20,000: band 75,500; taxable 80,000: 15,100 + 1,800 = 16,900 - 8,500 = 8,400.
    expect(couple(20000).incomeTax).toBeCloseTo(8400, 6);
  });
});

describe("Ireland take-home component", () => {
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

  it("defaults: single, 45,000", () => {
    const d = mount();
    expect(d.text("#net-year")).toBe("€37,408.81");
    expect(d.text("#net-month")).toBe("€3,117.40");
    expect(d.text("#income-tax")).toBe("€4,750.00");
    expect(d.text("#usc")).toBe("€866.82");
    expect(d.text("#prsi")).toBe("€1,974.38");
    expect(d.text("#effective-rate")).toBe("16.9%");
    expect(d.text("#marginal-rate")).toBe("27.4%");
  });

  it("a link for two incomes", () => {
    window.history.replaceState({}, "", "/financial/ireland-take-home-pay-calculator?salary=40000&status=married2&partner=30000");
    const d = mount();
    expect(d.text("#income-tax")).toBe("€5,500.00");
    expect(d.text("#band")).toBe("€85,500");
  });

  it("negative salary shows a notice and dashes", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.text("#net-month")).toBe("-");
    expect(d.text("#problem")).toMatch(/salary/);
  });
});
