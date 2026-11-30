"use client";

import { useEffect, useState } from "react";
import { decisionOptions, pick } from "@/formulas/generators";
import { useFlash } from "@/components/notice";
import { Dices } from "lucide-react";

const DEFAULT = "Pizza\nBurger\nSushi\nPasta\nSalad";

export default function Calculator() {
  const { flash, notice } = useFlash();
  const [opts, setOpts] = useState(DEFAULT);
  const [choice, setChoice] = useState<string | null>(null);
  // Bumped on each decision to replay the pop-in animation.
  const [round, setRound] = useState(0);
  const [popped, setPopped] = useState(false);

  useEffect(() => {
    if (!round) return;
    const t = setTimeout(() => setPopped(true), 20);
    return () => clearTimeout(t);
  }, [round]);

  const decide = () => {
    const lines = decisionOptions(opts);
    if (!lines.length) {
      flash("Add at least one option first, one per line.");
      return;
    }
    setChoice(pick(lines));
    setPopped(false);
    setRound((r) => r + 1);
  };

  return (
    <>
      <label className="form-label" htmlFor="opts">
        Options (one per line)
      </label>
      <textarea id="opts" className="tool-textarea" style={{ minHeight: 200 }} value={opts} onChange={(e) => setOpts(e.target.value)} />

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button type="button" className="btn btn-primary" id="decide" style={{ padding: "18px 48px", fontSize: 18 }} onClick={decide}>
          <Dices size={16} aria-hidden="true" /> Decide for me
        </button>
      </div>
      {notice}
      <div
        id="result"
        style={{
          marginTop: 32,
          textAlign: "center",
          padding: "40px 20px",
          background: "var(--primary-light)",
          borderRadius: 14,
          display: choice == null ? "none" : "block",
        }}
      >
        <div className="text-muted" style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>
          The choice is
        </div>
        <div
          id="choice"
          aria-live="polite"
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: "var(--primary)",
            marginTop: 12,
            letterSpacing: -1,
            transform: popped ? "scale(1)" : "scale(0.5)",
            opacity: popped ? 1 : 0,
            transition: popped ? "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" : undefined,
          }}
        >
          {choice}
        </div>
      </div>
    </>
  );
}
