// Figures for src/content/conversion/temperature-converter.ts.
// Run: node tools/figures/temperature-converter.mts
import { convertTemperature } from "../../src/formulas/units.ts";

console.log("== Comparison chart (C | F | K)");
for (const c of [-273.15, -40, 0, 10, 20, 25, 30, 37, 40, 100, 180]) console.log(`${c} | ${convertTemperature(c, "C", "F")} | ${convertTemperature(c, "C", "K")}`);
console.log("== Zero Fahrenheit (freezer)");
console.log(`0 F = ${convertTemperature(0, "F", "C")} C = ${convertTemperature(0, "F", "K")} K; -18 C = ${convertTemperature(-18, "C", "F")} F`);
console.log("== Worked examples");
console.log(`25 C = ${convertTemperature(25, "C", "F")} F; 98.6 F = ${convertTemperature(98.6, "F", "C")} C; 25 C = ${convertTemperature(25, "C", "K")} K`);
console.log(`Mental estimate (2C + 30) vs true: 20 C -> ${2 * 20 + 30} vs ${convertTemperature(20, "C", "F")}; 30 C -> ${2 * 30 + 30} vs ${convertTemperature(30, "C", "F")}`);
console.log(`Fever 38 C = ${convertTemperature(38, "C", "F")} F; fridge 4 C = ${convertTemperature(4, "C", "F")} F`);
