// Figures for src/content/time/time-duration-calculator.ts.
// Run: node tools/figures/time-duration-calculator.mts
// Uses the calculator's own functions and formats results the way it shows them.
import {
  dayOffsetLabel, decimalHours, durationBetween, formatDuration, formatTime12, formatTime24,
  parseTime, readDuration, shiftTime, sumDurations,
} from "../../src/formulas/duration.ts";

const t = (s: string) => parseTime(s)!;
const between = (a: string, b: string, next = false) => {
  const r = durationBetween(t(a), t(b), next);
  if (!r.ok) return `${a} -> ${b}${next ? " (next day)" : ""}: PROBLEM ${r.problem}`;
  return `${a} -> ${b}${next ? " (next day)" : ""}: ${formatDuration(r.minutes)} | ${decimalHours(r.minutes).toFixed(2)} h | ${r.minutes.toLocaleString("en-US")} min`;
};
const shift = (a: string, h: number, m: number, op: "add" | "subtract") => {
  const d = readDuration(String(h), String(m));
  if (!d.ok) return "bad";
  const r = shiftTime(t(a), d.minutes, op);
  return `${a} ${op} ${formatDuration(d.minutes)} -> ${formatTime24(r.time)} (${formatTime12(r.time)}) ${dayOffsetLabel(r.dayOffset) || "same day"}`;
};
const sum = (rows: [number, number][]) => {
  const mins = sumDurations(rows.map(([h, m]) => h * 60 + m));
  return `${rows.map(([h, m]) => `${h}:${String(m).padStart(2, "0")}`).join(" + ")} = ${formatDuration(mins)} | ${decimalHours(mins).toFixed(2)} h | ${mins.toLocaleString("en-US")} min`;
};

console.log("== Defaults");
console.log(between("09:00", "17:30"));
console.log(shift("22:15", 3, 50, "add"));
console.log(sum([[7, 45], [8, 30], [6, 50]]));

console.log("\n== Shift table");
for (const [a, b, n] of [["09:00", "17:00", false], ["08:30", "17:00", false], ["07:00", "15:30", false], ["08:45", "17:15", false], ["13:20", "21:05", false], ["22:00", "06:00", true], ["19:00", "07:00", true], ["23:30", "07:15", true], ["12:00", "12:00", true]] as const)
  console.log(between(a, b, n));

console.log("\n== Midnight / problem cases");
console.log(between("22:00", "06:00"));
console.log(between("12:00", "12:00"));
console.log(between("00:00", "23:59"));

console.log("\n== Minutes to decimal hours");
for (const m of [1, 5, 6, 10, 12, 15, 20, 25, 30, 40, 45, 50, 55]) console.log(`${m} min = ${decimalHours(m).toFixed(2)} h`);

console.log("\n== Add / subtract");
console.log(shift("14:40", 1, 35, "add"));
console.log(shift("07:30", 9, 0, "subtract"));
console.log(shift("18:00", 30, 0, "add"));
console.log(shift("06:00", 0, 90, "add"));
console.log(shift("09:15", 2, 45, "subtract"));
console.log(shift("23:00", 49, 0, "add"));

console.log("\n== Weekly timesheet");
console.log(sum([[8, 15], [7, 50], [8, 30], [8, 5], [7, 40]]));
for (const [a, b] of [["08:30", "17:15"], ["08:45", "17:05"], ["08:15", "17:15"], ["09:00", "17:35"], ["08:50", "17:00"]] as const) console.log(between(a, b));

console.log("\n== 7:30 vs 7.30 at $20/hour");
const dh = decimalHours(450);
console.log(`7 h 30 min = ${dh.toFixed(2)} h; pay ${(dh * 20).toFixed(2)} vs mistaken ${(7.3 * 20).toFixed(2)}; difference ${(dh * 20 - 7.3 * 20).toFixed(2)}`);
