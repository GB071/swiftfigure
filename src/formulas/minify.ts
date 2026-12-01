// CSS and JavaScript minify/beautify. Strings, regex literals and line breaks
// that matter (ASI) are preserved. Everything runs locally.

import { fmtNum } from "@/lib/format";

/* ------------------------------------------------------------------ CSS */

/** End index (exclusive) of the CSS string starting at `i` (a quote). */
function cssStringEnd(css: string, i: number): number {
  const q = css[i];
  let j = i + 1;
  while (j < css.length && css[j] !== q) {
    if (css[j] === "\\") j++;
    else if (css[j] === "\n") break;
    j++;
  }
  return Math.min(j + 1, css.length);
}

/**
 * Whether position `i` is in a selector or at-rule prelude rather than a
 * declaration: a "{" comes before the next ";" or "}" (outside strings,
 * comments and brackets).
 */
function inSelector(css: string, i: number): boolean {
  let depth = 0;
  for (let j = i; j < css.length; j++) {
    const c = css[j];
    if (c === '"' || c === "'") {
      j = cssStringEnd(css, j) - 1;
      continue;
    }
    if (c === "/" && css[j + 1] === "*") {
      const e = css.indexOf("*/", j + 2);
      j = e < 0 ? css.length : e + 1;
      continue;
    }
    if (c === "(" || c === "[") depth++;
    else if ((c === ")" || c === "]") && depth > 0) depth--;
    else if (depth === 0) {
      if (c === "{") return true;
      if (c === ";" || c === "}") return false;
    }
  }
  return false;
}

/**
 * Minify CSS without changing what it means:
 * - quoted strings are copied byte for byte (comment-like text, spaces and
 *   punctuation inside them survive);
 * - comments are removed; runs of whitespace become one space, which is then
 *   dropped only where it cannot matter: around { } ; , anywhere, after "("
 *   or "[" and before ")" or "]", around the combinators > + ~ outside
 *   brackets, and around ":" in declarations;
 * - inside brackets (calc(), clamp(), min(), max(), media queries) spaces
 *   around + - > are kept, since calc(1px + 2px) needs them;
 * - in selectors the space before ":" is kept: "div :first-child" (any first
 *   child inside a div) is not "div:first-child";
 * - the last semicolon in each block is removed.
 */
export function cssMinify(css: string): string {
  let out = "";
  let space = false;
  let depth = 0;
  const n = css.length;
  for (let i = 0; i < n; ) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") {
      const e = css.indexOf("*/", i + 2);
      i = e < 0 ? n : e + 2;
      space = true;
      continue;
    }
    if (/\s/.test(c)) {
      space = true;
      i++;
      continue;
    }
    if (space && out) {
      const p = out[out.length - 1];
      let keep = true;
      if ("{};,".includes(p) || "{};,".includes(c)) keep = false;
      else if (p === "(" || p === "[" || c === ")" || c === "]") keep = false;
      else if (depth === 0 && (">+~".includes(p) || ">+~".includes(c))) keep = false;
      else if (p === ":") keep = false;
      else if (c === ":" && !(depth === 0 && inSelector(css, i))) keep = false;
      if (keep) out += " ";
    }
    space = false;
    if (c === '"' || c === "'") {
      const e = cssStringEnd(css, i);
      out += css.slice(i, e);
      i = e;
      continue;
    }
    if (c === "(" || c === "[") depth++;
    else if ((c === ")" || c === "]") && depth > 0) depth--;
    if (c === "}" && out.endsWith(";")) out = out.slice(0, -1);
    out += c;
    i++;
  }
  return out;
}

export function cssBeautify(css: string): string {
  const c = cssMinify(css);
  let indent = 0,
    depth = 0,
    out = "";
  for (let i = 0; i < c.length; i++) {
    const ch = c[i];
    // Strings and bracketed parts (url(), calc(), :is(a,b)) are copied as is.
    if (ch === '"' || ch === "'") {
      const e = cssStringEnd(c, i);
      out += c.slice(i, e);
      i = e - 1;
      continue;
    }
    if (ch === "(" || ch === "[") depth++;
    else if ((ch === ")" || ch === "]") && depth > 0) depth--;
    if (depth > 0 || ch === ")" || ch === "]") {
      out += ch;
      continue;
    }
    if (ch === "{") {
      out += " {\n";
      indent++;
      out += "  ".repeat(indent);
    } else if (ch === "}") {
      out = out.replace(/\s+$/, "");
      indent = Math.max(0, indent - 1);
      out += "\n" + "  ".repeat(indent) + "}\n";
      if (indent === 0 && i < c.length - 1) out += "\n";
      else if (indent > 0) out += "  ".repeat(indent);
    } else if (ch === ";") {
      out += ";\n" + "  ".repeat(indent);
    } else if (ch === ":" && indent > 0 && !inSelector(c, i)) {
      // Only in declarations: "a:hover" inside @media stays as written.
      out += ": ";
    } else if (ch === "," && indent === 0) {
      out += ",\n";
    } else {
      out += ch;
    }
  }
  return out.replace(/\n\s*\n\s*\n/g, "\n\n").trim() + "\n";
}

/** The stats line under both minifiers. */
export function sizeStats(input: string, output: string, minified: boolean): string {
  const inLen = input.length,
    outLen = output.length;
  if (minified) {
    const saved = inLen - outLen;
    const pct = inLen ? (saved / inLen) * 100 : 0;
    return (
      "Input: " + fmtNum(inLen) + " chars | Output: " + fmtNum(outLen) + " chars | Saved " + fmtNum(saved) + " chars (" + pct.toFixed(1) + "%)"
    );
  }
  return "Input: " + fmtNum(inLen) + " chars | Output: " + fmtNum(outLen) + " chars";
}

/* ------------------------------------------------------------------- JS */

const IDENT = /[\w$]|[^\x00-\x7f]/;

// Keywords after which a "/" starts a regex literal (`return /x/`), as
// opposed to identifiers, after which it is division (`total / 2`).
const REGEX_KEYWORDS = new Set(["return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await"]);

// Keywords whose parenthesised head can be followed by a regex statement:
// `if (ok) /x/.test(s)`.
const PAREN_KEYWORDS = new Set(["if", "while", "for", "with"]);

/** Index of the previous non-whitespace character before `k`, skipping block comments. */
function prevSignificant(text: string, k: number): number {
  k--;
  for (;;) {
    while (k >= 0 && /\s/.test(text[k])) k--;
    if (k >= 1 && text[k] === "/" && text[k - 1] === "*") {
      const open = text.lastIndexOf("/*", k - 2);
      if (open < 0) return k;
      k = open - 1;
      continue;
    }
    return k;
  }
}

/** Start index of the identifier or number that ends at index `k` (inclusive). */
function wordStart(text: string, k: number): number {
  while (k >= 0 && IDENT.test(text[k])) k--;
  return k + 1;
}

/**
 * Whether a "/" at position `k` of `text` starts a regex literal rather than
 * a division, judged from the code before it. A regex can follow an
 * operator, punctuation such as ( , = : [ ! & | ? { } ;, a keyword like
 * return or typeof, or the start of input. Division follows an identifier,
 * a number, a string, ")" or "]", or a postfix ++/--.
 */
export function regexAllowed(text: string, k: number): boolean {
  const p = prevSignificant(text, k);
  if (p < 0) return true;
  const c = text[p];
  if (c === "]" || c === '"' || c === "'" || c === "`") return false;
  if (c === ")") {
    // Find the matching "(" and look at the word before it.
    let depth = 0,
      j = p;
    for (; j >= 0; j--) {
      if (text[j] === ")") depth++;
      else if (text[j] === "(" && --depth === 0) break;
    }
    if (j < 0) return false;
    const q = prevSignificant(text, j);
    if (q < 0 || !IDENT.test(text[q])) return false;
    const s = wordStart(text, q);
    return PAREN_KEYWORDS.has(text.slice(s, q + 1)) && text[prevSignificant(text, s)] !== ".";
  }
  if ((c === "+" || c === "-") && text[p - 1] === c) {
    // Postfix "a++ / 2" is division.
    const q = prevSignificant(text, p - 1);
    return !(q >= 0 && (IDENT.test(text[q]) || text[q] === ")" || text[q] === "]"));
  }
  if (IDENT.test(c)) {
    const s = wordStart(text, p);
    const word = text.slice(s, p + 1);
    if (/^[0-9]/.test(word)) return false;
    // A property named like a keyword (obj.return / 2) is still division.
    if (text[prevSignificant(text, s)] === ".") return false;
    return REGEX_KEYWORDS.has(word);
  }
  return true;
}

/**
 * End index (exclusive) of the regex literal starting with "/" at `i`,
 * flags included. Stops at a line break if the literal is unterminated.
 */
function regexEnd(code: string, i: number): number {
  const n = code.length;
  i++;
  let inClass = false;
  while (i < n) {
    const ch = code[i];
    if (ch === "\\") {
      i += 2;
      continue;
    }
    if (ch === "\n") return i;
    if (ch === "[") inClass = true;
    else if (ch === "]") inClass = false;
    else if (ch === "/" && !inClass) {
      i++;
      break;
    }
    i++;
  }
  while (i < n && /[dgimsuvy]/.test(code[i])) i++;
  return Math.min(i, n);
}

/** A "/" that does not open a comment and sits where a regex literal can. */
const isRegexStart = (code: string, i: number, before: string, at: number) =>
  code[i] === "/" && code[i + 1] !== "/" && code[i + 1] !== "*" && regexAllowed(before, at);

/** End index (exclusive) of the quoted string starting at `i`. */
function stringEnd(code: string, i: number): number {
  const n = code.length,
    q = code[i];
  i++;
  while (i < n && code[i] !== q) i += code[i] === "\\" ? 2 : 1;
  return Math.min(i + 1, n);
}

/**
 * End index (exclusive) of the template literal starting with "`" at `i`,
 * including nested `${ ... }` expressions that contain strings or further
 * template literals (`${ `a  b` }`).
 */
function templateEnd(code: string, i: number): number {
  const n = code.length;
  i++;
  while (i < n) {
    const c = code[i];
    if (c === "\\") {
      i += 2;
      continue;
    }
    if (c === "`") return i + 1;
    if (c === "$" && code[i + 1] === "{") {
      i += 2;
      let depth = 1;
      while (i < n && depth > 0) {
        const d = code[i];
        if (d === '"' || d === "'") i = stringEnd(code, i);
        else if (d === "`") i = templateEnd(code, i);
        else {
          if (d === "{") depth++;
          else if (d === "}") depth--;
          i++;
        }
      }
      continue;
    }
    i++;
  }
  return n;
}

/** End of the string or template literal starting at `i`. */
const quotedEnd = (code: string, i: number) => (code[i] === "`" ? templateEnd(code, i) : stringEnd(code, i));

/** Strip comments while preserving strings, templates and regex literals. */
export function jsTransform(code: string, opts: { preserveLicense: boolean }): string {
  let out = "";
  let i = 0;
  const n = code.length;
  while (i < n) {
    const c = code[i];
    // Line comment
    if (c === "/" && code[i + 1] === "/") {
      if (opts.preserveLicense && code[i + 2] === "/") {
        while (i < n && code[i] !== "\n") out += code[i++];
      } else {
        while (i < n && code[i] !== "\n") i++;
      }
      continue;
    }
    // Block comment
    if (c === "/" && code[i + 1] === "*") {
      // Look for the tag inside this comment only (the old page scanned the
      // next 200 characters, so a plain comment before a license was kept).
      const close = code.indexOf("*/", i + 2);
      const isLicense = code[i + 2] === "!" || /@(license|preserve|copyright)/i.test(code.slice(i, close < 0 ? n : close));
      const body = code.slice(i, close < 0 ? n : close);
      if (opts.preserveLicense && isLicense) {
        while (i < n && !(code[i] === "*" && code[i + 1] === "/")) out += code[i++];
        if (i < n) {
          out += code[i++];
          out += code[i++];
        }
      } else {
        while (i < n && !(code[i] === "*" && code[i + 1] === "/")) i++;
        i += 2;
        // A removed comment that spanned lines still ends a line, so ASI
        // sees the same line break as before.
        if (body.includes("\n")) out += "\n";
      }
      continue;
    }
    // String or template literal (nested templates included)
    if (c === '"' || c === "'" || c === "`") {
      const e = quotedEnd(code, i);
      out += code.slice(i, e);
      i = e;
      continue;
    }
    // Regex literal: copied as is.
    if (c === "/" && regexAllowed(out, out.length)) {
      const e = regexEnd(code, i);
      out += code.slice(i, e);
      i = e;
      continue;
    }
    out += code[i++];
  }
  return out;
}

// A line break can be dropped after one of these (the statement cannot end
// there, so ASI never applies). "+" and "-" count unless they are a postfix
// "++"/"--", after which a line break does end the statement.
const JOIN_AFTER = "{([,;:=*%&|^!?<>~.+-";
// ... or before one of these (they can only continue the expression).
// "+" and "-" are left out: "a\n++b" is two statements.
const JOIN_BEFORE = ")]},;.?:&|*%^=<>";

/**
 * Whether the line break between `out` (minified so far) and `next` can be
 * removed without changing how automatic semicolon insertion reads the code.
 */
function canJoinLines(out: string, next: string): boolean {
  const prev = out[out.length - 1] || "";
  if (!prev) return true;
  if (prev === "+" || prev === "-") {
    // "a++\nb": the break ends the statement after a postfix operator.
    if (out[out.length - 2] === prev) {
      const q = prevSignificant(out, out.length - 2);
      if (q >= 0 && (IDENT.test(out[q]) || out[q] === ")" || out[q] === "]")) return false;
    }
    return true;
  }
  // "1.\nfoo" is a number ending in "." followed by a new statement.
  if (prev === "." && /\d/.test(out[out.length - 2] || "")) return false;
  if (JOIN_AFTER.includes(prev)) return true;
  return JOIN_BEFORE.includes(next);
}

/**
 * Remove comments and whitespace. Line breaks are kept wherever removing them
 * could change meaning through automatic semicolon insertion: code written
 * without semicolons (`let x = 1\nlet y = 2`), `return\nvalue`, and
 * `a\n++b` all keep their line break.
 */
export function jsMinify(code: string): string {
  const src = jsTransform(code, { preserveLicense: true });
  let i = 0,
    out = "";
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      const e = quotedEnd(src, i);
      out += src.slice(i, e);
      i = e;
      continue;
    }
    // Preserved license comments are kept verbatim. A "///" line keeps its
    // line break so it cannot comment out the code after it.
    if (c === "/" && src[i + 1] === "*") {
      const close = src.indexOf("*/", i + 2);
      const e = close < 0 ? n : close + 2;
      out += src.slice(i, e);
      i = e;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      const nl = src.indexOf("\n", i);
      out += nl < 0 ? src.slice(i) : src.slice(i, nl) + "\n";
      i = nl < 0 ? n : nl;
      while (i < n && /\s/.test(src[i])) i++;
      continue;
    }
    // Regex literal: copied as is, so spaces and quotes inside it survive.
    if (isRegexStart(src, i, out, out.length)) {
      const e = regexEnd(src, i);
      out += src.slice(i, e);
      i = e;
      continue;
    }
    if (/\s/.test(c)) {
      const prev = out[out.length - 1] || "";
      const start = i;
      while (i < n && /\s/.test(src[i])) i++;
      const next = src[i] || "";
      const newline = /[\n\r\u2028\u2029]/.test(src.slice(start, i));
      if (newline && next && prev && prev !== "\n" && !canJoinLines(out, next)) {
        out += "\n";
        continue;
      }
      // Keep a single space between identifier/number chars, in "+ +" / "- -",
      // and between a division and a following regex ("a / /b/" not "a//b/").
      if (IDENT.test(prev) && IDENT.test(next)) out += " ";
      else if ((prev === "+" && next === "+") || (prev === "-" && next === "-")) out += " ";
      else if (prev === "/" && (next === "/" || next === "*")) out += " ";
      continue;
    }
    out += c;
    i++;
  }
  return out.trim();
}

export function jsBeautify(code: string): string {
  const src = code;
  let out = "";
  let indent = 0;
  let i = 0;
  const n = src.length;
  const pad = () => "\n" + "  ".repeat(Math.max(0, indent));
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      const e = quotedEnd(src, i);
      out += src.slice(i, e);
      i = e;
      continue;
    }
    // Comments and regex literals are copied as is, so braces, quotes and
    // semicolons inside them are not treated as code.
    if (c === "/" && src[i + 1] === "/") {
      const nl = src.indexOf("\n", i);
      const e = nl < 0 ? n : nl;
      out += src.slice(i, e);
      i = e;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const close = src.indexOf("*/", i + 2);
      const e = close < 0 ? n : close + 2;
      out += src.slice(i, e);
      i = e;
      continue;
    }
    if (isRegexStart(src, i, src, i)) {
      const e = regexEnd(src, i);
      out += src.slice(i, e);
      i = e;
      continue;
    }
    if (c === "{") {
      out += " {";
      indent++;
      out += pad();
      i++;
      continue;
    }
    if (c === "}") {
      indent--;
      out = out.replace(/\s+$/, "");
      out += pad() + "}";
      i++;
      continue;
    }
    if (c === ";") {
      out += ";";
      // No newline inside for(...): compare paren counts.
      const open = (out.match(/\(/g) || []).length,
        close = (out.match(/\)/g) || []).length;
      if (open === close) out += pad();
      else out += " ";
      i++;
      continue;
    }
    if (c === "," && indent > 0) {
      out += ", ";
      i++;
      continue;
    }
    out += c;
    i++;
  }
  return out.replace(/\n\s*\n\s*\n/g, "\n\n").replace(/^\s+|\s+$/g, "");
}
