// JSON and CSV tools, ported verbatim from the static pages, including the
// status messages users see. Everything runs locally.

export type Status = { ok: boolean; text: string };

/* ------------------------------------------------------------ CSV -> JSON */

export function parseCSV(text: string, sep: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [],
    val = "",
    inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i],
      n = text[i + 1];
    if (inQ) {
      if (c === '"' && n === '"') {
        val += '"';
        i++;
      } else if (c === '"') inQ = false;
      else val += c;
    } else {
      if (c === '"') inQ = true;
      else if (c === sep) {
        row.push(val);
        val = "";
      } else if (c === "\n") {
        row.push(val);
        rows.push(row);
        row = [];
        val = "";
      } else if (c === "\r") {
        /* skipped */
      } else val += c;
    }
  }
  if (val.length || row.length) {
    row.push(val);
    rows.push(row);
  }
  return rows;
}

/**
 * A CSV cell as a JSON value. Only numbers that survive the conversion
 * exactly become numbers: "02134" (ZIP code), "007", "-0" and digit strings
 * beyond 2^53 (IDs such as 12345678901234567890) stay strings, since turning
 * them into numbers would change the data.
 */
export function maybeNum(s: string | undefined): unknown {
  if (s === "" || s == null) return s;
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(s) && s !== "-0") {
    const n = +s;
    if (Number.isInteger(n) && !s.includes(".")) return Number.isSafeInteger(n) ? n : s;
    // Decimals: keep as a number only within double precision (15 significant digits).
    return s.replace(/^-?0*\.?0*/, "").replace(/\./, "").length <= 15 ? n : s;
  }
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null") return null;
  return s;
}

/**
 * Define an own, enumerable property. Plain assignment would treat a key such
 * as "__proto__" as the prototype setter and silently drop it.
 */
function setOwn(o: Record<string, unknown>, k: string, v: unknown) {
  Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });
}

/** The delimiter select stores a literal backslash-t for tab. */
export const delimiter = (v: string) => (v === "\\t" ? "\t" : v);

export function csvToJson(t: string, sep: string, hasHeader: boolean, ind: number): { out: string; status: Status } {
  try {
    const rows = parseCSV(t, sep).filter((r) => r.some((c) => c !== ""));
    if (!rows.length) return { out: "[]", status: { ok: true, text: "No rows" } };
    const headers = hasHeader ? rows.shift()! : rows[0].map((_, i) => "col" + i);
    const data = rows.map((r) => {
      const o: Record<string, unknown> = {};
      headers.forEach((h, i) => {
        setOwn(o, h, maybeNum(r[i]));
      });
      return o;
    });
    const out = ind === 0 ? JSON.stringify(data) : JSON.stringify(data, null, ind);
    return { out, status: { ok: true, text: "Converted " + data.length + (data.length === 1 ? " row" : " rows") } };
  } catch (e) {
    return { out: "", status: { ok: false, text: (e as Error).message } };
  }
}

/* ------------------------------------------------------------ JSON -> CSV */

function csvEsc(v: unknown, sep: string): string {
  if (v == null) return "";
  let s: string;
  if (typeof v === "object") s = JSON.stringify(v);
  else s = String(v);
  // RFC 4180 2.6: fields containing the delimiter, a quote, CR or LF are quoted.
  if (s.indexOf(sep) >= 0 || s.indexOf('"') >= 0 || s.indexOf("\n") >= 0 || s.indexOf("\r") >= 0) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function jsonToCsv(input: string, sep: string, header: boolean): { out: string; status: Status } {
  try {
    const data = JSON.parse(input);
    if (!Array.isArray(data)) throw new Error("Expected an array of objects");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const keys = Array.from(new Set(data.flatMap((r: any) => Object.keys(r || {}))));
    const rows: string[] = [];
    if (header) rows.push(keys.map((k) => csvEsc(k, sep)).join(sep));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data.forEach((r: any) => {
      rows.push(keys.map((k) => csvEsc(r && (Object.hasOwn(Object(r), k) ? r[k] : undefined), sep)).join(sep));
    });
    return { out: rows.join("\n"), status: { ok: true, text: "Converted " + data.length + (data.length === 1 ? " row" : " rows") } };
  } catch (e) {
    return { out: "", status: { ok: false, text: (e as Error).message } };
  }
}

/* ---------------------------------------------------------- JSON format */

export type JsonMode = "pretty2" | "pretty4" | "tab" | "minify" | "sort";

export function sortKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sortKeys);
  if (obj && typeof obj === "object") {
    const s: Record<string, unknown> = {};
    Object.keys(obj)
      .sort()
      .forEach((k) => {
        setOwn(s, k, sortKeys((obj as Record<string, unknown>)[k]));
      });
    return s;
  }
  return obj;
}

/**
 * Number literals in JSON text that JavaScript cannot hold exactly, so
 * parsing and re-serializing would change them: integers beyond 2^53
 * (12345678901234567890 becomes 12345678901234567000) and decimals with more
 * significant digits than a double keeps. Strings are skipped.
 */
export function lossyNumbers(text: string): string[] {
  const out: string[] = [];
  const re = /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const lit = m[0];
    if (lit[0] === '"') continue;
    const n = Number(lit);
    if (!isFinite(n)) {
      out.push(lit);
      continue;
    }
    if (/^-?\d+$/.test(lit)) {
      if (!Number.isSafeInteger(n) && BigInt(lit) !== BigInt(Math.trunc(n))) out.push(lit);
      continue;
    }
    // Significant digits of the mantissa.
    const digits = lit.replace(/[eE].*$/, "").replace(/[-.]/g, "").replace(/^0+/, "").replace(/0+$/, "");
    if (digits.length > 15 && Number(n.toPrecision(digits.length)) !== n) out.push(lit);
    else if (digits.length > 17) out.push(lit);
  }
  return out;
}

const lossyWarning = (lits: string[]) =>
  lits.length
    ? (lits.length === 1 ? "The number " : "These numbers ") +
      lits.slice(0, 3).join(", ") +
      (lits.length > 3 ? " and " + (lits.length - 3) + " more" : "") +
      (lits.length === 1 ? " is" : " are") +
      " too precise for JavaScript and " +
      (lits.length === 1 ? "has" : "have") +
      " been rounded in the output. Keep large IDs as strings in your JSON."
    : undefined;

/** Returns null status for empty input (output and status both blank). */
export function formatJson(input: string, mode: JsonMode): { out: string; status: Status | null; warning?: string } {
  const t = input.trim();
  if (!t) return { out: "", status: null };
  try {
    const j = JSON.parse(t);
    let out: string;
    if (mode === "minify") out = JSON.stringify(j);
    else if (mode === "tab") out = JSON.stringify(j, null, "\t");
    else if (mode === "pretty4") out = JSON.stringify(j, null, 4);
    else if (mode === "sort") out = JSON.stringify(sortKeys(j), null, 2);
    else out = JSON.stringify(j, null, 2);
    return {
      out,
      status: { ok: true, text: "Valid JSON - " + input.length + " chars in, " + out.length + " chars out" },
      warning: lossyWarning(lossyNumbers(t)),
    };
  } catch (e) {
    return { out: "", status: { ok: false, text: "Invalid: " + (e as Error).message } };
  }
}

/* -------------------------------------------------------- JSON validate */

export function countKeys(o: unknown): number {
  if (Array.isArray(o)) return o.reduce((a: number, x) => a + countKeys(x), 0);
  if (o && typeof o === "object") return Object.keys(o).length + Object.values(o).reduce((a: number, x) => a + countKeys(x), 0);
  return 0;
}

export function jsonDepth(o: unknown): number {
  if (Array.isArray(o)) return o.length ? 1 + Math.max(...o.map(jsonDepth)) : 1;
  if (o && typeof o === "object") {
    const v = Object.values(o);
    return v.length ? 1 + Math.max(...v.map(jsonDepth)) : 1;
  }
  return 0;
}

export type Validation = { state: "empty" } | { state: "valid"; keys: number; depth: number; type: string } | { state: "invalid"; message: string };

export function validateJson(t: string): Validation {
  if (!t.trim()) return { state: "empty" };
  try {
    const j = JSON.parse(t);
    return { state: "valid", keys: countKeys(j), depth: jsonDepth(j), type: Array.isArray(j) ? "array" : typeof j };
  } catch (e) {
    const msg = (e as Error).message;
    // V8 (Chrome, Node 20+) already says "(line L column C)"; other browsers
    // differ (Safari gives no position), so add our own location when missing.
    const at = jsonErrorPlace(t);
    return { state: "invalid", message: msg + (at && !/line \d+/i.test(msg) ? " (line " + at.line + " column " + at.column + ")" : "") };
  }
}

/* ----------------------------------------------------- JSON error location */

/**
 * Index of the first character where `src` stops being valid JSON (RFC 8259),
 * `src.length` when it ends too early, or null when it is valid. Browsers word
 * JSON.parse errors differently (Safari gives no position at all), so the tools
 * locate the error themselves and every browser shows the same line and column.
 */
export function jsonErrorIndex(src: string): number | null {
  let i = 0;
  const n = src.length;
  const STOP = { pos: 0 }; // thrown to unwind to the top with the error index
  const fail = (p = i): never => {
    STOP.pos = p;
    throw STOP;
  };
  const ws = () => {
    while (i < n && (src[i] === " " || src[i] === "\t" || src[i] === "\n" || src[i] === "\r")) i++;
  };
  const digits = () => {
    const s = i;
    while (i < n && src[i] >= "0" && src[i] <= "9") i++;
    if (i === s) fail();
  };
  const str = () => {
    i++; // opening quote
    for (;;) {
      if (i >= n) fail();
      const c = src[i];
      if (c === '"') return void i++;
      if (c < " ") fail(); // raw control character, e.g. a literal newline
      if (c === "\\") {
        const e = src[i + 1];
        if (e === "u") {
          for (let k = i + 2; k < i + 6; k++) if (!/[0-9a-fA-F]/.test(src[k] ?? "")) fail(k);
          i += 6;
        } else if (e !== undefined && '"\\/bfnrt'.includes(e)) i += 2;
        else fail(i + 1);
      } else i++;
    }
  };
  const num = () => {
    if (src[i] === "-") i++;
    if (src[i] === "0") i++;
    else if (src[i] >= "1" && src[i] <= "9") digits();
    else fail();
    if (src[i] === ".") {
      i++;
      digits();
    }
    if (src[i] === "e" || src[i] === "E") {
      i++;
      if (src[i] === "+" || src[i] === "-") i++;
      digits();
    }
  };
  const value = (): void => {
    ws();
    const c = src[i];
    if (c === "{") {
      i++;
      ws();
      if (src[i] === "}") return void i++;
      for (;;) {
        ws();
        if (src[i] !== '"') fail();
        str();
        ws();
        if (src[i] !== ":") fail();
        i++;
        value();
        ws();
        if (src[i] === ",") i++;
        else if (src[i] === "}") return void i++;
        else fail();
      }
    }
    if (c === "[") {
      i++;
      ws();
      if (src[i] === "]") return void i++;
      for (;;) {
        value();
        ws();
        if (src[i] === ",") i++;
        else if (src[i] === "]") return void i++;
        else fail();
      }
    }
    if (c === '"') return str();
    if (c === "-" || (c >= "0" && c <= "9")) return num();
    const w = c === "t" ? "true" : c === "f" ? "false" : c === "n" ? "null" : "";
    if (!w) fail();
    // Point at the first wrong letter, e.g. the end of "tru".
    for (let k = 0; k < w.length; k++) if (src[i + k] !== w[k]) fail(i + k);
    i += w.length;
  };
  try {
    value();
    ws();
    return i < n ? i : null;
  } catch (e) {
    if (e === STOP) return Math.min(STOP.pos, n);
    return null; // e.g. nesting too deep for the call stack: show no location
  }
}

export type JsonErrorPlace = { line: number; column: number; excerpt: string; caret: number };

/**
 * Line and column (both from 1) of the first JSON error, plus up to 60
 * characters of that line around it and the caret's offset in that excerpt.
 * Null when the JSON is valid.
 */
export function jsonErrorPlace(src: string): JsonErrorPlace | null {
  const pos = jsonErrorIndex(src);
  if (pos === null) return null;
  const start = src.lastIndexOf("\n", pos - 1) + 1;
  let end = src.indexOf("\n", pos);
  if (end < 0) end = src.length;
  const lineText = src.slice(start, end).replace(/\r$/, "").replace(/\t/g, " ");
  const line = src.slice(0, start).split("\n").length;
  const col = pos - start; // 0-based
  const from = Math.max(0, col - 30);
  const to = Math.min(lineText.length, col + 30);
  const pre = from > 0 ? "..." : "";
  const excerpt = pre + lineText.slice(from, to) + (to < lineText.length ? "..." : "");
  return { line, column: col + 1, excerpt, caret: pre.length + col - from };
}
