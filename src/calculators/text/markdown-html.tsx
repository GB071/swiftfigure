"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { markdownToHtml } from "@/formulas/text";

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
            <textarea id="out" className={"tool-output" + (mode === "preview" ? " hidden" : "")} readOnly value={html} />
          </div>
          {/* Rendering the user's own Markdown as HTML is this tool's job. The
              converter does not sanitise (ported as is). */}
          <div
            id="preview"
            className={"md-preview" + (mode === "preview" ? "" : " hidden")}
            style={{ marginTop: 8 }}
            dangerouslySetInnerHTML={{ __html: mode === "preview" ? html : "" }}
          />
        </div>
      </div>
    </>
  );
}
