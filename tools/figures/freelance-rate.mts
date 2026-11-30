// Figures for src/content/business/freelance-rate.ts.
// Run: node tools/figures/freelance-rate.mts
import { freelanceRate } from "../../src/formulas/business.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(Math.round(x));
const m2 = (x: number) => "$" + fmtNum(x, 2);
const r = freelanceRate(75000, 12000, 25, 46, 25);
console.log("== Worked example: take-home 75,000, expenses 12,000, tax 25%, 46 weeks x 25 h");
console.log(`gross ${m(r.gross)} (exact ${r.gross}) | billable hours ${fmtNum(r.billableHours)} | rate ${m2(r.rate)} (~${m(r.rate)}) | day ${m2(r.daily)} (~${m(r.daily)}) | project ${m(r.project)}`);
const naive = freelanceRate(75000, 0, 0, 52, 40);
console.log(`naive 75,000 / 2,080 = ${m2(naive.rate)} (~${m(naive.rate)}); ratio correct/naive ${(r.rate / naive.rate).toFixed(2)}`);
