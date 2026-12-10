// Date and time helpers for the time tools (business days, countdown, time
// zones, Unix time), ported from the static pages' inline scripts.
// Business-day dates are calendar days: they use the UTC-midnight convention
// of ./dates.ts (UTC getters, formatted in UTC), so results do not depend on
// the visitor's time zone. Date-time fields ("YYYY-MM-DDTHH:mm") are the
// visitor's local wall time, which is what `new Date(value)` reads them as.

/* ---------------------------------------------------------- Business days */

/** Days off besides weekends, keyed "YYYY-MM-DD" (see ./holidays.ts holidayMap). */
export type DaysOff = ReadonlyMap<string, string> | ReadonlySet<string>;
const NONE: DaysOff = new Set<string>();
const dayKey = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Inclusive count between two day Dates (either order): business days
 * (weekdays that are not days off), all calendar days, weekend days, and
 * weekdays lost to holidays or other days off.
 */
export function bizCount(a: Date, b: Date, off: DaysOff = NONE): { bd: number; total: number; weekend: number; holidays: number } {
  if (a > b) {
    const t = a;
    a = b;
    b = t;
  }
  let bd = 0;
  let total = 0;
  let weekend = 0;
  const d = new Date(a);
  while (d <= b) {
    const w = d.getUTCDay();
    if (w === 0 || w === 6) weekend++;
    else if (!off.has(dayKey(d))) bd++;
    total++;
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return { bd, total, weekend, holidays: total - weekend - bd };
}

/** Largest business-day count the "add" mode accepts (keeps the loop short). */
export const BIZ_ADD_MAX = 10000;

/** Move `n` business days forward (or back when negative) from the day Date `start`, skipping weekends and days off. */
export function bizAdd(start: Date, n: number, off: DaysOff = NONE): Date {
  const d = new Date(start);
  const dir = n >= 0 ? 1 : -1;
  n = Math.abs(n);
  while (n > 0) {
    d.setUTCDate(d.getUTCDate() + dir);
    const w = d.getUTCDay();
    if (w >= 1 && w <= 5 && !off.has(dayKey(d))) n--;
  }
  return d;
}

/** A day Date with its weekday, in `locale` (components pass the visitor's). */
export function fmtBizDate(d: Date, locale = "en-US"): string {
  return d.toLocaleDateString(locale, { weekday: "short", year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

/* -------------------------------------------------------------- Countdown */

export type CountdownParts = { done: boolean; d: string; h: string; m: string; s: string };

const pad2 = (n: number) => (n < 10 ? "0" + n : String(n));

/** Remaining time split into days/hours/minutes/seconds, as the old page shows it. */
export function countdownParts(diff: number): CountdownParts {
  if (diff <= 0) return { done: true, d: "0", h: "0", m: "0", s: "0" };
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  return { done: false, d: String(d), h: pad2(h), m: pad2(m), s: pad2(s) };
}

/** A Date as a local date-time field value, "YYYY-MM-DDTHH:mm". */
export function localDateTime(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/**
 * Default target: the same local wall time 30 days from now. (The old page
 * meant this but wrote the UTC wall time into the local field.)
 */
export function defaultCountdownTarget(now: Date): string {
  const def = new Date(now);
  def.setDate(def.getDate() + 30);
  return localDateTime(def);
}

/* ------------------------------------------------------------- Time zones */

/**
 * Zones offered in the converter and world-clock pickers, with the country or
 * region people search for ("India" finds Asia/Kolkata). Grouped west to east
 * by region. Zone names that older browsers lack (e.g. Europe/Kyiv) are left
 * out. A visitor whose own zone is missing still gets it: the converter adds it.
 */
export const ZONE_PLACES: Record<string, string> = {
  UTC: "Coordinated Universal Time",
  "Pacific/Honolulu": "Hawaii",
  "America/Anchorage": "Alaska",
  "America/Los_Angeles": "US Pacific",
  "America/Vancouver": "Canada Pacific",
  "America/Denver": "US Mountain",
  "America/Phoenix": "Arizona",
  "America/Chicago": "US Central",
  "America/Mexico_City": "Mexico",
  "America/New_York": "US Eastern",
  "America/Toronto": "Canada Eastern",
  "America/Bogota": "Colombia",
  "America/Lima": "Peru",
  "America/Halifax": "Canada Atlantic",
  "America/Santiago": "Chile",
  "America/St_Johns": "Newfoundland",
  "America/Sao_Paulo": "Brazil",
  "America/Argentina/Buenos_Aires": "Argentina",
  "Europe/London": "UK",
  "Europe/Dublin": "Ireland",
  "Europe/Lisbon": "Portugal",
  "Europe/Paris": "France",
  "Europe/Berlin": "Germany",
  "Europe/Madrid": "Spain",
  "Europe/Rome": "Italy",
  "Europe/Amsterdam": "Netherlands",
  "Europe/Brussels": "Belgium",
  "Europe/Zurich": "Switzerland",
  "Europe/Stockholm": "Sweden",
  "Europe/Oslo": "Norway",
  "Europe/Copenhagen": "Denmark",
  "Europe/Warsaw": "Poland",
  "Europe/Athens": "Greece",
  "Europe/Helsinki": "Finland",
  "Europe/Istanbul": "Turkey",
  "Europe/Moscow": "Russia (Moscow)",
  "Africa/Lagos": "Nigeria",
  "Africa/Cairo": "Egypt",
  "Africa/Johannesburg": "South Africa",
  "Africa/Nairobi": "Kenya",
  "Asia/Riyadh": "Saudi Arabia",
  "Asia/Tehran": "Iran",
  "Asia/Dubai": "UAE",
  "Asia/Karachi": "Pakistan",
  "Asia/Kolkata": "India",
  "Asia/Kathmandu": "Nepal",
  "Asia/Dhaka": "Bangladesh",
  "Asia/Bangkok": "Thailand",
  "Asia/Jakarta": "Indonesia (Jakarta)",
  "Asia/Singapore": "Singapore",
  "Asia/Kuala_Lumpur": "Malaysia",
  "Asia/Manila": "Philippines",
  "Asia/Hong_Kong": "Hong Kong",
  "Asia/Shanghai": "China",
  "Asia/Taipei": "Taiwan",
  "Asia/Seoul": "South Korea",
  "Asia/Tokyo": "Japan",
  "Australia/Perth": "Western Australia",
  "Australia/Adelaide": "South Australia",
  "Australia/Brisbane": "Queensland",
  "Australia/Sydney": "Australia Eastern (NSW, Victoria)",
  "Pacific/Auckland": "New Zealand",
};

export const PICKER_ZONES = Object.keys(ZONE_PLACES);

/** "Asia/Kolkata" -> "Asia/Kolkata (India)"; zones outside the list show as named. */
export function zoneLabel(z: string): string {
  const name = z.replace(/_/g, " ");
  return ZONE_PLACES[z] ? `${name} (${ZONE_PLACES[z]})` : name;
}

/** A zone name this browser can use (unknown or misspelled names throw). */
export function isValidZone(z: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: z });
    return true;
  } catch {
    return false;
  }
}

/** Clocks shown under the converter (Kolkata restored 2026-12-03, as on the old page). */
export const CONVERTER_ZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "America/Mexico_City",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
];

export const WORLD_CLOCK_DEFAULT = ["UTC", "America/New_York", "Europe/London", "Europe/Paris", "Asia/Tokyo"];

const offsetFormats = new Map<string, Intl.DateTimeFormat>();

/**
 * Offset of `tz` from UTC at `date`, in minutes. Read from the zone's wall
 * clock with Intl formatToParts, so it does not depend on the visitor's own
 * zone. (The old page parsed locale strings back as local time, which went an
 * hour wrong when the visitor's zone changed clocks between the two strings.)
 */
export function tzOffset(date: Date, tz: string): number {
  let f = offsetFormats.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    offsetFormats.set(tz, f);
  }
  const p: Record<string, number> = {};
  for (const part of f.formatToParts(date)) if (part.type !== "literal") p[part.type] = +part.value;
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour === 24 ? 0 : p.hour, p.minute, p.second);
  const wholeSeconds = Math.floor(date.getTime() / 1000) * 1000;
  return (wall - wholeSeconds) / 60000;
}

/** How a wall time maps to real time: once, never (skipped when clocks go forward) or twice (clocks go back). */
export type WallKind = "ok" | "gap" | "ambiguous";

/**
 * The instant (ms) at which `tz` shows the wall time `wallMs` (that wall time
 * written as if it were UTC). A time skipped when clocks go forward is read
 * with the offset in force before the change, which moves it on by the gap
 * (02:30 becomes 03:30), as calendars and JavaScript do. A time that happens
 * twice when clocks go back is read as the first occurrence.
 */
export function zonedToUtc(wallMs: number, tz: string): { ms: number; kind: WallKind } {
  const DAY = 86400000;
  const before = tzOffset(new Date(wallMs - DAY), tz);
  const after = tzOffset(new Date(wallMs + DAY), tz);
  const fits = (off: number) => tzOffset(new Date(wallMs - off * 60000), tz) === off;
  const candidates = Array.from(new Set([before, after]))
    .filter(fits)
    .map((off) => wallMs - off * 60000);
  if (candidates.length === 0) return { ms: wallMs - before * 60000, kind: "gap" };
  if (candidates.length === 1) return { ms: candidates[0], kind: "ok" };
  return { ms: Math.min(...candidates), kind: "ambiguous" };
}

/** Date and time in zone `tz`, in `locale` (12- or 24-hour clock as the locale uses). */
export function fmtZoned(d: Date, tz: string, locale = "en-US"): string {
  return d.toLocaleString(locale, {
    timeZone: tz,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
  });
}

/** Read "YYYY-MM-DDTHH:mm" as wall time in `fromTz`: the time in `toTz`, and whether the wall time was skipped or repeated. */
export function convertZonedInfo(value: string, fromTz: string, toTz: string, locale = "en-US"): { text: string; kind: WallKind } {
  const parts = value.split(/[-T:]/);
  const wall = Date.UTC(+parts[0], +parts[1] - 1, +parts[2], +parts[3], +parts[4]);
  const r = zonedToUtc(wall, fromTz);
  return { text: fmtZoned(new Date(r.ms), toTz, locale), kind: r.kind };
}

/** Read "YYYY-MM-DDTHH:mm" as wall time in `fromTz` and format it in `toTz`. */
export function convertZoned(value: string, fromTz: string, toTz: string): string {
  return convertZonedInfo(value, fromTz, toTz).text;
}

/** Current wall time in `tz` as a date-time field value. */
export function nowInZone(now: Date, tz: string): string {
  return now
    .toLocaleString("sv", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    .replace(" ", "T")
    .slice(0, 16);
}

/** Short city label: last path segment, first underscore replaced (as before). */
export function zoneCity(z: string): string {
  return (z.split("/").pop() as string).replace("_", " ");
}

/** Hours and minutes in zone `tz`. Without a locale: 24-hour "15:45" (the
 * old page's format); with one, the locale's own clock ("3:45 PM" in en-US). */
export function clockHHMM(now: Date, tz: string, locale?: string): string {
  if (!locale) return now.toLocaleTimeString("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false });
  return now.toLocaleTimeString(locale, { timeZone: tz, hour: "2-digit", minute: "2-digit" });
}

/** Hours, minutes and seconds in zone `tz`, 24-hour by default, else as `locale` writes them. */
export function clockHHMMSS(now: Date, tz: string, locale = "en-GB"): string {
  return now.toLocaleTimeString(locale, { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

/** Weekday, month and day in zone `tz`, in `locale`. */
export function clockDate(now: Date, tz: string, locale = "en-US"): string {
  return now.toLocaleDateString(locale, { timeZone: tz, weekday: "short", month: "short", day: "numeric" });
}

/* -------------------------------------------------------------- Unix time */

/** "5m ago", "in 3d" and so on, relative to `nowMs`. */
export function relTime(date: Date, nowMs: number): string {
  const diff = (nowMs - date.getTime()) / 1000;
  const abs = Math.abs(diff);
  const sgn = diff < 0 ? "in " : "";
  const suffix = diff < 0 ? "" : " ago";
  if (abs < 60) return sgn + Math.round(abs) + "s" + suffix;
  if (abs < 3600) return sgn + Math.round(abs / 60) + "m" + suffix;
  if (abs < 86400) return sgn + Math.round(abs / 3600) + "h" + suffix;
  if (abs < 2592000) return sgn + Math.round(abs / 86400) + "d" + suffix;
  if (abs < 31536000) return sgn + Math.round(abs / 2592000) + "mo" + suffix;
  return sgn + Math.round(abs / 31536000) + "y" + suffix;
}
