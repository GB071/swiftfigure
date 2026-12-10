// Figures for src/content/business/freelance-rate.ts.
// Run: node tools/figures/freelance-rate.mts
import { freelanceRate, freelanceSalary } from "../../src/formulas/business.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => "$" + fmtNum(Math.round(x));
const m2 = (x: number) => "$" + fmtNum(x, 2);
const r = freelanceRate(75000, 12000, 25, 46, 25);
console.log("== Worked example: take-home 75,000, expenses 12,000, tax 25%, 46 weeks x 25 h");
console.log(`gross ${m(r.gross)} (exact ${r.gross}) | billable hours ${fmtNum(r.billableHours)} | rate ${m2(r.rate)} (~${m(r.rate)}) | day ${m2(r.daily)} (~${m(r.daily)}) | project ${m(r.project)}`);
const naive = freelanceRate(75000, 0, 0, 52, 40);
console.log(`naive 75,000 / 2,080 = ${m2(naive.rate)} (~${m(naive.rate)}); ratio correct/naive ${(r.rate / naive.rate).toFixed(2)}`);

// Rate to salary mode (reverse).
const s = freelanceSalary(550, "day", 180, 9000);
console.log("== Reverse: day rate 550, 180 billable days, costs 9,000");
console.log(`revenue ${m(s.revenue)} | salary before tax ${m(s.salary)} | monthly ${m2(s.monthly)} | hourly ${m2(s.hourly)} | hours ${fmtNum(s.billableHours)}`);
const back = freelanceRate(s.salary, 9000, 0, s.billableHours, 1);
console.log(`round trip: freelanceRate(${m(s.salary)}, 9,000, 0%, ${fmtNum(s.billableHours)} h) = ${m2(back.rate)}/h, day ${m2(back.daily)}`);
const sh = freelanceSalary(70, "hour", 1300, 6000);
console.log(`== Reverse: 70/h, 1,300 h, costs 6,000: revenue ${m(sh.revenue)} | salary ${m(sh.salary)} | day ${m2(sh.daily)}`);
