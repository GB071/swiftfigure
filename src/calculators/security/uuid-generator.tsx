"use client";

import { useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { countProblem, MAX_ITEMS } from "@/formulas/generators";
import { generateUuids } from "@/formulas/security";
import { RefreshCw } from "lucide-react";

const FORMATS = [
  { value: "standard", label: "Standard" },
  { value: "upper", label: "UPPERCASE" },
  { value: "braces", label: "With {braces}" },
  { value: "nohyphen", label: "No hyphens" },
];

export default function Calculator() {
  const [count, setCount] = useState("1");
  const [fmt, setFmt] = useState("standard");
  const [nonce, setNonce] = useState(0);
  const [out, setOut] = useState("");

  const problem = countProblem(count, "UUIDs");

  // UUIDs come from crypto.randomUUID / getRandomValues, so they are
  // generated in the browser: on load, on change and on "Generate". An
  // invalid count shows a notice and leaves the previous output in place.
  useEffect(() => {
    if (problem) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random output is generated in the browser only
    setOut(generateUuids(+count, fmt));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- problem derives from count
  }, [count, fmt, nonce]);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "auto auto auto 1fr", gap: 12, alignItems: "end" }}>
        <div>
          <label className="form-label" htmlFor="count">
            Count
          </label>
          <div className="input-wrap">
            <input type="number" id="count" value={count} min={1} max={MAX_ITEMS} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="fmt">
            Format
          </label>
          <Select id="fmt" value={fmt} onChange={setFmt} options={FORMATS} ariaLabel="Format" />
        </div>
        <button type="button" className="btn btn-primary" id="gen" disabled={!!problem} onClick={() => setNonce((n) => n + 1)}>
          <RefreshCw size={16} aria-hidden="true" /> Generate
        </button>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out}>
          Copy all
        </CopyButton>
        <textarea id="out" className="tool-output" readOnly aria-label="Generated UUIDs" value={out} />
      </div>
    </>
  );
}
