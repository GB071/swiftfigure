"use client";

// Shared two-way unit converter UI (length, weight, temperature): typing in
// either box converts into the other; changing a unit or swapping converts
// from the left box. Not a calculator route itself.

import { useState } from "react";
import { Select, type Option } from "@/components/controls";
import { num } from "@/lib/format";
import { Notice } from "@/components/notice";
import { ArrowLeftRight } from "lucide-react";

export function Converter({
  options,
  convert,
  initial,
  labelFor = true,
  problem,
}: {
  options: Option[];
  convert: (v: number, from: string, to: string) => number;
  initial: { v1: string; u1: string; u2: string };
  /** The length page linked its labels to the inputs; the others did not. */
  labelFor?: boolean;
  /** Why a typed value cannot be converted (e.g. below absolute zero), or null. */
  problem?: (v: number, unit: string) => string | null;
}) {
  const [v1, setV1] = useState(initial.v1);
  const [u1, setU1] = useState(initial.u1);
  const [u2, setU2] = useState(initial.u2);
  // The old page filled the right box on load.
  const [v2, setV2] = useState(() => String(convert(num(initial.v1), initial.u1, initial.u2)));
  const [msg, setMsg] = useState<string | null>(null);

  /** Convert `val` (unit a) into unit b; an invalid value clears the other box and shows a notice. */
  const conv = (val: string, a: string, b: string, set: (v: string) => void) => {
    const p = problem?.(num(val), a) ?? null;
    setMsg(p);
    set(p ? "" : String(convert(num(val), a, b)));
  };
  const fromLeft = (val: string, a: string, b: string) => conv(val, a, b, setV2);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div className="calc-form">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor={labelFor ? "v1" : undefined}>
              From
            </label>
            <div className="input-wrap">
              <input
                type="number"
                id="v1"
                value={v1}
                aria-label="From value"
                step="any"
                onChange={(e) => {
                  setV1(e.target.value);
                  fromLeft(e.target.value, u1, u2);
                }}
              />
            </div>
            <div className="mt-2">
              <Select
                id="u1"
                value={u1}
                options={options}
                ariaLabel="From unit"
                onChange={(u) => {
                  setU1(u);
                  fromLeft(v1, u, u2);
                }}
              />
            </div>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor={labelFor ? "v2" : undefined}>
              To
            </label>
            <div className="input-wrap">
              <input
                type="number"
                id="v2"
                value={v2}
                aria-label="To value"
                step="any"
                onChange={(e) => {
                  setV2(e.target.value);
                  conv(e.target.value, u2, u1, setV1);
                }}
              />
            </div>
            <div className="mt-2">
              <Select
                id="u2"
                value={u2}
                options={options}
                ariaLabel="To unit"
                onChange={(u) => {
                  setU2(u);
                  fromLeft(v1, u1, u);
                }}
              />
            </div>
          </div>
        </div>
        <button
          className="btn btn-outline mt-2"
          id="swap"
          type="button"
          onClick={() => {
            setU1(u2);
            setU2(u1);
            fromLeft(v1, u2, u1);
          }}
        >
          <ArrowLeftRight size={16} aria-hidden="true" /> Swap
        </button>
        {msg && (
          <div className="mt-2">
            <Notice tone="warning" id="convert-notice">
              {msg}
            </Notice>
          </div>
        )}
      </div>
    </div>
  );
}
