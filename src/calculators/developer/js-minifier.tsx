"use client";

import { useState } from "react";
import { jsBeautify, jsMinify, sizeStats } from "@/formulas/minify";
import { CopyBtn, TOP34, download } from "./copy-btn";

type Mode = "minify" | "beautify";

const SAMPLE =
  '// Sample JavaScript\nfunction greet(name) {\n  // Build the message\n  var message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\nconst users = ["Alice", "Bob", "Charlie"];\nusers.forEach(function(u) {\n  greet(u);\n});';

function run(input: string, mode: Mode): { out: string; stats: string; color?: string } {
  if (!input) return { out: "", stats: "" };
  try {
    const out = mode === "minify" ? jsMinify(input) : jsBeautify(input);
    return { out, stats: sizeStats(input, out, mode === "minify"), color: mode === "minify" ? "var(--success)" : "var(--text-muted)" };
  } catch (e) {
    return { out: "", stats: "Error: " + (e as Error).message, color: "var(--danger)" };
  }
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("minify");
  // The old page only changed the output label after the first mode click.
  const [labelled, setLabelled] = useState(false);
  const [input, setInput] = useState(SAMPLE);
  const r = run(input, mode);

  return (
    <>
      <div className="tool-actions">
        {(
          [
            ["minify", "Minify"],
            ["beautify", "Beautify (Un-minify)"],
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
          <label className="form-label" htmlFor="in">
            Input
          </label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="io-block">
          <label className="form-label" id="outLbl" htmlFor="out">
            {labelled ? (mode === "minify" ? "Minified" : "Beautified") : "Output"}
          </label>
          <CopyBtn id="copy" style={TOP34} getText={() => r.out} />
          <textarea id="out" className="tool-output" readOnly spellCheck={false} value={r.out} />
        </div>
      </div>
      <div id="stats" className="text-muted mt-2" style={{ fontSize: 13, color: r.color }}>
        {r.stats}
      </div>
      <div className="mt-2">
        <button
          type="button"
          className="btn btn-outline"
          id="dl"
          onClick={() => download(r.out, "application/javascript", mode === "minify" ? "script.min.js" : "script.js")}
        >
          Download .js
        </button>
      </div>
    </>
  );
}
