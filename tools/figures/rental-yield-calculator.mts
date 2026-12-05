// Figures for src/content/financial/rental-yield-calculator.ts.
// Run: node tools/figures/rental-yield-calculator.mts
// Uses the calculator's own functions. All prices, rents, costs and mortgage
// payments are EXAMPLES chosen for illustration, not market figures.
import { grossYield, rentalYield, rentForYield, type RentalInput } from "../../src/formulas/rental-yield.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$", d = 0) => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), d);
const p = (x: number | null) => (x === null ? "n/a" : fmtNum(x, 2) + "%");
const base: RentalInput = { price: 250000, monthlyRent: 1250, yearlyCosts: 3000, emptyMonths: 0, cashInvested: 0, monthlyMortgage: 0 };

const show = (label: string, i: RentalInput, s = "$") => {
  const r = rentalYield(i);
  console.log(
    `${label}: price ${m(i.price, s)} rent ${m(i.monthlyRent, s)}/mo costs ${m(i.yearlyCosts, s)} empty ${i.emptyMonths} cash ${m(i.cashInvested, s)} mortgage ${m(i.monthlyMortgage, s)}/mo\n` +
      `   yearly rent ${m(r.yearlyRent, s)} | lost ${m(r.rentLost, s)} | collected ${m(r.rentCollected, s)} | net income ${m(r.netIncome, s)} | mortgage/yr ${m(r.yearlyMortgage, s)} | after mortgage ${m(r.cashFlow, s)} (${m(r.cashFlow / 12, s)}/mo)\n` +
      `   GROSS ${p(r.grossYield)} | NET ${p(r.netYield)} | CASH-ON-CASH ${p(r.cashOnCash)}`,
  );
  return r;
};

console.log("== Default");
show("default", base);
show("default, 1 empty month", { ...base, emptyMonths: 1 });
show("default, no costs", { ...base, yearlyCosts: 0 });

console.log("\n== Worked examples");
show("UK buy-to-let flat", { price: 220000, monthlyRent: 1100, yearlyCosts: 3600, emptyMonths: 1, cashInvested: 62000, monthlyMortgage: 650 }, "GBP ");
show("US single-family house", { price: 300000, monthlyRent: 2200, yearlyCosts: 7800, emptyMonths: 0.5, cashInvested: 70000, monthlyMortgage: 1300 }, "$");
show("EU apartment, bought outright", { price: 180000, monthlyRent: 850, yearlyCosts: 2400, emptyMonths: 0, cashInvested: 0, monthlyMortgage: 0 }, "EUR ");
show("EU apartment, cash = price", { price: 180000, monthlyRent: 850, yearlyCosts: 2400, emptyMonths: 0, cashInvested: 180000, monthlyMortgage: 0 }, "EUR ");

console.log("\n== Gross yield table at a price of 250,000");
for (let rent = 800; rent <= 2000; rent += 200) {
  console.log(`rent ${fmtNum(rent)}/mo = ${fmtNum(rent * 12)}/yr -> gross ${p(grossYield(rent, 250000))} | net with 3,000 costs ${p(rentalYield({ ...base, monthlyRent: rent }).netYield)}`);
}

console.log("\n== Monthly rent for a gross yield at 250,000 (reverse)");
for (const y of [4, 5, 6, 7, 8]) console.log(`${y}% -> ${fmtNum(rentForYield(y, 250000), 2)}/mo`);
