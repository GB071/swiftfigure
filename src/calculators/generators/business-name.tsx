"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { businessNames } from "@/formulas/generators";
import { RefreshCw } from "lucide-react";

const INDUSTRIES = [
  { value: "tech", label: "Tech / SaaS" },
  { value: "finance", label: "Finance" },
  { value: "health", label: "Health / wellness" },
  { value: "creative", label: "Creative / Studio" },
  { value: "generic", label: "Generic" },
];

const CARD = {
  padding: 12,
  background: "var(--bg-soft)",
  border: "1px solid var(--border-soft)",
  borderRadius: 8,
  textAlign: "center",
  fontWeight: 600,
  fontSize: 15,
} as const;

export default function Calculator() {
  const [kw, setKw] = useState("Calc");
  const [industry, setIndustry] = useState("tech");
  // Random output is generated after mount so pre-rendered markup is stable.
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random first batch, client only
    setNames(businessNames("Calc", "tech"));
  }, []);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 560 }}>
        <div>
          <label className="form-label" htmlFor="kw">
            Keyword
          </label>
          <div className="input-wrap">
            <input
              type="text"
              id="kw"
              value={kw}
              onChange={(e) => {
                setKw(e.target.value);
                setNames(businessNames(e.target.value, industry));
              }}
              style={{ textAlign: "left", padding: 14 }}
            />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="industry">
            Industry vibe
          </label>
          <Select
            id="industry"
            value={industry}
            onChange={(v) => {
              setIndustry(v);
              setNames(businessNames(kw, v));
            }}
            options={INDUSTRIES}
            ariaLabel="Industry vibe"
            searchable={false}
          />
        </div>
      </div>
      <div style={{ marginTop: 14, textAlign: "center" }}>
        <button type="button" className="btn btn-primary" id="gen" onClick={() => setNames(businessNames(kw, industry))}>
          <RefreshCw size={16} aria-hidden="true" /> Generate 20 names
        </button>
      </div>
      <div id="names" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 8, marginTop: 24 }}>
        {names.map((n) => (
          <div key={n} style={CARD}>
            {n}
          </div>
        ))}
      </div>
    </>
  );
}
