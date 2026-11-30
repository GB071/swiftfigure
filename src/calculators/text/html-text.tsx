"use client";

import { useState, useSyncExternalStore } from "react";
import { CopyButton } from "@/components/controls";
import { htmlToText, textToHtml } from "@/formulas/text";

type Mode = "strip" | "wrap";
const noopSubscribe = () => () => {};

// An inert document, so pasted markup never loads images or runs handlers.
let doc: Document | null = null;
const inertDoc = () => (doc ??= document.implementation.createHTMLDocument(""));

const SAMPLE = '<h1>Hello</h1><p>This is <strong>bold</strong> and <a href="#">a link</a>.</p>';

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("strip");
  const [input, setInput] = useState(SAMPLE);
  // HTML parsing needs a DOM, so stripping happens in the browser only.
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const out = mode === "strip" ? (isClient ? htmlToText(input, inertDoc()) : "") : textToHtml(input);

  return (
    <>
      <div className="tool-actions">
        {(
          [
            ["strip", "HTML to Text"],
            ["wrap", "Text to HTML"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button key={m} type="button" className={"tool-action-btn" + (mode === m ? " active" : "")} data-m={m} onClick={() => setMode(m)}>
            {label}
          </button>
        ))}
      </div>
      <div className="tool-grid mt-3">
        <div>
          <label className="form-label" id="inL" htmlFor="in">{mode === "strip" ? "HTML" : "Text"}</label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div>
          <label className="form-label" id="outL" htmlFor="out">{mode === "strip" ? "Text" : "HTML"}</label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => out} />
            <textarea id="out" className="tool-output" readOnly value={out} />
          </div>
        </div>
      </div>
    </>
  );
}
