import type { CategoryId } from "./types";
import { TITLE_MAX_PX, textWidth } from "./text-width";

export const SITE = {
  name: "SwiftFigure",
  // Purchased 2026-12-04. Canonicals, sitemap, Open Graph and schema URLs
  // all derive from this.
  url: "https://swiftfigure.com",
  // Cloudflare Email Routing forwards it to the owner (set up 2026-12-04).
  email: "hello@swiftfigure.com",
  // Official social profiles. They go into the homepage Organization schema
  // as sameAs, which helps Google tie the brand to the site. Handle on X is
  // swiftfigurehq because swiftfigure was taken (2026-12-08).
  xHandle: "@swiftfigurehq",
  social: ["https://x.com/swiftfigurehq", "https://www.pinterest.com/swiftfigure", "https://www.instagram.com/swiftfigure", "https://www.linkedin.com/company/swiftfigure", "https://www.facebook.com/swiftfigure"],
  // Cloudflare Turnstile site key (public) for the contact form. While empty,
  // the form opens the visitor's email app instead of sending directly.
  turnstileSiteKey: "0x4AAAAAAGfOuHEz1j3MeCyy",
  // Cloudflare Web Analytics (cookieless page views, no consent needed),
  // chosen 2026-12-04. It runs with Cloudflare's automatic setup: Cloudflare
  // adds the beacon to every HTML page at the edge, so the site loads nothing
  // itself. webAnalytics switches the Privacy and Cookie policy wording.
  webAnalytics: true,
  // Only for manual setup: the site token, which makes the layout load the
  // beacon itself. Leave empty while automatic setup is on, or every visit is
  // counted twice.
  webAnalyticsToken: "",
  // Display ads. Off until AdSense is approved (roadmap Phase 4); while off,
  // ad slots render nothing.
  adsEnabled: false,
} as const;

export const MAX_TITLE = 65;

export const CATEGORIES: Record<
  CategoryId,
  { label: string; breadcrumb: string; rail: string; home: string; title: string; description: string; tagline: string; icon: string }
> = {
  financial: { label: "Financial", breadcrumb: "Financial Calculators", rail: "More Financial Calculators", home: "finance", title: "Financial Calculators", description: "Free financial calculators for loans, mortgages, savings, CDs, investments and retirement. Clear monthly figures, with everything worked out in your browser.", tagline: "Loans, mortgages, savings and investing, worked out in seconds.", icon: "Landmark" },
  business: { label: "Business", breadcrumb: "Business Calculators", rail: "More Business Calculators", home: "finance", title: "Business Calculators", description: "Free business calculators for profit margin, ROI, discounts, salary, tips and freelance rates. Quick answers for pricing, pay and everyday business sums.", tagline: "Pricing, pay, margins and returns for everyday business decisions.", icon: "Briefcase" },
  health: { label: "Health", breadcrumb: "Health Calculators", rail: "More Health Calculators", home: "calculators", title: "Health Calculators", description: "Free health calculators for BMI, BMR, calories, body fat, ideal weight, water intake and pregnancy due dates. Estimates to understand, not medical advice.", tagline: "Body measures, calories and pregnancy dates. Estimates, not medical advice.", icon: "HeartPulse" },
  math: { label: "Math", breadcrumb: "Math Calculators", rail: "More Math Calculators", home: "calculators", title: "Math Calculators and Converters", description: "Free math calculators and unit converters: percentages, age, dates, area, volume, length, weight, temperature, speed and a scientific calculator.", tagline: "Everyday maths, dates and unit conversions.", icon: "Calculator" },
  developer: { label: "Developer", breadcrumb: "Developer Tools", rail: "More Developer Tools", home: "dev", title: "Developer Tools", description: "Free developer tools for JSON, CSV, XML, HTML, CSS and JavaScript, plus regex testing, URL encoding and color conversion, all in your browser.", tagline: "Format, convert, validate and minify, privately in your browser.", icon: "Code" },
  security: { label: "Security", breadcrumb: "Security Tools", rail: "More Security Tools", home: "security", title: "Security Tools", description: "Free security tools: password and PIN generators, password strength checker, hash generator, Base64, JWT decoder and UUIDs, all on your device.", tagline: "Passwords, hashes, tokens and encoding, generated on your device.", icon: "ShieldCheck" },
  text: { label: "Text", breadcrumb: "Text Tools", rail: "More Text Tools", home: "text", title: "Text Tools", description: "Free text tools to count words and characters, change case, sort lines, remove duplicates, find and replace, compare texts and more. Fast and private.", tagline: "Count, clean, convert and compare text.", icon: "Type" },
  seo: { label: "SEO", breadcrumb: "SEO Tools", rail: "More SEO Tools", home: "seo", title: "SEO Tools", description: "Free SEO tools for meta titles and descriptions, SERP and Open Graph previews, keyword density, robots.txt, XML sitemaps, schema markup and UTM links.", tagline: "Titles, previews, sitemaps and structured data for better search results.", icon: "Search" },
  time: { label: "Time", breadcrumb: "Time Tools", rail: "More Time Tools", home: "time", title: "Time and Date Tools", description: "Free time and date tools: time zone converter, world clock, Unix timestamps, business days, time duration and countdown timer. Accurate in every time zone.", tagline: "Time zones, durations, timestamps and working days.", icon: "Clock3" },
  generators: { label: "Generators", breadcrumb: "Generators", rail: "More Generators", home: "generators", title: "Generators", description: "Free generators for QR codes, business names, random names, quotes and quick decisions. Make what you need in a click, right in your browser.", tagline: "QR codes, names, quotes and quick decisions.", icon: "QrCode" },
  image: { label: "Image & PDF", breadcrumb: "Image and PDF Tools", rail: "More Image and PDF Tools", home: "image", title: "Image and PDF Tools", description: "Free image and PDF tools: compress, resize and convert JPG, PNG and WebP, and turn PDF pages into images. Files never leave your browser.", tagline: "Compress, resize and convert, without uploading your files.", icon: "Image" },
  productivity: { label: "Productivity", breadcrumb: "Productivity Tools", rail: "More Productivity Tools", home: "productivity", title: "Productivity Tools", description: "Free productivity tools: a Pomodoro focus timer, a simple to-do list and a pros and cons list. Your lists stay saved on your own device.", tagline: "Focus, plan and decide.", icon: "ListChecks" },
};

/** Cross-category "Popular Calculators" sidebar rail, in order. */
export const POPULAR = [
  "financial/investment-calculator",
  "financial/loan-calculator",
  "financial/mortgage-calculator",
  "financial/compound-interest-calculator",
  "financial/paycheck-calculator",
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
/** Adds " | SwiftFigure" only when the result still fits Google's ~580px title width. */
export function fullTitle(title: string) {
  const branded = `${title} | ${SITE.name}`;
  const plain = decode(branded);
  return plain.length <= MAX_TITLE && textWidth(plain) <= TITLE_MAX_PX ? branded : title;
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
