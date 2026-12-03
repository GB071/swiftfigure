"use client";

import { useState, useSyncExternalStore } from "react";
import { formatXml, prettyXml, type XmlMode } from "@/formulas/text-tools";
import { CopyBtn } from "./copy-btn";
import { StatusIcon } from "@/components/status-icon";

const ACTIONS: [XmlMode, string][] = [
  ["pretty2", "Pretty (2 spaces)"],
  ["pretty4", "Pretty (4 spaces)"],
  ["minify", "Minify"],
];

const noop = () => () => {};
const SAMPLE = '<root><user id="1"><name>Alice</name><email>alice@example.com</email></user></root>';
// The sample is known to be valid, so its result can be pre-rendered.
const SAMPLE_RESULT = { out: prettyXml(SAMPLE, "  "), status: { ok: true, text: "Valid XML" } };

export default function Calculator() {
  const [input, setInput] = useState(SAMPLE);
  // Typing re-formats with 2 spaces; the buttons apply their own format.
  const [mode, setMode] = useState<XmlMode>("pretty2");
  // Validation needs the browser's DOMParser. While pre-rendering only the
  // untouched sample is shown (it is valid), so the output is in the HTML.
  const inBrowser = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const { out, status } = inBrowser ? formatXml(input, mode, DOMParser) : input === SAMPLE && mode === "pretty2" ? SAMPLE_RESULT : { out: "", status: null };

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
      <div id="status" className="mt-2" style={{ fontSize: 14, color: status ? (status.ok ? "var(--success)" : "var(--danger)") : undefined }}>
        <StatusIcon ok={status?.ok} />
        {status?.text ?? ""}
      </div>
    </>
  );
}
