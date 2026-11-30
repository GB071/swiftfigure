"use client";

import { useEffect, useState } from "react";
import { checkMetaTitle, TITLE_FONT } from "@/formulas/seo";

type Measure = (s: string) => number;

export default function Calculator() {
  const [text, setText] = useState("Your Page Title - Brand Name");
  // Pixel width comes from a canvas, which only exists in the browser. Until
  // it is ready (pre-rendering) the width reads as 0.
  const [measure, setMeasure] = useState<Measure | null>(null);
  useEffect(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.font = TITLE_FONT;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- canvas exists only in the browser
    setMeasure(() => (s: string) => ctx.measureText(s).width);
  }, []);

  const r = checkMetaTitle(text, measure ? measure(text) : 0);

  return (
    <>
      <label className="form-label" htmlFor="t">
        Meta title
      </label>
      <div className="input-wrap">
        <input type="text" id="t" value={text} onChange={(e) => setText(e.target.value)} style={{ fontSize: 18, textAlign: "left", padding: 14 }} />
      </div>

      <div className="tool-stats mt-3">
        <div className="tool-stat">
          <div className="num" id="chars">
            {r.chars}
          </div>
          <div className="lbl">Characters</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="pixels">
            {r.pixels}
          </div>
          <div className="lbl">Pixels</div>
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
        Google SERP preview
      </h2>
      <div style={{ background: "white", padding: 20, border: "1px solid var(--border)", borderRadius: 10, marginTop: 10, fontFamily: "Arial,sans-serif" }}>
        <div style={{ color: "#1a0dab", fontSize: 20 }} id="previewT">
          {r.preview}
        </div>
        <div style={{ color: "#006621", fontSize: 14, marginTop: 4 }}>https://example.com {"›"} page</div>
        <div style={{ color: "#545454", fontSize: 14, marginTop: 4 }}>
          Your meta description preview would appear here. Keep it 150-160 characters for best display.
        </div>
      </div>
    </>
  );
}
