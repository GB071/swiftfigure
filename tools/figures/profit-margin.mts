// Figures for src/content/business/profit-margin.ts.
// Run: node tools/figures/profit-margin.mts
import { profitMargin } from "../../src/formulas/business.ts";

const m = (x: number) => "$" + x.toFixed(2);
const show = (c: number, p: number) => {
  const r = profitMargin(c, p);
  return `cost ${m(c)} price ${m(p)}: profit ${m(r.profit)} | margin ${r.margin.toFixed(2)}% | markup ${r.markup.toFixed(2)}%`;
};
console.log("== Worked example"); console.log(show(100, 150));
console.log("== Markup -> margin, cost 100");
for (const mu of [10, 20, 25, 100 / 3, 50, 200 / 3, 100, 150, 300]) {
  const price = 100 * (1 + mu / 100);
  const r = profitMargin(100, price);
  console.log(`markup ${r.markup.toFixed(1)}% margin ${r.margin.toFixed(1)}% price ${m(price)}`);
}
console.log("== Classic error"); console.log(show(100, 100 / 0.6)); console.log(show(100, 140));
console.log("== Discount table, cost 100 price 150");
const base = profitMargin(100, 150).profit;
for (const d of [0, 5, 10, 20, 30, 100 / 3]) {
  const price = 150 * (1 - d / 100);
  const r = profitMargin(100, price);
  console.log(`disc ${d.toFixed(1)}% price ${m(price)} profit ${m(r.profit)} margin ${r.margin.toFixed(1)}% lost ${((1 - r.profit / base) * 100).toFixed(0)}%`);
}
const p10 = profitMargin(100, 135).profit;
console.log(`extra volume for 10% discount: ${((base / p10 - 1) * 100).toFixed(1)}%`);
console.log(`5% price rise: profit ${m(profitMargin(100, 157.5).profit)} (+${((profitMargin(100, 157.5).profit / base - 1) * 100).toFixed(0)}%)`);
console.log(show(10, 100));
console.log(show(100, 150).replace("cost", "50 profit on 150 sale:"));
