// CSS and JavaScript minify/beautify, ported verbatim from the static pages.
// Everything runs locally; nothing is sent anywhere.

import { fmtNum } from "@/lib/format";

/* ------------------------------------------------------------------ CSS */

export function cssMinify(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "") // remove comments
    .replace(/\s+/g, " ") // collapse whitespace
    .replace(/\s*([{}:;,>+~])\s*/g, "$1") // trim around special chars
    .replace(/;}/g, "}") // remove trailing semicolons
    .replace(/^\s+|\s+$/g, ""); // trim
}

export function cssBeautify(css: string): string {
  const c = cssMinify(css);
  let indent = 0,
    out = "";
  for (let i = 0; i < c.length; i++) {
    const ch = c[i];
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
    } else if (ch === ":" && indent > 0) {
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
      if (opts.preserveLicense && isLicense) {
        while (i < n && !(code[i] === "*" && code[i + 1] === "/")) out += code[i++];
        if (i < n) {
          out += code[i++];
          out += code[i++];
        }
      } else {
        while (i < n && !(code[i] === "*" && code[i + 1] === "/")) i++;
        i += 2;
      }
      continue;
    }
    // String
    if (c === '"' || c === "'") {
      const e = stringEnd(code, i);
      out += code.slice(i, e);
      i = e;
      continue;
    }
    // Template literal
    if (c === "`") {
      out += c;
      i++;
      while (i < n && code[i] !== "`") {
        if (code[i] === "\\") {
          out += code[i++];
          if (i < n) out += code[i++];
          continue;
        }
        if (code[i] === "$" && code[i + 1] === "{") {
          out += code[i++];
          out += code[i++];
          let depth = 1;
          while (i < n && depth > 0) {
            if (code[i] === "{") depth++;
            else if (code[i] === "}") depth--;
            out += code[i++];
          }
          continue;
        }
        out += code[i++];
      }
      if (i < n) out += code[i++];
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

export function jsMinify(code: string): string {
  const src = jsTransform(code, { preserveLicense: true });
  let i = 0,
    out = "";
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      const e = stringEnd(src, i);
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
      while (i < n && /\s/.test(src[i])) i++;
      const next = src[i] || "";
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
      const e = stringEnd(src, i);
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
