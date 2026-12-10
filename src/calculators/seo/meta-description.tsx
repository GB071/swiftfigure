"use client";

import { useEffect, useState } from "react";
import { canvasMeasure, checkMetaDescription, type Measure } from "@/formulas/seo";

export default function Calculator() {
  const [text, setText] = useState(
    "Your meta description goes here. Keep it compelling, include the primary keyword, and stay under 160 characters for best results.",
  );
  // Pixel width needs a canvas, which only exists in the browser.
  const [measure, setMeasure] = useState<Measure | null>(null);
  useEffect(() => {
    const m = canvasMeasure();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- canvas exists only in the browser
    if (m) setMeasure(() => m);
  }, []);
  const r = checkMetaDescription(text, measure);

  return (
    <>
      <label className="form-label" htmlFor="t">
        Meta description
      </label>
      <textarea id="t" className="tool-textarea" style={{ minHeight: 120 }} value={text} onChange={(e) => setText(e.target.value)} />

      <div className="tool-stats mt-3">
        <div className="tool-stat">
          <div className="num" id="chars">
            {r.chars}
          </div>
          <div className="lbl">Characters</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="words">
            {r.words}
          </div>
          <div className="lbl">Words</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="pixels">
            {measure ? r.pixels : "-"}
          </div>
          <div className="lbl">Pixels of 920</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="status" style={{ color: r.color }}>
            {r.status}
          </div>
          <div className="lbl">Status</div>
        </div>
      </div>
      <div className="tool-meter mt-3">
        <div className="tool-meter-fill" id="meter" style={{ width: r.pct + "%", background: r.color }} />
      </div>

      <h2 className="mt-3" style={{ fontSize: 18 }}>
        Preview
      </h2>
      <div style={{ background: "white", padding: 20, border: "1px solid var(--border)", borderRadius: 10, marginTop: 10, fontFamily: "Arial,sans-serif" }}>
        <div style={{ color: "#1a0dab", fontSize: 20 }}>Your Page Title - Brand</div>
        <div style={{ color: "#006621", fontSize: 14, marginTop: 4 }}>https://example.com {"›"} page</div>
        <div style={{ color: "#545454", fontSize: 14, marginTop: 4 }} id="previewD">
          {r.preview}
        </div>
      </div>
    </>
  );
}
