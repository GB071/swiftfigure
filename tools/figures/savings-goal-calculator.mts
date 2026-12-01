// Figures for src/content/financial/savings-goal-calculator.ts.
// Run: node tools/figures/savings-goal-calculator.mts
// Uses the calculator's own functions; money to 2 decimals as on the page.
import { savingsGoal, savingsGoalSchedule } from "../../src/formulas/savings-goal.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const show = (label: string, target: number, current: number, rate: number, months: number, s = "$") => {
  const r = savingsGoal({ target, current, annualRatePct: rate, months });
  console.log(
    `${label}: target ${m(target, s)} current ${m(current, s)} ${rate}% ${months}mo -> monthly ${m(r.monthly, s)} | deposited ${m(r.deposited, s)} | interest ${m(r.interest, s)} | current grows to ${m(r.currentGrown, s)} | final ${m(r.finalBalance, s)}${r.onTrack ? " | ON TRACK" : ""}`,
  );
  return r;
};

console.log("== Defaults");
const d = show("default", 20000, 2000, 4, 36);
for (const row of savingsGoalSchedule(2000, d.monthly, 4, 36))
  console.log(`  after ${row.month}mo: deposited ${m(row.deposited)} | interest ${m(row.interest)} | balance ${m(row.balance)} | ${fmtNum((row.balance / 20000) * 100, 1)}%`);

console.log("\n== Same goal, 0% vs 4% (interest effect)");
show("0%", 20000, 2000, 0, 36);

console.log("\n== $10,000 from zero at 4% over different periods");
for (const mo of [12, 24, 36, 60, 120]) show(`${mo}mo`, 10000, 0, 4, mo);

console.log("\n== $10,000 from zero over 5 years at different rates");
for (const r of [0, 2, 4, 5, 7]) show(`${r}%`, 10000, 0, r, 60);

console.log("\n== Worked: house deposit GBP 30,000, GBP 5,000 saved, 4.5%, 4 years 6 months");
const w = show("deposit", 30000, 5000, 4.5, 54, "GBP ");
for (const row of savingsGoalSchedule(5000, w.monthly, 4.5, 54))
  console.log(`  after ${row.month}mo: deposited ${m(row.deposited, "GBP ")} | interest ${m(row.interest, "GBP ")} | balance ${m(row.balance, "GBP ")}`);

console.log("\n== Emergency fund and holiday");
show("emergency", 15000, 0, 4, 24);
show("holiday EUR", 3000, 500, 3, 10, "EUR ");

console.log("\n== Already on track");
show("on track", 5000, 4500, 5, 36);

console.log("\n== Start-of-month vs end-of-month: end-of-month annuity factor check");
import { regularSavings } from "../../src/formulas/savings.ts";
console.log(`FV of $1/month end, 36mo 4%: ${fmtNum(savingsGoalSchedule(0, 1, 4, 36)[2].balance, 4)}; start (savings calculator): ${fmtNum(regularSavings(1, 4, 3).maturity, 4)}`);

console.log("\n== Figures quoted in prose");
console.log(`interest does ${m(500 - d.monthly)} a month of the work (default vs 0%)`);
const ws = savingsGoalSchedule(5000, w.monthly, 4.5, 54);
console.log(`house deposit interest in the last 6 months: ${m(ws[4].interest - ws[3].interest, "GBP ")}`);
const r2 = savingsGoal({ target: 10000, current: 0, annualRatePct: 2, months: 60 }).monthly;
const r4 = savingsGoal({ target: 10000, current: 0, annualRatePct: 4, months: 60 }).monthly;
const r4y3 = savingsGoal({ target: 10000, current: 0, annualRatePct: 4, months: 36 }).monthly;
console.log(`2% -> 4% saves ${m(r2 - r4)} a month; 3y -> 5y at 4% saves ${m(r4y3 - r4)} a month`);
