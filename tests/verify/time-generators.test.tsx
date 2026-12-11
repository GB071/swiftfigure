// Independent correctness audit (2026-12-01): time tools, generators and
// productivity tools. Expected values come from hand calculation, the IANA tz
// rules (US: 2nd Sun Mar - 1st Sun Nov at 02:00 local; EU: last Sun Mar - last
// Sun Oct at 01:00 UTC; Australia NSW: 1st Sun Oct - 1st Sun Apr at 02:00/03:00
// local; India +05:30, Nepal +05:45, Chatham +12:45/+13:45 with no DST in India
// and Nepal), ISO/IEC 18004 capacity tables, the ZXing "WIFI:" de-facto format
// (https://github.com/zxing/zxing/wiki/Barcode-Contents#wi-fi-network-config-android-ios-11),
// and Quote Investigator for quote origins.
//
// The bugs this audit found were fixed on 2026-12-01; their checks are
// marked "Fixed 2026-12-01" and describe the old behavior.
import { act, fireEvent, render } from "@testing-library/react";
import jsQR from "jsqr";
import { afterEach, describe, expect, it, vi } from "vitest";
import { inZone } from "../parity/hm-helpers";
import { react } from "../parity/legacy-tools";

import BusinessDays from "@/calculators/time/business-days";
import CountdownTimer from "@/calculators/time/countdown-timer";
import TimezoneConverter from "@/calculators/time/timezone-converter";
import UnixTimestamp from "@/calculators/time/unix-timestamp";
import WorldClock from "@/calculators/time/world-clock";
import TimeDuration from "@/calculators/time/time-duration-calculator";
import QrCode from "@/calculators/generators/qr-code";
import RandomName from "@/calculators/generators/random-name";
import BusinessName from "@/calculators/generators/business-name";
import QuoteGenerator from "@/calculators/generators/quote-generator";
import Pomodoro from "@/calculators/productivity/pomodoro-timer";
import TodoList from "@/calculators/productivity/todo-list";
import ProsCons from "@/calculators/productivity/pros-cons";

import { parseDay } from "@/formulas/dates";
import { easterSunday, holidayCoverageStart, holidayMap, holidaysInYear } from "@/formulas/holidays";
import { bizAdd, bizCount, clockDate, clockHHMM, clockHHMMSS, convertZoned, convertZonedInfo, countdownParts, fmtZoned, isValidZone, PICKER_ZONES, relTime, tzOffset, zonedToUtc, zoneLabel } from "@/formulas/time";
import { decimalHours, durationBetween, formatDuration, formatTime12, formatTime24, parseTime, readDuration, shiftTime } from "@/formulas/duration";
import { QRErrorCorrectLevel, QRTooLongError, drawQR, makeQR, qrMatrix, qrPayload, type ECName, type QRFields } from "@/formulas/qrcode";
import { NAME_SUFFIXES, QUOTES, businessNames, nextQuote, quoteText, randomNames } from "@/formulas/generators";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const H = 3600000;
const MIN = 60000;

/* =================================================================== */
/* Business days                                                        */
/* =================================================================== */

// Day of week by Sakamoto's method (0 = Sunday), independent of Date.
function dow(y: number, m: number, d: number) {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  if (m < 3) y -= 1;
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[m - 1] + d) % 7;
}
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const monthLen = (y: number, m: number) => [31, leap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
function nextDay([y, m, d]: number[]) {
  if (d < monthLen(y, m)) return [y, m, d + 1];
  if (m < 12) return [y, m + 1, 1];
  return [y + 1, 1, 1];
}
/** Inclusive weekday count by walking the calendar (no Date). */
function refBiz(a: number[], b: number[]) {
  let cur = a;
  let bd = 0;
  let total = 0;
  for (;;) {
    const w = dow(cur[0], cur[1], cur[2]);
    if (w >= 1 && w <= 5) bd++;
    total++;
    if (cur[0] === b[0] && cur[1] === b[1] && cur[2] === b[2]) break;
    cur = nextDay(cur);
  }
  return { bd, total };
}
const day = (s: string) => parseDay(s) as Date;
const ymd = (d: Date) => d.toISOString().slice(0, 10);

describe("business days: formula", () => {
  it("whole years: 2026 has 261 weekdays (starts Thursday), 2024 has 262 (leap, starts Monday)", () => {
    // 365 = 52 weeks + 1 day (Thu) -> 260 + 1; 366 = 52 weeks + 2 days (Mon, Tue) -> 262.
    expect(bizCount(day("2026-01-01"), day("2026-12-31"))).toEqual({ bd: 261, total: 365, weekend: 104, holidays: 0 });
    expect(bizCount(day("2024-01-01"), day("2024-12-31"))).toEqual({ bd: 262, total: 366, weekend: 104, holidays: 0 });
  });

  it("counts are inclusive of both dates and order-independent", () => {
    expect(bizCount(day("2026-03-02"), day("2026-03-02")).bd).toBe(1); // a Monday on its own
    expect(bizCount(day("2026-03-07"), day("2026-03-07")).bd).toBe(0); // a Saturday
    expect(bizCount(day("2026-03-02"), day("2026-03-09")).bd).toBe(6); // Mon to next Mon, inclusive
    expect(bizCount(day("2026-03-09"), day("2026-03-02")).bd).toBe(6);
    expect(bizCount(day("2024-02-26"), day("2024-03-04"))).toEqual({ bd: 6, total: 8, weekend: 2, holidays: 0 }); // across 29 Feb
  });

  it("matches an independent calendar walk on 400 pseudo-random ranges", () => {
    let seed = 12345;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    for (let k = 0; k < 400; k++) {
      const y = 1990 + Math.floor(rnd() * 60);
      const m = 1 + Math.floor(rnd() * 12);
      const d = 1 + Math.floor(rnd() * monthLen(y, m));
      let b = [y, m, d];
      const span = Math.floor(rnd() * 800);
      for (let i = 0; i < span; i++) b = nextDay(b);
      const iso = (p: number[]) => `${p[0]}-${String(p[1]).padStart(2, "0")}-${String(p[2]).padStart(2, "0")}`;
      const got = bizCount(day(iso([y, m, d])), day(iso(b)));
      const want = refBiz([y, m, d], b);
      expect([got.bd, got.total], iso([y, m, d]) + ".." + iso(b)).toEqual([want.bd, want.total]);
    }
  });

  it("adding business days skips weekends, forward and back", () => {
    expect(ymd(bizAdd(day("2026-03-02"), 5))).toBe("2026-03-09"); // Mon + 5 = next Mon
    expect(ymd(bizAdd(day("2026-03-06"), 1))).toBe("2026-03-09"); // Fri + 1 = Mon
    expect(ymd(bizAdd(day("2026-03-07"), 1))).toBe("2026-03-09"); // Sat + 1 = Mon
    expect(ymd(bizAdd(day("2026-03-08"), -1))).toBe("2026-03-06"); // Sun - 1 = Fri
    expect(ymd(bizAdd(day("2026-03-09"), -1))).toBe("2026-03-06"); // Mon - 1 = Fri
    expect(ymd(bizAdd(day("2026-03-07"), 0))).toBe("2026-03-07"); // 0 leaves the date (even a weekend)
    expect(ymd(bizAdd(day("2026-12-24"), 3))).toBe("2026-12-29"); // Thu + 3 = Tue (holidays not skipped)
    // Article tables: +3 from Mon/Wed/Thu/Fri = Thu/Mon/Tue/Wed (3, 5, 5, 5 calendar days).
    const elapsed = (s: string, n: number) => (bizAdd(day(s), n).getTime() - day(s).getTime()) / 86400000;
    expect([elapsed("2026-03-02", 3), elapsed("2026-03-04", 3), elapsed("2026-03-05", 3), elapsed("2026-03-06", 3)]).toEqual([3, 5, 5, 5]);
    // Five business days from any weekday is 7 calendar days.
    for (const s of ["2026-03-02", "2026-03-03", "2026-03-04", "2026-03-05", "2026-03-06"]) expect(elapsed(s, 5)).toBe(7);
  });

  it("ten business days from a Friday is 14 calendar days (the article says sixteen)", () => {
    // Fri 6 Mar 2026 + 10 business days = Fri 20 Mar 2026.
    expect(ymd(bizAdd(day("2026-03-06"), 10))).toBe("2026-03-20");
    // From every weekday it is 14 days, so the article sentence
    // "Ten business days from a Friday is sixteen calendar days later" is wrong.
    for (const s of ["2026-03-02", "2026-03-03", "2026-03-04", "2026-03-05", "2026-03-06"])
      expect((bizAdd(day(s), 10).getTime() - day(s).getTime()) / 86400000).toBe(14);
  });

  it("adding then counting agree once the inclusive start day is allowed for", () => {
    // Count mode includes the start date, add mode does not: count(start, add(start, n)) = n + 1 from a weekday.
    for (const n of [1, 5, 10, 23]) expect(bizCount(day("2026-03-04"), bizAdd(day("2026-03-04"), n)).bd).toBe(n + 1);
  });
});

describe("business days: rendered", () => {
  it("count and add modes show the expected figures", () => {
    const d = react(BusinessDays);
    d.set("d1", "2026-03-02");
    d.set("d2", "2026-03-31");
    // March 2026: 1st is a Sunday; Mon 2 .. Tue 31 = 22 weekdays of 30 days.
    expect([d.read("bd"), d.read("td"), d.read("wd"), d.read("ww")]).toEqual(["22", "30", "8", "4.4 work weeks"]);
    d.click('[data-m="add"]');
    d.set("d3", "2026-03-06");
    d.set("addN", "10");
    expect(d.read("rDate")).toBe("Fri, Mar 20, 2026");
    d.set("addN", "-10");
    expect(d.read("rDate")).toBe("Fri, Feb 20, 2026");
    d.close();
  });

  // Fixed 2026-12-01: "2.5" used to move 3 business days silently.
  it("a fractional or non-numeric count shows a notice and keeps the last result", () => {
    const d = react(BusinessDays);
    d.click('[data-m="add"]');
    d.set("d3", "2026-03-02");
    d.set("addN", "3");
    expect(d.read("rDate")).toBe("Thu, Mar 5, 2026");
    d.set("addN", "2.5");
    expect(d.read("add-notice")).toContain("whole number");
    expect(d.read("rDate")).toBe("Thu, Mar 5, 2026");
    d.set("addN", "");
    expect(d.el("#add-notice")).toBeNull();
    expect(d.read("rDate")).toBe("Mon, Mar 2, 2026");
    d.close();
  });

  it("states the counting convention of each mode", () => {
    const d = react(BusinessDays);
    expect(d.read("count-rule")).toContain("Both dates are counted");
    expect(d.read("add-rule")).toContain("The start date is not counted");
    d.close();
  });

  // Added 2026-12-10: holidays and your own days off.
  it("US federal holidays: May 2026 loses Memorial Day; adding days skips it and lists it", () => {
    const d = react(BusinessDays);
    d.set("d1", "2026-05-01");
    d.set("d2", "2026-05-31");
    expect([d.read("bd"), d.read("hd")]).toEqual(["21", "0"]);
    d.set("region", "us");
    expect([d.read("bd"), d.read("wd"), d.read("hd")]).toEqual(["20", "10", "1"]);
    expect(d.read("count-skipped")).toContain("Memorial Day");
    d.click('[data-m="add"]');
    // Friday 22 May + 1 business day: Monday 25 is Memorial Day, so Tuesday 26.
    d.set("d3", "2026-05-22");
    d.set("addN", "1");
    expect(d.read("rDate")).toBe("Tue, May 26, 2026");
    expect(d.read("add-skipped")).toContain("Memorial Day");
    d.close();
  });

  it("UK England and Wales: Christmas week 2026 skips Christmas Day and the Boxing Day substitute", () => {
    const d = react(BusinessDays);
    d.set("region", "uk-ew");
    // Mon 21 .. Thu 31 Dec 2026: 9 weekdays, minus Fri 25 (Christmas) and Mon 28 (Boxing Day, substitute).
    d.set("d1", "2026-12-21");
    d.set("d2", "2026-12-31");
    expect([d.read("bd"), d.read("hd")]).toEqual(["7", "2"]);
    expect(d.read("count-skipped")).toContain("Boxing Day (substitute day)");
    d.close();
  });

  it("your own days off are skipped, listed, and can be removed", () => {
    const d = react(BusinessDays);
    d.set("d1", "2026-03-02");
    d.set("d2", "2026-03-06");
    expect(d.read("bd")).toBe("5");
    d.set("offDate", "2026-03-04");
    d.click("addOff");
    expect([d.read("bd"), d.read("hd")]).toEqual(["4", "1"]);
    expect(d.read("count-skipped")).toContain("Your day off");
    d.click('[data-off="2026-03-04"]');
    expect([d.read("bd"), d.read("hd")]).toEqual(["5", "0"]);
    d.close();
  });
});

describe("business days: holiday rules", () => {
  const iso = (dd: Date) => dd.toISOString().slice(0, 10);
  it("UK rules match every date in the official gov.uk feed (2021-2029), all three regions", () => {
    const feed = JSON.parse(readFileSync(resolve(__dirname, "../fixtures/gov-uk-bank-holidays.json"), "utf8"));
    const regions = { "england-and-wales": "uk-ew", scotland: "uk-sco", "northern-ireland": "uk-ni" } as const;
    for (const [k, r] of Object.entries(regions)) {
      const got: string[] = [];
      for (let y = 2021; y <= 2029; y++) got.push(...holidaysInYear(r, y).map((h) => iso(h.date)));
      expect(got.sort(), k).toEqual([...feed[k]].sort());
    }
  });

  it("holiday calendars start when today's rules were complete (added 2026-12-11)", () => {
    // MLK Day was first observed in 1986 (5 U.S.C. 6103 notes); St Andrew's
    // Day became a Scottish bank holiday in 2007.
    expect(holidaysInYear("us", 1985)).toEqual([]);
    expect(holidaysInYear("us", 1986).map((h) => iso(h.date))).toContain("1986-01-20");
    expect(holidaysInYear("uk-sco", 2006)).toEqual([]);
    expect(holidaysInYear("uk-ew", 1995).length).toBeGreaterThan(0);
    expect(holidayCoverageStart("us", 1985)).toBe(1986);
    expect(holidayCoverageStart("us", 1986)).toBeNull();
    expect(holidayCoverageStart("none", 1900)).toBeNull();
  });

  it("US federal holidays follow 5 U.S.C. 6103 and the weekend rule", () => {
    const us = (y: number) => holidaysInYear("us", y).map((h) => iso(h.date));
    // 2026: Independence Day on a Saturday is observed Friday 3 July.
    expect(us(2026)).toEqual(["2026-01-01", "2026-01-19", "2026-02-16", "2026-05-25", "2026-06-19", "2026-07-03", "2026-09-07", "2026-10-12", "2026-11-11", "2026-11-26", "2026-12-25"]);
    // 2027: Christmas Saturday -> Friday 24; New Year's Day 2028 (Saturday) -> Friday 31 December 2027.
    expect(us(2027)).toContain("2027-12-24");
    expect(us(2027)).toContain("2027-12-31");
    expect(us(2028)).not.toContain("2028-01-01");
    // Juneteenth only from 2021.
    expect(us(2020).length).toBe(10);
    expect(us(2021)).toContain("2021-06-18");
  });

  it("Easter dates", () => {
    expect(["2024", "2025", "2026", "2027", "2038"].map((y) => iso(easterSunday(+y)))).toEqual(["2024-03-31", "2025-04-20", "2026-04-05", "2027-03-28", "2038-04-25"]);
  });

  it("days off are counted only on weekdays", () => {
    const off = holidayMap("none", day("2026-03-01"), day("2026-03-31"), ["2026-03-07", "2026-03-09"]);
    expect(bizCount(day("2026-03-02"), day("2026-03-13"), off)).toEqual({ bd: 9, total: 12, weekend: 2, holidays: 1 });
    expect(ymd(bizAdd(day("2026-03-06"), 1, off))).toBe("2026-03-10");
  });
});

/* =================================================================== */
/* Countdown                                                            */
/* =================================================================== */

describe("countdown", () => {
  it("splits a difference into d/h/m/s with floor", () => {
    expect(countdownParts(0)).toEqual({ done: true, d: "0", h: "0", m: "0", s: "0" });
    expect(countdownParts(-5000).done).toBe(true);
    expect(countdownParts(999)).toEqual({ done: false, d: "0", h: "00", m: "00", s: "00" });
    expect(countdownParts(1000)).toEqual({ done: false, d: "0", h: "00", m: "00", s: "01" });
    // 3 d 4 h 5 min 6 s = 273906 s.
    expect(countdownParts(273906000 + 999)).toEqual({ done: false, d: "3", h: "04", m: "05", s: "06" });
    expect(countdownParts(400 * 86400000).d).toBe("400");
  });

  it("across a DST change the countdown is elapsed time (US spring forward loses an hour)", () => {
    // New York: from Sat 7 Mar 2026 00:00 EST (05:00Z) to Mon 9 Mar 00:00 EDT (04:00Z) = 47 h.
    inZone("America/New_York", () => {
      const d = react(CountdownTimer, { now: Date.UTC(2026, 2, 7, 5, 0, 0) });
      d.set("target", "2026-03-09T00:00");
      expect(["d", "h", "m", "s"].map((k) => d.read(k)).join(" ")).toBe("1 23 00 00");
      d.close();
    });
    // London autumn: Sat 24 Oct 2026 12:00 BST (11:00Z) to Mon 26 Oct 12:00 GMT (12:00Z) = 49 h.
    inZone("Europe/London", () => {
      const d = react(CountdownTimer, { now: Date.UTC(2026, 9, 24, 11, 0, 0) });
      d.set("target", "2026-10-26T12:00");
      expect(["d", "h", "m", "s"].map((k) => d.read(k)).join(" ")).toBe("2 01 00 00");
      d.close();
    });
  });

  it("ticks down and reaches zero with a message", () => {
    inZone("UTC", () => {
      const d = react(CountdownTimer, { now: Date.UTC(2026, 2, 6, 15, 4, 58) });
      d.set("target", "2026-03-06T15:05");
      expect(d.read("s")).toBe("02");
      d.advance(1000);
      d.advance(1000);
      d.advance(1000);
      expect(["d", "h", "m", "s"].map((k) => d.read(k)).join(" ")).toBe("0 0 0 0");
      expect(d.read("msg")).toContain("Time is up");
      d.close();
    });
  });
});

/* =================================================================== */
/* Time zones                                                           */
/* =================================================================== */

// Expected output formatted with Intl only (formatting is not the maths under test).
const fmtUTC = (ms: number, tz = "UTC") => fmtZoned(new Date(ms), tz);

describe("time zone converter: formula", () => {
  // [wall time in source zone, source zone, expected UTC instant from the tz rules]
  const cases: [string, string, number, string][] = [
    ["2026-01-15T12:00", "America/New_York", Date.UTC(2026, 0, 15, 17, 0), "EST -5"],
    ["2026-07-01T12:00", "America/New_York", Date.UTC(2026, 6, 1, 16, 0), "EDT -4"],
    ["2026-07-01T12:00", "America/Los_Angeles", Date.UTC(2026, 6, 1, 19, 0), "PDT -7"],
    ["2026-01-15T12:00", "Europe/London", Date.UTC(2026, 0, 15, 12, 0), "GMT"],
    ["2026-07-01T12:00", "Europe/London", Date.UTC(2026, 6, 1, 11, 0), "BST +1"],
    ["2026-07-01T12:00", "Europe/Berlin", Date.UTC(2026, 6, 1, 10, 0), "CEST +2"],
    ["2026-01-15T12:00", "Australia/Sydney", Date.UTC(2026, 0, 15, 1, 0), "AEDT +11"],
    ["2026-07-01T12:00", "Australia/Sydney", Date.UTC(2026, 6, 1, 2, 0), "AEST +10"],
    ["2026-01-15T12:00", "Australia/Adelaide", Date.UTC(2026, 0, 15, 1, 30), "ACDT +10:30"],
    ["2026-07-01T12:00", "Australia/Eucla", Date.UTC(2026, 6, 1, 3, 15), "+08:45"],
    ["2026-07-01T12:00", "Asia/Kolkata", Date.UTC(2026, 6, 1, 6, 30), "IST +5:30"],
    ["2026-07-01T12:00", "Asia/Kathmandu", Date.UTC(2026, 6, 1, 6, 15), "+5:45"],
    ["2026-01-15T12:00", "Pacific/Chatham", Date.UTC(2026, 0, 14, 22, 15), "+13:45 summer"],
    ["2026-07-01T12:00", "America/St_Johns", Date.UTC(2026, 6, 1, 14, 30), "NDT -2:30"],
    ["2026-07-01T12:00", "Asia/Tokyo", Date.UTC(2026, 6, 1, 3, 0), "JST +9"],
    ["2026-12-31T23:30", "Pacific/Auckland", Date.UTC(2026, 11, 31, 10, 30), "NZDT +13"],
  ];
  it("away from DST changes, every offset (incl. 30 and 45 minute zones) is right", () => {
    for (const tz of ["UTC", "America/New_York", "Asia/Kolkata", "Pacific/Auckland"])
      inZone(tz, () => {
        for (const [wall, src, utc, label] of cases) expect(convertZoned(wall, src, "UTC"), `${label} in TZ=${tz}`).toBe(fmtUTC(utc));
        // and back out again
        expect(convertZoned("2026-07-01T06:30", "UTC", "Asia/Kolkata")).toBe("Wed, Jul 1, 2026, 12:00 PM");
        expect(convertZoned("2026-07-01T06:15", "UTC", "Asia/Kathmandu")).toBe("Wed, Jul 1, 2026, 12:00 PM");
        expect(convertZoned("2026-01-14T22:15", "UTC", "Pacific/Chatham")).toBe("Thu, Jan 15, 2026, 12:00 PM");
      });
  });

  it("tzOffset gives the IANA offsets in minutes", () => {
    inZone("UTC", () => {
      expect(tzOffset(new Date(Date.UTC(2026, 6, 1)), "Asia/Kathmandu")).toBe(345);
      expect(tzOffset(new Date(Date.UTC(2026, 6, 1)), "America/St_Johns")).toBe(-150);
      expect(tzOffset(new Date(Date.UTC(2026, 0, 15)), "Pacific/Chatham")).toBe(825);
      expect(tzOffset(new Date(Date.UTC(2026, 6, 1)), "Pacific/Chatham")).toBe(765);
    });
  });

  // Fixed 2026-12-01. convertZoned used to read the offset at the wrong
  // instant (the wall time taken as UTC) and never re-check it, so wall times
  // within a few hours of a DST change converted an hour out, e.g. New York
  // 2026-03-08 03:30 EDT gave 08:30Z (right: 07:30Z), and 06:59 gave 11:59Z
  // while 07:00 gave 11:00Z.
  it("wall times near a DST change convert to the right instant", () => {
    for (const visitor of ["UTC", "America/New_York", "Australia/Sydney"])
      inZone(visitor, () => {
        expect(convertZoned("2026-03-08T03:30", "America/New_York", "UTC")).toBe(fmtUTC(Date.UTC(2026, 2, 8, 7, 30)));
        expect(convertZoned("2026-03-08T06:59", "America/New_York", "UTC")).toBe(fmtUTC(Date.UTC(2026, 2, 8, 10, 59)));
        expect(convertZoned("2026-03-29T01:30", "Europe/Berlin", "UTC")).toBe(fmtUTC(Date.UTC(2026, 2, 29, 0, 30)));
        expect(convertZoned("2026-04-05T01:30", "Australia/Sydney", "UTC")).toBe(fmtUTC(Date.UTC(2026, 3, 4, 14, 30)));
        expect(convertZoned("2026-10-04T01:30", "Australia/Sydney", "UTC")).toBe(fmtUTC(Date.UTC(2026, 9, 3, 15, 30)));
        expect(convertZoned("2026-11-01T03:00", "America/New_York", "UTC")).toBe(fmtUTC(Date.UTC(2026, 10, 1, 8, 0)));
      });
  });

  it("skipped and repeated wall times: forward by the gap, and the first occurrence", () => {
    inZone("UTC", () => {
      // New York springs forward 02:00 EST -> 03:00 EDT on 8 March 2026: 02:30 does not exist.
      expect(zonedToUtc(Date.UTC(2026, 2, 8, 2, 30), "America/New_York")).toEqual({ ms: Date.UTC(2026, 2, 8, 7, 30), kind: "gap" });
      expect(convertZonedInfo("2026-03-08T02:30", "America/New_York", "America/New_York")).toEqual({ text: "Sun, Mar 8, 2026, 03:30 AM", kind: "gap" });
      // London falls back 02:00 BST -> 01:00 GMT on 25 October 2026: 01:15 happens twice (00:15Z and 01:15Z).
      expect(zonedToUtc(Date.UTC(2026, 9, 25, 1, 15), "Europe/London")).toEqual({ ms: Date.UTC(2026, 9, 25, 0, 15), kind: "ambiguous" });
      // New York 01:30 on 1 November 2026: EDT 05:30Z first, EST 06:30Z second.
      expect(zonedToUtc(Date.UTC(2026, 10, 1, 1, 30), "America/New_York")).toEqual({ ms: Date.UTC(2026, 10, 1, 5, 30), kind: "ambiguous" });
      // Sydney: 02:30 on 4 Oct 2026 is skipped; 02:30 on 5 Apr 2026 is repeated (AEDT 15:30Z first).
      expect(zonedToUtc(Date.UTC(2026, 9, 4, 2, 30), "Australia/Sydney").kind).toBe("gap");
      expect(zonedToUtc(Date.UTC(2026, 3, 5, 2, 30), "Australia/Sydney")).toEqual({ ms: Date.UTC(2026, 3, 4, 15, 30), kind: "ambiguous" });
      // Ordinary times are "ok"; India and Nepal never change.
      expect(zonedToUtc(Date.UTC(2026, 2, 8, 12, 0), "America/New_York").kind).toBe("ok");
      expect(zonedToUtc(Date.UTC(2026, 2, 29, 2, 30), "Asia/Kolkata")).toEqual({ ms: Date.UTC(2026, 2, 28, 21, 0), kind: "ok" });
    });
  });

  // Fixed 2026-12-01: tzOffset parsed locale strings back as the visitor's
  // local time, so a visitor in New York converting Tokyo 2026-03-08 01:00
  // got 17:00Z instead of 16:00Z.
  it("the result does not depend on the visitor's own time zone", () => {
    for (const visitor of ["America/New_York", "Europe/London", "Australia/Sydney", "Asia/Kathmandu"])
      inZone(visitor, () => {
        expect(convertZoned("2026-03-08T01:00", "Asia/Tokyo", "UTC"), visitor).toBe(fmtUTC(Date.UTC(2026, 2, 7, 16, 0)));
        expect(convertZoned("2026-11-01T15:30", "Asia/Tokyo", "UTC"), visitor).toBe(fmtUTC(Date.UTC(2026, 10, 1, 6, 30)));
      });
  });

  // Independent reference: offsets from formatToParts; a wall time maps to
  // every instant (15-minute grid, +-15 h) whose wall clock shows it; the
  // earliest wins, and a wall time with no instant uses the offset of the day before.
  const refOff = (ms: number, tz: string) => {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
        .formatToParts(new Date(ms))
        .map((x) => [x.type, x.value]),
    );
    return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - Math.floor(ms / MIN) * MIN) / MIN;
  };
  const refWallToUtc = (wallMs: number, tz: string) => {
    for (let t = wallMs - 15 * H; t <= wallMs + 15 * H; t += 15 * MIN) if (t + refOff(t, tz) * MIN === wallMs) return t;
    return wallMs - refOff(wallMs - 86400000, tz) * MIN;
  };

  it("matches the reference on 6,000+ wall times across 2026, DST windows included", () => {
    let mismatches = 0;
    let checked = 0;
    inZone("America/New_York", () => {
      for (const tz of ["America/New_York", "Europe/London", "Australia/Sydney", "Asia/Kolkata", "Asia/Kathmandu"])
        for (let h = 0; h < 365 * 24; h += 7) {
          const wallMs = Date.UTC(2026, 0, 1) + h * H;
          checked++;
          if (convertZoned(new Date(wallMs).toISOString().slice(0, 16), tz, "UTC") !== fmtUTC(refWallToUtc(wallMs, tz))) mismatches++;
        }
    });
    expect(checked).toBeGreaterThan(6000);
    expect(mismatches).toBe(0);
  });

  it("matches the reference every 15 minutes for a day either side of each 2026 clock change", () => {
    const changes: [string, number][] = [
      ["America/New_York", Date.UTC(2026, 2, 8)],
      ["America/New_York", Date.UTC(2026, 10, 1)],
      ["Europe/London", Date.UTC(2026, 2, 29)],
      ["Europe/London", Date.UTC(2026, 9, 25)],
      ["Europe/Berlin", Date.UTC(2026, 2, 29)],
      ["Australia/Sydney", Date.UTC(2026, 3, 5)],
      ["Australia/Sydney", Date.UTC(2026, 9, 4)],
      ["Pacific/Auckland", Date.UTC(2026, 3, 5)],
      ["Pacific/Auckland", Date.UTC(2026, 8, 27)],
      ["Pacific/Chatham", Date.UTC(2026, 8, 27)],
      ["America/St_Johns", Date.UTC(2026, 2, 8)],
    ];
    let mismatches = 0;
    let checked = 0;
    inZone("UTC", () => {
      for (const [tz, dayMs] of changes)
        for (let t = dayMs - 86400000; t <= dayMs + 2 * 86400000; t += 15 * MIN) {
          checked++;
          if (zonedToUtc(t, tz).ms !== refWallToUtc(t, tz)) mismatches++;
        }
    });
    expect(checked).toBeGreaterThan(3000);
    expect(mismatches).toBe(0);
  });
});

describe("time zone converter: rendered", () => {
  it("converts a chosen time between zones", () => {
    inZone("UTC", () => {
      const d = react(TimezoneConverter, { now: Date.UTC(2026, 2, 6, 15, 4) });
      d.set("tz1", "America/New_York");
      d.set("tz2", "Asia/Tokyo");
      d.set("dt1", "2026-07-04T18:45");
      // 18:45 EDT = 22:45Z = 07:45 JST next day.
      expect(d.read("value:dt2")).toBe("Sun, Jul 5, 2026, 07:45 AM");
      d.set("tz2", "Australia/Sydney");
      // 22:45Z = 08:45 AEST (winter, +10).
      expect(d.read("value:dt2")).toBe("Sun, Jul 5, 2026, 08:45 AM");
      d.close();
    });
  });

  it("explains skipped and repeated wall times on the page", () => {
    inZone("UTC", () => {
      const d = react(TimezoneConverter, { now: Date.UTC(2026, 2, 6, 15, 4) });
      d.set("tz1", "America/New_York");
      d.set("tz2", "UTC");
      d.set("dt1", "2026-03-08T02:30");
      expect(d.read("value:dt2")).toBe("Sun, Mar 8, 2026, 07:30 AM");
      expect(d.read("dst-notice")).toContain("does not exist");
      d.set("dt1", "2026-11-01T01:30");
      expect(d.read("value:dt2")).toBe("Sun, Nov 1, 2026, 05:30 AM"); // first occurrence (EDT)
      expect(d.read("dst-notice")).toContain("happens twice");
      d.set("dt1", "2026-11-01T03:00");
      expect(d.read("value:dt2")).toBe("Sun, Nov 1, 2026, 08:00 AM");
      expect(d.el("#dst-notice")).toBeNull();
      d.close();
    });
  });

  // Changed 2026-12-03: the pickers offer 60+ zones with country names, India
  // and the 30/45-minute zones included, and the clocks show Kolkata again.
  it("offers India, Nepal and other half-hour zones, searchable by country", () => {
    for (const z of ["Asia/Kolkata", "Asia/Kathmandu", "Australia/Adelaide", "America/St_Johns", "Asia/Tehran"]) expect(PICKER_ZONES).toContain(z);
    expect(zoneLabel("Asia/Kolkata")).toBe("Asia/Kolkata (India)");
    expect(zoneLabel("America/New_York")).toBe("America/New York (US Eastern)");
    for (const z of PICKER_ZONES) expect(isValidZone(z), z).toBe(true);
    expect(isValidZone("Mars/Olympus")).toBe(false);
    const d = react(TimezoneConverter, { now: Date.UTC(2026, 2, 6, 15, 4) });
    expect(d.read("clocks")).toMatch(/Kolkata\s*20:34/);
    d.close();
  });
});

/* =================================================================== */
/* World clock                                                          */
/* =================================================================== */

describe("world clock", () => {
  it("formats the right wall time per zone, including midnight as 00 and DST", () => {
    const t = new Date(Date.UTC(2026, 6, 1, 0, 5, 9)); // 00:05:09Z, 1 July
    expect(clockHHMMSS(t, "UTC")).toBe("00:05:09");
    expect(clockHHMM(t, "UTC")).toBe("00:05");
    expect(clockHHMMSS(t, "America/New_York")).toBe("20:05:09"); // EDT, previous day
    expect(clockDate(t, "America/New_York")).toBe("Tue, Jun 30");
    expect(clockHHMMSS(t, "Europe/London")).toBe("01:05:09");
    expect(clockHHMMSS(t, "Asia/Kolkata")).toBe("05:35:09");
    expect(clockHHMMSS(t, "Asia/Kathmandu")).toBe("05:50:09");
    expect(clockHHMMSS(t, "Australia/Sydney")).toBe("10:05:09");
    expect(clockHHMMSS(t, "Pacific/Auckland")).toBe("12:05:09");
    const w = new Date(Date.UTC(2026, 0, 15, 12, 0, 0));
    expect(clockHHMMSS(w, "Australia/Sydney")).toBe("23:00:00"); // AEDT
    expect(clockHHMMSS(w, "Pacific/Auckland")).toBe("01:00:00");
    expect(clockDate(w, "Pacific/Auckland")).toBe("Fri, Jan 16");
    // London-Sydney gap: 11 h in January, 9 h in July (article: "nine and eleven").
    inZone("UTC", () => {
      expect((tzOffset(w, "Australia/Sydney") - tzOffset(w, "Europe/London")) / 60).toBe(11);
      expect((tzOffset(t, "Australia/Sydney") - tzOffset(t, "Europe/London")) / 60).toBe(9);
    });
  });

  it("renders the default clocks at a fixed instant", () => {
    const d = react(WorldClock, { now: Date.UTC(2026, 6, 1, 0, 5, 9) });
    const times = d.read("values:.ctime");
    expect(Array.from(document.querySelectorAll(".ctime"), (e) => e.textContent)).toEqual(["00:05:09", "20:05:09", "01:05:09", "02:05:09", "09:05:09"]);
    expect(times).toBeDefined();
    d.close();
  });
});

/* =================================================================== */
/* Unix timestamp                                                       */
/* =================================================================== */

describe("unix timestamp", () => {
  it("relative labels", () => {
    expect(relTime(new Date(0), 30000)).toBe("30s ago");
    expect(relTime(new Date(3 * 86400000), 0)).toBe("in 3d");
    expect(relTime(new Date(0), 2 * 3600000)).toBe("2h ago");
  });

  it("seconds, milliseconds, negative and 2038 values display correctly", () => {
    inZone("America/New_York", () => {
      const d = react(UnixTimestamp, { now: Date.UTC(2026, 2, 6, 15, 4, 5) });
      const show = (ts: string, unit: string) => {
        d.set("unit", unit);
        d.set("ts", ts);
        return [d.read("utc"), d.read("iso")];
      };
      expect(show("0", "s")).toEqual(["Thu, 01 Jan 1970 00:00:00 GMT", "1970-01-01T00:00:00.000Z"]);
      // 2^31 - 1 = 2147483647 = 2038-01-19 03:14:07Z, the 32-bit limit.
      expect(show("2147483647", "s")).toEqual(["Tue, 19 Jan 2038 03:14:07 GMT", "2038-01-19T03:14:07.000Z"]);
      expect(show("2147483648", "s")[1]).toBe("2038-01-19T03:14:08.000Z");
      expect(show("-1", "s")[1]).toBe("1969-12-31T23:59:59.000Z");
      expect(show("-86400", "s")[1]).toBe("1969-12-31T00:00:00.000Z");
      // 1,700,000,000 s = 19675 days + 80000 s = 2023-11-14 22:13:20Z.
      expect(show("1700000000", "s")[1]).toBe("2023-11-14T22:13:20.000Z");
      expect(show("1700000000000", "ms")[1]).toBe("2023-11-14T22:13:20.000Z");
      expect(show("1700000000123", "ms")[1]).toBe("2023-11-14T22:13:20.123Z");
      // Local display is the visitor's zone (EST here).
      d.set("unit", "s");
      d.set("ts", "1700000000");
      expect(d.read("local")).toBe(new Date(1700000000000).toLocaleString());
      expect(d.read("local")).toMatch(/5:13:20\s?pm/i);
      // Date to timestamp reads local wall time: 2026-07-01 12:00 EDT = 16:00Z.
      d.set("dt", "2026-07-01T12:00");
      expect(d.read("tsOutS")).toBe(String(Date.UTC(2026, 6, 1, 16) / 1000));
      expect(d.read("tsOutMs")).toBe(String(Date.UTC(2026, 6, 1, 16)));
      // Pre-1970 local time gives a negative timestamp: 1969-07-20 20:17 EDT = 1969-07-21 00:17Z.
      d.set("dt", "1969-07-20T20:17");
      expect(d.read("tsOutS")).toBe(String(Date.UTC(1969, 6, 21, 0, 17) / 1000));
      d.close();
    });
  });

  // Fixed 2026-12-01: a 13-digit millisecond value left on "Seconds" showed a
  // date in the year 55,840 with no hint. 1e11 s is in the year 5138
  // (1e11 / 31,556,952 s per year = 3,168.8 years after 1970).
  it("a millisecond-sized value in seconds mode shows a hint; switching unit clears it", () => {
    const d = react(UnixTimestamp, { now: Date.UTC(2026, 2, 6, 15, 4, 5) });
    d.set("unit", "s");
    d.set("ts", "1700000000000");
    expect(d.read("iso")).toBe("+055840-11-08T22:13:20.000Z");
    expect(d.read("ts-ms-notice")).toContain("milliseconds");
    d.set("unit", "ms");
    expect(d.el("#ts-ms-notice")).toBeNull();
    expect(d.read("iso")).toBe("2023-11-14T22:13:20.000Z");
    d.set("unit", "s");
    d.set("ts", "99999999999"); // just under 1e11: year 5138, no hint
    expect(d.el("#ts-ms-notice")).toBeNull();
    d.set("ts", "-100000000000");
    expect(d.el("#ts-ms-notice")).not.toBeNull();
    d.set("ts", "1700000000");
    expect(d.el("#ts-ms-notice")).toBeNull();
    d.close();
  });

  it("out-of-range timestamps show a notice instead of Invalid Date", () => {
    const d = react(UnixTimestamp, { now: Date.UTC(2026, 2, 6, 15, 4, 5) });
    d.set("unit", "s");
    d.set("ts", "8640000000001"); // 1 s past the max Date (8.64e15 ms)
    expect(d.read("iso")).toBe("-");
    expect(d.el("#ts-notice")).not.toBeNull();
    d.set("ts", "8640000000000");
    expect(d.read("iso")).toBe("+275760-09-13T00:00:00.000Z");
    d.close();
  });
});

/* =================================================================== */
/* Time duration                                                        */
/* =================================================================== */

describe("time duration: formula", () => {
  it("parses and formats times", () => {
    expect(parseTime("00:00")).toBe(0);
    expect(parseTime("23:59")).toBe(1439);
    expect(parseTime("24:00")).toBeNull();
    expect(parseTime("12:60")).toBeNull();
    expect(parseTime("")).toBeNull();
    expect(formatTime24(-1)).toBe("23:59");
    expect(formatTime24(1440 + 125)).toBe("02:05");
    expect(formatTime12(0)).toBe("12:00 AM");
    expect(formatTime12(720)).toBe("12:00 PM");
    expect(formatTime12(13 * 60 + 5)).toBe("1:05 PM");
  });

  it("durations, including across midnight", () => {
    const between = (a: string, b: string, next: boolean) => durationBetween(parseTime(a)!, parseTime(b)!, next);
    expect(between("09:00", "17:30", false)).toEqual({ ok: true, minutes: 510 });
    expect(between("22:00", "06:00", true)).toEqual({ ok: true, minutes: 480 });
    expect(between("23:30", "07:15", true)).toEqual({ ok: true, minutes: 465 });
    expect(between("12:00", "12:00", true)).toEqual({ ok: true, minutes: 1440 });
    expect(between("12:00", "12:00", false)).toEqual({ ok: true, minutes: 0 });
    expect(between("22:00", "06:00", false).ok).toBe(false);
    // 17:15 - 08:45 = 8 h 30 min (borrowing)
    expect(between("08:45", "17:15", false)).toEqual({ ok: true, minutes: 510 });
    expect(formatDuration(465)).toBe("7 h 45 min");
    expect(decimalHours(465)).toBe(7.75);
    expect(decimalHours(20)).toBe(0.33);
    expect(decimalHours(25)).toBe(0.42); // 0.41666 -> 0.42
    expect(decimalHours(1385)).toBe(23.08);
  });

  it("adding and subtracting time with day roll-over", () => {
    expect(shiftTime(22 * 60 + 15, 3 * 60 + 50, "add")).toEqual({ time: 125, dayOffset: 1 });
    expect(shiftTime(7 * 60 + 30, 9 * 60, "subtract")).toEqual({ time: 22 * 60 + 30, dayOffset: -1 });
    expect(shiftTime(18 * 60, 30 * 60, "add")).toEqual({ time: 0, dayOffset: 2 });
    expect(shiftTime(23 * 60, 49 * 60, "add")).toEqual({ time: 0, dayOffset: 3 });
    expect(shiftTime(60, 49 * 60, "subtract")).toEqual({ time: 0, dayOffset: -2 }); // 01:00 - 49 h = 00:00 two days back
    expect(readDuration("", "90")).toEqual({ ok: true, minutes: 90 });
    expect(readDuration("1.5", "0").ok).toBe(false);
    expect(readDuration("-1", "0").ok).toBe(false);
  });
});

describe("time duration: rendered", () => {
  it("shows duration, decimal hours and minutes; overnight needs the tick", () => {
    const { container } = render(<TimeDuration />);
    const q = (s: string) => container.querySelector(s) as HTMLInputElement;
    const txt = (s: string) => (container.querySelector(s)?.textContent || "").trim();
    expect([txt("#dur-value"), txt("#dec-value"), txt("#mins-value")]).toEqual(["8 h 30 min", "8.50", "510"]);
    act(() => {
      fireEvent.change(q("#start"), { target: { value: "22:00" } });
      fireEvent.change(q("#end"), { target: { value: "06:00" } });
    });
    expect(txt("#dur-value")).toBe("-");
    expect(container.querySelector("#problem")).not.toBeNull();
    act(() => {
      fireEvent.click(q("#next-day"));
    });
    expect([txt("#dur-value"), txt("#dec-value"), txt("#mins-value")]).toEqual(["8 h 0 min", "8.00", "480"]);
  });
});

/* =================================================================== */
/* QR code                                                              */
/* =================================================================== */

function decodeMatrix(m: boolean[][], quiet = 4) {
  const scale = m.length > 100 ? 3 : 4;
  const size = (m.length + quiet * 2) * scale;
  const px = new Uint8ClampedArray(size * size * 4).fill(255);
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m.length; c++) {
      if (!m[r][c]) continue;
      for (let y = 0; y < scale; y++)
        for (let x = 0; x < scale; x++) {
          const i = (((r + quiet) * scale + y) * size + (c + quiet) * scale + x) * 4;
          px[i] = px[i + 1] = px[i + 2] = 0;
        }
    }
  return jsQR(px, size, size, { inversionAttempts: "dontInvert" });
}
const utf8 = (s: string) => Array.from(new TextEncoder().encode(s));
const version = (text: string, ec: ECName) => (makeQR(text, QRErrorCorrectLevel[ec]).getModuleCount() - 17) / 4;

describe("qr code: encoder", () => {
  it("round-trips 120 pseudo-random strings (ASCII, Latin, CJK, emoji, control chars) at every level", () => {
    const pools = [
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 :;,./?&=%+-_!@#$^*()[]{}\"'\\|<>~`",
      "éèêëàâäôöûüçñßøåæœŁłŻżĆćĘęŚśŹźŃń€£¥",
      "日本語のテキスト中文한국어",
      "😀🎉👍🏽🚀❤️",
      "\n\t\r",
    ];
    let seed = 99;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    const levels: ECName[] = ["L", "M", "Q", "H"];
    for (let k = 0; k < 120; k++) {
      const len = 1 + Math.floor(rnd() * (k < 100 ? 60 : 400));
      let s = "";
      while (Array.from(s).length < len) {
        const pool = Array.from(pools[Math.floor(rnd() * pools.length)]);
        s += pool[Math.floor(rnd() * pool.length)];
      }
      const ec = levels[k % 4];
      const code = decodeMatrix(qrMatrix(makeQR(s, QRErrorCorrectLevel[ec])));
      expect(code, `#${k} ${ec}`).not.toBeNull();
      expect(code!.binaryData, `#${k} ${ec}`).toEqual(utf8(s));
    }
  });

  it("picks the smallest version from the ISO/IEC 18004 byte-mode capacity table", () => {
    // Byte-mode capacities (ISO/IEC 18004:2015 Table 7): v1 L17 M14 Q11 H7; v2 L32 M26 Q20 H14;
    // v9-L 230, v10-L 271; v40 L2953 M2331 Q1663 H1273.
    const a = (n: number) => "a".repeat(n);
    const table: [ECName, number, number][] = [
      ["L", 17, 1], ["M", 14, 1], ["Q", 11, 1], ["H", 7, 1],
      ["L", 32, 2], ["M", 26, 2], ["Q", 20, 2], ["H", 14, 2],
      ["L", 230, 9], ["L", 271, 10],
      ["L", 2953, 40], ["M", 2331, 40], ["Q", 1663, 40], ["H", 1273, 40],
    ];
    for (const [ec, cap, v] of table) {
      expect(version(a(cap), ec), `${ec} ${cap}`).toBe(v);
      if (v < 40) expect(version(a(cap + 1), ec), `${ec} ${cap + 1}`).toBe(v + 1);
      else expect(() => makeQR(a(cap + 1), QRErrorCorrectLevel[ec])).toThrow(QRTooLongError);
    }
    // 3-byte UTF-8 characters count as 3 bytes: 5 x "€" = 15 bytes > v1-M 14.
    expect(version("€".repeat(4), "M")).toBe(1);
    expect(version("€".repeat(5), "M")).toBe(2);
    // The full v40-L code decodes.
    const big = decodeMatrix(qrMatrix(makeQR(a(2953), QRErrorCorrectLevel.L)));
    expect(big?.binaryData.length).toBe(2953);
  });
});

const F0: QRFields = { txt: "", wssid: "", wpass: "", wenc: "WPA", email: "", phone: "", smsTo: "", smsBody: "" };

describe("qr code: payload formats", () => {
  it("builds the de-facto WIFI / mailto / tel / SMSTO strings", () => {
    expect(qrPayload("wifi", { ...F0, wssid: "Home Network", wpass: "secret123" })).toBe("WIFI:T:WPA;S:Home Network;P:secret123;;");
    expect(qrPayload("wifi", { ...F0, wssid: "Cafe", wenc: "WEP", wpass: "abcde" })).toBe("WIFI:T:WEP;S:Cafe;P:abcde;;");
    expect(qrPayload("wifi", { ...F0, wssid: "" })).toBe("");
    expect(qrPayload("email", { ...F0, email: "hello@example.com" })).toBe("mailto:hello@example.com");
    expect(qrPayload("phone", { ...F0, phone: "+441234567890" })).toBe("tel:+441234567890");
    expect(qrPayload("sms", { ...F0, smsTo: "+447700900000", smsBody: "Running late" })).toBe("SMSTO:+447700900000:Running late");
  });

  // Fixed 2026-12-01: the ZXing WIFI: format (followed by iOS and Android)
  // requires \ ; , " : to be backslash-escaped; a password "pa;ss" used to be
  // read by phones as "pa".
  it("escapes ; , : \" and \\ in Wi-Fi SSID and password, and a ZXing-style parser reads them back", () => {
    expect(qrPayload("wifi", { ...F0, wssid: "My;Net", wpass: 'a;b:c,d"e\\f' })).toBe('WIFI:T:WPA;S:My\\;Net;P:a\\;b\\:c\\,d\\"e\\\\f;;');
    // Independent parser per the ZXing spec: fields "K:value;" with backslash escapes.
    const parse = (s: string) => {
      expect(s.startsWith("WIFI:")).toBe(true);
      const out: Record<string, string> = {};
      let i = 5;
      while (i < s.length && s[i] !== ";") {
        const key = s[i];
        i += 2; // "K:"
        let v = "";
        while (s[i] !== ";") {
          if (s[i] === "\\") i++;
          v += s[i++];
        }
        out[key] = v;
        i++;
      }
      return out;
    };
    for (const [ssid, pass] of [
      ["Cafe;Guest", "pa;ss"],
      ["Home:5G", 'quote"me'],
      ["a,b", "back\\slash"],
      ["Plain", "p@ss w0rd!"],
      ["Zoë's Wi-Fi", "mötley;crüe:1"],
    ])
      expect(parse(qrPayload("wifi", { ...F0, wssid: ssid, wpass: pass }))).toEqual({ T: "WPA", S: ssid, P: pass });
  });

  it("a nopass network still yields a payload phones accept (empty P:)", () => {
    expect(qrPayload("wifi", { ...F0, wssid: "Guest", wenc: "nopass" })).toBe("WIFI:T:nopass;S:Guest;P:;;");
  });
});

describe("qr code: rendered", () => {
  it("the canvas the page draws decodes back to the input text", () => {
    // Rasterise the component's fillRect calls into an RGBA buffer, then decode with jsQR.
    let size = 0;
    let px = new Uint8ClampedArray(0);
    const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const ctx = {
      fillStyle: "#000000" as unknown,
      strokeStyle: "" as unknown,
      lineWidth: 1,
      clearRect() {},
      strokeRect() {},
      fillRect(x: number, y: number, w: number, h: number) {
        const [r, g, b] = hex(String(this.fillStyle));
        for (let yy = Math.floor(y); yy < Math.ceil(y + h); yy++)
          for (let xx = Math.floor(x); xx < Math.ceil(x + w); xx++) {
            if (xx + 0.5 < x || xx + 0.5 >= x + w || yy + 0.5 < y || yy + 0.5 >= y + h) continue;
            const i = (yy * size + xx) * 4;
            px[i] = r;
            px[i + 1] = g;
            px[i + 2] = b;
            px[i + 3] = 255;
          }
      },
    };
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
      size = this.width;
      px = new Uint8ClampedArray(size * size * 4).fill(255);
      return ctx as never;
    } as never);
    const { container } = render(<QrCode />);
    // Place the drawn image on a white or black backdrop (`quiet` px each side).
    const pad = (quiet: number, backdrop = 255) => {
      const S = size + quiet * 2;
      const out = new Uint8ClampedArray(S * S * 4).fill(backdrop);
      for (let i = 3; i < out.length; i += 4) out[i] = 255;
      for (let y = 0; y < size; y++) out.set(px.subarray(y * size * 4, (y + 1) * size * 4), ((y + quiet) * S + quiet) * 4);
      return jsQR(out, S, S, { inversionAttempts: "dontInvert" });
    };
    expect(size).toBe(300);
    expect(pad(48)?.data).toBe("https://swiftfigure.com");
    // The image carries its own quiet zone: it decodes as downloaded, even on black.
    expect(pad(0)?.data).toBe("https://swiftfigure.com");
    expect(pad(40, 0)?.data).toBe("https://swiftfigure.com");
    act(() => {
      fireEvent.change(container.querySelector("#txt")!, { target: { value: "Zoë - café 日本 😀" } });
    });
    expect(pad(48)?.data).toBe("Zoë - café 日本 😀");
    // Wi-Fi tab
    act(() => {
      fireEvent.click(container.querySelector('[data-t="wifi"]')!);
    });
    act(() => {
      fireEvent.change(container.querySelector("#wssid")!, { target: { value: "Home" } });
      fireEvent.change(container.querySelector("#wpass")!, { target: { value: "p@ss w0rd" } });
    });
    expect(pad(48)?.data).toBe("WIFI:T:WPA;S:Home;P:p@ss w0rd;;");
    expect(container.querySelector("#qrBox")?.getAttribute("title")).toBe("WIFI:T:WPA;S:Home;P:p@ss w0rd;;");
    act(() => {
      fireEvent.change(container.querySelector("#wpass")!, { target: { value: "pa;ss:1" } });
    });
    expect(pad(0)?.data).toBe("WIFI:T:WPA;S:Home;P:pa\\;ss\\:1;;");
  });

  // Fixed 2026-12-01: the drawn image (and so the PNG download) had no quiet
  // zone; ISO/IEC 18004 requires at least 4 light modules on every side.
  it("the drawn image has a 4-module light quiet zone", () => {
    const calls: { style: string; r: number[] }[] = [];
    const ctx = {
      fillStyle: "",
      strokeStyle: "",
      lineWidth: 1,
      clearRect() {},
      strokeRect() {},
      fillRect(...r: number[]) {
        calls.push({ style: this.fillStyle, r });
      },
    };
    const m = makeQR("https://swiftfigure.com", QRErrorCorrectLevel.M); // version 2, 25 modules
    expect(m.getModuleCount()).toBe(25);
    drawQR(ctx as never, m, { width: 330, height: 330, colorDark: "#000000", colorLight: "#ffffff" });
    expect(calls[0]).toEqual({ style: "#ffffff", r: [0, 0, 330, 330] }); // light background first
    // 25 + 2 x 4 = 33 modules across 330 px: 10 px per module, first module at 40 px.
    expect(calls[1].r).toEqual([40, 40, 10, 10]);
    for (const c of calls.slice(1)) {
      expect(c.r[0]).toBeGreaterThanOrEqual(40);
      expect(c.r[0] + c.r[2]).toBeLessThanOrEqual(290);
    }
  });
});

/* =================================================================== */
/* Random name, business name, decision maker, quotes                   */
/* =================================================================== */

describe("random name", () => {
  it("makes the requested count in each format", () => {
    const full = randomNames("any", "200", "full").split("\n");
    expect(full).toHaveLength(200);
    for (const n of full) expect(n).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
    for (const n of randomNames("m", "50", "lf").split("\n")) expect(n).toMatch(/^[A-Z][a-z]+, [A-Z][a-z]+$/);
    for (const n of randomNames("f", "50", "initial").split("\n")) expect(n).toMatch(/^[A-Z]\. [A-Z][a-z]+$/);
    const fem = randomNames("f", "1000", "full");
    for (const male of ["James", "John", "Robert", "Michael", "William"]) expect(fem).not.toMatch(new RegExp(`^${male} `, "m"));
  });

  it("rendered: count validation and output", () => {
    const d = react(RandomName);
    d.set("count", "7");
    expect(d.read("value:out").split("\n")).toHaveLength(7);
    d.set("count", "0");
    expect(d.el("#problem")).not.toBeNull();
    expect(d.read("value:out").split("\n")).toHaveLength(7); // kept
    d.set("count", "2.5");
    expect(d.el("#problem")).not.toBeNull();
    d.set("count", "1001");
    expect(d.read("problem")).toContain("up to 1,000");
    d.close();
  });
});

describe("business name", () => {
  it("20 distinct ideas containing the keyword", () => {
    for (const ind of Object.keys(NAME_SUFFIXES)) {
      const list = businessNames("nova", ind);
      expect(list).toHaveLength(20);
      expect(new Set(list).size).toBe(20);
      for (const n of list) expect(n.toLowerCase()).toContain("nova");
    }
    for (const n of businessNames("   ", "tech")) expect(n.toLowerCase()).toContain("brand");
  });

  // Fixed 2026-12-01: pattern 3 spliced two different suffixes into
  // non-words such as "Nova Gtack".
  it("the two-word pattern uses a real suffix", () => {
    vi.spyOn(Math, "random").mockReturnValue(3.5 / 6); // force pattern 3
    // Only "tech" has 20 suffixes, enough for 20 distinct names from pattern 3 alone.
    for (const ind of ["tech"]) {
      const words = new Set(NAME_SUFFIXES[ind].map((s) => s[0].toUpperCase() + s.slice(1)));
      for (const n of businessNames("Nova", ind)) expect(words.has(n.slice("Nova ".length)), n).toBe(true);
    }
  });

  it("rendered: generates a batch for the keyword", () => {
    const d = react(BusinessName);
    d.set("kw", "acme");
    d.click("gen");
    const text = d.read("names");
    expect(text.toLowerCase()).toContain("acme");
    d.close();
  });
});

describe("quote generator", () => {
  it("at least 25 distinct quotes, each with an author, in plain ASCII", () => {
    expect(QUOTES.length).toBeGreaterThanOrEqual(25);
    expect(new Set(QUOTES.map((q) => q[0])).size).toBe(QUOTES.length);
    for (const [t, a] of QUOTES) {
      expect(t.trim().length).toBeGreaterThan(5);
      expect(a.trim().length).toBeGreaterThan(2);
      expect(t + a, t).toMatch(/^[\x20-\x7e]+$/);
    }
    expect(quoteText(["Hi.", "X"])).toBe('"Hi." - X');
  });

  it("every quote in the source has a source comment on the line above", () => {
    const src = readFileSync(resolve(import.meta.dirname, "../../src/formulas/generators.ts"), "utf8").replace(/\r\n/g, "\n");
    const block = src.slice(src.indexOf("export const QUOTES"), src.indexOf("];", src.indexOf("export const QUOTES")));
    const lines = block.split("\n");
    let quotes = 0;
    lines.forEach((l, i) => {
      if (/^\s*\[["']/.test(l)) {
        quotes++;
        expect(lines[i - 1], l).toMatch(/^\s*\/\/ \S/);
      }
    });
    expect(quotes).toBe(QUOTES.length);
  });

  it("none of the misattributed lines found in the audit remain", () => {
    // Quote Investigator / Africa Check / International Churchill Society findings (2026-12-01 audit).
    const misattributed = [
      "Success is not final, failure is not fatal", // not Churchill; 1930s Budweiser ad line
      "Be the change you wish to see", // paraphrase, not Gandhi's words
      "Simplicity is the ultimate sophistication", // no source in da Vinci's writings
      "It always seems impossible until", // Africa Check: no record of Mandela saying it
      "Do one thing every day that scares you", // Mary Schmich, 1997, not Eleanor Roosevelt
      "What we think, we become", // loose paraphrase attributed to Buddha
      "Quality is not an act", // Will Durant's 1926 summary of Aristotle
      "Don't cry because it's over", // no Dr. Seuss source
      "Be yourself; everyone else is already taken", // no Wilde record before 2000
      "Everything you can imagine is real", // unverified Picasso
      "Action is the foundational key", // unverified Picasso
      "I have not failed", // paraphrase of Edison
      "Whether you think you can", // uncertain Henry Ford
    ];
    for (const m of misattributed) expect(QUOTES.some(([t]) => t.includes(m)), m).toBe(false);
  });

  it("nextQuote never returns the quote passed in", () => {
    for (const q of QUOTES) for (let i = 0; i < 20; i++) expect(nextQuote(q)[0]).not.toBe(q[0]);
    expect(QUOTES).toContainEqual(nextQuote(null));
  });

  it("rendered: shows a listed quote; Next never repeats the one on screen", () => {
    const d = react(QuoteGenerator, { seed: 3 });
    let prev = d.read("quote");
    expect(QUOTES.some(([t]) => prev.includes(t))).toBe(true);
    for (let i = 0; i < 100; i++) {
      d.click("next");
      const cur = d.read("quote");
      expect(cur).not.toBe(prev);
      prev = cur;
    }
    d.close();
  });
});

/* =================================================================== */
/* Pomodoro                                                             */
/* =================================================================== */

describe("pomodoro", () => {
  it("25:00 counts down to 00:00 and records one session", () => {
    const d = react(Pomodoro, { now: Date.UTC(2026, 2, 6, 9, 0, 0) });
    expect(d.read("disp")).toBe("25:00");
    d.click("startBtn");
    for (let i = 0; i < 60; i++) d.advance(1000);
    expect(d.read("disp")).toBe("24:00");
    for (let i = 0; i < 24 * 60; i++) d.advance(1000);
    expect(d.read("disp")).toBe("00:00");
    expect(d.read("done")).toBe("1");
    expect(d.read("startBtn")).toBe("Start");
    d.click('[data-mode="short"]');
    expect(d.read("disp")).toBe("05:00");
    d.click('[data-mode="long"]');
    expect(d.read("disp")).toBe("15:00");
    d.close();
  });

  // Fixed 2026-12-01: the timer decremented a counter once per interval tick,
  // so a throttled background tab ran slow. It now measures the clock.
  it("remaining time follows the clock when ticks are delayed (background tab)", () => {
    const t0 = Date.UTC(2026, 2, 6, 9, 0, 0);
    const d = react(Pomodoro, { now: t0 });
    d.click("startBtn");
    vi.setSystemTime(t0 + 10 * MIN - 1000); // 10 minutes pass with no ticks delivered
    d.advance(1000); // one throttled tick
    expect(d.read("disp")).toBe("15:00");
    // pause keeps the remaining time; resume continues from it
    d.click("startBtn");
    vi.setSystemTime(t0 + 30 * MIN);
    d.advance(1000);
    expect(d.read("disp")).toBe("15:00");
    d.click("startBtn");
    vi.setSystemTime(Date.now() + 15 * MIN - 1000);
    d.advance(1000);
    expect(d.read("disp")).toBe("00:00");
    expect(d.read("done")).toBe("1");
    d.close();
  });

  it("a tab asleep past the end finishes at 00:00 and counts one session", () => {
    const t0 = Date.UTC(2026, 2, 6, 9, 0, 0);
    const d = react(Pomodoro, { now: t0 });
    d.click('[data-mode="short"]');
    d.click("startBtn");
    vi.setSystemTime(t0 + 40 * MIN);
    d.advance(1000);
    expect(d.read("disp")).toBe("00:00");
    expect(d.read("done")).toBe("0"); // breaks do not count as sessions
    d.close();
  });

  it("the all-time total is labeled as such (the old label said 'Current streak' but it never reset)", () => {
    const d = react(Pomodoro, { now: Date.UTC(2026, 2, 6, 9, 0, 0), storage: { pomo_streak: "41" } });
    expect(d.read("streak")).toBe("41");
    expect(document.body.textContent).toContain("Sessions completed (all time)");
    expect(document.body.textContent).not.toContain("Current streak");
    d.close();
  });
});

/* =================================================================== */
/* To-do list                                                           */
/* =================================================================== */

describe("todo list", () => {
  it("add, tick, count, clear completed, persist", () => {
    const { container, unmount } = render(<TodoList />);
    const input = container.querySelector("#newTask") as HTMLInputElement;
    const add = (v: string) =>
      act(() => {
        fireEvent.change(input, { target: { value: v } });
        fireEvent.click(container.querySelector("#add")!);
      });
    add("One");
    add("   ");
    add("Two");
    add("Three");
    expect(container.querySelector("#counts")?.textContent).toBe("3 tasks");
    act(() => {
      fireEvent.click(container.querySelector('[data-act="toggle"][data-i="1"]')!);
    });
    expect(container.querySelector("#counts")?.textContent).toBe("3 tasks | 1 done");
    expect(JSON.parse(localStorage.getItem("todo_v1")!)).toEqual([
      { text: "One", done: false },
      { text: "Two", done: true },
      { text: "Three", done: false },
    ]);
    act(() => {
      fireEvent.click(container.querySelector("#clearDone")!);
    });
    expect(container.querySelector("#counts")?.textContent).toBe("2 tasks");
    unmount();
    const again = render(<TodoList />);
    expect(again.container.querySelector("#counts")?.textContent).toBe("2 tasks");
    expect(Array.from(again.container.querySelectorAll(".todo-text"), (e) => e.textContent)).toEqual(["One", "Three"]);
  });
});

/* =================================================================== */
/* Pros and cons                                                        */
/* =================================================================== */

describe("pros and cons", () => {
  function setup() {
    const r = render(<ProsCons />);
    const q = (s: string) => r.container.querySelector(s) as HTMLInputElement;
    const add = (side: "pro" | "con", text: string, weight?: string) => {
      act(() => {
        fireEvent.change(q(side === "pro" ? "#newPro" : "#newCon"), { target: { value: text } });
        fireEvent.click(q(`[data-add="${side}"]`));
      });
      if (weight != null) {
        const list = r.container.querySelectorAll(`[data-act="weight"][data-t="${side}"]`);
        act(() => {
          fireEvent.change(list[list.length - 1], { target: { value: weight } });
        });
      }
    };
    const out = () => ["verdict", "proTotal", "conTotal", "diff"].map((id) => q("#" + id).textContent);
    return { ...r, q, add, out };
  }

  it("the article example sums to 21 v 21 and is a tie", () => {
    const t = setup();
    // Article table: pros 7, 5, 6, 3 = 21; cons 8, 6, 7 = 21.
    t.add("pro", "Higher salary", "7");
    t.add("pro", "Better tooling", "5");
    t.add("pro", "Larger team", "6");
    t.add("pro", "Shorter commute", "3");
    t.add("con", "Less autonomy", "8");
    t.add("con", "Leaving colleagues", "6");
    t.add("con", "Less stable", "7");
    expect(t.out()).toEqual(["Tied", "21", "21", "0"]);
    act(() => {
      fireEvent.click(t.q('[data-act="rm"][data-t="con"][data-i="0"]'));
    });
    expect(t.out()).toEqual(["Lean YES", "21", "13", "+8"]);
  });

  it("new items default to weight 5; empty side shows Add items", () => {
    const t = setup();
    expect(t.out()[0]).toBe("Add items");
    t.add("con", "Risk");
    expect(t.out()).toEqual(["Lean NO", "0", "5", "-5"]);
  });

  // Fixed 2026-12-01: typing 15 showed "15" but counted 10. Now a notice says
  // what the value counts as while typing, and the field shows the counted
  // weight once it loses focus.
  it("the weight shown next to an item is the weight that is counted", () => {
    const t = setup();
    t.add("pro", "Big upside");
    const input = t.container.querySelector('[data-act="weight"][data-t="pro"]') as HTMLInputElement;
    for (const [typed, counted] of [
      ["15", "10"],
      ["0", "1"],
      ["-3", "1"],
      ["2.5", "3"],
      ["", "1"],
      ["7", "7"],
    ]) {
      act(() => {
        fireEvent.change(input, { target: { value: typed } });
      });
      expect(t.out()[1], typed).toBe(counted);
      if (typed === counted) expect(t.container.querySelector("#weight-notice"), typed).toBeNull();
      else expect(t.container.querySelector("#weight-notice")?.textContent, typed).toContain(`counts as ${counted}`);
      act(() => {
        fireEvent.blur(input);
      });
      expect(input.value, typed).toBe(counted);
      expect(t.container.querySelector("#weight-notice")).toBeNull();
    }
  });
});
