"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { extractEmails } from "@/formulas/text";

const SAMPLE = "Contact us at hello@example.com or support@example.org.\nAlso try info+marketing@anywhere.co.uk";

export default function Calculator() {
  const [text, setText] = useState(SAMPLE);
  const [dedupe, setDedupe] = useState(true);
  const [sort, setSort] = useState(false);
  const [lower, setLower] = useState(false);

  const emails = extractEmails(text, { dedupe, sort, lower });
  const out = emails.join("\n");

  const box = (id: string, label: string, checked: boolean, set: (v: boolean) => void) => (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <input type="checkbox" id={id} checked={checked} onChange={(e) => set(e.target.checked)} /> {label}
    </label>
  );

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="t">Input</label>
          <textarea id="t" className="tool-textarea" placeholder="Paste any text containing emails..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">
            Emails found{" "}
            <span id="cnt" className="text-muted" style={{ fontWeight: 400, fontSize: 13 }}>
              {emails.length ? "(" + emails.length + " found)" : ""}
            </span>
          </label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => out} />
            <textarea id="out" className="tool-output" readOnly value={out} />
          </div>
        </div>
      </div>
      <div className="tool-actions">
        {box("dedupe", "Deduplicate", dedupe, setDedupe)}
        {box("sort", "Sort A-Z", sort, setSort)}
        {box("lower", "Lowercase", lower, setLower)}
      </div>
    </>
  );
}
