// Expression evaluation for the scientific calculator. Port of the static
// page: the button inserts are JavaScript (Math.sin(, **, ...), "x!" becomes
// fact(x), and the expression is run with new Function. Only button and
// keyboard input (digits, operators, parentheses) can reach it.
//
// Fixed since the old page: its regex turned "(3)!" into "(3fact())" and
// gave "Error". The factorial operand is now found by scanning back from
// each "!" (a number, a constant such as Math.PI, or a bracketed group with
// any function name in front), and invalid factorials get a clear message.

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

/** Result plus, for a rejected factorial, a message explaining why. */
export function evaluate(e: string): { value: number | string; message?: string } {
  try {
    const fn = new Function("fact", "return (" + rewriteFactorials(e) + ");");
    const r = fn(fact);
    if (typeof r === "number" && !isFinite(r)) return { value: "Error" };
    if (typeof r === "number") return { value: parseFloat(r.toPrecision(12)) };
    return { value: r };
  } catch (err) {
    return err instanceof FactorialError ? { value: "Error", message: err.message } : { value: "Error" };
  }
}

/** Result as the page displays it: a number rounded to 12 significant digits, or "Error". */
export function evalExpr(e: string): number | string {
  return evaluate(e).value;
}
