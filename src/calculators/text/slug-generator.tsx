"use client";

import { useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { slugify } from "@/formulas/text";

export default function Calculator() {
  const [text, setText] = useState("The Ultimate Guide to Online Calculators!");
  const [sep, setSep] = useState("-");
  const [cs, setCs] = useState("lower");
  const out = slugify(text, sep, cs === "keep");

  return (
    <>
      <label className="form-label" htmlFor="t">Title or text</label>
      <input
        type="text"
        id="t"
        className="tool-textarea"
        style={{ minHeight: "auto", height: 60, fontSize: 16 }}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={{ display: "grid", gridTemplateColumns: "auto auto 1fr", gap: 12, alignItems: "end", marginTop: 16 }}>
        <div>
          <label className="form-label" htmlFor="sep">Separator</label>
          <Select
            id="sep"
            value={sep}
            onChange={setSep}
            ariaLabel="Separator"
            searchable={false}
            options={[
              { value: "-", label: "Hyphen (-)" },
              { value: "_", label: "Underscore (_)" },
              { value: ".", label: "Dot (.)" },
            ]}
          />
        </div>
        <div>
          <label className="form-label" htmlFor="case">Case</label>
          <Select
            id="case"
            value={cs}
            onChange={setCs}
            ariaLabel="Case"
            searchable={false}
            options={[
              { value: "lower", label: "lowercase" },
              { value: "keep", label: "Preserve" },
            ]}
          />
        </div>
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly style={{ minHeight: 80 }} value={out} aria-label="Slug" />
      </div>
    </>
  );
}
