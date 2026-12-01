// Figures for src/content/financial/stamp-duty-calculator.ts.
// Run: node tools/figures/stamp-duty-calculator.mts
// Uses the calculator's own function (src/formulas/property-tax-uk.ts).
import { propertyTax, type BuyerType, type Nation } from "../../src/formulas/property-tax-uk.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 0) => "£" + fmtNum(x, d);
const p = (x: number) => `${+x.toFixed(2)}%`;

const show = (label: string, price: number, nation: Nation, buyer: BuyerType, nonRes = false) => {
  const r = propertyTax(price, nation, buyer, nonRes);
  const rows = r.rows
    .filter((x) => x.amount > 0)
    .map((x) => `${m(x.amount)} @${x.rate}% = ${m(x.tax, 2)}`)
    .join("; ");
  console.log(`${label}: ${m(price)} ${nation}/${buyer}${nonRes ? "/nonres" : ""} -> ${m(r.total, 2)} eff ${p(r.effectiveRate)} [${rows}]${r.supplement ? ` + ADS ${m(r.supplement, 2)}` : ""}${r.notes.length ? " NOTES: " + r.notes.join(" | ") : ""}`);
  return r;
};

console.log("== Default and gov.uk examples");
show("default", 295000, "england", "standard");
show("gov.uk FTB 500k", 500000, "england", "first");

console.log("\n== England table");
for (const price of [125000, 200000, 250000, 300000, 400000, 500000, 600000, 750000, 925000, 1000000, 1500000, 2000000]) {
  const s = propertyTax(price, "england", "standard"), f = propertyTax(price, "england", "first"), a = propertyTax(price, "england", "additional"), n = propertyTax(price, "england", "standard", true);
  console.log(`${m(price)}: standard ${m(s.total)} (${p(s.effectiveRate)}) | FTB ${m(f.total)} | additional ${m(a.total)} | nonres ${m(n.total)}`);
}

console.log("\n== FTB cap cliff");
show("FTB 500,000", 500000, "england", "first");
show("FTB 500,001", 500001, "england", "first");
show("FTB 505,000", 505000, "england", "first");
show("FTB 350,000", 350000, "england", "first");
show("standard 350,000", 350000, "england", "standard");

console.log("\n== Surcharges worked");
show("additional 295k", 295000, "england", "additional");
show("nonres 295k", 295000, "england", "standard", true);
show("additional + nonres 295k", 295000, "england", "additional", true);
show("FTB nonres 400k", 400000, "england", "first", true);
show("additional 39,999", 39999, "england", "additional");
show("additional 40,000", 40000, "england", "additional");
show("worked 1.2m", 1200000, "england", "standard");

console.log("\n== Scotland");
for (const price of [145000, 200000, 250000, 295000, 325000, 400000, 750000, 1000000]) {
  const s = propertyTax(price, "scotland", "standard"), f = propertyTax(price, "scotland", "first"), a = propertyTax(price, "scotland", "additional");
  console.log(`${m(price)}: standard ${m(s.total)} | FTB ${m(f.total)} | additional (incl ADS) ${m(a.total)}`);
}
show("scot 295k", 295000, "scotland", "standard");
show("scot 295k add", 295000, "scotland", "additional");
show("scot FTB 295k", 295000, "scotland", "first");

console.log("\n== Wales");
for (const price of [180000, 225000, 250000, 295000, 400000, 750000, 1000000]) {
  const s = propertyTax(price, "wales", "standard"), a = propertyTax(price, "wales", "additional");
  console.log(`${m(price)}: main ${m(s.total)} | higher ${m(a.total)}`);
}
show("wales 295k", 295000, "wales", "standard");
show("wales 295k add", 295000, "wales", "additional");
show("wales FTB 295k", 295000, "wales", "first");

console.log("\n== Same 295k across nations");
for (const n of ["england", "scotland", "wales"] as Nation[])
  for (const b of ["standard", "first", "additional"] as BuyerType[]) console.log(`${n} ${b}: ${m(propertyTax(295000, n, b).total)}`);

console.log("\n== Official worked examples (revenue.scot) and prose");
show("scot 235k", 235000, "scotland", "standard");
show("scot 875k", 875000, "scotland", "standard");
console.log(`FTB saving at 300k: ${m(propertyTax(300000, "england", "standard").total - propertyTax(300000, "england", "first").total)}; at 500k: ${m(propertyTax(500000, "england", "standard").total - propertyTax(500000, "england", "first").total)}`);
console.log(`Cliff 500k -> 505k extra tax ${m(propertyTax(505000, "england", "first").total - propertyTax(500000, "england", "first").total)}`);
console.log(`Scot FTB max saving ${m(propertyTax(400000, "scotland", "standard").total - propertyTax(400000, "scotland", "first").total)}`);
console.log(`Additional 295k surcharge part ${m(propertyTax(295000, "england", "additional").total - propertyTax(295000, "england", "standard").total)} = 5% of price ${m(295000 * 0.05)}`);
