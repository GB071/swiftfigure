// Text tools: pure string helpers ported unchanged from the static pages in
// text/*.html. Regexes are copied exactly; odd behaviour is preserved and
// noted where it matters.

/* ------------------------------------------------------- Case converter */

function caseWords(s: string): string[] {
  return s
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export const CASES = {
  upper: (s: string) => s.toUpperCase(),
  lower: (s: string) => s.toLowerCase(),
  title: (s: string) => s.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()),
  sentence: (s: string) =>
    s.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase()),
  camel: (s: string) =>
    caseWords(s)
      .map((w, i) => {
        w = w.toLowerCase();
        return i ? w[0].toUpperCase() + w.slice(1) : w;
      })
      .join(""),
  pascal: (s: string) =>
    caseWords(s)
      .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
      .join(""),
  snake: (s: string) =>
    caseWords(s)
      .map((w) => w.toLowerCase())
      .join("_"),
  kebab: (s: string) =>
    caseWords(s)
      .map((w) => w.toLowerCase())
      .join("-"),
  constant: (s: string) =>
    caseWords(s)
      .map((w) => w.toUpperCase())
      .join("_"),
  alternating: (s: string) =>
    s
      .split("")
      .map((ch, i) => (i % 2 ? ch.toLowerCase() : ch.toUpperCase()))
      .join(""),
};
export type CaseName = keyof typeof CASES;

/* ------------------------------------------------------------- Counters */

export function wordCount(v: string): number {
  return v.trim() ? v.trim().split(/\s+/).length : 0;
}

export function charCount(v: string) {
  return {
    chars: v.length,
    noSpaces: v.replace(/\s/g, "").length,
    /** Same as the old `new Blob([v]).size`: UTF-8 length, lone surrogates as U+FFFD. */
    bytes: new TextEncoder().encode(v).length,
    words: wordCount(v),
  };
}

/** Width (%) and colour of a character-limit meter. */
export function meter(len: number, max: number) {
  return {
    pct: Math.min(100, (len / max) * 100),
    background: len > max ? "var(--danger)" : len > max * 0.9 ? "var(--warning)" : "var(--primary)",
    label: len + "/" + max,
  };
}

const SENTENCE_RE = /[^.!?\n]+[.!?]+|[^.!?\n]+$/g;

function paragraphCount(v: string): number {
  return v.trim() ? v.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
}

/** word-counter.html */
export function wordStats(v: string) {
  const words = wordCount(v);
  const minutes = words / 225;
  return {
    words,
    chars: v.length,
    charsNoSpaces: v.replace(/\s/g, "").length,
    sentences: v.trim() ? (v.match(SENTENCE_RE) || []).filter((s) => s.trim()).length : 0,
    paragraphs: paragraphCount(v),
    readingTime: minutes < 1 ? Math.ceil(minutes * 60) + "s" : Math.ceil(minutes) + "m",
  };
}

/** sentence-counter.html */
export function sentenceStats(v: string) {
  const sList = v.trim()
    ? (v.match(SENTENCE_RE) || []).map((s) => s.trim()).filter(Boolean)
    : [];
  const words = wordCount(v);
  const wc = sList.map((s) => s.split(/\s+/).filter(Boolean).length);
  return {
    sentences: sList.length,
    paragraphs: paragraphCount(v),
    words,
    avg: sList.length ? (words / sList.length).toFixed(1) : "0",
    longest: wc.length ? Math.max(...wc) : 0,
    shortest: wc.length ? Math.min(...wc) : 0,
  };
}

/* ----------------------------------------------------------- Extractors */

export function extractEmails(v: string, opts: { dedupe: boolean; sort: boolean; lower: boolean }): string[] {
  let emails: string[] = v.match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g) || [];
  if (opts.lower) emails = emails.map((e) => e.toLowerCase());
  if (opts.dedupe) emails = Array.from(new Set(emails));
  if (opts.sort) emails.sort();
  return emails;
}

export function extractUrls(
  v: string,
  opts: { dedupe: boolean; sort: boolean; strip: boolean; domains: boolean },
): string[] {
  let urls: string[] = v.match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];
  if (opts.strip) urls = urls.map((u) => u.replace(/^https?:\/\//, "").replace(/^www\./, ""));
  if (opts.domains)
    urls = urls.map((u) => {
      const m = u.replace(/^https?:\/\//, "").replace(/^www\./, "");
      return m.split("/")[0];
    });
  if (opts.dedupe) urls = Array.from(new Set(urls));
  if (opts.sort) urls.sort();
  return urls;
}

/* ---------------------------------------------------------- HTML <-> text */

/**
 * HTML to plain text. The old page parsed into a div of the live document;
 * an inert document gives the same textContent without loading images or
 * firing their event handlers.
 */
export function htmlToText(html: string, doc: Document): string {
  const div = doc.createElement("div");
  div.innerHTML = html.replace(/<\/?(p|div|br|h[1-6]|li|tr)[^>]*>/gi, "\n$&");
  const t = div.textContent || "";
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

export function textToHtml(t: string): string {
  const esc = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return esc
    .split(/\n\s*\n/)
    .map((p) => "<p>" + p.replace(/\n/g, "<br>") + "</p>")
    .join("\n");
}

/* ------------------------------------------------------------- Markdown */

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * The old page's small Markdown converter. It does no sanitising: raw HTML
 * in the input passes straight through to the output and the preview.
 */
export function markdownToHtml(md: string): string {
  let html = md;
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_: string, _lang: string, code: string) => "<pre><code>" + esc(code).replace(/\n$/, "") + "</code></pre>");
  html = html.replace(/`([^`\n]+)`/g, (_: string, c: string) => "<code>" + esc(c) + "</code>");
  html = html.replace(/^(#{1,6})\s+(.+)$/gm, (_: string, h: string, t: string) => "<h" + h.length + ">" + t + "</h" + h.length + ">");
  html = html.replace(/\*\*([^\*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>");
  html = html.replace(/\*([^\*\n]+)\*/g, "<em>$1</em>").replace(/_([^_\n]+)_/g, "<em>$1</em>");
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/^&gt;\s?(.+)$/gm, "<blockquote>$1</blockquote>");
  html = html.replace(/^>\s?(.+)$/gm, "<blockquote>$1</blockquote>");
  html = html.replace(/(?:^[-*]\s.+\n?)+/gm, (block: string) => {
    const items = block
      .trim()
      .split("\n")
      .map((l) => "<li>" + l.replace(/^[-*]\s/, "") + "</li>")
      .join("");
    return "<ul>" + items + "</ul>";
  });
  html = html.replace(/(?:^\d+\.\s.+\n?)+/gm, (block: string) => {
    const items = block
      .trim()
      .split("\n")
      .map((l) => "<li>" + l.replace(/^\d+\.\s/, "") + "</li>")
      .join("");
    return "<ol>" + items + "</ol>";
  });
  html = html.replace(/^-{3,}$/gm, "<hr>");
  html = html
    .split(/\n\s*\n/)
    .map((p) => {
      if (p.match(/^<(h\d|ul|ol|pre|blockquote|hr|p|table)/)) return p;
      return p.trim() ? "<p>" + p.trim().replace(/\n/g, "<br>") + "</p>" : "";
    })
    .join("\n");
  return html;
}

/* ------------------------------------------------------------ Whitespace */

export const SPACE_ACTIONS = {
  extras: (s: string) => s.replace(/[^\S\n]+/g, " ").replace(/\n{3,}/g, "\n\n").replace(/^[ \t]+|[ \t]+$/gm, ""),
  all: (s: string) => s.replace(/\s+/g, ""),
  lines: (s: string) => s.replace(/\n+/g, " ").replace(/\s+/g, " ").trim(),
  empty: (s: string) =>
    s
      .split("\n")
      .filter((l) => l.trim())
      .join("\n"),
  trim: (s: string) =>
    s
      .split("\n")
      .map((l) => l.trim())
      .join("\n"),
  tabs: (s: string) => s.replace(/\t/g, "  "),
};
export type SpaceAction = keyof typeof SPACE_ACTIONS;

/* --------------------------------------------------------------- Reverse */

// Written as \u escapes so typography sweeps cannot alter the table.
const FLIP: Record<string, string> = {
  a: "\u0250", b: "q", c: "\u0254", d: "p", e: "\u01dd", f: "\u025f", g: "\u0183", h: "\u0265", i: "\u0131",
  j: "\u027e", k: "\u029e", l: "l", m: "\u026f", n: "u", o: "o", p: "d", q: "b", r: "\u0279", s: "s",
  t: "\u0287", u: "n", v: "\u028c", w: "\u028d", x: "x", y: "\u028e", z: "z",
  ".": "\u02d9", ",": "'", "?": "\u00bf", "!": "\u00a1", '"': ",", "'": ",", "(": ")", ")": "(",
  "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "&": "\u214b", _: "\u203e",
};

export const REVERSE_ACTIONS = {
  char: (s: string) => s.split("").reverse().join(""),
  word: (s: string) => s.split(/(\s+)/).reverse().join(""),
  line: (s: string) => s.split("\n").reverse().join("\n"),
  flip: (s: string) =>
    s
      .toLowerCase()
      .split("")
      .map((c) => (Object.hasOwn(FLIP, c) ? FLIP[c] : c))
      .reverse()
      .join(""),
};
export type ReverseAction = keyof typeof REVERSE_ACTIONS;

/* ------------------------------------------------------------------ Slug */

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** URL slug. The separator is escaped before use in a RegExp (the old page did not, so "." gave ""). */
export function slugify(s: string, separator: string, keepCase: boolean): string {
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!keepCase) s = s.toLowerCase();
  s = s
    .replace(/[^a-zA-Z0-9]+/g, separator)
    .replace(new RegExp("^(?:" + escRe(separator) + ")+|(?:" + escRe(separator) + ")+$", "g"), "")
    .replace(new RegExp("(?:" + escRe(separator) + ")+", "g"), separator);
  return s;
}

/* ------------------------------------------------------------ Title case */

const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "en", "for", "if", "in", "nor", "of", "on", "or", "per", "so", "the", "to", "up", "via", "vs", "yet"]);
const SMALL_AP = new Set(["a", "an", "and", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "so", "the", "to", "up", "yet"]);

function cap(w: string): string {
  return w ? w[0].toUpperCase() + w.slice(1) : w;
}

export function titleCase(text: string, mode: string): string {
  const ws = text.toLowerCase().split(/(\s+)/);
  const wordIdxs: number[] = [];
  for (let i = 0; i < ws.length; i++) if (ws[i].trim()) wordIdxs.push(i);
  const lookup = mode === "ap" ? SMALL_AP : SMALL;
  wordIdxs.forEach((idx, n) => {
    const w = ws[idx];
    const isFirst = n === 0;
    const isLast = n === wordIdxs.length - 1;
    if (mode === "all" || isFirst || isLast || !lookup.has(w.replace(/[^a-z]/g, ""))) ws[idx] = cap(w);
  });
  return ws.join("");
}

/* ----------------------------------------------------------- Lorem ipsum */

const LOREM_WORDS =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(
    " ",
  );
const CLASSIC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

/**
 * Placeholder text. `random` defaults to Math.random; the call order matches
 * the old page so a seeded generator gives identical output on both.
 */
export function lorem(count: number, type: string, std: boolean, random: () => number = Math.random): string {
  const rand = (n: number) => Math.floor(random() * n);
  const pickWords = (n: number) => {
    const w: string[] = [];
    for (let i = 0; i < n; i++) w.push(LOREM_WORDS[rand(LOREM_WORDS.length)]);
    return w;
  };
  const sentence = () => {
    const n = 4 + rand(12);
    const w = pickWords(n);
    w[0] = w[0][0].toUpperCase() + w[0].slice(1);
    return w.join(" ") + ".";
  };
  const paragraph = () => {
    const n = 3 + rand(5);
    const s: string[] = [];
    for (let i = 0; i < n; i++) s.push(sentence());
    return s.join(" ");
  };
  if (type === "p") {
    const ps: string[] = [];
    for (let i = 0; i < count; i++) {
      let p = paragraph();
      if (i === 0 && std) p = CLASSIC + " " + sentence() + " " + sentence();
      ps.push(p);
    }
    return ps.join("\n\n");
  }
  if (type === "s") {
    const ss: string[] = [];
    for (let i = 0; i < count; i++) {
      let s = sentence();
      if (i === 0 && std) s = CLASSIC;
      ss.push(s);
    }
    return ss.join(" ");
  }
  const w = pickWords(count);
  if (std) {
    w[0] = "Lorem";
    if (count > 1) w[1] = "ipsum";
    if (count > 2) w[2] = "dolor";
  }
  return w.join(" ");
}
