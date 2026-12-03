"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/controls";
import { Notice } from "@/components/notice";
import { MAX_RANGE, randomIntegers } from "@/formulas/random";
import { Dices } from "lucide-react";

type Params = { min: string; max: string; count: string; unique: boolean };

const MAX_COUNT = 10000;
const n = (x: number) => x.toLocaleString("en-US");

/** Why these inputs cannot produce numbers, or null when they can. */
function problemWith(q: Params): string | null {
  const min = +q.min;
  const max = +q.max;
  const count = +q.count;
  if (q.min.trim() === "" || q.max.trim() === "" || !Number.isInteger(min) || !Number.isInteger(max)) return "Enter whole numbers for the minimum and maximum.";
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || Math.abs(max - min) + 1 > MAX_RANGE)
    return `That range is too large to draw from exactly. Keep the minimum and maximum between -${n(MAX_RANGE)} and ${n(MAX_RANGE)}, and less than ${n(MAX_RANGE)} apart.`;
  if (!Number.isInteger(count) || count < 1) return "How many numbers? Enter a whole number of 1 or more.";
  if (count > MAX_COUNT) return `You can generate up to ${n(MAX_COUNT)} numbers at a time.`;
  const range = Math.abs(max - min) + 1;
  if (q.unique && count > range)
    return `There are only ${n(range)} different whole numbers in that range, so ${n(count)} unique values are not possible. Widen the range or untick "Unique values only".`;
  return null;
}

export default function Calculator() {
  const [p, setP] = useState<Params>({ min: "1", max: "100", count: "1", unique: false });
  const [out, setOut] = useState("");

  // Regenerates on every input change. Invalid input shows a notice and
  // leaves the last result in place.
  const gen = (q: Params) => {
    if (problemWith(q)) return;
    const r = randomIntegers(+q.min, +q.max, +q.count, q.unique, (a) => crypto.getRandomValues(a));
    if (r) setOut(r.join("\n"));
  };
  const problem = problemWith(p);
  const update = (patch: Partial<Params>) => {
    const q = { ...p, ...patch };
    setP(q);
    gen(q);
  };

  // First result after mount (random output must not be pre-rendered).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    gen(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        <div className="form-group">
          <label className="form-label" htmlFor="min">
            Minimum
          </label>
          <div className="input-wrap">
            <input type="number" id="min" value={p.min} onChange={(e) => update({ min: e.target.value })} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="max">
            Maximum
          </label>
          <div className="input-wrap">
            <input type="number" id="max" value={p.max} onChange={(e) => update({ max: e.target.value })} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="count">
            Count
          </label>
          <div className="input-wrap">
            <input type="number" id="count" value={p.count} min={1} max={1000} onChange={(e) => update({ count: e.target.value })} />
          </div>
        </div>
      </div>
      <div>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" id="unique" checked={p.unique} onChange={(e) => update({ unique: e.target.checked })} /> Unique values only (no repeats)
        </label>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button className="btn btn-primary" id="gen" type="button" disabled={!!problem} onClick={() => gen(p)}>
          <Dices size={16} aria-hidden="true" /> Generate
        </button>
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly value={out} aria-label="Generated numbers" />
      </div>
    </>
  );
}
