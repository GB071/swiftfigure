// Figures for src/content/business/break-even-calculator.ts.
// Run: node tools/figures/break-even-calculator.mts
// Uses the calculator's own functions. All costs and prices are EXAMPLES.
import { breakEven, profitAt, salesSteps, wholeUnits, type BreakEvenInput } from "../../src/formulas/break-even.ts";
import { fmtNum } from "../../src/lib/format.ts";

const show = (label: string, i: BreakEvenInput, s = "$") => {
  const m = (x: number) => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
  const r = breakEven(i);
  console.log(`\n${label}: fixed ${m(i.fixedCosts)}, price ${m(i.price)}, variable ${m(i.variableCost)}`);
  console.log(`  margin ${m(r.margin)} | ratio ${fmtNum(r.marginRatio, 2)}% | break-even ${fmtNum(r.exactUnits, 2)} exact -> ${fmtNum(r.units)} units | revenue ${m(r.revenue)}`);
  if (r.target) console.log(`  target ${m(i.targetProfit)}: ${fmtNum(r.target.exactUnits, 2)} exact -> ${fmtNum(r.target.units)} units | revenue ${m(r.target.revenue)}`);
  if (r.expected)
    console.log(
      `  expected ${fmtNum(r.expected.units)}: revenue ${m(r.expected.revenue)} | profit ${m(r.expected.profit)} | safety ${fmtNum(r.expected.safetyUnits, 2)} units = ${fmtNum(r.expected.safetyPercent, 1)}%`,
    );
  return { r, m };
};

const table = (i: BreakEvenInput, s = "$", extra = 0) => {
  const { r, m } = show("  table for", i, s);
  for (const u of salesSteps(r.exactUnits, extra)) {
    console.log(`  ${fmtNum(u)} units | revenue ${m(u * i.price)} | costs ${m(i.fixedCosts + u * i.variableCost)} | profit ${m(profitAt(i, u))}`);
  }
};

console.log("== Rounding guard");
console.log(`300 / (3 - 2.7) = ${300 / (3 - 2.7)} -> ${wholeUnits(300 / (3 - 2.7))}`);

console.log("\n== Default");
const def: BreakEvenInput = { fixedCosts: 3000, price: 25, variableCost: 11, targetProfit: 0, expectedUnits: 0 };
show("default", def);
table(def);

console.log("\n== Coffee cart (US, $)");
const cart: BreakEvenInput = { fixedCosts: 2400, price: 4.5, variableCost: 1.3, targetProfit: 3000, expectedUnits: 0 };
const c = show("coffee cart", cart);
console.log(`  per day over 30 days: break-even ${fmtNum(c.r.exactUnits / 30, 2)} cups, target ${fmtNum(c.r.target!.exactUnits / 30, 2)} cups`);
show("coffee at $5.00", { ...cart, price: 5 });
show("coffee at $4.00", { ...cart, price: 4 });
table({ ...cart, targetProfit: 0 });

console.log("\n== Online shop (UK, GBP)");
show("online shop", { fixedCosts: 1800, price: 35, variableCost: 14, targetProfit: 0, expectedUnits: 120 }, "GBP ");
show("online shop, 70 orders", { fixedCosts: 1800, price: 35, variableCost: 14, targetProfit: 0, expectedUnits: 70 }, "GBP ");

console.log("\n== Workshop (EU, EUR)");
show("workshop", { fixedCosts: 6500, price: 180, variableCost: 95, targetProfit: 2000, expectedUnits: 0 }, "EUR ");
show("workshop, rent up 500", { fixedCosts: 7000, price: 180, variableCost: 95, targetProfit: 0, expectedUnits: 0 }, "EUR ");

console.log("\n== Price below variable cost");
show("price 10, cost 12", { fixedCosts: 1000, price: 10, variableCost: 12, targetProfit: 0, expectedUnits: 0 });
console.log(`  profit at 100 units ${profitAt({ fixedCosts: 1000, price: 10, variableCost: 12 }, 100)}`);
