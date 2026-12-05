// Time card calculator: daily and weekly hours against hand-worked values,
// overtime pay, share-link days, and a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import TimeCardCalculator from "@/calculators/time/time-card-calculator";
import { dayHours, decodeDays, encodeDays, hoursMinutes, timeCard, timeCardProblem, weeklyPay } from "@/formulas/time-card";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const noPay = { rate: 0, overtime: true, afterHours: 40, multiplier: 1.5 };
const OFF = { start: "", end: "", breakMin: 0 };
afterEach(() => window.history.replaceState({}, "", "/"));

describe("time card formula", () => {
  it("daily hours", () => {
    expect(dayHours({ start: "09:00", end: "17:00", breakMin: 30 }).minutes).toBe(450); // 8 h - 30 min
    expect(dayHours({ start: "08:30", end: "17:15", breakMin: 45 }).minutes).toBe(480);
    expect(dayHours(OFF)).toMatchObject({ minutes: 0, off: true, problem: null });
  });

  it("overnight shifts", () => {
    // 22:00 to 06:00 is 8 h; minus 30 min = 7 h 30 min.
    expect(dayHours({ start: "22:00", end: "06:00", breakMin: 30 })).toMatchObject({ minutes: 450, overnight: true });
    expect(dayHours({ start: "18:00", end: "02:30", breakMin: 0 }).minutes).toBe(510);
  });

  it("weekly total and days worked", () => {
    const d = { start: "09:00", end: "17:00", breakMin: 30 };
    const r = timeCard([d, d, d, d, d, OFF, OFF], noPay);
    expect(r.totalMinutes).toBe(37 * 60 + 30);
    expect(r.daysWorked).toBe(5);
    expect(hoursMinutes(r.totalMinutes)).toBe("37:30");
  });

  it("pay with and without overtime", () => {
    // 49 h at 20: 40 x 20 = 800, 9 x 30 = 270.
    const p = weeklyPay(49 * 60, { rate: 20, overtime: true, afterHours: 40, multiplier: 1.5 });
    close(p.regularPay, 800);
    close(p.overtimePay, 270);
    close(p.total, 1070);
    close(weeklyPay(49 * 60, { rate: 20, overtime: false, afterHours: 40, multiplier: 1.5 }).total, 980);
    // Under the limit: no overtime. 37.5 x 12.50 = 468.75.
    const uk = weeklyPay(2250, { rate: 12.5, overtime: true, afterHours: 40, multiplier: 1.5 });
    close(uk.overtimePay, 0);
    close(uk.total, 468.75);
    // Exact minutes: 470 min at 20 = 156.666...
    close(weeklyPay(470, { ...noPay, rate: 20 }).total, 156.6667, 3);
  });

  it("problems", () => {
    const week = (d: { start: string; end: string; breakMin: number }) => [d, OFF, OFF, OFF, OFF, OFF, OFF];
    expect(timeCardProblem(week({ start: "09:00", end: "", breakMin: 0 }), noPay)).toMatch(/Monday/);
    expect(timeCardProblem(week({ start: "09:00", end: "09:00", breakMin: 0 }), noPay)).toMatch(/same/);
    expect(timeCardProblem(week({ start: "09:00", end: "10:00", breakMin: 60 }), noPay)).toMatch(/break/);
    expect(timeCardProblem(week({ start: "09:00", end: "10:00", breakMin: -5 }), noPay)).toMatch(/negative/);
    expect(timeCardProblem(week(OFF), { ...noPay, rate: 10, multiplier: 0.5 })).toMatch(/overtime/);
    expect(timeCardProblem(week({ start: "09:00", end: "17:00", breakMin: 30 }), noPay)).toBeNull();
  });

  it("days survive a share link and bad ones are refused", () => {
    const days = [
      { start: "09:00", end: "17:00", brk: "30" },
      { start: "22:00", end: "06:00", brk: "" },
      ...Array.from({ length: 5 }, () => ({ start: "", end: "", brk: "" })),
    ];
    const s = encodeDays(days);
    expect(s).toBe("0900-1700-30_2200-0600-_--_--_--_--_--");
    expect(decodeDays(s)).toEqual(days);
    expect(decodeDays("0900-1700-30")).toBeNull(); // needs 7 days
    expect(decodeDays("2500-1700-30_--_--_--_--_--_--")).toBeNull(); // hour 25
    expect(decodeDays("0900-1700-30_--_--_--_--_--_--;x")).toBeNull();
  });
});

describe("time card component", () => {
  const mount = () => {
    const { container } = render(<TimeCardCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) => act(() => void fireEvent.change(q(s)!, { target: { value } }));
    return { q, text, set };
  };

  it("default week: Mon-Fri 9 to 5 with 30 min break", () => {
    const d = mount();
    expect(d.text("#total-hm")).toBe("37 h 30 min");
    expect(d.text("#total-dec")).toBe("37.50 hours");
    expect(d.text("#days-worked")).toBe("5");
    expect(d.text("#day-0")).toBe("7:30 (7.50 h)");
    expect(d.text("#day-5")).toBe("Day off");
    expect(d.q("#weekly-pay")).toBeNull();
  });

  it("overnight Saturday and pay with overtime", () => {
    const d = mount();
    d.set("#start-5", "22:00");
    d.set("#end-5", "06:00");
    d.set("#break-5", "30");
    expect(d.text("#day-5")).toBe("7:30 (7.50 h), overnight");
    expect(d.text("#total-hm")).toBe("45 h 0 min");
    d.set("#rate", "20");
    // 40 x 20 = 800; 5 x 30 = 150.
    expect(d.text("#regular-pay")).toBe("$800.00");
    expect(d.text("#overtime-pay")).toBe("$150.00");
    expect(d.text("#weekly-pay")).toBe("$950.00");
  });

  it("a shared link fills the days", () => {
    window.history.replaceState({}, "", "/time/time-card-calculator?days=0800-1630-30_--_--_--_--_--_--&rate=10");
    const d = mount();
    expect(d.text("#total-hm")).toBe("8 h 0 min");
    expect(d.text("#weekly-pay")).toBe("$80.00");
  });

  it("a half-filled day shows a notice and dashes", () => {
    const d = mount();
    d.set("#end-2", "");
    expect(d.text("#total-hm")).toBe("-");
    expect(d.text("#problem")).toMatch(/Wednesday/);
  });
});
