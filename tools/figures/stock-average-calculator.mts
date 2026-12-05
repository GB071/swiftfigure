// Figures for src/content/financial/stock-average-calculator.ts.
// Run: node tools/figures/stock-average-calculator.mts
// Uses the calculator's own functions. All prices are EXAMPLES.
import { averageAfter, stockAverage, type Purchase } from "../../src/formulas/stock-average.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const show = (label: string, purchases: Purchase[], currentPrice = 0, s = "$") => {
  const r = stockAverage({ purchases, currentPrice });
  const buys = purchases.map((p) => `${p.shares} @ ${m(p.price, s)} = ${m(p.shares * p.price, s)}`).join(" + ");
  let line = `${label}: ${buys} -> shares ${fmtNum(r.totalShares, 4)} | cost ${m(r.totalCost, s)} | AVERAGE ${m(r.average, s)} (4dp ${fmtNum(r.average, 4)})`;
  if (currentPrice > 0) line += ` | at ${m(currentPrice, s)}: value ${m(r.currentValue, s)} | gain ${m(r.gain, s)} (${fmtNum(r.gainPct, 2)}%)`;
  console.log(line);
  return r;
};

console.log("== Defaults");
show("default", [{ shares: 100, price: 50 }, { shares: 50, price: 40 }]);
show("default, current 45", [{ shares: 100, price: 50 }, { shares: 50, price: 40 }], 45);
show("default, current 48", [{ shares: 100, price: 50 }, { shares: 50, price: 40 }], 48);

console.log("\n== Simple (unweighted) average of the default prices vs weighted");
console.log(`(50 + 40) / 2 = ${m((50 + 40) / 2)}`);

console.log("\n== Worked examples");
show("US three buys", [{ shares: 20, price: 180 }, { shares: 15, price: 150 }, { shares: 25, price: 120 }]);
show("US three buys, current 140", [{ shares: 20, price: 180 }, { shares: 15, price: 150 }, { shares: 25, price: 120 }], 140);
show("UK fund GBP", [{ shares: 200, price: 4.5 }, { shares: 300, price: 3.8 }], 0, "GBP ");
show("UK fund GBP, current 4.20", [{ shares: 200, price: 4.5 }, { shares: 300, price: 3.8 }], 4.2, "GBP ");
show("EU ETF EUR fractional", [{ shares: 10.5, price: 95 }, { shares: 12.25, price: 82 }, { shares: 4, price: 101.5 }], 0, "EUR ");
show("EU ETF EUR fractional, current 95", [{ shares: 10.5, price: 95 }, { shares: 12.25, price: 82 }, { shares: 4, price: 101.5 }], 95, "EUR ");

console.log("\n== Averaging down: 100 shares at $50, price falls to $30");
const before = stockAverage({ purchases: [{ shares: 100, price: 50 }], currentPrice: 30 });
console.log(`before: avg ${m(before.average)} | at $30 loss ${m(before.gain)} (${fmtNum(before.gainPct, 2)}%) | needs ${fmtNum((before.average / 30 - 1) * 100, 2)}% rise to break even`);
const after = show("after buying 100 more at $30", [{ shares: 100, price: 50 }, { shares: 100, price: 30 }], 30);
console.log(`after: break-even ${m(after.average)} needs ${fmtNum((after.average / 30 - 1) * 100, 2)}% rise from $30`);
show("after, at $40", [{ shares: 100, price: 50 }, { shares: 100, price: 30 }], 40);
show("before only, at $40", [{ shares: 100, price: 50 }], 40);
show("after, at $25", [{ shares: 100, price: 50 }, { shares: 100, price: 30 }], 25);
show("before only, at $25", [{ shares: 100, price: 50 }], 25);

console.log("\n== Table: 100 shares at $50 average, then N more at $30 / $40");
for (const n of [0, 25, 50, 100, 200, 300, 500]) {
  console.log(`N=${n}: at $40 avg ${m(averageAfter(100, 50, n, 40))} | at $30 avg ${m(averageAfter(100, 50, n, 30))}`);
}
