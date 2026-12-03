"use client";

import { useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { titleCase } from "@/formulas/text";

export default function Calculator() {
  const [text, setText] = useState("the ultimate guide to title case for blog posts and books");
  const [style, setStyle] = useState("apa");
  const out = titleCase(text, style);

  return (
    <>
      <label className="form-label" htmlFor="t">Your title</label>
      <textarea id="t" className="tool-textarea" style={{ minHeight: 120 }} value={text} onChange={(e) => setText(e.target.value)} />
      <div style={{ marginTop: 12 }}>
        <label className="form-label" htmlFor="style">Style</label>
        <div style={{ maxWidth: 300 }}>
          <Select
            id="style"
            value={style}
            onChange={setStyle}
            ariaLabel="Style"
            searchable={false}
            options={[
              { value: "apa", label: "APA 7" },
              { value: "chicago", label: "Chicago (18th ed.)" },
              { value: "mla", label: "MLA 9" },
              { value: "ap", label: "AP" },
              { value: "all", label: "Capitalize All Words" },
            ]}
          />
        </div>
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly style={{ minHeight: 120 }} value={out} aria-label="Title case text" />
      </div>
    </>
  );
}
