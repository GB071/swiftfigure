// Figures for src/content/health/pregnancy-due-date-calculator.ts.
// Run: node tools/figures/pregnancy-due-date-calculator.mts
import { pregnancy } from "../../src/formulas/health.ts";

const DAY = 86_400_000;
const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const lmp = "2027-01-01"; // a non-leap year, as the article's example
const now = Date.UTC(2027, 2, 1, 12);

const r = pregnancy("lmp", lmp, 28, now)!;
const start = r.due.getTime() - 280 * DAY;
console.log("== Worked example: LMP 1 January, 28-day cycle");
console.log(`due date ${fmt(r.due)} | conception ${fmt(r.conc)}`);
// NHS: second trimester from 13 weeks 0 days, third from 28 weeks 0 days.
console.log(`second trimester starts ${fmt(new Date(start + 13 * 7 * DAY))} (13 weeks) | third starts ${fmt(new Date(start + 28 * 7 * DAY))} (28 weeks)`);
const c35 = pregnancy("lmp", lmp, 35, now)!;
console.log(`35-day cycle: due ${fmt(c35.due)}`);

// Check the trimester labels the calculator gives at the boundaries.
for (const [w, d] of [[12, 6], [13, 0], [27, 6], [28, 0]]) {
  const at = start + (w * 7 + d) * DAY;
  console.log(`${w} wk ${d} d -> ${pregnancy("lmp", lmp, 28, at)!.trimester}`);
}

// Naegele's month rule (+1 year -3 months +7 days) against exactly 280 days.
console.log("== Naegele month rule: days from LMP, by month of LMP (2025 and 2027)");
const spans = new Set<number>();
for (const y of [2025, 2027, 2028]) {
  for (let m = 0; m < 12; m++) {
    const l = Date.UTC(y, m, 1);
    const e = Date.UTC(y + 1, m - 3, 1 + 7);
    spans.add(Math.round((e - l) / DAY));
  }
}
console.log(`month rule gives ${Math.min(...spans)} to ${Math.max(...spans)} days (the calculator adds exactly 280)`);
