// Time card: hours worked each day of a week (start, end, unpaid break), the
// weekly total, and optional pay with weekly overtime. Used by the Time Card
// Calculator and its figure script (tools/figures/time-card-calculator.mts).
//
// Times are "HH:MM" strings as an <input type="time"> gives them. A day with
// no start and no end is a day off (0 hours). An end earlier than the start
// is an overnight shift that finishes the next day. Durations are whole
// minutes; pay uses the exact minutes (minutes / 60), not rounded hours.

import { DAY_MINUTES, parseTime } from "./duration.ts";

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export type DayEntry = { start: string; end: string; breakMin: number };

export type DayResult = {
  /** Minutes worked after the break; 0 for a day off or a day with a problem. */
  minutes: number;
  overnight: boolean;
  off: boolean;
  problem: string | null;
};

export function dayHours(d: DayEntry, name = "this day"): DayResult {
  const s = d.start.trim() ? parseTime(d.start) : null;
  const e = d.end.trim() ? parseTime(d.end) : null;
  const none = { minutes: 0, overnight: false };
  if (!d.start.trim() && !d.end.trim()) return { ...none, off: true, problem: null };
  if (s === null || e === null) return { ...none, off: false, problem: `Enter both a start and an end time for ${name}, or clear both for a day off.` };
  if (s === e) return { ...none, off: false, problem: `${name}'s start and end times are the same. Clear both for a day off.` };
  if (!(d.breakMin >= 0)) return { ...none, off: false, problem: `${name}'s break cannot be negative.` };
  const overnight = e < s;
  const span = e - s + (overnight ? DAY_MINUTES : 0);
  if (d.breakMin >= span) return { ...none, overnight, off: false, problem: `${name}'s break is as long as the shift or longer.` };
  return { minutes: span - d.breakMin, overnight, off: false, problem: null };
}

export type PayInput = {
  /** Pay per hour; 0 for no pay figures. */
  rate: number;
  overtime: boolean;
  /** Weekly hours after which overtime is paid. */
  afterHours: number;
  /** Overtime rate as a multiple of the hourly rate (1.5 = time and a half). */
  multiplier: number;
};

export function weeklyPay(totalMinutes: number, p: PayInput) {
  const hours = totalMinutes / 60;
  const regularHours = p.overtime ? Math.min(hours, Math.max(0, p.afterHours)) : hours;
  const overtimeHours = hours - regularHours;
  const regularPay = regularHours * p.rate;
  const overtimePay = overtimeHours * p.rate * p.multiplier;
  return { regularHours, overtimeHours, regularPay, overtimePay, total: regularPay + overtimePay };
}

export function timeCard(days: DayEntry[], pay: PayInput) {
  const perDay = days.map((d, i) => dayHours(d, DAYS[i] ?? `day ${i + 1}`));
  const totalMinutes = perDay.reduce((s, d) => s + d.minutes, 0);
  return {
    perDay,
    totalMinutes,
    daysWorked: perDay.filter((d) => d.minutes > 0).length,
    pay: weeklyPay(totalMinutes, pay),
  };
}

/** Reason the inputs cannot be used, or null. */
export function timeCardProblem(days: DayEntry[], pay: PayInput): string | null {
  for (const [i, d] of days.entries()) {
    const p = dayHours(d, DAYS[i] ?? `day ${i + 1}`).problem;
    if (p) return p;
  }
  if (pay.rate < 0) return "The hourly rate cannot be negative.";
  if (pay.overtime && pay.rate > 0) {
    if (!(pay.afterHours >= 0)) return "Enter the weekly hours after which overtime starts (0 or more).";
    if (!(pay.multiplier >= 1)) return "Enter an overtime rate of 1 times or more.";
  }
  return null;
}

/** Whole minutes as "7:30" (hours and minutes). */
export function hoursMinutes(total: number): string {
  const h = Math.floor(total / 60);
  return `${h}:${String(total % 60).padStart(2, "0")}`;
}

// Days in a shared link: seven "start-end-break" parts joined by "_", times
// without the colon, for example "0900-1700-30_..._--". A day off is "--".
const TIME = "(?:(?:[01]\\d|2[0-3])[0-5]\\d)?";
const PART = `${TIME}-${TIME}-(?:\\d{1,4})?`;
export const DAYS_PATTERN = new RegExp(`^${PART}(?:_${PART}){6}$`);

export type DayStrings = { start: string; end: string; brk: string };

export function encodeDays(days: DayStrings[]): string {
  const t = (s: string) => (/^\d{2}:\d{2}$/.test(s) ? s.replace(":", "") : "");
  const b = (s: string) => {
    const n = Math.round(+s);
    return s.trim() !== "" && n >= 0 && n <= 9999 ? String(n) : "";
  };
  return days.map((d) => `${t(d.start)}-${t(d.end)}-${b(d.brk)}`).join("_");
}

/** Days from a shared link, or null if it does not fit. */
export function decodeDays(s: string): DayStrings[] | null {
  if (!DAYS_PATTERN.test(s)) return null;
  const t = (x: string) => (x ? `${x.slice(0, 2)}:${x.slice(2)}` : "");
  return s.split("_").map((part) => {
    const [start, end, brk] = part.split("-");
    return { start: t(start), end: t(end), brk };
  });
}

/** Official source for the general US overtime rule mentioned in the article (checked 2026-12-05). */
export const TIME_CARD_SOURCES = {
  review: { checked: "2026-12-05", by: "2027-12-05" },
  note: "The US overtime rule is summarized in general terms; exemptions and state laws can change what applies to you. Checked 2026-12-05.",
  links: [
    { label: "Overtime Pay", publisher: "U.S. Department of Labor, Wage and Hour Division", url: "https://www.dol.gov/agencies/whd/overtime" },
    { label: "29 CFR 785.18: rest periods", publisher: "US Code of Federal Regulations, via Cornell LII", url: "https://www.law.cornell.edu/cfr/text/29/785.18" },
    { label: "29 CFR 778.105: determining the workweek", publisher: "US Code of Federal Regulations, via Cornell LII", url: "https://www.law.cornell.edu/cfr/text/29/778.105" },
  ],
} as const;
