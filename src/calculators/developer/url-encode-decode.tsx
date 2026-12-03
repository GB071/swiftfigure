"use client";

import { useState } from "react";
import { urlTransform, urlTransformLines } from "@/formulas/text-tools";
import { CopyBtn } from "./copy-btn";

type Mode = "enc" | "dec";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("enc");
  // The old page showed "Input"/"Output" until the first mode click.
  const [labelled, setLabelled] = useState(false);
  const [input, setInput] = useState("Hello World & special=characters?");
  const [component, setComponent] = useState(true);
  // Bulk: each line converted on its own, e.g. a list of URLs or query values.
  const [perLine, setPerLine] = useState(false);
  const out = (perLine ? urlTransformLines : urlTransform)(input, mode === "enc", component);

  return (
    <>
      <div className="tool-actions">
        {(
          [
            ["enc", "Encode"],
            ["dec", "Decode"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            className={"tool-action-btn" + (mode === m ? " active" : "")}
            data-m={m}
            onClick={() => {
              setMode(m);
              setLabelled(true);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="tool-grid mt-3">
        <div>
          <label className="form-label" id="inL" htmlFor="in">
            {labelled ? (mode === "enc" ? "Plain text" : "Encoded") : "Input"}
          </label>
          <textarea id="in" className="tool-textarea" value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="io-block">
          <label className="form-label" id="outL" htmlFor="out">
            {labelled ? (mode === "enc" ? "Encoded" : "Plain text") : "Output"}
          </label>
          <CopyBtn id="copy" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly value={out} />
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <input type="checkbox" id="component" checked={component} onChange={(e) => setComponent(e.target.checked)} /> Encode/decode URI component
          (recommended)
        </label>
      </div>
      <div style={{ marginTop: 8 }}>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <input type="checkbox" id="perLine" checked={perLine} onChange={(e) => setPerLine(e.target.checked)} /> One per line (bulk): convert each line
          separately
        </label>
      </div>
    </>
  );
}
