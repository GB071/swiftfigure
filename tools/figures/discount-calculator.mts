// Figures for src/content/business/discount-calculator.ts.
// Run: node tools/figures/discount-calculator.mts
// Uses the calculator's own functions and rounds the way it displays
// (money to 2 decimals, effective discount via +toFixed(2)).
import { applyDiscounts, combinedDiscountPct } from "../../src/formulas/discount.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(x, 2);
const pct = (x: number) => `${+x.toFixed(2)}%`;
const show = (label: string, P: number, d1: number, d2 = 0, t = 0) => {
  const r = applyDiscounts(P, d1, d2, t);
  console.log(
    `${label}: P=${m(P)} d1=${d1}% d2=${d2}% tax=${t}% -> afterFirst ${m(r.afterFirst)} | beforeTax ${m(r.beforeTax)} | tax ${m(r.tax)} | final ${m(r.finalPrice)} | saved ${m(r.saved)} | effective ${pct(r.effectivePct)}`,
  );
};

console.log("== Defaults");
show("default", 80, 25);
show("default + extra", 80, 25, 10);
show("default + extra + tax", 80, 25, 10, 8);

console.log("\n== $100 at common discounts");
for (const d of [5, 10, 15, 20, 25, 30, 40, 50, 60, 70]) show(`${d}%`, 100, d);

console.log("\n== Stacked discounts (combined single-discount equivalent)");
for (const [a, b] of [[10, 10], [20, 10], [20, 20], [25, 15], [30, 20], [40, 25], [50, 20], [50, 50]])
  console.log(`${a}% then ${b}%: combined ${pct(combinedDiscountPct(a, b))} (naive sum ${a + b}%)`);
show("stack 20 then 10 on 150", 150, 20, 10);
show("single 30 on 150", 150, 30);
show("order swap 10 then 20 on 150", 150, 10, 20);
show("50 then 50 on 60", 60, 50, 50);

console.log("\n== Sales tax / VAT examples");
show("US jacket", 250, 30, 0, 8.25);
show("US jacket no tax", 250, 30);
const taxFirst = 250 * 1.0825 * 0.7;
console.log(`tax first then discount: ${m(taxFirst)}`);
show("UK net example 20% VAT", 400, 15, 0, 20);
show("EU 21% VAT", 120, 25, 10, 21);

console.log("\n== Worked: $1,200 laptop 15% + extra 5% + 6% tax");
show("laptop", 1200, 15, 5, 6);
show("laptop no extra", 1200, 15, 0, 6);

console.log("\n== Edge cases");
show("0%", 49.99, 0);
show("100%", 49.99, 100);
show("100% with tax", 49.99, 100, 0, 8);

console.log("\n== Figures quoted in prose");
const lap = applyDiscounts(1200, 15, 5, 6), lapNo = applyDiscounts(1200, 15, 0, 6);
console.log(`coupon saving pre-tax ${m(lap.afterFirst - lap.beforeTax)} vs 5% of original ${m(1200 * 0.05)}; at the till ${m(lapNo.finalPrice - lap.finalPrice)}`);
console.log(`$60 item: 20% off ${m(applyDiscounts(60, 20).beforeTax)}, 25% off ${m(applyDiscounts(60, 25).beforeTax)}, 10% saving ${m(applyDiscounts(60, 10).saved)}`);
console.log(`break-even for $20 off vs 15% off: ${m(20 / 0.15)}`);
console.log(`reverse: 60 / 0.75 = ${60 / 0.75}; check ${m(applyDiscounts(80, 25).beforeTax)}`);
