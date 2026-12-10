// Figures for src/content/financial/uk-mortgage-calculator.ts.
// Run: node tools/figures/uk-mortgage-calculator.mts
// Uses the calculator's own functions. Every rate here is an EXAMPLE
// (4.5% fixed, 7.5% after the deal), not a market rate.
import { depositAmount, ukMortgage, type UkMortgageInput } from "../../src/formulas/uk-mortgage.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "GBP " + fmtNum(x, 2);
const base: UkMortgageInput = {
  price: 300000,
  deposit: depositAmount("percent", 10, 300000),
  ratePct: 4.5,
  revertRatePct: 7.5,
  dealYears: 5,
  years: 25,
  type: "repayment",
  fee: 0,
  feeMode: "add",
};
const show = (label: string, over: Partial<UkMortgageInput>) => {
  const i = { ...base, ...over };
  const r = ukMortgage(i);
  console.log(
    `${label}: loan ${m(r.loan)} | LTV ${fmtNum(r.ltvPct, 2)}% | deal pay ${m(r.paymentDeal)} | after ${m(r.paymentAfter)} | bal at deal end ${m(r.balanceAtDealEnd)} | interest ${m(r.interest)} | owed at end ${m(r.owedAtEnd)} | total paid ${m(r.totalPaid)}`,
  );
  return r;
};

console.log("== Default: GBP 300,000, 10% deposit, 25 yr, 5-yr fix 4.5% then 7.5%");
const d = show("default", {});
console.log("\nFirst years and deal boundary:");
for (const y of d.yearly.slice(0, 7)) console.log(`year ${y.year}: paid ${m(y.payments)} | principal ${m(y.principalPaid)} | interest ${m(y.interestPaid)} | balance ${m(y.balance)}`);
console.log(`last year: ${JSON.stringify(d.yearly[d.yearly.length - 1])}`);
const dealInterest = d.monthsList.slice(0, d.dealMonths).reduce((s, x) => s + x.interest, 0);
const dealPrincipal = d.monthsList.slice(0, d.dealMonths).reduce((s, x) => s + x.principal, 0);
console.log(`during deal: interest ${m(dealInterest)} | principal ${m(dealPrincipal)} | paid ${m(d.paymentDeal * 60)}`);
console.log(`first month: interest ${m(d.monthsList[0].interest)} | principal ${m(d.monthsList[0].principal)}`);
console.log(`after-deal rise: ${m(d.paymentAfter - d.paymentDeal)} a month`);

console.log("\n== Same loan, no deal, 4.5% for 25 years");
const flat = show("no deal 4.5%", { dealYears: 0 });
console.log(`interest difference vs default: ${m(d.interest - flat.interest)}`);

console.log("\n== 2-year deal, 4.5% then 7.5%");
show("2yr deal", { dealYears: 2 });

console.log("\n== Remortgage at the end of the deal: same balance, new 4.5% rate on 20 years left");
const re = ukMortgage({ ...base, price: d.balanceAtDealEnd * 2, deposit: d.balanceAtDealEnd, ratePct: 4.5, dealYears: 0, years: 20 });
console.log(`balance ${m(d.balanceAtDealEnd)} at 4.5% over 20 yr: payment ${m(re.paymentDeal)} vs revert ${m(d.paymentAfter)}`);

console.log("\n== Interest-only, same rates");
const io = show("interest-only 5yr deal", { type: "interest-only" });
const ioFlat = show("interest-only no deal", { type: "interest-only", dealYears: 0 });

console.log("\n== Arrangement fee GBP 999, default otherwise");
const add = show("fee added", { fee: 999, feeMode: "add" });
const up = show("fee upfront", { fee: 999, feeMode: "upfront" });
console.log(`adding costs ${m(add.totalPaid - up.totalPaid)} more overall; payment +${m(add.paymentDeal - d.paymentDeal)} during deal`);

console.log("\n== Deposit sizes on GBP 300,000, 25 yr, 4.5% then 7.5% (5yr)");
for (const p of [5, 10, 15, 25, 40]) show(`deposit ${p}% (${m(depositAmount("percent", p, 300000))})`, { deposit: depositAmount("percent", p, 300000) });

console.log("\n== Term lengths, no deal, 4.5%");
for (const y of [20, 25, 30, 35, 40]) show(`${y} years`, { dealYears: 0, years: y });

console.log("\n== Monthly repayment per GBP 100,000 borrowed (no deal), 25 yr");
for (const rate of [3, 4, 4.5, 5, 6, 7, 7.5]) {
  const r = ukMortgage({ ...base, price: 200000, deposit: 100000, ratePct: rate, dealYears: 0 });
  const r35 = ukMortgage({ ...base, price: 200000, deposit: 100000, ratePct: rate, dealYears: 0, years: 35 });
  const io100 = ukMortgage({ ...base, price: 200000, deposit: 100000, ratePct: rate, dealYears: 0, type: "interest-only" });
  console.log(`${rate}%: 25yr ${m(r.paymentDeal)} | 35yr ${m(r35.paymentDeal)} | interest-only ${m(io100.paymentDeal)}`);
}

console.log("\n== Worked example: GBP 450,000 home, GBP 90,000 deposit, 30 yr, 2-yr fix 4% then 7%, GBP 1,499 fee added");
show("example 2", { price: 450000, deposit: 90000, years: 30, dealYears: 2, ratePct: 4, revertRatePct: 7, fee: 1499, feeMode: "add" });
console.log("\n== Worked example: GBP 220,000 flat, 5% deposit, 35 yr, no deal 5%");
show("example 3", { price: 220000, deposit: depositAmount("percent", 5, 220000), years: 35, dealYears: 0, ratePct: 5 });
void io;
void ioFlat;

console.log("\n== FAQ: GBP 270,000 at 7.5% for 25 years, no deal");
show("7.5% flat", { dealYears: 0, ratePct: 7.5 });
console.log(`5% deposit on GBP 220,000: ${m(depositAmount("percent", 5, 220000))}`);
