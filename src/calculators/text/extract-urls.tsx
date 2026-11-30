"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { extractUrls } from "@/formulas/text";

const SAMPLE = "Check out https://www.example.com and www.example.org for more.\nAlso: http://docs.example.com/page?q=1";

export default function Calculator() {
  const [text, setText] = useState(SAMPLE);
  const [dedupe, setDedupe] = useState(true);
  const [sort, setSort] = useState(false);
  const [strip, setStrip] = useState(false);
  const [domains, setDomains] = useState(false);

  const urls = extractUrls(text, { dedupe, sort, strip, domains });
  const out = urls.join("\n");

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
          <textarea id="t" className="tool-textarea" placeholder="Paste any text containing URLs..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">
            URLs found{" "}
            <span id="cnt" className="text-muted" style={{ fontWeight: 400, fontSize: 13 }}>
              {urls.length ? "(" + urls.length + " found)" : ""}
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
        {box("sort", "Sort", sort, setSort)}
        {box("strip", "Strip protocol", strip, setStrip)}
        {box("domains", "Only domains", domains, setDomains)}
      </div>
    </>
  );
}
