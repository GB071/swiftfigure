"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { CASES, type CaseName } from "@/formulas/text";

const BUTTONS: [CaseName, string][] = [
  ["upper", "UPPERCASE"],
  ["lower", "lowercase"],
  ["title", "Title Case"],
  ["sentence", "Sentence case"],
  ["camel", "camelCase"],
  ["pascal", "PascalCase"],
  ["snake", "snake_case"],
  ["kebab", "kebab-case"],
  ["constant", "CONSTANT_CASE"],
  ["alternating", "aLtErNaTiNg"],
];

const DEFAULT_TEXT = "The quick brown fox jumps over the lazy dog.";

export default function Calculator() {
  const [text, setText] = useState(DEFAULT_TEXT);
  // The chosen case stays selected and the output follows the text live.
  const [mode, setMode] = useState<CaseName>("title");
  const out = CASES[mode](text);

  return (
    <>
      <textarea
        id="t"
        className="tool-textarea"
        placeholder="Type or paste text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="tool-actions">
        {BUTTONS.map(([c, label]) => (
          <button key={c} type="button" className={"tool-action-btn" + (mode === c ? " active" : "")} data-c={c} aria-pressed={mode === c} onClick={() => setMode(c)}>
            {label}
          </button>
        ))}
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly value={out} aria-label="Converted text" />
      </div>
    </>
  );
}
