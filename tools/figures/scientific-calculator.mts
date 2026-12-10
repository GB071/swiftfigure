// Figures for src/content/math/scientific-calculator.ts: every example is
// evaluated by the calculator's own evaluator (degree mode unless marked).
// Run: node tools/figures/scientific-calculator.mts
import { evalExpr } from "../../src/formulas/scientific.ts";

const show = (label: string, expr: string, mode: "deg" | "rad" = "deg") => console.log(`${label}: ${evalExpr(expr, mode)}`);
console.log("== Functions table");
show("sqrt 16", "sqrt(16)");
show("2^10", "2^10");
show("7^2", "7^2");
show("sin 30 deg", "sin(30)");
show("cos 60 deg", "cos(60)");
show("tan 45 deg", "tan(45)");
show("sin-1 0.5 (deg)", "asin(0.5)");
show("log 1000", "log(1000)");
show("ln e", "ln(e)");
show("5!", "5!");
show("10 mod 3", "10mod3");
show("pi", "pi");
show("e", "e");
console.log("== Precedence");
show("2+3*4", "2+3*4");
show("(2+3)*4", "(2+3)*4");
show("-3^2 as typed", "-3^2");
show("sin 30 without closing bracket (closed on =)", "sin(30");
show("2 pi (implicit multiplication)", "2pi");
show("-(3^2)", "-(3^2)");
show("(-3)^2", "(-3)^2");
console.log("== Angle table (deg: sin | cos | tan, 3 decimals)");
for (const d of [0, 30, 45, 60, 90, 180]) {
  const r = (e: string) => {
    const v = evalExpr(e, "deg");
    return typeof v === "number" ? String(Math.round(v * 1000) / 1000) : v;
  };
  console.log(`${d}: ${r(`sin(${d})`)} | ${r(`cos(${d})`)} | ${r(`tan(${d})`)}`);
}
show("sin(30) in radian mode", "sin(30)", "rad");
show("90 deg in radians (pi/2)", "pi/2", "rad");
console.log("== Errors and display");
show("1/0", "1/0");
show("sqrt(-1)", "sqrt(-1)");
show("log 0", "log(0)");
show("171!", "171!");
show("0.1+0.2", "0.1+0.2");
show("sin 180 deg", "sin(180)");
