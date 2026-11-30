// XML sitemap builder (sitemaps.org protocol 0.9). Works only from the URLs
// the user pastes; nothing is fetched or crawled.

/** Protocol limits for one sitemap file. */
export const MAX_URLS = 50000;
export const MAX_BYTES = 50 * 1024 * 1024;

export const CHANGEFREQS = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"] as const;
export const PRIORITIES = ["1.0", "0.9", "0.8", "0.7", "0.6", "0.5", "0.4", "0.3", "0.2", "0.1", "0.0"] as const;

export type LastmodMode = "none" | "today" | "custom";

export type SitemapOptions = {
  lastmod: LastmodMode;
  /** YYYY-MM-DD, used when lastmod is "custom". */
  date: string;
  /** "" to omit. */
  changefreq: string;
  /** "" to omit. */
  priority: string;
};

export type SitemapResult = {
  xml: string;
  urls: string[];
  invalid: { line: number; text: string }[];
  duplicates: number;
  /** Set when lastmod is custom and the date is not a real YYYY-MM-DD date. */
  dateError: boolean;
  overLimit: boolean;
  bytes: number;
  overSize: boolean;
};

/** Escape the five XML special characters. */
export const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** A real calendar date in YYYY-MM-DD form. */
export function validDate(d: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
  if (!m) return false;
  const dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return dt.getUTCFullYear() === +m[1] && dt.getUTCMonth() === +m[2] - 1 && dt.getUTCDate() === +m[3];
}

/** Today's local date as YYYY-MM-DD. */
export function localDate(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * The URL in the form a sitemap needs: absolute http(s), with non-ASCII
 * characters percent-encoded (RFC 3986). Returns null for anything else.
 * `new URL` also lowercases the host and adds "/" to a bare domain.
 */
export function normalizeUrl(line: string): string | null {
  if (/\s/.test(line)) return null;
  try {
    const u = new URL(line);
    if ((u.protocol !== "http:" && u.protocol !== "https:") || !u.hostname) return null;
    return u.href;
  } catch {
    return null;
  }
}

export function buildSitemap(text: string, opts: SitemapOptions, today: string): SitemapResult {
  const urls: string[] = [];
  const invalid: { line: number; text: string }[] = [];
  const seen = new Set<string>();
  let duplicates = 0;
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (!line) return;
    const u = normalizeUrl(line);
    if (!u) invalid.push({ line: i + 1, text: line });
    else if (seen.has(u)) duplicates++;
    else {
      seen.add(u);
      urls.push(u);
    }
  });

  const dateError = opts.lastmod === "custom" && !validDate(opts.date);
  const lastmod = opts.lastmod === "today" ? today : opts.lastmod === "custom" && !dateError ? opts.date : "";
  const freq = (CHANGEFREQS as readonly string[]).includes(opts.changefreq) ? opts.changefreq : "";
  const prio = (PRIORITIES as readonly string[]).includes(opts.priority) ? opts.priority : "";

  let xml = "";
  if (urls.length) {
    const body = urls
      .map((u) => {
        let e = "  <url>\n    <loc>" + escapeXml(u) + "</loc>\n";
        if (lastmod) e += "    <lastmod>" + lastmod + "</lastmod>\n";
        if (freq) e += "    <changefreq>" + freq + "</changefreq>\n";
        if (prio) e += "    <priority>" + prio + "</priority>\n";
        return e + "  </url>\n";
      })
      .join("");
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n";
  }
  const bytes = new TextEncoder().encode(xml).length;
  return { xml, urls, invalid, duplicates, dateError, overLimit: urls.length > MAX_URLS, bytes, overSize: bytes > MAX_BYTES };
}
