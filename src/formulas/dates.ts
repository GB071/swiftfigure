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

/** A day Date as a short date in `locale`: "15 Jan 2026" (en-GB, the default
 * used by article figures), "Jan 15, 2026" (en-US), "15. Jan. 2026" (de-DE).
 * Components pass the visitor's locale from useFormat(). */
export function fmtShortDate(d: Date, locale = "en-GB"): string {
  return d.toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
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

/**
 * UTC midnight of `day` in year `y`, month `month` (0-based; overflow moves
 * into later years), with the day CLAMPED to that month's last day:
 * 31 -> 28/29 February, 31 -> 30 April. Years 0-99 are kept as is.
 */
function clampedDay(y: number, month: number, day: number): Date {
  const yy = y + Math.floor(month / 12);
  const mm = ((month % 12) + 12) % 12;
  const t = new Date(0);
  t.setUTCFullYear(yy, mm + 1, 0); // last day of the month
  if (day < t.getUTCDate()) t.setUTCDate(day);
  return t;
}

/** Age on `refValue` for a birth date `dobValue`; null if either is invalid or ref < dob. */
export function ageBetween(dobValue: string, refValue: string): AgeResult | null {
  const d = parseDay(dobValue);
  const r = parseDay(refValue);
  if (!d || !r) return null;
  if (r < d) return null;
  // Whole months = the number of monthly anniversaries on or before the
  // reference day; days = days since the last one. An anniversary on a day the
  // month does not have is CLAMPED to that month's last day (owner's decision,
  // 2026-12-01): born 31 January, the first month completes on 28 February
  // (29 in a leap year), so 1 March 2023 is 1 month 1 day. A 29 February
  // birthday falls on 28 February in common years. The anniversaries are
  // distinct, increasing dates, so each day either adds a day or completes a
  // month; the result never goes negative or backwards. Fixed 2026-12-01: the
  // old borrow (days of the month before the reference day) gave negative
  // days, e.g. 31 Jan -> 1 Mar was "1 mo -2 d".
  const anniversary = (k: number) => clampedDay(d.getUTCFullYear(), d.getUTCMonth() + k, d.getUTCDate());
  let k = (r.getUTCFullYear() - d.getUTCFullYear()) * 12 + (r.getUTCMonth() - d.getUTCMonth());
  while (k > 0 && anniversary(k) > r) k--;
  const y = Math.floor(k / 12);
  const m = k % 12;
  const dd = Math.round((r.getTime() - anniversary(k).getTime()) / DAY);
  const totalDays = Math.round((r.getTime() - d.getTime()) / DAY);
  // Next birthday: the yearly anniversary after the reference day, with the
  // same clamp (29 February -> 28 February in common years, 29 February again
  // in the next leap year).
  let nxt = clampedDay(r.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  if (nxt <= r) nxt = clampedDay(r.getUTCFullYear() + 1, d.getUTCMonth(), d.getUTCDate());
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
