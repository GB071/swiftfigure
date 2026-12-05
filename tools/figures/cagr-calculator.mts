// Figures for src/content/financial/cagr-calculator.ts.
// Run: node tools/figures/cagr-calculator.mts
// Uses the calculator's own functions. All values are examples.
import {
  applyReturns,
  averageReturn,
  cagr,
  cagrRate,
  cagrSchedule,
  rateForMultiple,
  type CagrInput,
} from "../../src/formulas/cagr.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const pct = (x: number, d = 2) => fmtNum(x * 100, d) + "%";
const show = (label: string, i: CagrInput, s = "$") => {
  const r = cagr(i);
  console.log(
    `${label}: ${m(i.start, s)} -> ${m(i.end, s)} over ${i.years} years | CAGR ${pct(r.rate)} | total ${pct(r.totalGrowth)} | multiple ${fmtNum(r.multiple, 2)}x | gain ${m(r.gain, s)}`,
  );
  return r;
};
const table = (i: CagrInput, s = "$") => {
  for (const row of cagrSchedule(i))
    console.log(`  year ${row.year}: ${m(row.value, s)} | change ${m(row.change, s)} | total ${pct(row.totalGrowth)}`);
};

console.log("== Default");
const d = { start: 10000, end: 18000, years: 5 };
show("default", d);
table(d);
console.log(`ratio 1.8, 1/5 = 0.2, 1.8^0.2 = ${fmtNum(Math.pow(1.8, 0.2), 6)}`);

console.log("\n== Worked examples");
const biz = { start: 250000, end: 420000, years: 4 };
show("UK business revenue", biz, "GBP ");
table(biz, "GBP ");
const fall = { start: 20000, end: 15000, years: 3 };
show("EU fall", fall, "EUR ");
table(fall, "EUR ");
const frac = { start: 5000, end: 6000, years: 2.5 };
show("fractional years", frac);
table(frac);

console.log("\n== Doubling: CAGR needed vs rule of 72");
for (const n of [2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30])
  console.log(`double in ${n} years: CAGR ${pct(rateForMultiple(2, n))} | rule of 72: ${fmtNum(72 / n, 2)}% | triple: ${pct(rateForMultiple(3, n))}`);

console.log("\n== CAGR vs average annual return");
const rets = [0.6, -0.3, 0.2];
const endV = applyReturns(10000, rets);
console.log(`returns ${rets.map((r) => pct(r, 0)).join(", ")} on $10,000`);
let v = 10000;
for (const r of rets) {
  v = v * (1 + r);
  console.log(`  after ${pct(r, 0)}: ${m(v)}`);
}
console.log(`end ${m(endV)} | average ${pct(averageReturn(rets))} | CAGR ${pct(cagrRate(10000, endV, 3))}`);
console.log(`at the average for 3 years: ${m(10000 * Math.pow(1 + averageReturn(rets), 3))}`);
const rets2 = [0.5, -0.5];
const end2 = applyReturns(10000, rets2);
console.log(`+50% then -50%: end ${m(end2)} | average ${pct(averageReturn(rets2))} | CAGR ${pct(cagrRate(10000, end2, 2))}`);
