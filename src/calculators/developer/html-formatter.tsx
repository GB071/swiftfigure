"use client";

// HTML beautifier / minifier. The input is only ever treated as text: it is
// tokenized in src/formulas/html-format.ts and shown in textareas, never
// parsed by the browser, rendered or run.

import { useState } from "react";
import { Notice } from "@/components/notice";
import { formatHtml, type HtmlIndent, type HtmlMode } from "@/formulas/html-format";
import { CopyBtn, download, TOP34 } from "./copy-btn";

const SAMPLE =
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Sample page</title><style>body { font-family: sans-serif; }</style></head>' +
  '<body><!-- Main content --><header class="top"><h1>Hello, <em>world</em></h1></header><main><p>This paragraph has <a href="/about" title="a > b">a link</a> and <strong>bold text</strong>.</p>' +
  '<ul><li>First item</li><li>Second item</li></ul><img src="photo.jpg" alt="A photo"><pre>  Preformatted\n    text stays put</pre></main></body></html>';

const INDENTS: [HtmlIndent, string][] = [
  ["2", "2 spaces"],
  ["4", "4 spaces"],
  ["tab", "Tab"],
];

// .tool-action-btn has no :disabled rule in globals.css yet.
const DISABLED = { opacity: 0.5, cursor: "not-allowed" } as const;

const kb = (n: number) => (n < 1024 ? n + " B" : (n / 1024).toFixed(1) + " KB");

export default function Calculator() {
  const [input, setInput] = useState(SAMPLE);
  const [mode, setMode] = useState<HtmlMode>("beautify");
  const [indent, setIndent] = useState<HtmlIndent>("2");
  const r = formatHtml(input, mode, indent);
  const empty = !input.trim();
  const saved = r.inBytes ? Math.round((1 - r.outBytes / r.inBytes) * 1000) / 10 : 0;

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="in">
            HTML input
          </label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} placeholder="Paste HTML here" onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="io-block">
          <label className="form-label" htmlFor="out">
            {mode === "minify" ? "Minified HTML" : "Formatted HTML"}
          </label>
          <CopyBtn id="copy" style={TOP34} getText={() => r.out} />
          <textarea id="out" className="tool-output" readOnly spellCheck={false} wrap="off" value={r.out} />
        </div>
      </div>

      <div className="tool-actions">
        <button type="button" id="beautify" className={"tool-action-btn" + (mode === "beautify" ? " active" : "")} onClick={() => setMode("beautify")}>
          Beautify
        </button>
        <button type="button" id="minify" className={"tool-action-btn" + (mode === "minify" ? " active" : "")} onClick={() => setMode("minify")}>
          Minify
        </button>
        {mode === "beautify" && (
          <span role="group" aria-label="Indentation" style={{ display: "inline-flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <span className="text-muted" style={{ fontSize: 13, marginLeft: 8 }}>
              Indent:
            </span>
            {INDENTS.map(([v, label]) => (
              <button key={v} type="button" data-indent={v} aria-pressed={indent === v} className={"tool-action-btn" + (indent === v ? " active" : "")} onClick={() => setIndent(v)}>
                {label}
              </button>
            ))}
          </span>
        )}
        <button type="button" id="download" className="tool-action-btn" disabled={!r.out} style={!r.out ? DISABLED : undefined} onClick={() => download(r.out, "text/html;charset=utf-8", mode === "minify" ? "page.min.html" : "page.html")}>
          Download .html
        </button>
        <button type="button" id="clear" className="tool-action-btn" onClick={() => setInput("")}>
          Clear
        </button>
      </div>

      {empty ? (
        <div className="mt-2">
          <Notice id="htmlEmpty">Paste some HTML into the input box to format or minify it.</Notice>
        </div>
      ) : (
        <>
          <div className="tool-stats mt-2">
            <div className="tool-stat">
              <div className="num" id="inSize">
                {kb(r.inBytes)}
              </div>
              <div className="lbl">Input</div>
            </div>
            <div className="tool-stat">
              <div className="num" id="outSize">
                {kb(r.outBytes)}
              </div>
              <div className="lbl">Output</div>
            </div>
            <div className="tool-stat">
              <div className="num" id="change">
                {saved > 0 ? "-" + saved + "%" : saved < 0 ? "+" + -saved + "%" : "0%"}
              </div>
              <div className="lbl">Size change</div>
            </div>
            <div className="tool-stat">
              <div className="num" id="lines">
                {r.out ? r.out.split("\n").length : 0}
              </div>
              <div className="lbl">Lines</div>
            </div>
          </div>
          {(r.stray.length > 0 || r.unclosed.length > 0) && (
            <div className="mt-2">
              <Notice tone="warning" id="htmlIssues">
                {r.stray.length > 0 && (
                  <div>
                    Closing tag{r.stray.length > 1 ? "s" : ""} with no matching opening tag: <code>{[...new Set(r.stray)].join(" ")}</code>. Kept where they are.
                  </div>
                )}
                {r.unclosed.length > 0 && (
                  <div>
                    Element{r.unclosed.length > 1 ? "s" : ""} never closed: <code>{[...new Set(r.unclosed)].map((n) => "<" + n + ">").join(" ")}</code>. The formatter does not add closing tags.
                  </div>
                )}
              </Notice>
            </div>
          )}
        </>
      )}
    </>
  );
}
