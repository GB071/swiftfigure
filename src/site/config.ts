import type { CategoryId } from "./types";

export const SITE = {
  name: "SwiftFigure",
  // Placeholder until swiftfigure.com is purchased. Do not change before the
  // owner confirms the purchase (see CLAUDE.md, "Hard stops").
  url: "https://calchub.example.com",
  // Placeholder until the domain and email routing exist.
  email: "hello@example.com",
  // Display ads. Off until AdSense is approved (roadmap Phase 4); while off,
  // ad slots render nothing.
  adsEnabled: false,
} as const;

export const MAX_TITLE = 65;

export const CATEGORIES: Record<CategoryId, { label: string; breadcrumb: string; rail: string; home: string }> = {
  financial: { label: "Financial", breadcrumb: "Financial Calculators", rail: "More Financial Calculators", home: "finance" },
  business: { label: "Business", breadcrumb: "Business Calculators", rail: "More Business Calculators", home: "finance" },
  health: { label: "Health", breadcrumb: "Health Calculators", rail: "More Health Calculators", home: "calculators" },
  math: { label: "Math", breadcrumb: "Math Calculators", rail: "More Math Calculators", home: "calculators" },
  developer: { label: "Developer", breadcrumb: "Developer Tools", rail: "More Developer Tools", home: "dev" },
  security: { label: "Security", breadcrumb: "Security Tools", rail: "More Security Tools", home: "security" },
  text: { label: "Text", breadcrumb: "Text Tools", rail: "More Text Tools", home: "text" },
  seo: { label: "SEO", breadcrumb: "SEO Tools", rail: "More SEO Tools", home: "seo" },
  time: { label: "Time", breadcrumb: "Time Tools", rail: "More Time Tools", home: "time" },
  generators: { label: "Generators", breadcrumb: "Generators", rail: "More Generators", home: "generators" },
  productivity: { label: "Productivity", breadcrumb: "Productivity Tools", rail: "More Productivity Tools", home: "productivity" },
};

/** Cross-category "Popular Calculators" sidebar rail, in order. */
export const POPULAR = [
  "financial/investment-calculator",
  "financial/loan-calculator",
  "financial/mortgage-calculator",
  "financial/compound-interest-calculator",
  "time/timezone-converter",
  "math/percentage-calculator",
  "math/age-calculator",
  "health/bmi-calculator",
  "text/word-counter",
  "security/password-generator",
  "developer/json-formatter",
  "generators/qr-code",
];

/** Absolute URL for a site path ("/" or "/financial/loan-calculator"). */
export const absUrl = (p: string) => SITE.url + (p === "/" ? "/" : p);

/** "<title> | SwiftFigure" when that fits in 65 characters, else the bare title. */
export function fullTitle(title: string) {
  const branded = `${title} | ${SITE.name}`;
  return decode(branded).length <= MAX_TITLE ? branded : title;
}

/** Undo the HTML entities used in content strings, for plain-text contexts. */
export function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

/**
 * Schema.org text must be plain: strip tags and entities. Keep sup/sub
 * readable so "(1 + r)<sup>n</sup>" becomes "(1 + r)^n", not "(1 + r)n".
 */
export function plain(s: string) {
  return decode(
    s
      .replace(/<sup>(.*?)<\/sup>/g, "^$1")
      .replace(/<sub>(.*?)<\/sub>/g, "_$1")
      .replace(/<[^>]+>/g, "")
      .replace(/&minus;/g, "-")
      .replace(/&times;/g, "x"),
  )
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}
