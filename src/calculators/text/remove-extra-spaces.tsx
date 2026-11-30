"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { SPACE_ACTIONS, type SpaceAction } from "@/formulas/text";

const BUTTONS: [SpaceAction, string][] = [
  ["extras", "Remove extra spaces"],
  ["all", "Remove ALL spaces"],
  ["lines", "Remove line breaks"],
  ["empty", "Remove empty lines"],
  ["trim", "Trim lines"],
  ["tabs", "Tabs to spaces"],
];

export default function Calculator() {
  const [text, setText] = useState("");
  const [out, setOut] = useState("");

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="t">Input</label>
          <textarea id="t" className="tool-textarea" placeholder="Paste messy text here..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">Output</label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => out} />
            <textarea id="out" className="tool-output" readOnly value={out} />
          </div>
        </div>
      </div>
      <div className="tool-actions">
        {BUTTONS.map(([a, label]) => (
          <button key={a} type="button" className="tool-action-btn" data-a={a} onClick={() => setOut(SPACE_ACTIONS[a](text))}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
