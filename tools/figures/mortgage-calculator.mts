// Figures for src/content/financial/mortgage-calculator.ts.
// Run: node tools/figures/mortgage-calculator.mts
// Uses the same formula functions as the calculator component and rounds the
// way it displays (Math.round, thousands-grouped; balance as max(0, round)).
import { amortizingLoan } from "../../src/formulas/loan.ts";
import { annualPropertyTax, downPaymentAmount, mortgage, yearsMonths, type MortgageInput } from "../../src/formulas/mortgage.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => fmtNum(Math.round(x));
const term = (n: number) => {
  const t = yearsMonths(n);
  if (!t.years) return `${t.months} mo`;
  return t.months ? `${t.years} yr ${t.months} mo` : `${t.years} yr`;
};

// Calculator defaults.
const PRICE = 400000, DOWN_PCT = 10, RATE = 6.5, YEARS = 30;
const TAX_PCT = 1, INSURANCE = 1500, PMI = 0.5, HOA = 0;
const down = downPaymentAmount("percent", DOWN_PCT, PRICE);
const LOAN = PRICE - down;
const defaults: MortgageInput = {
  loan: LOAN,
  ratePct: RATE,
  years: YEARS,
  homePrice: PRICE,
  propertyTaxAnnual: annualPropertyTax("percent", TAX_PCT, PRICE),
  insuranceAnnual: INSURANCE,
  pmiRatePct: PMI,
  pmiRule: "auto78",
  hoaMonthly: HOA,
};

const describe = (label: string, inp: MortgageInput) => {
  const r = mortgage(inp);
  console.log(`-- ${label}`);
  console.log(
    `loan ${m(inp.loan)} price ${m(inp.homePrice)} LTV ${r.ltvPct.toFixed(1)}% | P&I ${m(r.payment)} tax ${m(r.taxMonthly)} ins ${m(r.insuranceMonthly)} PMI ${m(r.pmiMonthly)} HOA ${m(r.hoaMonthly)} | monthly ${m(r.monthlyTotal)} after PMI ${m(r.monthlyTotalAfterPmi)}`,
  );
  console.log(
    `PMI payments ${r.pmiMonths} (${term(r.pmiMonths)}) total PMI ${m(r.pmiTotal)} | payments ${r.months} (${term(r.months)}) | interest ${m(r.interest)} total ${m(r.total)} | extra ${m(r.extraMonthly)} saved ${r.monthsSaved} months (${term(r.monthsSaved)}) interest saved ${m(r.interestSaved)}`,
  );
  return r;
};

console.log("== Defaults: 400,000 home, 10% down, 6.5%, 30 years, tax 1%, insurance 1,500, PMI 0.5%, HOA 0");
console.log(`down payment ${m(down)}, loan ${m(LOAN)}`);
const d = describe("defaults (PMI auto 78%)", defaults);
describe("defaults, PMI on request at 80%", { ...defaults, pmiRule: "request80" });
const i1 = LOAN * (RATE / 12 / 100);
console.log(`first month interest ${m(i1)}, principal ${m(d.payment - i1)}`);
const bal78 = d.monthsList[d.pmiMonths - 1];
console.log(`78% of price = ${m(0.78 * PRICE)}; balance after payment ${d.pmiMonths}: ${m(bal78.balance)}; after ${d.pmiMonths - 1}: ${m(d.monthsList[d.pmiMonths - 2].balance)}`);
console.log(`midpoint cap: ${Math.ceil((YEARS * 12) / 2)} payments`);

console.log("\n== Schedule excerpt, defaults (no extra)");
for (const y of d.yearly)
  if ([1, 5, 10, 15, 20, 25, 30].includes(y.year))
    console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);

console.log("\n== Extra monthly payment on the default loan (PMI auto 78%)");
for (const x of [100, 200, 500, 1000]) describe(`extra ${x}`, { ...defaults, extraMonthly: x });

console.log("\n== Schedule excerpt, defaults + 200 extra");
const e200 = mortgage({ ...defaults, extraMonthly: 200 });
for (const y of e200.yearly)
  if ([1, 5, 10, 15, 20, 24, 25, 26].includes(y.year) || y === e200.yearly[e200.yearly.length - 1])
    console.log(`year ${y.year}: principal ${m(y.principalPaid)} interest ${m(y.interestPaid)} balance ${m(Math.max(0, y.balance))}`);

console.log("\n== PMI with extra payments: request at 80% vs automatic 78%");
for (const x of [0, 200, 500]) {
  const a = mortgage({ ...defaults, extraMonthly: x, pmiRule: "auto78" });
  const q = mortgage({ ...defaults, extraMonthly: x, pmiRule: "request80" });
  console.log(`extra ${x}: auto78 ${a.pmiMonths} payments, PMI ${m(a.pmiTotal)} | request80 ${q.pmiMonths} payments, PMI ${m(q.pmiTotal)}`);
}

console.log("\n== Down payment on a 400,000 home (6.5%, 30y, tax 1%, ins 1,500, PMI 0.5% auto 78%)");
for (const pct of [3, 5, 10, 15, 20, 25]) {
  const dn = downPaymentAmount("percent", pct, PRICE);
  describe(`${pct}% down (${m(dn)})`, { ...defaults, loan: PRICE - dn });
}

console.log("\n== Term comparison, default loan 360,000 at 6.5% (P&I only)");
for (const t of [15, 20, 25, 30]) {
  const r = amortizingLoan(LOAN, RATE, t);
  console.log(`${t}y: payment ${m(r.payment)} interest ${m(r.interest)} total ${m(r.total)}`);
}
const t15 = amortizingLoan(LOAN, RATE, 15), t30 = amortizingLoan(LOAN, RATE, 30);
console.log(`15 vs 30: payment diff ${fmtNum(Math.round(t15.payment) - Math.round(t30.payment))}, interest diff ${fmtNum(Math.round(t30.interest) - Math.round(t15.interest))}`);

console.log("\n== Rate comparison, 360,000 over 30 years (P&I only)");
for (const rt of [5, 5.5, 6, 6.5, 7, 7.5]) {
  const r = amortizingLoan(LOAN, rt, YEARS);
  console.log(`${rt}%: payment ${m(r.payment)} interest ${m(r.interest)} total ${m(r.total)}`);
}
const r6 = amortizingLoan(LOAN, 6, YEARS), r65 = amortizingLoan(LOAN, 6.5, YEARS);
console.log(`6.0 vs 6.5: payment diff ${fmtNum(Math.round(r65.payment) - Math.round(r6.payment))}, interest diff ${fmtNum(Math.round(r65.interest) - Math.round(r6.interest))}`);

console.log("\n== UK example: 250,000 loan, 4.5%, 25 years, no PMI/tax (costs off)");
const uk: MortgageInput = { loan: 250000, ratePct: 4.5, years: 25, homePrice: 312500 };
describe("UK no overpayment", uk);
for (const x of [100, 200, 500]) describe(`UK extra ${x}`, { ...uk, extraMonthly: x });
console.log(`10% of the starting balance: ${m(0.1 * 250000)} a year = ${m((0.1 * 250000) / 12)} a month`);

console.log("\n== Other article figures");
console.log(`default property tax a year: ${m(annualPropertyTax("percent", TAX_PCT, PRICE))}`);
const y1 = d.yearly[0];
console.log(`year 1 interest share of loan payments: ${((y1.interestPaid / (y1.principalPaid + y1.interestPaid)) * 100).toFixed(1)}%`);
console.log(`first year where principal paid > interest paid: ${d.yearly.find((y) => y.principalPaid > y.interestPaid)?.year}`);
console.log(`defaults + 200 extra: year 10 balance ${m(e200.yearly[9].balance)} vs ${m(d.yearly[9].balance)}; last year ${e200.yearly[e200.yearly.length - 1].year}`);
console.log(`UK 200 extra a year: ${m(200 * 12)}`);
