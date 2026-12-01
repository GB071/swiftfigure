"use client";

import { useState } from "react";
import { densityTokens, keywordDensity, type DensityRow } from "@/formulas/seo";
import { useFormat } from "@/lib/currency";

function List({ id, rows }: { id: string; rows: DensityRow[] }) {
  return (
    <div id={id} className="data-list">
      {rows.length ? (
        rows.map((r) => (
          <div
            key={r.phrase}
            style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: "var(--bg-soft)", borderRadius: 6, marginBottom: 4, fontSize: 13 }}
          >
            <span style={{ fontWeight: 500 }}>{r.phrase}</span>
            <span className="text-muted">
              {r.count} | {r.pct}%
            </span>
          </div>
        ))
      ) : (
        <div className="text-muted" style={{ fontSize: 13 }}>
          No results yet
        </div>
      )}
    </div>
  );
}

export default function Calculator() {
  const [text, setText] = useState("");
  const [ignoreStop, setIgnoreStop] = useState(true);
  const [w1, w2, w3] = keywordDensity(text, ignoreStop);
  const total = densityTokens(text).length;
  const { num: fmtNum } = useFormat();

  return (
    <>
      <label className="form-label" htmlFor="t">
        Paste content
      </label>
      <textarea id="t" className="tool-textarea" placeholder="Paste blog post, article or page text..." value={text} onChange={(e) => setText(e.target.value)} />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 8 }}>
        <input type="checkbox" id="stopwords" checked={ignoreStop} onChange={(e) => setIgnoreStop(e.target.checked)} /> Ignore stop words (the, and, of...)
      </label>
      <p className="text-muted mt-2" id="total" style={{ fontSize: 13 }}>
        {fmtNum(total)} {total === 1 ? "word" : "words"} in total. Density = occurrences / total words x 100 (stop words are counted in the total either way). Phrases listed occur at least twice.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 24 }}>
        <div>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>Top 1-word</h2>
          <List id="w1" rows={w1} />
        </div>
        <div>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>Top 2-word</h2>
          <List id="w2" rows={w2} />
        </div>
        <div>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>Top 3-word</h2>
          <List id="w3" rows={w3} />
        </div>
      </div>
    </>
  );
}
