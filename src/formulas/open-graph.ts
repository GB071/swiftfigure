// Open Graph / Twitter card preview helpers: read tags out of pasted HTML,
// shorten text the way share cards do, flag common problems and write the
// tags back out.
//
// The display lengths are approximations. Platforms cut text by pixel width,
// not character count, and change their card layouts from time to time.

export type OgFields = { title: string; description: string; image: string; siteName: string; url: string; imageAlt: string };

export type CardKind = "summary_large_image" | "summary";

export const EMPTY_OG: OgFields = { title: "", description: "", image: "", siteName: "", url: "", imageAlt: "" };

/** Approximate characters shown before a card cuts the text. */
export const LIMITS = {
  large: { title: 88, description: 110 },
  xLarge: { title: 70, description: 125 },
  xSummary: { title: 55, description: 90 },
} as const;

/** Advice thresholds for the warnings (not hard platform limits). */
export const ADVICE = { title: 60, description: 160 } as const;

/** Cut to `n` characters at most, ending in "..." when shortened. */
export function truncate(s: string, n: number): string {
  const t = s.trim().replace(/\s+/g, " ");
  if (t.length <= n) return t;
  return t.slice(0, n - 3).trimEnd() + "...";
}

export function absoluteHttpUrl(u: string): boolean {
  if (/\s/.test(u)) return false;
  try {
    const x = new URL(u);
    return (x.protocol === "http:" || x.protocol === "https:") && !!x.hostname;
  } catch {
    return false;
  }
}

/** Host shown on a card ("example.com"), from the page URL. */
export function displayDomain(url: string): string {
  try {
    return new URL(url.trim()).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * Read title, description, image, site name and URL from pasted HTML. The
 * markup goes into a DOMParser document, which is inert: scripts do not run
 * and images do not load. Open Graph tags win over Twitter tags, which win
 * over the plain <title>, meta description and canonical link.
 */
export function parseMetaTags(html: string, Parser: typeof DOMParser): { fields: OgFields; found: number; card: CardKind | null } {
  const doc = new Parser().parseFromString(html, "text/html");
  const metas = Array.from(doc.querySelectorAll("meta"));
  const get = (...keys: string[]) => {
    for (const k of keys) {
      const m = metas.find((x) => (x.getAttribute("property") || x.getAttribute("name") || "").trim().toLowerCase() === k);
      const v = m?.getAttribute("content")?.trim();
      if (v) return v;
    }
    return "";
  };
  const titleEl = doc.querySelector("title")?.textContent?.trim() ?? "";
  const canonical =
    Array.from(doc.querySelectorAll("link"))
      .find((l) => (l.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("canonical"))
      ?.getAttribute("href")
      ?.trim() ?? "";
  const fields: OgFields = {
    title: get("og:title", "twitter:title") || titleEl,
    description: get("og:description", "twitter:description", "description"),
    image: get("og:image", "og:image:url", "og:image:secure_url", "twitter:image", "twitter:image:src"),
    siteName: get("og:site_name"),
    url: get("og:url") || canonical,
    imageAlt: get("og:image:alt", "twitter:image:alt"),
  };
  const c = get("twitter:card");
  const card: CardKind | null = c === "summary" || c === "summary_large_image" ? c : null;
  const found = Object.values(fields).filter(Boolean).length;
  return { fields, found, card };
}

export type OgWarning = { tone: "warning" | "info"; text: string };

export function ogWarnings(f: OgFields): OgWarning[] {
  const w: OgWarning[] = [];
  const title = f.title.trim(),
    desc = f.description.trim(),
    img = f.image.trim(),
    url = f.url.trim();
  if (!title) w.push({ tone: "warning", text: "No title: platforms fall back to the page's <title> or show the bare URL." });
  else if (title.length > ADVICE.title) w.push({ tone: "warning", text: `The title is ${title.length} characters. Over about ${ADVICE.title}, it is likely to be cut short on some cards.` });
  if (!desc) w.push({ tone: "info", text: "No description. Many cards show one line of it; without it, platforms may pull text from the page." });
  else if (desc.length > ADVICE.description) w.push({ tone: "info", text: `The description is ${desc.length} characters. Cards show far less than ${ADVICE.description}; put the point first.` });
  if (!img) w.push({ tone: "warning", text: "No image. Without og:image, most platforms show a small card or no picture at all." });
  else if (!absoluteHttpUrl(img)) w.push({ tone: "warning", text: "The image must be a full URL starting with https:// - relative paths such as /img/card.png are not fetched." });
  else if (img.startsWith("http://")) w.push({ tone: "info", text: "The image uses http://. Some platforms only fetch https:// images." });
  if (img && !f.imageAlt.trim()) w.push({ tone: "info", text: "Add image alt text (og:image:alt) for people using screen readers." });
  if (!url) w.push({ tone: "info", text: "No page URL (og:url). It tells platforms which address to credit shares to." });
  else if (!absoluteHttpUrl(url)) w.push({ tone: "warning", text: "The page URL must be a full URL starting with https://." });
  return w;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Open Graph and Twitter card tags for the fields; empty fields are left out. */
export function ogTags(f: OgFields, card: CardKind): string {
  const v = { title: esc(f.title.trim()), desc: esc(f.description.trim()), img: esc(f.image.trim()), site: esc(f.siteName.trim()), url: esc(f.url.trim()), alt: esc(f.imageAlt.trim()) };
  if (!Object.values(v).some(Boolean)) return "";
  const prop = (p: string, c: string) => (c ? `<meta property="${p}" content="${c}">\n` : "");
  const name = (n: string, c: string) => (c ? `<meta name="${n}" content="${c}">\n` : "");
  const og = prop("og:type", "website") + prop("og:title", v.title) + prop("og:description", v.desc) + prop("og:url", v.url) + prop("og:site_name", v.site) + prop("og:image", v.img) + prop("og:image:alt", v.alt);
  const tw = name("twitter:card", v.img ? card : "summary") + name("twitter:title", v.title) + name("twitter:description", v.desc) + name("twitter:image", v.img) + name("twitter:image:alt", v.alt);
  return "<!-- Open Graph -->\n" + og + "\n<!-- X (Twitter) card -->\n" + tw;
}
