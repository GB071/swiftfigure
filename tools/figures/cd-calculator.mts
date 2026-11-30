// Article figures for financial/cd-calculator, generated with the page's own
// formula (cdMaturity). Currency is rounded to whole units, as the calculator
// displays it. Run: node tools/figures/cd-calculator.mts
import { cdMaturity } from "../../src/formulas/savings.ts";

const fmt = (x: number) => Math.round(x).toLocaleString("en-US");
const P = 10000;
const RATE = 5;

console.log(`== Worked example: ${P} at ${RATE}% quarterly, 5 years ==`);
{
  const { maturity, interest } = cdMaturity(P, RATE, 5, 4);
  console.log("r/n =", RATE / 100 / 4, " periods =", 4 * 5);
  console.log("growth factor (1+r/n)^20 =", Math.pow(1 + RATE / 100 / 4, 20).toFixed(6));
  console.log("maturity", fmt(maturity), "interest", fmt(interest));
}

console.log(`\n== Growth by term: ${P} at ${RATE}% quarterly ==`);
for (const t of [0.5, 1, 2, 3, 5, 10]) {
  const { maturity, interest } = cdMaturity(P, RATE, t, 4);
  console.log(`${t} yr | ${fmt(P)} | ${fmt(interest)} | ${fmt(maturity)}`);
}

console.log(`\n== Compounding frequency: ${P} at ${RATE}% for 5 years ==`);
for (const [name, n] of [["Yearly", 1], ["Half-yearly", 2], ["Quarterly", 4], ["Monthly", 12]] as const) {
  const { maturity, interest } = cdMaturity(P, RATE, 5, n);
  // Effective annual yield (APY) from the same formula: one year on 100.
  const apy = cdMaturity(100, RATE, 1, n).interest;
  console.log(`${name} | ${fmt(interest)} | ${fmt(maturity)} | APY ${apy.toFixed(2)}%`);
}

console.log(`\n== Rate comparison: ${P} for 5 years, quarterly ==`);
for (const r of [3, 4, 4.5, 5, 5.5]) {
  const { maturity, interest } = cdMaturity(P, r, 5, 4);
  console.log(`${r}% | ${fmt(interest)} | ${fmt(maturity)}`);
}

console.log("\n== Quoted APY to stated rate check: 5% APY means yearly-compounded 5% ==");
console.log("10,000 at 5% yearly, 1 yr:", fmt(cdMaturity(P, 5, 1, 1).maturity));
console.log("10,000 at 5% monthly, 1 yr:", fmt(cdMaturity(P, 5, 1, 12).maturity));
