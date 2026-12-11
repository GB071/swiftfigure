// Figures for src/content/business/roi-calculator.ts.
// Run: node tools/figures/roi-calculator.mts
import { roi } from "../../src/formulas/business.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(Math.round(x));
const r = roi(10000, 18000, 5);
console.log(`== Worked example 10,000 -> 18,000 over 5 years: gain ${m(r.gain)} | ROI ${r.roi.toFixed(2)}% | multiplier ${r.multiplier} | CAGR ${r.cagr.toFixed(2)}%`);
console.log("== Same 100% total over different periods");
for (const y of [1, 3, 5, 10, 20]) console.log(`${y}y: ROI ${roi(10000, 20000, y).roi.toFixed(0)}% CAGR ${roi(10000, 20000, y).cagr.toFixed(2)}%`);
const loss = roi(10000, 7000, 1);
console.log(`== Loss: 10,000 -> 7,000: gain ${m(loss.gain)} ROI ${loss.roi.toFixed(0)}%`);
console.log("== Nominal vs real return (real = (1 + nominal) / (1 + inflation) - 1)");
for (const n of [12, 8, 6, 4]) console.log(`${n}% nominal, 6% inflation: real ${(((1 + n / 100) / 1.06 - 1) * 100).toFixed(2)}%`);
