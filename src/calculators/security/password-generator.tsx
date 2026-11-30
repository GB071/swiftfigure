"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/controls";
import { Notice } from "@/components/notice";
import { generatedStrength, generatePassword, type Strength } from "@/formulas/security";
import { RefreshCw } from "lucide-react";

type Flags = { upper: boolean; lower: boolean; num: boolean; sym: boolean; amb: boolean; similar: boolean };
type Result = { out: string; strength: Strength | null };

const CHECKS: { id: keyof Flags; label: string }[] = [
  { id: "upper", label: "Uppercase (A-Z)" },
  { id: "lower", label: "Lowercase (a-z)" },
  { id: "num", label: "Numbers (0-9)" },
  { id: "sym", label: "Symbols (!@#$...)" },
  { id: "amb", label: "Exclude ambiguous (0/O, 1/l)" },
  { id: "similar", label: "No repeated chars" },
];

export default function Calculator() {
  const [len, setLen] = useState("16");
  const [flags, setFlags] = useState<Flags>({ upper: true, lower: true, num: true, sym: true, amb: false, similar: false });
  const [nonce, setNonce] = useState(0);
  const [res, setRes] = useState<Result>({ out: "", strength: null });
  const noSets = !flags.upper && !flags.lower && !flags.num && !flags.sym;

  // Random output is generated in the browser only (crypto.getRandomValues),
  // on load, on every option change and on "Generate". With no character
  // type the output and meter are cleared and a notice asks for one (the old
  // page froze the length label and meter instead).
  useEffect(() => {
    const g = generatePassword({ length: +len, ...flags });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random output is generated in the browser only
    setRes(g ? { out: g.pw, strength: generatedStrength(g.pw, g.poolSize) } : { out: "", strength: null });
  }, [len, flags, nonce]);

  const s = res.strength;

  return (
    <>
      <div className="io-block" style={{ marginBottom: 24 }}>
        <CopyButton id="copy" className="copy-btn" getText={() => res.out} />
        <textarea
          id="out"
          className="tool-output"
          readOnly
          aria-label="Generated password"
          value={res.out}
          style={{ minHeight: "auto", height: 80, fontSize: 20, fontWeight: 700, letterSpacing: 1 }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, background: "var(--bg-soft)", padding: 24, borderRadius: "var(--radius)" }}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label" htmlFor="len">
            Length: <span id="lenV">{+len}</span>
          </label>
          <div className="slider-wrap">
            <input type="range" id="len" className="slider" min={4} max={64} value={len} onChange={(e) => setLen(e.target.value)} />
          </div>
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Strength</label>
          <div className="tool-meter">
            <div className="tool-meter-fill" id="strength" style={s ? { width: s.pct + "%", background: s.color } : undefined} />
          </div>
          <div id="strengthLbl" className="text-muted mt-1" style={{ fontSize: 12 }}>
            {s ? s.label + " | " + Math.round(s.entropy) + " bits of entropy" : ""}
          </div>
        </div>
        {CHECKS.map((c) => (
          <label key={c.id} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input type="checkbox" id={c.id} checked={flags[c.id]} onChange={(e) => setFlags({ ...flags, [c.id]: e.target.checked })} /> {c.label}
          </label>
        ))}
      </div>
      {noSets && (
        <Notice tone="warning" id="problem">
          Select at least one character type.
        </Notice>
      )}
      <button type="button" className="btn btn-primary mt-3" id="gen" disabled={noSets} onClick={() => setNonce((n) => n + 1)}>
        <RefreshCw size={16} aria-hidden="true" /> Generate New Password
      </button>
    </>
  );
}
