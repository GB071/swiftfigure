// Homepage content (design adopted 2026-12-03). HOME_SECTIONS in home.ts still
// sets the tool order on category pages; this file only drives the homepage.
import type { CategoryId } from "./types";

/** Category tiles, most valuable first. Also used for the footer chips. */
export const HOME_CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "financial", label: "Finance" },
  { id: "business", label: "Business" },
  { id: "health", label: "Health" },
  { id: "math", label: "Math" },
  { id: "image", label: "Image & PDF" },
  { id: "text", label: "Text" },
  { id: "developer", label: "Developer" },
  { id: "seo", label: "SEO" },
  { id: "security", label: "Security" },
  { id: "time", label: "Time & Date" },
  { id: "generators", label: "Generators" },
  { id: "productivity", label: "Productivity" },
];

/** Popular-tools tabs: 6 hand-picked tools each, then a link to the full list. */
export const POPULAR_TABS: { title: string; more: string; href: string; tools: string[] }[] = [
  { title: "Finance", more: "More finance tools", href: "/financial", tools: ["financial/mortgage-calculator", "financial/paycheck-calculator", "financial/loan-calculator", "financial/uk-take-home-pay-calculator", "financial/credit-card-payoff-calculator", "financial/compound-interest-calculator"] },
  { title: "Image & PDF", more: "More image and PDF tools", href: "/image", tools: ["image/compress-image", "image/resize-image", "image/convert-image", "image/pdf-to-jpg"] },
  { title: "Health", more: "More health calculators", href: "/health", tools: ["health/bmi-calculator", "health/calorie-calculator", "health/pregnancy-due-date-calculator", "health/body-fat-calculator", "health/bmr-calculator", "health/ideal-weight-calculator"] },
  { title: "Text", more: "More text tools", href: "/text", tools: ["text/word-counter", "text/character-counter", "text/case-converter", "text/text-compare", "text/remove-duplicate-lines", "text/find-and-replace"] },
  { title: "Developer", more: "More developer tools", href: "/developer", tools: ["developer/json-formatter", "developer/regex-tester", "developer/csv-to-json", "developer/html-formatter", "developer/url-encode-decode", "developer/hex-rgb"] },
];

/**
 * "Updated for 2026" band. Refresh the year and notes every tax year (US in
 * January, UK on 6 April), or remove the band if the tools fall behind.
 */
export const UPDATED_YEAR = 2026;
export const UPDATED_TOOLS: { id: string; note: string }[] = [
  { id: "financial/paycheck-calculator", note: "2027 federal tax brackets" },
  { id: "financial/uk-take-home-pay-calculator", note: "2026/27 tax year" },
  { id: "financial/401k-calculator", note: "2027 contribution limits" },
  { id: "financial/stamp-duty-calculator", note: "Current SDLT, LBTT and LTT rates" },
];
