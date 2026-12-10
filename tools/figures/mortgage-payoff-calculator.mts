// Figures for BOTH src/content/financial/mortgage-payoff-calculator.ts (US)
// and src/content/financial/uk-mortgage-overpayment-calculator.ts (UK).
// Run: node tools/figures/mortgage-payoff-calculator.mts
// Uses the calculators' own engine (src/formulas/mortgage-overpayment.ts).
// Balances and rates are EXAMPLES, not market rates.
import { mortgageOverpayment, type OverpaymentInput } from "../../src/formulas/mortgage-overpayment.ts";
import { yearsMonths } from "../../src/formulas/mortgage.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s: string) => s + fmtNum(x, 2);
const ym = (n: number) => {
  const t = yearsMonths(n);
  return `${t.years} yr ${t.months} mo (${n} payments)`;
};
const show = (label: string, i: OverpaymentInput, s: string) => {
  const r = mortgageOverpayment(i);
  console.log(`\n-- ${label}`);
  console.log(`   input ${JSON.stringify(i)}`);
  console.log(`   payment ${m(r.payment, s)} | new payment ${m(r.newPayment, s)} | monthly outlay with extra ${m(r.payment + (i.extraMonthly ?? 0), s)}`);
  console.log(`   normal: ${ym(r.baseMonths)}, interest ${m(r.baseInterest, s)}`);
  console.log(`   overpaying: ${ym(r.months)}, interest ${m(r.interest, s)}`);
  console.log(`   SAVED ${ym(r.monthsSaved)} | interest saved ${m(r.interestSaved, s)} | total overpaid ${m(r.totalOverpaid, s)}`);
  if (r.erc > 0 || r.yearsOverAllowance.length) console.log(`   ERC ${m(r.erc, s)} | net saving ${m(r.netSaving, s)} | years over allowance ${r.yearsOverAllowance.join(",")}`);
  return r;
};
const table = (r: ReturnType<typeof mortgageOverpayment>, s: string, years: number[]) => {
  for (const y of r.yearly.filter((y) => years.includes(y.year)))
    console.log(
      `   year ${y.year}: overpaid ${m(y.overpaid, s)} | allowance ${m(y.allowance, s)} | over ${m(y.overAllowance, s)} | erc ${m(y.erc, s)} | interest ${m(y.interest, s)} | balance ${m(y.balance, s)} | normal balance ${m(y.baseBalance, s)}`,
    );
};

console.log("==================== US: Mortgage Payoff Calculator ($)");
const usBase = { balance: 250000, ratePct: 6.5, years: 25 };
const us = show("US default: $250k, 6.5%, 25 yr, +$200/mo", { ...usBase, extraMonthly: 200 }, "$");
table(us, "$", [1, 5, 10, 15, 20, 21, 25]);

console.log("\n== US: extra monthly amounts on the default loan");
for (const e of [50, 100, 200, 300, 500, 1000]) show(`+$${e}/mo`, { ...usBase, extraMonthly: e }, "$");

console.log("\n== US: one-time lump sums in month 12 (no monthly extra)");
for (const l of [5000, 10000, 25000]) show(`lump $${l} in month 12`, { ...usBase, lumpSum: l, lumpMonth: 12 }, "$");
show("lump $10,000 in month 1", { ...usBase, lumpSum: 10000, lumpMonth: 1 }, "$");
show("lump $10,000 in month 60", { ...usBase, lumpSum: 10000, lumpMonth: 60 }, "$");

console.log("\n== US: both");
show("+$200/mo and $10,000 in month 12", { ...usBase, extraMonthly: 200, lumpSum: 10000, lumpMonth: 12 }, "$");

console.log("\n== US: 30-year $400k at 7%, +$250/mo");
show("$400k 7% 30 yr +$250", { balance: 400000, ratePct: 7, years: 30, extraMonthly: 250 }, "$");

console.log("\n== US: one extra payment a year equivalent (payment/12 added monthly)");
{
  const p = mortgageOverpayment(usBase).payment;
  console.log(`   payment/12 = ${m(p / 12, "$")}`);
  show("+payment/12 per month", { ...usBase, extraMonthly: p / 12 }, "$");
}

console.log("\n== US prepayment penalty cap example (12 CFR 1026.43(g)): 2% of a $10,000 prepayment");
console.log(`   2% of $10,000 = ${m(10000 * 0.02, "$")}; 1% = ${m(10000 * 0.01, "$")}`);

console.log("\n\n==================== UK: Mortgage Overpayment Calculator (GBP)");
const ukBase = { balance: 200000, ratePct: 4.5, years: 25, allowancePct: 10, ercPct: 2, ercYears: 2 };
const uk = show("UK default: GBP 200k, 4.5%, 25 yr, +GBP 200/mo", { ...ukBase, extraMonthly: 200 }, "GBP ");
table(uk, "GBP ", [1, 2, 5, 10, 20, 21, 25]);

console.log("\n== UK: monthly overpayments");
for (const e of [100, 200, 500, 1000]) show(`+GBP ${e}/mo`, { ...ukBase, extraMonthly: e }, "GBP ");

console.log("\n== UK: GBP 10,000 lump sum in month 1, reduce term vs reduce payment");
const term = show("lump 10k, reduce term", { ...ukBase, lumpSum: 10000, lumpMonth: 1, lumpEffect: "term" }, "GBP ");
const pay = show("lump 10k, reduce payment", { ...ukBase, lumpSum: 10000, lumpMonth: 1, lumpEffect: "payment" }, "GBP ");
console.log(`   payment falls by ${m(pay.payment - pay.newPayment, "GBP ")} a month; reduce term saves ${m(term.interestSaved - pay.interestSaved, "GBP ")} more interest`);

console.log("\n== UK: lump sum above the 10% allowance in year 1 (ERC 2%, charges for 2 years)");
const big = show("lump 30k in month 1, reduce term", { ...ukBase, lumpSum: 30000, lumpMonth: 1, lumpEffect: "term" }, "GBP ");
table(big, "GBP ", [1, 2]);
console.log(`   allowance year 1 = 10% of 200,000 = ${m(20000, "GBP ")}; over = ${m(30000 - 20000, "GBP ")}; 2% = ${m(200, "GBP ")}`);
show("lump 20k in month 1 (exactly the allowance)", { ...ukBase, lumpSum: 20000, lumpMonth: 1 }, "GBP ");
show("lump 30k in month 25 (after the 2-year deal)", { ...ukBase, lumpSum: 30000, lumpMonth: 25 }, "GBP ");

console.log("\n== UK: GBP 2,000/mo regular overpayment exceeds 10% in year 1?");
const reg = show("+GBP 2,000/mo", { ...ukBase, extraMonthly: 2000 }, "GBP ");
table(reg, "GBP ", [1, 2, 3]);

console.log("\n== Month 1 of the US default (normal payment and with $200 extra)");
{
  const r = mortgageOverpayment({ ...usBase, extraMonthly: 200 });
  const m1 = r.monthsList[0];
  console.log(`   interest ${m(m1.interest, "$")} | scheduled principal ${m(r.payment - m1.interest, "$")} | principal with extra ${m(m1.principal, "$")}`);
}
