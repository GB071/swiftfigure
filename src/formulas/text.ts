// Text tools: pure string helpers, first ported from the static pages in
// text/*.html. The 2026-12-01 audit fixed Unicode handling (accented letters,
// emoji), sentence detection, title case styles and Markdown safety; the old
// behavior is noted where it changed.

/* ---------------------------------------------------------- Unicode bits */

/** Upper-case the first code point (not the first UTF-16 unit). */
function capFirst(w: string): string {
  const cps = Array.from(w);
  return cps.length ? cps[0].toUpperCase() + cps.slice(1).join("") : w;
}

/** User-perceived characters: Intl.Segmenter graphemes, or code points where Segmenter is missing. */
export function graphemes(s: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter;
  if (Seg) return Array.from(new Seg(undefined, { granularity: "grapheme" }).segment(s), (x) => x.segment);
  // Fallback: code points, keeping combining marks with the letter before them.
  const out: string[] = [];
  for (const cp of Array.from(s)) {
    if (out.length && /^[\p{M}‍️]$/u.test(cp)) out[out.length - 1] += cp;
    else out.push(cp);
  }
  return out;
}

/* ------------------------------------------------------- Case converter */

/**
 * Words for the programming cases: split at lower-to-upper changes
 * ("helloWorld"), at acronym ends ("XMLHttp"), and at anything that is not a
 * letter, mark or digit. Apostrophes are dropped so "it's" stays one word.
 */
function caseWords(s: string): string[] {
  return s
    .replace(/['’]/g, "")
    .replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean);
}

export const CASES = {
  upper: (s: string) => s.toUpperCase(),
  lower: (s: string) => s.toLowerCase(),
  title: (s: string) => s.replace(/[\p{L}\p{N}][^\s]*/gu, (w) => capFirst(w.toLowerCase())),
  sentence: (s: string) =>
    s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{Ll})/gu, (_m, a: string, b: string) => a + b.toUpperCase()),
  camel: (s: string) =>
    caseWords(s)
      .map((w, i) => (i ? capFirst(w.toLowerCase()) : w.toLowerCase()))
      .join(""),
  pascal: (s: string) =>
    caseWords(s)
      .map((w) => capFirst(w.toLowerCase()))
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

/** Abbreviations whose full stop does not end a sentence (compared in lower case, without the final "."). */
export const ABBREVIATIONS = new Set([
  "mr", "mrs", "ms", "mx", "dr", "prof", "sr", "jr", "st", "mt", "rev", "gen", "col", "lt", "capt", "sgt", "gov", "sen", "rep",
  "vs", "etc", "e.g", "i.e", "cf", "al", "approx", "fig", "figs", "no", "nos", "vol", "vols", "p", "pp", "ch", "ed", "eds",
  "inc", "ltd", "co", "corp", "dept", "est", "ave", "rd", "blvd",
  "jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec",
  "u.s", "u.k", "a.m", "p.m",
]);

const CLOSERS = "\"')\\]”’";

/**
 * Split text into sentences. A sentence ends at ".", "!" or "?" (or a run of
 * them, so "..." and "?!" count once) that is followed by whitespace or the
 * end of the text, and at a blank line between paragraphs (a single line
 * break is just a space). So "3.5" and "example.com" do
 * not end a sentence. A single "." after a known abbreviation ("Dr.",
 * "e.g.") or a single capital initial ("J. Smith") does not end one either.
 * Fragments without a letter or digit are not sentences.
 */
export function splitSentences(v: string): string[] {
  const out: string[] = [];
  const push = (s: string) => {
    const t = s.trim();
    if (/[\p{L}\p{N}]/u.test(t)) out.push(t);
  };
  const end = new RegExp(`[.!?]+[${CLOSERS}]*(?=\\s|$)`, "g");
  // A single line break is treated as a space (text pasted with hard wraps);
  // a blank line between paragraphs always ends a sentence.
  for (const para of v.split(/(?:\r\n|\r|\n)[^\S\r\n]*(?:\r\n|\r|\n)\s*/)) {
    const line = para.replace(/\s+/g, " ");
    let start = 0;
    let m: RegExpExecArray | null;
    end.lastIndex = 0;
    while ((m = end.exec(line))) {
      const stop = m.index + m[0].length;
      const marks = m[0].replace(new RegExp(`[${CLOSERS}]+$`), "");
      if (marks === ".") {
        const word = (line.slice(start, m.index).match(/(\S+)$/)?.[1] ?? "").replace(/^[("'“‘[]+/, "");
        if (ABBREVIATIONS.has(word.toLowerCase()) || /^\p{Lu}$/u.test(word)) continue;
      }
      push(line.slice(start, stop));
      start = stop;
    }
    push(line.slice(start));
  }
  return out;
}

function paragraphCount(v: string): number {
  return v.trim() ? v.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
}

/** Silent reading and speaking speeds, words per minute (the article states both). */
export const READING_WPM = 225;
export const SPEAKING_WPM = 140;

const duration = (minutes: number) => (minutes < 1 ? Math.ceil(minutes * 60) + "s" : Math.ceil(minutes) + "m");

/** word-counter.html */
export function wordStats(v: string) {
  const words = wordCount(v);
  return {
    words,
    chars: v.length,
    charsNoSpaces: v.replace(/\s/g, "").length,
    sentences: splitSentences(v).length,
    paragraphs: paragraphCount(v),
    readingTime: duration(words / READING_WPM),
    speakingTime: duration(words / SPEAKING_WPM),
  };
}

/** sentence-counter.html */
export function sentenceStats(v: string) {
  const sList = splitSentences(v);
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

/**
 * Email addresses. The local part may not start or end with a dot (RFC 5322
 * dot-atom), so "...ann@example.com" gives "ann@example.com".
 */
export function extractEmails(v: string, opts: { dedupe: boolean; sort: boolean; lower: boolean }): string[] {
  let emails: string[] = v.match(/[a-zA-Z0-9_%+\-](?:[a-zA-Z0-9._%+\-]*[a-zA-Z0-9_%+\-])?@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g) || [];
  if (opts.lower) emails = emails.map((e) => e.toLowerCase());
  if (opts.dedupe) emails = Array.from(new Set(emails));
  if (opts.sort) emails.sort();
  return emails;
}

/** Drop sentence punctuation after a URL, and a closing bracket that has no opening one inside it. */
export function trimUrl(u: string): string {
  for (;;) {
    const last = u[u.length - 1];
    if (/[.,;:!?'"*]/.test(last)) u = u.slice(0, -1);
    else if (last === ")" && (u.match(/\(/g) || []).length < (u.match(/\)/g) || []).length) u = u.slice(0, -1);
    else if (last === "]" && (u.match(/\[/g) || []).length < (u.match(/\]/g) || []).length) u = u.slice(0, -1);
    else if (last === "}" && (u.match(/\{/g) || []).length < (u.match(/\}/g) || []).length) u = u.slice(0, -1);
    else return u;
  }
}

const stripScheme = (u: string) => u.replace(/^https?:\/\//i, "").replace(/^www\./i, "");

export function extractUrls(
  v: string,
  opts: { dedupe: boolean; sort: boolean; strip: boolean; domains: boolean },
): string[] {
  let urls: string[] = (v.match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || []).map(trimUrl).filter((u) => !/^(?:https?:\/\/|www\.)$/i.test(u));
  if (opts.strip) urls = urls.map(stripScheme);
  if (opts.domains)
    urls = urls.map((u) =>
      stripScheme(u)
        .split(/[/?#]/)[0]
        .replace(/^[^@]*@/, "")
        .replace(/:\d*$/, "")
        .toLowerCase(),
    );
  if (opts.dedupe) urls = Array.from(new Set(urls));
  if (opts.sort) urls.sort();
  return urls;
}

/* ---------------------------------------------------------- HTML <-> text */

/**
 * HTML to plain text. The old page parsed into a div of the live document;
 * an inert document gives the same textContent without loading images or
 * firing their event handlers. Script, style, noscript and template contents
 * are not text and are removed (the old page kept them).
 */
export function htmlToText(html: string, doc: Document): string {
  const div = doc.createElement("div");
  div.innerHTML = html.replace(/<\/?(p|div|br|h[1-6]|li|tr)[^>]*>/gi, "\n$&");
  div.querySelectorAll("script, style, noscript, template").forEach((e) => e.remove());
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

const escText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * A URL that is safe in href/src, or null. Browsers ignore tabs, newlines and
 * leading spaces or control characters in a URL, so they are removed before
 * the scheme is checked. javascript:, vbscript: and data: are refused, except
 * data:image/... for images (an image cannot run script).
 */
export function safeUrl(raw: string, image = false): string | null {
  // The source was HTML-escaped first; decode the entities that escaping made.
  const u = raw.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const probe = u.replace(/[\u0000- \u007f]+/g, "").toLowerCase();
  if (/^(?:javascript|vbscript):/.test(probe)) return null;
  if (probe.startsWith("data:") && !(image && /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);/.test(probe))) return null;
  return u.trim();
}

const escAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * A small Markdown converter (headings, bold, italic, code, links, images,
 * quotes, lists, rules, paragraphs). All input is HTML-escaped first, so raw
 * HTML shows as text instead of running. Code spans and fenced blocks are set
 * aside before the other rules, so their contents stay literal. Link and image
 * URLs are checked with safeUrl and every attribute value is escaped.
 */
export function markdownToHtml(md: string): string {
  const slots: string[] = [];
  const slot = (html: string, kind: string) => "\u0000" + kind + (slots.push(html) - 1) + "\u0000";
  let html = escText(md);
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_: string, _lang: string, code: string) => slot("<pre><code>" + code.replace(/\n$/, "") + "</code></pre>", "F"));
  html = html.replace(/`([^`\n]+)`/g, (_: string, c: string) => slot("<code>" + c + "</code>", "C"));
  const linkParts = (target: string) => {
    const m = /^\s*(\S+?)(?:\s+"([^"]*)")?\s*$/.exec(target);
    return m ? { url: m[1], title: m[2] } : { url: target, title: undefined };
  };
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_: string, alt: string, target: string) => {
    const { url, title } = linkParts(target);
    const src = safeUrl(url, true);
    if (src === null) return alt;
    const plainAlt = alt.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    return slot('<img alt="' + escAttr(plainAlt) + '" src="' + escAttr(src) + '"' + (title ? ' title="' + escAttr(title.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")) + '"' : "") + ">", "I");
  });
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_: string, text: string, target: string) => {
    const { url, title } = linkParts(target);
    const href = safeUrl(url);
    if (href === null) return text;
    return slot('<a href="' + escAttr(href) + '"' + (title ? ' title="' + escAttr(title.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")) + '"' : "") + ">", "A") + text + slot("</a>", "Z");
  });
  html = html.replace(/^(#{1,6})\s+(.+)$/gm, (_: string, h: string, t: string) => "<h" + h.length + ">" + t + "</h" + h.length + ">");
  html = html.replace(/\*\*([^\*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>");
  html = html.replace(/\*([^\*\n]+)\*/g, "<em>$1</em>").replace(/_([^_\n]+)_/g, "<em>$1</em>");
  // Strikethrough (GitHub-flavored Markdown), added 2026-12-10.
  html = html.replace(/~~([^~\n]+)~~/g, "<del>$1</del>");
  html = html.replace(/^&gt;\s?(.+)$/gm, "<blockquote>$1</blockquote>");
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
      if (p.match(/^(?:<(h\d|ul|ol|pre|blockquote|hr|p|table)|\u0000F\d+\u0000$)/)) return p;
      return p.trim() ? "<p>" + p.trim().replace(/\n/g, "<br>") + "</p>" : "";
    })
    .join("\n");
  return html.replace(/\u0000[A-Z](\d+)\u0000/g, (_: string, i: string) => slots[+i]);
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
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ı",
  j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s",
  t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
  ".": "˙", ",": "'", "?": "¿", "!": "¡", '"': ",", "'": ",", "(": ")", ")": "(",
  "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "&": "⅋", _: "‾",
};

/** Character and flip reversal work on graphemes, so emoji and accented letters stay whole (the old page split UTF-16 units). */
export const REVERSE_ACTIONS = {
  char: (s: string) => graphemes(s).reverse().join(""),
  word: (s: string) => s.split(/(\s+)/).reverse().join(""),
  line: (s: string) => s.split("\n").reverse().join("\n"),
  flip: (s: string) =>
    graphemes(s.toLowerCase())
      .map((c) => (Object.hasOwn(FLIP, c) ? FLIP[c] : c))
      .reverse()
      .join(""),
};
export type ReverseAction = keyof typeof REVERSE_ACTIONS;

/* ------------------------------------------------------------------ Slug */

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** Letters that do not decompose into a base letter plus accent, spelled out in ASCII. */
const TRANSLIT: Record<string, string> = {
  "ß": "ss", "ẞ": "SS", "æ": "ae", "Æ": "AE", "œ": "oe", "Œ": "OE", "ø": "o", "Ø": "O",
  "ł": "l", "Ł": "L", "đ": "d", "Đ": "D", "ð": "d", "Ð": "D", "þ": "th", "Þ": "TH", "ı": "i",
};

/** URL slug. The separator is escaped before use in a RegExp (the old page did not, so "." gave ""). */
export function slugify(s: string, separator: string, keepCase: boolean): string {
  s = s.replace(/[ßẞæÆœŒøØłŁđĐðÐþÞı]/g, (c) => TRANSLIT[c]);
  s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (!keepCase) s = s.toLowerCase();
  s = s
    .replace(/[^a-zA-Z0-9]+/g, separator)
    .replace(new RegExp("^(?:" + escRe(separator) + ")+|(?:" + escRe(separator) + ")+$", "g"), "")
    .replace(new RegExp("(?:" + escRe(separator) + ")+", "g"), separator);
  return s;
}

/* ------------------------------------------------------------ Title case */

export type TitleStyle = "apa" | "chicago" | "mla" | "ap" | "all";

const words = (s: string) => new Set(s.split(" "));

/**
 * Words each guide keeps in lower case (unless first, after a colon, or last
 * where the guide capitalizes the last word):
 * - APA 7: minor words of three letters or fewer, APA's own list: articles,
 *   short conjunctions (and, as, but, for, if, nor, or, so, yet) and short
 *   prepositions (as, at, by, for, in, of, off, on, per, to, up, via).
 * - AP: articles, and conjunctions and prepositions of three letters or fewer.
 * - Chicago 18th ed.: articles; and, but, for, or, nor; "as"; prepositions of
 *   four letters or fewer (new in the 18th edition, which capitalizes longer ones).
 * - MLA 9: articles, coordinating conjunctions (and, but, for, nor, or, so,
 *   yet), all prepositions whatever their length, and "to".
 * Words that are often adverbs or other parts of speech (like, near, past,
 * down, out, since) are left capitalized; the article says so.
 */
export const TITLE_MINOR: Record<Exclude<TitleStyle, "all">, Set<string>> = {
  apa: words("a an the and as but for if nor or so yet at by in of off on per to up via vs"),
  ap: words("a an the and as but for if nor or so yet at by in of off on per to up via vs"),
  chicago: words("a an the and but for or nor as at by for from in into of off on onto over per to up upon via with amid atop till unto vs"),
  mla: words(
    "a an the and but for nor or so yet to about above across after against along amid among around as at atop before behind below beneath beside besides between beyond by despite during except for from in inside into of off on onto over per regarding through throughout till toward towards under underneath unlike until unto up upon via with within without vs",
  ),
};

/** Guides that always capitalize the last word. APA lowercases a short last word ("Waiting for"). */
const CAP_LAST: Record<TitleStyle, boolean> = { apa: false, ap: true, chicago: true, mla: true, all: true };

/** Prefixes that cannot stand alone: Chicago and MLA keep the part after them lower case ("Anti-intellectual"). */
const PREFIXES = words("anti co counter de extra hyper inter intra micro mid mini multi neo non para post pre pro pseudo re semi sub super trans ultra un");

/** Upper-case the first letter, after any leading quote or bracket. */
const capLetter = (w: string) => w.replace(/\p{L}/u, (c) => c.toUpperCase());

/** A word typed with a capital after its first letter (NASA, iPhone, McDonald) is kept as typed. */
const hasInnerCap = (w: string) => /\p{L}[^\p{L}]*\p{Lu}/u.test(w) || /^[^\p{L}]*\p{Ll}+\p{Lu}/u.test(w);

/** Letters only, for looking a word up in a list: '"Of' -> "of", "vs." -> "vs". */
const core = (w: string) => w.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");

/** Ends a title or subtitle segment: the next word starts a new one. */
const endsSegment = (w: string) => /[:?!—]["'”’)\]]*$/.test(w) || /^(?:-{1,3}|–|—)$/.test(w);

/**
 * Title case in a given style. Text that is mostly upper case is lowered
 * first; otherwise words with inner capitals are kept as typed. The first word,
 * the first word after a colon, question mark, exclamation mark or dash, and
 * (except in APA) the last word of the title and of each segment are
 * capitalized. Parts of a hyphenated word are capitalized unless they are
 * minor words, or follow a prefix in Chicago and MLA.
 */
export function titleCase(text: string, style: string): string {
  const st: TitleStyle = style === "chicago" || style === "mla" || style === "ap" || style === "all" ? style : "apa";
  const ws = text.split(/(\s+)/);
  const idx: number[] = [];
  for (let i = 0; i < ws.length; i++) if (ws[i].trim()) idx.push(i);
  const lettered = idx.filter((i) => /\p{L}/u.test(ws[i]));
  const shouting = lettered.filter((i) => !/\p{Ll}/u.test(ws[i])).length > lettered.length / 2;
  const minor = st === "all" ? new Set<string>() : TITLE_MINOR[st];
  const prefixRule = st === "chicago" || st === "mla";

  idx.forEach((i, n) => {
    const word = ws[i];
    const first = n === 0 || endsSegment(ws[idx[n - 1]]);
    const last = n === idx.length - 1 || (endsSegment(word) && !/^(?:-{1,3}|–|—)$/.test(word)) || (n + 1 < idx.length && /^(?:-{1,3}|–|—)$/.test(ws[idx[n + 1]]));
    const parts = word.split(/(-)/);
    let prevCore = "";
    for (let p = 0; p < parts.length; p += 2) {
      const part = parts[p];
      if (!shouting && hasInnerCap(part)) {
        prevCore = core(part);
        continue;
      }
      const lower = part.toLowerCase();
      const c = core(lower);
      const isFirstPart = p === 0;
      const isLastPart = p === parts.length - 1;
      let up: boolean;
      if (st === "all") up = true;
      else if (isFirstPart && (first || parts.length > 1)) up = true; // the first part of a compound is always capitalized ("Up-to-Date")
      else if (isLastPart && last && CAP_LAST[st]) up = true;
      else if (!isFirstPart && prefixRule && PREFIXES.has(prevCore)) up = false;
      else up = !minor.has(c);
      parts[p] = up ? capLetter(lower) : lower;
      prevCore = c;
    }
    ws[i] = parts.join("");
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
