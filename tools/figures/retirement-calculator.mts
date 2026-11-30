// Figures for src/content/financial/retirement-calculator.ts.
// Uses the page's own formula; rounding matches the calculator display.
import { retirementPlan, type RetirementInput } from "../../src/formulas/savings.ts";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
// The calculator's defaults (src/calculators/financial/retirement-calculator.tsx).
const base: RetirementInput = {
  age: 30, retireAge: 65, lifeExpectancy: 85, monthlyExpense: 3000, saved: 0,
  inflationPct: 3, preReturnPct: 7, postReturnPct: 5,
};
const show = (x: Partial<RetirementInput>) => {
  const p = retirementPlan({ ...base, ...x });
  return {
    needed: f(p.needed), futureExpense: f(p.futureExpense), yearsIn: p.yearsInRetirement,
    yearsTo: p.yearsToRetire, monthly: f(p.monthly),
    paidIn: f(p.monthly * p.yearsToRetire * 12),
  };
};

console.log("Defaults", show({}));
const realRate = (1.05 / 1.03 - 1) * 100;
console.log("Real post-retirement rate at 5% / 3%:", realRate.toFixed(2) + "%");
console.log("First-year spending at retirement (futureExpense*12):", f(retirementPlan(base).futureExpense * 12));
console.log("\nWith $50,000 saved", show({ saved: 50000 }));
console.log("With $100,000 saved", show({ saved: 100000 }));
console.log("\nStart age (retire 65)");
for (const age of [25, 30, 35, 40, 45, 50]) console.log(age, show({ age }));
console.log("\nInflation");
for (const inflationPct of [2, 3, 4]) console.log(inflationPct, show({ inflationPct }));
console.log("\nRetirement age");
for (const retireAge of [60, 65, 67, 70]) console.log(retireAge, show({ retireAge }));
console.log("\nLife expectancy");
for (const lifeExpectancy of [85, 90, 95]) console.log(lifeExpectancy, show({ lifeExpectancy }));
console.log("\nPre-retirement return");
for (const preReturnPct of [5, 6, 7, 8]) console.log(preReturnPct, show({ preReturnPct }));
console.log("\nPost-retirement return");
for (const postReturnPct of [3, 4, 5, 6]) console.log(postReturnPct, show({ postReturnPct }));
console.log("\nExpenses $2,000 after pension income vs $3,000", show({ monthlyExpense: 2000 }));
console.log("\nMonthly at start 50 / start 25:", (retirementPlan({ ...base, age: 50 }).monthly / retirementPlan({ ...base, age: 25 }).monthly).toFixed(2));
