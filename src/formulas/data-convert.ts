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
    return { out, status: { ok: true, text: "Converted " + data.length + " rows" } };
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
    return { out: rows.join("\n"), status: { ok: true, text: "Converted " + data.length + " rows" } };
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
    const pos = msg.match(/position (\d+)/);
    const line = pos ? t.slice(0, +pos[1]).split("\n").length : "?";
    // V8 (Chrome, Node 20+) already says "(line L column C)"; add the line only when missing.
    return { state: "invalid", message: msg + (pos && !/line \d+/i.test(msg) ? " (line " + line + ")" : "") };
  }
}
