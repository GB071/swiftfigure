"use client";

import { useState } from "react";
import { Select, type Option } from "@/components/controls";
import { delimiter, jsonToCsv } from "@/formulas/data-convert";
import { CopyBtn, download } from "./copy-btn";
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

export default function Calculator() {
  const [input, setInput] = useState('[{"name":"Alice","age":30,"city":"NYC"},{"name":"Bob","age":25,"city":"LA"}]');
  const [sep, setSep] = useState(",");
  const [hdr, setHdr] = useState("1");
  const { out, status } = jsonToCsv(input, delimiter(sep), hdr === "1");

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="in">
            JSON
          </label>
          <textarea id="in" className="tool-textarea" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="io-block">
          <label className="form-label" htmlFor="out">
            CSV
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
            Include header
          </label>
          <Select id="hdr" value={hdr} onChange={setHdr} options={YES_NO} ariaLabel="Include header" />
        </div>
        <button type="button" className="btn btn-primary" id="dl" onClick={() => download(out, "text/csv", "data.csv")}>
          Download .csv
        </button>
      </div>
      <div id="status" className="mt-2 text-muted" style={{ fontSize: 14, color: status.ok ? "var(--success)" : "var(--danger)" }}>
        <StatusIcon ok={status.ok} />
        {status.text}
      </div>
    </>
  );
}
