"use client";

import { useEffect, useState } from "react";
import { cssBeautify, sizeStats } from "@/formulas/minify";
import { loadCssMinifier } from "@/formulas/minify-lib";
import { CopyBtn, download } from "./copy-btn";

type Mode = "minify" | "beautify";

const SAMPLE =
  "/* Sample CSS */\n.container {\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 16px 24px;\n}\n\n.card { background: white; border-radius: 12px; padding: 20px; }\n.card:hover { transform: translateY(-2px); }";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("minify");
  // The old page only changed the output label after the first mode click.
  const [labelled, setLabelled] = useState(false);
  const [input, setInput] = useState(SAMPLE);

  // csso loads on demand (only this page downloads it).
  const [minify, setMinify] = useState<((css: string) => string) | null>(null);
  useEffect(() => {
    let live = true;
    loadCssMinifier().then((m) => live && setMinify(() => m));
    return () => {
      live = false;
    };
  }, []);
  let out = "",
    stats = "";
  if (input && mode === "beautify") {
    out = cssBeautify(input);
    stats = sizeStats(input, out, false);
  } else if (input && !minify) stats = "Loading the minifier...";
  else if (input && minify) {
    try {
      out = minify(input);
      stats = sizeStats(input, out, true);
    } catch (e) {
      stats = "Error: " + (e as Error).message;
    }
  }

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
          <CopyBtn id="copy" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly spellCheck={false} value={out} />
        </div>
      </div>
      <div id="stats" className="text-muted mt-2" style={{ fontSize: 13 }}>
        {stats}
      </div>
      <div className="mt-2">
        <button type="button" className="btn btn-outline" id="dl" onClick={() => download(out, "text/css", mode === "minify" ? "style.min.css" : "style.css")}>
          Download .css
        </button>
      </div>
    </>
  );
}
