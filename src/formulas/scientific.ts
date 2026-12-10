// Expression evaluation for the scientific calculator.
//
// Rewritten 2026-12-10: the calculator used to insert JavaScript
// (Math.sin(, **) into the display and run it with new Function, so the
// display showed code, "sin 30 =" failed because the bracket was never
// closed, and a half-deleted "Math.sin" printed function source. Now the
// keys insert tokens with a display form and a source form, and this module
// parses the source with a small recursive-descent parser. No code is run.
//
// Source language (ASCII): numbers, pi, e, Ans, sin( cos( tan( asin( acos(
// atan( log( ln( sqrt(, ^ * / mod + - ! ( ). Open brackets are closed at the
// end, as on handheld calculators. Precedence, highest first: postfix !, then
// ^ (right to left, so 2^3^2 = 512), unary minus (so -3^2 = -9, as written in
// maths), then * / mod and implicit multiplication (2pi, 2(3), 2sin(30)),
// then + -.
//
// Kept from before: degree or radian mode for trig, results within 1e-12 of
// 0 shown as 0 (sin 180 deg), tan where cos is 0 is undefined, factorials of
// whole numbers 0-170 with a message otherwise, results to 12 significant
// digits.

const FACT_MAX = 170; // 171! exceeds the largest double.

class CalcError extends Error {}

export function fact(n: number): number {
  if (n < 0 || n !== Math.floor(n)) throw new CalcError("Factorial needs a whole number of 0 or more.");
  if (n > FACT_MAX) throw new CalcError(`That factorial is too large. The largest is ${FACT_MAX}!.`);
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export type AngleMode = "deg" | "rad";

const SNAP = 1e-12;
const snap = (v: number) => (Math.abs(v) < SNAP ? 0 : v);

/** Function table for an angle mode. Degrees are reduced modulo 360 first, so 180 or 3600 deg hit multiples of pi as closely as a double allows. */
function functions(mode: AngleMode): Record<string, (x: number) => number> {
  const rad = mode === "deg" ? (x: number) => ((x % 360) * Math.PI) / 180 : (x: number) => x;
  const out = mode === "deg" ? (x: number) => (x * 180) / Math.PI : (x: number) => x;
  return {
    sin: (x) => snap(Math.sin(rad(x))),
    cos: (x) => snap(Math.cos(rad(x))),
    tan: (x) => {
      const c = snap(Math.cos(rad(x)));
      return c === 0 ? NaN : snap(Math.sin(rad(x)) / c);
    },
    asin: (x) => out(Math.asin(x)),
    acos: (x) => out(Math.acos(x)),
    atan: (x) => out(Math.atan(x)),
    log: Math.log10,
    ln: Math.log,
    sqrt: Math.sqrt,
  };
}

type Tok = { k: "num"; v: number } | { k: "fn"; v: string } | { k: "const"; v: string } | { k: "op"; v: string };

const FN_NAMES = ["asin", "acos", "atan", "sqrt", "sin", "cos", "tan", "log", "ln"];

function tokenize(src: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === " ") {
      i++;
      continue;
    }
    const num = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i));
    if (num) {
      if (src[i + num[0].length] === ".") throw new CalcError("");
      toks.push({ k: "num", v: parseFloat(num[0]) });
      i += num[0].length;
      continue;
    }
    const fn = FN_NAMES.find((n) => src.startsWith(n + "(", i));
    if (fn) {
      toks.push({ k: "fn", v: fn });
      i += fn.length + 1; // the "(" belongs to the function
      continue;
    }
    const word = ["mod", "pi", "Ans", "e"].find((w) => src.startsWith(w, i));
    if (word) {
      toks.push(word === "mod" ? { k: "op", v: "mod" } : { k: "const", v: word });
      i += word.length;
      continue;
    }
    if ("+-*/^!()".includes(c)) {
      toks.push({ k: "op", v: c });
      i++;
      continue;
    }
    throw new CalcError("");
  }
  return toks;
}

/** Number of "(" (including function brackets) not yet closed. */
export function openBrackets(src: string): number {
  let n = 0;
  try {
    for (const t of tokenize(src)) {
      if (t.k === "fn" || (t.k === "op" && t.v === "(")) n++;
      else if (t.k === "op" && t.v === ")") n = Math.max(0, n - 1);
    }
  } catch {
    // Unparseable text: nothing to close.
  }
  return n;
}

function parse(toks: Tok[], mode: AngleMode, ans: number): number {
  const fns = functions(mode);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.k === "op" && peek()!.v === v;
  const startsPrimary = () => {
    const t = peek();
    return !!t && (t.k === "num" || t.k === "fn" || t.k === "const" || (t.k === "op" && t.v === "("));
  };

  // Brackets still open at the end close there.
  const closeOrEnd = () => {
    if (isOp(")")) p++;
    else if (p < toks.length) throw new CalcError("");
  };

  function primary(): number {
    const t = toks[p++];
    if (!t) throw new CalcError("");
    if (t.k === "num") return t.v;
    if (t.k === "const") return t.v === "pi" ? Math.PI : t.v === "e" ? Math.E : ans;
    if (t.k === "fn") {
      const v = expr();
      closeOrEnd();
      return fns[t.v](v);
    }
    if (t.v === "(") {
      const v = expr();
      closeOrEnd();
      return v;
    }
    throw new CalcError("");
  }
  function postfix(): number {
    let v = primary();
    while (isOp("!")) {
      p++;
      v = fact(v);
    }
    return v;
  }
  function power(): number {
    const base = postfix();
    if (isOp("^")) {
      p++;
      return Math.pow(base, unary());
    }
    return base;
  }
  function unary(): number {
    if (isOp("-")) {
      p++;
      return -unary();
    }
    if (isOp("+")) {
      p++;
      return unary();
    }
    return power();
  }
  function term(): number {
    let v = unary();
    for (;;) {
      if (isOp("*")) {
        p++;
        v *= unary();
      } else if (isOp("/")) {
        p++;
        v /= unary();
      } else if (isOp("mod")) {
        p++;
        v %= unary();
      } else if (startsPrimary()) v *= unary();
      else return v;
    }
  }
  function expr(): number {
    let v = term();
    for (;;) {
      if (isOp("+")) {
        p++;
        v += term();
      } else if (isOp("-")) {
        p++;
        v -= term();
      } else return v;
    }
  }

  const v = expr();
  if (p < toks.length) throw new CalcError("");
  return v;
}

/** Result plus, for a rejected factorial, a message explaining why. */
export function evaluate(src: string, mode: AngleMode = "rad", ans = 0): { value: number | string; message?: string } {
  try {
    const toks = tokenize(src);
    if (!toks.length) return { value: "Error" };
    const r = parse(toks, mode, ans);
    if (!isFinite(r)) return { value: "Error" };
    return { value: parseFloat(r.toPrecision(12)) };
  } catch (err) {
    return err instanceof CalcError && err.message ? { value: "Error", message: err.message } : { value: "Error" };
  }
}

/** Result as the page displays it: a number rounded to 12 significant digits, or "Error". */
export function evalExpr(src: string, mode: AngleMode = "rad", ans = 0): number | string {
  return evaluate(src, mode, ans).value;
}
