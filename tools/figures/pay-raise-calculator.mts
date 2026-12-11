// Figures for src/content/financial/pay-raise-calculator.ts.
// Run: node tools/figures/pay-raise-calculator.mts
// Uses the calculator's own functions. All pay figures are examples.
import {
  applyRaise,
  COMPARE_PERCENTS,
  payRaise,
  raisePercent,
  type RaiseInput,
} from "../../src/formulas/pay-raise.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const show = (label: string, i: RaiseInput, s = "$") => {
  const r = payRaise(i);
  console.log(
    `${label}: ${m(i.pay, s)}/${i.period} ${i.mode === "percent" ? i.raise + "%" : "+" + m(i.raise, s)} (${i.hoursPerWeek} h/wk) -> NEW ${m(r.newPay, s)}/${i.period} | new yearly ${m(r.newYearly, s)} | new hourly ${m(r.newHourly, s)} | raise yr ${m(r.perYear, s)} mo ${m(r.perMonth, s)} wk ${m(r.perWeek, s)} hr ${m(r.perHour, s)} | ${fmtNum(r.percent, 2)}%`,
  );
  return r;
};
const base: RaiseInput = { pay: 60000, period: "year", mode: "percent", raise: 4, hoursPerWeek: 40 };

console.log("== Default");
show("default", base);

console.log("\n== Table: $60,000 at other percentages");
for (const p of COMPARE_PERCENTS) {
  const r = payRaise({ ...base, raise: p });
  console.log(`${p}%: new ${m(applyRaise(60000, p))} | per month +${m(r.perMonth)} | per year +${m(r.perYear)}`);
}

console.log("\n== Worked examples");
show("US salary 60k 4%", base);
show("UK salary 35k + GBP 1,500", { pay: 35000, period: "year", mode: "amount", raise: 1500, hoursPerWeek: 37.5 }, "GBP ");
show("UK salary 35k + GBP 1,500 (40h)", { pay: 35000, period: "year", mode: "amount", raise: 1500, hoursPerWeek: 40 }, "GBP ");
show("EU salary 45k 3%", { pay: 45000, period: "year", mode: "percent", raise: 3, hoursPerWeek: 40 }, "EUR ");
show("US hourly 20 to 21.50", { pay: 20, period: "hour", mode: "amount", raise: 1.5, hoursPerWeek: 40 });
show("US hourly 20 5%", { pay: 20, period: "hour", mode: "percent", raise: 5, hoursPerWeek: 40 });

console.log("\n== Percent from old and new pay");
for (const [o, n, s] of [
  [52000, 55000, "$"],
  [20, 21.5, "$"],
  [35000, 36500, "GBP "],
  [45000, 46350, "EUR "],
] as const) {
  console.log(`${m(o, s)} -> ${m(n, s)}: +${m(n - o, s)} = ${fmtNum(raisePercent(o, n)!, 2)}% (${fmtNum(raisePercent(o, n)!, 4)})`);
}

console.log("\n== Two raises in a row: 5% then 5% on $60,000");
const once = applyRaise(60000, 5);
const twice = applyRaise(once, 5);
console.log(`after first ${m(once)} | after second ${m(twice)} | total ${fmtNum(raisePercent(60000, twice)!, 2)}%`);

console.log("\n== Monthly raise for $1 per hour at 40 h");
show("+$1/h", { pay: 20, period: "hour", mode: "amount", raise: 1, hoursPerWeek: 40 });

console.log("\n== Old hourly equivalents at 40 h");
for (const [y, s] of [[60000, "$"], [35000, "GBP "], [45000, "EUR "]] as const) {
  console.log(`${m(y, s)}/year = ${m(payRaise({ ...base, pay: y, raise: 0 }).newHourly, s)}/hour`);
}
