// Figures for src/content/financial/gold-value-calculator.ts.
// Run: node tools/figures/gold-value-calculator.mts
// Uses the calculator's own functions. Prices are EXAMPLES, not quotes:
// $3,800 and GBP 2,800 per troy ounce.
import {
  goldValue,
  karatFraction,
  offerPercent,
  OUNCE_G,
  PENNYWEIGHT_G,
  pricePerGram,
  PURITIES,
  TROY_OUNCE_G,
  type GoldInput,
} from "../../src/formulas/gold.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => s + fmtNum(x, 2);
const show = (label: string, i: GoldInput, s = "$") => {
  const r = goldValue(i);
  console.log(
    `${label}: ${i.weight} ${i.weightUnit} at ${i.fineness} and ${m(i.price, s)}/${i.priceUnit} -> grams ${fmtNum(r.grams, 2)} | pure ${fmtNum(r.pureGrams, 2)} g = ${fmtNum(r.pureTroyOunces, 4)} oz t | pure/g ${m(r.perGramPure, s)} | item/g ${m(r.perGramItem, s)} | VALUE ${m(r.value, s)}`,
  );
  return r;
};

console.log("== Units");
console.log(`troy ounce ${TROY_OUNCE_G} g | pennyweight ${PENNYWEIGHT_G} g | kitchen ounce ${OUNCE_G} g`);
console.log(`kitchen ounce is ${fmtNum((1 - OUNCE_G / TROY_OUNCE_G) * 100, 1)}% lighter than a troy ounce; troy ounce is ${fmtNum((TROY_OUNCE_G / OUNCE_G - 1) * 100, 1)}% heavier`);
console.log(`1 kg = ${fmtNum(1000 / TROY_OUNCE_G, 2)} troy ounces | 1 oz t = 20 dwt | 1 g = ${fmtNum(1 / PENNYWEIGHT_G, 3)} dwt`);

console.log("\n== Defaults");
const d = show("default", { weight: 10, weightUnit: "g", fineness: 585, price: 3800, priceUnit: "ozt" });

console.log("\n== Karat fraction vs hallmark");
for (const p of PURITIES) {
  const k = parseInt(p.karat);
  console.log(`${p.karat}: ${k}/24 = ${fmtNum(karatFraction(k) * 100, 2)}% | hallmark ${p.value} = ${fmtNum(+p.value / 10, 1)}%`);
}

console.log("\n== Value per gram of each purity at $3,800 and GBP 2,800 per oz t");
console.log(`pure per gram: ${m(pricePerGram(3800, "ozt"))} | ${m(pricePerGram(2800, "ozt"), "GBP ")}`);
for (const p of PURITIES) {
  const us = goldValue({ weight: 1, weightUnit: "g", fineness: +p.value, price: 3800, priceUnit: "ozt" });
  const uk = goldValue({ weight: 1, weightUnit: "g", fineness: +p.value, price: 2800, priceUnit: "ozt" });
  console.log(`${p.karat} (${p.value}): ${m(us.value)} per gram | ${m(uk.value, "GBP ")} per gram`);
}

console.log("\n== Default weight (10 g) at each purity, $3,800");
for (const p of PURITIES) show(p.karat, { weight: 10, weightUnit: "g", fineness: +p.value, price: 3800, priceUnit: "ozt" });

console.log("\n== Worked examples");
show("US 14k chain 15 dwt", { weight: 15, weightUnit: "dwt", fineness: 585, price: 3800, priceUnit: "ozt" });
show("US 10k class ring 9 g", { weight: 9, weightUnit: "g", fineness: 417, price: 3800, priceUnit: "ozt" });
show("UK 9ct ring 3.5 g", { weight: 3.5, weightUnit: "g", fineness: 375, price: 2800, priceUnit: "ozt" }, "GBP ");
show("UK 18ct band 6 g", { weight: 6, weightUnit: "g", fineness: 750, price: 2800, priceUnit: "ozt" }, "GBP ");
show("24k 1 oz t bar", { weight: 1, weightUnit: "ozt", fineness: 999, price: 3800, priceUnit: "ozt" });
show("price per gram input 122.17", { weight: 10, weightUnit: "g", fineness: 585, price: 122.17, priceUnit: "g" });

console.log("\n== Kitchen scale mistake: 1 oz on a kitchen scale entered as troy");
const kitchen = show("weighed 1 oz kitchen, 14k, as oz", { weight: 1, weightUnit: "oz", fineness: 585, price: 3800, priceUnit: "ozt" });
const wrong = show("same entered as oz t", { weight: 1, weightUnit: "ozt", fineness: 585, price: 3800, priceUnit: "ozt" });
console.log(`overstated by ${m(wrong.value - kitchen.value)}`);

console.log("\n== Offer comparison on the default");
for (const o of [500, 600, 650]) console.log(`offer $${o}: ${fmtNum(offerPercent(o, d.value)!, 1)}% of ${m(d.value)}`);
