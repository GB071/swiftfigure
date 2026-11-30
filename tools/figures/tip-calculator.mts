// Figures for src/content/business/tip-calculator.ts.
// Run: node tools/figures/tip-calculator.mts
import { tipSplit } from "../../src/formulas/business.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(x, 2);
const show = (b: number, t: number, p: number) => {
  const r = tipSplit(b, t, p);
  return `bill ${m(b)} tip ${t}% people ${p}: tip ${m(r.tip)} | total ${m(r.total)} | each ${m(r.each)} (raw ${r.each})`;
};
console.log("== Worked example"); console.log(show(120, 18, 4));
console.log("== Reference table");
for (const b of [25, 50, 75, 100, 150, 200]) console.log(`${m(b)}: ` + [10, 15, 18, 20].map((t) => m(tipSplit(b, t, 1).tip)).join(" | "));
console.log("== Mental arithmetic on $120");
for (const t of [5, 10, 15, 20]) console.log(`${t}%: ${m(tipSplit(120, t, 1).tip)}`);
console.log("== Awkward remainder"); console.log(show(86.5, 18, 3));
