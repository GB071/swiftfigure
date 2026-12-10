"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { markdownToHtml } from "@/formulas/markdown";
import { sanitizeHtml } from "@/lib/safe-html";

type Mode = "m2h" | "preview";
const SAMPLE = '# Hello\n\nThis is **bold** and *italic*.\n\n- Item 1\n- Item 2\n\n[Link](https://example.com)\n\n```js\nconsole.log("code");\n```';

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
            {/* The converter escapes raw HTML and refuses javascript:/vbscript:/data:
                links; sanitizeHtml then keeps only plain formatting tags and safe
                URLs. Drawn in the page, not a sandboxed iframe: some company
                browser policies block sandboxed frames and left it blank. */}
            <div
              id="preview"
              role="region"
              aria-label="Markdown preview"
              className={"md-preview" + (mode === "preview" ? "" : " hidden")}
              dangerouslySetInnerHTML={{ __html: mode === "preview" ? sanitizeHtml(html) : "" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
