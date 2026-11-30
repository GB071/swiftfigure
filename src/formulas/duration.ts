// Time-of-day and duration maths for the time duration calculator. Times are
// minutes after midnight (0-1439); durations are whole minutes. Shared by the
// component and its article-figure script.

export const DAY_MINUTES = 1440;

/** "HH:MM" (24-hour, as an <input type="time"> gives it) to minutes after midnight, or null. */
export function parseTime(s: string): number | null {
  const m = /^\s*(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?\s*$/.exec(s);
  if (!m) return null;
  const h = +m[1];
  const min = +m[2];
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

/** Minutes after midnight (any integer, wrapped into one day) to "HH:MM". */
export function formatTime24(mins: number): string {
  const t = ((mins % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
  const h = Math.floor(t / 60);
  const m = t % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}

/** Minutes after midnight to "h:MM AM/PM". */
export function formatTime12(mins: number): string {
  const t = ((mins % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
  const h = Math.floor(t / 60);
  const m = t % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** A duration in minutes split into whole hours and remaining minutes. */
export function splitMinutes(total: number): { hours: number; minutes: number } {
  const sign = total < 0 ? -1 : 1;
  const a = Math.abs(total);
  return { hours: sign * Math.floor(a / 60), minutes: sign * (a % 60) };
}

/** Decimal hours, rounded to 2 places as the calculator shows them (7 h 45 min = 7.75). */
export function decimalHours(total: number): number {
  return Math.round((total / 60) * 100) / 100;
}

/** "7 h 45 min" style label. */
export function formatDuration(total: number): string {
  const { hours, minutes } = splitMinutes(Math.abs(total));
  return `${total < 0 ? "-" : ""}${hours} h ${minutes} min`;
}

export type Between = { ok: true; minutes: number } | { ok: false; problem: string };

/**
 * Minutes from `start` to `end` (both minutes after midnight). With
 * `nextDay`, the end is on the following day, so a full day is added: 22:00 to
 * 06:00 next day is 8 h, and the same time next day is exactly 24 h. Without
 * it, an end earlier than the start is a problem rather than a guess.
 */
export function durationBetween(start: number, end: number, nextDay: boolean): Between {
  const minutes = end - start + (nextDay ? DAY_MINUTES : 0);
  if (minutes < 0)
    return { ok: false, problem: 'The end time is earlier than the start time. Tick "Ends the next day" if the period runs past midnight.' };
  return { ok: true, minutes };
}

/**
 * Add (or subtract) a duration to a time of day. Returns the resulting time
 * (minutes after midnight) and how many days it moved: +1 is the next day,
 * -1 the previous day.
 */
export function shiftTime(time: number, durationMinutes: number, op: "add" | "subtract"): { time: number; dayOffset: number } {
  const raw = time + (op === "add" ? durationMinutes : -durationMinutes);
  const dayOffset = Math.floor(raw / DAY_MINUTES);
  return { time: raw - dayOffset * DAY_MINUTES, dayOffset };
}

/** Largest hours value the duration fields accept. */
export const MAX_HOURS = 10000;

/**
 * Read an hours + minutes pair typed by the user into total minutes, or a
 * problem. Both must be whole numbers of zero or more; minutes may exceed 59
 * (90 min is 1 h 30 min). Empty fields count as zero.
 */
export function readDuration(hours: string, minutes: string): { ok: true; minutes: number } | { ok: false; problem: string } {
  const h = hours.trim() === "" ? 0 : Number(hours);
  const m = minutes.trim() === "" ? 0 : Number(minutes);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h < 0 || m < 0)
    return { ok: false, problem: "Enter hours and minutes as whole numbers of zero or more." };
  if (h > MAX_HOURS) return { ok: false, problem: `Enter up to ${MAX_HOURS.toLocaleString("en-US")} hours.` };
  return { ok: true, minutes: h * 60 + m };
}

/** Total of several durations in minutes. */
export function sumDurations(list: number[]): number {
  return list.reduce((a, b) => a + b, 0);
}

/** Day-offset label: "", "next day", "previous day", "+2 days". */
export function dayOffsetLabel(offset: number): string {
  if (offset === 0) return "";
  if (offset === 1) return "next day";
  if (offset === -1) return "previous day";
  return offset > 0 ? `+${offset} days` : `${offset} days`;
}
