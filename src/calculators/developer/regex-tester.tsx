"use client";

import { useState } from "react";
import { flagString, MAX_MATCHES, runRegex, type RegexFlags } from "@/formulas/text-tools";
import { Notice } from "@/components/notice";

const SLASH = { fontFamily: "monospace", fontSize: 18, color: "var(--text-muted)" } as const;

const FLAGS: [keyof RegexFlags, string][] = [
  ["g", "global"],
  ["i", "ignore case"],
  ["m", "multiline"],
  ["s", "dotall"],
  ["u", "unicode"],
];

export default function Calculator() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w+\\b");
  const [text, setText] = useState("Contact us at hello@example.com or support@example.org for help.\nAlso try info@anywhere.com");
  const [flags, setFlags] = useState<RegexFlags>({ g: true, i: false, m: false, s: false, u: false });
  const r = runRegex(pattern, text, flagString(flags));

  // The old page built this as an HTML string with escaped user text; React
  // text nodes give the same result without innerHTML.
  let result;
  if (r.kind === "error") result = <span style={{ color: "var(--danger)" }}>{r.message}</span>;
  else if (r.kind === "plain") result = r.text;
  else
    result = r.segments.map((s, i) =>
      s.hit ? (
        <span key={i} className="highlight">
          {s.text}
        </span>
      ) : (
        s.text
      ),
    );

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8, alignItems: "center" }}>
        <span style={SLASH}>/</span>
        <input
          type="text"
          id="pattern"
          className="regex-input"
          placeholder="Enter regex pattern..."
          aria-label="Regex pattern"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
        />
        <span style={SLASH}>/</span>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
        {FLAGS.map(([k, label]) => (
          <label key={k} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" id={k} checked={flags[k]} onChange={(e) => setFlags((f) => ({ ...f, [k]: e.target.checked }))} /> {k}{" "}
            <span className="text-muted">({label})</span>
          </label>
        ))}
      </div>

      <label className="form-label mt-3" htmlFor="text">
        Test text
      </label>
      <textarea id="text" className="tool-textarea" style={{ fontFamily: "ui-monospace,monospace" }} value={text} onChange={(e) => setText(e.target.value)} />

      <div className="mt-3">
        <label className="form-label">
          Result{" "}
          <span id="cnt" className="text-muted" style={{ fontWeight: 400, fontSize: 13 }}>
            {r.kind === "error" ? "" : r.count}
          </span>
        </label>
        <div className="test-area" id="result">
          {result}
        </div>
      </div>

      {r.kind === "matches" && r.capped && (
        <div className="mt-2">
          <Notice tone="warning" id="capped">
            Showing the first {MAX_MATCHES.toLocaleString("en-US")} matches only. Narrow the pattern or the text to see the rest.
          </Notice>
        </div>
      )}
      <p className="text-muted mt-2" id="backtrackNote" style={{ fontSize: 13 }}>
        Patterns with nested repeats such as (a+)+ or (.*)* can take exponentially long on text that almost matches, which can freeze this
        tab. The regex runs in your browser, so if the page stops responding, close the tab and simplify the pattern.
      </p>

      <div id="groups" className="mt-3">
        {r.kind === "matches" && r.groups && (
          <>
            <strong>Groups (first match):</strong>
            <ul style={{ marginTop: 8, marginLeft: 20, fontFamily: "monospace", fontSize: 13 }}>
              {r.groups.map((g, i) => (
                <li key={i}>
                  ${i + 1}: {g}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
