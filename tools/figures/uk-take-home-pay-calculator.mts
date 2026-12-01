// Figures for src/content/financial/uk-take-home-pay-calculator.ts.
// Run: node tools/figures/uk-take-home-pay-calculator.mts
// Uses the calculator's own function (src/formulas/uk-tax.ts), tax year 2026/27.
import { BANDS, PERSONAL_ALLOWANCE, ukTakeHome, type PensionMethod, type Region, type StudentPlan } from "../../src/formulas/uk-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => "£" + fmtNum(x, d);
const p = (x: number) => `${+x.toFixed(1)}%`;

type Opts = { region?: Region; pensionPct?: number; pensionMethod?: PensionMethod; plan?: StudentPlan; postgrad?: boolean };
const run = (gross: number, o: Opts = {}) =>
  ukTakeHome({ gross, region: o.region ?? "ruk", pensionPct: o.pensionPct ?? 0, pensionMethod: o.pensionMethod ?? "netpay", plan: o.plan ?? "none", postgrad: o.postgrad ?? false });

const show = (label: string, gross: number, o: Opts = {}) => {
  const r = run(gross, o);
  console.log(
    `${label}: gross ${m(gross)} | pension ${m(r.pension, 2)} | PA ${m(r.allowance)} | taxable ${m(r.taxable, 2)} | tax ${m(r.incomeTax, 2)} | NI ${m(r.ni, 2)} | SL ${m(r.studentLoan, 2)} | PG ${m(r.postgradLoan, 2)} | net ${m(r.takeHome, 2)} (month ${m(r.takeHome / 12, 2)}, week ${m(r.takeHome / 52, 2)}) | eff ${p(r.effectiveRate)} | marg tax ${p(r.marginalTax)} total ${p(r.marginalTotal)}`,
  );
  return r;
};

console.log("== Default (35,000, rUK, 5% net pay pension)");
const d = show("default", 35000, { pensionPct: 5 });
console.log(`  bands: ${d.bands.map((b) => `${b.name} ${m(b.amount, 2)} @${b.rate}% = ${m(b.tax, 2)}`).join("; ")}`);
console.log(`  per month: gross ${m(35000 / 12, 2)} pension ${m(d.pension / 12, 2)} tax ${m(d.incomeTax / 12, 2)} NI ${m(d.ni / 12, 2)} net ${m(d.takeHome / 12, 2)}`);
console.log(`  per week: gross ${m(35000 / 52, 2)} pension ${m(d.pension / 52, 2)} tax ${m(d.incomeTax / 52, 2)} NI ${m(d.ni / 52, 2)} net ${m(d.takeHome / 52, 2)}`);
show("default salary sacrifice", 35000, { pensionPct: 5, pensionMethod: "sacrifice" });
show("35k no pension", 35000);

console.log("\n== Take-home table, no pension, no loan (rUK vs Scotland)");
for (const g of [20000, 25000, 30000, 35000, 40000, 50000, 60000, 75000, 100000, 125140, 150000]) {
  const a = run(g), s = run(g, { region: "scotland" });
  console.log(`${m(g)}: rUK tax ${m(a.incomeTax)} NI ${m(a.ni)} net ${m(a.takeHome)} month ${m(a.takeHome / 12)} eff ${p(a.effectiveRate)} | Scot tax ${m(s.incomeTax)} net ${m(s.takeHome)} month ${m(s.takeHome / 12)} | diff ${m(a.takeHome - s.takeHome)}`);
}

console.log("\n== Worked example: rUK 45,000, Plan 2, 5% salary sacrifice");
const w = show("worked", 45000, { pensionPct: 5, pensionMethod: "sacrifice", plan: "plan2" });
console.log(`  bands: ${w.bands.map((b) => `${b.name} ${m(b.amount, 2)} @${b.rate}% = ${m(b.tax, 2)}`).join("; ")}`);
console.log(`  NI earnings ${m(w.niEarnings, 2)}; NI main part ${m(w.niEarnings - 12570, 2)}`);
const wNet = show("worked net pay", 45000, { pensionPct: 5, pensionMethod: "netpay", plan: "plan2" });
console.log(`  sacrifice gain vs net pay ${m(w.takeHome - wNet.takeHome, 2)}`);

console.log("\n== Scotland worked: 45,000, no pension");
const sw = show("scot 45k", 45000, { region: "scotland" });
console.log(`  bands: ${sw.bands.map((b) => `${b.name} ${m(b.amount, 2)} @${b.rate}% = ${m(b.tax, 2)}`).join("; ")}`);
show("rUK 45k", 45000);

console.log("\n== Taper");
for (const g of [100000, 110000, 120000, 125140, 130000]) show(`taper ${g}`, g);
show("taper 110k Scotland", 110000, { region: "scotland" });
const t0 = run(100000), t1 = run(110000);
console.log(`  extra tax 100k->110k ${m(t1.incomeTax - t0.incomeTax, 2)} (${p(((t1.incomeTax - t0.incomeTax) / 10000) * 100)})`);
show("110k with 10k pension (9.090909%)", 110000, { pensionPct: (10000 / 110000) * 100 });

console.log("\n== Student loans at 35,000 / 45,000 (no pension)");
for (const plan of ["plan1", "plan2", "plan4", "plan5"] as StudentPlan[])
  console.log(`${plan}: 35k ${m(run(35000, { plan }).studentLoan, 2)} | 45k ${m(run(45000, { plan }).studentLoan, 2)} per year; 35k month ${m(run(35000, { plan }).studentLoan / 12, 2)}`);
console.log(`PG: 35k ${m(run(35000, { postgrad: true }).postgradLoan, 2)} | 45k ${m(run(45000, { postgrad: true }).postgradLoan, 2)}`);
show("plan2 + PG 45k", 45000, { plan: "plan2", postgrad: true });

console.log("\n== Marginal rates");
for (const g of [12000, 20000, 30000, 45000, 55000, 110000, 140000]) {
  const a = run(g), b = run(g, { plan: "plan2" }), s = run(g, { region: "scotland" });
  console.log(`${m(g)}: rUK ${p(a.marginalTotal)} (tax ${p(a.marginalTax)}) | rUK+plan2 ${p(b.marginalTotal)} | Scot ${p(s.marginalTotal)} (tax ${p(s.marginalTax)})`);
}

console.log("\n== Hourly: 15 x 37.5 x 52");
show("hourly", 15 * 37.5 * 52);

console.log("\n== Prose differences");
const s45 = run(45000, { region: "scotland" }), r45 = run(45000);
console.log(`Scot vs rUK 45k: extra tax ${m(s45.incomeTax - r45.incomeTax, 2)}, take-home gap ${m(r45.takeHome - s45.takeHome, 2)}`);
const def = run(35000, { pensionPct: 5 }), defSS = run(35000, { pensionPct: 5, pensionMethod: "sacrifice" });
console.log(`default sacrifice vs net pay: ${m(defSS.takeHome - def.takeHome, 2)} a year; pension costs take-home ${m(run(35000).takeHome - def.takeHome, 2)}`);
const p100 = run(100000), p110 = run(110000), p110p = run(110000, { pensionPct: (10000 / 110000) * 100 });
console.log(`110k with 10k pension: tax saved ${m(p110.incomeTax - p110p.incomeTax, 2)}, take-home cost ${m(p110.takeHome - p110p.takeHome, 2)}`);
console.log(`100k vs 110k take-home gain ${m(p110.takeHome - p100.takeHome, 2)}`);

console.log("\n== Salary where bands start (full allowance)");

for (const reg of ["ruk", "scotland"] as Region[]) for (const b of BANDS[reg]) console.log(`${reg} ${b.name} ${b.rate}% from salary above ${m(PERSONAL_ALLOWANCE + b.from)} (full allowance; bands above the taper start at £125,140 instead)`);
let cross = 0;
for (let g = 12570; g <= 60000; g += 1) if (run(g, { region: "scotland" }).incomeTax > run(g).incomeTax) { cross = g; break; }
console.log(`Scotland pays more Income Tax than rUK from salary ${m(cross)}`);
