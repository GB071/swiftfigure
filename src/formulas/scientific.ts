// Expression evaluation for the scientific calculator. Port of the static
// page: the button inserts are JavaScript (Math.sin(, **, ...), "x!" becomes
// fact(x), and the expression is run with new Function. Only button and
// keyboard input (digits, operators, parentheses) can reach it.
//
// Fixed since the old page: its regex turned "(3)!" into "(3fact())" and
// gave "Error". The factorial operand is now found by scanning back from
// each "!" (a number, a constant such as Math.PI, or a bracketed group with
// any function name in front), and invalid factorials get a clear message.
//
// Fixed 2026-12-01:
// - angle mode: sin/cos/tan take, and their inverses return, degrees or
//   radians (the page defaults to degrees). The expression sees a Math whose
//   trig functions follow the mode, so the display text is unchanged;
// - trig results within 1e-12 of 0 are 0 (sin 180 deg was 1.2e-16), and tan
//   where cos is 0 (tan 90 deg) is undefined, shown as "Error";
// - a leading zero no longer makes an octal literal ("010" was 8).

const FACT_MAX = 170; // 171! exceeds the largest double.

class FactorialError extends Error {}

export function fact(n: number): number {
  if (n < 0 || n !== Math.floor(n)) throw new FactorialError("Factorial needs a whole number of 0 or more.");
  if (n > FACT_MAX) throw new FactorialError(`That factorial is too large. The largest is ${FACT_MAX}!.`);
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

/** Start index of the operand that ends at `end` (exclusive), or -1 if there is none. */
function operandStart(s: string, end: number): number {
  let i = end;
  if (s[i - 1] === ")") {
    let depth = 0;
    for (i = end - 1; i >= 0; i--) {
      if (s[i] === ")") depth++;
      else if (s[i] === "(" && --depth === 0) break;
    }
    if (i < 0) return -1;
  } else if (!/[\w.]/.test(s[i - 1] || "")) return -1;
  // A number, a name chain (Math.PI) or the function name in front of a group (Math.sin, fact).
  while (i > 0 && /[\w.]/.test(s[i - 1])) i--;
  return i < end ? i : -1;
}

/** Rewrite every postfix "!" as fact(...). A "!" with no operand is left for the parser to reject. */
export function rewriteFactorials(e: string): string {
  let out = "";
  for (const ch of e) {
    if (ch === "!") {
      const trimmed = out.replace(/\s+$/, "");
      const start = operandStart(trimmed, trimmed.length);
      if (start >= 0) {
        out = trimmed.slice(0, start) + "fact(" + trimmed.slice(start) + ")";
        continue;
      }
    }
    out += ch;
  }
  return out;
}

export type AngleMode = "deg" | "rad";

const SNAP = 1e-12;
const snap = (v: number) => (Math.abs(v) < SNAP ? 0 : v);

/** A Math object whose trig functions use `mode` for angles. */
function mathFor(mode: AngleMode): Math {
  const m = Object.create(Math) as Math & Record<string, (x: number) => number>;
  // Degrees are reduced modulo 360 first, so 180, 360 or 3600 deg hit the
  // exact multiples of pi as closely as a double allows.
  const rad = mode === "deg" ? (x: number) => ((x % 360) * Math.PI) / 180 : (x: number) => x;
  const out = mode === "deg" ? (x: number) => (x * 180) / Math.PI : (x: number) => x;
  m.sin = (x) => snap(Math.sin(rad(x)));
  m.cos = (x) => snap(Math.cos(rad(x)));
  m.tan = (x) => {
    const c = snap(Math.cos(rad(x)));
    return c === 0 ? NaN : snap(Math.sin(rad(x)) / c);
  };
  m.asin = (x) => out(Math.asin(x));
  m.acos = (x) => out(Math.acos(x));
  m.atan = (x) => out(Math.atan(x));
  return m;
}

/** Drop leading zeros of integer literals ("010" -> "10", "00.5" -> "0.5") so none is read as octal. */
export function stripLeadingZeros(e: string): string {
  return e.replace(/(^|[^\w.])0+(?=\d)/g, "$1");
}

/** Result plus, for a rejected factorial, a message explaining why. */
export function evaluate(e: string, mode: AngleMode = "rad"): { value: number | string; message?: string } {
  try {
    const fn = new Function("fact", "Math", "return (" + rewriteFactorials(stripLeadingZeros(e)) + ");");
    const r = fn(fact, mathFor(mode));
    if (typeof r === "number" && !isFinite(r)) return { value: "Error" };
    if (typeof r === "number") return { value: parseFloat(r.toPrecision(12)) };
    return { value: r };
  } catch (err) {
    return err instanceof FactorialError ? { value: "Error", message: err.message } : { value: "Error" };
  }
}

/** Result as the page displays it: a number rounded to 12 significant digits, or "Error". */
export function evalExpr(e: string, mode: AngleMode = "rad"): number | string {
  return evaluate(e, mode).value;
}
