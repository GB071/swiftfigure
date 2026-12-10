// Figures for src/content/business/runway-calculator.ts.
// Run: node tools/figures/runway-calculator.mts
// Uses the calculator's own functions. All businesses are EXAMPLES.
import { groupPeriods, horizonMonths, runOutDate, runway, yearsAndMonths, type RunwayInput } from "../../src/formulas/runway.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const iso = (d: Date) => d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
const TODAY = new Date(2027, 0, 1); // 1 January 2027, for the examples

const show = (label: string, i: RunwayInput, s = "$") => {
  const r = runway(i);
  const ym = r.runwayMonths !== null ? yearsAndMonths(r.runwayMonths) : null;
  console.log(
    `${label}: cash ${m(i.cash, s)}, expenses ${m(i.monthlyExpenses, s)}, revenue ${m(i.monthlyRevenue, s)}, growth rev ${i.revenueGrowth}% exp ${i.expenseGrowth}%\n` +
      `   gross burn ${m(r.grossBurn, s)} | net burn ${m(r.netBurn, s)} | status ${r.status}` +
      (r.runwayMonths !== null
        ? ` | RUNWAY ${fmtNum(r.runwayMonths, 2)} months (${ym!.years}y ${ym!.months}m) | runs out ${iso(runOutDate(TODAY, r.runwayMonths))} from 1 Jan 2027`
        : "") +
      (r.breakEvenMonth !== null ? ` | break-even month ${r.breakEvenMonth}` : "") +
      ` | lowest ${m(r.lowest.cash, s)} at month ${r.lowest.month}` +
      (r.shortfallToBreakEven !== null ? ` | shortfall to break-even ${m(r.shortfallToBreakEven, s)}` : ""),
  );
  return r;
};

const base: RunwayInput = { cash: 500000, monthlyExpenses: 60000, monthlyRevenue: 25000, revenueGrowth: 0, expenseGrowth: 0 };

console.log("== Default");
const d = show("default", base);
const { by, periods } = groupPeriods(d.months.slice(0, horizonMonths(d)));
console.log(`table by ${by}, ${periods.length} rows`);
for (const p of periods) console.log(`  ${p.label}: rev ${m(p.revenue)} exp ${m(p.expenses)} net ${m(p.netCashFlow)} cash ${m(p.cashEnd)}`);

console.log("\n== Worked examples");
show("pre-revenue", { cash: 250000, monthlyExpenses: 20000, monthlyRevenue: 0, revenueGrowth: 0, expenseGrowth: 0 });
show("UK small business", { cash: 120000, monthlyExpenses: 15000, monthlyRevenue: 9000, revenueGrowth: 0, expenseGrowth: 0 }, "GBP ");
show("growth 3% rev", { ...base, revenueGrowth: 3 });
show("growth 5% rev", { ...base, revenueGrowth: 5 });
show("growth 8% rev", { ...base, revenueGrowth: 8 });
const g = show("growth 8% rev, 2% exp", { ...base, revenueGrowth: 8, expenseGrowth: 2 });
show("growth 10% rev, 2% exp", { ...base, revenueGrowth: 10, expenseGrowth: 2 });
show("expenses grow 3%, no rev growth", { ...base, expenseGrowth: 3 });
show("profitable", { cash: 80000, monthlyExpenses: 30000, monthlyRevenue: 34000, revenueGrowth: 0, expenseGrowth: 0 });

console.log("\n== 8% rev / 2% exp, by month (first 24)");
for (const x of g.months.slice(0, 24)) console.log(`  ${x.month}: rev ${m(x.revenue)} exp ${m(x.expenses)} net ${m(x.netCashFlow)} cash ${m(x.cashEnd)}`);

console.log("\n== Runway at other net burns, cash $500,000");
for (const burn of [20000, 25000, 35000, 50000, 75000, 100000]) {
  const r = runway({ cash: 500000, monthlyExpenses: burn, monthlyRevenue: 0, revenueGrowth: 0, expenseGrowth: 0 });
  console.log(`  net burn ${m(burn)}: ${fmtNum(r.runwayMonths!, 1)} months`);
}

console.log("\n== Cutting costs on the default: expenses down by");
for (const cut of [0, 5000, 10000, 15000]) {
  const r = runway({ ...base, monthlyExpenses: 60000 - cut });
  console.log(`  ${m(cut)}: net burn ${m(r.netBurn)} runway ${fmtNum(r.runwayMonths!, 1)} months`);
}
