// Date-only maths for the date tools (age, date difference, pregnancy, business
// days). Time-zone safe by design:
// - a "YYYY-MM-DD" value is a calendar day, not an instant. It is parsed to a
//   Date at UTC midnight and only ever read with UTC getters and formatted
//   with timeZone "UTC", so every visitor gets the same answer;
// - "today" is the visitor's local calendar day (todayValue), converted to the
//   same UTC-midnight form.
// The old static pages parsed with `new Date("YYYY-MM-DD")` (UTC midnight) but
// read local getters, so results were a day off west of UTC.

export const DAY = 86400000;

const pad = (n: number) => (n < 10 ? "0" + n : String(n));

/** Parse "YYYY-MM-DD" to a Date at UTC midnight; null if malformed or not a real day. */
export function parseDay(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const y = +m[1];
  const mo = +m[2] - 1;
  const d = +m[3];
  const t = new Date(Date.UTC(y, mo, d));
  t.setUTCFullYear(y); // years 0-99 would otherwise map to 1900-1999
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo || t.getUTCDate() !== d) return null;
  return t;
}

/** "YYYY-MM-DD" of a UTC-midnight day Date (inverse of parseDay). */
export function dayValue(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** The visitor's local calendar day as "YYYY-MM-DD". */
export function todayValue(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** The visitor's local calendar day as a UTC-midnight Date. */
export function today(now: Date = new Date()): Date {
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

/** "YYYY-MM-DD" shifted by whole calendar days. */
export function shiftDay(value: string, days: number): string {
  const d = parseDay(value);
  return d ? dayValue(new Date(d.getTime() + days * DAY)) : value;
}

/** The short date format ("15 Jan 2026") of a day Date. */
export function fmtShortDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

export type AgeResult = {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  totalWeeks: number;
  nextBirthday: Date;
  daysToNext: number;
};

/** Age on `refValue` for a birth date `dobValue`; null if either is invalid or ref < dob. */
export function ageBetween(dobValue: string, refValue: string): AgeResult | null {
  const d = parseDay(dobValue);
  const r = parseDay(refValue);
  if (!d || !r) return null;
  if (r < d) return null;
  let y = r.getUTCFullYear() - d.getUTCFullYear();
  let m = r.getUTCMonth() - d.getUTCMonth();
  let dd = r.getUTCDate() - d.getUTCDate();
  if (dd < 0) {
    m--;
    dd += new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), 0)).getUTCDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }
  const totalDays = Math.round((r.getTime() - d.getTime()) / DAY);
  // A 29 February birthday falls on 1 March in other years (Date rollover).
  const nxt = new Date(Date.UTC(r.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  if (nxt <= r) nxt.setUTCFullYear(nxt.getUTCFullYear() + 1);
  return {
    years: y,
    months: m,
    days: dd,
    totalMonths: y * 12 + m,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    nextBirthday: nxt,
    daysToNext: Math.round((nxt.getTime() - r.getTime()) / DAY),
  };
}

/** Whole days between two date strings (absolute); null if either is invalid. */
export function daysBetween(fromValue: string, toValue: string): number | null {
  const d1 = parseDay(fromValue);
  const d2 = parseDay(toValue);
  if (!d1 || !d2) return null;
  return Math.abs(Math.round((d2.getTime() - d1.getTime()) / DAY));
}

/**
 * `startValue` plus `days` days (24-hour steps, so a fraction lands within
 * the same or next day); null if the date is invalid. The result can be an
 * Invalid Date when `days` is huge; check with isNaN.
 */
export function addDays(startValue: string, days: number): Date | null {
  const d = parseDay(startValue);
  if (!d) return null;
  return new Date(d.getTime() + days * DAY);
}
