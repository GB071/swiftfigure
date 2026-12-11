// Figures for src/content/health/calorie-calculator.ts.
// Run: node tools/figures/calorie-calculator.mts
import { bmrMifflin, calorieFloor, macros, targetCalories } from "../../src/formulas/health.ts";

const k = (x: number) => Math.round(x).toLocaleString("en-US");

console.log("== Worked example: man, 30, 175 cm, 70 kg, lightly active (1.375)");
const bmr = bmrMifflin("male", 70, 175, 30);
console.log(`BMR ${k(bmr)} (exact ${bmr}) | TDEE ${k(bmr * 1.375)}`);
for (const goal of [0, -500, -1000, 500]) {
  const t = targetCalories(bmr, 1.375, goal, "male");
  const kgWeek = ((t.calories - bmr * 1.375) * 7) / 7700; // 7,700 kcal per kg, as the article states
  console.log(`goal ${goal}: target ${k(t.calories)}${t.raised ? ` (raised from ${k(t.unfloored)} to the floor)` : ""} | change ${kgWeek.toFixed(2)} kg/week`);
}
console.log(`floors: women ${k(calorieFloor("female"))}, men ${k(calorieFloor("male"))}`);

console.log("== Macros at the -500 target");
const m = macros(targetCalories(bmr, 1.375, -500, "male").calories);
console.log(`carbs ${k(m.carbs)} g | protein ${k(m.protein)} g | fat ${k(m.fat)} g`);
// Dietary Guidelines for Americans 2025-2030: protein 1.2-1.6 g per kg of body weight a day.
console.log(`protein goal 1.2-1.6 g/kg at 70 kg: ${k(1.2 * 70)}-${k(1.6 * 70)} g`);
