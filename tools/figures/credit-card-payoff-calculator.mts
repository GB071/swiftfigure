// Figures for src/content/financial/credit-card-payoff-calculator.ts.
// Run: node tools/figures/credit-card-payoff-calculator.mts
// Uses the calculator's own functions; money to 2 decimals as on the page.
import {
  monthlyInterest,
  payoffFixed,
  payoffMinimum,
  requiredPayment,
  yearlySummary,
  type PayoffResult,
} from "../../src/formulas/credit-card.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const dur = (n: number) => `${Math.floor(n / 12)}y ${n % 12}m`;
const line = (label: string, r: PayoffResult, s = "$") =>
  console.log(
    r.paysOff
      ? `${label}: ${r.months} payments (${dur(r.months)}) | interest ${m(r.totalInterest, s)} | total paid ${m(r.totalPaid, s)} | last payment ${m(r.lastPayment, s)}`
      : `${label}: NEVER paid off`,
  );

console.log("== Defaults: $5,000 at 22%, $200/month; minimum 3% / $25 floor");
console.log(`first month interest ${m(monthlyInterest(5000, 22))}`);
const def = payoffFixed(5000, 22, 200);
line("fixed $200", def);
for (const y of yearlySummary(def.rows)) console.log(`  year ${y.year}: paid ${m(y.paid)} | interest ${m(y.interest)} | balance ${m(Math.max(0, y.balance))}`);
const min = payoffMinimum(5000, 22, 3, 25);
line("minimum 3%/$25", min);
console.log(`interest saved by $200 plan: ${m(min.totalInterest - def.totalInterest)}`);
console.log(`first minimum payment: ${m(Math.max(5000 * (1 + 0.22 / 12) * 0.03, 25))}`);

console.log("\n== Pay-off-by mode, $5,000 at 22%");
for (const n of [12, 18, 24, 36, 48, 60]) {
  const p = requiredPayment(5000, 22, n);
  const r = payoffFixed(5000, 22, p);
  console.log(`${n} months: payment ${m(p)} | check months ${r.months} | interest ${m(r.totalInterest)} | total ${m(r.totalPaid)}`);
}

console.log("\n== Different fixed payments on $5,000 at 22%");
for (const p of [100, 150, 200, 250, 300, 400, 500]) line(`$${p}`, payoffFixed(5000, 22, p));

console.log("\n== Payment does not cover interest");
console.log(`$5,000 at 22% interest/month ${m(monthlyInterest(5000, 22))}`);
line("$90", payoffFixed(5000, 22, 90));
line("$91.67 (= interest, rounded up)", payoffFixed(5000, 22, 91.67));

console.log("\n== Minimum rule variations on $5,000 at 22%");
for (const [pct, floor] of [[1, 25], [2, 25], [2.5, 25], [3, 25], [4, 25], [5, 25], [2, 0]] as const) line(`min ${pct}% floor $${floor}`, payoffMinimum(5000, 22, pct, floor));

console.log("\n== Zero APR (0% promo)");
line("0% $200", payoffFixed(5000, 0, 200));
console.log(`0% in 24 months: ${m(requiredPayment(5000, 0, 24))}`);

console.log("\n== Worked: GBP 3,200 at 24.9%, GBP 150/month vs GBP 250");
line("GBP 150", payoffFixed(3200, 24.9, 150), "GBP ");
line("GBP 250", payoffFixed(3200, 24.9, 250), "GBP ");
console.log(`GBP 3,200 in 12 months: ${m(requiredPayment(3200, 24.9, 12), "GBP ")}`);
console.log(`first month interest GBP 3,200 at 24.9%: ${m(monthlyInterest(3200, 24.9), "GBP ")}`);

console.log("\n== Figures quoted in prose");
const g150 = payoffFixed(3200, 24.9, 150), g250 = payoffFixed(3200, 24.9, 250);
console.log(`GBP 150 -> 250 saves ${m(g150.totalInterest - g250.totalInterest, "GBP ")} and ${g150.months - g250.months} months`);
const p100 = payoffFixed(5000, 22, 100), p150 = payoffFixed(5000, 22, 150);
console.log(`$100 -> $150 saves ${m(p100.totalInterest - p150.totalInterest)}; months ${p100.months} -> ${p150.months}`);
const firstOver = p100.rows.findIndex((r) => r.interest <= r.payment / 2);
console.log(`$100 plan: first month where interest is half the payment or less: ${firstOver + 1} (interest month 1 ${m(p100.rows[0].interest)})`);
