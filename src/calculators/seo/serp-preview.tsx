"use client";

import { useState } from "react";
import { serpPreview, type SerpView } from "@/formulas/seo";

export default function Calculator() {
  const [title, setTitle] = useState("Free Online Calculators - Finance, Health & More | SwiftFigure");
  const [url, setUrl] = useState("https://example.com/");
  const [desc, setDesc] = useState(
    "Free online tools - calculators for mortgages, loans and BMI, plus text utilities, a password generator and JSON tools. Fast and private.",
  );
  const [view, setView] = useState<SerpView>("desktop");
  const p = serpPreview(title, url, desc, view);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      <div>
        <div className="form-group">
          <label className="form-label" htmlFor="title">
            Title
          </label>
          <div className="input-wrap">
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ textAlign: "left", padding: 14 }} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="url">
            URL
          </label>
          <div className="input-wrap">
            <input type="text" id="url" value={url} onChange={(e) => setUrl(e.target.value)} style={{ textAlign: "left", padding: 14 }} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="desc">
            Description
          </label>
          <textarea id="desc" className="tool-textarea" style={{ minHeight: 120 }} value={desc} onChange={(e) => setDesc(e.target.value)} />
        </div>
        <div className="tool-actions">
          {(["desktop", "mobile"] as const).map((v) => (
            <button key={v} type="button" className={"tool-action-btn" + (view === v ? " active" : "")} data-v={v} onClick={() => setView(v)}>
              {v === "desktop" ? "Desktop" : "Mobile"}
            </button>
          ))}
        </div>
      </div>
      <div>
        {/* The old page built this with innerHTML; text is rendered as text here. */}
        <div id="preview" style={{ background: "white", padding: 24, border: "1px solid var(--border)", borderRadius: 10, fontFamily: "Arial,sans-serif", maxWidth: 600 }}>
          <div style={{ color: "#202124", fontSize: 13, marginBottom: 4 }}>{p.urlDisp}</div>
          <div style={{ color: "#1a0dab", fontSize: p.titleSize, lineHeight: 1.3, marginBottom: 4, cursor: "pointer" }}>{p.title}</div>
          <div style={{ color: "#545454", fontSize: 14, lineHeight: 1.5 }}>{p.desc}</div>
        </div>
      </div>
    </div>
  );
}
