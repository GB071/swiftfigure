"use client";

import { useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { hashtagInfo, hashtags } from "@/formulas/seo";
import { Notice } from "@/components/notice";

const STYLES = [
  { value: "camel", label: "CamelCase #HashTags" },
  { value: "lower", label: "lowercase #hashtags" },
];

export default function Calculator() {
  const [text, setText] = useState("Free online calculators for finance and personal productivity. Best mortgage, loan, password and JSON tools.");
  const [style, setStyle] = useState("camel");
  const [count, setCount] = useState("20");

  const n = +count;
  const problem = !Number.isInteger(n) || n < 1 || n > 30 ? "Max count must be a whole number from 1 to 30." : null;
  const tags = problem ? [] : hashtags(text, style, n);
  const out = tags.join(" ");

  return (
    <>
      <label className="form-label" htmlFor="t">
        Topic or post content
      </label>
      <textarea
        id="t"
        className="tool-textarea"
        placeholder="e.g., Free online calculators for finance and business..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3" style={{ display: "flex", gap: 12, alignItems: "end", flexWrap: "wrap" }}>
        <div>
          <label className="form-label" htmlFor="style">
            Style
          </label>
          <Select id="style" value={style} onChange={setStyle} options={STYLES} ariaLabel="Style" />
        </div>
        <div>
          <label className="form-label" htmlFor="count">
            Max count
          </label>
          <div className="input-wrap">
            <input type="number" id="count" value={count} min={5} max={30} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly aria-label="Hashtags" value={out} style={{ minHeight: 120 }} />
      </div>
      <div id="info" className="mt-2 text-muted" style={{ fontSize: 13 }}>
        {hashtagInfo(tags.length)}
      </div>
    </>
  );
}
