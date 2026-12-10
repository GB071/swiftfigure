// SEO tools: hashtags, keyword density, title/description length checks,
// SERP preview and UTM links. Ported line for line from the static pages.
//
// Word tables are Sets and counts are Maps, so words such as "constructor"
// or "__proto__" are ordinary words (the old pages used plain objects, where
// those matched Object.prototype).

/* ------------------------------------------------------------ Hashtags */

const HASHTAG_STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "at", "by", "for", "with", "is", "are", "was", "were", "be", "have", "has", "had", "will", "can", "it", "this", "that", "you", "your", "we", "our", "from", "but", "not", "my"]);

/**
 * Most frequent words (3+ letters, no stop words) as hashtags. `max` is used
 * as typed. Accented letters are letters, so a word such as "cafe" with an
 * acute e stays whole (the old page used [a-z]+ and cut it to "caf").
 */
export function hashtags(text: string, style: string, max: number): string[] {
  const tokens = (text.toLowerCase().match(/[\p{L}\p{M}]+/gu) || []).filter((w) => Array.from(w).length >= 3 && !HASHTAG_STOP.has(w));
  const freq = new Map<string, number>();
  tokens.forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));
  const sorted = [...freq.keys()].sort((a, b) => freq.get(b)! - freq.get(a)!);
  const cap = (w: string) => Array.from(w)[0].toUpperCase() + Array.from(w).slice(1).join("");
  return sorted.slice(0, max).map((w) => (style === "camel" ? "#" + cap(w) : "#" + w));
}

export const hashtagInfo = (n: number) => n + " hashtag" + (n === 1 ? "" : "s") + " generated";

/* ------------------------------------------------------ Keyword density */

const DENSITY_STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "at", "by", "for", "with", "as", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would", "can", "could", "should", "may", "might", "must", "it", "its", "this", "that", "these", "those", "i", "me", "my", "we", "our", "you", "your", "he", "she", "they", "them", "from", "but", "so", "if", "not", "no", "yes", "all", "any", "some", "more", "most", "less", "least", "one", "two"]);

export type DensityRow = { phrase: string; count: number; pct: string };

/**
 * Words for keyword density: runs of letters, marks and digits, with inner
 * apostrophes kept ("don't"), in lower case. The old page used [a-z']+, which
 * dropped digits and accented letters and kept surrounding quote marks.
 */
export function densityTokens(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu) || [];
}

function ngrams(toks: string[], n: number, ignoreStop: boolean): Map<string, number> {
  const m = new Map<string, number>();
  for (let i = 0; i <= toks.length - n; i++) {
    const gram = toks.slice(i, i + n);
    if (ignoreStop && gram.some((w) => DENSITY_STOP.has(w))) continue;
    const g = gram.join(" ");
    m.set(g, (m.get(g) || 0) + 1);
  }
  return m;
}

function top(map: Map<string, number>, total: number): DensityRow[] {
  return [...map.entries()]
    .filter((e) => e[1] >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map((e) => ({ phrase: e[0], count: e[1], pct: ((e[1] / total) * 100).toFixed(2) }));
}

/**
 * Top 15 one-, two- and three-word phrases that occur at least twice.
 * Density = occurrences / total words x 100, where total words counts every
 * word, stop words included, in both modes (as the article states). Phrases
 * are read from the text as written: with stop words ignored, a phrase that
 * contains a stop word is left out. (The old page removed the stop words
 * first, which joined "mortgage and the calculator" into "mortgage
 * calculator" and shrank the denominator.)
 */
export function keywordDensity(text: string, ignoreStop: boolean): [DensityRow[], DensityRow[], DensityRow[]] {
  const toks = densityTokens(text);
  const total = toks.length;
  return [top(ngrams(toks, 1, ignoreStop), total), top(ngrams(toks, 2, ignoreStop), total), top(ngrams(toks, 3, ignoreStop), total)];
}

/* ------------------------------------------------- Pixel width (shared) */

/**
 * Google cuts titles and descriptions by rendered width, not characters.
 * Google publishes no limits; these are the widely used desktop estimates
 * the articles cite: titles about 580 px in 20px Arial, descriptions about
 * 920 px in 14px Arial.
 */
export const TITLE_FONT = "20px Arial";
export const DESC_FONT = "14px Arial";
export const TITLE_MAX_PX = 580;
export const DESC_MAX_PX = 920;

/** Text width in a CSS font (canvas measureText in the browser). */
export type Measure = (text: string, font: string) => number;

/** Canvas-based measurer, or null where there is no canvas (pre-rendering, tests). */
export function canvasMeasure(): Measure | null {
  if (typeof document === "undefined") return null;
  let ctx: CanvasRenderingContext2D | null = null;
  try {
    ctx = document.createElement("canvas").getContext("2d");
  } catch {
    return null;
  }
  if (!ctx) return null;
  const c = ctx;
  return (text, font) => {
    c.font = font;
    return c.measureText(text).width;
  };
}

/**
 * The text as it would show within maxPx: whole if it fits, otherwise the
 * longest start that fits with "..." added, cut back to the last space when
 * there is one (Google breaks at a word).
 */
export function fitToWidth(text: string, maxPx: number, font: string, measure: Measure): string {
  if (measure(text, font) <= maxPx) return text;
  let lo = 0,
    hi = text.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measure(text.slice(0, mid).trimEnd() + "...", font) <= maxPx) lo = mid;
    else hi = mid - 1;
  }
  let cut = text.slice(0, lo);
  const space = cut.lastIndexOf(" ");
  if (space > 0 && text[lo] !== " ") cut = cut.slice(0, space);
  return cut.trimEnd() + "...";
}

/* ---------------------------------------------------- Meta description */

export type LengthCheck = { status: string; color: string; pct: number; preview: string };

/**
 * Too long when wider than 920 px (over 160 characters until the width can be
 * measured); otherwise under 70 characters too short, 140 or more optimal.
 */
export function checkMetaDescription(v: string, measure: Measure | null = null): LengthCheck & { chars: number; words: number; pixels: number } {
  const ch = v.length;
  const w = v.trim() ? v.trim().split(/\s+/).length : 0;
  const px = measure ? Math.ceil(measure(v, DESC_FONT)) : 0;
  const tooLong = measure ? px > DESC_MAX_PX : ch > 160;
  let status = "Good",
    color = "var(--success)";
  if (tooLong) [status, color] = ["Too long", "var(--danger)"];
  else if (ch < 70) [status, color] = ["Too short", "var(--warning)"];
  else if (ch >= 140) [status, color] = ["Optimal", "var(--success)"];
  return {
    chars: ch,
    words: w,
    pixels: px,
    status,
    color,
    pct: Math.min(100, measure ? (px / DESC_MAX_PX) * 100 : (ch / 160) * 100),
    preview: measure ? fitToWidth(v, DESC_MAX_PX, DESC_FONT, measure) : ch > 160 ? v.slice(0, 157) + "..." : v,
  };
}

/* ---------------------------------------------------------- Meta title */

/** `width` is the measured width (canvas measureText) before rounding up. */
export function checkMetaTitle(v: string, width: number, measure: Measure | null = null): LengthCheck & { chars: number; pixels: number } {
  const ch = v.length;
  const px = Math.ceil(width);
  let status = "Good",
    color = "var(--success)";
  if (px < 300) [status, color] = ["Too short", "var(--warning)"];
  else if (px > 580) [status, color] = ["Too long", "var(--danger)"];
  return {
    chars: ch,
    pixels: px,
    status,
    color,
    pct: Math.min(100, (px / 580) * 100),
    preview: px <= 580 ? v : measure ? fitToWidth(v, TITLE_MAX_PX, TITLE_FONT, measure) : v.slice(0, Math.floor((v.length * 580) / px)) + "...",
  };
}

/* --------------------------------------------------------- SERP preview */

export type SerpView = "desktop" | "mobile";

/**
 * Desktop: title and description cut by pixel width (580 px and 920 px), the
 * same measure as the meta title and description tools. Mobile: a phone-width
 * box, title up to two lines and description up to three, cut by the browser
 * (titleLines/descLines). Until widths can be measured, desktop falls back to
 * 60 and 160 characters.
 */
export function serpPreview(title: string, url: string, desc: string, view: SerpView, measure: Measure | null = null) {
  const urlDisp = url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "")
    .replace(/\//g, " › ");
  const titleSize = view === "desktop" ? "20px" : "18px",
    descLimit = view === "desktop" ? 160 : 120,
    titleLimit = view === "desktop" ? 60 : 50;
  let t = title,
    d = desc;
  if (view === "mobile") return { urlDisp, titleSize, title: t, desc: d, titleLines: 2, descLines: 3 };
  if (measure) {
    t = fitToWidth(t, TITLE_MAX_PX, TITLE_FONT, measure);
    d = fitToWidth(d, DESC_MAX_PX, DESC_FONT, measure);
  } else {
    if (t.length > titleLimit) t = t.slice(0, titleLimit - 3) + "...";
    if (d.length > descLimit) d = d.slice(0, descLimit - 3) + "...";
  }
  return { urlDisp, titleSize, title: t, desc: d, titleLines: 1, descLines: 2 };
}

/* ------------------------------------------------------------------ UTM */

export type UtmFields = { url: string; source: string; medium: string; campaign: string; term: string; content: string };

/**
 * The URL with UTM parameters added to its query. A #fragment stays at the
 * end (RFC 3986: the query comes before the fragment; the old page appended
 * after it, where analytics never sees the tags). A UTM parameter already in
 * the URL is replaced when the form sets the same one, and a bare trailing
 * "?" or "&" does not leave an empty parameter.
 */
export function buildUtmUrl(f: UtmFields): string {
  const u = f.url.trim();
  if (!u) return "";
  const params: string[] = [];
  const setKeys = new Set<string>();
  (["source", "medium", "campaign", "term", "content"] as const).forEach((k) => {
    const v = f[k].trim();
    if (v) {
      params.push("utm_" + k + "=" + encodeURIComponent(v));
      setKeys.add("utm_" + k);
    }
  });
  if (!params.length) return u;
  const hashAt = u.indexOf("#");
  const beforeHash = hashAt >= 0 ? u.slice(0, hashAt) : u;
  const fragment = hashAt >= 0 ? u.slice(hashAt) : "";
  const qAt = beforeHash.indexOf("?");
  const path = qAt >= 0 ? beforeHash.slice(0, qAt) : beforeHash;
  const kept = (qAt >= 0 ? beforeHash.slice(qAt + 1) : "").split("&").filter((p) => p && !setKeys.has(p.split("=")[0].toLowerCase()));
  return path + "?" + [...kept, ...params].join("&") + fragment;
}
