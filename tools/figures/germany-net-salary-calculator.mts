// Figures for src/content/financial/germany-net-salary-calculator.ts.
// Run: node tools/figures/germany-net-salary-calculator.mts
// Uses the calculator's own function (src/formulas/germany-net-salary.ts), 2026.
import { germanyNet, incomeTax2026, PENSION_DEDUCTION_CAP, type GermanyInput, type State } from "../../src/formulas/germany-net-salary.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 2) => "€" + fmtNum(x, d);
const p = (x: number) => `${+x.toFixed(1)}%`;
const run = (gross: number, o: Partial<GermanyInput> = {}) =>
  germanyNet({ gross, state: "be" as State, church: false, children: 0, healthExtra: 2.9, ...o });

const show = (label: string, gross: number, o: Partial<GermanyInput> = {}) => {
  const r = run(gross, o);
  console.log(
    `${label}: gross ${m(gross, 0)} | pension ${m(r.pension)} | unemp ${m(r.unemployment)} | health ${m(r.health)} | care ${m(r.care)} (${r.careRate}%) | social ${m(r.social)} | deductible ${m(r.deductibleProvisions)} | zvE ${m(r.taxableIncome, 0)} | tax ${m(r.incomeTax)} | soli ${m(r.soli)} | church ${m(r.churchTax)} | net ${m(r.net)} (month ${m(r.net / 12)}) | eff ${p(r.effectiveRate)}`,
  );
  return r;
};

console.log("== Default: 50,000, Berlin, no church, no children, 2.9% extra");
const d = show("default", 50000);
console.log(`  per month: gross ${m(50000 / 12)} social ${m(d.social / 12)} tax ${m(d.incomeTax / 12)} net ${m(d.net / 12)}`);
show("default + church (9%)", 50000, { church: true });
show("default + church Bavaria (8%)", 50000, { church: true, state: "by" });
show("default, 1 child", 50000, { children: 1 });
show("default, Saxony", 50000, { state: "sn" });

console.log("\n== Table: no church, no children, 2.9%");
for (const g of [25000, 30000, 40000, 50000, 60000, 70000, 80000, 100000, 120000, 150000, 200000]) {
  const r = run(g);
  console.log(`${m(g, 0)}: social ${m(r.social, 0)} | tax ${m(r.incomeTax, 0)} | soli ${m(r.soli, 0)} | net ${m(r.net, 0)} | month ${m(r.net / 12, 0)} | eff ${p(r.effectiveRate)}`);
}

console.log("\n== Worked example: 65,000, Munich (Bavaria), church member, 2 children, 2.9%");
const w = show("worked", 65000, { state: "by", church: true, children: 2 });
console.log(`  health base min(65000, 69750); pension base min(65000, 101400)`);

console.log("\n== Soli threshold: find the lowest salary with soli > 0");
let s = 0;
for (let g = 50000; g < 200000; g += 100) if (run(g).soli > 0) { s = g; break; }
show("first soli", s);
show("soli 100 below", s - 100);

console.log("\n== Tariff checks");
for (const x of [12348, 12349, 17799, 17800, 30000, 50000, 69878, 69879, 100000, 277825, 277826, 300000]) console.log(`zvE ${x}: ${incomeTax2026(x)}`);
console.log(`pension deduction cap ${PENSION_DEDUCTION_CAP}`);

console.log("\n== Care rates by children (non-Saxony / Saxony)");
for (const c of [0, 1, 2, 3, 4, 5]) console.log(`${c} children: ${run(50000, { children: c }).careRate}% / ${run(50000, { children: c, state: "sn" }).careRate}%; care at 50k ${m(run(50000, { children: c }).care)}`);

console.log("\n== Health extra override: 2.45% vs 2.9% at 50k");
show("extra 2.45", 50000, { healthExtra: 2.45 });

console.log("\n== Above the ceilings");
show("110k", 110000);
show("110k church", 110000, { church: true });
console.log(`difference church 9% vs 8% at 50k: ${m(run(50000, { church: true }).churchTax - run(50000, { church: true, state: "by" }).churchTax)}`);
void w;

console.log("\n== Rate on the next euro at the zone edges (tariff derivative)");
const marg = (x: number) => {
  if (x <= 12348) return 0;
  if (x <= 17799) return ((2 * 914.51 * (x - 12348)) / 10000 + 1400) / 10000;
  if (x <= 69878) return ((2 * 173.1 * (x - 17799)) / 10000 + 2397) / 10000;
  return x <= 277825 ? 0.42 : 0.45;
};
for (const x of [12349, 17799, 17800, 69878]) console.log(`zvE ${x}: ${(marg(x) * 100).toFixed(2)}%`);
console.log(`check by difference: (tax(51000) - tax(50000)) / 1000: ${(incomeTax2026(51000) - incomeTax2026(50000)) / 10}% per euro`);
