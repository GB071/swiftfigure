"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { buildUtmUrl, type UtmFields } from "@/formulas/seo";

const FIELDS: { id: keyof UtmFields; label: string; hint: string }[] = [
  { id: "url", label: "Website URL", hint: "(required)" },
  { id: "source", label: "Campaign Source", hint: "(required, e.g., google, newsletter)" },
  { id: "medium", label: "Campaign Medium", hint: "(required, e.g., email, cpc)" },
  { id: "campaign", label: "Campaign Name", hint: "(required, e.g., spring_sale)" },
  { id: "term", label: "Campaign Term", hint: "(optional, for paid keywords)" },
  { id: "content", label: "Campaign Content", hint: "(optional, A/B variation)" },
];

export default function Calculator() {
  const [f, setF] = useState<UtmFields>({ url: "https://example.com/landing", source: "newsletter", medium: "email", campaign: "spring_sale", term: "", content: "" });
  const out = buildUtmUrl(f);

  return (
    <>
      <div style={{ display: "grid", gap: 14, maxWidth: 720 }}>
        {FIELDS.map((x) => (
          <div className="form-group" key={x.id}>
            <label className="form-label" htmlFor={x.id}>
              {x.label}{" "}
              <span className="text-muted" style={{ fontSize: 12 }}>
                {x.hint}
              </span>
            </label>
            <div className="input-wrap">
              <input type="text" id={x.id} value={f[x.id]} onChange={(e) => setF({ ...f, [x.id]: e.target.value })} style={{ textAlign: "left", padding: 14 }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <label className="form-label" htmlFor="out">
          Generated URL
        </label>
        {/* Inner io-block puts the copy button on the textarea, as top:34px did. */}
        <div className="io-block">
          <CopyButton id="copy" className="copy-btn" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly value={out} style={{ minHeight: 100, fontSize: 13 }} />
        </div>
      </div>
    </>
  );
}
