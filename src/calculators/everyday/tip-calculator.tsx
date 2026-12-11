"use client";

import { useState, type ReactNode } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { splitPeople, tipSplit } from "@/formulas/business";

/** A plain number input (no slider), as on the static page. */
function Field({
  id,
  label,
  value,
  onChange,
  money,
  suffix,
  min = 0,
  max,
  step,
  children,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  money?: boolean;
  suffix?: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  children?: ReactNode;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        {money && (
          <span className="prefix">
            <CurrencySymbol />
          </span>
        )}
        <input type="number" id={id} value={value} min={min} max={max} step={step} onChange={(e) => onChange(e.target.value)} />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
      {children}
    </div>
  );
}

const PRESETS = ["10", "15", "18", "20", "25"];

export default function Calculator() {
  const [bill, setBill] = useState("50");
  const [tipPct, setTipPct] = useState("15");
  const [people, setPeople] = useState("2");
  // The highlighted preset only changes on a preset click, as on the old page.
  const [preset, setPreset] = useState("15");

  const b = num(bill);
  // Fewer than 1 person (or empty) counts as 1; a typed value below 1 says so.
  const n = splitPeople(num(people));
  const clamped = people.trim() !== "" && num(people) < 1;
  const { tip, total, each } = tipSplit(b, num(tipPct), n);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <Field id="bill" label="Bill amount" value={bill} onChange={setBill} money step={0.01} />
        <Field id="tipPct" label="Tip %" value={tipPct} onChange={setTipPct} max={100} step={1} suffix="%">
          <div className="tool-actions mt-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={"tool-action-btn" + (p === preset ? " active" : "")}
                data-tip={p}
                onClick={() => {
                  setTipPct(p);
                  setPreset(p);
                }}
              >
                {p}%
              </button>
            ))}
          </div>
        </Field>
        <Field id="people" label="Split between" value={people} onChange={setPeople} min={1} max={100} suffix="people" />
        {clamped && (
          <Notice tone="info" id="people-notice">
            Split between at least 1 person. Showing the total for 1 person.
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Total per person</div>
          <div className="value" id="perPerson">
            <Money value={each} decimals={2} />
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: b, color: "#5738F5", label: "Bill" },
            { value: Math.max(tip, 0), color: "#00B386", label: "Tip" }, // green, as the "Tip" legend dot
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Bill</div>
            <div className="value" id="billR">
              <Money value={b} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Tip</div>
            <div className="value" id="tip">
              <Money value={tip} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total</div>
            <div className="value" id="total">
              <Money value={total} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
