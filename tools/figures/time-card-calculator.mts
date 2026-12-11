// Figures for src/content/time/time-card-calculator.ts.
// Run: node tools/figures/time-card-calculator.mts
// Uses the calculator's own functions. Hourly rates are EXAMPLES:
// $20, GBP 12.50 and EUR 15 an hour.
import { formatDuration } from "../../src/formulas/duration.ts";
import { DAYS, dayHours, hoursMinutes, timeCard, weeklyPay, type DayEntry, type PayInput } from "../../src/formulas/time-card.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const OFF: DayEntry = { start: "", end: "", breakMin: 0 };
const noPay: PayInput = { rate: 0, overtime: true, afterHours: 40, multiplier: 1.5 };

const show = (label: string, days: DayEntry[], pay: PayInput, s = "$") => {
  const r = timeCard(days, pay);
  console.log(`-- ${label}`);
  r.perDay.forEach((d, i) => {
    if (d.off) return;
    console.log(`  ${DAYS[i]} ${days[i].start}-${days[i].end} break ${days[i].breakMin}: ${hoursMinutes(d.minutes)} = ${fmtNum(d.minutes / 60, 2)} h${d.overnight ? " (overnight)" : ""}${d.problem ? " PROBLEM " + d.problem : ""}`);
  });
  console.log(`  TOTAL ${formatDuration(r.totalMinutes)} = ${fmtNum(r.totalMinutes / 60, 2)} hours, ${r.daysWorked} days`);
  if (pay.rate > 0) {
    const p = r.pay;
    console.log(`  rate ${m(pay.rate, s)} ot=${pay.overtime} after ${pay.afterHours} x${pay.multiplier}: regular ${fmtNum(p.regularHours, 2)} h ${m(p.regularPay, s)} | overtime ${fmtNum(p.overtimeHours, 2)} h ${m(p.overtimePay, s)} | TOTAL ${m(p.total, s)}`);
  }
  return r;
};

console.log("== Minutes to decimal hours");
for (const min of [0, 1, 3, 5, 6, 10, 12, 15, 18, 20, 24, 25, 30, 35, 36, 40, 42, 45, 48, 50, 54, 55, 59]) {
  console.log(`${min} min = ${(min / 60).toFixed(4)} -> ${fmtNum(min / 60, 2)}`);
}

console.log("\n== Decimal to hours and minutes");
for (const dec of [7.15, 7.2, 7.25, 7.4, 7.5, 7.75, 8.1, 37.5, 38.75]) {
  console.log(`${dec} h = ${formatDuration(Math.round(dec * 60))}`);
}

const W = (start: string, end: string, breakMin: number): DayEntry => ({ start, end, breakMin });

console.log("\n== Default week");
const std = W("09:00", "17:00", 30);
show("default", [std, std, std, std, std, OFF, OFF], noPay);

console.log("\n== Single days");
for (const [s, e, b] of [
  ["09:00", "17:00", 30],
  ["09:00", "17:00", 0],
  ["08:30", "17:15", 0],
  ["08:30", "17:15", 45],
  ["07:00", "15:30", 30],
  ["22:00", "06:00", 30],
  ["18:00", "02:30", 0],
  ["23:00", "07:00", 60],
] as const) {
  const d = dayHours(W(s, e, b));
  console.log(`${s}-${e} break ${b}: ${hoursMinutes(d.minutes)} = ${fmtNum(d.minutes / 60, 2)} h overnight=${d.overnight}`);
}

console.log("\n== Unpaid break effect over a 5-day week, 08:00-17:00");
for (const b of [0, 30, 60]) {
  const day = W("08:00", "17:00", b);
  show(`break ${b}`, [day, day, day, day, day, OFF, OFF], noPay);
}

console.log("\n== Worked weekly example (mixed week)");
const mixed = [W("08:45", "17:15", 30), W("09:00", "17:30", 45), W("08:30", "16:50", 30), W("09:10", "18:05", 60), W("08:00", "14:30", 30), OFF, OFF];
show("mixed, no pay", mixed, noPay);
show("mixed at $20", mixed, { ...noPay, rate: 20 });

console.log("\n== US overtime example: Mon-Fri 08:00-17:30 break 30 + Sat 08:00-12:00");
const long = W("08:00", "17:30", 30);
show("US $20/h, OT after 40 at 1.5", [long, long, long, long, long, W("08:00", "12:00", 0), OFF], { rate: 20, overtime: true, afterHours: 40, multiplier: 1.5 });
show("same, overtime off", [long, long, long, long, long, W("08:00", "12:00", 0), OFF], { rate: 20, overtime: false, afterHours: 40, multiplier: 1.5 });

console.log("\n== UK example: default week at GBP 12.50");
show("UK GBP 12.50, OT after 40", [std, std, std, std, std, OFF, OFF], { rate: 12.5, overtime: true, afterHours: 40, multiplier: 1.5 }, "GBP ");

console.log("\n== EU night shifts: Mon-Thu 22:00-06:00 break 30 at EUR 15");
const night = W("22:00", "06:00", 30);
show("EU EUR 15", [night, night, night, night, OFF, OFF, OFF], { rate: 15, overtime: true, afterHours: 40, multiplier: 1.5 }, "EUR ");

console.log("\n== Rounding: decimal pay vs exact minutes, 7 h 50 min at $20");
console.log(`exact ${m(weeklyPay(470, { ...noPay, rate: 20 }).total)} | rounded to 7.83 h ${m(7.83 * 20)}`);
console.log(`overtime hourly rate at $20 x 1.5 = ${m(20 * 1.5)}`);
