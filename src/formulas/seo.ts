// SEO tools: hashtags, keyword density, title/description length checks,
// SERP preview and UTM links. Ported line for line from the static pages.
//
// Word tables are Sets and counts are Maps, so words such as "constructor"
// or "__proto__" are ordinary words (the old pages used plain objects, where
// those matched Object.prototype).

/* ------------------------------------------------------------ Hashtags */

const HASHTAG_STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "at", "by", "for", "with", "is", "are", "was", "were", "be", "have", "has", "had", "will", "can", "it", "this", "that", "you", "your", "we", "our", "from", "but", "not", "my"]);

/** Most frequent words (3+ letters, no stop words) as hashtags. `max` is used as typed. */
export function hashtags(text: string, style: string, max: number): string[] {
  const tokens = (text.toLowerCase().match(/[a-z]+/g) || []).filter((w) => w.length >= 3 && !HASHTAG_STOP.has(w));
  const freq = new Map<string, number>();
  tokens.forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));
  const sorted = [...freq.keys()].sort((a, b) => freq.get(b)! - freq.get(a)!);
  return sorted.slice(0, max).map((w) => (style === "camel" ? "#" + w[0].toUpperCase() + w.slice(1) : "#" + w));
}

export const hashtagInfo = (n: number) => n + " hashtag" + (n === 1 ? "" : "s") + " generated";

/* ------------------------------------------------------ Keyword density */

const DENSITY_STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "at", "by", "for", "with", "as", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would", "can", "could", "should", "may", "might", "must", "it", "its", "this", "that", "these", "those", "i", "me", "my", "we", "our", "you", "your", "he", "she", "they", "them", "from", "but", "so", "if", "not", "no", "yes", "all", "any", "some", "more", "most", "less", "least", "one", "two"]);

export type DensityRow = { phrase: string; count: number; pct: string };

function ngrams(toks: string[], n: number): Map<string, number> {
  const m = new Map<string, number>();
  for (let i = 0; i <= toks.length - n; i++) {
    const g = toks.slice(i, i + n).join(" ");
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

/** Top 15 one-, two- and three-word phrases that occur at least twice. */
export function keywordDensity(text: string, ignoreStop: boolean): [DensityRow[], DensityRow[], DensityRow[]] {
  let toks: string[] = text.toLowerCase().match(/[a-z']+/g) || [];
  if (ignoreStop) toks = toks.filter((w) => !DENSITY_STOP.has(w));
  return [top(ngrams(toks, 1), toks.length), top(ngrams(toks, 2), toks.length), top(ngrams(toks, 3), toks.length)];
}

/* ---------------------------------------------------- Meta description */

export type LengthCheck = { status: string; color: string; pct: number; preview: string };

/** Status bands: under 70 too short, 140-160 optimal, over 160 too long. */
export function checkMetaDescription(v: string): LengthCheck & { chars: number; words: number } {
  const ch = v.length;
  const w = v.trim() ? v.trim().split(/\s+/).length : 0;
  let status = "Good",
    color = "var(--success)";
  if (ch < 70) [status, color] = ["Too short", "var(--warning)"];
  else if (ch > 160) [status, color] = ["Too long", "var(--danger)"];
  else if (ch >= 140) [status, color] = ["Optimal", "var(--success)"];
  return { chars: ch, words: w, status, color, pct: Math.min(100, (ch / 160) * 100), preview: ch > 160 ? v.slice(0, 157) + "..." : v };
}

/* ---------------------------------------------------------- Meta title */

/** Font the title width is measured in (Google's desktop title). */
export const TITLE_FONT = "20px Arial";

/** `px` is the measured width (canvas measureText) before rounding up. */
export function checkMetaTitle(v: string, width: number): LengthCheck & { chars: number; pixels: number } {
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
    preview: px > 580 ? v.slice(0, Math.floor((v.length * 580) / px)) + "..." : v,
  };
}

/* --------------------------------------------------------- SERP preview */

export type SerpView = "desktop" | "mobile";

export function serpPreview(title: string, url: string, desc: string, view: SerpView) {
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
  if (t.length > titleLimit) t = t.slice(0, titleLimit - 3) + "...";
  if (d.length > descLimit) d = d.slice(0, descLimit - 3) + "...";
  return { urlDisp, titleSize, title: t, desc: d };
}

/* ------------------------------------------------------------------ UTM */

export type UtmFields = { url: string; source: string; medium: string; campaign: string; term: string; content: string };

export function buildUtmUrl(f: UtmFields): string {
  const u = f.url.trim();
  if (!u) return "";
  const params: string[] = [];
  (["source", "medium", "campaign", "term", "content"] as const).forEach((k) => {
    const v = f[k].trim();
    if (v) params.push("utm_" + k + "=" + encodeURIComponent(v));
  });
  const sep = u.indexOf("?") >= 0 ? "&" : "?";
  return params.length ? u + sep + params.join("&") : u;
}
