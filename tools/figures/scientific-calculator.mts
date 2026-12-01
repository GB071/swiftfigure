// Figures for src/content/math/scientific-calculator.ts: every example is
// evaluated by the calculator's own evaluator (degree mode unless marked).
// Run: node tools/figures/scientific-calculator.mts
import { evalExpr } from "../../src/formulas/scientific.ts";

const show = (label: string, expr: string, mode: "deg" | "rad" = "deg") => console.log(`${label}: ${evalExpr(expr, mode)}`);
console.log("== Functions table");
show("sqrt 16", "Math.sqrt(16)");
show("2^10", "2**10");
show("7^2", "7**2");
show("sin 30 deg", "Math.sin(30)");
show("cos 60 deg", "Math.cos(60)");
show("tan 45 deg", "Math.tan(45)");
show("sin-1 0.5 (deg)", "Math.asin(0.5)");
show("log 1000", "Math.log10(1000)");
show("ln e", "Math.log(Math.E)");
show("5!", "5!");
show("10 mod 3", "10%3");
show("pi", "Math.PI");
show("e", "Math.E");
console.log("== Precedence");
show("2+3*4", "2+3*4");
show("(2+3)*4", "(2+3)*4");
show("-3^2 as typed", "-3**2");
show("-(3^2)", "-(3**2)");
show("(-3)^2", "(-3)**2");
console.log("== Angle table (deg: sin | cos | tan, 3 decimals)");
for (const d of [0, 30, 45, 60, 90, 180]) {
  const r = (e: string) => {
    const v = evalExpr(e, "deg");
    return typeof v === "number" ? String(Math.round(v * 1000) / 1000) : v;
  };
  console.log(`${d}: ${r(`Math.sin(${d})`)} | ${r(`Math.cos(${d})`)} | ${r(`Math.tan(${d})`)}`);
}
show("sin(30) in radian mode", "Math.sin(30)", "rad");
show("90 deg in radians (pi/2)", "Math.PI/2", "rad");
console.log("== Errors and display");
show("1/0", "1/0");
show("sqrt(-1)", "Math.sqrt(-1)");
show("log 0", "Math.log10(0)");
show("171!", "171!");
show("0.1+0.2", "0.1+0.2");
show("sin 180 deg", "Math.sin(180)");
