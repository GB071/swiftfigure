"use client";

import { useEffect, useState } from "react";
import { ModeTabs } from "@/components/controls";
import { Notice } from "@/components/notice";
import { evaluate, type AngleMode } from "@/formulas/scientific";

type Btn = { label: string; cls?: string; i?: string; act?: "clear" | "back" | "eq" };

const BUTTONS: Btn[] = [
  { label: "sin", cls: "fn", i: "Math.sin(" },
  { label: "cos", cls: "fn", i: "Math.cos(" },
  { label: "tan", cls: "fn", i: "Math.tan(" },
  { label: "log", cls: "fn", i: "Math.log10(" },
  { label: "ln", cls: "fn", i: "Math.log(" },
  { label: "√", cls: "fn", i: "Math.sqrt(" },
  { label: "sin⁻¹", cls: "fn", i: "Math.asin(" },
  { label: "cos⁻¹", cls: "fn", i: "Math.acos(" },
  { label: "tan⁻¹", cls: "fn", i: "Math.atan(" },
  { label: "π", cls: "fn", i: "Math.PI" },
  { label: "e", cls: "fn", i: "Math.E" },
  { label: "x^y", cls: "fn", i: "**" },
  { label: "AC", cls: "clear", act: "clear" },
  { label: "⌫", cls: "clear", act: "back" },
  { label: "(", cls: "op", i: "(" },
  { label: ")", cls: "op", i: ")" },
  { label: "mod", cls: "op", i: "%" },
  { label: "÷", cls: "op", i: "/" },
  { label: "7", i: "7" },
  { label: "8", i: "8" },
  { label: "9", i: "9" },
  { label: "×", cls: "op", i: "*" },
  { label: "x!", cls: "fn", i: "!" },
  { label: "-", cls: "op", i: "-" },
  { label: "4", i: "4" },
  { label: "5", i: "5" },
  { label: "6", i: "6" },
  { label: "+", cls: "op", i: "+" },
  { label: "1", i: "1" },
  { label: "2", i: "2" },
  { label: "3", i: "3" },
  { label: "0", i: "0" },
  { label: ".", i: "." },
  { label: "=", cls: "eq", act: "eq" },
];

// msg explains a rejected result (an invalid factorial); cleared by the next key.
type State = { expr: string; prev: string; msg?: string };

function press(s: State, act: Btn["act"] | undefined, i: string | undefined, mode: AngleMode): State {
  if (act === "clear") return { expr: "", prev: "" };
  if (act === "eq") {
    const r = evaluate(s.expr, mode);
    return { prev: s.expr + " =", expr: String(r.value), msg: r.message };
  }
  if (act === "back") return { ...s, expr: s.expr.slice(0, -1), msg: undefined };
  if (i) return { ...s, expr: s.expr + i, msg: undefined };
  return s;
}

export default function Calculator() {
  const [s, setS] = useState<State>({ expr: "", prev: "" });
  // Angles for sin, cos, tan and their inverses. Degrees by default, as on
  // most handheld calculators and in the article's examples.
  const [mode, setMode] = useState<AngleMode>("deg");

  // Keyboard input anywhere on the page, as on the old page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setS((st) => press(st, "eq", undefined, mode));
        e.preventDefault();
      } else if (e.key === "Backspace") setS((st) => press(st, "back", undefined, mode));
      else if (/^[0-9+\-*/().%]$/.test(e.key)) setS((st) => press(st, undefined, e.key, mode));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mode]);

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
        <div id="disp">{s.expr || "0"}</div>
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
            data-i={b.i}
            data-act={b.act}
            aria-label={b.i === "%" ? "mod (remainder)" : undefined}
            onClick={() => setS((st) => press(st, b.act, b.i, mode))}
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}
