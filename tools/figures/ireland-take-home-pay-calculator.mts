// Figures for src/content/financial/ireland-take-home-pay-calculator.ts.
// Run: node tools/figures/ireland-take-home-pay-calculator.mts
// Uses the calculator's own function (src/formulas/ie-tax.ts), tax year 2027.
import { ieTakeHome, prsi, usc, type AgeBand, type Status } from "../../src/formulas/ie-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => "€" + fmtNum(x, d);
const p = (x: number) => `${+x.toFixed(2)}%`;

type Opts = { status?: Status; partner?: number; pensionPct?: number; age?: AgeBand };
const run = (gross: number, o: Opts = {}) =>
  ieTakeHome({ status: o.status ?? "single", gross, partnerGross: o.partner ?? 0, pensionPct: o.pensionPct ?? 0, age: o.age ?? "30" });

const show = (label: string, gross: number, o: Opts = {}) => {
  const r = run(gross, o);
  console.log(
    `${label}: gross ${m(r.gross)} | pension ${m(r.pension, 2)} (relieved ${m(r.pensionRelieved, 2)}) | taxable ${m(r.taxable, 2)} | band ${m(r.band)} | grossTax ${m(r.grossTax, 2)} credits ${m(r.credits)} | tax ${m(r.incomeTax, 2)} | USC ${m(r.usc, 2)} | PRSI ${m(r.prsi, 2)} | net ${m(r.takeHome, 2)} (month ${m(r.takeHome / 12, 2)}, week ${m(r.takeHome / 52, 2)}) | eff ${p(r.effectiveRate)} | marg tax ${p(r.marginalTax)} total ${p(r.marginalTotal)}`,
  );
  return r;
};

console.log("== Default: single, 45,000, no pension");
show("default", 45000);

console.log("\n== Single take-home table");
for (const g of [20000, 25000, 30000, 35000, 40000, 45000, 50000, 60000, 75000, 100000, 125000, 150000]) {
  const s = run(g), m1 = run(g, { status: "married1" });
  console.log(`${m(g)}: single tax ${m(s.incomeTax)} USC ${m(s.usc)} PRSI ${m(s.prsi)} net ${m(s.takeHome)} month ${m(s.takeHome / 12)} eff ${p(s.effectiveRate)} marg ${p(s.marginalTotal)} | married1 tax ${m(m1.incomeTax)} net month ${m(m1.takeHome / 12)}`);
}

console.log("\n== Department of Finance Table 2 cross-check (single, proposed 2027)");
for (const g of [30000, 35000, 50000, 75000, 100000]) {
  const s = run(g);
  console.log(`${m(g)}: tax ${m(s.incomeTax)} PRSI ${m(s.prsi)} USC ${m(s.usc)}`);
}

console.log("\n== Worked example: single 55,000, 5% pension, age 30-39");
const w = show("worked", 55000, { pensionPct: 5 });
console.log(`  20% part ${m(Math.min(w.taxable, w.band) * 0.2, 2)}; 40% part ${m(Math.max(0, w.taxable - w.band) * 0.4, 2)}`);
console.log(`  USC parts: ${m(12012 * 0.005, 2)} + ${m((30300 - 12012) * 0.02, 2)} + ${m((55000 - 30300) * 0.03, 2)} = ${m(usc(55000), 2)}`);
console.log(`  PRSI: 55,000 x 4.35% x 39/52 = ${m(55000 * 0.0435 * 0.75, 2)}; x 4.5% x 13/52 = ${m(55000 * 0.045 * 0.25, 2)}; total ${m(prsi(55000), 2)}`);
const w0 = run(55000);
console.log(`  pension cost to take-home ${m(w0.takeHome - w.takeHome, 2)}; tax saved ${m(w0.incomeTax - w.incomeTax, 2)}`);

console.log("\n== Married");
show("married1 60k", 60000, { status: "married1" });
show("married2 40k+30k", 40000, { status: "married2", partner: 30000 });
show("married2 60k+45k", 60000, { status: "married2", partner: 45000 });
show("single 40k", 40000);
show("single 30k", 30000);
const a = run(40000), b = run(30000), c = run(40000, { status: "married2", partner: 30000 });
console.log(`  two singles 40k+30k net ${m(a.takeHome + b.takeHome, 2)} vs married2 ${m(c.takeHome, 2)}`);
const s60 = run(60000), mm60 = run(60000, { status: "married1" });
console.log(`  60k married1 vs single: extra take-home ${m(mm60.takeHome - s60.takeHome, 2)}`);

console.log("\n== Low pay: PRSI and USC thresholds");
for (const g of [13000, 13001, 18000, 18304, 18500, 20000, 22048, 22100]) show(`low ${g}`, g);

console.log("\n== Pension limits");
show("120k 20% age 30", 120000, { pensionPct: 20, age: "30" });
show("120k 20% age u30", 120000, { pensionPct: 20, age: "u30" });
