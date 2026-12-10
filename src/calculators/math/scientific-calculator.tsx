"use client";

import { useEffect, useState } from "react";
import { ModeTabs } from "@/components/controls";
import { Notice } from "@/components/notice";
import { evaluate, openBrackets, type AngleMode } from "@/formulas/scientific";

/** A key: what the display shows (d) and what the parser reads (s). */
type Tok = { d: string; s: string };
type Btn = { label: string; cls?: string; tok?: Tok; act?: "clear" | "back" | "eq"; aria?: string };

const t = (d: string, s = d): Tok => ({ d, s });

const BUTTONS: Btn[] = [
  { label: "sin", cls: "fn", tok: t("sin(") },
  { label: "cos", cls: "fn", tok: t("cos(") },
  { label: "tan", cls: "fn", tok: t("tan(") },
  { label: "log", cls: "fn", tok: t("log(") },
  { label: "ln", cls: "fn", tok: t("ln(") },
  { label: "√", cls: "fn", tok: t("√(", "sqrt("), aria: "square root" },
  { label: "sin⁻¹", cls: "fn", tok: t("sin⁻¹(", "asin("), aria: "inverse sine" },
  { label: "cos⁻¹", cls: "fn", tok: t("cos⁻¹(", "acos("), aria: "inverse cosine" },
  { label: "tan⁻¹", cls: "fn", tok: t("tan⁻¹(", "atan("), aria: "inverse tangent" },
  { label: "π", cls: "fn", tok: t("π", "pi"), aria: "pi" },
  { label: "e", cls: "fn", tok: t("e") },
  { label: "x^y", cls: "fn", tok: t("^"), aria: "power" },
  { label: "AC", cls: "clear", act: "clear", aria: "all clear" },
  { label: "⌫", cls: "clear", act: "back", aria: "backspace" },
  { label: "(", cls: "op", tok: t("(") },
  { label: ")", cls: "op", tok: t(")") },
  { label: "mod", cls: "op", tok: t(" mod ", "mod"), aria: "mod (remainder)" },
  { label: "÷", cls: "op", tok: t("÷", "/"), aria: "divide" },
  { label: "7", tok: t("7") },
  { label: "8", tok: t("8") },
  { label: "9", tok: t("9") },
  { label: "×", cls: "op", tok: t("×", "*"), aria: "multiply" },
  { label: "x!", cls: "fn", tok: t("!"), aria: "factorial" },
  { label: "-", cls: "op", tok: t("-"), aria: "minus" },
  { label: "4", tok: t("4") },
  { label: "5", tok: t("5") },
  { label: "6", tok: t("6") },
  { label: "+", cls: "op", tok: t("+"), aria: "plus" },
  { label: "1", tok: t("1") },
  { label: "2", tok: t("2") },
  { label: "3", tok: t("3") },
  { label: "0", tok: t("0") },
  { label: ".", tok: t(".") },
  { label: "Ans", cls: "fn", tok: t("Ans"), aria: "previous answer" },
  { label: "=", cls: "eq", act: "eq", aria: "equals" },
];

// Keys typed on a keyboard, mapped to the same tokens.
const KEYS: Record<string, Tok> = { "*": t("×", "*"), "/": t("÷", "/"), "%": t(" mod ", "mod"), "^": t("^"), "!": t("!") };
for (const k of "0123456789.+-()") KEYS[k] = t(k);

// After "=", the display holds the result as an Ans token: an operator
// carries on from it, anything else starts a new calculation. msg explains a
// rejected result (an invalid factorial); cleared by the next key.
type State = { toks: Tok[]; prev: string; ans: number; done: boolean; err?: boolean; msg?: string };

const CONTINUES = new Set(["+", "-", "*", "/", "^", "!", "mod"]);
const src = (toks: Tok[]) => toks.map((x) => x.s).join("");
const disp = (toks: Tok[]) => toks.map((x) => x.d).join("");

function press(st: State, act: Btn["act"] | undefined, tok: Tok | undefined, mode: AngleMode): State {
  if (act === "clear") return { toks: [], prev: "", ans: st.ans, done: false };
  if (act === "eq") {
    if (!st.toks.length) return st;
    const r = evaluate(src(st.toks), mode, st.ans);
    const shown = disp(st.toks) + ")".repeat(openBrackets(src(st.toks))) + " =";
    if (typeof r.value !== "number") return { toks: [], prev: shown, ans: st.ans, done: true, err: true, msg: r.message };
    return { toks: [{ d: String(r.value), s: "Ans" }], prev: shown, ans: r.value, done: true };
  }
  if (act === "back") return { ...st, toks: st.done ? [] : st.toks.slice(0, -1), done: false, err: false, msg: undefined };
  if (tok) {
    const keep = st.done && !st.err && CONTINUES.has(tok.s);
    return { ...st, toks: [...(st.done && !keep ? [] : st.toks), tok], done: false, err: false, msg: undefined };
  }
  return st;
}

export default function Calculator() {
  const [s, setS] = useState<State>({ toks: [], prev: "", ans: 0, done: false });
  // Angles for sin, cos, tan and their inverses. Degrees by default, as on
  // most handheld calculators and in the article's examples.
  const [mode, setMode] = useState<AngleMode>("deg");

  // Keyboard input anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "=") {
        setS((st) => press(st, "eq", undefined, mode));
        e.preventDefault();
      } else if (e.key === "Backspace") setS((st) => press(st, "back", undefined, mode));
      else if (e.key === "Escape") setS((st) => press(st, "clear", undefined, mode));
      else if (KEYS[e.key]) setS((st) => press(st, undefined, KEYS[e.key], mode));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mode]);

  const open = openBrackets(src(s.toks));

  return (
    <div
      style={{
        maxWidth: 680,
        margin: "0 auto",
        background: "var(--bg-card)",
        border: "1px solid var(--border-soft)",
        borderRadius: 14,
        padding: 20,
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div style={{ marginBottom: 12 }}>
        <ModeTabs
          ariaLabel="Angle unit"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "deg", label: "Degrees (DEG)" },
            { value: "rad", label: "Radians (RAD)" },
          ]}
        />
      </div>
      <div className="sci-display">
        <div className="sci-prev" id="prev">
          {s.prev}
        </div>
        <div id="disp">
          {s.err ? "Error" : disp(s.toks) || "0"}
          {/* Brackets still open, shown faintly: they close automatically on "=". */}
          {open > 0 && (
            <span className="sci-ghost" aria-hidden="true">
              {")".repeat(open)}
            </span>
          )}
        </div>
      </div>
      {s.msg && (
        <Notice tone="warning" id="sciMsg">
          {s.msg}
        </Notice>
      )}
      <div className="sci-grid">
        {BUTTONS.map((b) => (
          <button
            key={b.label}
            type="button"
            className={"sci-btn" + (b.cls ? " " + b.cls : "")}
            data-i={b.tok?.s}
            data-act={b.act}
            aria-label={b.aria}
            onClick={() => setS((st) => press(st, b.act, b.tok, mode))}
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}
