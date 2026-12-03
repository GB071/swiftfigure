"use client";

import { useState } from "react";
import { formatJson, type JsonMode } from "@/formulas/data-convert";
import { CopyBtn } from "./copy-btn";
import { JsonErrorView } from "./json-error";
import { StatusIcon } from "@/components/status-icon";
import { Notice } from "@/components/notice";

const ACTIONS: [JsonMode, string][] = [
  ["pretty2", "Pretty (2 spaces)"],
  ["pretty4", "Pretty (4 spaces)"],
  ["tab", "Pretty (tabs)"],
  ["minify", "Minify"],
  ["sort", "Sort keys"],
];

export default function Calculator() {
  const [input, setInput] = useState('{"name":"SwiftFigure","free":true,"features":["fast","free","private"]}');
  // Typing re-formats with 2 spaces; the buttons apply their own format.
  const [mode, setMode] = useState<JsonMode>("pretty2");
  const { out, status, warning } = formatJson(input, mode);

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="in">
            Input
          </label>
          <textarea
            id="in"
            className="tool-textarea"
            spellCheck={false}
            placeholder='{"hello":"world"}'
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setMode("pretty2");
            }}
          />
        </div>
        <div className="io-block">
          <label className="form-label" htmlFor="out">
            Output
          </label>
          <CopyBtn id="copy" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly spellCheck={false} value={out} />
        </div>
      </div>
      <div className="tool-actions">
        {ACTIONS.map(([a, label]) => (
          <button key={a} type="button" className="tool-action-btn" data-a={a} onClick={() => setMode(a)}>
            {label}
          </button>
        ))}
      </div>
      <div id="status" className="mt-2 text-muted" style={{ fontSize: 14, color: status ? (status.ok ? "var(--success)" : "var(--danger)") : undefined }}>
        <StatusIcon ok={status?.ok} />
        {status?.text ?? ""}
      </div>
      {status && !status.ok && <JsonErrorView src={input} />}
      {warning && (
        <Notice tone="warning" id="precision">
          {warning}
        </Notice>
      )}
    </>
  );
}
