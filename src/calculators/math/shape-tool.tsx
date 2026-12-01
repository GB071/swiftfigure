"use client";

// Shared UI for the area and volume calculators (shape buttons, one number
// input per dimension, result). Not a calculator route itself.

import { useState } from "react";
import { num } from "@/lib/format";
import { Notice } from "@/components/notice";
import type { Shape } from "@/formulas/geometry";

export function ShapeTool({ shapes, labels, initial, title }: { shapes: Record<string, Shape>; labels: [string, string][]; initial: string; title: string }) {
  const [current, setCurrent] = useState(initial);
  // Every field starts at 1 and resets when a shape button is pressed.
  const [vals, setVals] = useState<Record<string, string>>({});
  const s = shapes[current];
  const v: Record<string, number> = {};
  for (const [id] of s.fields) v[id] = num(vals[id] ?? "1");
  // A length or area cannot be negative; show a notice rather than a result.
  const negative = s.fields.filter(([id]) => v[id] < 0).map(([, label]) => label);

  return (
    <>
      <div className="tool-actions">
        {labels.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={"tool-action-btn" + (key === current ? " active" : "")}
            data-s={key}
            onClick={() => {
              setCurrent(key);
              setVals({});
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="fields" className="calc-form mt-3">
        {s.fields.map(([id, label]) => (
          <div className="form-group" key={current + id}>
            <label className="form-label" htmlFor={id}>
              {label}
            </label>
            <div className="input-wrap">
              <input
                type="number"
                id={id}
                value={vals[id] ?? "1"}
                min={0}
                step="any"
                onChange={(e) => setVals((o) => ({ ...o, [id]: e.target.value }))}
              />
            </div>
          </div>
        ))}
      </div>
      {negative.length > 0 && (
        <Notice tone="warning" id="shape-notice">
          {negative.join(" and ") + " cannot be negative. Enter 0 or more."}
        </Notice>
      )}
      <aside className="calc-result mt-3">
        <div className="result-summary">
          <div className="label" id="formulaLbl">
            {title + " = " + s.formula}
          </div>
          <div className="value" id="result">
            {negative.length ? "-" : s.calc(v).toFixed(4)}
          </div>
        </div>
      </aside>
    </>
  );
}
