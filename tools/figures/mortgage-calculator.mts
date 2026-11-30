// Figures for src/content/financial/mortgage-calculator.ts.
// Run: node tools/figures/mortgage-calculator.mts
// Uses the same formula functions as the calculator component, and rounds the
// way it displays (Math.round, thousands-grouped; balance as max(0, round)).
import { amortizingLoan, amortizationSchedule } from "../../src/formulas/loan.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => fmtNum(Math.round(x));
const show = (P: number, rate: number, years: number) => {
  const r = amortizingLoan(P, rate, years);
  return `P=${m(P)} rate=${rate}% ${years}y -> payment ${m(r.payment)} | interest ${m(r.interest)} | total ${m(r.total)}`;
};

const P = 300000, R = 6.5, T = 25;
console.log("== Calculator defaults (300,000 / 6.5% / 25 years)");
console.log(show(P, R, T));
const d = amortizingLoan(P, R, T);
const i1 = P * (R / 12 / 100);
console.log(`first month: interest ${m(i1)} (exact ${i1}), principal ${m(d.payment - i1)}, interest share ${((i1 / d.payment) * 100).toFixed(1)}%`);
console.log(`interest as % of loan: ${((d.interest / P) * 100).toFixed(1)}%`);

console.log("\n== Schedule excerpt (as shown in the calculator's table)");
const s = amortizationSchedule(P, R, T);
for (const y of s)
  if ([1, 5, 10, 13, 14, 15, 20, 25].includes(y.year))
    console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);
const cross = s.find((y) => y.principalPaid > y.interestPaid);
console.log(`first year where principal paid > interest paid: ${cross?.year}`);
const half = s.find((y) => y.balance <= P / 2);
console.log(`first year-end with balance <= half the loan: ${half?.year}`);
const after10 = s[9];
const paid10 = s.slice(0, 10).reduce((a, y) => a + y.principalPaid + y.interestPaid, 0);
console.log(`after 10 years: paid ${m(paid10)} in total, of which principal ${m(P - after10.balance)}; balance ${m(after10.balance)}`);

console.log("\n== Term comparison: 300,000 at 6.5%");
for (const t of [10, 15, 20, 25, 30]) console.log(show(P, R, t));
const t15 = amortizingLoan(P, R, 15), t30 = amortizingLoan(P, R, 30), t25 = amortizingLoan(P, R, 25);
console.log(`15 vs 30: payment diff ${fmtNum(Math.round(t15.payment) - Math.round(t30.payment))}, interest diff ${fmtNum(Math.round(t30.interest) - Math.round(t15.interest))}`);
console.log(`25 vs 30: payment diff ${fmtNum(Math.round(t25.payment) - Math.round(t30.payment))}, interest diff ${fmtNum(Math.round(t30.interest) - Math.round(t25.interest))}`);

console.log("\n== Rate comparison: 300,000 over 25 years");
for (const r of [4, 5, 5.5, 6, 6.5, 7, 7.5, 8]) console.log(show(P, r, T));
const r6 = amortizingLoan(P, 6, T), r65 = amortizingLoan(P, 6.5, T);
console.log(`6.0 vs 6.5: payment diff ${fmtNum(Math.round(r65.payment) - Math.round(r6.payment))}, interest diff ${fmtNum(Math.round(r65.interest) - Math.round(r6.interest))}`);

console.log("\n== Down payment on a 400,000 home, 6.5%, 25 years");
for (const pct of [5, 10, 20, 25]) {
  const loan = 400000 * (1 - pct / 100);
  console.log(`${pct}% down (${m(400000 * pct / 100)}): ` + show(loan, R, T));
}
