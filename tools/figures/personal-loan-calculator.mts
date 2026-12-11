// Figures for src/content/financial/personal-loan-calculator.ts.
// Run: node tools/figures/personal-loan-calculator.mts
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

console.log("== Calculator defaults (10,000 / 12% / 3 years)");
console.log(show(10000, 12, 3));
const d = amortizingLoan(10000, 12, 3);
const i1 = 10000 * (12 / 12 / 100);
console.log(`first month: interest ${m(i1)}, principal ${m(d.payment - i1)}`);
for (const y of amortizationSchedule(10000, 12, 3))
  console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);

console.log("\n== Rate table: 10,000 over 3 years");
for (const r of [6, 9, 12, 15, 18, 24, 30]) console.log(show(10000, r, 3));

console.log("\n== Term table: 10,000 at 12%");
for (const t of [1, 2, 3, 4, 5, 7]) console.log(show(10000, 12, t));
const t3 = amortizingLoan(10000, 12, 3), t5 = amortizingLoan(10000, 12, 5), t7 = amortizingLoan(10000, 12, 7);
console.log(`3 vs 5: payment saving ${fmtNum(R(t3.payment) - R(t5.payment))}, extra interest ${fmtNum(R(t5.interest) - R(t3.interest))}`);
console.log(`3 vs 7: payment saving ${fmtNum(R(t3.payment) - R(t7.payment))}, extra interest ${fmtNum(R(t7.interest) - R(t3.interest))}`);

console.log("\n== Consolidation: 10,000 card balance cleared in equal payments over 3 years");
const card = amortizingLoan(10000, 22, 3), loan = amortizingLoan(10000, 11, 3);
console.log(`at 22%: payment ${m(card.payment)} interest ${m(card.interest)}`);
console.log(`at 11%: payment ${m(loan.payment)} interest ${m(loan.interest)}`);
console.log(`interest saving ${fmtNum(R(card.interest) - R(loan.interest))}`);
const loan5 = amortizingLoan(10000, 11, 5);
console.log(`at 11% over 5 years instead: payment ${m(loan5.payment)} interest ${m(loan5.interest)}`);

console.log("\n== Origination fee: 10,000 at 12% over 3 years with a 5% fee");
const fee = 10000 * 0.05;
console.log(`fee ${m(fee)}; cash received if deducted ${m(10000 - fee)}; interest ${m(d.interest)}; interest + fee ${fmtNum(R(d.interest) + R(fee))}`);
console.log(`compare: no-fee loan at 15% -> ` + show(10000, 15, 3));

console.log("\n== Ratios quoted in the article");
const r6 = amortizingLoan(10000, 6, 3), r30 = amortizingLoan(10000, 30, 3);
console.log(`interest at 30% / interest at 6%: ${(r30.interest / r6.interest).toFixed(2)}`);
console.log(`interest 7y / 3y at 12%: ${(t7.interest / t3.interest).toFixed(2)}`);

console.log("\n== Origination fee and APR (businessLoan, as the page uses, 2026-12-10)");
{
  const { businessLoan } = await import("../../src/formulas/business-loan.ts");
  for (const feePaid of ["upfront", "financed"] as const) {
    const r = businessLoan({ amount: 10000, ratePct: 12, years: 3, frequency: "monthly", fee: 5, feeType: "percent", feePaid });
    console.log(`5% fee ${feePaid}: fee ${r.fee.toFixed(2)} received ${r.received.toFixed(2)} payment ${r.payment.toFixed(2)} interest ${r.interest.toFixed(2)} APR ${r.effectiveRatePct.toFixed(2)}% UK/EU APR ${r.effectiveAnnualPct.toFixed(2)}%`);
  }
  const nf = businessLoan({ amount: 10000, ratePct: 15, years: 3, frequency: "monthly", fee: 0, feeType: "percent", feePaid: "upfront" });
  console.log(`no fee at 15%: payment ${nf.payment.toFixed(2)} interest ${nf.interest.toFixed(2)} APR ${nf.effectiveRatePct.toFixed(2)}% UK/EU APR ${nf.effectiveAnnualPct.toFixed(2)}%`);
  const n12 = businessLoan({ amount: 10000, ratePct: 12, years: 3, frequency: "monthly", fee: 0, feeType: "percent", feePaid: "upfront" });
  console.log(`no fee at 12%: US APR ${n12.effectiveRatePct.toFixed(2)}% UK/EU APR ${n12.effectiveAnnualPct.toFixed(2)}%`);
}
