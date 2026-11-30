"use client";

import { useState } from "react";
import { Select, type Option } from "@/components/controls";
import { csvToJson, delimiter } from "@/formulas/data-convert";
import { CopyBtn } from "./copy-btn";
import { StatusIcon } from "@/components/status-icon";

// Tab is stored as a literal backslash-t, as in the old page.
const SEPS: Option[] = [
  { value: ",", label: "Comma (,)" },
  { value: ";", label: "Semicolon (;)" },
  { value: "\\t", label: "Tab" },
  { value: "|", label: "Pipe (|)" },
];
const YES_NO: Option[] = [
  { value: "1", label: "Yes" },
  { value: "0", label: "No" },
];
const INDENTS: Option[] = [
  { value: "2", label: "2 spaces" },
  { value: "4", label: "4 spaces" },
  { value: "0", label: "Minified" },
];

export default function Calculator() {
  const [input, setInput] = useState("name,age,city\nAlice,30,NYC\nBob,25,LA");
  const [sep, setSep] = useState(",");
  const [hdr, setHdr] = useState("1");
  const [indent, setIndent] = useState("2");
  const { out, status } = csvToJson(input, delimiter(sep), hdr === "1", +indent);

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="in">
            CSV
          </label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="io-block">
          <label className="form-label" htmlFor="out">
            JSON
          </label>
          <CopyBtn id="copy" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly value={out} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "end", marginTop: 14, flexWrap: "wrap" }}>
        <div>
          <label className="form-label" htmlFor="sep">
            Delimiter
          </label>
          <Select id="sep" value={sep} onChange={setSep} options={SEPS} ariaLabel="Delimiter" />
        </div>
        <div>
          <label className="form-label" htmlFor="hdr">
            First row is header
          </label>
          <Select id="hdr" value={hdr} onChange={setHdr} options={YES_NO} ariaLabel="First row is header" />
        </div>
        <div>
          <label className="form-label" htmlFor="indent">
            Indent
          </label>
          <Select id="indent" value={indent} onChange={setIndent} options={INDENTS} ariaLabel="Indent" />
        </div>
      </div>
      <div id="status" className="mt-2 text-muted" style={{ fontSize: 14, color: status.ok ? "var(--success)" : "var(--danger)" }}>
        <StatusIcon ok={status.ok} />
        {status.text}
      </div>
    </>
  );
}
