// Public holidays for the business days calculator (2026-12-10), computed
// from the official rules so they work for any year. Dates are day Dates at
// UTC midnight, like ./dates.ts.
//
// US federal holidays: 5 U.S.C. 6103(a). When a holiday falls on a Saturday
// the Friday before is the day off (5 U.S.C. 6103(b)); on a Sunday, the
// Monday after (Executive Order 11582 section 3(a)), as OPM applies them. Juneteenth since 2021. Inauguration Day
// (Washington DC area only) is not included.
//
// UK bank holidays: the Banking and Financial Dealings Act 1971 and the
// yearly royal proclamations. A holiday on a weekend moves to the next free
// weekday. One-off days (jubilees, coronation, state funeral) and moved days
// are listed in UK_SPECIAL from the proclamations; the rules plus that list
// match the official gov.uk feed (https://www.gov.uk/bank-holidays.json) for
// every year it covers (tested). Future one-off days are added when
// proclaimed.

export type HolidayRegion = "none" | "us" | "uk-ew" | "uk-sco" | "uk-ni";

export const HOLIDAY_REGIONS: { value: HolidayRegion; label: string }[] = [
  { value: "none", label: "Weekends only" },
  { value: "us", label: "US federal holidays" },
  { value: "uk-ew", label: "UK bank holidays: England and Wales" },
  { value: "uk-sco", label: "UK bank holidays: Scotland" },
  { value: "uk-ni", label: "UK bank holidays: Northern Ireland" },
];

export const HOLIDAY_SOURCES = {
  us: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/",
  uk: "https://www.gov.uk/bank-holidays",
};

export type Holiday = { date: Date; name: string };

const day = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const key = (d: Date) => d.toISOString().slice(0, 10);
const isWeekend = (d: Date) => d.getUTCDay() === 0 || d.getUTCDay() === 6;
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

/** The n-th given weekday (0 = Sunday) of a month; n = -1 for the last. */
function nthWeekday(y: number, m: number, weekday: number, n: number): Date {
  if (n > 0) {
    const first = day(y, m, 1);
    return addDays(first, ((weekday - first.getUTCDay() + 7) % 7) + (n - 1) * 7);
  }
  const last = day(y, m + 1, 0);
  return addDays(last, -((last.getUTCDay() - weekday + 7) % 7));
}

/** Western Easter Sunday (anonymous Gregorian algorithm). */
export function easterSunday(y: number): Date {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const dd = ((h + l - 7 * m + 114) % 31) + 1;
  return day(y, month, dd);
}

/** US rule: Saturday to the Friday before, Sunday to the Monday after. */
function usObserved(d: Date): Date {
  const w = d.getUTCDay();
  return w === 6 ? addDays(d, -1) : w === 0 ? addDays(d, 1) : d;
}

function usHolidays(y: number): Holiday[] {
  const out: Holiday[] = [];
  const fixed = (m: number, d: number, name: string) => out.push({ date: usObserved(day(y, m, d)), name });
  // New Year's Day on a Saturday is observed on Friday 31 December of the year before.
  const nextNewYear = usObserved(day(y + 1, 1, 1));
  fixed(1, 1, "New Year's Day");
  out.push({ date: nthWeekday(y, 1, 1, 3), name: "Birthday of Martin Luther King, Jr." });
  out.push({ date: nthWeekday(y, 2, 1, 3), name: "Washington's Birthday" });
  out.push({ date: nthWeekday(y, 5, 1, -1), name: "Memorial Day" });
  if (y >= 2021) fixed(6, 19, "Juneteenth National Independence Day");
  fixed(7, 4, "Independence Day");
  out.push({ date: nthWeekday(y, 9, 1, 1), name: "Labor Day" });
  out.push({ date: nthWeekday(y, 10, 1, 2), name: "Columbus Day" });
  fixed(11, 11, "Veterans Day");
  out.push({ date: nthWeekday(y, 11, 4, 4), name: "Thanksgiving Day" });
  fixed(12, 25, "Christmas Day");
  if (nextNewYear.getUTCFullYear() === y) out.push({ date: nextNewYear, name: "New Year's Day (observed)" });
  return out.filter((h) => h.date.getUTCFullYear() === y);
}

// One-off and moved UK bank holidays from royal proclamations.
// drop: the rule date that did not happen; add: the day off instead or as well.
type Special = { regions: HolidayRegion[]; add?: [string, string]; drop?: string };
const ALL_UK: HolidayRegion[] = ["uk-ew", "uk-sco", "uk-ni"];
const UK_SPECIAL: Special[] = [
  { regions: ALL_UK, drop: "1995-05-01", add: ["1995-05-08", "Early May bank holiday (VE Day)"] },
  { regions: ALL_UK, add: ["1999-12-31", "Millennium Celebrations"] },
  { regions: ALL_UK, drop: "2002-05-27", add: ["2002-06-04", "Spring bank holiday"] },
  { regions: ALL_UK, add: ["2002-06-03", "Golden Jubilee bank holiday"] },
  { regions: ALL_UK, add: ["2011-04-29", "Wedding of Prince William and Catherine Middleton"] },
  { regions: ALL_UK, drop: "2012-05-28", add: ["2012-06-04", "Spring bank holiday"] },
  { regions: ALL_UK, add: ["2012-06-05", "Queen's Diamond Jubilee"] },
  { regions: ALL_UK, drop: "2020-05-04", add: ["2020-05-08", "Early May bank holiday (VE day)"] },
  { regions: ALL_UK, drop: "2022-05-30", add: ["2022-06-02", "Spring bank holiday"] },
  { regions: ALL_UK, add: ["2022-06-03", "Platinum Jubilee bank holiday"] },
  { regions: ALL_UK, add: ["2022-09-19", "Bank Holiday for the State Funeral of Queen Elizabeth II"] },
  { regions: ALL_UK, add: ["2023-05-08", "Bank holiday for the coronation of King Charles III"] },
  { regions: ["uk-sco"], add: ["2026-06-15", "World Cup bank holiday"] },
];

function ukHolidays(y: number, region: HolidayRegion): Holiday[] {
  const out: Holiday[] = [];
  const taken = new Set<string>();
  // Fixed-date holidays move to the next weekday not already taken, in order
  // (Christmas on a Saturday: Christmas Monday 27, Boxing Day Tuesday 28).
  const fixed = (m: number, d: number, name: string) => {
    let date = day(y, m, d);
    let sub = false;
    while (isWeekend(date) || taken.has(key(date))) {
      date = addDays(date, 1);
      sub = true;
    }
    taken.add(key(date));
    out.push({ date, name: sub ? name + " (substitute day)" : name });
  };
  const rule = (date: Date, name: string) => {
    taken.add(key(date));
    out.push({ date, name });
  };
  const easter = easterSunday(y);

  // Rule-based days first, so a substitute day never lands on one of them.
  rule(addDays(easter, -2), "Good Friday");
  if (region !== "uk-sco") rule(addDays(easter, 1), "Easter Monday");
  rule(nthWeekday(y, 5, 1, 1), "Early May bank holiday");
  rule(nthWeekday(y, 5, 1, -1), "Spring bank holiday");
  rule(region === "uk-sco" ? nthWeekday(y, 8, 1, 1) : nthWeekday(y, 8, 1, -1), "Summer bank holiday");
  fixed(1, 1, "New Year's Day");
  if (region === "uk-sco") fixed(1, 2, "2nd January");
  if (region === "uk-ni") fixed(3, 17, "St Patrick's Day");
  if (region === "uk-ni") fixed(7, 12, "Battle of the Boyne (Orangemen's Day)");
  if (region === "uk-sco") fixed(11, 30, "St Andrew's Day");
  fixed(12, 25, "Christmas Day");
  fixed(12, 26, "Boxing Day");

  let list = out;
  for (const s of UK_SPECIAL) {
    if (!s.regions.includes(region)) continue;
    if (s.drop && +s.drop.slice(0, 4) === y) list = list.filter((h) => key(h.date) !== s.drop);
    if (s.add && +s.add[0].slice(0, 4) === y) {
      const [yy, mm, dd] = s.add[0].split("-").map(Number);
      list.push({ date: day(yy, mm, dd), name: s.add[1] });
    }
  }
  return list;
}

/**
 * First year each calendar's rules are complete (2026-12-11). Before it the
 * rules differ (US: Monday holidays from 1971, Veterans Day back on 11
 * November from 1978, Martin Luther King Jr. Day from 1986, 5 U.S.C. 6103
 * notes; UK: the special days list starts in 1995 and Scotland's St Andrew's
 * Day holiday dates from 2007), so earlier years skip weekends only.
 */
export const HOLIDAY_FIRST_YEAR: Record<Exclude<HolidayRegion, "none">, number> = { us: 1986, "uk-ew": 1995, "uk-ni": 1995, "uk-sco": 2007 };

/** First holiday year when a date before it is in use, else null. */
export function holidayCoverageStart(region: HolidayRegion, earliestYear: number): number | null {
  if (region === "none") return null;
  const first = HOLIDAY_FIRST_YEAR[region];
  return earliestYear < first ? first : null;
}

/** Public holidays of `region` in year `y`, sorted by date (none before HOLIDAY_FIRST_YEAR). */
export function holidaysInYear(region: HolidayRegion, y: number): Holiday[] {
  if (region === "none") return [];
  if (y < HOLIDAY_FIRST_YEAR[region]) return [];
  const list = region === "us" ? usHolidays(y) : ukHolidays(y, region);
  return list.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/**
 * Holidays and extra days off between two day Dates (inclusive, any order),
 * as a map from "YYYY-MM-DD" to a name. Weekend dates are included; the
 * counting code skips weekends first.
 */
export function holidayMap(region: HolidayRegion, from: Date, to: Date, extra: string[] = []): Map<string, string> {
  const a = Math.min(from.getUTCFullYear(), to.getUTCFullYear());
  const b = Math.max(from.getUTCFullYear(), to.getUTCFullYear());
  const map = new Map<string, string>();
  for (let y = a; y <= b; y++) for (const h of holidaysInYear(region, y)) map.set(key(h.date), h.name);
  for (const e of extra) if (!map.has(e)) map.set(e, "Your day off");
  return map;
}
