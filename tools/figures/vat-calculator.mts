// Figures for src/content/business/vat-calculator.ts.
// Run: node tools/figures/vat-calculator.mts
// Uses the calculator's own functions; money is shown to 2 decimals as on the page.
import { addVat, removeVat, vatFractionOfGross } from "../../src/formulas/vat.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const add = (label: string, net: number, rate: number, s = "$") => {
  const r = addVat(net, rate);
  console.log(`${label}: add ${rate}% to ${m(net, s)} -> VAT ${m(r.vat, s)} | gross ${m(r.gross, s)}`);
};
const rem = (label: string, gross: number, rate: number, s = "$") => {
  const r = removeVat(gross, rate);
  console.log(`${label}: remove ${rate}% from ${m(gross, s)} -> net ${m(r.net, s)} | VAT ${m(r.vat, s)}`);
};

console.log("== Defaults");
add("default add", 100, 20);
rem("default remove", 120, 20);

console.log("\n== The common mistake: gross x (1 - rate) vs gross / (1 + rate)");
for (const [g, rate, s] of [[120, 20, "GBP "], [240, 20, "GBP "], [1000, 20, "GBP "], [105, 5, "GBP "], [121, 21, "EUR "]] as const) {
  const right = removeVat(g, rate).net;
  const wrong = g * (1 - rate / 100);
  console.log(`gross ${m(g, s)} at ${rate}%: right net ${m(right, s)}, wrong net ${m(wrong, s)}, error ${m(right - wrong, s)}; re-adding VAT to wrong net gives ${m(addVat(wrong, rate).gross, s)}`);
}

console.log("\n== VAT share of a gross price");
for (const rate of [5, 20, 21, 25]) console.log(`${rate}%: fraction ${fmtNum(vatFractionOfGross(rate) * 100, 4)}% of gross (1/${fmtNum(1 / vatFractionOfGross(rate), 2)})`);

console.log("\n== Table: adding 20% UK VAT");
for (const net of [10, 25, 50, 100, 250, 500, 1000, 5000]) add("20%", net, 20, "GBP ");

console.log("\n== Table: removing 20% UK VAT");
for (const g of [10, 25, 50, 100, 250, 500, 1000, 5000]) rem("20%", g, 20, "GBP ");

console.log("\n== Other rates");
add("5% reduced", 80, 5, "GBP ");
rem("5% reduced", 84, 5, "GBP ");
add("0%", 80, 0, "GBP ");
add("21% example", 250, 21, "EUR ");
rem("21% example", 302.5, 21, "EUR ");
add("19% example", 250, 19, "EUR ");
add("25% example", 250, 25, "EUR ");

console.log("\n== Worked example: freelancer invoice and a receipt");
add("invoice", 2450, 20, "GBP ");
rem("receipt", 89.99, 20, "GBP ");
const rec = removeVat(89.99, 20);
console.log(`receipt via 1/6: ${m(89.99 / 6, "GBP ")}; check net + vat = ${m(rec.net + rec.vat, "GBP ")}`);
add("US-style quote 8%", 1200, 8);
