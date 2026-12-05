// Figures for src/content/financial/mutual-fund-calculator.ts.
// Uses the page's own formulas; rounding matches the calculator display.
import { mutualFundLumpSum, mutualFundMonthly } from "../../src/formulas/savings.ts";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const m = (amt: number, rate: number, years: number) => {
  const { fv, invested } = mutualFundMonthly(amt, rate, years);
  return { fv: f(fv), inv: f(invested), ret: f(fv - invested) };
};
const l = (amt: number, rate: number, years: number) => {
  const { fv, invested } = mutualFundLumpSum(amt, rate, years);
  return { fv: f(fv), inv: f(invested), ret: f(fv - invested), multiple: (fv / amt).toFixed(2) };
};

console.log("Calculator default: $500/mo, 7%, 10y", m(500, 7, 10));
console.log("Example: $300/mo, 6%, 15y", m(300, 6, 15));
console.log("\nRate table $300/mo 20y");
for (const r of [2, 4, 6, 8, 10]) console.log(r, m(300, r, 20));
console.log("\nFee drag $300/mo 25y");
for (const r of [7, 6.5, 6, 5]) console.log(r, m(300, r, 25));
console.log("\nLump sum $20,000 at 6%");
for (const y of [5, 10, 20, 30]) console.log(y, l(20000, 6, y));
console.log("\nSame $36,000 over 10y at 6%: monthly $300", m(300, 6, 10), "lump", l(36000, 6, 10));
const fv25 = (r: number) => mutualFundMonthly(300, r, 25).fv;
console.log("\nFee drag cost vs 7%: 6.5% ->", f(fv25(7) - fv25(6.5)), " 6% ->", f(fv25(7) - fv25(6)), " 5% ->", f(fv25(7) - fv25(5)));
console.log("Monthly rate at 6%:", 6 / 12, "%  months in 15y:", 15 * 12);
console.log("Lump minus monthly ($36,000, 10y, 6%):", f(mutualFundLumpSum(36000, 6, 10).fv - mutualFundMonthly(300, 6, 10).fv));
console.log("1-point fee cost as share of invested:", ((fv25(7) - fv25(6)) / 90000 * 100).toFixed(1) + "%");
// Cross-check against the investment calculator's formulas.
import { lumpSumFV, monthlyContributionFV } from "../../src/formulas/investment.ts";
let maxDiff = 0;
for (const a of [50, 300, 500, 2500]) for (const r of [1, 4.5, 6, 12, 30]) for (const y of [1, 7, 15, 40]) {
  maxDiff = Math.max(maxDiff,
    Math.abs(Math.round(monthlyContributionFV(a, r, y)) - Math.round(mutualFundMonthly(a, r, y).fv)),
    Math.abs(Math.round(lumpSumFV(a * 10, r, y)) - Math.round(mutualFundLumpSum(a * 10, r, y).fv)));
}
console.log("Max rounded difference vs investment calculator (integer years):", maxDiff);

// Fees (added 2026-12-05): fundWithFees takes the yearly fee off the return.
import { fundCostOf, fundWithFees, type FundInput } from "../../src/formulas/savings.ts";
const fund = (o: Partial<FundInput>): FundInput => ({ mode: "monthly", monthly: 500, lump: 10000, ratePct: 7, years: 10, feePct: 0.5, ...o });
const row = (label: string, i: FundInput) => {
  const r = fundWithFees(i);
  console.log(`${label}: fv ${f(r.fv)} | invested ${f(r.invested)} | returns ${f(r.fv - r.invested)} | fees cost ${f(fundCostOf(i))} | net ${r.netRatePct}%`);
  return r;
};
console.log("\n== Fee defaults: $500/mo, 7% before fees, 0.5% fee, 10y; and the same with a 0.1% fee");
const def = row("default", fund({}));
const cmp = row("fee 0.1%", fund({ feePct: 0.1 }));
console.log(`0.1% fee leaves ${f(cmp.fv - def.fv)} more`);
console.log("\n== $300/mo for 25y at 7% before fees, by yearly fee");
const base0 = fundWithFees(fund({ monthly: 300, years: 25, feePct: 0 })).fv;
for (const fee of [0, 0.1, 0.25, 0.5, 0.75, 1, 1.5]) {
  const r = row(`fee ${fee}%`, fund({ monthly: 300, years: 25, feePct: fee }));
  console.log(`   cost as share of invested ${((base0 - r.fv) / 90000 * 100).toFixed(1)}%`);
}
console.log("\n== Lump sum $10,000, 7% before fees, 20y");
for (const fee of [0, 0.1, 1]) row(`lump fee ${fee}%`, fund({ mode: "lumpsum", years: 20, feePct: fee }));
console.log("\n== Year by year, default (fee 0.5%) vs no fees");
for (const y of [1, 5, 10]) console.log(`year ${y}: after ${f(fundWithFees(fund({ years: y })).fv)} | none ${f(fundWithFees(fund({ years: y, feePct: 0 })).fv)} | cost ${f(fundCostOf(fund({ years: y })))}`);
