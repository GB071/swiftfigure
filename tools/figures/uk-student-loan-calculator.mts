// Figures for src/content/financial/uk-student-loan-calculator.ts.
// Run: node tools/figures/uk-student-loan-calculator.mts
// Uses the calculator's own functions. Balances, salaries and salary rises
// are EXAMPLES; rates and thresholds are the official 2026/27 figures held in
// src/formulas/uk-student-loan.ts.
import {
  PLAN_ORDER,
  PLANS,
  plan2Interest,
  studentLoanProjection,
  yearlyRepayment,
  type StudentLoanInput,
} from "../../src/formulas/uk-student-loan.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 2) => "GBP " + fmtNum(x, d);
const base: StudentLoanInput = { plan: "plan2", balance: 45000, salary: 35000, salaryGrowth: 3, thresholdGrowth: 0, yearsSince: 0, customRate: null };

const show = (label: string, i: StudentLoanInput, rows = false) => {
  const r = studentLoanProjection(i);
  const clear = r.monthsToClear === null ? `written off after ${r.yearsLeft} years` : `cleared in ${Math.floor(r.monthsToClear / 12)} y ${r.monthsToClear % 12} m (${r.monthsToClear} months)`;
  console.log(
    `${label}: ${i.plan} bal ${m(i.balance, 0)} salary ${m(i.salary, 0)} growth ${i.salaryGrowth}% thr+${i.thresholdGrowth}% since ${i.yearsSince} rate ${i.customRate ?? "official"} -> monthly now ${m(r.monthlyNow)} | rate now ${fmtNum(r.rateNow, 2)}% | ${clear} | repaid ${m(r.totalRepaid)} | interest ${m(r.totalInterest)} | written off ${m(r.writtenOff)}`,
  );
  if (rows) for (const y of r.rows) console.log(`  y${y.year} salary ${m(y.salary)} rate ${fmtNum(y.rate, 2)}% repaid ${m(y.repaid)} interest ${m(y.interest)} balance ${m(y.balance)}`);
  return r;
};

console.log("== Plan rules");
for (const p of PLAN_ORDER) {
  const r = PLANS[p];
  console.log(`${r.label}: threshold ${m(r.threshold, 0)} (${m(r.threshold / 12)} a month) | ${r.repayRate}% | interest ${r.interest ?? "income-based"} | write-off ${r.writeOffYears} years`);
}

console.log("\n== Plan 2 interest by income (gov.uk examples 4.82 / 5.46 / 6.09 capped)");
for (const inc of [25000, 29385, 35000, 40000, 45000, 52885, 60000]) console.log(`${m(inc, 0)}: ${fmtNum(plan2Interest(inc), 4)}%`);

console.log("\n== Monthly repayment by salary and plan");
for (const s of [25000, 30000, 35000, 40000, 50000, 60000]) {
  console.log(`${m(s, 0)}: ` + PLAN_ORDER.map((p) => `${PLANS[p].label} ${m(yearlyRepayment(p, s) / 12)}`).join(" | "));
}

console.log("\n== Default");
show("default", base, true);

console.log("\n== Default at other salaries (Plan 2, 45,000, 3% rise)");
for (const s of [25000, 30000, 35000, 40000, 50000, 60000, 80000]) show(`salary ${s}`, { ...base, salary: s });

console.log("\n== Worked examples");
show("Plan 5 new grad", { ...base, plan: "plan5", balance: 50000, salary: 28000 });
show("Plan 1 older", { ...base, plan: "plan1", balance: 12000, salary: 38000, yearsSince: 10 });
show("Plan 4 Scotland", { ...base, plan: "plan4", balance: 20000, salary: 35000 });
show("PGL", { ...base, plan: "pgl", balance: 13000, salary: 35000 });
show("Plan 2 high earner", { ...base, salary: 60000 });
show("Plan 2 no salary growth", { ...base, salaryGrowth: 0 });
show("Plan 2 thresholds +3%", { ...base, thresholdGrowth: 3 });
show("Plan 2 own rate 4%", { ...base, customRate: 4 });
