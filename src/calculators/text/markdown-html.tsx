"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { markdownToHtml } from "@/formulas/text";

type Mode = "m2h" | "preview";
const SAMPLE = '# Hello\n\nThis is **bold** and *italic*.\n\n- Item 1\n- Item 2\n\n[Link](https://example.com)\n\n```js\nconsole.log("code");\n```';

/** A complete document for the sandboxed preview frame; links open in a new tab. */
function previewDoc(html: string): string {
  return (
    '<!doctype html><html><head><meta charset="utf-8"><base target="_blank">' +
    "<style>body{font:15px/1.6 system-ui,-apple-system,Segoe UI,Arial,sans-serif;color:#1f2937;margin:14px;overflow-wrap:anywhere}" +
    "h1,h2,h3{margin:12px 0 6px}p{margin:8px 0}pre{background:#f3f4f6;padding:10px;border-radius:6px;overflow-x:auto;font-size:13px}" +
    "code{background:#f3f4f6;padding:2px 5px;border-radius:4px;font-size:90%}pre code{padding:0}blockquote{margin:8px 0;padding-left:12px;border-left:3px solid #d1d5db;color:#4b5563}" +
    "img{max-width:100%}a{color:#2563eb}</style></head><body>" +
    html +
    "</body></html>"
  );
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("m2h");
  const [input, setInput] = useState(SAMPLE);
  // The HTML box and Copy always reflect the current input, in both modes.
  const html = markdownToHtml(input);

  return (
    <>
      <div className="tool-actions">
        {(
          [
            ["m2h", "Markdown to HTML"],
            ["preview", "Live preview"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button key={m} type="button" className={"tool-action-btn" + (mode === m ? " active" : "")} data-m={m} onClick={() => setMode(m)}>
            {label}
          </button>
        ))}
      </div>
      <div className="tool-grid mt-3">
        <div>
          <label className="form-label" htmlFor="in">Markdown</label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div>
          <label className="form-label" id="outL">{mode === "preview" ? "Preview" : "HTML"}</label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => html} />
            <textarea id="out" className={"tool-output" + (mode === "preview" ? " hidden" : "")} readOnly value={html} aria-labelledby="outL" />
          </div>
          {/* The converter escapes raw HTML and refuses javascript:/vbscript:/data:
              links. The preview is also drawn in a sandboxed frame without
              allow-scripts, so nothing in it can run script or reach this page. */}
          <iframe
            id="preview"
            title="Markdown preview"
            sandbox="allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            className={"md-preview" + (mode === "preview" ? "" : " hidden")}
            style={{ marginTop: 8, width: "100%", height: 360, padding: 0, background: "#fff", colorScheme: "light", resize: "vertical" }}
            srcDoc={mode === "preview" ? previewDoc(html) : ""}
          />
        </div>
      </div>
    </>
  );
}
