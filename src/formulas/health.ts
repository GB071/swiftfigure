// Health maths: BMI, BMR/TDEE (Mifflin-St Jeor), US Navy body fat, ideal
// weight formulas, water intake. Exact ports of the static pages' scripts,
// shared by the calculators and by any script that generates article figures.

import { DAY, parseDay, today } from "./dates";

export const LB_PER_KG = 0.453592; // kg per lb, as the static pages use it

/* ------------------------------------------------------------------ BMI */

export type BmiUnit = "metric" | "imperial";

/** Height in metres from either unit system (ft/in use 0.3048 / 0.0254). */
export function heightMetres(unit: BmiUnit, cm: number, ft: number, inch: number): number {
  return unit === "metric" ? cm / 100 : ft * 0.3048 + inch * 0.0254;
}

/** BMI; 0 when height is 0. `weight` is kg (metric) or lb (imperial). */
export function bmi(unit: BmiUnit, hm: number, weight: number): number {
  const kg = unit === "metric" ? weight : weight * LB_PER_KG;
  return hm > 0 ? kg / (hm * hm) : 0;
}

export function bmiCategory(b: number): string {
  if (b < 18.5) return "Underweight";
  if (b < 25) return "Normal weight";
  if (b < 30) return "Overweight";
  return "Obese";
}

/** Healthy weight range text (BMI 18.5 - 24.9) in the unit system's weight unit. */
export function bmiHealthyRange(unit: BmiUnit, hm: number): string {
  const lo = 18.5 * hm * hm;
  const hi = 24.9 * hm * hm;
  if (unit === "metric") return lo.toFixed(1) + " - " + hi.toFixed(1) + " kg";
  return (lo / LB_PER_KG).toFixed(1) + " - " + (hi / LB_PER_KG).toFixed(1) + " lb";
}

/** Metric -> imperial field values when the unit system is switched. */
export function bmiToImperial(cm: number, kg: number): { ft: string; inch: string; weight: string } {
  const totalIn = cm / 2.54;
  return { ft: String(Math.floor(totalIn / 12)), inch: String(Math.round(totalIn % 12)), weight: (kg / LB_PER_KG).toFixed(1) };
}

/** Imperial -> metric field values when the unit system is switched. */
export function bmiToMetric(ft: number, inch: number, lb: number): { cm: string; weight: string } {
  const totalIn = ft * 12 + inch;
  return { cm: String(Math.round(totalIn * 2.54)), weight: (lb * LB_PER_KG).toFixed(1) };
}

/* ------------------------------------------------------------ BMR / TDEE */

export type Sex = "male" | "female";

/** Mifflin-St Jeor BMR in kcal/day. Weight kg, height cm, age years. */
export function bmrMifflin(sex: string, weightKg: number, heightCm: number, age: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
}

/** Calorie calculator target: BMR x activity + goal, floored at 1000 kcal. */
export function targetCalories(bmr: number, activity: number, goal: number): number {
  return Math.max(1000, bmr * activity + goal);
}

/** 50/25/25 macro split in grams (4 kcal/g carbs and protein, 9 kcal/g fat). */
export function macros(cal: number): { carbs: number; protein: number; fat: number } {
  return { carbs: (cal * 0.5) / 4, protein: (cal * 0.25) / 4, fat: (cal * 0.25) / 9 };
}

/* -------------------------------------------------------------- Body fat */

/**
 * US Navy (Hodgdon-Beckett) body fat % from centimetre measurements,
 * clamped to 0..60. Hip is used for women only.
 */
export function navyBodyFat(sex: string, heightCm: number, neck: number, waist: number, hip: number): number {
  let bf: number;
  if (sex === "male") {
    const d = 1.0324 - 0.19077 * Math.log10(Math.max(1, waist - neck)) + 0.15456 * Math.log10(Math.max(1, heightCm));
    bf = 495 / d - 450;
  } else {
    const d = 1.29579 - 0.35004 * Math.log10(Math.max(1, waist + hip - neck)) + 0.221 * Math.log10(Math.max(1, heightCm));
    bf = 495 / d - 450;
  }
  if (!isFinite(bf) || bf < 0) bf = 0;
  if (bf > 60) bf = 60;
  return bf;
}

export function bodyFatCategory(sex: string, bf: number): string {
  if (sex === "male") {
    if (bf < 6) return "Essential";
    if (bf < 14) return "Athletes";
    if (bf < 18) return "Fitness";
    if (bf < 25) return "Average";
    return "Obese";
  }
  if (bf < 14) return "Essential";
  if (bf < 21) return "Athletes";
  if (bf < 25) return "Fitness";
  if (bf < 32) return "Average";
  return "Obese";
}

/** BMI from kg and cm, as the body fat page shows it; 0 when height is 0. */
export function bmiMetric(weightKg: number, heightCm: number): number {
  return heightCm > 0 ? weightKg / Math.pow(heightCm / 100, 2) : 0;
}

/* ---------------------------------------------------------- Ideal weight */

export function idealWeights(sex: string, cm: number): { devine: number; robinson: number; miller: number; bmi22: number; average: number } {
  const inches = cm / 2.54;
  const over5 = Math.max(0, inches - 60);
  let devine: number, robinson: number, miller: number;
  if (sex === "male") {
    devine = 50 + 2.3 * over5;
    robinson = 52 + 1.9 * over5;
    miller = 56.2 + 1.41 * over5;
  } else {
    devine = 45.5 + 2.3 * over5;
    robinson = 49 + 1.7 * over5;
    miller = 53.1 + 1.36 * over5;
  }
  const bmi22 = 22 * Math.pow(cm / 100, 2);
  return { devine, robinson, miller, bmi22, average: (devine + robinson + miller + bmi22) / 4 };
}

/* ---------------------------------------------------------- Water intake */

/** Litres per day: 33 mL per kg plus activity, climate and special additions (litres). */
export function waterLitres(weightKg: number, activity: number, climate: number, special: number): number {
  return weightKg * 0.033 + activity + climate + special;
}

/* ------------------------------------------------------------- Pregnancy */

/**
 * Due date maths. `dateValue` is a calendar day "YYYY-MM-DD" (see
 * ./dates.ts: UTC-midnight Date, read in UTC); `now` is the current time in
 * ms, reduced to the visitor's local calendar day, so the week count and
 * days left are whole days and the same in every time zone. Returns null for
 * an invalid date.
 */
export function pregnancy(method: string, dateValue: string, cycleDays: number, now: number) {
  const inp = parseDay(dateValue);
  if (!inp) return null;
  let lmp: Date, due: Date, conc: Date;
  if (method === "lmp") {
    lmp = inp;
    const cyc = cycleDays || 28;
    conc = new Date(lmp.getTime() + (cyc - 14) * DAY);
    due = new Date(lmp.getTime() + 280 * DAY);
  } else {
    conc = inp;
    due = new Date(conc.getTime() + 266 * DAY);
    lmp = new Date(conc.getTime() - 14 * DAY);
  }
  const t = today(new Date(now)).getTime();
  const days = Math.floor((t - lmp.getTime()) / DAY);
  const weeks = Math.max(0, Math.floor(days / 7));
  const dayOfWeek = Math.max(0, days % 7);
  const trimester = weeks < 13 ? "First" : weeks < 27 ? "Second" : "Third";
  const daysLeft = Math.max(0, Math.ceil((due.getTime() - t) / DAY));
  return { lmp, due, conc, weeks, dayOfWeek, trimester, daysLeft };
}
