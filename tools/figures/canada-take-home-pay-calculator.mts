// Figures for src/content/financial/canada-take-home-pay-calculator.ts.
// Run: node tools/figures/canada-take-home-pay-calculator.mts
// Uses the calculator's own function (src/formulas/canada-tax.ts), tax year 2026.
import { canadaTakeHome, PROVINCE_BPA, PROVINCE_BRACKETS, PROVINCE_LABELS, provincialBpa, type Province } from "../../src/formulas/canada-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => (x < 0 ? "-$" : "$") + fmtNum(Math.abs(x), d);
const p = (x: number) => `${+x.toFixed(1)}%`;
const run = (gross: number, province: Province = "on", rrsp = 0) => canadaTakeHome({ gross, province, rrsp });
const PROVS: Province[] = ["on", "bc", "ab"];

const show = (label: string, gross: number, province: Province = "on", rrsp = 0) => {
  const r = run(gross, province, rrsp);
  console.log(
    `${label}: gross ${m(gross)} | RRSP ${m(rrsp, 2)} | CPP ${m(r.cpp, 2)} (base ${m(r.cppBase, 2)}) CPP2 ${m(r.cpp2, 2)} EI ${m(r.ei, 2)} | taxable ${m(r.taxableIncome, 2)} | fed BPA ${m(r.federalBpa, 2)} fed before ${m(r.federalBeforeCredits, 2)} credits ${m(r.federalCredits, 2)} fed ${m(r.federalTax, 2)} | prov basic ${m(r.provincial.basic, 2)} surtax ${m(r.provincial.surtax, 2)} OHP ${m(r.provincial.healthPremium, 2)} reduction ${m(r.provincial.reduction, 2)} prov ${m(r.provincialTax, 2)} | net ${m(r.takeHome, 2)} (month ${m(r.takeHome / 12, 2)}, 2 weeks ${m(r.takeHome / 26, 2)}) | eff ${p(r.effectiveRate)} | marg tax ${p(r.marginalTax)} total ${p(r.marginalTotal)}`,
  );
  return r;
};

console.log("== Default (60,000, Ontario, no RRSP)");
show("default", 60000);
for (const pr of ["bc", "ab"] as Province[]) show(`60k ${pr}`, 60000, pr);

console.log("\n== Take-home table (no RRSP)");
for (const g of [30000, 40000, 50000, 60000, 75000, 100000, 125000, 150000, 200000]) {
  const cells = PROVS.map((pr) => {
    const r = run(g, pr);
    return `${pr} tax ${m(r.incomeTax)} net ${m(r.takeHome)} month ${m(r.takeHome / 12)} eff ${p(r.effectiveRate)}`;
  });
  const r = run(g);
  console.log(`${m(g)}: CPP+CPP2 ${m(r.cpp + r.cpp2)} EI ${m(r.ei)} fed(ON) ${m(r.federalTax)} | ${cells.join(" | ")}`);
}

console.log("\n== Worked example: Ontario 75,000 with 5,000 RRSP");
show("worked", 75000, "on", 5000);
show("worked no RRSP", 75000, "on", 0);
const w = run(75000, "on", 5000), w0 = run(75000, "on", 0);
console.log(`  RRSP 5,000 cuts tax by ${m(w0.incomeTax - w.incomeTax, 2)}; take-home falls by ${m(w0.takeHome - w.takeHome, 2)}`);

console.log("\n== CPP / EI at the maximums");
show("85k ON", 85000);
show("90k ON", 90000);

console.log("\n== Low incomes (reductions)");
for (const g of [15000, 20000, 25000, 30000, 35000, 40000, 45000]) for (const pr of PROVS) show(`${g} ${pr}`, g, pr);

console.log("\n== Marginal rates");
for (const g of [30000, 50000, 60000, 70000, 80000, 100000, 120000, 160000, 200000, 300000]) {
  console.log(`${m(g)}: ${PROVS.map((pr) => { const r = run(g, pr); return `${pr} tax ${p(r.marginalTax)} total ${p(r.marginalTotal)}`; }).join(" | ")}`);
}

console.log("\n== Province comparisons at 100,000");
const on = run(100000, "on"), bc = run(100000, "bc"), ab = run(100000, "ab");
console.log(`ON ${m(on.takeHome, 2)} BC ${m(bc.takeHome, 2)} AB ${m(ab.takeHome, 2)}; AB-ON ${m(ab.takeHome - on.takeHome, 2)} BC-ON ${m(bc.takeHome - on.takeHome, 2)}`);
const on60 = run(60000, "on"), bc60 = run(60000, "bc"), ab60 = run(60000, "ab");
console.log(`60k: ON ${m(on60.takeHome, 2)} BC ${m(bc60.takeHome, 2)} AB ${m(ab60.takeHome, 2)}; BC-ON ${m(bc60.takeHome - on60.takeHome, 2)} AB-ON ${m(ab60.takeHome - on60.takeHome, 2)}`);

console.log("\n== Provincial tax-free amounts and lowest rates");
for (const pr of PROVS) console.log(`${pr}: BPA ${m(PROVINCE_BPA[pr])} lowest ${PROVINCE_BRACKETS[pr][0].rate}%`);

console.log("\n== Article table cells: salary | CPP+CPP2+EI | per province take-home year / month");
for (const g of [30000, 40000, 50000, 60000, 75000, 100000, 125000, 150000, 200000]) {
  const r = run(g);
  const cells = PROVS.map((pr) => { const c = run(g, pr); return `${m(c.takeHome)} | ${m(c.takeHome / 12)}`; });
  console.log(`${m(g)} | ${m(r.payrollDeductions)} | ${cells.join(" | ")}`);
}

console.log("\n== FAQ checks");
for (const pr of PROVS) { const r = run(100000, pr); console.log(`100k ${pr}: net ${m(r.takeHome, 2)} month ${m(r.takeHome / 12, 2)} 2wk ${m(r.takeHome / 26, 2)} tax ${m(r.incomeTax, 2)} fed ${m(r.federalTax, 2)} prov ${m(r.provincialTax, 2)}`); }
console.log(`CPP max total ${m(run(85000).cpp + run(85000).cpp2, 2)}; payroll at max ${m(run(85000).payrollDeductions, 2)}`);

// Added 2026-12-10: the nine provinces and territories beyond ON/BC/AB.
const ALL = Object.keys(PROVINCE_LABELS) as Province[];
const NEW: Province[] = ["mb", "sk", "ns", "nb", "nl", "pe", "yt", "nt", "nu"];

console.log("\n== New provinces: rate rows (rate to next threshold) and BPA");
for (const pr of NEW) {
  const b = PROVINCE_BRACKETS[pr];
  const cells = b.map((x, i) => (i + 1 < b.length ? `${+x.rate.toFixed(2)}% to ${m(b[i + 1].from)}` : `${+x.rate.toFixed(2)}% above`));
  console.log(`${PROVINCE_LABELS[pr]} | ${cells.join(", ")} | BPA ${m(PROVINCE_BPA[pr])}`);
}

console.log("\n== New provinces: worked detail at 60,000 and 120,000");
for (const pr of NEW) for (const g of [60000, 120000]) show(`${g} ${pr}`, g, pr);

console.log("\n== Every province: take-home on 60,000 and 100,000 (year | month), income tax");
for (const pr of ALL) {
  const a = run(60000, pr), b = run(100000, pr);
  console.log(`${PROVINCE_LABELS[pr]} | 60k ${m(a.takeHome)} | ${m(a.takeHome / 12)} | tax ${m(a.incomeTax, 2)} | 100k ${m(b.takeHome)} | ${m(b.takeHome / 12)} | tax ${m(b.incomeTax, 2)} | net exact 60k ${m(a.takeHome, 2)} 100k ${m(b.takeHome, 2)}`);
}
for (const g of [60000, 100000, 200000]) {
  const sorted = ALL.map((pr) => ({ pr, net: run(g, pr).takeHome })).sort((x, y) => y.net - x.net);
  console.log(`${m(g)} ranking: ${sorted.map((s) => `${s.pr} ${m(s.net, 2)}`).join(", ")}; spread ${m(sorted[0].net - sorted[sorted.length - 1].net, 2)}`);
}

console.log("\n== Marginal rates, new provinces");
for (const g of [60000, 100000, 120000, 200000, 300000]) {
  console.log(`${m(g)}: ${NEW.map((pr) => `${pr} ${p(run(g, pr).marginalTotal)}`).join(" | ")}`);
}

console.log("\n== Manitoba BPA phase-out and Yukon BPA at high incomes");
for (const g of [250000, 300000, 450000]) {
  const r = run(g, "mb"), y = run(g, "yt");
  console.log(`${m(g)}: MB taxable ${m(r.taxableIncome, 2)} BPA ${m(provincialBpa("mb", r.taxableIncome), 2)} prov ${m(r.provincialTax, 2)} | YT BPA ${m(provincialBpa("yt", y.taxableIncome), 2)} prov ${m(y.provincialTax, 2)}`);
}
