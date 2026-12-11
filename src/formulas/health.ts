// Health maths: BMI, BMR/TDEE (Mifflin-St Jeor), US Navy body fat, ideal
// weight formulas, water intake. Exact ports of the static pages' scripts,
// shared by the calculators and by any script that generates article figures.

import { DAY, parseDay, today } from "./dates.ts";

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

/**
 * WHO adult category. Classifies the value as displayed (one decimal), so a
 * BMI shown as "25.0" is Overweight, matching the 25.0-29.9 row. (The old
 * page classified the unrounded value: 24.97 showed "25.0" but "Normal".)
 */
export function bmiCategory(b: number): string {
  b = Math.round(b * 10) / 10;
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

/** True when every value is a finite number above zero (an empty field reads as 0). */
export function allPositive(...values: number[]): boolean {
  return values.every((v) => Number.isFinite(v) && v > 0);
}

export type Sex = "male" | "female";

/** Mifflin-St Jeor BMR in kcal/day. Weight kg, height cm, age years. */
export function bmrMifflin(sex: string, weightKg: number, heightCm: number, age: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
}

/**
 * Lowest daily target the calorie calculator shows: 1,200 kcal for women and
 * 1,500 kcal for men (owner decision 2026-12-01; the old page used 1,000 for
 * both): the lower ends of the 2013 AHA/ACC/TOS weight-loss ranges, 1,200-1,500
 * kcal/day for women and 1,500-1,800 for men (checked 2026-12-11).
 */
export function calorieFloor(sex: string): number {
  return sex === "male" ? 1500 : 1200;
}

/**
 * Calorie calculator target: BMR x activity + goal, raised to the floor for
 * the given sex. `raised` is true when the floor was applied.
 */
export function targetCalories(bmr: number, activity: number, goal: number, sex: string): { calories: number; raised: boolean; unfloored: number } {
  const unfloored = bmr * activity + goal;
  const floor = calorieFloor(sex);
  return unfloored < floor ? { calories: floor, raised: true, unfloored } : { calories: unfloored, raised: false, unfloored };
}

/** 50/25/25 macro split in grams (4 kcal/g carbs and protein, 9 kcal/g fat). */
export function macros(cal: number): { carbs: number; protein: number; fat: number } {
  return { carbs: (cal * 0.5) / 4, protein: (cal * 0.25) / 4, fat: (cal * 0.25) / 9 };
}

/* -------------------------------------------------------------- Body fat */

/**
 * US Navy body fat % from centimeter measurements, clamped to 0..60. Hip is
 * used for women only.
 */
export function navyBodyFat(sex: string, heightCm: number, neck: number, waist: number, hip: number): number {
  let bf = navyBodyFatRaw(sex, heightCm, neck, waist, hip);
  if (!isFinite(bf) || bf < 0) bf = 0;
  if (bf > 60) bf = 60;
  return bf;
}

/**
 * The unclamped US Navy estimate (nonsense for impossible measurements; see
 * bodyFatProblem). This is the inch form the Navy uses: rounded, it
 * reproduces every cell of Tables 2 and 3 in Navy Guide 4 (April 2021),
 * checked 2026-12-11. The widely copied metric "body density" form
 * (495 / (1.0324 - ...) - 450) is a different fit and misses up to about 1.5
 * points, so it is not used.
 */
export function navyBodyFatRaw(sex: string, heightCm: number, neck: number, waist: number, hip: number): number {
  const IN = 2.54;
  const heightIn = Math.max(1, heightCm) / IN;
  if (sex === "male") {
    return 86.01 * Math.log10(Math.max(1, waist - neck) / IN) - 70.041 * Math.log10(heightIn) + 36.76;
  }
  return 163.205 * Math.log10(Math.max(1, waist + hip - neck) / IN) - 97.684 * Math.log10(heightIn) - 78.387;
}

/**
 * Why these measurements cannot give a body fat figure, or null when they
 * can. The formula takes log10(waist - neck) for men and
 * log10(waist + hip - neck) for women, so those must be positive; a result
 * outside 0-60% means the inputs are outside what the equation was fitted on.
 */
export function bodyFatProblem(sex: string, heightCm: number, neck: number, waist: number, hip: number): string | null {
  const female = sex !== "male";
  if (!allPositive(heightCm, neck, waist) || (female && !allPositive(hip))) {
    return female ? "Enter your height, neck, waist and hip measurements." : "Enter your height, neck and waist measurements.";
  }
  if (!female && waist <= neck) return "Waist must be larger than neck. Check both measurements.";
  if (female && waist + hip <= neck) return "Waist plus hip must be larger than neck. Check the measurements.";
  const raw = navyBodyFatRaw(sex, heightCm, neck, waist, hip);
  if (!isFinite(raw) || raw < 0 || raw > 60) return "These measurements are outside the range the US Navy formula covers. Check them.";
  return null;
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

/** Height in cm at which the Devine, Robinson and Miller formulas start (5 ft). */
export const FIVE_FEET_CM = 152.4;

/**
 * Devine (1974), Robinson (1983) and Miller (1983): a base weight at 5 ft
 * plus a fixed amount per inch above it, and the weight at BMI 22. Below
 * 5 ft the formulas are not defined; they are held at the base weight.
 */
export function idealWeights(sex: string, cm: number): { devine: number; robinson: number; miller: number; bmi22: number; average: number } {
  const inches = cm / 2.54;
  const over5 = Math.max(0, inches - 60);
  let devine: number, robinson: number, miller: number;
  if (sex === "male") {
    devine = 50 + 2.3 * over5;
    robinson = 51.65 + 1.85 * over5;
    miller = 56.2 + 1.41 * over5;
  } else {
    devine = 45.5 + 2.3 * over5;
    robinson = 48.67 + 1.65 * over5;
    miller = 53.1 + 1.36 * over5;
  }
  const bmi22 = 22 * Math.pow(cm / 100, 2);
  return { devine, robinson, miller, bmi22, average: (devine + robinson + miller + bmi22) / 4 };
}

/* ---------------------------------------------------------- Water intake */

/**
 * Share of total water that comes from drinks rather than food: "About 80
 * percent of people's total water intake comes from drinking water and
 * beverages" (US National Academies, 2004 water report; checked 2026-12-11).
 */
export const WATER_FROM_DRINKS = 0.8;

/** Litres per day of total fluid (food and drinks): 33 mL per kg plus activity, climate and special additions (litres). */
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
 *
 * LMP method: Naegele's rule with the cycle-length correction (Parikh's
 * rule): EDD = LMP + 280 + (cycle - 28) days. Conception is EDD - 266 days
 * and gestational age is counted from EDD - 280 days, so the week,
 * trimester and days left all agree with the adjusted due date. (The old
 * page moved only the conception date and kept the due date at LMP + 280.)
 * Conception method: EDD = conception + 266 days; LMP = conception - 14.
 *
 * `status` is "future" when the dating start is after today and "past" when
 * gestation would be over about 44 weeks; the week, trimester and days left
 * are only meaningful when it is "ok".
 */
export function pregnancy(method: string, dateValue: string, cycleDays: number, now: number) {
  const inp = parseDay(dateValue);
  if (!inp) return null;
  let lmp: Date, due: Date, conc: Date;
  if (method === "lmp") {
    lmp = inp;
    const cyc = cycleDays || 28;
    due = new Date(lmp.getTime() + (280 + cyc - 28) * DAY);
    conc = new Date(due.getTime() - 266 * DAY);
  } else {
    conc = inp;
    due = new Date(conc.getTime() + 266 * DAY);
    lmp = new Date(conc.getTime() - 14 * DAY);
  }
  const start = due.getTime() - 280 * DAY;
  const t = today(new Date(now)).getTime();
  const days = Math.floor((t - start) / DAY);
  const status: "ok" | "future" | "past" = days < 0 ? "future" : days > MAX_GESTATION_DAYS ? "past" : "ok";
  const weeks = Math.max(0, Math.floor(days / 7));
  const dayOfWeek = Math.max(0, days % 7);
  // NHS trimesters (checked 2026-12-11): the second starts at 13 weeks 0 days,
  // the third at 28 weeks 0 days (the third started at 27 weeks until then).
  const trimester = weeks < 13 ? "First" : weeks < 28 ? "Second" : "Third";
  const daysLeft = Math.max(0, Math.ceil((due.getTime() - t) / DAY));
  return { lmp, due, conc, weeks, dayOfWeek, trimester, daysLeft, status };
}

/** Gestation in days above which no week or trimester is shown: about 44 weeks. */
export const MAX_GESTATION_DAYS = 44 * 7;

/** Why a cycle length cannot be used, or null (0 = empty field, which means 28). */
export function cycleProblem(cycleDays: number): string | null {
  if (cycleDays === 0) return null;
  if (!(cycleDays >= 20 && cycleDays <= 45)) return "Cycle length must be between 20 and 45 days. With very irregular cycles, a dating scan is more reliable.";
  return null;
}

/* -------------------------------------------------------------- Sources */
// Read on 2026-12-11. These are rules with no fixed period, so each is due for
// a re-check a year later (tests/rates-review.test.ts). The body fat tool has
// none yet: the US Navy equations' original reports could not be read.

const HEALTH_REVIEW = { checked: "2026-12-11", by: "2027-12-11" } as const;

const CDC_BMI_CATEGORIES = { label: "Adult BMI categories", publisher: "CDC", url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" };
const MIFFLIN_1990 = {
  label: "Mifflin et al. (1990), A new predictive equation for resting energy expenditure in healthy individuals",
  publisher: "American Journal of Clinical Nutrition, via PubMed",
  url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
};

export const BODY_FAT_SOURCES = {
  review: HEALTH_REVIEW,
  note: "The US Navy circumference equations, checked against the body fat tables in the Navy's own assessment guide.",
  links: [
    {
      label: "Guide 4: Body Composition Assessment (April 2021), Tables 2 and 3",
      publisher: "US Navy (Navy Reserve)",
      url: "https://www.navyreserve.navy.mil/Portals/35/SSO%20Documents/Guide%2004-Body%20Composition%20Assessment-BCA-APR%202021.pdf",
    },
  ],
} as const;

export const BMI_SOURCES = {
  review: HEALTH_REVIEW,
  note: "Adult BMI categories and the healthy range from the CDC and WHO, and the lower thresholds the NHS uses for some ethnic groups.",
  links: [
    CDC_BMI_CATEGORIES,
    { label: "BMI frequently asked questions", publisher: "CDC", url: "https://www.cdc.gov/bmi/faq/index.html" },
    { label: "Obesity and overweight fact sheet", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" },
    { label: "What is the body mass index (BMI)?", publisher: "NHS", url: "https://www.nhs.uk/common-health-questions/lifestyle/what-is-the-body-mass-index-bmi/" },
    { label: "Obesity", publisher: "NHS", url: "https://www.nhs.uk/conditions/obesity/" },
  ],
} as const;

export const BMR_SOURCES = {
  review: HEALTH_REVIEW,
  official: false,
  note: "The Mifflin-St Jeor equation from its 1990 paper, a review of how accurate it is, and FAO/WHO/UNU guidance on energy needs and activity levels.",
  links: [
    MIFFLIN_1990,
    {
      label: "Frankenfield et al. (2005), Comparison of predictive equations for resting metabolic rate: a systematic review",
      publisher: "Journal of the American Dietetic Association, via PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/15883556/",
    },
    { label: "Human energy requirements, chapter 5", publisher: "FAO, WHO and UNU", url: "https://www.fao.org/4/y5686e/y5686e07.htm" },
  ],
} as const;

export const CALORIE_SOURCES = {
  review: HEALTH_REVIEW,
  official: false,
  note: "Energy needs from the Mifflin-St Jeor equation, US calorie ranges for weight loss, and US guidance on macronutrients and calories per gram.",
  links: [
    MIFFLIN_1990,
    {
      label: "2013 AHA/ACC/TOS guideline for the management of overweight and obesity in adults",
      publisher: "Circulation, via PubMed Central",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5819889/",
    },
    { label: "Dietary Guidelines for Americans 2025-2030 (protein goal)", publisher: "USDA and HHS", url: "https://www.realfood.gov/documents/DGA.pdf" },
    {
      label: "Dietary Guidelines for Americans 2020-2025, Appendix 1 (macronutrient ranges)",
      publisher: "USDA and HHS",
      url: "https://www.dietaryguidelines.gov/sites/default/files/2020-12/Dietary_Guidelines_for_Americans_2020-2025.pdf",
    },
    { label: "Food and Nutrition Information Center (calories per gram)", publisher: "USDA National Agricultural Library", url: "https://www.nal.usda.gov/programs/fnic" },
  ],
} as const;

export const IDEAL_WEIGHT_SOURCES = {
  review: HEALTH_REVIEW,
  official: false,
  note: "The Robinson formula from its 1983 paper, a review of where the ideal body weight formulas came from, and the CDC's healthy BMI range.",
  links: [
    {
      label: "Robinson et al. (1983), Determination of ideal body weight for drug dosage calculations",
      publisher: "American Journal of Hospital Pharmacy, via PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/6869387/",
    },
    {
      label: "Pai and Paloucek (2000), The origin of the \"ideal\" body weight equations",
      publisher: "Annals of Pharmacotherapy, via PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/10981254/",
    },
    CDC_BMI_CATEGORIES,
  ],
} as const;

export const PREGNANCY_SOURCES = {
  review: HEALTH_REVIEW,
  official: false,
  note: "Due date, trimester and term conventions from the NHS, ACOG and the MSD Manual. The calculator follows the NHS trimesters.",
  links: [
    { label: "Due date calculator", publisher: "NHS", url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/" },
    { label: "12 weeks pregnant", publisher: "NHS", url: "https://www.nhs.uk/pregnancy/week-by-week/1-to-12/12-weeks/" },
    {
      label: "ACOG Committee Opinion No. 579, Definition of term pregnancy",
      publisher: "Obstetrics & Gynecology, via PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/24150030/",
    },
    {
      label: "Detecting and dating a pregnancy",
      publisher: "MSD Manual Consumer Version",
      url: "https://www.msdmanuals.com/home/women-s-health-issues/normal-pregnancy/detecting-and-dating-a-pregnancy",
    },
  ],
} as const;

export const WATER_SOURCES = {
  review: HEALTH_REVIEW,
  note: "Total water reference values, including the extra for pregnancy and breastfeeding, from EFSA and the US National Academies, and NHS advice on drinks.",
  links: [
    { label: "Dietary Reference Values for nutrients: summary report (water)", publisher: "EFSA", url: "https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf" },
    {
      label: "Report sets dietary intake levels for water, salt and potassium",
      publisher: "US National Academies",
      url: "https://www.nationalacademies.org/news/2004/02/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk",
    },
    { label: "Water, drinks and your health", publisher: "NHS", url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/" },
  ],
} as const;
