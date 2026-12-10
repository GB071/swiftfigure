// Figures for src/content/financial/debt-payoff-calculator.ts.
// Run: node tools/figures/debt-payoff-calculator.mts
// Uses the calculator's own functions. The debts are EXAMPLES (the same
// three the calculator opens with), not typical rates.
import {
  compareStrategies,
  firstMonthInterest,
  payoffDuration,
  startingBalance,
  totalMinimums,
  yearlySummary,
  type Debt,
} from "../../src/formulas/debt-payoff.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);

const debts: Debt[] = [
  { name: "Credit card", balance: 7500, ratePct: 22.9, minimum: 225 },
  { name: "Car loan", balance: 14000, ratePct: 7.5, minimum: 320 },
  { name: "Personal loan", balance: 3000, ratePct: 9.9, minimum: 110 },
];

const show = (label: string, list: Debt[], extra: number, s = "$") => {
  const c = compareStrategies(list, extra);
  console.log(`\n== ${label}: extra ${m(extra, s)} | total owed ${m(startingBalance(list), s)} | minimums ${m(totalMinimums(list), s)} | pay ${m(totalMinimums(list) + extra, s)}/month | first month interest ${m(firstMonthInterest(list), s)}`);
  for (const k of ["snowball", "avalanche"] as const) {
    const r = c[k];
    if (!r.paysOff) {
      console.log(`${k}: NEVER paid off`);
      continue;
    }
    console.log(`${k}: ${r.months} months (${payoffDuration(r.months)}) | interest ${m(r.totalInterest, s)} | paid ${m(r.totalPaid, s)} | order ${r.order.map((e) => `${e.name} m${e.month}`).join(", ")}`);
  }
  console.log(`avalanche saves ${m(c.interestSaved, s)} and ${c.monthsSaved} months | tie: ${c.tie}`);
  return c;
};

const d = show("Default example", debts, 200);

console.log("\n== Year by year, default");
const sy = yearlySummary(d.snowball.rows);
const ay = yearlySummary(d.avalanche.rows);
for (let k = 0; k < Math.max(sy.length, ay.length); k++) {
  const s = sy[k], a = ay[k];
  console.log(`year ${k + 1}: snowball interest ${m(s?.interest ?? 0)} balance ${m(s?.balance ?? 0)} | avalanche interest ${m(a?.interest ?? 0)} balance ${m(a?.balance ?? 0)}`);
}

console.log("\n== Extra payment table (same debts)");
for (const extra of [0, 100, 200, 400, 600]) {
  const c = compareStrategies(debts, extra);
  console.log(
    `extra ${m(extra)}: snowball ${c.snowball.months} mo ${m(c.snowball.totalInterest)} | avalanche ${c.avalanche.months} mo ${m(c.avalanche.totalInterest)} | saves ${m(c.interestSaved)}`,
  );
}

show("No extra payment", debts, 0);
show("Extra 400", debts, 400);

// When the smallest debt also has the highest rate the two orders match.
show("Same order: smallest is also dearest", [
  { name: "Store card", balance: 1200, ratePct: 27.9, minimum: 40 },
  { name: "Credit card", balance: 5000, ratePct: 21.9, minimum: 150 },
  { name: "Car loan", balance: 9000, ratePct: 6.9, minimum: 280 },
], 150);

// UK example in pounds.
show("UK example", [
  { name: "Personal loan", balance: 2000, ratePct: 6.9, minimum: 90 },
  { name: "Credit card", balance: 5500, ratePct: 24.9, minimum: 165 },
  { name: "Car finance", balance: 9000, ratePct: 8.9, minimum: 280 },
], 150, "GBP ");

// Never paid off: payments below the interest.
show("Never paid off", [{ name: "Card", balance: 10000, ratePct: 24, minimum: 150 }], 40);
