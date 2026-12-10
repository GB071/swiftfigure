// Figures for src/content/financial/australia-take-home-pay-calculator.ts.
// Run: node tools/figures/australia-take-home-pay-calculator.mts
// Uses the calculator's own functions (src/formulas/au-tax.ts), income year 2026-27.
import { auIncomeTax, auTakeHome, lowIncomeOffset, medicareLevy, mlsRate, salaryFromPackage } from "../../src/formulas/au-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => "A$" + fmtNum(x, d);
const p = (x: number) => `${+x.toFixed(1)}%`;

const run = (amount: number, includesSuper = false, surcharge = false) => auTakeHome({ amount, includesSuper, surcharge });
const show = (label: string, amount: number, includesSuper = false, surcharge = false) => {
  const r = run(amount, includesSuper, surcharge);
  console.log(
    `${label}: salary ${m(r.salary, 2)} | tax before offset ${m(r.taxBeforeOffsets, 2)} | LITO ${m(r.offset, 2)} | income tax ${m(r.incomeTax, 2)} | Medicare ${m(r.medicare, 2)} | MLS ${m(r.surcharge, 2)} | total ${m(r.totalTax, 2)} | net ${m(r.takeHome, 2)} (month ${m(r.takeHome / 12, 2)}, fortnight ${m(r.takeHome / 26, 2)}, week ${m(r.takeHome / 52, 2)}) | super ${m(r.super, 2)} | package ${m(r.pkg, 2)} | eff ${p(r.effectiveRate)} | marginal ${p(r.marginalRate)}`,
  );
  return r;
};

console.log("== Default (80,000, excludes super, no surcharge)");
show("default", 80000);

console.log("\n== Bracket checkpoints (tax before offsets)");
for (const t of [18200, 45000, 135000, 190000]) console.log(`${m(t)}: ${m(auIncomeTax(t), 2)}`);

console.log("\n== LITO and Medicare checkpoints");
for (const t of [20000, 22867, 30000, 37500, 40000, 45000, 55000, 66667]) console.log(`${m(t)}: LITO ${m(lowIncomeOffset(t), 2)} | Medicare ${m(medicareLevy(t), 2)}`);
console.log(`Income where tax before offsets equals 700: ${m(18200 + 700 / 0.15, 2)}`);

console.log("\n== Table (excludes super, no surcharge)");
for (const g of [30000, 45000, 60000, 80000, 100000, 120000, 150000, 200000, 250000]) {
  const r = run(g);
  console.log(`${m(g)}: income tax ${m(r.incomeTax)} | Medicare ${m(r.medicare)} | net year ${m(r.takeHome)} | month ${m(r.takeHome / 12)} | fortnight ${m(r.takeHome / 26)} | super ${m(r.super)} | eff ${p(r.effectiveRate)} | marg ${p(r.marginalRate)}`);
}

console.log("\n== Worked example: package 100,000 including super");
show("package 100k", 100000, true);
console.log(`  salary from package ${m(salaryFromPackage(100000), 2)}`);
show("salary 100k excl super", 100000);

console.log("\n== Low income: 40,000");
show("40k", 40000);

console.log("\n== Surcharge examples");
for (const g of [100000, 110000, 130000, 170000]) {
  const a = run(g), b = run(g, false, true);
  console.log(`${m(g)}: rate ${mlsRate(g)}% | MLS ${m(b.surcharge, 2)} | net with ${m(b.takeHome, 2)} vs without ${m(a.takeHome, 2)}`);
}
show("110k no cover", 110000, false, true);

console.log("\n== Marginal rates");
for (const g of [15000, 21000, 25000, 30000, 40000, 50000, 70000, 140000, 200000]) console.log(`${m(g)}: ${p(run(g).marginalRate)}`);

console.log("\n== High earner (super cap)");
show("300k", 300000);
show("300k package", 300000, true);
