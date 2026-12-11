// Discount and time duration calculators: direct formula tests plus render
// tests of the two components.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import DiscountCalculator from "@/calculators/everyday/discount-calculator";
import TimeDurationCalculator from "@/calculators/time/time-duration-calculator";
import { applyDiscounts, combinedDiscountPct, discountProblem } from "@/formulas/discount";
import {
  dayOffsetLabel,
  decimalHours,
  durationBetween,
  formatDuration,
  formatTime12,
  formatTime24,
  parseTime,
  readDuration,
  shiftTime,
  splitMinutes,
  sumDurations,
} from "@/formulas/duration";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 9);

/* ------------------------------------------------------------ Formulas */

describe("discount formula", () => {
  it("single discount", () => {
    const r = applyDiscounts(80, 25);
    close(r.beforeTax, 60);
    close(r.finalPrice, 60);
    close(r.saved, 20);
    close(r.effectivePct, 25);
    close(r.tax, 0);
  });

  it("0% leaves the price unchanged", () => {
    const r = applyDiscounts(49.99, 0);
    close(r.finalPrice, 49.99);
    close(r.saved, 0);
    close(r.effectivePct, 0);
  });

  it("100% makes it free, and tax on zero is zero", () => {
    const r = applyDiscounts(49.99, 100, 0, 8);
    close(r.finalPrice, 0);
    close(r.tax, 0);
    close(r.saved, 49.99);
    close(r.effectivePct, 100);
  });

  it("stacked discounts multiply and the order does not matter", () => {
    const a = applyDiscounts(150, 20, 10);
    const b = applyDiscounts(150, 10, 20);
    close(a.afterFirst, 120);
    close(a.beforeTax, 108);
    close(b.beforeTax, 108);
    close(a.effectivePct, 28);
    close(combinedDiscountPct(20, 10), 28);
    close(combinedDiscountPct(50, 50), 75);
    close(applyDiscounts(60, 50, 50).finalPrice, 15);
  });

  it("tax is added on the discounted price", () => {
    const r = applyDiscounts(80, 25, 10, 8);
    close(r.beforeTax, 54);
    close(r.tax, 4.32);
    close(r.finalPrice, 58.32);
    close(r.saved, 26);
    close(r.effectivePct, 32.5);
    // Tax first, discount second gives the same total.
    close(applyDiscounts(250, 30, 0, 8.25).finalPrice, 250 * 1.0825 * 0.7);
  });

  it("zero price has a 0% effective discount, not NaN", () => {
    expect(applyDiscounts(0, 30).effectivePct).toBe(0);
  });

  it("rejects invalid input", () => {
    expect(discountProblem(80, 25, 10, 8)).toBeNull();
    expect(discountProblem(0, 0, 0, 0)).toBeNull();
    expect(discountProblem(80, 100, 100, 100)).toBeNull();
    expect(discountProblem(-1, 10)).toMatch(/price/);
    expect(discountProblem(80, 101)).toMatch(/discount/);
    expect(discountProblem(80, -5)).toMatch(/discount/);
    expect(discountProblem(80, 10, 120)).toMatch(/extra/);
    expect(discountProblem(80, 10, 0, -1)).toMatch(/tax/i);
    expect(discountProblem(NaN, 10)).not.toBeNull();
  });
});

describe("duration formulas", () => {
  it("parses and formats times", () => {
    expect(parseTime("09:00")).toBe(540);
    expect(parseTime("9:05")).toBe(545);
    expect(parseTime("23:59")).toBe(1439);
    expect(parseTime("00:00")).toBe(0);
    expect(parseTime("17:30:00")).toBe(1050);
    expect(parseTime("24:00")).toBeNull();
    expect(parseTime("12:60")).toBeNull();
    expect(parseTime("")).toBeNull();
    expect(parseTime("noon")).toBeNull();
    expect(formatTime24(125)).toBe("02:05");
    expect(formatTime24(-30)).toBe("23:30");
    expect(formatTime12(0)).toBe("12:00 AM");
    expect(formatTime12(720)).toBe("12:00 PM");
    expect(formatTime12(1350)).toBe("10:30 PM");
  });

  it("duration within a day", () => {
    const r = durationBetween(540, 1050, false);
    expect(r).toEqual({ ok: true, minutes: 510 });
    expect(formatDuration(510)).toBe("8 h 30 min");
    expect(decimalHours(510)).toBe(8.5);
    expect(splitMinutes(465)).toEqual({ hours: 7, minutes: 45 });
    expect(decimalHours(20)).toBe(0.33);
  });

  it("midnight crossing needs the next-day flag", () => {
    expect(durationBetween(1320, 360, false).ok).toBe(false);
    expect(durationBetween(1320, 360, true)).toEqual({ ok: true, minutes: 480 });
    expect(durationBetween(1410, 435, true)).toEqual({ ok: true, minutes: 465 });
  });

  it("same time is 0 h, or exactly 24 h on the next day", () => {
    expect(durationBetween(720, 720, false)).toEqual({ ok: true, minutes: 0 });
    expect(durationBetween(720, 720, true)).toEqual({ ok: true, minutes: 1440 });
    expect(formatDuration(1440)).toBe("24 h 0 min");
  });

  it("adds and subtracts across midnight", () => {
    expect(shiftTime(1335, 230, "add")).toEqual({ time: 125, dayOffset: 1 });
    expect(shiftTime(450, 540, "subtract")).toEqual({ time: 1350, dayOffset: -1 });
    expect(shiftTime(880, 95, "add")).toEqual({ time: 975, dayOffset: 0 });
    expect(shiftTime(1080, 30 * 60, "add")).toEqual({ time: 0, dayOffset: 2 });
    expect(shiftTime(0, 0, "subtract")).toEqual({ time: 0, dayOffset: 0 });
    expect(dayOffsetLabel(0)).toBe("");
    expect(dayOffsetLabel(1)).toBe("next day");
    expect(dayOffsetLabel(-1)).toBe("previous day");
    expect(dayOffsetLabel(3)).toBe("+3 days");
    expect(dayOffsetLabel(-2)).toBe("-2 days");
  });

  it("reads durations and rejects invalid ones", () => {
    expect(readDuration("3", "50")).toEqual({ ok: true, minutes: 230 });
    expect(readDuration("", "90")).toEqual({ ok: true, minutes: 90 });
    expect(readDuration("", "")).toEqual({ ok: true, minutes: 0 });
    expect(readDuration("-1", "0").ok).toBe(false);
    expect(readDuration("1.5", "0").ok).toBe(false);
    expect(readDuration("1", "abc").ok).toBe(false);
    expect(readDuration("10001", "0").ok).toBe(false);
  });

  it("sums durations", () => {
    expect(sumDurations([465, 510, 410])).toBe(1385);
    expect(formatDuration(1385)).toBe("23 h 5 min");
    expect(decimalHours(1385)).toBe(23.08);
    expect(sumDurations([])).toBe(0);
  });
});

/* ---------------------------------------------------------- Components */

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

describe("DiscountCalculator", () => {
  it("shows the default result", () => {
    const d = mount(DiscountCalculator);
    expect(d.text("#final-value")).toBe("$60.00");
    expect(d.text("#saved-value")).toBe("$20.00");
    expect(d.text("#pretax-value")).toBe("$60.00");
    expect(d.text("#effective-value")).toBe("25%");
    expect(d.q("#problem")).toBeNull();
  });

  it("applies an extra discount and tax", () => {
    const d = mount(DiscountCalculator);
    d.click("#use-extra");
    d.click("#use-tax");
    d.set("#extra", "10");
    d.set("#tax", "8");
    expect(d.text("#pretax-value")).toBe("$54.00");
    expect(d.text("#tax-value")).toBe("$4.32");
    expect(d.text("#final-value")).toBe("$58.32");
    expect(d.text("#saved-value")).toBe("$26.00");
    expect(d.text("#effective-value")).toBe("32.5%");
  });

  it("shows a notice for a discount over 100% and blanks the results", () => {
    const d = mount(DiscountCalculator);
    d.set("#discount", "120");
    expect(d.q("#problem")?.getAttribute("role")).toBe("alert");
    expect(d.text("#problem")).toMatch(/between 0% and 100%/);
    expect(d.text("#final-value")).toBe("-");
    d.set("#discount", "100");
    expect(d.q("#problem")).toBeNull();
    expect(d.text("#final-value")).toBe("$0.00");
  });

  it("shows a notice for a negative price", () => {
    const d = mount(DiscountCalculator);
    d.set("#price", "-5");
    expect(d.text("#problem")).toMatch(/price/);
  });
});

describe("TimeDurationCalculator", () => {
  it("shows the default duration", () => {
    const d = mount(TimeDurationCalculator);
    expect(d.text("#dur-value")).toBe("8 h 30 min");
    expect(d.text("#dec-value")).toBe("8.50");
    expect(d.text("#mins-value")).toBe("510");
  });

  it("asks for the next-day option when the end is earlier, then crosses midnight", () => {
    const d = mount(TimeDurationCalculator);
    d.set("#start", "22:00");
    d.set("#end", "06:00");
    expect(d.text("#problem")).toMatch(/Ends the next day/);
    expect(d.text("#dur-value")).toBe("-");
    d.click("#next-day");
    expect(d.q("#problem")).toBeNull();
    expect(d.text("#dur-value")).toBe("8 h 0 min");
  });

  it("treats the same time next day as exactly 24 hours", () => {
    const d = mount(TimeDurationCalculator);
    d.set("#start", "12:00");
    d.set("#end", "12:00");
    expect(d.text("#dur-value")).toBe("0 h 0 min");
    d.click("#next-day");
    expect(d.text("#dur-value")).toBe("24 h 0 min");
    expect(d.text("#mins-value")).toBe("1,440");
  });

  it("shows a notice when a time is missing", () => {
    const d = mount(TimeDurationCalculator);
    d.set("#end", "");
    expect(d.text("#problem")).toMatch(/start time and an end time/);
  });

  it("adds past midnight and subtracts into the previous day", () => {
    const d = mount(TimeDurationCalculator);
    d.click('[data-mode="shift"]');
    expect(d.text("#shift-value")).toBe("02:05");
    expect(d.text("#shift12-value")).toBe("2:05 AM");
    expect(d.text("#day-value")).toBe("next day");
    d.set("#base", "07:30");
    d.set("#op", "subtract");
    d.set("#add-h", "9");
    d.set("#add-m", "0");
    expect(d.text("#shift-value")).toBe("22:30");
    expect(d.text("#day-value")).toBe("previous day");
  });

  it("shows a notice for a negative duration", () => {
    const d = mount(TimeDurationCalculator);
    d.click('[data-mode="shift"]');
    d.set("#add-m", "-5");
    expect(d.text("#problem")).toMatch(/whole numbers/);
    expect(d.text("#shift-value")).toBe("-");
  });

  it("totals several durations, adds and removes rows", () => {
    const d = mount(TimeDurationCalculator);
    d.click('[data-mode="sum"]');
    expect(d.text("#sum-value")).toBe("23 h 5 min");
    expect(d.text("#sum-dec-value")).toBe("23.08");
    d.click("#add-row");
    d.set("#row-h-3", "1");
    d.set("#row-m-3", "55");
    expect(d.text("#sum-value")).toBe("25 h 0 min");
    expect(d.text("#sum-count")).toBe("4");
    d.click("#remove-0");
    expect(d.text("#sum-value")).toBe("17 h 15 min");
    d.set("#row-m-0", "1.5");
    expect(d.text("#problem")).toMatch(/Row 1/);
    expect(d.text("#sum-value")).toBe("-");
  });
});
