"use client";

import { useEffect, useState } from "react";
import { sizeStats } from "@/formulas/minify";
import { beautifyJs, minifyJs } from "@/formulas/minify-lib";
import { CopyBtn, download } from "./copy-btn";

type Mode = "minify" | "beautify";

const SAMPLE =
  '// Sample JavaScript\nfunction greet(name) {\n  // Build the message\n  var message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\nconst users = ["Alice", "Bob", "Charlie"];\nusers.forEach(function(u) {\n  greet(u);\n});';

type Result = { out: string; stats: string; color?: string };

/** Terser parses the code, so a syntax error is reported instead of producing broken output. */
async function run(input: string, mode: Mode): Promise<Result> {
  if (!input) return { out: "", stats: "" };
  try {
    const out = mode === "minify" ? await minifyJs(input) : await beautifyJs(input);
    return { out, stats: sizeStats(input, out, mode === "minify"), color: mode === "minify" ? "var(--success)" : "var(--text-muted)" };
  } catch (e) {
    const err = e as Error & { line?: number; col?: number };
    const at = err.line ? ` (line ${err.line}, column ${(err.col ?? 0) + 1})` : "";
    return { out: "", stats: "Error: " + err.message + at, color: "var(--danger)" };
  }
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("minify");
  // The old page only changed the output label after the first mode click.
  const [labelled, setLabelled] = useState(false);
  const [input, setInput] = useState(SAMPLE);
  const [r, setR] = useState<Result>({ out: "", stats: "Loading the minifier..." });
  // Terser loads on demand and works asynchronously; a newer input wins.
  useEffect(() => {
    let live = true;
    const t = setTimeout(() => {
      run(input, mode).then((res) => live && setR(res));
    }, 150);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [input, mode]);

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
          <CopyBtn id="copy" getText={() => r.out} />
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
