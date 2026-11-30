"use client";

import { useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { countProblem, MAX_ITEMS, randomNames } from "@/formulas/generators";
import { RefreshCw } from "lucide-react";

const GENDERS = [
  { value: "any", label: "Any" },
  { value: "m", label: "Male" },
  { value: "f", label: "Female" },
];
const FORMATS = [
  { value: "full", label: "First Last" },
  { value: "lf", label: "Last, First" },
  { value: "initial", label: "F. Last" },
];

export default function Calculator() {
  const [gender, setGender] = useState("any");
  const [count, setCount] = useState("10");
  const [format, setFormat] = useState("full");
  // Generated after mount so pre-rendered markup is stable.
  const [out, setOut] = useState("");
  const problem = countProblem(count, "names");
  // Invalid counts show a notice and leave the previous names in place.
  const gen = (g: string, c: string, f: string) => {
    if (!countProblem(c, "names")) setOut(randomNames(g, c, f));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random first batch, client only
    setOut(randomNames("any", "10", "full"));
  }, []);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, maxWidth: 600 }}>
        <div>
          <label className="form-label" htmlFor="gender">
            Gender
          </label>
          <Select
            id="gender"
            value={gender}
            onChange={(v) => {
              setGender(v);
              gen(v, count, format);
            }}
            options={GENDERS}
            ariaLabel="Gender"
            searchable={false}
          />
        </div>
        <div>
          <label className="form-label" htmlFor="count">
            How many
          </label>
          <div className="input-wrap">
            <input
              type="number"
              id="count"
              value={count}
              min={1}
              max={MAX_ITEMS}
              onChange={(e) => {
                setCount(e.target.value);
                gen(gender, e.target.value, format);
              }}
            />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="format">
            Format
          </label>
          <Select
            id="format"
            value={format}
            onChange={(v) => {
              setFormat(v);
              gen(gender, count, v);
            }}
            options={FORMATS}
            ariaLabel="Format"
            searchable={false}
          />
        </div>
      </div>
      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <div style={{ marginTop: 14, textAlign: "center" }}>
        <button type="button" className="btn btn-primary" id="gen" disabled={!!problem} onClick={() => gen(gender, count, format)}>
          <RefreshCw size={16} aria-hidden="true" /> Generate
        </button>
      </div>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out} />
        <textarea id="out" className="tool-output" readOnly value={out} aria-label="Generated names" />
      </div>
    </>
  );
}
