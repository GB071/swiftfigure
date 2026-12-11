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

// ------------------------------------------------------------ Drawdown
import { retirementDrawdown, type DrawdownInput } from "../../src/formulas/savings.ts";
const dd = (x: Partial<DrawdownInput>) => {
  const d = retirementDrawdown({ ...base, monthlySaving: null, yearlyWithdrawal: null, ...x });
  return { monthly: f(d.monthly), pot: f(d.pot), lastsTo: d.lastsToAge ?? "past 100", sustainable: f(d.sustainable), withdrawalToday: f(d.withdrawalToday) };
};
console.log("\nDrawdown at defaults (blank saving and withdrawal)", dd({}));
const d0 = retirementDrawdown({ ...base, monthlySaving: null, yearlyWithdrawal: null });
const r65 = d0.rows.filter((r) => r.phase === "drawing");
console.log("First retirement year (age 66) withdrawal:", f(r65[0].withdrawal), "growth:", f(r65[0].growth), "end:", f(r65[0].end));
console.log("Last retirement year (age 85) withdrawal:", f(r65.at(-1)!.withdrawal));
console.log("\nMonthly saving instead of the required amount");
for (const monthlySaving of [500, 750, 1000, 1250, 1500]) console.log(monthlySaving, dd({ monthlySaving }));
console.log("\nYearly withdrawal (today's money) with the required saving");
for (const yearlyWithdrawal of [30000, 33000, 36000, 40000, 45000]) console.log(yearlyWithdrawal, dd({ yearlyWithdrawal }));
const required = retirementPlan(base).monthly;
console.log(`\nReturn during retirement, fixed at the required saving for 5% (${f(required)}/month)`);
for (const postReturnPct of [3, 4, 5, 6]) console.log(postReturnPct, dd({ postReturnPct, monthlySaving: required }));
