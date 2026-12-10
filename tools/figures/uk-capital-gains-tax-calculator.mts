// Figures for src/content/financial/uk-capital-gains-tax-calculator.ts.
// Run: node tools/figures/uk-capital-gains-tax-calculator.mts
// Uses the calculator's own functions (src/formulas/uk-cgt.ts), 2026/27 rules.
import {
  ANNUAL_EXEMPT_AMOUNT,
  BASIC_RATE_BAND,
  cgtOnGain,
  taxableIncomeFrom,
  ukCgt,
  type CgtInput,
} from "../../src/formulas/uk-cgt.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "GBP " + fmtNum(x, 2);
const show = (label: string, i: CgtInput) => {
  const r = ukCgt(i);
  console.log(
    `${label}: paid ${m(i.cost)} sold ${m(i.proceeds)} costs ${m(i.costs)} income ${m(i.income)} losses b/f ${m(i.lossesBroughtForward)}\n` +
      `   gain ${m(r.gain)} | losses used ${m(r.lossesUsed)} left ${m(r.lossesLeft)} | taxable gain ${m(r.taxableGain)} | taxable income ${m(r.taxableIncome)} | band left ${m(r.basicBandLeft)}\n` +
      `   ${m(r.atLower)} at 18% = ${m(r.taxAtLower)} | ${m(r.atHigher)} at 24% = ${m(r.taxAtHigher)} | TAX ${m(r.tax)} | effective ${fmtNum(r.effectiveRate, 2)}% | net ${m(r.netProceeds)}`,
  );
  return r;
};
const base: CgtInput = { cost: 20000, proceeds: 45000, income: 40000, costs: 0, lossesBroughtForward: 0 };

console.log(`== Rules: allowance ${m(ANNUAL_EXEMPT_AMOUNT)}, basic rate band ${m(BASIC_RATE_BAND)}`);
for (const inc of [12570, 30000, 40000, 50270, 60000, 100000, 125140, 150000])
  console.log(`income ${m(inc)} -> taxable income ${m(taxableIncomeFrom(inc))}`);

console.log("\n== Defaults");
show("default", base);

console.log("\n== gov.uk examples (taxable income 20,000 = income 32,570)");
const g1 = cgtOnGain(12600, 32570);
const g2 = cgtOnGain(52600, 32570);
console.log(`gain 12,600: tax ${m(g1.tax)} | gain 52,600: tax ${m(g2.tax)} (${m(g2.atLower)} at 18%, ${m(g2.atHigher)} at 24%)`);

console.log("\n== Worked examples");
show("Shares, basic rate, small", { cost: 8000, proceeds: 18000, income: 30000, costs: 0, lossesBroughtForward: 0 });
show("Shares, higher rate", { cost: 15000, proceeds: 40000, income: 60000, costs: 0, lossesBroughtForward: 0 });
show("Buy-to-let flat", { cost: 180000, proceeds: 260000, income: 35000, costs: 12000, lossesBroughtForward: 0 });
show("Earlier losses", { cost: 20000, proceeds: 45000, income: 40000, costs: 0, lossesBroughtForward: 30000 });
show("Under allowance", { cost: 10000, proceeds: 12500, income: 40000, costs: 0, lossesBroughtForward: 0 });
show("Low income", { cost: 50000, proceeds: 80000, income: 12000, costs: 0, lossesBroughtForward: 0 });

console.log("\n== Gain table at income 40,000 (default) and 60,000");
for (const inc of [40000, 60000]) {
  for (const g of [3000, 10000, 25000, 50000, 100000, 250000]) {
    const r = cgtOnGain(g, inc);
    console.log(`income ${m(inc)} gain ${m(g)}: taxable ${m(r.taxableGain)} | 18% on ${m(r.atLower)} | 24% on ${m(r.atHigher)} | tax ${m(r.tax)} | eff ${fmtNum(r.effectiveRate, 2)}%`);
  }
}
