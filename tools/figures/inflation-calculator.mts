// Figures for src/content/financial/inflation-calculator.ts.
// Run: node tools/figures/inflation-calculator.mts
// Uses the calculator's own functions; money to 2 decimals, percentages to 2.
import {
  cumulativeInflationPct,
  futureCost,
  inflationSchedule,
  purchasingPower,
  purchasingPowerLostPct,
  yearsToDouble,
} from "../../src/formulas/inflation.ts";
import { fmtNum } from "../../src/lib/format.ts";
import { lumpSumFV } from "../../src/formulas/investment.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const p = (x: number) => fmtNum(x, 2) + "%";
const show = (label: string, A: number, r: number, n: number, s = "$") =>
  console.log(
    `${label}: ${m(A, s)} at ${r}% for ${n}y -> future cost ${m(futureCost(A, r, n), s)} | purchasing power ${m(purchasingPower(A, r, n), s)} | rise ${p(cumulativeInflationPct(r, n))} | lost ${p(purchasingPowerLostPct(r, n))}`,
  );

console.log("== Defaults");
show("default", 1000, 3, 10);

console.log("\n== Default year-by-year table");
for (const row of inflationSchedule(1000, 3, 10))
  console.log(`year ${row.year}: cost ${m(row.futureCost)} | power ${m(row.purchasingPower)} | rise ${p(row.cumulativePct)}`);

console.log("\n== $100 after 10, 20, 30 years at 2-6%");
for (const r of [2, 3, 4, 5, 6])
  console.log(
    `${r}%: cost 10y ${m(futureCost(100, r, 10))} 20y ${m(futureCost(100, r, 20))} 30y ${m(futureCost(100, r, 30))} | power 10y ${m(purchasingPower(100, r, 10))} 20y ${m(purchasingPower(100, r, 20))} 30y ${m(purchasingPower(100, r, 30))}`,
  );

console.log("\n== Years to double prices (and halve purchasing power)");
for (const r of [1, 2, 3, 4, 5, 6, 8, 10]) console.log(`${r}%: ${fmtNum(yearsToDouble(r), 1)} years; rule of 72 says ${fmtNum(72 / r, 1)}`);

console.log("\n== Worked examples");
show("college fund", 25000, 4, 15);
show("retirement income", 40000, 2.5, 25);
show("UK pounds", 500, 2, 5, "GBP ");
show("euro", 1000, 2, 20, "EUR ");
console.log(`2% for 20 years not 40%: rise ${p(cumulativeInflationPct(2, 20))}`);
console.log(`savings at 4% interest vs 3% inflation, 10y: nominal ${m(lumpSumFV(1000, 4, 10))}, in today's money ${m(purchasingPower(lumpSumFV(1000, 4, 10), 3, 10))}, real gain ${m(purchasingPower(lumpSumFV(1000, 4, 10), 3, 10) - 1000)}`);
show("zero inflation", 1000, 0, 10);
show("deflation -1%", 1000, -1, 10);
