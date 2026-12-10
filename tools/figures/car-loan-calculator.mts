// Figures for src/content/financial/car-loan-calculator.ts.
// Run: node tools/figures/car-loan-calculator.mts
// Uses the same formula function as the calculator component, and rounds the
// way it displays (Math.round, thousands-grouped). Differences are taken
// between rounded values so they match what a reader subtracts on the page.
import { amortizingLoan, amortizationSchedule } from "../../src/formulas/loan.ts";
import { fmtNum } from "../../src/lib/format.ts";

const R = (x: number) => Math.round(x);
const m = (x: number) => fmtNum(R(x));
const show = (P: number, rate: number, years: number) => {
  const r = amortizingLoan(P, rate, years);
  return `P=${m(P)} rate=${rate}% ${years}y -> payment ${m(r.payment)} | interest ${m(r.interest)} | total ${m(r.total)}`;
};

console.log("== Calculator defaults (25,000 / 7% / 5 years)");
console.log(show(25000, 7, 5));
const d = amortizingLoan(25000, 7, 5);
const i1 = 25000 * (7 / 12 / 100);
console.log(`first month: interest ${m(i1)} (exact ${i1}), principal ${m(d.payment - i1)}`);

console.log("\n== Year-by-year balance, default loan");
for (const y of amortizationSchedule(25000, 7, 5))
  console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);

console.log("\n== Term table: 25,000 at 7%");
for (const t of [3, 4, 5, 6, 7, 8]) console.log(show(25000, 7, t));
const a3 = amortizingLoan(25000, 7, 3), a5 = amortizingLoan(25000, 7, 5), a8 = amortizingLoan(25000, 7, 8), a6 = amortizingLoan(25000, 7, 6), a7 = amortizingLoan(25000, 7, 7);
console.log(`5 vs 8: payment saving ${fmtNum(R(a5.payment) - R(a8.payment))}, extra interest ${fmtNum(R(a8.interest) - R(a5.interest))}`);
console.log(`3 vs 5: payment diff ${fmtNum(R(a3.payment) - R(a5.payment))}, interest diff ${fmtNum(R(a5.interest) - R(a3.interest))}`);
console.log(`5 vs 7: payment saving ${fmtNum(R(a5.payment) - R(a7.payment))}, extra interest ${fmtNum(R(a7.interest) - R(a5.interest))}`);

console.log("\n== Rate table: 25,000 over 5 years");
for (const r of [3, 5, 7, 9, 12, 15, 18]) console.log(show(25000, r, 5));

console.log("\n== Down payment on a 30,000 car, 7%, 5 years");
for (const pct of [0, 10, 20]) console.log(`${pct}% down (${m(30000 * pct / 100)}): ` + show(30000 * (1 - pct / 100), 7, 5));

console.log("\n== 0% finance vs cash rebate on a 30,000 car, 5 years");
const zero = amortizingLoan(30000, 0, 5);
console.log(`0% on 30,000: payment ${m(zero.payment)} total ${m(zero.total)}`);
const reb = amortizingLoan(27500, 6, 5);
console.log(`2,500 rebate then 27,500 at 6%: payment ${m(reb.payment)} interest ${m(reb.interest)} total ${m(reb.total)}`);
const reb2 = amortizingLoan(27500, 3, 5);
console.log(`2,500 rebate then 27,500 at 3%: payment ${m(reb2.payment)} interest ${m(reb2.interest)} total ${m(reb2.total)}`);

console.log("\n== Ratios quoted in the article");
const lo = amortizingLoan(25000, 3, 5), hi = amortizingLoan(25000, 18, 5);
console.log(`interest at 18% / interest at 3%: ${(hi.interest / lo.interest).toFixed(2)}`);

console.log("\n== Worked example with the More options inputs (carLoan, 2026-12-10)");
{
  const { carLoan } = await import("../../src/formulas/car-loan.ts");
  const r = carLoan({ price: 30000, down: 3000, tradeIn: 8000, owed: 5000, taxPct: 6, taxAfterTradeIn: true, fees: 500, ratePct: 6, years: 5 });
  console.log(`tax ${m(r.tax)} equity ${m(r.equity)} financed ${m(r.financed)} payment ${m(r.payment)} interest ${m(r.interest)} total of payments ${m(r.totalPaid)} total cost ${m(r.totalCost)}`);
  const full = carLoan({ price: 30000, down: 3000, tradeIn: 8000, owed: 5000, taxPct: 6, taxAfterTradeIn: false, fees: 500, ratePct: 6, years: 5 });
  console.log(`same, tax on full price: tax ${m(full.tax)} financed ${m(full.financed)} payment ${m(full.payment)}`);
}
