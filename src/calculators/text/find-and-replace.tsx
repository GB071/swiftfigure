"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { Notice } from "@/components/notice";
import { FIND_DEFAULTS, findReplace, findSegments, type FindOptions } from "@/formulas/text-lines";
import { useFormat } from "@/lib/currency";

const SAMPLE = "The cat sat on the mat.\nCats are curious; the cat next door is called Tom.";

type Flag = "matchCase" | "wholeWord" | "regex";

const FLAGS: [Flag, string][] = [
  ["matchCase", "Match case"],
  ["wholeWord", "Whole words only"],
  ["regex", "Regular expression"],
];

const FIELD = { textAlign: "left", padding: 14, fontFamily: "ui-monospace, monospace" } as const;

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState(SAMPLE);
  const [find, setFind] = useState("cat");
  const [rep, setRep] = useState("dog");
  const [opts, setOpts] = useState<FindOptions>(FIND_DEFAULTS);
  const r = findReplace(text, find, rep, opts);
  const output = r.kind === "error" ? "" : r.output;
  const seg = r.kind === "ok" ? findSegments(text, r.regex) : null;

  let status = "";
  if (r.kind === "ok") {
    status = r.count === 0 ? "No matches" : `${fmtNum(r.count)} ${r.count === 1 ? "match" : "matches"}, ${fmtNum(r.replaced)} replaced`;
  }

  return (
    <>
      <div className="tool-grid">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="find">Find</label>
          <div className="input-wrap">
            <input type="text" id="find" value={find} onChange={(e) => setFind(e.target.value)} placeholder={opts.regex ? "Pattern, e.g. (\\w+)@(\\w+)" : "Text to find"} spellCheck={false} autoComplete="off" style={FIELD} />
          </div>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="replace">Replace with</label>
          <div className="input-wrap">
            <input type="text" id="replace" value={rep} onChange={(e) => setRep(e.target.value)} placeholder={opts.regex ? "Use $1, $2 for groups" : "Replacement (may be empty)"} spellCheck={false} autoComplete="off" style={FIELD} />
          </div>
        </div>
      </div>

      <div className="tool-actions">
        {FLAGS.map(([k, label]) => (
          <label key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" id={k} checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} /> {label}
          </label>
        ))}
      </div>
      <div className="tool-actions" role="group" aria-label="How many to replace">
        {([true, false] as const).map((all) => (
          <button
            key={String(all)}
            type="button"
            className={"tool-action-btn" + (opts.all === all ? " active" : "")}
            data-all={String(all)}
            aria-pressed={opts.all === all}
            onClick={() => setOpts({ ...opts, all })}
          >
            {all ? "Replace all" : "Replace first only"}
          </button>
        ))}
      </div>

      {r.kind === "error" && (
        <div className="mt-2">
          <Notice tone="error" id="error">
            <strong>That regular expression is not valid.</strong> {r.message}
          </Notice>
        </div>
      )}

      <div className="tool-grid mt-2">
        <div>
          <label className="form-label" htmlFor="t">Text</label>
          <textarea id="t" className="tool-textarea" placeholder="Paste the text to search..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">Result</label>
          <div className="io-block">
            {r.kind !== "error" && <CopyButton id="copy" className="copy-btn" getText={() => output} />}
            <textarea id="out" className="tool-output" readOnly value={output} />
          </div>
        </div>
      </div>

      <div className="mt-3">
        <label className="form-label">
          Matches{" "}
          <span id="cnt" className="text-muted" style={{ fontWeight: 400, fontSize: 13 }}>
            {status}
          </span>
        </label>
        <div className="test-area" id="preview" aria-live="polite">
          {seg
            ? seg.segments.map((s, i) =>
                s.hit ? (
                  <mark key={i} className="highlight">
                    {s.text}
                  </mark>
                ) : (
                  s.text
                ),
              )
            : text}
        </div>
        {seg?.truncated && <p className="text-muted mt-1" style={{ fontSize: 13 }}>Only the first 5,000 matches are highlighted; all of them are counted and replaced.</p>}
      </div>
    </>
  );
}
