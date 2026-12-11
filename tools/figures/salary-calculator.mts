// Figures for src/content/financial/salary-calculator.ts.
// Run: node tools/figures/salary-calculator.mts
import { salaryBreakdown } from "../../src/formulas/business.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(Math.round(x));
const s = salaryBreakdown(45, "hour", 40, 52);
console.log(`== $45/hour, 40 h, 52 wk: annual ${m(s.annual)} | month ${m(s.perMonth)} (exact ${s.perMonth}) | week ${m(s.perWeek)} | day (week / 5) ${m(s.perDay)} | perHour ${s.perHour}`);
const q = salaryBreakdown(25, "hour", 40, 52);
console.log(`== $25/hour quick check: annual ${m(q.annual)}`);
console.log("== Hours per year table");
for (const [h, w] of [[40, 52], [40, 48], [37.5, 52], [20, 52], [48, 52]]) console.log(`${h} x ${w} = ${fmtNum(h * w)}`);
