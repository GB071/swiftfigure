// Figures for src/content/financial/loan-calculator.ts.
// Run: node tools/figures/loan-calculator.mts
// Uses the same formula functions as the calculator component, and rounds the
// way it displays (Math.round, thousands-grouped).
import { amortizingLoan, amortizationSchedule } from "../../src/formulas/loan.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => fmtNum(Math.round(x));
const show = (P: number, rate: number, years: number) => {
  const r = amortizingLoan(P, rate, years);
  return `P=${m(P)} rate=${rate}% ${years}y -> payment ${m(r.payment)} | interest ${m(r.interest)} | total ${m(r.total)} | months ${r.months}`;
};

console.log("== Calculator defaults (25,000 / 7.5% / 5 years)");
console.log(show(25000, 7.5, 5));
const d = amortizingLoan(25000, 7.5, 5);
const firstInterest = 25000 * (7.5 / 12 / 100);
console.log(`first month: interest ${m(firstInterest)} (exact ${firstInterest}), principal ${m(d.payment - firstInterest)}`);
console.log(`interest as % of principal: ${((d.interest / 25000) * 100).toFixed(1)}%`);

console.log("\n== Year-by-year, default loan");
for (const y of amortizationSchedule(25000, 7.5, 5))
  console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);

console.log("\n== Term table: 25,000 at 7.5%");
for (const t of [2, 3, 4, 5, 6, 7]) console.log(show(25000, 7.5, t));

console.log("\n== Rate table: 25,000 over 5 years");
for (const r of [5, 6, 7, 7.5, 8, 9, 10, 12]) console.log(show(25000, r, 5));

console.log("\n== Non-linear term effect: 200,000 at 7.5%");
const p10 = amortizingLoan(200000, 7.5, 10), p20 = amortizingLoan(200000, 7.5, 20), p30 = amortizingLoan(200000, 7.5, 30);
for (const [t, r] of [[10, p10], [20, p20], [30, p30]] as const) console.log(`${t}y payment ${m(r.payment)} interest ${m(r.interest)}`);
console.log(`10->20 payment drop ${((1 - p20.payment / p10.payment) * 100).toFixed(1)}%`);
console.log(`20->30 payment drop ${((1 - p30.payment / p20.payment) * 100).toFixed(1)}%`);
console.log(`20->30 extra interest ${fmtNum(Math.round(p30.interest) - Math.round(p20.interest))}; monthly saving ${fmtNum(Math.round(p20.payment) - Math.round(p30.payment))}`);

console.log("\n== 0% check: 12,000 over 2 years");
console.log(show(12000, 0, 2));

console.log("\n== Ratios quoted in the article");
const sched = amortizationSchedule(25000, 7.5, 5);
console.log(`share of total interest paid in year 1: ${((sched[0].interestPaid / d.interest) * 100).toFixed(1)}%`);
const t2 = amortizingLoan(25000, 7.5, 2), t7 = amortizingLoan(25000, 7.5, 7);
console.log(`7y payment / 2y payment: ${(t7.payment / t2.payment).toFixed(2)}; 7y interest / 2y interest: ${(t7.interest / t2.interest).toFixed(2)}`);
const rates = [5, 6, 7, 8, 9, 10];
for (let i = 1; i < rates.length; i++) {
  const a = amortizingLoan(25000, rates[i - 1], 5), b = amortizingLoan(25000, rates[i], 5);
  console.log(`${rates[i - 1]}% -> ${rates[i]}%: payment +${Math.round(b.payment) - Math.round(a.payment)}, interest +${Math.round(b.interest) - Math.round(a.interest)}`);
}
