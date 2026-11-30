"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { base64Convert, type Base64Mode } from "@/formulas/security";

export default function Calculator() {
  const [mode, setMode] = useState<Base64Mode>("enc");
  const [input, setInput] = useState("");
  const out = base64Convert(mode, input);

  return (
    <>
      <div className="tool-actions">
        {(["enc", "dec"] as const).map((m) => (
          <button key={m} type="button" className={"tool-action-btn" + (mode === m ? " active" : "")} data-m={m} onClick={() => setMode(m)}>
            {m === "enc" ? "Encode" : "Decode"}
          </button>
        ))}
      </div>
      <div className="tool-grid mt-3">
        <div>
          <label className="form-label" id="inLbl" htmlFor="in">
            {mode === "enc" ? "Plain text" : "Base64"}
          </label>
          <textarea
            id="in"
            className="tool-textarea"
            placeholder={mode === "enc" ? "Type text to encode..." : "Paste Base64 to decode..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div>
          <label className="form-label" id="outLbl" htmlFor="out">
            {mode === "enc" ? "Base64" : "Plain text"}
          </label>
          {/* Inner io-block puts the copy button on the textarea, as top:34px did. */}
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => out} />
            <textarea id="out" className="tool-output" readOnly value={out} />
          </div>
        </div>
      </div>
    </>
  );
}
