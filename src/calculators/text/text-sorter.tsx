"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/controls";
import { SORT_DEFAULTS, sortLines, type SortMode, type SortOptions } from "@/formulas/text-lines";
import { useFormat } from "@/lib/currency";

const SAMPLE = "item 10\nBanana\nitem 2\napple\nCherry\nitem 1";

const MODES: [SortMode, string][] = [
  ["az", "A to Z"],
  ["za", "Z to A"],
  ["natural", "Natural (1, 2, 10)"],
  ["length", "Shortest first"],
  ["lengthDesc", "Longest first"],
  ["reverse", "Reverse order"],
  ["shuffle", "Shuffle"],
];

type Flag = keyof SortOptions;

const FLAGS: [Flag, string][] = [
  ["caseSensitive", "Case-sensitive"],
  ["unique", "Remove duplicates"],
  ["removeEmpty", "Remove empty lines"],
];

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [text, setText] = useState(SAMPLE);
  const [mode, setMode] = useState<SortMode>("az");
  const [opts, setOpts] = useState<SortOptions>(SORT_DEFAULTS);
  // Bumped by each Shuffle click so the same input can be shuffled again.
  const [round, setRound] = useState(0);
  const r = useMemo(() => sortLines(text, mode, opts), [text, mode, opts, round]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="t">Input</label>
          <textarea id="t" className="tool-textarea" placeholder="Paste lines to sort, one per line..." value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="out">
            Sorted{" "}
            <span id="cnt" className="text-muted" style={{ fontWeight: 400, fontSize: 13 }}>
              ({fmtNum(r.lines)} {r.lines === 1 ? "line" : "lines"}
              {r.removed ? ", " + fmtNum(r.removed) + " removed" : ""})
            </span>
          </label>
          <div className="io-block">
            <CopyButton id="copy" className="copy-btn" getText={() => r.output} />
            <textarea id="out" className="tool-output" readOnly value={r.output} />
          </div>
        </div>
      </div>
      <div className="tool-actions" role="group" aria-label="Sort order">
        {MODES.map(([m, label]) => (
          <button
            key={m}
            type="button"
            className={"tool-action-btn" + (mode === m ? " active" : "")}
            data-m={m}
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              if (m === "shuffle") setRound((n) => n + 1);
            }}
          >
            {label}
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
    </>
  );
}
