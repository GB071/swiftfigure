// Figures for src/content/financial/netherlands-net-salary-calculator.ts.
// Run: node tools/figures/netherlands-net-salary-calculator.mts
// Uses the calculator's own function (src/formulas/nl-tax.ts), tax year 2026.
import { generalCredit, labourCredit, nlNetSalary, type NlInput } from "../../src/formulas/nl-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => (x < 0 ? "-" : "") + "€" + fmtNum(Math.abs(x), d);
const p = (x: number) => `${+x.toFixed(1)}%`;

const run = (salary: number, o: Partial<NlInput> = {}) => nlNetSalary({ salary, includesHoliday: true, ruling: false, ...o });

const show = (label: string, salary: number, o: Partial<NlInput> = {}) => {
  const r = run(salary, o);
  console.log(
    `${label}: gross ${m(r.gross, 2)} | holiday ${m(r.holiday, 2)} | ruling ${m(r.rulingAllowance, 2)} | taxable ${m(r.taxable, 2)} | before credits ${m(r.taxBeforeCredits, 2)} (NI ${m(r.nationalInsurance, 2)}, IT ${m(r.incomeTax, 2)}) | AHK ${m(r.generalCredit, 2)} AK ${m(r.labourCredit, 2)} used ${m(r.creditsUsed, 2)}${r.creditsCapped ? " CAPPED" : ""} | after ${m(r.taxAfterCredits, 2)} | net ${m(r.net, 2)} (month ${m(r.net / 12, 2)}) | eff ${p(r.effectiveRate)} | marg ${p(r.marginalRate)}`,
  );
  console.log(`  brackets: ${r.brackets.map((b) => `${m(b.amount, 2)} @${b.rate}% = ${m(b.tax, 2)}`).join("; ")}`);
  return r;
};

console.log("== Default (50,000 including holiday allowance)");
show("default", 50000);

console.log("\n== Worked example: 4,000 a month excluding holiday allowance = 48,000 + 8%");
show("worked", 48000, { includesHoliday: false });

console.log("\n== 30% ruling example: 80,000");
const a = show("80k no ruling", 80000);
const b = show("80k ruling", 80000, { ruling: true });
console.log(`  ruling gain ${m(b.net - a.net, 2)} a year, ${m((b.net - a.net) / 12, 2)} a month`);
show("300k ruling (cap)", 300000, { ruling: true });
show("60k ruling", 60000, { ruling: true });

console.log("\n== Table: salary including holiday allowance, no ruling");
for (const s of [20000, 30000, 40000, 50000, 60000, 75000, 100000, 150000]) {
  const r = run(s);
  console.log(
    `${m(s)}: before ${m(r.taxBeforeCredits)} | credits ${m(r.creditsUsed)} | after ${m(r.taxAfterCredits)} | net ${m(r.net)} | month ${m(r.net / 12)} | eff ${p(r.effectiveRate)} | marg ${p(r.marginalRate)}`,
  );
}

console.log("\n== Credits at selected incomes");
for (const s of [10000, 11965, 25845, 29736, 45592, 60000, 78426, 100000, 132920])
  console.log(`${m(s)}: AHK ${m(generalCredit(s), 2)} | AK ${m(labourCredit(s), 2)}`);

console.log("\n== Low income cap");
show("10k", 10000);
show("15k", 15000);
