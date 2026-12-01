"use client";

import { useState } from "react";
import { CopyButton } from "@/components/controls";
import { DEDUPE_DEFAULTS, removeDuplicateLines, type DedupeOptions } from "@/formulas/text-lines";
import { useFormat } from "@/lib/currency";

const SAMPLE = "apple\nbanana\nApple\ncherry\nbanana\n  cherry\ndate";

type Flag = "caseInsensitive" | "trim" | "ignoreEmpty";

const FLAGS: [Flag, string][] = [
  ["caseInsensitive", "Ignore case"],
  ["trim", "Trim spaces before comparing"],
  ["ignoreEmpty", "Keep all blank lines"],
];

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState(SAMPLE);
  const [opts, setOpts] = useState<DedupeOptions>(DEDUPE_DEFAULTS);
  const r = removeDuplicateLines(text, opts);

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="t">Input</label>
          <textarea id="t" className="tool-textarea" placeholder="Paste a list, one item per line..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">Unique lines</label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => r.output} />
            <textarea id="out" className="tool-output" readOnly value={r.output} />
          </div>
        </div>
      </div>
      <div className="tool-actions" role="group" aria-label="Which copy to keep">
        {(["first", "last"] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={"tool-action-btn" + (opts.keep === k ? " active" : "")}
            data-keep={k}
            aria-pressed={opts.keep === k}
            onClick={() => setOpts({ ...opts, keep: k })}
          >
            Keep {k} occurrence
          </button>
        ))}
      </div>
      <div className="tool-actions">
        {FLAGS.map(([k, label]) => (
          <label key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" id={k} checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} /> {label}
          </label>
        ))}
      </div>
      <div className="tool-stats">
        <div className="tool-stat"><div className="num" id="before">{fmtNum(r.before)}</div><div className="lbl">Lines before</div></div>
        <div className="tool-stat"><div className="num" id="after">{fmtNum(r.after)}</div><div className="lbl">Lines after</div></div>
        <div className="tool-stat"><div className="num" id="removed">{fmtNum(r.removed)}</div><div className="lbl">Duplicates removed</div></div>
        <div className="tool-stat"><div className="num" id="repeated">{fmtNum(r.repeated)}</div><div className="lbl">Repeated lines</div></div>
      </div>
    </>
  );
}
