// CSS beautify (and the whitespace pass it starts from) and the size stats
// line. Minifying itself uses csso and Terser (minify-lib.ts) since
// 2026-12-10; JavaScript beautify uses Terser too. Everything runs locally.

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
