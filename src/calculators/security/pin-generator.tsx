"use client";

import { useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { countProblem, MAX_ITEMS } from "@/formulas/generators";
import { generatePins } from "@/formulas/security";
import { RefreshCw } from "lucide-react";

const LENGTHS = ["4", "6", "8", "10", "12"].map((v) => ({ value: v, label: v }));

export default function Calculator() {
  const [len, setLen] = useState("6");
  const [count, setCount] = useState("1");
  const [avoid, setAvoid] = useState(true);
  const [nonce, setNonce] = useState(0);
  const [out, setOut] = useState("");

  const problem = countProblem(count, "PINs");

  // PINs come from crypto.getRandomValues, so they are generated in the
  // browser: on load, on every option change and on "Generate". An invalid
  // count shows a notice and leaves the previous output in place.
  useEffect(() => {
    if (problem) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random output is generated in the browser only
    setOut(generatePins(+len, +count, avoid));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- problem derives from count
  }, [len, count, avoid, nonce]);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 600, margin: "0 auto" }}>
        <div>
          <label className="form-label" htmlFor="len">
            PIN length
          </label>
          <Select id="len" value={len} onChange={setLen} options={LENGTHS} ariaLabel="PIN length" />
        </div>
        <div>
          <label className="form-label" htmlFor="count">
            How many
          </label>
          <div className="input-wrap">
            <input type="number" id="count" value={count} min={1} max={MAX_ITEMS} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" id="avoidWeak" checked={avoid} onChange={(e) => setAvoid(e.target.checked)} /> Avoid weak patterns (1234, 0000,
          1111)
        </label>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div style={{ textAlign: "center", marginTop: 16 }}>
        <button type="button" className="btn btn-primary" id="gen" disabled={!!problem} onClick={() => setNonce((n) => n + 1)}>
          <RefreshCw size={16} aria-hidden="true" /> Generate
        </button>
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea
          id="out"
          className="tool-output"
          readOnly
          aria-label="Generated PINs"
          value={out}
          style={{ fontSize: 24, fontWeight: 700, letterSpacing: 4, textAlign: "center", minHeight: 120 }}
        />
      </div>
    </>
  );
}
