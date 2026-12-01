// Figures for src/content/math/age-calculator.ts.
// Run: node tools/figures/age-calculator.mts
import { ageBetween, dayValue } from "../../src/formulas/dates.ts";

const show = (dob: string, ref: string) => {
  const a = ageBetween(dob, ref)!;
  console.log(`${dob} -> ${ref}: ${a.years} y ${a.months} m ${a.days} d | ${a.totalMonths} months | ${a.totalWeeks} weeks | ${a.totalDays} days | next ${dayValue(a.nextBirthday)} (${a.daysToNext}d)`);
};
console.log("== Worked example");
show("1990-06-15", "2026-09-14");
console.log("== Aged exactly 36 (days x 24, x 1440)");
const e = ageBetween("1990-06-15", "2026-06-15")!;
console.log(`${e.totalDays} days, ${e.totalWeeks} weeks, ${e.totalDays * 24} hours, ${e.totalDays * 1440} minutes; leap days ${e.totalDays - 36 * 365}`);
console.log("== Month-end birth days (clamped anniversaries)");
show("2023-01-31", "2023-02-28");
show("2023-01-31", "2023-03-01");
show("2024-01-31", "2024-02-29");
show("2026-03-31", "2026-04-30");
console.log("== 29 February birthday");
show("2000-02-29", "2026-02-27");
show("2000-02-29", "2026-02-28");
show("2000-02-29", "2026-12-01");
show("2000-02-29", "2027-12-01");
console.log("== Rough day counts");
console.log(`30 years ~ ${30 * 365.25}, 50 years ~ ${50 * 365.25}`);
