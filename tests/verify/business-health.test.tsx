// Independent correctness checks for the business and health tools.
//
// Expected values are derived by hand from the published formulas, not from
// our code. Sources:
//  - Margin = profit / price, markup = profit / cost (standard accounting
//    definitions). ROI = gain / cost; CAGR = (final / cost)^(1/years) - 1.
//  - Real return (Fisher): (1 + nominal) / (1 + inflation) - 1.
//  - WHO BMI classification (WHO TRS 894, 2000): <18.5 underweight,
//    18.5-24.9 normal, 25-29.9 pre-obese, >=30 obese. 1 lb = 0.45359237 kg,
//    1 in = 2.54 cm (NIST SP 811).
//  - Mifflin MD, St Jeor ST et al. Am J Clin Nutr 1990;51:241-7:
//    BMR = 10 W + 6.25 H - 5 A + 5 (men) / - 161 (women).
//  - Hodgdon JA, Beckett MB. NHRC reports 84-11 and 84-29 (1984), body density
//    (cm): men D = 1.0324 - 0.19077 log10(waist - neck) + 0.15456 log10(height);
//    women D = 1.29579 - 0.35004 log10(waist + hip - neck) + 0.22100 log10(height);
//    %BF by Siri: 495 / D - 450. Cross-checked against the inch-based DoD
//    Instruction 1308.3 equations (men 86.010 log10(abd - neck) - 70.041 log10(ht)
//    + 36.76; women 163.205 log10(w + h - n) - 97.684 log10(ht) - 78.387).
//  - ACE body fat chart (essential/athletes/fitness/average/obese).
//  - Devine 1974 (50 / 45.5 + 2.3 kg per inch over 5 ft), Robinson 1983
//    (51.65 + 1.85 / 48.67 + 1.65, from the 1983 abstract; 52 + 1.9 / 49 + 1.7
//    are rounded forms the tool used until 2026-12-11), Miller 1983 (56.2 + 1.41 / 53.1 + 1.36),
//    Hamwi 1964 (48 + 2.7 / 45.5 + 2.2; not in the tool or the article).
//  - EFSA Scientific Opinion on Dietary Reference Values for water (2010):
//    +300 mL/day in pregnancy, +700 mL/day while breastfeeding.
//    1 L = 33.814 US fl oz.
//  - Naegele's rule: EDD = LMP + 280 days; cycle-length correction (Parikh):
//    EDD = LMP + 280 + (cycle - 28) days; conception + 266 days. Trimesters
//    follow the NHS (checked 2026-12-11: "Week 13 marks the start of the 2nd
//    trimester"; third trimester weeks 28 to 41): second from 13w0d, third
//    from 28w0d. Until 2026-12-11 the third started at 27w0d.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProfitMargin from "@/calculators/business/profit-margin";
import Roi from "@/calculators/business/roi-calculator";
import Tip from "@/calculators/everyday/tip-calculator";
import Salary from "@/calculators/financial/salary-calculator";
import Freelance from "@/calculators/business/freelance-rate";
import Discount from "@/calculators/everyday/discount-calculator";
import Bmi from "@/calculators/health/bmi-calculator";
import Bmr from "@/calculators/health/bmr-calculator";
import Calorie from "@/calculators/health/calorie-calculator";
import BodyFat from "@/calculators/health/body-fat-calculator";
import IdealWeight from "@/calculators/health/ideal-weight-calculator";
import Water from "@/calculators/health/water-intake";
import Pregnancy from "@/calculators/health/pregnancy-due-date-calculator";
import { freelanceRate, profitMargin, roi, salaryBreakdown, taxRateProblem, tipSplit } from "@/formulas/business";
import { applyDiscounts, combinedDiscountPct, discountProblem } from "@/formulas/discount";
import {
  bmi,
  bmiCategory,
  bmiHealthyRange,
  bmiMetric,
  bmrMifflin,
  bodyFatCategory,
  cycleProblem,
  heightMetres,
  idealWeights,
  macros,
  navyBodyFat,
  pregnancy,
  targetCalories,
  waterLitres,
} from "@/formulas/health";

afterEach(() => {
  vi.useRealTimers();
});

function mount(C: ComponentType) {
  const { container } = render(<C />);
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

/* Independent reference formulas, written from the sources above. */
const LB = 0.45359237;
const refBmi = (kg: number, m: number) => kg / (m * m);
const refMifflin = (male: boolean, w: number, h: number, a: number) => 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161);
const refNavyMale = (h: number, n: number, w: number) => 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
const refNavyFemale = (h: number, n: number, w: number, hip: number) =>
  495 / (1.29579 - 0.35004 * Math.log10(w + hip - n) + 0.221 * Math.log10(h)) - 450;
const dodMaleIn = (h: number, n: number, w: number) => 86.01 * Math.log10((w - n) / 2.54) - 70.041 * Math.log10(h / 2.54) + 36.76;
const dodFemaleIn = (h: number, n: number, w: number, hip: number) =>
  163.205 * Math.log10((w + hip - n) / 2.54) - 97.684 * Math.log10(h / 2.54) - 78.387;

/* ================================================================ BUSINESS */

describe("profit margin (margin vs markup)", () => {
  it("cost 100, price 150: profit 50, margin 33.33%, markup 50%", () => {
    const r = profitMargin(100, 150);
    expect(r.profit).toBeCloseTo(50, 9);
    expect(r.margin).toBeCloseTo(100 / 3, 9);
    expect(r.markup).toBeCloseTo(50, 9);
  });

  it("markup m gives margin m / (1 + m) (article table rows)", () => {
    for (const [mk, mg] of [
      [10, 9.0909],
      [25, 20],
      [50, 33.3333],
      [100, 50],
      [150, 60],
      [300, 75],
    ]) {
      const r = profitMargin(100, 100 * (1 + mk / 100));
      expect(r.markup).toBeCloseTo(mk, 6);
      expect(r.margin).toBeCloseTo(mg, 3);
    }
    // 40% margin needs price = cost / 0.6 = 166.67; cost * 1.4 gives 28.57%.
    expect(profitMargin(100, 100 / 0.6).margin).toBeCloseTo(40, 9);
    expect(profitMargin(100, 140).margin).toBeCloseTo(28.5714, 3);
  });

  it("loss: selling below cost gives negative margin and markup", () => {
    const r = profitMargin(150, 100);
    expect(r.margin).toBeCloseTo(-50, 9);
    expect(r.markup).toBeCloseTo(-33.3333, 3);
  });

  it("zero divisors return 0 (convention; true value is undefined)", () => {
    expect(profitMargin(100, 0).margin).toBe(0);
    expect(profitMargin(0, 50).markup).toBe(0);
  });

  it("discount table in the article: 10% off 150 with cost 100 -> margin 25.9%", () => {
    expect(profitMargin(100, 135).margin).toBeCloseTo(25.926, 2);
    // Volume needed to keep profit after a 10% discount: 50 / 35 - 1 = 42.9%.
    expect(50 / 35 - 1).toBeCloseTo(0.4286, 3);
  });

  it("renders the default 100 -> 150", () => {
    const d = mount(ProfitMargin);
    expect(d.text("#marginV")).toBe("33.33%");
    expect(d.text("#markup")).toBe("50.00%");
    expect(d.text("#profit")).toBe("$50.00");
    d.set("#price", "80");
    expect(d.text("#marginV")).toBe("-25.00%");
    expect(d.text("#markup")).toBe("-20.00%");
  });
});

describe("ROI and CAGR", () => {
  it("10,000 -> 18,000 over 5 years: ROI 80%, CAGR 12.47%, 1.8x", () => {
    const r = roi(10000, 18000, 5);
    expect(r.gain).toBe(8000);
    expect(r.roi).toBeCloseTo(80, 9);
    expect(r.cagr).toBeCloseTo((Math.pow(1.8, 0.2) - 1) * 100, 9);
    expect(r.cagr).toBeCloseTo(12.4746, 3);
    expect(r.multiplier).toBeCloseTo(1.8, 9);
  });

  it("100% total over 1/3/5/10/20 years (article table)", () => {
    const want = [100, 25.992, 14.87, 7.177, 3.526];
    [1, 3, 5, 10, 20].forEach((y, i) => expect(roi(1, 2, y).cagr).toBeCloseTo(want[i], 2));
  });

  it("fractional years and losses", () => {
    expect(roi(1000, 1100, 0.5).cagr).toBeCloseTo(21, 9); // 1.1^2 - 1
    const loss = roi(10000, 7000, 2);
    expect(loss.roi).toBeCloseTo(-30, 9);
    expect(loss.cagr).toBeCloseTo((Math.sqrt(0.7) - 1) * 100, 9);
  });

  // Fixed 2026-12-01: a total loss showed CAGR 0.00% next to ROI -100%.
  it("total loss: CAGR is -100%, not 0%", () => {
    expect(roi(10000, 0, 3).cagr).toBeCloseTo(-100, 9);
  });

  it("article inflation table (Fisher real return)", () => {
    expect((1.12 / 1.06 - 1) * 100).toBeCloseTo(5.66, 2);
    expect((1.08 / 1.06 - 1) * 100).toBeCloseTo(1.89, 2);
    expect((1.04 / 1.06 - 1) * 100).toBeCloseTo(-1.89, 2);
  });

  it("renders the default 10,000 -> 15,000 over 3 years", () => {
    const d = mount(Roi);
    expect(d.text("#roi")).toBe("50.00%");
    expect(d.text("#gain")).toBe("$5,000.00");
    expect(d.text("#cagr")).toBe("14.47%"); // 1.5^(1/3) - 1 = 14.4714%
    expect(d.text("#mult")).toBe("1.50×");
  });

  // Fixed 2026-12-01: a negative holding period gave a CAGR (1.5^(-1) - 1 =
  // -33.33%); empty or 0 silently became 1 year.
  it("empty, zero or negative holding period shows a notice and no CAGR", () => {
    const d = mount(Roi);
    for (const y of ["-1", "0", ""]) {
      d.set("#years", y);
      expect(d.text("#cagr"), y).toBe("-");
      expect(d.q("#years-notice"), y).not.toBeNull();
      expect(d.text("#roi"), y).toBe("50.00%");
    }
    d.set("#years", "0.5");
    expect(d.q("#years-notice")).toBeNull();
    expect(d.text("#cagr")).toBe("125.00%"); // 1.5^2 - 1
  });
});

describe("tip calculator", () => {
  it("120, 18%, 4 people: tip 21.60, total 141.60, each 35.40", () => {
    const r = tipSplit(120, 18, 4);
    expect(r.tip).toBeCloseTo(21.6, 9);
    expect(r.total).toBeCloseTo(141.6, 9);
    expect(r.each).toBeCloseTo(35.4, 9);
  });

  it("awkward remainder 86.50 / 18% / 3 = 34.0233 each", () => {
    expect(tipSplit(86.5, 18, 3).each).toBeCloseTo(102.07 / 3, 9);
  });

  it("0% tip and 1 person", () => {
    const r = tipSplit(50, 0, 1);
    expect(r.tip).toBe(0);
    expect(r.each).toBe(50);
  });

  it("renders default 50 / 15% / 2 and an empty people field counts as 1", () => {
    const d = mount(Tip);
    expect(d.text("#tip")).toBe("$7.50");
    expect(d.text("#total")).toBe("$57.50");
    expect(d.text("#perPerson")).toBe("$28.75");
    d.click('[data-tip="20"]');
    expect(d.text("#tip")).toBe("$10.00");
    d.set("#people", "");
    expect(d.text("#perPerson")).toBe("$60.00");
  });

  // Fixed 2026-12-01: a negative head count gave a negative share. Below 1
  // now counts as 1 person, with a visible notice.
  it("people below 1 counts as 1 person and says so", () => {
    const d = mount(Tip);
    for (const p of ["-2", "0", "0.5"]) {
      d.set("#people", p);
      expect(d.text("#perPerson"), p).toBe("$57.50");
      expect(d.q("#people-notice"), p).not.toBeNull();
    }
    d.set("#people", "");
    expect(d.q("#people-notice")).toBeNull();
    d.set("#people", "3");
    expect(d.text("#perPerson")).toBe("$19.17"); // 57.50 / 3
  });
});

describe("salary conversion", () => {
  it("$45/h, 40 h, 52 wk: 93,600 a year, 7,800 a month, 1,800 a week, 360 a day", () => {
    const s = salaryBreakdown(45, "hour", 40, 52);
    expect(s.annual).toBe(93600);
    expect(s.perMonth).toBe(7800);
    expect(s.perWeek).toBe(1800);
    expect(s.perDay).toBe(360);
    expect(s.perHour).toBe(45);
  });

  it("year, month, week inputs round-trip", () => {
    expect(salaryBreakdown(60000, "year", 40, 52).perHour).toBeCloseTo(60000 / 2080, 9);
    expect(salaryBreakdown(5000, "month", 40, 52).annual).toBe(60000);
    expect(salaryBreakdown(1000, "week", 37.5, 48).annual).toBe(48000);
    expect(salaryBreakdown(1000, "week", 37.5, 48).perHour).toBeCloseTo(48000 / 1800, 9);
  });

  it("per day input assumes a 5-day week; with 40 h the 8 h day round-trips", () => {
    const s = salaryBreakdown(200, "day", 40, 52);
    expect(s.annual).toBe(52000);
    expect(s.perDay).toBeCloseTo(200, 9);
  });

  it("a day is 1/5 of the week on output too, whatever the hours", () => {
    // Fixed 2026-12-10: the daily figure was hourly x 8, so 200/day at 30 h
    // showed 266.67 and at 37.5 h showed 213.33.
    expect(salaryBreakdown(200, "day", 30, 52).perDay).toBeCloseTo(200, 9);
    expect(salaryBreakdown(200, "day", 37.5, 52).perDay).toBeCloseTo(200, 9);
    // $45/h at 37.5 h: 45 x 37.5 / 5 = 337.50 a day.
    expect(salaryBreakdown(45, "hour", 37.5, 52).perDay).toBeCloseTo(337.5, 9);
  });

  it("renders default 60,000 a year", () => {
    const d = mount(Salary);
    expect(d.text("#annual")).toBe("$60,000.00");
    expect(d.text("#phour")).toBe("$28.85");
    expect(d.text("#pday")).toBe("$230.77");
    expect(d.text("#pweek")).toBe("$1,153.85");
    expect(d.text("#pmonth")).toBe("$5,000.00");
    d.set("#period", "hour");
    d.set("#amount", "25");
    expect(d.text("#annual")).toBe("$52,000.00");
  });
});

describe("freelance rate", () => {
  it("article example: 75,000 / 0.75 + 12,000 over 46 x 25 h (tax on profit, not expenses)", () => {
    // Tax is charged on profit after allowable expenses (GOV.UK, IRS), so
    // only the take-home target is grossed up: 100,000 + 12,000 = 112,000.
    const r = freelanceRate(75000, 12000, 25, 46, 25);
    expect(r.gross).toBeCloseTo(112000, 6);
    expect(r.billableHours).toBe(1150);
    expect(r.rate).toBeCloseTo(112000 / 1150, 9); // 97.39
    expect(r.daily).toBeCloseTo((112000 / 1150) * 8, 9);
    expect(r.project).toBeCloseTo((112000 / 1150) * 40, 9);
  });

  it("tax rate limits", () => {
    expect(taxRateProblem(0)).toBeNull();
    expect(taxRateProblem(99.5)).toBeNull();
    expect(taxRateProblem(100)).not.toBeNull();
    expect(taxRateProblem(-1)).not.toBeNull();
  });

  it("renders the default and a 100% tax notice", () => {
    const d = mount(Freelance);
    // 80,000 / 0.75 + 6,000 = 112,666.67 over 48 x 25 = 1,200 h = 93.89/h
    expect(d.text("#rate")).toBe("$93.89/h");
    expect(d.text("#gross")).toBe("$112,666.67");
    expect(d.text("#bh")).toBe("1200 hrs");
    expect(d.text("#daily")).toBe("$751.11");
    expect(d.text("#proj")).toBe("$3,755.56");
    d.set("#taxPct", "100");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#rate")).toBe("-");
  });

  it("negative weeks or hours show a notice, not a negative rate", () => {
    const d = mount(Freelance);
    d.set("#hours", "-25");
    expect(d.q("#time-problem")).not.toBeNull();
    expect(d.text("#rate")).toBe("-");
    expect(d.text("#bh")).toBe("-");
    d.set("#hours", "25");
    d.set("#weeks", "-1");
    expect(d.q("#time-problem")).not.toBeNull();
    d.set("#weeks", "48");
    expect(d.q("#time-problem")).toBeNull();
    expect(d.text("#rate")).toBe("$93.89/h");
  });
});

describe("discount calculator", () => {
  it("stacked discounts multiply: 1 - (1 - a)(1 - b)", () => {
    expect(combinedDiscountPct(20, 10)).toBeCloseTo(28, 9);
    expect(combinedDiscountPct(25, 15)).toBeCloseTo(36.25, 9);
    expect(combinedDiscountPct(50, 50)).toBeCloseTo(75, 9);
  });

  it("laptop: 1,200, 15% + 5%, 6% tax -> 1,027.14", () => {
    const r = applyDiscounts(1200, 15, 5, 6);
    expect(r.beforeTax).toBeCloseTo(1200 * 0.85 * 0.95, 9);
    expect(r.tax).toBeCloseTo(969 * 0.06, 9);
    expect(r.finalPrice).toBeCloseTo(1027.14, 9);
    expect(r.saved).toBeCloseTo(231, 9);
    expect(r.effectivePct).toBeCloseTo(19.25, 9);
  });

  it("tax before or after the discount gives the same final price", () => {
    expect(applyDiscounts(250, 30, 0, 8.25).finalPrice).toBeCloseTo(250 * 1.0825 * 0.7, 9);
  });

  it("validation", () => {
    expect(discountProblem(-1, 10)).not.toBeNull();
    expect(discountProblem(10, 101)).not.toBeNull();
    expect(discountProblem(10, 10, -1)).not.toBeNull();
    expect(discountProblem(10, 10, 0, 101)).not.toBeNull();
    expect(discountProblem(0, 100, 100, 100)).toBeNull();
  });

  it("renders the default and a stacked + tax case", () => {
    const d = mount(Discount);
    expect(d.text("#final-value")).toBe("$60.00");
    d.click("#use-extra");
    d.click("#use-tax");
    d.set("#price", "1200");
    d.set("#discount", "15");
    d.set("#extra", "5");
    d.set("#tax", "6");
    expect(d.text("#final-value")).toBe("$1,027.14");
    expect(d.text("#effective-value")).toBe("19.25%");
  });
});

/* ================================================================== HEALTH */

describe("BMI", () => {
  it("metric: 70 kg, 175 cm = 22.86", () => {
    expect(bmi("metric", heightMetres("metric", 175, 0, 0), 70)).toBeCloseTo(refBmi(70, 1.75), 9);
  });

  it("imperial: 154 lb, 5 ft 9 in matches 703 x lb / in^2 within 0.01", () => {
    const hm = heightMetres("imperial", 0, 5, 9);
    expect(hm).toBeCloseTo(69 * 0.0254, 12);
    const ours = bmi("imperial", hm, 154);
    expect(ours).toBeCloseTo(refBmi(154 * LB, 69 * 0.0254), 4); // exact factor
    expect(Math.abs(ours - (703 * 154) / 69 ** 2)).toBeLessThan(0.02); // 703 approximation
  });

  it("WHO cut-offs (applied to the value rounded to one decimal, as displayed)", () => {
    expect(bmiCategory(18.44)).toBe("Underweight");
    expect(bmiCategory(18.46)).toBe("Normal weight"); // shown as 18.5
    expect(bmiCategory(18.5)).toBe("Normal weight");
    expect(bmiCategory(24.94)).toBe("Normal weight");
    expect(bmiCategory(24.96)).toBe("Overweight"); // shown as 25.0
    expect(bmiCategory(25)).toBe("Overweight");
    expect(bmiCategory(29.94)).toBe("Overweight");
    expect(bmiCategory(30)).toBe("Obese");
    expect(bmiCategory(45)).toBe("Obese");
  });

  it("healthy range 18.5-24.9 x h^2 (article table rows)", () => {
    expect(bmiHealthyRange("metric", 1.5)).toBe("41.6 - 56.0 kg");
    expect(bmiHealthyRange("metric", 1.7)).toBe("53.5 - 72.0 kg");
    expect(bmiHealthyRange("metric", 1.75)).toBe("56.7 - 76.3 kg");
    expect(bmiHealthyRange("metric", 1.85)).toBe("63.3 - 85.2 kg");
    // Imperial range in lb: 18.5 x 1.7526^2 / 0.45359237 = 125.3 lb
    const lo = (18.5 * 1.7526 ** 2) / LB;
    expect(bmiHealthyRange("imperial", 1.7526).startsWith(lo.toFixed(1))).toBe(true);
  });

  it("renders metric and imperial", () => {
    const d = mount(Bmi);
    expect(d.text("#bmi")).toBe("24.2"); // 70 / 1.7^2 = 24.22
    expect(d.text("#cat")).toBe("Normal weight");
    d.set("#cm", "175");
    d.set("#weight", "95");
    expect(d.text("#bmi")).toBe("31.0"); // 95 / 3.0625 = 31.02
    expect(d.text("#cat")).toBe("Obese");
    d.set("#unit", "imperial");
    d.set("#ft", "5");
    d.set("#in", "9");
    d.set("#weight", "154");
    expect(d.text("#wUnit")).toBe("lb");
    expect(d.text("#bmi")).toBe("22.7"); // 22.74
  });

  // Fixed 2026-12-10: age was collected but ignored, so children got adult bands.
  it("under 20: no adult category or healthy range, a CDC note instead", () => {
    const d = mount(Bmi);
    d.set("#age", "12");
    expect(d.text("#bmi")).toBe("24.2");
    expect(d.text("#cat")).toBe("Adult bands do not apply");
    expect(d.text("#range")).toBe("-");
    expect(d.text("#child")).toMatch(/CDC BMI-for-age/);
    d.set("#age", "20");
    expect(d.text("#cat")).toBe("Normal weight");
    expect(d.q("#child")).toBeNull();
  });

  // Fixed 2026-12-01: a BMI of 24.97 displayed as "25.0" yet was labelled "Normal weight".
  it("displayed value and category agree at the 25 boundary", () => {
    const d = mount(Bmi);
    d.set("#cm", "175");
    d.set("#weight", "76.47"); // 24.9698
    expect(d.text("#bmi")).toBe("25.0");
    expect(d.text("#cat")).toBe("Overweight");
  });

  // Fixed 2026-12-01: an empty height showed BMI 0.0 "Underweight".
  it("empty height or weight shows dashes", () => {
    const d = mount(Bmi);
    d.set("#cm", "");
    expect(d.text("#bmi")).toBe("-");
    expect(d.text("#cat")).toBe("-");
    expect(d.text("#range")).toBe("-");
    d.set("#cm", "170");
    d.set("#weight", "0");
    expect(d.text("#cat")).toBe("-");
  });
});

describe("BMR (Mifflin-St Jeor)", () => {
  it("published coefficients, both sexes", () => {
    expect(bmrMifflin("male", 70, 175, 30)).toBeCloseTo(refMifflin(true, 70, 175, 30), 9); // 1648.75
    expect(bmrMifflin("female", 70, 175, 30)).toBeCloseTo(refMifflin(false, 70, 175, 30), 9); // 1482.75
    expect(bmrMifflin("male", 70, 175, 30)).toBeCloseTo(1648.75, 9);
    expect(bmrMifflin("female", 60, 165, 45)).toBeCloseTo(600 + 1031.25 - 225 - 161, 9);
  });

  it("article activity table for the 30 y, 175 cm, 70 kg man", () => {
    const b = 1648.75;
    expect([1.2, 1.375, 1.55, 1.725, 1.9].map((a) => Math.round(b * a))).toEqual([1979, 2267, 2556, 2844, 3133]);
  });

  it("renders default and switches sex/activity", () => {
    const d = mount(Bmr);
    // 700 + 1062.5 - 150 + 5 = 1617.5 -> 1618; x 1.375 = 2224.06
    expect(d.text("#bmr")).toBe("1618 kcal");
    expect(d.text("#tdee")).toBe("2224 kcal");
    expect(d.text("#loss2")).toBe("1724 kcal");
    expect(d.text("#gain")).toBe("2724 kcal");
    d.set("#gender", "female");
    d.set("#activity", "1.9");
    // 700 + 1062.5 - 150 - 161 = 1451.5 -> 1452; x 1.9 = 2757.85
    expect(d.text("#bmr")).toBe("1452 kcal");
    expect(d.text("#tdee")).toBe("2758 kcal");
  });

  // Fixed 2026-12-01: with weight cleared the page printed a BMR (617 kcal).
  it("empty or zero weight, height or age shows dashes (BMR and calorie)", () => {
    for (const id of ["#weight", "#height", "#age"]) {
      const d = mount(Bmr);
      d.set(id, "");
      expect(d.text("#bmr"), id).toBe("-");
      expect(d.text("#tdee"), id).toBe("-");
      const c = mount(Calorie);
      c.set(id, "0");
      expect(c.text("#cal"), id).toBe("-");
      expect(c.text("#carbs"), id).toBe("-");
    }
  });
});

describe("calorie calculator", () => {
  it("article worked example: target 1,767 for -500", () => {
    const b = refMifflin(true, 70, 175, 30);
    expect(Math.round(targetCalories(b, 1.375, -500, "male").calories)).toBe(1767);
    expect(Math.round(targetCalories(b, 1.375, 500, "male").calories)).toBe(2767);
    // -1,000 would be 1,267, below the 1,500 floor for men.
    const t = targetCalories(b, 1.375, -1000, "male");
    expect(t).toEqual({ calories: 1500, raised: true, unfloored: b * 1.375 - 1000 });
    expect(Math.round(t.unfloored)).toBe(1267);
  });

  it("floor: 1,200 kcal women, 1,500 kcal men (owner decision 2026-12-01; old page 1,000)", () => {
    const f = refMifflin(false, 45, 150, 60); // 926.5
    expect(targetCalories(f, 1.2, -1000, "female")).toMatchObject({ calories: 1200, raised: true });
    // Exactly at the floor is not raised; just above it passes through.
    expect(targetCalories(1000, 1.2, 0, "female")).toEqual({ calories: 1200, raised: false, unfloored: 1200 });
    expect(targetCalories(1250, 1.2, 0, "male")).toEqual({ calories: 1500, raised: false, unfloored: 1500 });
    expect(targetCalories(1250, 1.2, -1, "male").raised).toBe(true);
    expect(targetCalories(1500, 1.2, -500, "female")).toEqual({ calories: 1300, raised: false, unfloored: 1300 });
  });

  it("macros 50/25/25 at 4/4/9 kcal per g", () => {
    const m = macros(2000);
    expect(m.carbs).toBeCloseTo(250, 9);
    expect(m.protein).toBeCloseTo(125, 9);
    expect(m.fat).toBeCloseTo(500 / 9, 9);
    expect(m.carbs * 4 + m.protein * 4 + m.fat * 9).toBeCloseTo(2000, 9);
  });

  it("renders the default", () => {
    const d = mount(Calorie);
    // 1617.5 x 1.375 - 500 = 1724.06
    expect(d.text("#cal")).toBe("1724 kcal");
    expect(d.text("#carbs")).toBe("216 g");
    expect(d.text("#prot")).toBe("108 g");
    expect(d.text("#fat")).toBe("48 g");
    expect(d.text("#water")).toBe("2.3 L");
    d.set("#goal", "0");
    expect(d.text("#cal")).toBe("2224 kcal");
    expect(d.q("#floor-notice")).toBeNull();
  });

  it("renders the floor with a notice", () => {
    const d = mount(Calorie);
    // 1617.5 x 1.375 - 1000 = 1224.06, below 1,500 for men
    d.set("#goal", "-1000");
    expect(d.text("#cal")).toBe("1500 kcal");
    expect(d.text("#prot")).toBe("94 g"); // 1500 x 0.25 / 4 = 93.75
    expect(d.text("#floor-notice")).toContain("1,500 kcal");
    expect(d.text("#floor-notice")).toContain("doctor or registered dietitian");
    // Women: 1451.5 x 1.375 - 1000 = 995.8, raised to 1,200
    d.set("#gender", "female");
    expect(d.text("#cal")).toBe("1200 kcal");
    expect(d.text("#floor-notice")).toContain("1,200 kcal");
    d.set("#goal", "-500");
    expect(d.text("#cal")).toBe("1496 kcal"); // 1995.8 - 500
    expect(d.q("#floor-notice")).toBeNull();
  });
});

describe("body fat (US Navy, Hodgdon-Beckett)", () => {
  // Cells from Navy Guide 4 (April 2021), Tables 2 and 3, in inches. Chosen
  // where the metric density form rounds differently from the Navy table.
  it("reproduces Navy Guide 4 table cells, including ones the density form gets wrong", () => {
    const IN = 2.54;
    for (const [cv, h, want] of [
      [13.5, 60, 9],
      [14, 63, 9],
      [14.5, 63.5, 10],
    ]) {
      expect(Math.round(navyBodyFat("male", h * IN, 15 * IN, (15 + cv) * IN, 0)), `men CV ${cv} h ${h}`).toBe(want);
      expect(Math.round(refNavyMale(h * IN, 15 * IN, (15 + cv) * IN))).not.toBe(want);
    }
    for (const [cv, h, want] of [
      [50.5, 60.5, 26],
      [50.5, 62, 25],
      [50.5, 65, 23],
    ]) {
      expect(Math.round(navyBodyFat("female", h * IN, 13 * IN, 28.5 * IN, (cv - 15.5) * IN)), `women CV ${cv} h ${h}`).toBe(want);
      expect(Math.round(refNavyFemale(h * IN, 13 * IN, 28.5 * IN, (cv - 15.5) * IN))).not.toBe(want);
    }
  });

  it("male uses the Navy inch form (the density form differs slightly)", () => {
    for (const [h, n, w] of [
      [170, 38, 85],
      [178, 38, 90],
      [180, 40, 100],
      [175, 37, 80],
    ]) {
      const ours = navyBodyFat("male", h, n, w, 0);
      expect(ours).toBeCloseTo(dodMaleIn(h, n, w), 9);
      expect(Math.abs(ours - refNavyMale(h, n, w))).toBeLessThan(1.5);
    }
  });

  it("female uses the Navy inch form (the density form differs slightly)", () => {
    for (const [h, n, w, hip] of [
      [170, 38, 85, 95],
      [165, 33, 75, 95],
      [160, 32, 80, 100],
    ]) {
      const ours = navyBodyFat("female", h, n, w, hip);
      expect(ours).toBeCloseTo(dodFemaleIn(h, n, w, hip), 9);
      expect(Math.abs(ours - refNavyFemale(h, n, w, hip))).toBeLessThan(1.5);
    }
  });

  it("ACE categories", () => {
    expect(bodyFatCategory("male", 5.9)).toBe("Essential");
    expect(bodyFatCategory("male", 6)).toBe("Athletes");
    expect(bodyFatCategory("male", 14)).toBe("Fitness");
    expect(bodyFatCategory("male", 18)).toBe("Average");
    expect(bodyFatCategory("male", 25)).toBe("Obese");
    expect(bodyFatCategory("female", 13.9)).toBe("Essential");
    expect(bodyFatCategory("female", 21)).toBe("Fitness");
    expect(bodyFatCategory("female", 32)).toBe("Obese");
  });

  it("BMI side figure: 80 kg, 180 cm = 24.7", () => {
    expect(bmiMetric(80, 180)).toBeCloseTo(24.69, 2);
  });

  it("renders male default and female", () => {
    const d = mount(BodyFat);
    expect(d.text("#bf")).toBe("17.9%"); // 17.890 (Navy inch form)
    expect(d.text("#cat")).toBe("Fitness");
    expect(d.text("#fm")).toBe("12.5 kg"); // 70 x 17.890%
    expect(d.text("#lm")).toBe("57.5 kg");
    d.set("#gender", "female");
    expect(d.text("#bf")).toBe("28.5%"); // 28.473
    expect(d.text("#cat")).toBe("Average");
  });

  // Fixed 2026-12-01: waist <= neck showed "0.0%" and "Essential".
  it("impossible measurements show a notice, not 0% Essential", () => {
    const d = mount(BodyFat);
    d.set("#waist", "30");
    expect(d.text("#bf")).toBe("-");
    expect(d.text("#cat")).toBe("-");
    expect(d.q("#problem")).not.toBeNull();
    d.set("#gender", "female");
    d.set("#neck", "200");
    d.set("#waist", "85");
    d.set("#hip", "95"); // 85 + 95 <= 200
    expect(d.text("#bf")).toBe("-");
    d.set("#neck", "38");
    expect(d.q("#problem")).toBeNull();
    expect(d.text("#bf")).toBe("28.5%");
  });
});

describe("ideal weight", () => {
  it("male 175 cm (8.898 in over 5 ft)", () => {
    const over = 175 / 2.54 - 60;
    const r = idealWeights("male", 175);
    expect(r.devine).toBeCloseTo(50 + 2.3 * over, 9); // 70.47
    expect(r.robinson).toBeCloseTo(51.65 + 1.85 * over, 9); // 68.11
    expect(r.miller).toBeCloseTo(56.2 + 1.41 * over, 9); // 68.75
    expect(r.bmi22).toBeCloseTo(22 * 1.75 ** 2, 9);
    // Hamwi (reference only, not shown): 48 + 2.7 x 8.898 = 72.0
    expect(48 + 2.7 * over).toBeCloseTo(72.02, 2);
  });

  it("female 165 cm", () => {
    const over = 165 / 2.54 - 60;
    const r = idealWeights("female", 165);
    expect(r.devine).toBeCloseTo(45.5 + 2.3 * over, 9);
    expect(r.robinson).toBeCloseTo(48.67 + 1.65 * over, 9);
    expect(r.miller).toBeCloseTo(53.1 + 1.36 * over, 9);
  });

  it("exactly 5 ft gives the base weights; below 5 ft is clamped (convention)", () => {
    const r = idealWeights("male", 152.4);
    expect(r.devine).toBeCloseTo(50, 9);
    expect(r.robinson).toBeCloseTo(51.65, 9);
    expect(r.miller).toBeCloseTo(56.2, 9);
    expect(idealWeights("female", 145).devine).toBeCloseTo(45.5, 9);
  });

  it("empty height shows dashes; below 5 ft shows a notice", () => {
    const d = mount(IdealWeight);
    d.set("#height", "");
    expect(d.text("#dev")).toBe("-");
    d.set("#height", "150");
    expect(d.q("#short-notice")).not.toBeNull();
    expect(d.text("#dev")).toBe("50.0 kg");
  });

  it("renders default 170 cm male", () => {
    const d = mount(IdealWeight);
    const over = 170 / 2.54 - 60;
    expect(d.text("#dev")).toBe((50 + 2.3 * over).toFixed(1) + " kg"); // 66.0
    expect(d.text("#rob")).toBe((51.65 + 1.85 * over).toFixed(1) + " kg"); // 64.5
    expect(d.text("#mil")).toBe((56.2 + 1.41 * over).toFixed(1) + " kg"); // 65.8
    expect(d.text("#bmi")).toBe("63.6 kg");
  });
});

describe("water intake", () => {
  it("33 mL/kg plus EFSA-aligned additions", () => {
    expect(waterLitres(70, 0, 0, 0)).toBeCloseTo(2.31, 9);
    expect(waterLitres(70, 0.7, 0.6, 0)).toBeCloseTo(3.61, 9);
    expect(waterLitres(60, 0, 0, 0.3)).toBeCloseTo(2.28, 9);
    expect(waterLitres(60, 0, 0, 0.7)).toBeCloseTo(2.68, 9);
    // Article table: cups of 250 mL, the same cup as the tool
    expect(Math.round(waterLitres(70, 0, 0, 0) / 0.25)).toBe(9);
    expect(Math.round(waterLitres(100, 0, 0, 0) / 0.25)).toBe(13);
  });

  it("renders the default 70 kg", () => {
    const d = mount(Water);
    expect(d.text("#result")).toBe("2.31 L");
    expect(d.text("#oz")).toBe("78 fl oz"); // 2.31 x 33.814 US fl oz
    expect(d.text("#cups")).toBe("9.2");
    // Since 2026-12-11 the hourly pace is for the drinks share (80%), not the total.
    expect(d.text("#drinks")).toBe("1.85 L");
    expect(d.text("#hourly")).toBe("116 mL");
    d.set("#activity", "0.7");
    d.set("#climate", "0.6");
    expect(d.text("#result")).toBe("3.61 L");
    d.set("#weight", "");
    expect(d.text("#result")).toBe("-");
  });
});

describe("pregnancy due date", () => {
  const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12).getTime();
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  it("Naegele: LMP 1 Jan 2026 -> due 8 Oct 2026, conception 15 Jan", () => {
    const r = pregnancy("lmp", "2026-01-01", 28, at(2026, 3, 1))!;
    expect(iso(r.due)).toBe("2026-10-08");
    expect(iso(r.conc)).toBe("2026-01-15");
  });

  it("conception + 266 days gives the same due date", () => {
    const r = pregnancy("conception", "2026-01-15", 28, at(2026, 3, 1))!;
    expect(iso(r.due)).toBe("2026-10-08");
    expect(iso(r.lmp)).toBe("2026-01-01");
  });

  it("leap year: LMP 1 Jan 2028 -> 7 Oct 2028", () => {
    expect(iso(pregnancy("lmp", "2028-01-01", 28, at(2028, 3, 1))!.due)).toBe("2028-10-07");
  });

  // Fixed 2026-12-01: the cycle length moved the conception date but not the
  // due date. Parikh's rule: a 35-day cycle moves the due date 7 days later.
  it("35-day cycle moves the due date to 15 Oct, with consistent dating", () => {
    const r = pregnancy("lmp", "2026-01-01", 35, at(2026, 3, 12))!;
    expect(iso(r.due)).toBe("2026-10-15");
    expect(iso(r.conc)).toBe("2026-01-22"); // due - 266 = LMP + cycle - 14
    expect([r.weeks, r.dayOfWeek]).toEqual([9, 0]); // counted from due - 280 = 8 Jan
    expect(r.daysLeft).toBe(217);
    expect(r.weeks * 7 + r.dayOfWeek + r.daysLeft).toBe(280);
  });
  it("21-day cycle moves the due date to 1 Oct", () => {
    const r = pregnancy("lmp", "2026-01-01", 21, at(2026, 3, 12))!;
    expect(iso(r.due)).toBe("2026-10-01");
    expect(iso(r.conc)).toBe("2026-01-08");
    expect(r.weeks * 7 + r.dayOfWeek + r.daysLeft).toBe(280);
  });
  it("trimesters change at 13 and 28 weeks (NHS)", () => {
    const start = Date.UTC(2027, 0, 1);
    const at = (w: number, d: number) => start + (w * 7 + d) * 86_400_000 + 12 * 3_600_000;
    const tri = (w: number, d: number) => pregnancy("lmp", "2027-01-01", 28, at(w, d))!.trimester;
    expect([tri(12, 6), tri(13, 0), tri(27, 6), tri(28, 0)]).toEqual(["First", "Second", "Second", "Third"]);
  });
  it("cycle length limits", () => {
    expect(cycleProblem(0)).toBeNull();
    expect(cycleProblem(20)).toBeNull();
    expect(cycleProblem(45)).toBeNull();
    expect(cycleProblem(19)).not.toBeNull();
    expect(cycleProblem(46)).not.toBeNull();
  });

  it("gestational age and trimester boundaries (NHS: second from 13w0d, third from 28w0d)", () => {
    const p = (y: number, m: number, d: number) => pregnancy("lmp", "2026-01-01", 28, at(y, m, d))!;
    expect([p(2026, 3, 12).weeks, p(2026, 3, 12).dayOfWeek]).toEqual([10, 0]); // 70 days
    expect(p(2026, 4, 1).trimester).toBe("First"); // 12w6d
    expect(p(2026, 4, 2).trimester).toBe("Second"); // 13w0d = start of week 14
    expect(p(2026, 7, 9).trimester).toBe("Second"); // 27w0d (Third until 2026-12-11)
    expect(p(2026, 7, 15).trimester).toBe("Second"); // 27w6d
    expect(p(2026, 7, 16).trimester).toBe("Third"); // 28w0d
    expect(p(2026, 10, 8).daysLeft).toBe(0);
    expect(p(2026, 3, 12).daysLeft).toBe(210);
  });

  it("invalid dates are rejected", () => {
    expect(pregnancy("lmp", "2026-02-30", 28, at(2026, 3, 1))).toBeNull();
    expect(pregnancy("lmp", "", 28, at(2026, 3, 1))).toBeNull();
  });

  // Fixed 2026-12-01: a future LMP showed "0 wk 0 d" and "First"; an LMP two
  // years ago showed week 104 "Third". Both now carry a status and a notice.
  it("future LMP and gestation over 44 weeks are flagged", () => {
    expect(pregnancy("lmp", "2026-06-01", 28, at(2026, 3, 1))!.status).toBe("future");
    expect(pregnancy("lmp", "2024-03-01", 28, at(2026, 3, 1))!.status).toBe("past");
    // 44 weeks exactly is still shown; one day more is not.
    expect(pregnancy("lmp", "2026-01-01", 28, at(2026, 11, 5))!.status).toBe("ok"); // 308 days
    expect(pregnancy("lmp", "2026-01-01", 28, at(2026, 11, 6))!.status).toBe("past");
    expect(pregnancy("lmp", "2026-03-01", 28, at(2026, 3, 1))!.status).toBe("ok"); // day 0
    expect(pregnancy("lmp", "2026-03-02", 28, at(2026, 3, 1))!.status).toBe("future");
  });

  it("renders a notice and dashes for a future LMP", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(at(2026, 3, 12));
    const d = mount(Pregnancy);
    d.set("#date", "2026-06-01");
    expect(d.q("#range-notice")).not.toBeNull();
    expect(d.text("#week")).toBe("-");
    expect(d.text("#tri")).toBe("-");
    expect(d.text("#left")).toBe("-");
    d.set("#date", "2026-01-01");
    d.set("#cycle", "60");
    expect(d.q("#cycle-notice")).not.toBeNull();
    expect(d.text("#due")).toBe("-");
    d.set("#cycle", "35");
    expect(d.q("#cycle-notice")).toBeNull();
    expect(d.text("#due")).toBe("15 Oct 2026");
  });

  it("renders the due date for a chosen LMP", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(at(2026, 3, 12));
    const d = mount(Pregnancy);
    // Default is 70 days before today.
    expect(d.text("#week")).toBe("10 wk 0 d");
    d.set("#date", "2026-01-01");
    expect(d.text("#due")).toBe("8 Oct 2026");
    expect(d.text("#conc")).toBe("15 Jan 2026");
    expect(d.text("#week")).toBe("10 wk 0 d");
    expect(d.text("#tri")).toBe("First");
    expect(d.text("#left")).toBe("210 days");
    d.set("#method", "conception");
    d.set("#date", "2026-01-15");
    expect(d.text("#due")).toBe("8 Oct 2026");
  });
});
