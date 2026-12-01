"use client";

import { useState } from "react";
import { charCount, meter } from "@/formulas/text";
import { useFormat } from "@/lib/currency";

const METERS: [string, string, number][] = [
  ["tweet", "Tweet (280)", 280],
  ["sms", "SMS (160)", 160],
  ["meta", "Meta description (160)", 160],
  ["title", "Meta title (60)", 60],
];

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState("");
  const c = charCount(text);

  return (
    <>
      <textarea
        id="t"
        className="tool-textarea"
        placeholder="Type or paste text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="tool-stats">
        <div className="tool-stat"><div className="num" id="chars">{fmtNum(c.chars)}</div><div className="lbl">Total chars</div></div>
        <div className="tool-stat"><div className="num" id="ns">{fmtNum(c.noSpaces)}</div><div className="lbl">No spaces</div></div>
        <div className="tool-stat"><div className="num" id="bytes">{fmtNum(c.bytes)}</div><div className="lbl">UTF-8 bytes</div></div>
        <div className="tool-stat"><div className="num" id="words">{fmtNum(c.words)}</div><div className="lbl">Words</div></div>
      </div>
      <div style={{ marginTop: 24, display: "grid", gap: 14 }}>
        {METERS.map(([id, label, max]) => {
          const m = meter(c.chars, max);
          return (
            <div key={id}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span>{label}</span>
                <span id={id + "N"}>{m.label}</span>
              </div>
              <div className="tool-meter">
                <div className="tool-meter-fill" id={id} style={{ width: m.pct + "%", background: m.background }} />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
