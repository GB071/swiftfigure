"use client";

// Small markup helpers for the health and math calculators: the plain
// labelled number input the static pages use (no slider), and the gender
// select. Not a calculator; no route imports this file directly.

import { useState, type ReactNode } from "react";
import { Select } from "@/components/controls";

export function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  suffixId,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  suffix?: ReactNode;
  suffixId?: string;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <input type="number" id={id} value={value} min={min} max={max} step={step} onChange={(e) => onChange(e.target.value)} />
        {suffix != null && (
          <span className="suffix" id={suffixId}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function GenderSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor="gender">
        Gender
      </label>
      <Select
        id="gender"
        value={value}
        onChange={onChange}
        options={[
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
        ]}
      />
    </div>
  );
}

/**
 * The static date tools returned early on invalid input and left the last
 * results on screen. This keeps the last non-null value to match.
 */
export function useLastValid<T>(value: T | null): T | null {
  // Values are fresh objects each render, so compare by serialized content
  // to avoid updating state (and re-rendering) when nothing changed.
  const [last, setLast] = useState<{ key: string; value: T } | null>(null);
  if (value !== null) {
    const key = JSON.stringify(value);
    if (!last || last.key !== key) setLast({ key, value });
    return value;
  }
  return last ? last.value : null;
}
