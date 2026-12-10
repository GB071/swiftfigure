// Figures for src/content/time/business-days.ts: business days in 2026 and
// 2027 for each holiday setting, from the same functions the page uses.
// Run: node tools/figures/business-days.mts
import { HOLIDAY_REGIONS, holidayMap, holidaysInYear } from "../../src/formulas/holidays.ts";
import { bizAdd, bizCount } from "../../src/formulas/time.ts";

const day = (s: string) => new Date(s + "T00:00:00Z");
for (const y of [2026, 2027]) {
  for (const r of HOLIDAY_REGIONS) {
    const a = day(`${y}-01-01`), b = day(`${y}-12-31`);
    const c = bizCount(a, b, holidayMap(r.value, a, b));
    console.log(`${y} ${r.label}: ${c.bd} business days (${c.weekend} weekend days, ${c.holidays} weekday holidays, ${holidaysInYear(r.value, y).length} holidays listed)`);
  }
}
const s = day("2026-12-18");
for (const r of ["none", "us", "uk-ew"] as const) {
  const off = holidayMap(r, s, day("2027-02-01"));
  console.log(`10 business days after Fri 18 Dec 2026 (${r}):`, bizAdd(s, 10, off).toISOString().slice(0, 10));
}
