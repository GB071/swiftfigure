// Figures for src/content/financial/france-net-salary-calculator.ts.
// Run: node tools/figures/france-net-salary-calculator.mts
// Uses the calculator's own functions from src/formulas/france-tax.ts.
import {
  employeeContributions,
  expenseDeduction,
  franceNetSalary,
  incomeTax,
  PASS,
  type NetSalaryInput,
} from "../../src/formulas/france-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const e = (x: number) => "EUR " + fmtNum(x, 2);
const e0 = (x: number) => "EUR " + fmtNum(Math.round(x), 0);
const base: NetSalaryInput = { gross: 35000, status: "single", children: 0, singleParent: true, partnerGross: 0, alsace: false };

const show = (label: string, i: NetSalaryInput) => {
  const r = franceNetSalary(i);
  const c = r.contributions;
  console.log(`\n-- ${label}: gross ${e(i.gross)} ${i.status} children ${i.children}${i.status === "couple" ? ` partner ${e(i.partnerGross)}` : ""}`);
  console.log(
    `old-age ${e(c.oldAge)} | AGIRC-ARRCO ${e(c.pension)} | CEG ${e(c.ceg)} | CET ${e(c.cet)} | CSG ded ${e(c.csgDeductible)} | CSG non-ded ${e(c.csgNonDeductible)} | CRDS ${e(c.crds)} | AM ${e(c.alsaceMoselle)}`,
  );
  console.log(`contributions total ${e(c.total)} (${fmtNum((c.total / i.gross) * 100, 2)}% of gross) | net before tax ${e(r.netBeforeTax)} = ${e(r.netBeforeTax / 12)}/month`);
  console.log(`net taxable ${e(r.netTaxable)} | 10% deduction ${e(expenseDeduction(r.netTaxable))} | household taxable ${e(r.householdTaxable)}`);
  const t = r.householdTax;
  console.log(
    `shares ${t.shares} | tax all shares ${e(t.taxAllShares)} | tax base shares ${e(t.taxBaseShares)} | cap ${e(t.capAdvantage)} capped=${t.capped} | gross tax ${e(t.grossTax)} | decote ${e(t.decote)} | household tax ${e(t.tax)} | band ${t.bandRate}%`,
  );
  console.log(
    `withholding rate ${fmtNum(r.withholdingRate, 2)}% | your income tax ${e(r.incomeTax)} = ${e(r.incomeTax / 12)}/month | NET AFTER TAX ${e(r.netAfterTax)} = ${e(r.netAfterTax / 12)}/month | effective ${fmtNum(r.effectiveRate, 2)}%`,
  );
  return r;
};

console.log(`PASS ${e0(PASS)} | 4 PASS ${e0(4 * PASS)} | 8 PASS ${e0(8 * PASS)}`);

console.log("\n== Default");
show("default", base);

console.log("\n== Worked examples");
show("Single 28,000", { ...base, gross: 28000 });
show("Couple one salary 60,000, two children", { ...base, gross: 60000, status: "couple", children: 2 });
show("Couple 45,000 + 35,000, one child", { ...base, gross: 45000, status: "couple", children: 1, partnerGross: 35000 });
show("Single parent 40,000, one child", { ...base, gross: 40000, children: 1, singleParent: true });
show("Single not alone 40,000, one child", { ...base, gross: 40000, children: 1, singleParent: false });
show("Single 70,000 (above PASS)", { ...base, gross: 70000 });
show("Single 35,000 Alsace-Moselle", { ...base, alsace: true });
show("Single 20,000 (decote)", { ...base, gross: 20000 });

console.log("\n== Table: single, no children");
for (const g of [20000, 25000, 30000, 35000, 40000, 50000, 60000, 80000, 100000]) {
  const s = franceNetSalary({ ...base, gross: g });
  const m = franceNetSalary({ ...base, gross: g, status: "couple", children: 2 });
  console.log(
    `${e0(g)} | contrib ${e0(s.contributions.total)} | net before ${e0(s.netBeforeTax)} | tax ${e0(s.incomeTax)} | net after ${e0(s.netAfterTax)} | month ${e0(s.netAfterTax / 12)} | couple+2 (one salary) month ${e0(m.netAfterTax / 12)} tax ${e0(m.incomeTax)}`,
  );
}

console.log("\n== Gross to net before tax ratio");
for (const g of [30000, 48060, 60000]) {
  const c = employeeContributions(g);
  console.log(`${e0(g)}: net before tax ${fmtNum((c.netBeforeTax / g) * 100, 2)}% of gross`);
}

console.log("\n== BOFiP example check: married, 4 children, taxable 130,000");
const b = incomeTax(130000, "couple", 4, false);
console.log(`shares ${b.shares} tax all ${e(b.taxAllShares)} base ${e(b.taxBaseShares)} cap ${e(b.capAdvantage)} tax ${e(b.tax)}`);
