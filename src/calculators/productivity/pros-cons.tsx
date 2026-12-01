"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Notice } from "@/components/notice";

type Side = "pro" | "con";
type Item = { text: string; weight: number | string; [k: string]: unknown };
type Data = Record<Side, Item[]>;

// Same key and shape as the old page, so saved lists still load.
const KEY = "proscons_v1";
const DEFAULT_TITLE = "Should I take the new job?";

const total = (list: Item[]) => list.reduce((a, x) => a + (+x.weight || 0), 0);

/** The weight a typed value counts as: a whole number from 1 to 10. */
const weightOf = (raw: string) => Math.max(1, Math.min(10, Math.round(+raw) || 1));

/** Verdict text and colour. With no items the old page kept the previous colour. */
function verdict(p: number, c: number, prevColor: string | undefined) {
  const d = p - c;
  if (p === 0 && c === 0) return { text: "Add items", color: prevColor };
  if (d > 0) return { text: "Lean YES", color: "var(--success)" };
  if (d < 0) return { text: "Lean NO", color: "var(--danger)" };
  return { text: "Tied", color: "var(--text-muted)" };
}

function save(title: string, data: Data) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ title, data }));
  } catch {
    /* storage unavailable */
  }
}

const ROW = { display: "flex", gap: 6, alignItems: "center", padding: 8, background: "var(--bg-soft)", borderRadius: 8, marginBottom: 6 } as const;
const WEIGHT = { width: 50, padding: 4, border: "1px solid var(--border)", borderRadius: 4, fontSize: 13, textAlign: "center" } as const;
const RM = { background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: 4 } as const;

export default function Calculator() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [data, setData] = useState<Data>({ pro: [], con: [] });
  const [draft, setDraft] = useState<Record<Side, string>>({ pro: "", con: "" });
  const [color, setColor] = useState<string | undefined>(undefined);
  // Shown while a typed weight is outside 1-10 or not whole; the field is
  // corrected to the counted weight when it loses focus.
  const [weightNote, setWeightNote] = useState<string | null>(null);
  // Bumped whenever the old page rebuilt the lists (add, remove, load), so
  // weight inputs reset to the stored values exactly when they did there.
  const [build, setBuild] = useState(0);

  const p = total(data.pro);
  const c = total(data.con);
  const d = p - c;
  const v = verdict(p, c, color);
  if (v.color !== color) setColor(v.color);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      /* eslint-disable react-hooks/set-state-in-effect -- saved data is only readable after mount */
      if (s.title) setTitle(s.title);
      // The old page took any saved `data` and stopped with an error if it
      // lacked either list; skip such data instead.
      if (s.data && Array.isArray(s.data.pro) && Array.isArray(s.data.con)) {
        setData(s.data);
        setBuild((b) => b + 1);
      }
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      /* unreadable: start empty */
    }
  }, []);

  const add = (t: Side) => {
    const val = draft[t].trim();
    if (!val) return;
    const next = { ...data, [t]: [...data[t], { text: val, weight: 5 }] };
    setData(next);
    setDraft((o) => ({ ...o, [t]: "" }));
    setBuild((b) => b + 1);
    save(title, next);
  };
  const remove = (t: Side, i: number) => {
    const next = { ...data, [t]: data[t].filter((_, j) => j !== i) };
    setData(next);
    setBuild((b) => b + 1);
    save(title, next);
  };
  const reweigh = (t: Side, i: number, raw: string) => {
    const w = weightOf(raw);
    setWeightNote(String(w) === raw.trim() ? null : `Weights are whole numbers from 1 to 10, so this one counts as ${w}.`);
    const next = { ...data, [t]: data[t].map((it, j) => (j === i ? { ...it, weight: w } : it)) };
    setData(next);
    save(title, next);
  };
  const onKey = (t: Side) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") add(t);
  };

  const column = (t: Side, heading: string, colour: string, inputId: string, placeholder: string) => (
    <div>
      <h2 style={{ color: colour, fontSize: 20, marginBottom: 12 }}>{heading}</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <div className="input-wrap" style={{ flex: 1 }}>
          <input
            type="text"
            id={inputId}
            placeholder={placeholder}
            aria-label={placeholder}
            value={draft[t]}
            onChange={(e) => {
              const val = e.target.value;
              setDraft((o) => ({ ...o, [t]: val }));
            }}
            onKeyDown={onKey(t)}
            style={{ textAlign: "left", padding: 10, fontSize: 14 }}
          />
        </div>
        <button type="button" className="btn btn-primary" data-add={t} onClick={() => add(t)} aria-label={t === "pro" ? "Add pro" : "Add con"}>
          +
        </button>
      </div>
      <div id={t + "List"}>
        {data[t].map((it, i) => (
          <div key={build + ":" + i} style={ROW}>
            <div style={{ flex: 1, fontSize: 14 }}>{it.text}</div>
            <input
              type="number"
              min={1}
              max={10}
              defaultValue={String(it.weight)}
              data-t={t}
              data-i={i}
              data-act="weight"
              aria-label="Weight"
              onChange={(e) => reweigh(t, i, e.target.value)}
              onBlur={(e) => {
                e.target.value = String(weightOf(e.target.value));
                setWeightNote(null);
              }}
              style={WEIGHT}
            />
            <button type="button" data-t={t} data-i={i} data-act="rm" aria-label="Remove" onClick={() => remove(t, i)} style={RM}>
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="form-group" style={{ maxWidth: 560 }}>
        <label className="form-label" htmlFor="title">
          Decision
        </label>
        <div className="input-wrap">
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              save(e.target.value, data);
            }}
            style={{ textAlign: "left", padding: 14, fontSize: 16 }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {column("pro", "Pros", "var(--success)", "newPro", "Add a pro...")}
        {column("con", "Cons", "var(--danger)", "newCon", "Add a con...")}
      </div>

      {weightNote && (
        <Notice tone="info" id="weight-notice">
          {weightNote}
        </Notice>
      )}
      <aside className="calc-result mt-3">
        <div className="result-summary">
          <div className="label">Verdict</div>
          <div className="value" id="verdict" style={{ color: v.color }}>
            {v.text}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row">
            <div className="key">Pros total</div>
            <div className="value text-success" id="proTotal">
              {p}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Cons total</div>
            <div className="value text-danger" id="conTotal">
              {c}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Difference</div>
            <div className="value" id="diff">
              {(d > 0 ? "+" : "") + d}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
