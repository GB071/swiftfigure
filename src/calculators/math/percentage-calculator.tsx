"use client";

import { useState, type ReactNode } from "react";
import { num } from "@/lib/format";
import { decreaseBy, fmtPct, increaseBy, percentChange, percentOf, whatPercent } from "@/formulas/percentage";

const H2_FIRST = { fontSize: 18, fontWeight: 700, marginBottom: 16 } as const;
const H2 = { ...H2_FIRST, paddingTop: 24, borderTop: "1px solid var(--border-soft)" } as const;

function Row({
  title,
  first,
  ids,
  labels,
  defaults,
  suffixes,
  fn,
  after,
}: {
  title: string;
  first?: boolean;
  ids: [string, string, string];
  labels: [string, string];
  defaults: [string, string];
  suffixes: [ReactNode, ReactNode];
  fn: (x: number, y: number) => number;
  after?: string;
}) {
  const [a, setA] = useState(defaults[0]);
  const [b, setB] = useState(defaults[1]);
  const field = (id: string, label: string, value: string, set: (v: string) => void, suffix: ReactNode) => (
    <div className="form-group" style={{ margin: 0 }}>
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <input type="number" id={id} value={value} onChange={(e) => set(e.target.value)} />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
    </div>
  );
  return (
    <>
      <h2 style={first ? H2_FIRST : H2}>{title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 12, alignItems: "end", marginBottom: 24 }}>
        {field(ids[0], labels[0], a, setA, suffixes[0])}
        {field(ids[1], labels[1], b, setB, suffixes[1])}
        <div style={{ fontWeight: 700, fontSize: 18, paddingBottom: 14 }}>
          {"= "}
          <span id={ids[2]} style={{ color: "var(--primary)" }}>
            {fmtPct(fn(num(a), num(b)))}
          </span>
          {after}
        </div>
      </div>
    </>
  );
}

export default function Calculator() {
  return (
    <div className="calc-form" style={{ maxWidth: 720, margin: "0 auto" }}>
      <Row first title="What is X% of Y?" ids={["p1a", "p1b", "p1r"]} labels={["Percentage", "Of"]} defaults={["15", "200"]} suffixes={["%", null]} fn={percentOf} />
      <Row title="X is what % of Y?" ids={["p2a", "p2b", "p2r"]} labels={["Number", "Of total"]} defaults={["50", "200"]} suffixes={[null, null]} fn={whatPercent} after="%" />
      <Row title="Percentage change (X to Y)" ids={["p3a", "p3b", "p3r"]} labels={["From", "To"]} defaults={["100", "150"]} suffixes={[null, null]} fn={percentChange} after="%" />
      <Row title="Increase X by Y%" ids={["p4a", "p4b", "p4r"]} labels={["Value", "Increase by"]} defaults={["500", "20"]} suffixes={[null, "%"]} fn={increaseBy} />
      <Row title="Decrease X by Y%" ids={["p5a", "p5b", "p5r"]} labels={["Value", "Decrease by"]} defaults={["500", "20"]} suffixes={[null, "%"]} fn={decreaseBy} />
    </div>
  );
}
