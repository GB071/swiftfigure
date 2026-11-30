"use client";

import { useState } from "react";
import { Notice } from "@/components/notice";
import { metaTags, type MetaFields } from "@/formulas/text-tools";
import { CopyBtn, TOP34 } from "./copy-btn";

const FIELD_STYLE = { textAlign: "left", padding: 14 } as const;

const TEXT_FIELDS: [keyof MetaFields, string][] = [
  ["url", "Canonical URL"],
  ["img", "Social image URL"],
  ["site", "Site name"],
  ["twitter", "Twitter handle"],
];

export default function Calculator() {
  const [f, setF] = useState<MetaFields>({
    title: "My Awesome Page",
    desc: "A clear, compelling description of the page in 150-160 characters.",
    url: "https://example.com/page",
    img: "https://example.com/og-image.png",
    site: "My Site",
    twitter: "@mysite",
  });
  const set = (k: keyof MetaFields) => (e: { target: { value: string } }) => setF((o) => ({ ...o, [k]: e.target.value }));
  const out = metaTags(f);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
      <div>
        <div className="form-group">
          <label className="form-label" htmlFor="title">
            Title
          </label>
          <div className="input-wrap">
            <input type="text" id="title" value={f.title} onChange={set("title")} style={FIELD_STYLE} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="desc">
            Description
          </label>
          <textarea id="desc" className="tool-textarea" style={{ minHeight: 100 }} value={f.desc} onChange={set("desc")} />
        </div>
        {TEXT_FIELDS.map(([k, label]) => (
          <div className="form-group" key={k}>
            <label className="form-label" htmlFor={k}>
              {label}
            </label>
            <div className="input-wrap">
              <input type="text" id={k} value={f[k]} onChange={set(k)} style={FIELD_STYLE} />
            </div>
          </div>
        ))}
      </div>
      <div className="io-block">
        <label className="form-label" htmlFor="out">
          Generated tags
        </label>
        <CopyBtn id="copy" style={TOP34} getText={() => out} />
        <textarea id="out" className="tool-output" readOnly style={{ minHeight: 500, fontSize: 12 }} value={out} />
        {!out && (
          <div className="mt-2">
            <Notice id="metaEmpty">Fill in at least one field to generate your meta tags.</Notice>
          </div>
        )}
      </div>
    </div>
  );
}
