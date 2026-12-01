"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Notice } from "@/components/notice";
import { collapseUnchanged, compareTexts, COMPARE_DEFAULTS, type CompareOptions, type DisplayRow, type WordPart } from "@/formulas/diff";
import { useFormat } from "@/lib/currency";

const LEFT = "Dear team,\nThe meeting is on Monday at 10am.\nPlease bring the quarterly report.\nThanks,\nSam";
const RIGHT = "Dear team,\nThe meeting is on Tuesday at 10am.\nPlease bring the quarterly report and your laptop.\nLunch will be provided.\nThanks,\nSam";

type Flag = "words" | "ignoreCase" | "ignoreWhitespace";

const FLAGS: [Flag, string][] = [
  ["words", "Highlight changed words"],
  ["ignoreCase", "Ignore case"],
  ["ignoreWhitespace", "Ignore whitespace"],
];

// Inline styles built from the site's color tokens (no diff classes in globals.css yet).
const BOX: CSSProperties = {
  border: "1.5px solid var(--border)",
  borderRadius: "var(--radius)",
  background: "var(--bg)",
  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
  fontSize: 13,
  lineHeight: 1.5,
  maxHeight: 560,
  overflow: "auto",
};
const ROW: CSSProperties = { display: "grid", gridTemplateColumns: "3.5em 3.5em 1.5em 1fr", alignItems: "start" };
const NUM: CSSProperties = { color: "var(--text-muted)", textAlign: "right", paddingRight: 8, userSelect: "none", fontVariantNumeric: "tabular-nums" };
const TEXT: CSSProperties = { whiteSpace: "pre-wrap", wordBreak: "break-word", paddingRight: 10, minHeight: "1.5em" };
const ROW_BG = { equal: "transparent", insert: "var(--success-light)", delete: "var(--danger-light)" };
const SIGN = { equal: " ", insert: "+", delete: "-" };
const SIGN_COLOR = { equal: "var(--text-muted)", insert: "var(--success)", delete: "var(--danger)" };
const WORD: Record<"insert" | "delete", CSSProperties> = {
  insert: { background: "rgba(16, 185, 129, 0.35)", borderRadius: 3, textDecoration: "none" },
  delete: { background: "rgba(239, 68, 68, 0.3)", borderRadius: 3, textDecoration: "line-through" },
};

function Parts({ parts }: { parts: WordPart[] }) {
  return (
    <>
      {parts.map((p, i) =>
        p.type === "equal" ? (
          p.text
        ) : p.type === "insert" ? (
          <ins key={i} style={WORD.insert}>
            {p.text}
          </ins>
        ) : (
          <del key={i} style={WORD.delete}>
            {p.text}
          </del>
        ),
      )}
    </>
  );
}

function Row({ row }: { row: DisplayRow }) {
  const { num: fmtNum } = useFormat();
  if (row.type === "skip") {
    return (
      <div className="diff-skip" style={{ padding: "4px 10px", background: "var(--surface-1)", color: "var(--text-muted)", textAlign: "center", fontFamily: "inherit" }}>
        {fmtNum(row.count)} unchanged {row.count === 1 ? "line" : "lines"}
      </div>
    );
  }
  return (
    <div className={"diff-row diff-" + row.type} data-type={row.type} style={{ ...ROW, background: ROW_BG[row.type] }}>
      <span style={NUM}>{row.aNo ?? ""}</span>
      <span style={NUM}>{row.bNo ?? ""}</span>
      <span style={{ color: SIGN_COLOR[row.type], fontWeight: 700 }} aria-hidden="true">
        {SIGN[row.type]}
      </span>
      <span style={TEXT}>
        <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          {row.type === "insert" ? "Added: " : row.type === "delete" ? "Removed: " : ""}
        </span>
        {row.parts ? <Parts parts={row.parts} /> : row.text}
      </span>
    </div>
  );
}

export default function Calculator() {
  const { num: fmtNum } = useFormat();
  const [left, setLeft] = useState(LEFT);
  const [right, setRight] = useState(RIGHT);
  const [opts, setOpts] = useState<CompareOptions>(COMPARE_DEFAULTS);
  const [hide, setHide] = useState(false);
  const r = useMemo(() => compareTexts(left, right, opts), [left, right, opts]);
  const rows: DisplayRow[] = hide ? collapseUnchanged(r.rows) : r.rows;
  const empty = left === "" && right === "";

  return (
    <>
      <div className="tool-grid">
        <div>
          <label className="form-label" htmlFor="a">Original text</label>
          <textarea id="a" className="tool-textarea" placeholder="Paste the original version..." value={left} onChange={(e) => setLeft(e.target.value)} spellCheck={false} />
        </div>
        <div>
          <label className="form-label" htmlFor="b">Changed text</label>
          <textarea id="b" className="tool-textarea" placeholder="Paste the changed version..." value={right} onChange={(e) => setRight(e.target.value)} spellCheck={false} />
        </div>
      </div>
      <div className="tool-actions">
        {FLAGS.map(([k, label]) => (
          <label key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" id={k} checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} /> {label}
          </label>
        ))}
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" id="hide" checked={hide} onChange={(e) => setHide(e.target.checked)} /> Hide unchanged lines
        </label>
      </div>

      <div className="tool-stats">
        <div className="tool-stat"><div className="num" id="added" style={{ color: "var(--success)" }}>{fmtNum(r.added)}</div><div className="lbl">Lines added</div></div>
        <div className="tool-stat"><div className="num" id="removed" style={{ color: "var(--danger)" }}>{fmtNum(r.removed)}</div><div className="lbl">Lines removed</div></div>
        <div className="tool-stat"><div className="num" id="unchanged">{fmtNum(r.unchanged)}</div><div className="lbl">Unchanged</div></div>
        {opts.words && (
          <>
            <div className="tool-stat"><div className="num" id="words-added" style={{ color: "var(--success)" }}>{fmtNum(r.wordsAdded)}</div><div className="lbl">Words added</div></div>
            <div className="tool-stat"><div className="num" id="words-removed" style={{ color: "var(--danger)" }}>{fmtNum(r.wordsRemoved)}</div><div className="lbl">Words removed</div></div>
          </>
        )}
      </div>

      <div className="mt-3" id="status">
        {empty ? (
          <Notice tone="info">Paste two versions of a text above to see what changed.</Notice>
        ) : r.identical ? (
          <Notice tone="success">
            The texts are identical{opts.ignoreCase || opts.ignoreWhitespace ? " with the selected options" : ""}.
            {r.trailingNewlineDiffers ? " Only the final line break differs." : ""}
          </Notice>
        ) : r.trailingNewlineDiffers ? (
          <Notice tone="info">One text ends with a line break and the other does not.</Notice>
        ) : null}
      </div>

      {!empty && !r.identical && (
        <div className="mt-2">
          <label className="form-label">Differences</label>
          <div id="diff" style={BOX} role="region" aria-label="Differences">
            {rows.map((row, i) => (
              <Row key={i} row={row} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
