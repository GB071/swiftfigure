// Figures for src/content/health/ideal-weight-calculator.ts.
// Run: node tools/figures/ideal-weight-calculator.mts
import { bmiHealthyRange, idealWeights } from "../../src/formulas/health.ts";

const kg = (x: number) => x.toFixed(1) + " kg";
const ftIn = (cm: number) => {
  const total = Math.round(cm / 2.54);
  return `${Math.floor(total / 12)}'${total % 12}"`;
};

console.log("== Worked example: man, 175 cm");
const inches = 175 / 2.54;
console.log(`above 152.4 cm: ${(175 - 152.4).toFixed(1)} cm = ${(inches - 60).toFixed(1)} in (exact ${inches - 60})`);
const m = idealWeights("male", 175);
console.log(`Devine ${kg(m.devine)} | Robinson ${kg(m.robinson)} | Miller ${kg(m.miller)} | BMI 22 ${kg(m.bmi22)} | average ${kg(m.average)}`);
const all = [m.devine, m.robinson, m.miller, m.bmi22];
console.log(`spread (max - min): ${(Math.max(...all) - Math.min(...all)).toFixed(1)} kg (from ${kg(Math.min(...all))} to ${kg(Math.max(...all))})`);
console.log(`healthy BMI range at 175 cm: ${bmiHealthyRange("metric", 1.75)}`);

console.log("== Same height, woman, 175 cm");
const f = idealWeights("female", 175);
console.log(`Devine ${kg(f.devine)} | Robinson ${kg(f.robinson)} | Miller ${kg(f.miller)} | BMI 22 ${kg(f.bmi22)} | average ${kg(f.average)}`);
console.log(
  `man - woman gap: Devine ${(m.devine - f.devine).toFixed(1)} | Robinson ${(m.robinson - f.robinson).toFixed(1)} | Miller ${(m.miller - f.miller).toFixed(1)} | BMI 22 ${(m.bmi22 - f.bmi22).toFixed(1)}`,
);

console.log("== Gap between the three height formulas (max - min) by height");
for (const cm of [155, 165, 175, 185, 195])
  for (const sex of ["male", "female"]) {
    const r = idealWeights(sex, cm);
    const three = [r.devine, r.robinson, r.miller];
    console.log(`${cm} cm ${sex}: ${(Math.max(...three) - Math.min(...three)).toFixed(1)} kg`);
  }

console.log("== Healthy weight range by height (BMI 18.5-24.9)");
for (const cm of [155, 160, 165, 170, 175, 180, 185, 190]) {
  const range = bmiHealthyRange("metric", cm / 100);
  const [lo, hi] = range.replace(" kg", "").split(" - ").map(Number);
  console.log(`${cm} cm (${ftIn(cm)}): ${range} (width ${(hi - lo).toFixed(1)} kg)`);
}
