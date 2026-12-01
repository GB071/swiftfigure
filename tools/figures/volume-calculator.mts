// Figures for src/content/math/volume-calculator.ts.
// Run: node tools/figures/volume-calculator.mts
import { VOLUME_SHAPES } from "../../src/formulas/geometry.ts";

const V = (k: string, v: Record<string, number>) => VOLUME_SHAPES[k].calc(v);
console.log("== Worked examples (m3, liters = m3 x 1000)");
console.log("box 2 x 3 x 1.5:", V("box", { l: 2, w: 3, h: 1.5 }), "m3 =", V("box", { l: 2, w: 3, h: 1.5 }) * 1000, "L");
console.log("cylinder r 0.5 h 2:", V("cylinder", { r: 0.5, h: 2 }).toFixed(4), "m3 =", (V("cylinder", { r: 0.5, h: 2 }) * 1000).toFixed(1), "L");
console.log("sphere r 3:", V("sphere", { r: 3 }).toFixed(4), "m3");
console.log("cone r 2 h 6:", V("cone", { r: 2, h: 6 }).toFixed(4), "m3");
console.log("pyramid, square base 4 m (base area 16 m2), h 6:", V("pyramid", { base: 4 * 4, h: 6 }).toFixed(4), "m3");
console.log("== Cube scaling");
for (const s of [1, 2, 3, 4]) console.log(`side ${s}: ${V("cube", { side: s })} m3`);
// Exact definitions: US gallon = 231 in3 = 231 x 2.54^3 cm3 = 3.785411784 L;
// imperial gallon = 4.54609 L (UK Weights and Measures Act 1985).
const us = (231 * 2.54 ** 3) / 1000;
const uk = 4.54609;
console.log("== Gallons");
console.log("US gallon L:", us.toFixed(9), " UK gallon L:", uk);
console.log("UK larger than US by", ((uk / us - 1) * 100).toFixed(2), "%");
console.log("US smaller than UK by", ((1 - us / uk) * 100).toFixed(2), "%");
console.log("ft3 in L:", (0.3048 ** 3 * 1000).toFixed(4), " m3 in ft3:", (1 / 0.3048 ** 3).toFixed(4));
