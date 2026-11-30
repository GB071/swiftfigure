// Line-based text tools: remove duplicate lines, sort lines, find and replace.
// Pure functions, no DOM. Used by the components in src/calculators/text/ and
// by the article figure scripts in tools/figures/.

/* ------------------------------------------------------------ Lines */

export type SplitText = {
  lines: string[];
  /** Line ending to write back: "\r\n" if the input used any CRLF, else "\n". */
  eol: string;
  /** True when the input ended with a line break. */
  trailing: boolean;
};

/**
 * Split text into lines on LF, CRLF or a lone CR. A final line break does not
 * create an extra empty line; it is remembered in `trailing` so the output can
 * keep it. Empty input has no lines.
 */
export function splitLines(text: string): SplitText {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  if (text === "") return { lines: [], eol, trailing: false };
  const lines = text.split(/\r\n|\r|\n/);
  const trailing = lines.length > 1 && lines[lines.length - 1] === "";
  if (trailing) lines.pop();
  return { lines, eol, trailing };
}

export function joinLines(lines: string[], eol = "\n", trailing = false): string {
  if (!lines.length) return "";
  return lines.join(eol) + (trailing ? eol : "");
}

const isBlank = (s: string) => s.trim() === "";

/* -------------------------------------------------- Remove duplicates */

export type DedupeOptions = {
  /** "Apple" and "apple" count as the same line. */
  caseInsensitive: boolean;
  /** Leading and trailing whitespace is ignored when comparing. */
  trim: boolean;
  /** Blank lines are never treated as duplicates: every one is kept. */
  ignoreEmpty: boolean;
  /** Which copy of a repeated line survives. */
  keep: "first" | "last";
};

export const DEDUPE_DEFAULTS: DedupeOptions = { caseInsensitive: false, trim: true, ignoreEmpty: false, keep: "first" };

export type DedupeResult = {
  output: string;
  before: number;
  after: number;
  removed: number;
  /** Distinct lines that appeared more than once. */
  repeated: number;
};

/** The comparison key for a line. NFC makes composed and decomposed accents equal. */
function lineKey(line: string, caseInsensitive: boolean, trim: boolean): string {
  let k = line.normalize("NFC");
  if (trim) k = k.trim();
  if (caseInsensitive) k = k.toLowerCase();
  return k;
}

export function removeDuplicateLines(text: string, opts: DedupeOptions = DEDUPE_DEFAULTS): DedupeResult {
  const { lines, eol, trailing } = splitLines(text);
  const keys = lines.map((l) => lineKey(l, opts.caseInsensitive, opts.trim));
  const counts = new Map<string, number>();
  keys.forEach((k, i) => {
    if (opts.ignoreEmpty && isBlank(lines[i])) return;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  });

  const keepIdx = new Array<boolean>(lines.length).fill(false);
  const seen = new Set<string>();
  const order = opts.keep === "last" ? lines.map((_, i) => lines.length - 1 - i) : lines.map((_, i) => i);
  for (const i of order) {
    if (opts.ignoreEmpty && isBlank(lines[i])) {
      keepIdx[i] = true;
      continue;
    }
    if (seen.has(keys[i])) continue;
    seen.add(keys[i]);
    keepIdx[i] = true;
  }
  const out = lines.filter((_, i) => keepIdx[i]);
  let repeated = 0;
  for (const c of counts.values()) if (c > 1) repeated++;
  return {
    output: joinLines(out, eol, trailing && out.length > 0),
    before: lines.length,
    after: out.length,
    removed: lines.length - out.length,
    repeated,
  };
}

/* ------------------------------------------------------------- Sorting */

export type SortMode = "az" | "za" | "natural" | "length" | "lengthDesc" | "reverse" | "shuffle";

export type SortOptions = {
  /** Case-sensitive: plain code-point order, so "B" sorts before "a". */
  caseSensitive: boolean;
  /** Drop repeated lines (same case rule as sorting); the first copy stays. */
  unique: boolean;
  /** Drop blank and whitespace-only lines. */
  removeEmpty: boolean;
};

export const SORT_DEFAULTS: SortOptions = { caseSensitive: false, unique: false, removeEmpty: false };

const COLLATOR = new Intl.Collator("en", { sensitivity: "accent" });

/** Plain UTF-16 code-point comparison. */
function cmpRaw(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Text comparison: code points when case-sensitive, otherwise English collation ignoring case. */
export function compareText(a: string, b: string, caseSensitive: boolean): number {
  if (caseSensitive) return cmpRaw(a, b);
  return COLLATOR.compare(a, b) || cmpRaw(a, b);
}

const CHUNK = /\d+|\D+/g;

/** Compare two runs of ASCII digits by value, without any size limit. */
function cmpDigits(a: string, b: string): number {
  const x = a.replace(/^0+(?=\d)/, "");
  const y = b.replace(/^0+(?=\d)/, "");
  if (x.length !== y.length) return x.length - y.length;
  return cmpRaw(x, y);
}

/**
 * Natural order: runs of digits compare by numeric value, so "item 2" comes
 * before "item 10". Text runs compare as in compareText. Equal values with
 * different leading zeros ("07" vs "7") fall back to plain order.
 */
export function compareNatural(a: string, b: string, caseSensitive: boolean): number {
  const ca = a.match(CHUNK) ?? [];
  const cb = b.match(CHUNK) ?? [];
  const n = Math.min(ca.length, cb.length);
  for (let i = 0; i < n; i++) {
    const x = ca[i];
    const y = cb[i];
    const dx = x.charCodeAt(0) >= 48 && x.charCodeAt(0) <= 57;
    const dy = y.charCodeAt(0) >= 48 && y.charCodeAt(0) <= 57;
    let c: number;
    if (dx && dy) c = cmpDigits(x, y);
    else if (caseSensitive) c = cmpRaw(x, y);
    else c = COLLATOR.compare(x, y);
    if (c) return c;
  }
  if (ca.length !== cb.length) return ca.length - cb.length;
  return cmpRaw(a, b);
}

/** Length in code points, so an emoji counts as one character. */
export const charLength = (s: string) => Array.from(s).length;

/** Unbiased random integer in [0, n) from crypto.getRandomValues. */
export function cryptoRandomInt(n: number): number {
  if (n <= 1) return 0;
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % n;
  }
}

/** Fisher-Yates shuffle (returns a new array). */
export function shuffle<T>(items: T[], randomInt: (n: number) => number = cryptoRandomInt): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type SortResult = { output: string; lines: number; removed: number };

export function sortLines(
  text: string,
  mode: SortMode,
  opts: SortOptions = SORT_DEFAULTS,
  randomInt: (n: number) => number = cryptoRandomInt,
): SortResult {
  const { lines, eol, trailing } = splitLines(text);
  let list = lines;
  if (opts.removeEmpty) list = list.filter((l) => !isBlank(l));
  if (opts.unique) {
    const seen = new Set<string>();
    list = list.filter((l) => {
      const k = opts.caseSensitive ? l : l.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  const cs = opts.caseSensitive;
  let out: string[];
  switch (mode) {
    case "az":
      out = list.slice().sort((a, b) => compareText(a, b, cs));
      break;
    case "za":
      out = list.slice().sort((a, b) => compareText(b, a, cs));
      break;
    case "natural":
      out = list.slice().sort((a, b) => compareNatural(a, b, cs));
      break;
    case "length":
      // Array.prototype.sort is stable, so equal lengths keep their order.
      out = list.slice().sort((a, b) => charLength(a) - charLength(b));
      break;
    case "lengthDesc":
      out = list.slice().sort((a, b) => charLength(b) - charLength(a));
      break;
    case "reverse":
      out = list.slice().reverse();
      break;
    case "shuffle":
      out = shuffle(list, randomInt);
      break;
  }
  return { output: joinLines(out, eol, trailing && out.length > 0), lines: out.length, removed: lines.length - out.length };
}

/* ----------------------------------------------------- Find and replace */

export type FindOptions = {
  matchCase: boolean;
  /** Only whole words: the match may not touch a letter, digit or underscore. */
  wholeWord: boolean;
  /** Treat the search as a JavaScript regular expression; $1 etc. work in the replacement. */
  regex: boolean;
  /** Replace every match, or only the first. */
  all: boolean;
};

export const FIND_DEFAULTS: FindOptions = { matchCase: false, wholeWord: false, regex: false, all: true };

export type FindSegment = { text: string; hit: boolean };

export type FindResult =
  | { kind: "empty"; output: string; count: 0; replaced: 0 }
  | { kind: "error"; message: string }
  | { kind: "ok"; output: string; count: number; replaced: number; regex: RegExp };

/** Escape a string for literal use inside a regular expression (valid with or without the u flag). */
export function escapeRegExp(s: string): string {
  return s.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&");
}

/** The engine's reason, without the echoed pattern ("Invalid regular expression: /x/g: "). */
function regexError(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e);
  return m.replace(/^Invalid regular expression: \/[\s\S]*\/[a-z]*: /, "");
}

/**
 * Build the global search regex. Literal searches always use the u flag. A
 * regex search tries the u flag first (Unicode-aware whole words, astral
 * characters as one) and falls back to the plain flag set for patterns that
 * are only valid without it, such as [\w-].
 */
export function buildSearch(find: string, opts: FindOptions): { ok: true; regex: RegExp } | { ok: false; message: string } {
  const src = opts.regex ? find : escapeRegExp(find);
  // Regex mode is multiline, as in code editors: ^ and $ match at every line.
  const caseFlag = (opts.matchCase ? "" : "i") + (opts.regex ? "m" : "");
  const wrapU = (s: string) => (opts.wholeWord ? `(?<![\\p{L}\\p{N}\\p{M}_])(?:${s})(?![\\p{L}\\p{N}\\p{M}_])` : s);
  const wrapPlain = (s: string) => (opts.wholeWord ? `(?<![A-Za-z0-9_\\u00C0-\\u024F])(?:${s})(?![A-Za-z0-9_\\u00C0-\\u024F])` : s);
  try {
    return { ok: true, regex: new RegExp(wrapU(src), "gu" + caseFlag) };
  } catch (e) {
    if (!opts.regex) return { ok: false, message: regexError(e) };
  }
  try {
    return { ok: true, regex: new RegExp(wrapPlain(src), "g" + caseFlag) };
  } catch (e) {
    return { ok: false, message: regexError(e) };
  }
}

export function findReplace(text: string, find: string, replacement: string, opts: FindOptions = FIND_DEFAULTS): FindResult {
  if (find === "") return { kind: "empty", output: text, count: 0, replaced: 0 };
  const built = buildSearch(find, opts);
  if (!built.ok) return { kind: "error", message: built.message };
  const re = built.regex;
  let count = 0;
  for (const m of text.matchAll(re)) if (m) count++;
  const target = opts.all ? re : new RegExp(re.source, re.flags.replace("g", ""));
  // Literal mode inserts the replacement as typed; regex mode expands $1, $&, $<name> and $$.
  const output = opts.regex ? text.replace(target, replacement) : text.replace(target, () => replacement);
  return { kind: "ok", output, count, replaced: opts.all ? count : Math.min(count, 1), regex: re };
}

/**
 * Split text into plain and matched segments for highlighting. Empty matches
 * are skipped (there is nothing to mark). After `limit` matches the rest of
 * the text is returned as one plain segment.
 */
export function findSegments(text: string, regex: RegExp, limit = 5000): { segments: FindSegment[]; truncated: boolean } {
  const segments: FindSegment[] = [];
  let last = 0;
  let n = 0;
  let truncated = false;
  for (const m of text.matchAll(regex)) {
    if (m[0] === "") continue;
    if (n >= limit) {
      truncated = true;
      break;
    }
    const i = m.index ?? 0;
    if (i > last) segments.push({ text: text.slice(last, i), hit: false });
    segments.push({ text: m[0], hit: true });
    last = i + m[0].length;
    n++;
  }
  if (last < text.length) segments.push({ text: text.slice(last), hit: false });
  return { segments, truncated };
}
