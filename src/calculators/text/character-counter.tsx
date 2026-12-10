"use client";

import { useState } from "react";
import { charCount, meter } from "@/formulas/text";
import { smsInfo, xPostLength, X_LIMIT } from "@/formulas/sms-x";
import { useFormat } from "@/lib/currency";

const METERS: [string, string, number][] = [
  ["meta", "Meta description (160)", 160],
  ["title", "Meta title (60)", 60],
];

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState("");
  const c = charCount(text);
  // X weighs some characters double and every link as 23; SMS counts septets
  // or UCS-2 units and splits long messages into parts.
  const x = xPostLength(text);
  const xm = meter(x.length, X_LIMIT);
  const sms = smsInfo(text);
  const smsMax = sms.segments > 1 ? sms.segments * sms.perPart : sms.single;
  const smsBar = { pct: Math.min(100, (sms.units / sms.single) * 100), background: sms.segments > 1 ? "var(--danger)" : sms.units > sms.single * 0.9 ? "var(--warning)" : "var(--primary)" };
  const row = (id: string, label: string, right: string, bar: { pct: number; background: string }, note?: string) => (
    <div key={id}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
        <span>{label}</span>
        <span id={id + "N"}>{right}</span>
      </div>
      <div className="tool-meter">
        <div className="tool-meter-fill" id={id} style={{ width: bar.pct + "%", background: bar.background }} />
      </div>
      {note && (
        <div className="form-hint" id={id + "Note"} style={{ marginTop: 4 }}>
          {note}
        </div>
      )}
    </div>
  );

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
        {row("tweet", "X post (280)", xm.label, xm, x.links ? `Each link counts as 23 characters (${x.links} found).` : undefined)}
        {row(
          "sms",
          `SMS (${sms.encoding}, ${sms.single} per message)`,
          `${sms.units}/${smsMax}`,
          smsBar,
          sms.units === 0
            ? undefined
            : (sms.segments > 1 ? `Sent as ${sms.segments} messages of up to ${sms.perPart}.` : "Fits in one message.") +
                (sms.nonGsm.length ? ` Unicode because of: ${sms.nonGsm.slice(0, 5).join(" ")}${sms.nonGsm.length > 5 ? " ..." : ""}` : ""),
        )}
        {METERS.map(([id, label, max]) => row(id, label, meter(c.chars, max).label, meter(c.chars, max)))}
      </div>
    </>
  );
}
