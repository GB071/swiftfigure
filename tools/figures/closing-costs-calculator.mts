// Figures for src/content/financial/closing-costs-calculator.ts.
// Run: node tools/figures/closing-costs-calculator.mts
// Uses the calculator's own functions. Every amount is an EXAMPLE, not a
// market figure: $400,000 home, 20% down, 6.5% rate, example fees.
import { closingCosts, type ClosingInput } from "../../src/formulas/closing-costs.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(x, 2);
const base: ClosingInput = {
  price: 400000,
  downPayment: 80000,
  rate: 6.5,
  originationPct: 1,
  appraisal: 600,
  titleInsurance: 1500,
  recording: 150,
  transferPct: 0,
  taxMode: "pct",
  taxValue: 1,
  taxMonths: 3,
  insuranceYearly: 1800,
  insuranceMonths: 12,
  interestDays: 15,
  other: 0,
};

const show = (label: string, i: ClosingInput, items = false) => {
  const r = closingCosts(i);
  console.log(
    `${label}: price ${m(i.price)} down ${m(i.downPayment)} loan ${m(r.loan)} | yearly tax ${m(r.yearlyTax)} | daily interest ${m(r.dailyInterest)} | TOTAL ${m(r.total)} = ${fmtNum(r.pctOfPrice, 2)}% of price | CASH TO CLOSE ${m(r.cashToClose)}`,
  );
  if (items) for (const x of r.items) console.log(`   ${x.label}: ${m(x.amount)} (${fmtNum(r.total > 0 ? (x.amount / r.total) * 100 : 0, 2)}% of total)`);
  return r;
};

console.log("== Default (all examples)");
show("default", base, true);

console.log("\n== Down payment options on the default $400,000 home");
for (const pct of [3.5, 5, 10, 20]) show(`${pct}% down`, { ...base, downPayment: (base.price * pct) / 100 });

console.log("\n== Worked examples");
show("A: $300,000, 10% down, 7%, 1% fee, 1% transfer tax, $3,600 tax/yr x 2 months, $1,500 ins, 20 days", {
  ...base,
  price: 300000,
  downPayment: 30000,
  rate: 7,
  transferPct: 1,
  taxMode: "usd",
  taxValue: 3600,
  taxMonths: 2,
  insuranceYearly: 1500,
  interestDays: 20,
}, true);
show("B: $650,000, 25% down, 6%, 0.5% fee, appraisal 750, title 2500, recording 200, transfer 0.4%, tax 1.2% x 6, ins 2400, 5 days, other 1200", {
  ...base,
  price: 650000,
  downPayment: 162500,
  rate: 6,
  originationPct: 0.5,
  appraisal: 750,
  titleInsurance: 2500,
  recording: 200,
  transferPct: 0.4,
  taxValue: 1.2,
  taxMonths: 6,
  insuranceYearly: 2400,
  interestDays: 5,
  other: 1200,
}, true);

console.log("\n== Prepaid interest by closing day on the default $320,000 loan at 6.5%");
for (const days of [1, 5, 10, 15, 20, 25, 30]) {
  const r = closingCosts({ ...base, interestDays: days });
  console.log(`${days} days: ${m(r.items.find((x) => x.key === "interest")!.amount)}`);
}
