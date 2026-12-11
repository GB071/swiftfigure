// Figures for src/content/financial/overtime-calculator.ts.
// Run: node tools/figures/overtime-calculator.mts
// Uses the calculator's own functions. Pay rates are EXAMPLES.
import { overtimePay, type OvertimeInput } from "../../src/formulas/overtime.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const base: OvertimeInput = { rate: 20, regularHours: 40, overtimeHours: 5, multiplier: 1.5, doubleHours: 0 };
const show = (label: string, i: OvertimeInput, s = "$") => {
  const r = overtimePay(i);
  console.log(
    `${label}: ${m(i.rate, s)}/h, ${i.regularHours} reg + ${i.overtimeHours} OT at ${i.multiplier}x + ${i.doubleHours} DT -> OT rate ${m(r.overtimeRate, s)} | regular ${m(r.regularPay, s)} | OT ${m(r.overtimePay, s)} | DT rate ${m(r.doubleRate, s)} DT ${m(r.doublePay, s)} | TOTAL ${m(r.total, s)} | hours ${r.totalHours} | avg ${m(r.averageRate!, s)}/h | extra over straight time ${m(r.extraPay, s)}`,
  );
  return r;
};

console.log("== Default");
show("default", base);

console.log("\n== Worked examples");
show("US 1.5x $20 40+5", base);
show("US 2x $20 40+5", { ...base, multiplier: 2 });
show("US $18.50 40+8 at 1.5x + 4 DT", { rate: 18.5, regularHours: 40, overtimeHours: 8, multiplier: 1.5, doubleHours: 4 });
show("UK GBP 14 37.5 + 6 at 1.5x", { rate: 14, regularHours: 37.5, overtimeHours: 6, multiplier: 1.5, doubleHours: 0 }, "GBP ");
show("UK GBP 14 37.5 + 6 at 1x (straight)", { rate: 14, regularHours: 37.5, overtimeHours: 6, multiplier: 1, doubleHours: 0 }, "GBP ");
show("EU EUR 22 38 + 4 at 1.25x", { rate: 22, regularHours: 38, overtimeHours: 4, multiplier: 1.25, doubleHours: 0 }, "EUR ");

console.log("\n== Overtime pay only, by hours and hourly rate, at 1.5x");
for (const h of [1, 5, 10, 15, 20]) {
  const row = [15, 20, 25, 30].map((rate) => m(overtimePay({ ...base, rate, overtimeHours: h }).overtimePay));
  console.log(`${h} h: ${row.join(" | ")}`);
}
console.log("overtime hourly rate at 1.5x:", [15, 20, 25, 30].map((rate) => m(overtimePay({ ...base, rate }).overtimeRate)).join(" | "));
console.log("overtime hourly rate at 2x:", [15, 20, 25, 30].map((rate) => m(overtimePay({ ...base, rate, multiplier: 2 }).overtimeRate)).join(" | "));

console.log("\n== Time and a half vs double time, $20/h, 40 regular");
for (const h of [5, 10, 20]) {
  const a = overtimePay({ ...base, overtimeHours: h });
  const b = overtimePay({ ...base, overtimeHours: h, multiplier: 2 });
  console.log(`${h} OT h: 1.5x OT ${m(a.overtimePay)} total ${m(a.total)} | 2x OT ${m(b.overtimePay)} total ${m(b.total)} | difference ${m(b.total - a.total)}`);
}
