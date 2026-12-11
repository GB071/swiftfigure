// Independent correctness audit (2026-12-01) of the math & units tools:
// percentage, age, date, area, volume, length, weight, temperature,
// speed-distance-time, scientific and random number.
//
// Reference values come from standard definitions, not from our code:
// - Length/mass: NIST SP 811 Appendix B and NIST HB 44 Appendix C; the 1959
//   international yard and pound agreement: 1 in = 2.54 cm exactly,
//   1 yd = 0.9144 m exactly, 1 lb = 0.45359237 kg exactly. Derived exactly:
//   1 oz = 1/16 lb = 0.028349523125 kg, 1 st = 14 lb = 6.35029318 kg,
//   short ton = 2000 lb = 907.18474 kg, long ton = 2240 lb = 1016.0469088 kg,
//   international nautical mile = 1852 m exactly, 1 mile = 1609.344 m.
// - Temperature: K = C + 273.15 (SI), F = C * 9/5 + 32, R = K * 9/5.
// - Calendar: proleptic Gregorian day numbers from the "days from civil"
//   algorithm (H. Hinnant, chrono-compatible low-level date algorithms),
//   implemented below with integer maths only and no Date object.
// - Geometry: textbook area and volume formulas.
//
// Checks marked "FIXED 2026-12-01" were confirmed bugs found by this audit
// and fixed the same day; they guard against regressions.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Age from "@/calculators/time/age-calculator";
import Area from "@/calculators/math/area-calculator";
import DateCalc from "@/calculators/time/date-calculator";
import Length from "@/calculators/conversion/length-converter";
import Percentage from "@/calculators/math/percentage-calculator";
import RandomNumber from "@/calculators/generators/random-number";
import Scientific from "@/calculators/math/scientific-calculator";
import Sdt from "@/calculators/physics/speed-distance-time";
import Temperature from "@/calculators/conversion/temperature-converter";
import Volume from "@/calculators/math/volume-calculator";
import Weight from "@/calculators/conversion/weight-converter";
import { addDays, ageBetween, dayValue, daysBetween, parseDay, todayValue } from "@/formulas/dates";
import { AREA_SHAPES, VOLUME_SHAPES } from "@/formulas/geometry";
import { decreaseBy, fmtPct, increaseBy, percentChange, percentOf, whatPercent } from "@/formulas/percentage";
import { randomIntegers } from "@/formulas/random";
import { evalExpr, evaluate, fact, openBrackets } from "@/formulas/scientific";
import { convertLength, convertTemperature, convertWeight, sdtProblem, speedDistanceTime, temperatureProblem } from "@/formulas/units";
import { inZone } from "../parity/hm-helpers";

/* ------------------------------------------------------------ Helpers */

type Ui = { q: (s: string) => HTMLElement; text: (s: string) => string; set: (s: string, v: string) => void; click: (s: string) => void; container: HTMLElement };

function ui(C: ComponentType): Ui {
  const { container } = render(<C />);
  const q = (s: string) => {
    const el = container.querySelector(s.startsWith("[") || s.startsWith(".") ? s : "#" + s);
    if (!el) throw new Error("no element " + s);
    return el as HTMLElement;
  };
  return {
    container,
    q,
    text: (s) => (q(s).tagName === "INPUT" || q(s).tagName === "TEXTAREA" ? (q(s) as HTMLInputElement).value : (q(s).textContent ?? "")),
    set: (s, v) => act(() => void fireEvent.change(q(s), { target: { value: v } })),
    click: (s) => act(() => void fireEvent.click(q(s))),
  };
}

/** Days since 1970-01-01 for a proleptic Gregorian date (Hinnant's days_from_civil). */
function civil(y: number, m: number, d: number): number {
  y -= m <= 2 ? 1 : 0;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}
const ymd = (s: string) => s.split("-").map(Number) as [number, number, number];
const dn = (s: string) => civil(...ymd(s));
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const monthLen = (y: number, m: number) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** 1970-01-01 was a Thursday. */
const weekday = (s: string) => WEEKDAYS[(((dn(s) + 4) % 7) + 7) % 7];

/**
 * Reference age (the owner's clamp convention, 2026-12-01): whole months =
 * number of monthly anniversaries on or before the reference day, where an
 * anniversary the month lacks is clamped to the month's last day (31 Jan ->
 * 28/29 Feb, 29 Feb -> 28 Feb in common years); days = days since the last
 * anniversary. Integer calendar maths only, no Date.
 */
function refAge(dob: string, ref: string) {
  const [by, bm, bd] = ymd(dob);
  let months = 0;
  for (;;) {
    const k = months + 1;
    const y = by + Math.floor((bm - 1 + k) / 12);
    const m = ((bm - 1 + k) % 12) + 1;
    const d = Math.min(bd, monthLen(y, m));
    if (civil(y, m, d) > dn(ref)) break;
    months = k;
  }
  const y = by + Math.floor((bm - 1 + months) / 12);
  const m = ((bm - 1 + months) % 12) + 1;
  const last = civil(y, m, Math.min(bd, monthLen(y, m)));
  return { years: Math.floor(months / 12), months: months % 12, days: dn(ref) - last, totalMonths: months, totalDays: dn(ref) - dn(dob) };
}

/** Reference next birthday: the first clamped yearly anniversary after `ref`, as day number. */
function refNext(dob: string, ref: string): number {
  const [, bm, bd] = ymd(dob);
  for (let y = ymd(ref)[0]; ; y++) {
    const n = civil(y, bm, Math.min(bd, monthLen(y, bm)));
    if (n > dn(ref)) return n;
  }
}

const ZONES = ["UTC", "America/Los_Angeles", "America/New_York", "Europe/London", "Asia/Kathmandu", "Pacific/Auckland"];

afterEach(() => {
  vi.restoreAllMocks();
});

/* ======================================================== Percentage */

describe("percentage calculator", () => {
  it("X% of Y", () => {
    expect(percentOf(15, 200)).toBeCloseTo(30, 12);
    expect(percentOf(0, 200)).toBe(0);
    expect(percentOf(12.5, 80)).toBeCloseTo(10, 12);
    expect(percentOf(150, 40)).toBeCloseTo(60, 12);
    expect(percentOf(-10, 50)).toBeCloseTo(-5, 12);
    expect(percentOf(4, 75)).toBeCloseTo(percentOf(75, 4), 12); // article: X% of Y = Y% of X = 3
    expect(percentOf(4, 75)).toBeCloseTo(3, 12);
    expect(percentOf(18, 50)).toBeCloseTo(9, 12);
    expect(percentOf(15, 1240)).toBeCloseTo(186, 12);
    expect(percentOf(1, 1e15)).toBeCloseTo(1e13, 0);
  });

  it("X is what % of Y", () => {
    expect(whatPercent(50, 200)).toBeCloseTo(25, 12);
    expect(whatPercent(38, 50)).toBeCloseTo(76, 12);
    expect(whatPercent(1, 3)).toBeCloseTo(33.3333333, 6);
    expect(whatPercent(300, 200)).toBeCloseTo(150, 12);
  });

  it("percentage change", () => {
    // Article table: (from, to, change %)
    const rows: [number, number, number][] = [
      [100, 150, 50],
      [150, 100, -33.333333],
      [80, 100, 25],
      [100, 80, -20],
      [200, 50, -75],
      [50, 200, 300],
      [4.2, 5.1, 21.428571],
      [4, 6, 50],
    ];
    for (const [a, b, want] of rows) expect(percentChange(a, b)).toBeCloseTo(want, 5);
    expect(percentChange(7, 7)).toBe(0);
  });

  it("increase and decrease by Y%", () => {
    expect(increaseBy(500, 20)).toBeCloseTo(600, 12);
    expect(decreaseBy(500, 20)).toBeCloseTo(400, 12);
    expect(decreaseBy(2000, 30)).toBeCloseTo(1400, 12);
    expect(increaseBy(1000, 18)).toBeCloseTo(1180, 12);
    expect(decreaseBy(1180, 18)).toBeCloseTo(967.6, 12); // article: subtracting is wrong
    expect(decreaseBy(decreaseBy(1000, 10), 10)).toBeCloseTo(810, 12);
    expect(increaseBy(increaseBy(100, 10), 10)).toBeCloseTo(121, 12);
    expect(decreaseBy(100, 100)).toBe(0);
    expect(decreaseBy(100, 150)).toBeCloseTo(-50, 12);
    expect(increaseBy(100, -10)).toBeCloseTo(90, 12);
  });

  it("display rounding is 3 decimals and hides float noise", () => {
    expect(fmtPct(whatPercent(1, 3))).toBe("33.333");
    expect(fmtPct(whatPercent(2, 3))).toBe("66.667");
    expect(fmtPct(percentOf(0.1, 0.2 * 1000))).toBe("0.2");
    expect(fmtPct(increaseBy(19.99, 7.5))).toBe("21.489"); // 21.48925
  });

  // FIXED 2026-12-01 (was a bug): "50 is what % of 0" and "% change from 0"
  // are undefined; the page showed "= 0%".
  it("division by zero is undefined, not 0%", () => {
    expect(whatPercent(50, 0)).toBeNaN();
    expect(whatPercent(0, 0)).toBeNaN();
    expect(percentChange(0, 50)).toBeNaN();
    expect(fmtPct(NaN)).toBe("undefined");
  });
  it("rendered: zero divisor shows 'undefined' and a notice, without a % sign", () => {
    const u = ui(Percentage);
    expect(u.container.querySelector("#p2r-notice")).toBeNull();
    u.set("p2b", "0");
    expect(u.text("p2r")).toBe("undefined");
    expect(u.q("p2r").parentElement!.textContent).not.toContain("%");
    expect(u.q("p2r-notice").textContent).toContain("total is 0");
    u.set("p3a", "0");
    expect(u.text("p3r")).toBe("undefined");
    expect(u.q("p3r-notice").textContent).toContain("starting value is 0");
    u.set("p3a", "40");
    expect(u.text("p3r")).toBe("275"); // 40 -> 150
    expect(u.container.querySelector("#p3r-notice")).toBeNull();
  });

  it("rendered: every section shows the right number", () => {
    const u = ui(Percentage);
    expect(u.text("p1r")).toBe("30");
    expect(u.text("p2r")).toBe("25");
    expect(u.text("p3r")).toBe("50");
    expect(u.text("p4r")).toBe("600");
    expect(u.text("p5r")).toBe("400");
    u.set("p1a", "17.5");
    u.set("p1b", "64");
    expect(u.text("p1r")).toBe("11.2");
    u.set("p2a", "1");
    u.set("p2b", "3");
    expect(u.text("p2r")).toBe("33.333");
    u.set("p3a", "150");
    u.set("p3b", "100");
    expect(u.text("p3r")).toBe("-33.333");
    u.set("p5b", "33");
    expect(u.text("p5r")).toBe("335");
  });
});

/* =============================================================== Age */

describe("age calculator", () => {
  it("matches the reference anniversary count for ordinary birth days", () => {
    const cases: [string, string][] = [
      ["1990-06-15", "2026-09-14"], // article worked example: 36 y 2 m 30 d
      ["1990-01-01", "2026-11-30"],
      ["2000-03-10", "2000-03-10"],
      ["2000-03-10", "2000-03-11"],
      ["1999-12-28", "2000-03-01"], // across a leap February
      ["2001-12-28", "2002-03-01"], // across a common February
      ["1985-03-15", "2026-03-14"],
      ["1985-03-15", "2026-03-15"],
      ["1900-02-28", "2000-02-28"], // 1900 not leap, 2000 leap
      ["2024-01-20", "2024-02-19"],
      ["2024-01-20", "2024-02-20"],
    ];
    for (const [dob, ref] of cases) {
      const a = ageBetween(dob, ref)!;
      const want = refAge(dob, ref);
      expect([a.years, a.months, a.days, a.totalMonths, a.totalDays], `${dob} -> ${ref}`).toEqual([
        want.years,
        want.months,
        want.days,
        want.totalMonths,
        want.totalDays,
      ]);
      expect(a.totalWeeks).toBe(Math.floor(want.totalDays / 7));
    }
  });

  it("article worked example and day totals", () => {
    const a = ageBetween("1990-06-15", "2026-09-14")!;
    expect([a.years, a.months, a.days]).toEqual([36, 2, 30]);
    // Article table "aged exactly 36": 13,149 days (36 x 365 + 9 leap days), 1,878 weeks.
    const b = ageBetween("1990-06-15", "2026-06-15")!;
    expect(b.totalDays).toBe(36 * 365 + 9);
    expect(b.totalDays).toBe(13149);
    expect(b.totalWeeks).toBe(1878);
    expect(b.totalDays * 24).toBe(315576);
    expect(b.totalDays * 24 * 60).toBe(18934560);
  });

  it("future reference dates and impossible dates are rejected", () => {
    expect(ageBetween("2026-01-02", "2026-01-01")).toBeNull();
    expect(ageBetween("2026-02-30", "2026-03-01")).toBeNull();
    expect(ageBetween("2025-02-29", "2026-03-01")).toBeNull(); // 2025 is not leap
    expect(ageBetween("1900-02-29", "2026-03-01")).toBeNull(); // 1900 is not leap
    expect(ageBetween("2000-02-29", "2026-03-01")).not.toBeNull();
    expect(parseDay("2026-13-01")).toBeNull();
  });

  it("next birthday for ordinary days, including on the birthday itself", () => {
    const a = ageBetween("1990-06-15", "2026-06-14")!;
    expect(dayValue(a.nextBirthday)).toBe("2026-06-15");
    expect(a.daysToNext).toBe(1);
    const b = ageBetween("1990-06-15", "2026-06-15")!;
    expect(dayValue(b.nextBirthday)).toBe("2027-06-15");
    expect(b.daysToNext).toBe(dn("2027-06-15") - dn("2026-06-15"));
  });

  it("29 February birthday: 28 Feb in common years (clamp), 29 Feb in leap years", () => {
    const a = ageBetween("2000-02-29", "2026-02-27")!;
    expect([a.years, a.months, a.days]).toEqual([25, 11, 29]); // last anniversary 29 Jan 2026
    const b = ageBetween("2000-02-29", "2026-02-28")!;
    expect([b.years, b.months, b.days]).toEqual([26, 0, 0]);
    const c = ageBetween("2000-02-29", "2026-03-01")!;
    expect([c.years, c.months, c.days]).toEqual([26, 0, 1]);
    const e = ageBetween("2000-02-29", "2028-02-28")!;
    expect([e.years, e.months, e.days]).toEqual([27, 11, 30]); // 2028 is leap: birthday is 29 Feb
    const f = ageBetween("2000-02-29", "2028-02-29")!;
    expect([f.years, f.months, f.days]).toEqual([28, 0, 0]);
    expect(dayValue(ageBetween("2000-02-29", "2026-01-10")!.nextBirthday)).toBe("2026-02-28");
    expect(dayValue(ageBetween("2000-02-29", "2026-02-28")!.nextBirthday)).toBe("2027-02-28");
    expect(dayValue(ageBetween("2000-02-29", "2028-01-10")!.nextBirthday)).toBe("2028-02-29");
  });

  // FIXED 2026-12-01 (was a bug): after the 2027 birthday had passed, the next
  // birthday was found by adding a year to a rolled-over date (1 Mar 2028),
  // but 2028 is a leap year, so it is 29 Feb 2028.
  it("29 February birthday: next birthday (owner's examples)", () => {
    expect(dayValue(ageBetween("2000-02-29", "2026-12-01")!.nextBirthday)).toBe("2027-02-28");
    expect(dayValue(ageBetween("2000-02-29", "2027-12-01")!.nextBirthday)).toBe("2028-02-29");
    const a = ageBetween("2000-02-29", "2027-03-05")!;
    expect(dayValue(a.nextBirthday)).toBe("2028-02-29");
    expect(a.daysToNext).toBe(dn("2028-02-29") - dn("2027-03-05"));
  });

  // FIXED 2026-12-01 (was a bug): birth day later than the length of the month before the reference
  // date gives NEGATIVE days. 31 Jan -> 1 Mar 2023 shows "0 yr 1 mo -2 d"
  // (dd = 1 - 31 + 28). Same for 30/31 Jan -> 1 or 2 Mar.
  // Now (clamp): an anniversary the month lacks is that month's last day, so
  // born 31 Jan the first month completes on 28 Feb 2023 and 1 Mar is
  // 1 month 1 day.
  it("days are never negative for month-end birth days", () => {
    const cases: [string, string][] = [
      ["2023-01-31", "2023-03-01"],
      ["2023-01-30", "2023-03-01"],
      ["1990-01-31", "2026-03-02"],
      ["1990-03-31", "2026-05-01"],
      ["1990-05-31", "2026-07-01"],
    ];
    for (const [dob, ref] of cases) {
      const a = ageBetween(dob, ref)!;
      expect(a.days, `${dob} -> ${ref}`).toBeGreaterThanOrEqual(0);
    }
    const a = ageBetween("2023-01-31", "2023-03-01")!;
    expect([a.years, a.months, a.days]).toEqual([0, 1, 1]); // owner's example
    expect([...Object.values(ageBetween("2023-01-31", "2023-02-27")!).slice(0, 3)]).toEqual([0, 0, 27]);
    expect([...Object.values(ageBetween("2023-01-31", "2023-02-28")!).slice(0, 3)]).toEqual([0, 1, 0]);
    expect([...Object.values(ageBetween("2023-01-31", "2023-03-30")!).slice(0, 3)]).toEqual([0, 1, 30]);
    expect([...Object.values(ageBetween("2023-01-31", "2023-03-31")!).slice(0, 3)]).toEqual([0, 2, 0]);
    expect([...Object.values(ageBetween("2024-01-31", "2024-02-29")!).slice(0, 3)]).toEqual([0, 1, 0]); // leap
    expect([...Object.values(ageBetween("2026-03-31", "2026-04-30")!).slice(0, 3)]).toEqual([0, 1, 0]); // 31 Mar -> 30 Apr
    expect([...Object.values(ageBetween("2026-03-31", "2026-05-01")!).slice(0, 3)]).toEqual([0, 1, 1]);
    const b = ageBetween("2023-01-30", "2023-03-02")!;
    expect([b.years, b.months, b.days]).toEqual([0, 1, 2]); // anniversary 28 Feb
  });

  it("exhaustive: every birth day in 2023-2024 against every day up to 800 days later", () => {
    const iso = (n: number) => dayValue(new Date(n * 86400000));
    for (let b = dn("2023-01-01"); b <= dn("2024-12-31"); b++) {
      const dob = iso(b);
      const bd = ymd(dob)[2];
      for (let r = b; r <= b + 800; r += 1) {
        const ref = iso(r);
        const a = ageBetween(dob, ref)!;
        expect(a.days >= 0 && a.days <= 30, `${dob} -> ${ref}`).toBe(true);
        expect(a.months >= 0 && a.months <= 11).toBe(true);
        expect(a.totalDays).toBe(r - b);
        // Never backwards: total elapsed time grows by exactly one day, and the
        // y/m/d breakdown either adds a day or completes a month (the clamped
        // anniversaries are distinct, increasing dates).
        if (r > b) {
          const p = ageBetween(dob, iso(r - 1))!;
          expect(a.totalDays).toBe(p.totalDays + 1);
          const ok = (a.totalMonths === p.totalMonths && a.days === p.days + 1) || (a.totalMonths === p.totalMonths + 1 && a.days === 0);
          expect(ok, `${dob} -> ${ref}`).toBe(true);
        }
        // Every birth day, month ends and 29 Feb included, matches the
        // independent clamp reference, and so does the next birthday.
        const w = refAge(dob, ref);
        if (a.years !== w.years || a.months !== w.months || a.days !== w.days) expect([a.years, a.months, a.days], `${dob} -> ${ref}`).toEqual([w.years, w.months, w.days]);
        const nb = refNext(dob, ref);
        if (a.daysToNext !== nb - r || dn(dayValue(a.nextBirthday)) !== nb) expect([dayValue(a.nextBirthday), a.daysToNext], `${dob} -> ${ref}`).toEqual([nb, nb - r]);
        expect(bd).toBeGreaterThan(0);
      }
    }
  });

  it("rendered: month-end birth day shows positive days", () => {
    const u = ui(Age);
    u.set("dob", "2023-01-31");
    u.set("ref", "2023-03-01");
    expect(u.text("age")).toBe("0 yr 1 mo 1 d");
    u.set("ref", "2023-02-28");
    expect(u.text("age")).toBe("0 yr 1 mo 0 d");
    u.set("dob", "2000-02-29");
    u.set("ref", "2026-12-01");
    expect(u.text("next")).toBe(`28 Feb 2027 (${dn("2027-02-28") - dn("2026-12-01")}d)`);
  });

  it("time-zone independent, including DST change weeks", () => {
    for (const tz of ZONES) {
      inZone(tz, () => {
        const a = ageBetween("1990-03-08", "2026-03-09")!; // NY DST starts 2026-03-08
        expect(a.totalDays).toBe(dn("2026-03-09") - dn("1990-03-08"));
        expect([a.years, a.months, a.days]).toEqual([36, 0, 1]);
        const b = ageBetween("2000-10-25", "2026-10-26")!; // London DST ends 2026-10-25
        expect([b.years, b.months, b.days]).toEqual([26, 0, 1]);
      });
    }
  });

  it("'today' is the visitor's local calendar day", () => {
    // 2026-03-08T06:30Z: 01:30 EST in New York (DST starts 02:00 that day),
    // 22:30 PST on 7 Mar in Los Angeles, 19:30 NZDT 8 Mar in Auckland.
    const t = new Date(Date.UTC(2026, 2, 8, 6, 30));
    expect(inZone("America/New_York", () => todayValue(t))).toBe("2026-03-08");
    expect(inZone("America/Los_Angeles", () => todayValue(t))).toBe("2026-03-07");
    expect(inZone("Pacific/Auckland", () => todayValue(t))).toBe("2026-03-08");
    expect(inZone("Europe/London", () => todayValue(new Date(Date.UTC(2026, 9, 24, 23, 30))))).toBe("2026-10-25"); // BST
  });

  it("rendered: worked example in several zones", () => {
    for (const tz of ["UTC", "America/New_York", "Pacific/Auckland"]) {
      inZone(tz, () => {
        const u = ui(Age);
        u.set("dob", "1990-06-15");
        u.set("ref", "2026-09-14");
        expect(u.text("age")).toBe("36 yr 2 mo 30 d");
        expect(u.text("months")).toBe("434 months");
        const days = dn("2026-09-14") - dn("1990-06-15");
        expect(u.text("days")).toBe(days.toLocaleString("en-US") + " days");
        expect(u.text("weeks")).toBe(Math.floor(days / 7) + " weeks");
        expect(u.text("next")).toBe(`15 Jun 2027 (${dn("2027-06-15") - dn("2026-09-14")}d)`);
        u.set("ref", "1980-01-01");
        expect(u.q("date-notice").textContent).toContain("before the date of birth");
      });
    }
  });
});

/* ============================================================== Date */

describe("date calculator", () => {
  it("days between = difference of day numbers (end date not counted)", () => {
    const cases: [string, string][] = [
      ["2026-01-01", "2026-01-02"],
      ["2026-01-01", "2026-09-14"], // article: 256
      ["2024-02-28", "2024-03-01"], // leap: 2
      ["2023-02-28", "2023-03-01"], // common: 1
      ["1900-02-28", "1900-03-01"], // 1900 not leap: 1
      ["2000-02-28", "2000-03-01"], // 2000 leap: 2
      ["1970-01-01", "2038-01-19"],
      ["2026-12-31", "2026-01-01"], // order does not matter
    ];
    for (const [a, b] of cases) expect(daysBetween(a, b), `${a} -> ${b}`).toBe(Math.abs(dn(b) - dn(a)));
    expect(daysBetween("2026-01-01", "2026-09-14")).toBe(256);
    expect(daysBetween("2026-05-05", "2026-05-05")).toBe(0);
    expect(daysBetween("2026-02-29", "2026-03-01")).toBeNull();
  });

  it("add and subtract days across month ends, year ends and leap days", () => {
    const cases: [string, number, string][] = [
      ["2026-09-14", 90, "2026-12-13"], // article
      ["2026-01-31", 1, "2026-02-01"],
      ["2024-02-28", 1, "2024-02-29"],
      ["2023-02-28", 1, "2023-03-01"],
      ["2026-12-31", 1, "2027-01-01"],
      ["2026-03-01", -1, "2026-02-28"],
      ["2024-03-01", -1, "2024-02-29"],
      ["2026-01-01", -365, "2025-01-01"],
      ["2000-01-01", 36525, "2100-01-01"],
    ];
    for (const [s, n, want] of cases) {
      const r = addDays(s, n)!;
      expect(dayValue(r), `${s} + ${n}`).toBe(want);
      expect(dn(dayValue(r)) - dn(s)).toBe(n);
    }
  });

  it("DST change weeks in New York and London do not cause off-by-one", () => {
    const spans: [string, string][] = [
      ["2026-03-07", "2026-03-09"], // US spring forward 2026-03-08
      ["2026-03-28", "2026-03-30"], // UK spring forward 2026-03-29
      ["2026-10-24", "2026-10-26"], // UK fall back 2026-10-25
      ["2026-10-31", "2026-11-02"], // US fall back 2026-11-01
    ];
    for (const tz of ZONES) {
      inZone(tz, () => {
        for (const [a, b] of spans) {
          expect(daysBetween(a, b), `${tz} ${a}`).toBe(2);
          expect(dn(dayValue(addDays(a, 1)!)) - dn(a), tz).toBe(1);
          expect(dayValue(addDays(a, 2)!)).toBe(b);
          expect(dayValue(addDays(b, -2)!)).toBe(a);
        }
        expect(daysBetween("2026-01-01", "2027-01-01")).toBe(365);
      });
    }
  });

  it("rendered: difference, approximations and resulting date with weekday, in several zones", () => {
    for (const tz of ["UTC", "America/New_York", "Europe/London", "Pacific/Auckland"]) {
      inZone(tz, () => {
        const u = ui(DateCalc);
        u.set("d1", "2026-03-07");
        u.set("d2", "2026-11-02");
        const n = dn("2026-11-02") - dn("2026-03-07");
        expect(u.text("dur")).toBe(n + " days");
        expect(u.text("wks")).toBe((n / 7).toFixed(1) + " wks");
        expect(u.text("mos")).toBe((n / 30.44).toFixed(1) + " mo");
        expect(u.text("yrs")).toBe((n / 365.25).toFixed(2) + " yr");
        u.set("d3", "2026-03-07");
        u.set("days", "1");
        expect(u.text("res")).toContain("8 Mar 2026");
        expect(u.text("res")).toContain(weekday("2026-03-08"));
        u.set("days", "-1");
        expect(u.text("res")).toContain("6 Mar 2026");
        u.set("d3", "2026-09-14");
        u.set("days", "90");
        expect(u.text("res")).toContain("13 Dec 2026");
        expect(u.text("res")).toContain(weekday("2026-12-13"));
      });
    }
  });
});

/* ===================================================== Area / volume */

describe("area calculator", () => {
  const A = (k: string, v: Record<string, number>) => AREA_SHAPES[k].calc(v);
  it("textbook formulas", () => {
    expect(A("rect", { length: 5, width: 3 })).toBe(15);
    expect(A("square", { side: 2.5 })).toBe(6.25);
    expect(A("circle", { radius: 4 })).toBeCloseTo(50.26548245743669, 12); // 16 pi
    expect(A("circle", { radius: 5 })).toBeCloseTo(78.53981633974483, 12);
    expect(A("triangle", { base: 6, height: 4 })).toBe(12);
    expect(A("trap", { a: 8, b: 5, height: 4 })).toBe(26);
    expect(A("parallel", { base: 7, height: 3 })).toBe(21);
    for (const k of Object.keys(AREA_SHAPES)) {
      const zero: Record<string, number> = {};
      for (const [id] of AREA_SHAPES[k].fields) zero[id] = 0;
      expect(A(k, zero)).toBe(0);
    }
  });

  // FIXED 2026-12-01 (was a bug, edge case): negative dimensions give a negative area (rect -2 x 3 =
  // -6.0000) or a positive area from a negative radius; inputs have min=0 but
  // typing "-2" is still accepted. Show a notice instead.
  it("negative dimensions are not turned into an area", () => {
    const u = ui(Area);
    u.set("length", "-2");
    u.set("width", "3");
    expect(u.text("result")).toBe("-");
    expect(u.q("shape-notice").textContent).toContain("Length cannot be negative");
    u.click('[data-s="circle"]');
    expect(u.container.querySelector("#shape-notice")).toBeNull();
    u.set("radius", "-4");
    expect(u.text("result")).toBe("-");
    u.set("radius", "4");
    expect(u.text("result")).toBe((16 * Math.PI).toFixed(4));
    expect(u.container.querySelector("#shape-notice")).toBeNull();
    u.set("radius", "0");
    expect(u.text("result")).toBe("0.0000");
  });

  it("rendered: each shape's result to 4 decimals", () => {
    const u = ui(Area);
    expect(u.text("result")).toBe("1.0000");
    u.set("length", "5");
    u.set("width", "3");
    expect(u.text("result")).toBe("15.0000");
    u.click('[data-s="circle"]');
    u.set("radius", "4");
    expect(u.text("result")).toBe((16 * Math.PI).toFixed(4));
    expect(u.text("formulaLbl")).toContain("radius");
    u.click('[data-s="trap"]');
    u.set("a", "8");
    u.set("b", "5");
    u.set("height", "4");
    expect(u.text("result")).toBe("26.0000");
  });
});

describe("volume calculator", () => {
  const V = (k: string, v: Record<string, number>) => VOLUME_SHAPES[k].calc(v);
  it("textbook formulas (article worked examples)", () => {
    expect(V("cube", { side: 3 })).toBe(27);
    expect(V("box", { l: 2, w: 3, h: 1.5 })).toBe(9);
    expect(V("cylinder", { r: 0.5, h: 2 })).toBeCloseTo(Math.PI / 2, 12); // 1.5708 m3
    expect(V("sphere", { r: 3 })).toBeCloseTo(36 * Math.PI, 12); // 113.097
    expect(V("cone", { r: 2, h: 6 })).toBeCloseTo(8 * Math.PI, 12); // 25.133
    expect(V("pyramid", { base: 16, h: 6 })).toBeCloseTo(32, 12); // base AREA, not side
    // A cone is a third of the cylinder with the same base and height.
    expect(V("cone", { r: 1.7, h: 2.3 }) * 3).toBeCloseTo(V("cylinder", { r: 1.7, h: 2.3 }), 12);
    // Scaling: doubling every length multiplies volume by 8.
    expect(V("sphere", { r: 2 }) / V("sphere", { r: 1 })).toBeCloseTo(8, 12);
  });

  it("rendered: every shape", () => {
    const u = ui(Volume);
    const want: [string, Record<string, string>, number][] = [
      ["cube", { side: "4" }, 64],
      ["box", { l: "2", w: "3", h: "1.5" }, 9],
      ["sphere", { r: "3" }, 36 * Math.PI],
      ["cylinder", { r: "0.5", h: "2" }, Math.PI / 2],
      ["cone", { r: "2", h: "6" }, 8 * Math.PI],
      ["pyramid", { base: "16", h: "6" }, 32],
    ];
    for (const [s, fields, v] of want) {
      u.click(`[data-s="${s}"]`);
      for (const [id, val] of Object.entries(fields)) u.set(id, val);
      expect(u.text("result"), s).toBe(v.toFixed(4));
    }
  });

  // FIXED 2026-12-01 (was a bug, edge case): a negative radius gave a positive
  // sphere volume and a negative side a negative cube volume.
  it("rendered: negative dimensions show a notice, not a volume", () => {
    const u = ui(Volume);
    u.set("side", "-2");
    expect(u.text("result")).toBe("-");
    expect(u.q("shape-notice").textContent).toContain("Side cannot be negative");
    u.click('[data-s="cylinder"]');
    u.set("r", "-1");
    u.set("h", "-1");
    expect(u.q("shape-notice").textContent).toContain("Radius and Height cannot be negative");
    u.set("r", "1");
    u.set("h", "1");
    expect(u.text("result")).toBe(Math.PI.toFixed(4));
  });
});

/* ======================================================== Converters */

// Exact SI values (NIST SP 811 / 1959 agreement), metres and kilograms per unit.
const M = { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852 };
const KG = { mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237, st: 6.35029318, shortTon: 907.18474, longTon: 1016.0469088 };
const LEN_KEY: Record<keyof typeof M, string> = {
  mm: "Millimeter (mm)",
  cm: "Centimeter (cm)",
  m: "Meter (m)",
  km: "Kilometer (km)",
  in: "Inch (in)",
  ft: "Foot (ft)",
  yd: "Yard (yd)",
  mi: "Mile (mi)",
  nmi: "Nautical mile",
};
const W_KEY: Record<keyof typeof KG, string> = {
  mg: "Milligram (mg)",
  g: "Gram (g)",
  kg: "Kilogram (kg)",
  t: "Metric ton",
  oz: "Ounce (oz)",
  lb: "Pound (lb)",
  st: "Stone (st)",
  shortTon: "Short ton (US)",
  longTon: "Long ton (UK)",
};
/** Relative error allowed by toPrecision(8) display: half a unit in the 8th significant digit. */
const sig8 = (got: number, want: number) => expect(Math.abs(got - want)).toBeLessThanOrEqual(Math.abs(want) * 5e-8 + 1e-300);

describe("length converter", () => {
  it("every unit pair matches exact SI factors to 8 significant digits", () => {
    for (const a of Object.keys(M) as (keyof typeof M)[])
      for (const b of Object.keys(M) as (keyof typeof M)[])
        for (const v of [1, 0.3, 12, 1234.5678]) sig8(convertLength(v, LEN_KEY[a], LEN_KEY[b]), (v * M[a]) / M[b]);
  });

  it("well-known exact values", () => {
    expect(convertLength(1, LEN_KEY.in, LEN_KEY.cm)).toBe(2.54);
    expect(convertLength(12, LEN_KEY.in, LEN_KEY.ft)).toBe(1);
    expect(convertLength(1, LEN_KEY.mi, LEN_KEY.ft)).toBe(5280);
    expect(convertLength(1, LEN_KEY.mi, LEN_KEY.yd)).toBe(1760);
    expect(convertLength(1, LEN_KEY.mi, LEN_KEY.in)).toBe(63360);
    expect(convertLength(6, LEN_KEY.ft, LEN_KEY.m)).toBe(1.8288);
    expect(convertLength(69, LEN_KEY.in, LEN_KEY.cm)).toBe(175.26);
    expect(convertLength(1, LEN_KEY.nmi, LEN_KEY.m)).toBe(1852);
    expect(convertLength(10, LEN_KEY.km, LEN_KEY.mi)).toBeCloseTo(6.2137119, 7);
    expect(convertLength(0, LEN_KEY.km, LEN_KEY.mi)).toBe(0);
    expect(convertLength(-3, LEN_KEY.m, LEN_KEY.cm)).toBe(-300);
  });

  it("rendered: both boxes convert", () => {
    const u = ui(Length);
    expect(u.text("v2")).toBe("3.2808399"); // 1 m / 0.3048
    u.set("v1", "100");
    expect(u.text("v2")).toBe("328.08399");
    u.set("v2", "6");
    expect(u.text("v1")).toBe("1.8288");
    u.set("u2", LEN_KEY.in);
    expect(u.text("v2")).toBe("72.000000".replace(/\.?0+$/, "")); // 1.8288 m = 72 in
  });
});

describe("weight converter", () => {
  it("article and tool agree with exact multiples where factors are consistent", () => {
    expect(convertWeight(1, W_KEY.lb, W_KEY.oz)).toBeCloseTo(16, 6);
    expect(convertWeight(1000, W_KEY.g, W_KEY.kg)).toBe(1);
    expect(convertWeight(1, W_KEY.t, W_KEY.kg)).toBe(1000);
    expect(convertWeight(70, W_KEY.kg, W_KEY.lb)).toBeCloseTo(154.32, 2); // article 154.3
    expect(convertWeight(150, W_KEY.lb, W_KEY.kg)).toBeCloseTo(68.04, 2); // article 68.0
    expect(convertWeight(11, W_KEY.st, W_KEY.kg)).toBeCloseTo(69.85, 2); // article 69.9
    expect(convertWeight(70, W_KEY.kg, W_KEY.st)).toBeCloseTo(11.02, 2); // article 11.02
    expect(convertWeight(500, W_KEY.g, W_KEY.oz)).toBeCloseTo(17.64, 2); // article 17.64
  });

  // FIXED 2026-12-01 (was a bug): the factor table used 6-significant-figure
  // approximations (lb 0.453592, oz 0.0283495, st 6.35029, short ton 907.185,
  // long ton 1016.05) while the page displays 8 significant digits, so the
  // 7th-8th digits were false: 1 kg -> 2.2046244 lb (exact 2.2046226);
  // 1 short ton -> 2000.0022 lb (exact 2000); 1 long ton -> 2240.0086 lb;
  // 1 stone -> 14.000004 lb. Now the exact factors.
  it("every unit pair matches exact SI factors to 8 significant digits", () => {
    for (const a of Object.keys(KG) as (keyof typeof KG)[])
      for (const b of Object.keys(KG) as (keyof typeof KG)[]) for (const v of [1, 7.5, 1000]) sig8(convertWeight(v, W_KEY[a], W_KEY[b]), (v * KG[a]) / KG[b]);
  });
  it("US short ton is exactly 2000 lb and UK long ton exactly 2240 lb", () => {
    expect(convertWeight(1, W_KEY.shortTon, W_KEY.lb)).toBe(2000);
    expect(convertWeight(1, W_KEY.longTon, W_KEY.lb)).toBe(2240);
    expect(convertWeight(1, W_KEY.st, W_KEY.lb)).toBe(14);
    expect(convertWeight(1, W_KEY.lb, W_KEY.kg)).toBe(0.45359237);
  });
  it("ton varieties are distinct (tonne vs short vs long)", () => {
    const t = convertWeight(1, W_KEY.t, W_KEY.lb);
    const s = convertWeight(1, W_KEY.shortTon, W_KEY.lb);
    const l = convertWeight(1, W_KEY.longTon, W_KEY.lb);
    expect(t).toBeCloseTo(2204.62, 1);
    expect(s).toBeCloseTo(2000, 1);
    expect(l).toBeCloseTo(2240, 1);
  });

  it("rendered: kg to lb and stone", () => {
    const u = ui(Weight);
    expect(+u.text("v2")).toBeCloseTo(2.20462, 4);
    u.set("v1", "70");
    expect(+u.text("v2")).toBeCloseTo(154.324, 2);
    u.set("u2", W_KEY.st);
    expect(+u.text("v2")).toBeCloseTo(11.0231, 3);
  });
  it("rendered: 1 kg shows 2.2046226 lb (8 digits as displayed)", () => {
    const u = ui(Weight);
    expect(u.text("v2")).toBe("2.2046226");
    u.set("u1", W_KEY.shortTon);
    expect(u.text("v2")).toBe("2000");
    u.set("u1", W_KEY.longTon);
    expect(u.text("v2")).toBe("2240");
    u.set("u2", W_KEY.kg);
    expect(u.text("v2")).toBe("1016.0469");
  });
});

describe("temperature converter", () => {
  const C = (v: number) => ({ C: v, F: (v * 9) / 5 + 32, K: v + 273.15, R: ((v + 273.15) * 9) / 5 });
  it("every scale pair at reference points", () => {
    for (const c of [-273.15, -40, -17.7777778, 0, 10, 20, 25, 37, 100, 180, 1000]) {
      const ref = C(c);
      for (const a of ["C", "F", "K", "R"] as const)
        for (const b of ["C", "F", "K", "R"] as const) expect(convertTemperature(ref[a], a, b), `${c} ${a}->${b}`).toBeCloseTo(ref[b], 5);
    }
  });
  it("named points", () => {
    expect(convertTemperature(-40, "C", "F")).toBe(-40);
    expect(convertTemperature(100, "C", "F")).toBe(212);
    expect(convertTemperature(98.6, "F", "C")).toBe(37);
    expect(convertTemperature(0, "K", "C")).toBe(-273.15);
    expect(convertTemperature(0, "K", "F")).toBe(-459.67);
    expect(convertTemperature(0, "K", "R")).toBe(0);
    expect(convertTemperature(491.67, "R", "C")).toBe(0);
    expect(convertTemperature(25, "C", "K")).toBe(298.15);
    expect(convertTemperature(-18, "C", "F")).toBeCloseTo(-0.4, 9); // article chart pairs -18 C with 0 F (rounded)
  });
  // FIXED 2026-12-01 (was a bug, edge case): temperatures below absolute zero
  // were converted as if valid (-300 C showed -508 F and -26.85 K).
  it("below absolute zero is not converted to a number", () => {
    expect(convertTemperature(-300, "C", "K")).toBeNaN();
    expect(convertTemperature(-1, "K", "C")).toBeNaN();
    expect(convertTemperature(-460, "F", "C")).toBeNaN();
    expect(convertTemperature(-0.01, "R", "K")).toBeNaN();
    // Absolute zero itself is valid in every unit, despite float noise.
    expect(convertTemperature(-459.67, "F", "K")).toBe(0);
    expect(convertTemperature(-273.15, "C", "R")).toBe(0);
    expect(convertTemperature(0, "R", "F")).toBe(-459.67);
    expect(temperatureProblem(-273.15, "C")).toBeNull();
    expect(temperatureProblem(-300, "C")).toContain("-273.15 °C");
    expect(temperatureProblem(-500, "F")).toContain("-459.67 °F");
    expect(temperatureProblem(-1, "K")).toContain("0 K");
  });
  it("rendered: below absolute zero shows a notice and clears the other box", () => {
    const u = ui(Temperature);
    u.set("v1", "-300");
    expect(u.text("v2")).toBe("");
    expect(u.q("convert-notice").textContent).toContain("colder than absolute zero");
    u.set("v1", "-273.15");
    expect(u.text("v2")).toBe("-459.67");
    expect(u.container.querySelector("#convert-notice")).toBeNull();
    u.set("v2", "-500");
    expect(u.text("v1")).toBe("");
    expect(u.q("convert-notice").textContent).toContain("-459.67 °F");
    u.set("u1", "K");
    u.set("v1", "0");
    expect(u.text("v2")).toBe("-459.67");
  });
  it("rendered: C to F and back", () => {
    const u = ui(Temperature);
    expect(u.text("v2")).toBe("77");
    u.set("v1", "-40");
    expect(u.text("v2")).toBe("-40");
    u.set("v2", "98.6");
    expect(u.text("v1")).toBe("37");
    u.set("u2", "K");
    expect(u.text("v2")).toBe("310.15");
  });
});

/* ================================================== Speed/dist/time */

describe("speed, distance, time", () => {
  it("solves each variable with SI conversions", () => {
    expect(speedDistanceTime("speed", 240, "km", 3, "h", 0, "kmh").value).toBeCloseTo(80, 10);
    expect(speedDistanceTime("distance", 0, "km", 90, "min", 25, "kmh").value).toBeCloseTo(37.5, 10);
    expect(speedDistanceTime("time", 450, "km", 0, "h", 90, "kmh").value).toBeCloseTo(5, 10);
    // 1 mile in 60 s = 60 mph = 26.8224 m/s = 96.56064 km/h
    expect(speedDistanceTime("speed", 1, "mi", 60, "s", 0, "mph").value).toBeCloseTo(60, 10);
    expect(speedDistanceTime("speed", 1, "mi", 60, "s", 0, "ms").value).toBeCloseTo(26.8224, 10);
    expect(speedDistanceTime("speed", 1, "mi", 1, "min", 0, "kmh").value).toBeCloseTo(96.56064, 10);
    // 108 km/h = 30 m/s for 10 s = 300 m = 984.252 ft
    expect(speedDistanceTime("distance", 0, "m", 10, "s", 108, "kmh").value).toBeCloseTo(300, 10);
    expect(speedDistanceTime("distance", 0, "ft", 10, "s", 108, "kmh").value).toBeCloseTo(300 / 0.3048, 9);
    // marathon at 12 km/h = 42.195/12 h = 210.975 min
    expect(speedDistanceTime("time", 42.195, "km", 0, "min", 12, "kmh").value).toBeCloseTo(210.975, 10);
    expect(speedDistanceTime("time", 5280, "ft", 0, "s", 60, "mph").value).toBeCloseTo(60, 10);
    // average speed example: 120 km in 1.5 h
    expect(speedDistanceTime("speed", 120, "km", 1.5, "h", 0, "kmh").text).toBe("80.00 km/h");
    expect(speedDistanceTime("speed", 100, "km", 1, "h", 0, "mph").text).toBe("62.14 mph");
  });

  // FIXED 2026-12-01 (was a bug): a division by zero showed 0. "Find Time"
  // with the page defaults (speed "0") claimed "0.00 h" for 100 km; time 0 in
  // "Find Speed" showed "0.00 km/h". Negative inputs gave negative answers.
  it("zero divisors and negative inputs have no result", () => {
    expect(sdtProblem("time", 100, 2, 0)).toContain("speed of more than 0");
    expect(sdtProblem("speed", 100, 0, 50)).toContain("time of more than 0");
    expect(sdtProblem("speed", -1, 2, 0)).toContain("cannot be negative");
    expect(sdtProblem("distance", 0, 2, -5)).toContain("cannot be negative");
    expect(sdtProblem("distance", 0, 0, 0)).toBeNull(); // 0 x 0 = 0 is a true answer
    expect(sdtProblem("speed", -1, 2, -9)).toContain("negative"); // the solved field is ignored...
    expect(sdtProblem("speed", 1, 2, -9)).toBeNull(); // ...only the two inputs used count
    expect(speedDistanceTime("time", 100, "km", 2, "h", 0, "kmh")).toMatchObject({ text: "-", label: "Time" });
    expect(speedDistanceTime("speed", 100, "km", 0, "h", 0, "kmh").value).toBeNaN();
  });
  it("rendered: Find Time with zero speed shows a notice, not 0.00 h", () => {
    const u = ui(Sdt);
    u.click('[data-c="time"]');
    expect(u.text("rVal")).toBe("-");
    expect(u.q("sdt-notice").textContent).toContain("speed of more than 0");
    u.set("speed", "50");
    expect(u.text("rVal")).toBe("2.00 h");
    expect(u.container.querySelector("#sdt-notice")).toBeNull();
    u.set("distance", "-100");
    expect(u.text("rVal")).toBe("-");
    expect(u.q("sdt-notice").textContent).toContain("cannot be negative");
    u.click('[data-c="speed"]');
    u.set("distance", "100");
    u.set("time", "0");
    expect(u.text("rVal")).toBe("-");
    expect(u.q("sdt-notice").textContent).toContain("time of more than 0");
  });

  it("rendered: default and each mode", () => {
    const u = ui(Sdt);
    expect(u.text("rVal")).toBe("50.00 km/h");
    u.set("sUnit", "mph");
    expect(u.text("rVal")).toBe((100000 / 7200 / 0.44704).toFixed(2) + " mph"); // 31.07
    u.click('[data-c="distance"]');
    u.set("speed", "25");
    u.set("sUnit", "kmh");
    u.set("time", "90");
    u.set("tUnit", "min");
    expect(u.text("rVal")).toBe("37.50 km");
    u.click('[data-c="time"]');
    u.set("distance", "450");
    u.set("speed", "90");
    u.set("tUnit", "h");
    expect(u.text("rLbl")).toBe("Time");
    expect(u.text("rVal")).toBe("5.00 h");
  });
});

/* ======================================================== Scientific */

describe("scientific calculator", () => {
  it("precedence and associativity", () => {
    expect(evalExpr("2+3*4")).toBe(14);
    expect(evalExpr("(2+3)*4")).toBe(20);
    expect(evalExpr("10-4-3")).toBe(3);
    expect(evalExpr("100/10/5")).toBe(2);
    expect(evalExpr("2^3^2")).toBe(512); // right-associative, as in maths
    expect(evalExpr("2^10")).toBe(1024);
    expect(evalExpr("7^2")).toBe(49);
    expect(evalExpr("(-3)^2")).toBe(9);
    expect(evalExpr("2^-1")).toBe(0.5);
    expect(evalExpr("0.1+0.2")).toBe(0.3);
  });

  it("functions: roots, logs, constants", () => {
    expect(evalExpr("sqrt(16)")).toBe(4);
    expect(evalExpr("log(1000)")).toBe(3);
    expect(evalExpr("ln(e)")).toBe(1);
    expect(evalExpr("ln(1)")).toBe(0);
    expect(evalExpr("pi")).toBe(3.14159265359);
    expect(evalExpr("e")).toBe(2.71828182846);
  });

  it("radian mode", () => {
    expect(evalExpr("sin(pi/6)", "rad")).toBe(0.5);
    expect(evalExpr("cos(pi/3)", "rad")).toBe(0.5);
    expect(evalExpr("tan(pi/4)", "rad")).toBe(1);
    expect(evalExpr("asin(1)", "rad")).toBe(1.57079632679); // pi/2
    expect(evalExpr("sin(30)", "rad")).toBe(-0.988031624093); // the article's radian-mode value
    expect(evalExpr("sin(30)")).toBe(-0.988031624093); // the formula's default is radians; the page defaults to DEG
  });

  // Exact values: sin 30 = 1/2, cos 60 = 1/2, tan 45 = 1, sin 60 = sqrt(3)/2,
  // tan 60 = sqrt(3); tan is undefined at 90 + 180k degrees.
  it("degree mode (the page default)", () => {
    const D = (e: string) => evalExpr(e, "deg");
    expect(D("sin(30)")).toBe(0.5);
    expect(D("cos(60)")).toBe(0.5);
    expect(D("tan(45)")).toBe(1);
    expect(D("tan(135)")).toBe(-1);
    expect(D("sin(-30)")).toBe(-0.5);
    expect(D("sin(60)")).toBe(parseFloat((Math.sqrt(3) / 2).toPrecision(12)));
    expect(D("tan(60)")).toBe(parseFloat(Math.sqrt(3).toPrecision(12)));
    for (const z of ["sin(0)", "sin(180)", "sin(360)", "sin(3600)", "cos(90)", "cos(270)", "tan(180)", "tan(0)"]) expect(D(z), z).toBe(0);
    expect(D("cos(0)")).toBe(1);
    expect(D("cos(180)")).toBe(-1);
    for (const u of ["tan(90)", "tan(270)", "tan(-90)", "tan(450)"]) expect(D(u), u).toBe("Error");
    expect(D("asin(0.5)")).toBe(30);
    expect(D("acos(0.5)")).toBe(60);
    expect(D("atan(1)")).toBe(45);
    expect(D("asin(1)")).toBe(90);
    expect(D("acos(-1)")).toBe(180);
    expect(D("acos(2)")).toBe("Error");
    // Non-trig functions are unaffected by the mode.
    expect(D("sqrt(16)+log(100)")).toBe(6);
    expect(D("pi")).toBe(3.14159265359);
  });

  it("factorial", () => {
    expect(fact(0)).toBe(1);
    expect(fact(5)).toBe(120);
    expect(evalExpr("5!")).toBe(120);
    expect(evalExpr("(2+1)!")).toBe(6);
    expect(evalExpr("2^3!")).toBe(64); // factorial binds tighter than power
    expect(evalExpr("3!+1")).toBe(7);
    expect(evalExpr("-3!")).toBe(-6);
    expect(evalExpr("20!")).toBe(2.43290200818e18);
    expect(evalExpr("170!")).toBe(parseFloat((7.257415615307994e306).toPrecision(12)));
    expect(evaluate("171!").value).toBe("Error");
    expect(evaluate("171!").message).toMatch(/too large/);
    expect(evaluate("3.5!").message).toMatch(/whole number/);
  });

  it("invalid operations show Error, never Infinity or NaN", () => {
    for (const e of ["1/0", "-1/0", "0/0", "sqrt(-1)", "log(0)", "ln(-1)", "asin(2)", "2+", "", "*3", "2..5", "sin"]) expect(evalExpr(e), e).toBe("Error");
  });

  // Rewritten 2026-12-10: tokens and a parser instead of JavaScript.
  it("open brackets close at the end; implicit multiplication; -3^2 is -9", () => {
    expect(evalExpr("sin(30", "deg")).toBe(0.5); // the audit case: was Error
    expect(evalExpr("(2")).toBe(2);
    expect(evalExpr("sqrt(16")).toBe(4);
    expect(evalExpr("2(3+4")).toBe(14);
    expect(evalExpr("2pi")).toBe(6.28318530718);
    expect(evalExpr("2sin(30)", "deg")).toBe(1);
    expect(evalExpr("(1+2)(3+4)")).toBe(21);
    expect(evalExpr("-3^2")).toBe(-9);
    expect(evalExpr("2^-1")).toBe(0.5);
    expect(evalExpr("Ans*2", "rad", 21)).toBe(42);
    expect(openBrackets("sin(cos(30")).toBe(2);
    expect(openBrackets("(1+2)")).toBe(0);
  });
  it("display shows maths notation, closes brackets on =, and Backspace removes a whole function", () => {
    const u = ui(Scientific);
    const key = (label: string) => {
      const btn = [...document.querySelectorAll(".sci-btn")].find((b) => b.textContent === label || b.getAttribute("aria-label") === label) as HTMLElement;
      act(() => {
        fireEvent.click(btn);
      });
    };
    for (const k of ["sin", "3", "0"]) key(k);
    expect(u.text("disp")).toBe("sin(30)"); // ")" is the faint auto-close
    key("=");
    expect(u.text("prev")).toBe("sin(30) =");
    expect(u.text("disp")).toBe("0.5");
    key("×");
    key("4");
    key("=");
    expect(u.text("disp")).toBe("2"); // carried on from the answer
    key("7");
    expect(u.text("disp")).toBe("7"); // a digit starts again
    key("AC");
    key("sin");
    key("⌫");
    expect(u.text("disp")).toBe("0"); // whole "sin(" removed, no stray code
    key("√");
    key("9");
    expect(u.text("disp")).toBe("√(9)");
    key("=");
    expect(u.text("disp")).toBe("3");
  });

  it("'mod' (the % key) is the remainder operator, not percent", () => {
    expect(evalExpr("10mod3")).toBe(1);
    expect(evalExpr("50mod")).toBe("Error");
  });

  // FIXED 2026-12-01 (was a bug, cosmetic): float noise was shown; sin(pi)
  // displayed "1.22464679915e-16" instead of 0, cos(pi/2) "6.12323399574e-17".
  it("sin(pi) and cos(pi/2) display 0", () => {
    expect(evalExpr("sin(pi)")).toBe(0);
    expect(evalExpr("cos(pi/2)")).toBe(0);
  });
  // FIXED 2026-12-01 (was a bug, edge): tan(pi/2) showed 16331239353200000.
  it("tan(pi/2) is an error", () => {
    expect(evalExpr("tan(pi/2)")).toBe("Error");
  });
  // FIXED 2026-12-01 (was a bug): a leading zero made a legacy OCTAL literal
  // in new Function (sloppy mode): "010+1" gave 9, not 11.
  it("leading zeros are decimal, not octal", () => {
    expect(evalExpr("010+1")).toBe(11);
    expect(evalExpr("0123")).toBe(123);
    expect(evalExpr("00.5+0.25")).toBe(0.75);
    expect(evalExpr("1.05*100")).toBe(105);
    expect(evalExpr("100-010")).toBe(90);
    expect(evalExpr("log(0100)")).toBe(2);
    expect(evalExpr("0")).toBe(0);
    expect(evalExpr("0.5")).toBe(0.5);
  });
  // The article said "-3^2 is -9". JavaScript refuses a unary minus directly
  // before ^ (ambiguous), so the calculator shows Error and asks for
  // brackets; the article now says so instead.
  // Changed 2026-12-10: -3^2 follows maths convention (-9), as on handheld
  // calculators; JavaScript rejected it, so it used to be Error.
  it("-3^2 is -(3^2); brackets give the other reading", () => {
    expect(evalExpr("-3^2")).toBe(-9);
    expect(evalExpr("-(3^2)")).toBe(-9);
    expect(evalExpr("(-3)^2")).toBe(9);
    expect(evalExpr("0-3^2")).toBe(-9);
  });

  it("rendered: buttons and keyboard", () => {
    const u = ui(Scientific);
    const press = (label: string) => {
      const b = Array.from(u.container.querySelectorAll("button.sci-btn")).find((x) => x.textContent === label);
      if (!b) throw new Error("no button " + label);
      act(() => void fireEvent.click(b));
    };
    for (const k of ["2", "+", "3", "×", "4", "="]) press(k);
    expect(u.text("disp")).toBe("14");
    expect(u.text("prev")).toBe("2+3×4 =");
    press("AC");
    // Degrees by default.
    expect(u.q('[data-mode="deg"]').getAttribute("aria-selected")).toBe("true");
    for (const k of ["sin", "3", "0", ")", "="]) press(k);
    expect(u.text("disp")).toBe("0.5");
    press("AC");
    for (const k of ["tan", "9", "0", ")", "="]) press(k);
    expect(u.text("disp")).toBe("Error");
    press("AC");
    for (const k of ["sin⁻¹", "1", ")", "="]) press(k);
    expect(u.text("disp")).toBe("90");
    press("AC");
    u.click('[data-mode="rad"]');
    for (const k of ["sin", "π", "÷", "6", ")", "="]) press(k);
    expect(u.text("disp")).toBe("0.5");
    press("AC");
    for (const k of ["sin", "3", "0", ")", "="]) press(k);
    expect(u.text("disp")).toBe("-0.988031624093");
    press("AC");
    for (const k of ["sin", "π", ")", "="]) press(k);
    expect(u.text("disp")).toBe("0");
    press("AC");
    u.click('[data-mode="deg"]');
    act(() => {
      for (const key of ["(", "1", "8", "0", ")"]) fireEvent.keyDown(document, { key });
    });
    press("AC");
    for (const k of ["1", "0", "mod", "3", "="]) press(k);
    expect(u.text("disp")).toBe("1");
    press("AC");
    for (const k of ["5", "x!", "="]) press(k);
    expect(u.text("disp")).toBe("120");
    press("AC");
    for (const k of ["1", "÷", "0", "="]) press(k);
    expect(u.text("disp")).toBe("Error");
    press("AC");
    for (const k of ["(", "1", "+", "2", ")", "x^y", "2", "="]) press(k);
    expect(u.text("disp")).toBe("9");
    press("AC");
    act(() => {
      for (const key of ["8", "/", "4", "Enter"]) fireEvent.keyDown(document, { key });
    });
    expect(u.text("disp")).toBe("2");
  });
});

/* ===================================================== Random number */

describe("random number generator", () => {
  const cryptoFill = (a: Uint32Array) => void crypto.getRandomValues(a);

  it("range is inclusive at both ends, integers only, order of min/max irrelevant", () => {
    const seen = new Set<number>();
    const r = randomIntegers(1, 6, 6000, false, cryptoFill)!;
    for (const v of r) {
      expect(Number.isInteger(v)).toBe(true);
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(6);
      seen.add(v);
    }
    expect([...seen].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    const s = randomIntegers(10, -10, 2000, false, cryptoFill)!;
    expect(Math.min(...s)).toBe(-10);
    expect(Math.max(...s)).toBe(10);
    expect(randomIntegers(7, 7, 3, false, cryptoFill)).toEqual([7, 7, 7]);
  });

  it("extreme draws: all-zero and all-max random words map to the ends", () => {
    expect(randomIntegers(1, 100, 1, false, (a) => a.fill(0))).toEqual([1]);
    // 0xffffffff is >= the rejection limit for range 100, so it is redrawn;
    // the limit itself minus one maps to max.
    const limit = 0x100000000 - (0x100000000 % 100);
    let first = true;
    expect(
      randomIntegers(1, 100, 1, false, (a) => {
        a.fill(first ? 0xffffffff : limit - 1);
        first = false;
      }),
    ).toEqual([100]);
  });

  it("unique draws: exact count, no repeats, infeasible requests rejected", () => {
    const all = randomIntegers(1, 10, 10, true, cryptoFill)!;
    expect([...all].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const lotto = randomIntegers(1, 49, 6, true, cryptoFill)!;
    expect(new Set(lotto).size).toBe(6);
    for (const v of lotto) expect(v >= 1 && v <= 49).toBe(true);
    const big = randomIntegers(1, 1000000, 5000, true, cryptoFill)!;
    expect(new Set(big).size).toBe(5000);
    expect(randomIntegers(1, 10, 11, true, cryptoFill)).toBeNull();
  });

  it("roughly uniform (chi-square, 6 bins, 60,000 draws)", () => {
    const counts = [0, 0, 0, 0, 0, 0];
    for (const v of randomIntegers(1, 6, 60000, false, cryptoFill)!) counts[v - 1]++;
    const chi = counts.reduce((s, c) => s + (c - 10000) ** 2 / 10000, 0);
    expect(chi).toBeLessThan(25); // df=5, p ~ 0.0001
  });

  // FIXED 2026-12-01 (was a bug, hung the tab): for a range wider than 2^32
  // values (min 0, max 10000000000) the rejection limit was 0, so the loop
  // never ended, and the page regenerates on every keystroke. Wide ranges now
  // draw 53-bit values; ranges past the safe-integer limit get a notice.
  it("a range wider than 2^32 terminates and stays in range", () => {
    let calls = 0;
    const guarded = (a: Uint32Array) => {
      if (++calls > 1000) throw new Error("runaway loop");
      crypto.getRandomValues(a);
    };
    const r = randomIntegers(0, 1e10, 2000, false, guarded)!;
    for (const v of r) expect(Number.isInteger(v) && v >= 0 && v <= 1e10).toBe(true);
    // Roughly uniform: about half above the midpoint, and some above 2^32
    // (a 32-bit draw could never reach those).
    const high = r.filter((v) => v > 5e9).length;
    expect(high).toBeGreaterThan(850);
    expect(high).toBeLessThan(1150);
    expect(r.some((v) => v > 2 ** 32)).toBe(true);
    const u = randomIntegers(-1e15, 1e15, 500, true, guarded)!;
    expect(new Set(u).size).toBe(500);
    for (const v of u) expect(v >= -1e15 && v <= 1e15).toBe(true);
  });
  it("wide-range ends: all-zero words give min, the largest accepted words give max", () => {
    // Range 2^40: limit = 2^53 exactly (2^53 % 2^40 = 0), v = hi21 * 2^32 + lo32.
    expect(randomIntegers(5, 5 + 2 ** 40 - 1, 1, false, (a) => a.fill(0))).toEqual([5]);
    expect(randomIntegers(5, 5 + 2 ** 40 - 1, 1, false, (a) => a.fill(0xffffffff))).toEqual([5 + 2 ** 40 - 1]);
  });
  it("unsafe integers and ranges past the safe limit are refused, not drawn", () => {
    expect(randomIntegers(0, 2 ** 53, 1, false, cryptoFill)).toBeNull();
    expect(randomIntegers(-(2 ** 52), 2 ** 52, 1, false, cryptoFill)).toBeNull();
    expect(randomIntegers(1, Number.MAX_SAFE_INTEGER, 1, false, cryptoFill)).not.toBeNull();
  });
  it("rendered: a 10-digit maximum returns promptly with numbers in range", () => {
    const u = ui(RandomNumber);
    const t0 = performance.now();
    u.set("min", "0");
    u.set("max", "9999999999");
    u.set("count", "50");
    expect(performance.now() - t0).toBeLessThan(2000);
    const vals = u.text("out").split("\n").map(Number);
    expect(vals.length).toBe(50);
    for (const v of vals) expect(Number.isInteger(v) && v >= 0 && v <= 9999999999).toBe(true);
    expect(u.container.querySelector("#problem")).toBeNull();
    u.set("max", "99999999999999999999");
    expect(u.q("problem").textContent).toContain("range is too large");
    expect(u.text("out").split("\n").length).toBe(50); // last result kept
  });

  it("rendered: count, range and the infeasible-unique notice", () => {
    const u = ui(RandomNumber);
    u.set("min", "1");
    u.set("max", "6");
    u.set("count", "100");
    const vals = u.text("out").split("\n").map(Number);
    expect(vals.length).toBe(100);
    for (const v of vals) expect(Number.isInteger(v) && v >= 1 && v <= 6).toBe(true);
    u.set("count", "6");
    u.click("unique");
    expect([...u.text("out").split("\n").map(Number)].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    u.set("count", "7");
    expect(u.q("problem").textContent).toContain("only 6 different whole numbers");
    u.set("min", "1.5");
    expect(u.q("problem").textContent).toContain("whole numbers");
  });
});
