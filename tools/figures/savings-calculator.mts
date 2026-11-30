// Article figures for financial/savings-calculator, generated with the page's
// own formula (regularSavings; deposits at the start of each month, monthly
// compounding). Currency rounded to whole units as the calculator displays it.
// Run: node tools/figures/savings-calculator.mts
import { regularSavings, cdMaturity } from "../../src/formulas/savings.ts";

const fmt = (x: number) => Math.round(x).toLocaleString("en-US");
const M = 200;
const RATE = 5;

console.log(`== Worked example: ${M}/month at ${RATE}% for 5 years ==`);
{
  const r = regularSavings(M, RATE, 5);
  console.log("monthly rate i =", (RATE / 100 / 12).toFixed(6));
  console.log("deposited", fmt(r.deposited), "interest", fmt(r.interest), "balance", fmt(r.maturity));
  // First deposit grows 60 months, last deposit grows 1 month: (1+i)^60, (1+i)^1
  const i = RATE / 100 / 12;
  console.log("first deposit after 60 months:", fmt(M * Math.pow(1 + i, 60)), "(cdMaturity check:", fmt(cdMaturity(M, RATE, 5, 12).maturity) + ")");
  console.log("last deposit after 1 month:", (M * Math.pow(1 + i, 1)).toFixed(2));
  console.log("interest share of balance:", ((r.interest / r.maturity) * 100).toFixed(1) + "%");
}

console.log(`\n== Growth by term: ${M}/month at ${RATE}% ==`);
for (const t of [1, 2, 3, 5, 7, 10]) {
  const r = regularSavings(M, RATE, t);
  console.log(`${t} yr | ${fmt(r.deposited)} | ${fmt(r.interest)} | ${fmt(r.maturity)} | interest share ${((r.interest / r.maturity) * 100).toFixed(1)}%`);
}

console.log(`\n== Monthly amount: ${RATE}% for 5 years ==`);
for (const m of [50, 100, 250, 500, 1000]) {
  const r = regularSavings(m, RATE, 5);
  console.log(`${m} | ${fmt(r.deposited)} | ${fmt(r.interest)} | ${fmt(r.maturity)}`);
}

console.log(`\n== Rate: ${M}/month for 5 years ==`);
for (const rate of [2, 3, 4, 5, 6]) {
  const r = regularSavings(M, rate, 5);
  console.log(`${rate}% | ${fmt(r.interest)} | ${fmt(r.maturity)}`);
}

console.log("\n== Same 12,000 total: monthly vs lump sum up front, 5% monthly compounding, 5 years ==");
{
  const reg = regularSavings(M, RATE, 5);
  const lump = cdMaturity(M * 60, RATE, 5, 12);
  console.log("monthly 200 x 60:", fmt(reg.maturity), "interest", fmt(reg.interest));
  console.log("lump 12,000:", fmt(lump.maturity), "interest", fmt(lump.interest));
}

console.log("\n== 0% check ==");
console.log(regularSavings(M, 0, 5));

console.log("\n== Closed-form check: M * ((1+i)^n - 1)/i * (1+i) ==");
{
  const i = RATE / 100 / 12, n = 60;
  console.log("closed form:", (M * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)).toFixed(6), "loop:", regularSavings(M, RATE, 5).maturity.toFixed(6));
}
