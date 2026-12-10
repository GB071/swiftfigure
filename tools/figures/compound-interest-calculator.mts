// Figures for src/content/financial/compound-interest-calculator.ts.
// Uses the page's own formula; rounding matches the calculator display.
import { compoundInterest, compoundSchedule, compoundWithDividends } from "../../src/formulas/savings.ts";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const c = (mode: "lumpsum" | "both", p: number, mo: number, rate: number, years: number, freq: number) => {
  const { total, deposited, interest } = compoundInterest(mode, p, mo, rate, years, freq);
  return { total: f(total), deposited: f(deposited), interest: f(interest) };
};

console.log("Default: $10,000, 8%, 10y, quarterly", c("lumpsum", 10000, 0, 8, 10, 4));
console.log("\nFrequency table $10,000 at 5% for 10y");
for (const n of [1, 2, 4, 12, 365]) console.log(n, c("lumpsum", 10000, 0, 5, 10, n));
console.log("\nTime table $10,000 at 5% monthly");
for (const y of [1, 5, 10, 20, 30]) {
  const r = c("lumpsum", 10000, 0, 5, y, 12);
  const simple = 10000 * 0.05 * y;
  console.log(y, r, "simple interest:", f(simple), "simple total:", f(10000 + simple));
}
console.log("\nWorked example: $5,000 at 6% monthly for 3y", c("lumpsum", 5000, 0, 6, 3, 12));
console.log("\nBoth mode: $10,000 + $200/mo at 5% monthly 20y", c("both", 10000, 200, 5, 20, 12));
console.log("Lump only same:", c("lumpsum", 10000, 0, 5, 20, 12));
console.log("\nRule of 72 check, yearly compounding, $10,000:");
for (const r of [3, 6, 8, 9, 12]) {
  const yrs = 72 / r;
  const x = compoundInterest("lumpsum", 10000, 0, r, yrs, 1).total / 10000;
  console.log(`rate ${r}% -> 72/r = ${yrs} years, multiple after that many years = ${x.toFixed(3)}`);
}
console.log("\nEffective annual rate of 5% at each frequency (1-year growth on $10,000):");
for (const n of [1, 2, 4, 12, 365]) {
  const t = compoundInterest("lumpsum", 10000, 0, 5, 1, n).total;
  console.log(n, ((t / 10000 - 1) * 100).toFixed(3) + "%", f(t));
}
console.log("\n(1.005)^36 =", Math.pow(1.005, 36).toFixed(5));
const t = (n: number) => compoundInterest("lumpsum", 10000, 0, 5, 10, n).total;
console.log("Daily minus yearly (10y, 5%):", f(t(365) - t(1)), " monthly minus yearly:", f(t(12) - t(1)), " daily minus monthly:", f(t(365) - t(12)));
const ci30 = compoundInterest("lumpsum", 10000, 0, 5, 30, 12).interest;
console.log("30y compound interest / simple interest:", (ci30 / 15000).toFixed(2));
const both = compoundInterest("both", 10000, 200, 5, 20, 12);
console.log("Both mode: contributions part = total - lump-only:", f(both.total - compoundInterest("lumpsum", 10000, 0, 5, 20, 12).total), " monthly deposits total:", f(200 * 240));
console.log("Default effective annual rate 8% quarterly:", ((Math.pow(1.02, 4) - 1) * 100).toFixed(2) + "%");
const at = (y: number) => compoundInterest("lumpsum", 10000, 0, 5, y, 12).total;
console.log("Interest in years 21-30:", f(at(30) - at(20)), " years 1-10:", f(at(10) - 10000), " year-1 compound minus simple:", f(at(1) - 10500));

// Dividend reinvestment section (compoundWithDividends, as the calculator).
const div = (dividendPct: number, reinvest: boolean) =>
  compoundWithDividends({ mode: "lumpsum", principal: 10000, monthly: 0, ratePct: 5, years: 20, freq: 12, dividendPct, reinvest });
const re = div(3, true), out = div(3, false), none = div(0, true);
console.log("\nDividends: $10,000, 5% growth, 3% dividend yield, monthly, 20y");
console.log("Reinvested: total", f(re.total), "growth", f(re.interest));
console.log("Paid out: balance", f(out.total), "growth", f(out.interest), "dividends received", f(out.dividends), "balance + dividends", f(out.total + out.dividends));
console.log("No dividends:", f(none.total));
console.log("Reinvested minus (balance + cash dividends):", f(re.total - out.total - out.dividends));
const sch = compoundSchedule({ mode: "lumpsum", principal: 10000, monthly: 0, ratePct: 5, years: 20, freq: 12, dividendPct: 3, reinvest: false });
console.log("Paid-out dividends in year 1:", f(sch[0].dividends), " year 20:", f(sch[19].dividends));
