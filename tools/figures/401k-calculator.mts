// Figures for src/content/financial/401k-calculator.ts.
// Run: node tools/figures/401k-calculator.mts
// Uses the calculator's own functions (src/formulas/retirement-401k.ts);
// money is rounded to whole dollars as the page shows it.
import {
  ANNUAL_ADDITIONS_LIMIT,
  CATCH_UP_50,
  CATCH_UP_60_63,
  DEFERRAL_LIMIT,
  LIMIT_YEAR,
  deferralLimit,
  project401k,
  yearContributions,
  type K401Input,
} from "../../src/formulas/retirement-401k.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(Math.round(x), 0);
const DEF: K401Input = {
  currentAge: 35,
  retireAge: 65,
  balance: 25000,
  salary: 75000,
  raisePct: 3,
  employeePct: 8,
  matchPct: 50,
  matchUpToPct: 6,
  returnPct: 7,
};
const show = (label: string, o: Partial<K401Input> = {}, table = false) => {
  const i = { ...DEF, ...o };
  const r = project401k(i);
  console.log(
    `-- ${label}: age ${i.currentAge}->${i.retireAge}, bal ${m(i.balance)}, salary ${m(i.salary)} +${i.raisePct}%, you ${i.employeePct}%, match ${i.matchPct}% up to ${i.matchUpToPct}%, return ${i.returnPct}%`,
  );
  console.log(
    `   final ${m(r.finalBalance)} | start ${m(r.startBalance)} | employee ${m(r.totalEmployee)} | employer ${m(r.totalEmployer)} | growth ${m(r.totalGrowth)} | years ${r.years}`,
  );
  if (table)
    for (const row of r.rows)
      console.log(
        `   yr ${row.year} age ${row.age} salary ${m(row.salary)} you ${m(row.employee)}${row.capped ? "*" : ""} employer ${m(row.employer)} growth ${m(row.growth)} end ${m(row.endBalance)}`,
      );
  return r;
};

console.log(`== ${LIMIT_YEAR} limits`);
console.log(`base ${m(DEFERRAL_LIMIT)}, 50+ ${m(CATCH_UP_50)} -> ${m(deferralLimit("50plus"))}, 60-63 ${m(CATCH_UP_60_63)} -> ${m(deferralLimit("60to63"))}, 415(c) ${m(ANNUAL_ADDITIONS_LIMIT)}`);

console.log("\n== Defaults (with table)");
show("default", {}, true);

console.log("\n== First-year contributions at the defaults");
const c1 = yearContributions(75000, 35, 8, 50, 6);
console.log(`you ${m(c1.employee)} employer ${m(c1.employer)}`);

console.log("\n== Worked example: 30 -> 67, $10,000, $60,000 +3%, 6%, 100% up to 4%, 7%");
const w = show("worked", { currentAge: 30, retireAge: 67, balance: 10000, salary: 60000, employeePct: 6, matchPct: 100, matchUpToPct: 4 }, true);
const wc = yearContributions(60000, 30, 6, 100, 4);
console.log(`year 1: you ${m(wc.employee)} employer ${m(wc.employer)}`);

console.log("\n== Contribution rate table at defaults");
for (const p of [3, 4, 6, 8, 10, 15]) show(`${p}%`, { employeePct: p });

console.log("\n== Return table at defaults");
for (const r of [4, 5, 6, 7, 8]) show(`${r}% return`, { returnPct: r });

console.log("\n== Starting age (no balance), defaults otherwise");
for (const a of [25, 30, 35, 40, 45, 50]) show(`start ${a}`, { currentAge: a, balance: 0 });

console.log("\n== Missing the match: 3% vs 6% at defaults");
const r3 = show("3%", { employeePct: 3 });
const r6 = show("6%", { employeePct: 6 });
console.log(`difference ${m(r6.finalBalance - r3.finalBalance)}; employer diff ${m(r6.totalEmployer - r3.totalEmployer)}`);

console.log("\n== Catch-up: age 55 -> 67, $400,000, $180,000 +0%, 25%, 50% up to 6%, 6%");
show("catch-up", { currentAge: 55, retireAge: 67, balance: 400000, salary: 180000, raisePct: 0, employeePct: 25, matchPct: 50, matchUpToPct: 6, returnPct: 6 }, true);

console.log("\n== Max out: deferral at the limit from 50 vs 60");
for (const age of [45, 50, 60, 64]) {
  const c = yearContributions(200000, age, 30, 50, 6);
  console.log(`age ${age}: you ${m(c.employee)}${c.capped ? " (capped)" : ""} employer ${m(c.employer)}`);
}

console.log("\n== Zero return check");
show("0% return", { returnPct: 0, raisePct: 0 });

console.log("\n== Figures quoted in prose");
for (const a of [25, 30, 35, 40, 45, 50]) {
  const r = project401k({ ...DEF, currentAge: a, balance: 0 });
  console.log(`start ${a}: you+employer ${m(r.totalEmployee + r.totalEmployer)}`);
}
const s25 = project401k({ ...DEF, currentAge: 25, balance: 0 }), s35 = project401k({ ...DEF, currentAge: 35, balance: 0 });
console.log(`25 vs 35 ratio ${(s25.finalBalance / s35.finalBalance).toFixed(3)}`);
console.log(`worked growth share ${((w.totalGrowth / w.finalBalance) * 100).toFixed(1)}%`);
console.log(`$25,000 for a year at 7%, no contributions: ${m(project401k({ ...DEF, currentAge: 35, retireAge: 36, salary: 0 }).finalBalance)}`);
const c6 = yearContributions(75000, 35, 6, 50, 6), c8 = yearContributions(75000, 35, 8, 50, 6);
console.log(`$75,000 at 6%: you ${m(c6.employee)} employer ${m(c6.employer)}; at 8%: employer ${m(c8.employer)}`);
console.log(`55yo 25% of $180,000 asks ${m(0.25 * 180000)}`);
