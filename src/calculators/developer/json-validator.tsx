"use client";

import { useState, type CSSProperties } from "react";
import { validateJson } from "@/formulas/data-convert";
import { StatusIcon } from "@/components/status-icon";
import { JsonErrorView } from "./json-error";

const LOOK: Record<"empty" | "valid" | "invalid", CSSProperties> = {
  empty: { background: "var(--bg-soft)", color: "var(--text-muted)", borderColor: "var(--border-soft)" },
  valid: { background: "#ecfdf5", color: "var(--success)", borderColor: "var(--success)" },
  invalid: { background: "#fef2f2", color: "var(--danger)", borderColor: "var(--danger)" },
};

export default function Calculator() {
  const [input, setInput] = useState("");
  const v = validateJson(input);

  // Figures describe the current input only: reset when it is empty or invalid.
  let keys = "0",
    depth = "0",
    type = "-";
  if (v.state === "valid") {
    keys = String(v.keys);
    depth = String(v.depth);
    type = v.type;
  }

  return (
    <>
      <label className="form-label" htmlFor="in">
        JSON
      </label>
      <textarea
        id="in"
        className="tool-textarea"
        spellCheck={false}
        placeholder='{"hello":"world"}'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div
        id="status"
        className="mt-2"
        style={{ padding: 14, borderRadius: 8, fontWeight: 600, borderWidth: 1, borderStyle: "solid", ...LOOK[v.state] }}
      >
        <StatusIcon ok={v.state === "empty" ? null : v.state === "valid"} />
        {v.state === "empty" ? "Paste JSON to validate" : v.state === "valid" ? "Valid JSON" : v.message}
      </div>
      {v.state === "invalid" && <JsonErrorView src={input} />}
      <div className="tool-stats mt-2">
        <div className="tool-stat">
          <div className="num" id="size">
            {input.length}
          </div>
          <div className="lbl">Characters</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="keys">
            {keys}
          </div>
          <div className="lbl">Keys</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="depth">
            {depth}
          </div>
          <div className="lbl">Max depth</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="type" style={{ fontSize: 14 }}>
            {type}
          </div>
          <div className="lbl">Root type</div>
        </div>
      </div>
    </>
  );
}
