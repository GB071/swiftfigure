// Figures for src/content/financial/investment-calculator.ts.
// Uses the page's own formulas; rounding matches the calculator display
// (Math.round on future value, contributed and growth separately).
import { lumpSumFV, monthlyContributionFV, totalContributed } from "../../src/formulas/investment.ts";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const monthly = (amt: number, rate: number, years: number, step = 0) => {
  const fv = monthlyContributionFV(amt, rate, years, step);
  const inv = totalContributed(amt, years, step);
  return { fv: f(fv), inv: f(inv), growth: f(fv - inv), share: ((fv - inv) / fv * 100).toFixed(1) + "%" };
};
const lump = (amt: number, rate: number, years: number) => {
  const fv = lumpSumFV(amt, rate, years);
  return { fv: f(fv), inv: f(amt), growth: f(fv - amt) };
};

console.log("Default: $500/mo, 7%, 10y, 0% step-up", monthly(500, 7, 10));
console.log("Default lump: $10,000, 7%, 10y", lump(10000, 7, 10));
console.log("\nGrowth table $500/mo at 7%");
for (const y of [5, 10, 15, 20, 25, 30]) console.log(y, monthly(500, 7, y));
console.log("\nRate table $500/mo 20y");
for (const r of [0, 3, 5, 7, 9]) console.log(r, monthly(500, r, 20));
console.log("\nLump $10,000 at 7%");
for (const y of [5, 10, 20, 30]) console.log(y, lump(10000, 7, y));
console.log("\nCompare $60,000 over 10y at 7%: monthly", monthly(500, 7, 10), "lump", lump(60000, 7, 10));
console.log("\nStep-up $500/mo 7% 20y");
for (const s of [0, 3, 5, 10]) console.log(s, monthly(500, 7, 20, s));
console.log("\nCost of delay $500/mo 7%: 30y", monthly(500, 7, 30), "20y", monthly(500, 7, 20));
console.log("\nEffective annual rate of 7% compounded monthly:", ((Math.pow(1 + 0.07 / 12, 12) - 1) * 100).toFixed(2) + "%");
console.log("One year $1,000 lump at 7%:", lump(1000, 7, 1));
console.log("Delay difference (30y minus 20y):", f(monthlyContributionFV(500, 7, 30) - monthlyContributionFV(500, 7, 20)));
console.log("Lump minus monthly on $60,000 over 10y:", f(lumpSumFV(60000, 7, 10) - monthlyContributionFV(500, 7, 10)));
console.log("3% step-up gain over flat (20y):", f(monthlyContributionFV(500, 7, 20, 3) - monthlyContributionFV(500, 7, 20)));
const g = (r: number) => monthlyContributionFV(500, r, 20) - totalContributed(500, 20);
console.log("Growth ratio 9% vs 5% (20y):", (g(9) / g(5)).toFixed(2));
console.log("Growth / contributions at 30y:", (g30() ).toFixed(2));
function g30() { return (monthlyContributionFV(500, 7, 30) - 180000) / 180000; }
console.log("Second-year contribution at 3% / 5% step-up:", 500 * 1.03, 500 * 1.05);
