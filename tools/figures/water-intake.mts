// Figures for src/content/health/water-intake.ts.
// Run: node tools/figures/water-intake.mts
import { waterLitres } from "../../src/formulas/health.ts";

const US_FL_OZ_PER_L = 33.814; // as the calculator uses it
const CUP_L = 0.25; // the calculator's cup

console.log("== Worked example: 70 kg");
const base = waterLitres(70, 0, 0, 0);
console.log(`baseline ${base.toFixed(2)} L | + 60 min exercise ${waterLitres(70, 0.7, 0, 0).toFixed(2)} L | + hot climate ${waterLitres(70, 0.7, 0.6, 0).toFixed(2)} L`);
console.log(`baseline in US fl oz ${(base * US_FL_OZ_PER_L).toFixed(0)} | cups (250 ml) ${(base / CUP_L).toFixed(1)}`);

console.log("== Baseline by body weight: liters | cups of 250 ml (rounded) | with 60 min exercise");
for (const w of [50, 60, 70, 80, 90, 100]) {
  const L = waterLitres(w, 0, 0, 0);
  console.log(`${w} kg: ${L.toFixed(2)} L | ${Math.round(L / CUP_L)} | ${waterLitres(w, 0.7, 0, 0).toFixed(2)} L`);
}
