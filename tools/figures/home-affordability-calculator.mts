// Figures for src/content/financial/home-affordability-calculator.ts.
// Run: node tools/figures/home-affordability-calculator.mts
// Uses the calculator's own functions. Rates, property tax, insurance and PMI
// are EXAMPLES, not market figures. 28% / 36% is a rule of thumb.
import { affordability, housingCost, RATE_STEPS, type AffordInput } from "../../src/formulas/home-affordability.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 2) => "$" + fmtNum(x, d);
const base: AffordInput = {
  income: 90000,
  debts: 500,
  down: 40000,
  ratePct: 6.5,
  years: 30,
  taxMode: "percent",
  taxValue: 1,
  insuranceAnnual: 1500,
  hoaMonthly: 0,
  pmiPct: 0.5,
  frontPct: 28,
  backPct: 36,
};

function show(label: string, i: AffordInput) {
  const r = affordability(i);
  const c = r.cost;
  console.log(`\n== ${label}`);
  console.log(
    `income ${m(i.income, 0)}/yr (${m(r.monthlyIncome)}/mo) | debts ${m(i.debts)} | down ${m(i.down, 0)} | ${i.ratePct}% ${i.years} yr | tax ${i.taxValue}${i.taxMode === "percent" ? "%" : "$"} | ins ${m(i.insuranceAnnual, 0)}/yr | HOA ${m(i.hoaMonthly)} | PMI ${i.pmiPct}% | limits ${i.frontPct}/${i.backPct}`,
  );
  console.log(`front limit ${m(r.frontLimit)} | back limit after debts ${m(r.backLimit)} | budget ${m(r.budget)} | binding ${r.binding} | none ${r.none} | pmiStep ${r.pmiStep}`);
  console.log(`MAX PRICE ${m(r.maxPrice, 0)} | loan ${m(c.loan, 0)} | down used ${m(r.downUsed, 0)} = ${fmtNum(r.downPct, 1)}%`);
  console.log(`P&I ${m(c.principalInterest)} | tax ${m(c.tax)} | ins ${m(c.insurance)} | HOA ${m(c.hoa)} | PMI ${m(c.pmi)} | TOTAL ${m(c.total)}`);
  console.log(`front DTI ${fmtNum(r.frontDti, 1)}% | back DTI ${fmtNum(r.backDti, 1)}% (total debts ${m(c.total + i.debts)})`);
  return r;
}

function rates(i: AffordInput) {
  console.log("rate table:");
  for (const s of RATE_STEPS) {
    const rate = i.ratePct + s;
    if (rate < 0) continue;
    const r = affordability({ ...i, ratePct: rate });
    console.log(`  ${fmtNum(rate, 2)}%: price ${m(r.maxPrice, 0)} | loan ${m(r.cost.loan, 0)} | payment ${m(r.cost.total)}`);
  }
}

const d = show("Default", base);
rates(base);

console.log("\nCheck: housing cost at the max price and $1 more");
console.log(`at ${m(d.maxPrice, 0)}: ${m(housingCost(base, d.maxPrice).total, 4)} | at +1: ${m(housingCost(base, d.maxPrice + 1).total, 4)} | budget ${m(d.budget, 4)}`);

show("Heavier debts $900 (back-end binds)", { ...base, debts: 900 });
show("No other debts", { ...base, debts: 0 });
show("Couple $150k, debts $1,200, down $80k, HOA $250, tax 1.2%", { ...base, income: 150000, debts: 1200, down: 80000, hoaMonthly: 250, taxValue: 1.2 });
show("Default on a 15-year term", { ...base, years: 15 });
show("Default with PMI set to 0", { ...base, pmiPct: 0 });
show("PMI step: down 65k", { ...base, down: 65000 });
show("Down 75k (over 20%, no PMI)", { ...base, down: 75000 });
show("Down 60k", { ...base, down: 60000 });
show("Debts too high: $2,800", { ...base, debts: 2800 });
show("Property tax as $4,000 a year", { ...base, taxMode: "amount", taxValue: 4000 });

console.log("\n== CFPB example check: $2,000 debts / $6,000 income");
console.log(`${fmtNum((2000 / 6000) * 100, 1)}%`);

console.log("\n== Rule of thumb on $90,000: 28% and 36% of gross monthly income");
console.log(`monthly ${m(90000 / 12)} | 28% ${m((90000 / 12) * 0.28)} | 36% ${m((90000 / 12) * 0.36)}`);

console.log("\n== Differences used in the article");
const at = (rate: number) => affordability({ ...base, ratePct: rate }).maxPrice;
console.log(`1 point lower: +${m(at(5.5) - at(6.5), 0)} | 1 point higher: -${m(at(6.5) - at(7.5), 0)}`);
console.log(`$900 debts vs $500: -${m(d.maxPrice - affordability({ ...base, debts: 900 }).maxPrice, 0)}`);
console.log(`15-year vs 30-year: -${m(d.maxPrice - affordability({ ...base, years: 15 }).maxPrice, 0)}`);
console.log(`PMI 0 vs 0.5%: +${m(affordability({ ...base, pmiPct: 0 }).maxPrice - d.maxPrice, 0)}`);
console.log(`half-point steps: ${[5.5, 6, 6.5, 7].map((x) => m(at(x) - at(x + 0.5), 0)).join(" | ")}`);
