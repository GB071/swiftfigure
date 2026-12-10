// Figures for src/content/financial/capital-gains-tax-calculator.ts.
// Run: node tools/figures/capital-gains-tax-calculator.mts
// Uses the calculator's own functions (src/formulas/capital-gains-us.ts).
import { capitalGainsTax, LT_BREAKPOINTS, NIIT_THRESHOLD, STANDARD_DEDUCTION, type CgtInput } from "../../src/formulas/capital-gains-us.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number) => (x < 0 ? "-$" : "$") + fmtNum(Math.abs(x), 2);
const pct = (x: number | null) => (x === null ? "-" : fmtNum(x, 2) + "%");

function show(label: string, i: CgtInput) {
  const r = capitalGainsTax(i);
  console.log(
    `${label}: cost ${m(i.cost)} sale ${m(i.sale)} ${i.longTerm ? "LONG" : "SHORT"} ${i.status} other ${m(i.otherIncome)}${i.itemized ? " itemized " + m(i.itemized) : ""}${i.niit ? " +NIIT" : ""}`,
  );
  console.log(
    `   gain ${m(r.gain)} | deduction ${m(r.deduction)} | ordinary taxable ${m(r.ordinaryTaxable)} | total taxable ${m(r.totalTaxable)} | income tax ${m(r.incomeTax)} | NIIT ${m(r.niit)} (MAGI ${m(r.magi)}) | TAX ${m(r.tax)} | eff ${pct(r.effectiveRate)} | after-tax ${m(r.afterTax)}${r.regularTaxCap ? " | REGULAR CAP" : ""}`,
  );
  for (const s of r.slices) console.log(`     ${fmtNum(s.rate * 100, 0)}%: ${m(s.amount)} (taxable ${m(s.from)} to ${m(s.to)}) tax ${m(s.tax)}`);
  return r;
}

console.log("== Breakpoints and deductions");
for (const s of ["single", "mfj", "hoh"] as const)
  console.log(`${s}: 0% to ${m(LT_BREAKPOINTS[s].zeroTop)}, 15% to ${m(LT_BREAKPOINTS[s].fifteenTop)} | std ded ${m(STANDARD_DEDUCTION[s])} | 0% band in gross income terms up to ${m(LT_BREAKPOINTS[s].zeroTop + STANDARD_DEDUCTION[s])} | NIIT ${m(NIIT_THRESHOLD[s])}`);

const base: CgtInput = { cost: 20000, sale: 50000, longTerm: true, status: "single", otherIncome: 60000 };

console.log("\n== Default");
show("default long", base);
show("default short", { ...base, longTerm: false });

console.log("\n== Worked examples");
show("A: shares, single, $60k other, held 3 years", base);
show("B: same sold after 10 months", { ...base, longTerm: false });
show("C: couple, $90k wages, $40k gain long", { cost: 60000, sale: 100000, longTerm: true, status: "mfj", otherIncome: 90000 });
show("D: retired single $30k income, $25k gain", { cost: 15000, sale: 40000, longTerm: true, status: "single", otherIncome: 30000 });
show("E: single $250k wages, $100k gain, NIIT", { cost: 50000, sale: 150000, longTerm: true, status: "single", otherIncome: 250000, niit: true });
show("E2: same without NIIT", { cost: 50000, sale: 150000, longTerm: true, status: "single", otherIncome: 250000 });
show("F: loss", { cost: 30000, sale: 22000, longTerm: true, status: "single", otherIncome: 60000 });
show("G: single $500k other, $200k gain long", { cost: 100000, sale: 300000, longTerm: true, status: "single", otherIncome: 500000 });
show("H: HOH $50k, $20k gain", { cost: 10000, sale: 30000, longTerm: true, status: "hoh", otherIncome: 50000 });
show("cap edge: single ordinary 49,500 gain 500", { cost: 0, sale: 500, longTerm: true, status: "single", otherIncome: 49500 + 16100 });

console.log("\n== Table: tax on different gains, single, $60,000 other income");
for (const g of [5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000]) {
  const lt = capitalGainsTax({ ...base, cost: 0, sale: g });
  const st = capitalGainsTax({ ...base, cost: 0, sale: g, longTerm: false });
  console.log(`gain ${m(g)}: long ${m(lt.tax)} (${pct(lt.effectiveRate)}) | short ${m(st.tax)} (${pct(st.effectiveRate)}) | saved by holding ${m(st.tax - lt.tax)}`);
}

console.log("\n== Table: $30,000 long-term gain at different incomes, single and mfj");
for (const inc of [0, 25000, 50000, 75000, 100000, 200000, 500000, 750000]) {
  const s = capitalGainsTax({ cost: 0, sale: 30000, longTerm: true, status: "single", otherIncome: inc });
  const j = capitalGainsTax({ cost: 0, sale: 30000, longTerm: true, status: "mfj", otherIncome: inc });
  console.log(`other ${m(inc)}: single ${m(s.tax)} (${pct(s.effectiveRate)}) | mfj ${m(j.tax)} (${pct(j.effectiveRate)})`);
}

console.log("\n== Saved by waiting on the default");
console.log(`saved ${m(capitalGainsTax({ ...base, longTerm: false }).tax - capitalGainsTax(base).tax)}`);
