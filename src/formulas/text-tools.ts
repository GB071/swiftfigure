// XML formatting, URL encoding, meta tag and regex helpers, ported verbatim
// from the static pages. Everything runs locally.

/* ------------------------------------------------------------------ XML */

export type XmlMode = "pretty2" | "pretty4" | "minify";

export function prettyXml(xml: string, indent: string): string {
  const lines: string[] = [];
  const walk = (nodes: XNode[], depth: number) => {
    const pad = indent.repeat(depth);
    for (const n of nodes) {
      if (n.k === "leaf") {
        if (n.tok.k === "text" && !n.tok.s.trim()) continue;
        lines.push(pad + (n.tok.k === "text" ? n.tok.s.trim() : n.tok.s));
      } else if (elementOnly(n)) {
        lines.push(pad + n.open);
        walk(n.kids, depth + 1);
        lines.push(pad + n.close);
      } else lines.push(pad + srcOf(n));
    }
  };
  walk(xmlTree(xml), 0);
  return lines.join("\n");
}

export function minifyXml(xml: string): string {
  const walk = (nodes: XNode[]): string =>
    nodes
      .map((n) => {
        if (n.k === "leaf") return n.tok.k === "text" ? n.tok.s.trim() : n.tok.s;
        return elementOnly(n) ? n.open + walk(n.kids) + n.close : srcOf(n);
      })
      .join("");
  return walk(xmlTree(xml));
}

/*
 * The formatter works on tokens rather than a regex over the whole text, so
 * it never changes data: CDATA sections, comments, attribute values and the
 * text of any element that holds text are copied byte for byte. Whitespace
 * is only re-laid-out between the children of elements that contain nothing
 * but other elements (and comments or processing instructions).
 */
type XTok = { k: "open" | "close" | "self" | "text" | "cdata" | "comment" | "pi" | "doctype"; s: string };
type XNode = { k: "leaf"; tok: XTok } | { k: "el"; open: string; close: string; kids: XNode[] };

function xmlTokens(x: string): XTok[] {
  const t: XTok[] = [];
  const n = x.length;
  let i = 0;
  const take = (end: string, k: XTok["k"]) => {
    const j = x.indexOf(end, i);
    const e = j < 0 ? n : j + end.length;
    t.push({ k, s: x.slice(i, e) });
    i = e;
  };
  while (i < n) {
    if (x[i] !== "<") {
      const j = x.indexOf("<", i);
      const e = j < 0 ? n : j;
      t.push({ k: "text", s: x.slice(i, e) });
      i = e;
    } else if (x.startsWith("<![CDATA[", i)) take("]]>", "cdata");
    else if (x.startsWith("<!--", i)) take("-->", "comment");
    else if (x.startsWith("<?", i)) take("?>", "pi");
    else {
      // A tag or <!DOCTYPE ...>, skipping ">" inside quotes and a [...] subset.
      let j = i + 1,
        q = "",
        br = 0;
      for (; j < n; j++) {
        const c = x[j];
        if (q) {
          if (c === q) q = "";
        } else if (c === '"' || c === "'") q = c;
        else if (c === "[") br++;
        else if (c === "]") br--;
        else if (c === ">" && br <= 0) break;
      }
      const s = x.slice(i, j + 1);
      i = j + 1;
      t.push({ k: s[1] === "!" ? "doctype" : s[1] === "/" ? "close" : /\/\s*>$/.test(s) ? "self" : "open", s });
    }
  }
  return t;
}

function xmlTree(x: string): XNode[] {
  const root: XNode & { k: "el" } = { k: "el", open: "", close: "", kids: [] };
  const stack = [root];
  for (const tok of xmlTokens(x)) {
    const top = stack[stack.length - 1];
    if (tok.k === "open") {
      const el: XNode & { k: "el" } = { k: "el", open: tok.s, close: "", kids: [] };
      top.kids.push(el);
      stack.push(el);
    } else if (tok.k === "close" && stack.length > 1) {
      top.close = tok.s;
      stack.pop();
    } else top.kids.push({ k: "leaf", tok });
  }
  return root.kids;
}

const srcOf = (n: XNode): string => (n.k === "leaf" ? n.tok.s : n.open + n.kids.map(srcOf).join("") + n.close);

/** Holds only elements/comments/PIs and whitespace, so whitespace can be re-laid-out. */
const elementOnly = (n: XNode & { k: "el" }) =>
  n.kids.some((c) => c.k === "el" || c.tok.k === "self" || c.tok.k === "comment" || c.tok.k === "pi") &&
  n.kids.every((c) => c.k === "el" || (c.tok.k === "text" ? !c.tok.s.trim() : c.tok.k !== "cdata"));

/** Uses the browser's DOMParser; pass it in so this stays testable. */
export function validateXml(xml: string, Parser: typeof DOMParser): { ok: true } | { ok: false; msg: string } {
  try {
    const d = new Parser().parseFromString(xml, "application/xml");
    const e = d.querySelector("parsererror");
    if (!e) return { ok: true };
    // Chrome and Safari wrap the message in "This page contains the following
    // errors: ... Below is a rendering of the page" headings; the message
    // itself is in the inner div. Firefox puts the line and column on a later
    // line ("Line Number 1, Column 1:"), so bring that into the message.
    const all = e.textContent || "";
    let msg = (e.querySelector("div")?.textContent || all).trim().split("\n")[0];
    const at = all.match(/Line Number (\d+), Column (\d+)/);
    if (at && !/line \d+/i.test(msg)) msg += ` (line ${at[1]}, column ${at[2]})`;
    return { ok: false, msg };
  } catch (e) {
    return { ok: false, msg: (e as Error).message };
  }
}

export function formatXml(input: string, mode: XmlMode, Parser: typeof DOMParser): { out: string; status: { ok: boolean; text: string } | null } {
  const t = input.trim();
  if (!t) return { out: "", status: null };
  const v = validateXml(t, Parser);
  if (!v.ok) return { out: "", status: { ok: false, text: v.msg } };
  return { out: mode === "minify" ? minifyXml(t) : prettyXml(t, mode === "pretty4" ? "    " : "  "), status: { ok: true, text: "Valid XML" } };
}

/* ------------------------------------------------------------------ URL */

export function urlTransform(v: string, encode: boolean, component: boolean): string {
  try {
    if (encode) return component ? encodeURIComponent(v) : encodeURI(v);
    return component ? decodeURIComponent(v) : decodeURI(v);
  } catch (e) {
    return "Error: " + (e as Error).message;
  }
}

/**
 * Bulk mode: each line encoded or decoded on its own, so a list of URLs or
 * values stays one per line (instead of the line breaks becoming %0A). A line
 * that cannot be decoded shows its own error and the rest still convert.
 */
export function urlTransformLines(v: string, encode: boolean, component: boolean): string {
  return v
    .split(/\r?\n/)
    .map((line, i) => {
      const out = urlTransform(line, encode, component);
      return out.startsWith("Error: ") && !line.startsWith("Error: ") ? `Error on line ${i + 1}: ` + out.slice(7) : out;
    })
    .join("\n");
}

/* ------------------------------------------------------------ Meta tags */

const escAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type MetaFields = { title: string; desc: string; url: string; img: string; site: string; twitter: string };

/** A Twitter handle with its "@", or a profile URL left as typed. */
export function twitterHandle(v: string): string {
  const h = v.trim();
  if (!h || h.startsWith("@") || /^https?:\/\//i.test(h)) return h;
  return "@" + h;
}

/**
 * The full set of head tags for the form. Every value is trimmed and
 * attribute-escaped, and a tag is left out when its field is empty. The
 * Twitter card is summary_large_image when there is an image, else summary.
 * (The old page output only <title> and canonical: the other lines had been
 * stripped from its template.) Returns "" when every field is empty.
 */
export function metaTags(f: MetaFields): string {
  const title = escAttr(f.title.trim()),
    desc = escAttr(f.desc.trim()),
    url = escAttr(f.url.trim()),
    img = escAttr(f.img.trim()),
    site = escAttr(f.site.trim()),
    handle = escAttr(twitterHandle(f.twitter));
  if (!title && !desc && !url && !img && !site && !handle) return "";
  const name = (n: string, c: string) => (c ? `<meta name="${n}" content="${c}">\n` : "");
  const prop = (p: string, c: string) => (c ? `<meta property="${p}" content="${c}">\n` : "");

  let primary = title ? "<title>" + title + "</title>\n" : "";
  primary += name("description", desc);
  if (url) primary += '<link rel="canonical" href="' + url + '">\n';

  const og = prop("og:type", "website") + prop("og:title", title) + prop("og:description", desc) + prop("og:image", img) + prop("og:url", url) + prop("og:site_name", site);

  const twitter =
    name("twitter:card", img ? "summary_large_image" : "summary") +
    name("twitter:title", title) +
    name("twitter:description", desc) +
    name("twitter:image", img) +
    name("twitter:site", handle);

  const parts = [];
  if (primary) parts.push("<!-- Primary -->\n" + primary);
  parts.push("<!-- Open Graph (Facebook, LinkedIn) -->\n" + og);
  parts.push("<!-- Twitter Card -->\n" + twitter);
  return parts.join("\n");
}

/* ---------------------------------------------------------------- Regex */

export type RegexFlags = { g: boolean; i: boolean; m: boolean; s: boolean; u: boolean };

export const flagString = (f: RegexFlags) => (f.g ? "g" : "") + (f.i ? "i" : "") + (f.m ? "m" : "") + (f.s ? "s" : "") + (f.u ? "u" : "");

export type Segment = { text: string; hit: boolean };

export type RegexResult =
  | { kind: "plain"; text: string; count: string }
  | { kind: "error"; message: string }
  | { kind: "matches"; segments: Segment[]; count: string; groups: string[] | null; capped: boolean };

/** Most matches listed and highlighted; a pattern matching more stops here with a notice. */
export const MAX_MATCHES = 10000;

export function runRegex(p: string, t: string, flags: string): RegexResult {
  if (!p) return { kind: "plain", text: t, count: "" };
  try {
    const re = new RegExp(p, flags);
    const matches: RegExpExecArray[] = [];
    let capped = false;
    let m: RegExpExecArray | null;
    if (re.global) {
      while ((m = re.exec(t)) !== null) {
        if (matches.length === MAX_MATCHES) {
          capped = true;
          break;
        }
        matches.push(m);
        // After an empty match, step past it as String.prototype.matchAll
        // does: one code point under the u flag (stepping one code unit
        // into an emoji made the engine match the same spot forever).
        if (m[0] === "") {
          const cp = t.codePointAt(m.index) ?? 0;
          re.lastIndex = m.index + (re.unicode && cp > 0xffff ? 2 : 1);
        }
      }
    } else {
      m = re.exec(t);
      if (m) matches.push(m);
    }
    if (!matches.length) return { kind: "plain", text: t, count: "0 matches" };
    const segments: Segment[] = [];
    let last = 0;
    matches.forEach((mm) => {
      segments.push({ text: t.slice(last, mm.index), hit: false });
      segments.push({ text: mm[0], hit: true });
      last = mm.index + mm[0].length;
    });
    segments.push({ text: t.slice(last), hit: false });
    const count = capped
      ? "first " + MAX_MATCHES.toLocaleString("en-US") + " matches"
      : matches.length + " match" + (matches.length > 1 ? "es" : "");
    let groups: string[] | null = null;
    if (matches[0].length > 1) {
      groups = [];
      for (let i = 1; i < matches[0].length; i++) groups.push(matches[0][i] || "");
    }
    return { kind: "matches", segments, count, groups, capped };
  } catch (e) {
    return { kind: "error", message: (e as Error).message };
  }
}

/* --------------------------------------------------------- Image Base64 */

/** The info line under the data URL, as on the old page. */
export function fileInfo(name: string, size: number, dataUrl: string): string {
  return name + " | " + (size / 1024).toFixed(1) + " KB | Base64 size: " + (dataUrl.length / 1024).toFixed(1) + " KB";
}

export type ImageKind = { mime: string; label: string };

const KINDS = {
  png: { mime: "image/png", label: "PNG" },
  jpeg: { mime: "image/jpeg", label: "JPEG" },
  gif: { mime: "image/gif", label: "GIF" },
  webp: { mime: "image/webp", label: "WebP" },
  svg: { mime: "image/svg+xml", label: "SVG" },
  bmp: { mime: "image/bmp", label: "BMP" },
  ico: { mime: "image/x-icon", label: "ICO" },
} satisfies Record<string, ImageKind>;

/** The image type from a file's first bytes (as a binary string), or null. */
export function sniffImage(bytes: string): ImageKind | null {
  const at = (i: number) => bytes.charCodeAt(i);
  if (bytes.startsWith("\x89PNG\r\n\x1a\n")) return KINDS.png;
  if (at(0) === 0xff && at(1) === 0xd8 && at(2) === 0xff) return KINDS.jpeg;
  if (bytes.startsWith("GIF8")) return KINDS.gif;
  if (bytes.startsWith("RIFF") && bytes.slice(8, 12) === "WEBP") return KINDS.webp;
  if (bytes.startsWith("BM") && bytes.length >= 14) return KINDS.bmp;
  if (bytes.startsWith("\x00\x00\x01\x00") && bytes.length >= 6) return KINDS.ico;
  // SVG is text: allow a BOM, an XML declaration, comments and a doctype first.
  const text = bytes.replace(/^\xef\xbb\xbf/, "").trimStart();
  if (/^(<\?xml[\s\S]*?\?>\s*)?(<!--[\s\S]*?-->\s*|<!DOCTYPE[^>]*>\s*)*<svg[\s>]/i.test(text)) return KINDS.svg;
  return null;
}

/** Decode Base64 (standard or URL-safe, whitespace ignored) to a binary string; null if it is not Base64. */
function decodeBase64(b64: string, maxChars = 2048): string | null {
  let s = b64.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (!s || !/^[A-Za-z0-9+/]+={0,2}$/.test(s)) return null;
  s = s.replace(/=+$/, "").slice(0, maxChars);
  if (s.length % 4 === 1) s = s.slice(0, -1);
  if (!s) return null;
  try {
    return atob(s + "=".repeat((4 - (s.length % 4)) % 4));
  } catch {
    return null;
  }
}

export type DecodedImage = { state: "empty" } | { state: "invalid" } | { state: "ok"; src: string; kind: ImageKind };

/**
 * Preview source for a pasted data URL or bare Base64. The type comes from
 * the data's own first bytes, not from the data URL's label or a guess, so
 * a JPEG pasted as bare Base64 previews as a JPEG and text that is not an
 * image is reported rather than shown as a broken picture.
 */
export function decodeImage(input: string): DecodedImage {
  const v = input.trim();
  if (!v) return { state: "empty" };
  let bytes: string | null = null;
  let payload = v;
  let base64 = true;
  const m = /^data:([^,]*?),([\s\S]*)$/i.exec(v);
  if (m) {
    base64 = /;base64$/i.test(m[1]);
    payload = m[2];
  }
  if (base64) {
    bytes = decodeBase64(payload);
  } else {
    try {
      bytes = decodeURIComponent(payload);
    } catch {
      bytes = null;
    }
  }
  const kind = bytes === null ? null : sniffImage(bytes);
  if (!kind) return { state: "invalid" };
  const src = base64
    ? "data:" + kind.mime + ";base64," + payload.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/")
    : "data:" + kind.mime + "," + payload;
  return { state: "ok", src, kind };
}
