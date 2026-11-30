"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { REVERSE_ACTIONS, type ReverseAction } from "@/formulas/text";

const BUTTONS: [ReverseAction, string][] = [
  ["char", "Reverse characters"],
  ["word", "Reverse word order"],
  ["line", "Reverse line order"],
  ["flip", "Flip upside down"],
];

const DEFAULT_TEXT = "Hello World";

export default function Calculator() {
  const [text, setText] = useState(DEFAULT_TEXT);
  // The chosen action stays selected and the output follows the text live.
  const [action, setAction] = useState<ReverseAction>("char");
  const out = REVERSE_ACTIONS[action](text);

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="t">Input</label>
          <textarea id="t" className="tool-textarea" value={text} onChange={(e) => setText(e.target.value)} />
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
          <button key={a} type="button" className={"tool-action-btn" + (action === a ? " active" : "")} data-a={a} aria-pressed={action === a} onClick={() => setAction(a)}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
