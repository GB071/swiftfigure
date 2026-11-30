"use client";

import { useCallback, useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { lorem } from "@/formulas/text";
import { Notice } from "@/components/notice";

const MAX = 100;

export default function Calculator() {
  const [count, setCount] = useState("5");
  const [type, setType] = useState("p");
  const [startStd, setStartStd] = useState("1");
  const [out, setOut] = useState("");

  const n = +count;
  const problem = !Number.isInteger(n) || n < 1 || n > MAX ? `Enter a whole number from 1 to ${MAX}.` : null;
  const gen = useCallback(() => {
    if (problem) return;
    setOut(lorem(n, type, startStd === "1"));
  }, [n, problem, type, startStd]);

  // The text is random, so the first batch is made in the browser only.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOut(lorem(5, "p", true));
  }, []);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: 12, alignItems: "end", marginBottom: 20 }}>
        <div>
          <label className="form-label" htmlFor="count">Count</label>
          <div className="input-wrap">
            <input type="number" id="count" value={count} min={1} max={100} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="type">Unit</label>
          <Select
            id="type"
            value={type}
            onChange={setType}
            ariaLabel="Unit"
            searchable={false}
            options={[
              { value: "p", label: "Paragraphs" },
              { value: "s", label: "Sentences" },
              { value: "w", label: "Words" },
            ]}
          />
        </div>
        <div>
          <label className="form-label" htmlFor="startStd">Start with classic</label>
          <Select
            id="startStd"
            value={startStd}
            onChange={setStartStd}
            ariaLabel="Start with classic"
            searchable={false}
            options={[
              { value: "1", label: "Yes" },
              { value: "0", label: "No" },
            ]}
          />
        </div>
        <button type="button" className="btn btn-primary" id="gen" onClick={gen} disabled={!!problem}>
          Generate
        </button>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div className="io-block">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly value={out} />
      </div>
    </>
  );
}
