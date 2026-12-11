"use client";

import { useState, type ReactNode } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { holdingPeriodProblem, roi } from "@/formulas/business";

/** A plain number input (no slider), as on the static page. */
function Field({
  id,
  label,
  value,
  onChange,
  money,
  suffix,
  min = 0,
  step,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  money?: boolean;
  suffix?: ReactNode;
  min?: number;
  step?: number;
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
        <input type="number" id={id} value={value} min={min} step={step} onChange={(e) => onChange(e.target.value)} />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [cost, setCost] = useState("10000");
  const [final, setFinal] = useState("15000");
  const [years, setYears] = useState("3");

  const c = num(cost);
  // An empty, zero or negative holding period shows a notice and no CAGR.
  // (The old page silently used 1 year for empty or 0.)
  const yearsProblem = holdingPeriodProblem(years);
  const r = roi(c, num(final), num(years));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <Field id="cost" label="Initial investment" value={cost} onChange={setCost} money />
        <Field id="final" label="Final value" value={final} onChange={setFinal} money />
        <Field id="years" label="Holding period (years)" value={years} onChange={setYears} min={0.1} step={0.1} suffix="Yr" />
        {yearsProblem && (
          <Notice tone="warning" id="years-notice">
            {yearsProblem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">ROI</div>
          <div className="value" id="roi">
            {r.roi.toFixed(2) + "%"}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            // Net gain in purple, as its legend dot; the rest of the slice is what you invested (grey).
            { value: Math.max(r.gain, 0), color: "#5738F5", label: "Net gain" },
            { value: c, color: "#D4D4D8", label: "Amount invested" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Net gain</div>
            <div className="value" id="gain">
              <Money value={r.gain} decimals={2} />
            </div>
          </div>
          <div className="result-row">
            <div className="key">Annualized (CAGR)</div>
            <div className="value" id="cagr">
              {yearsProblem ? "-" : r.cagr.toFixed(2) + "%"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Multiplier</div>
            <div className="value" id="mult">
              {r.multiplier.toFixed(2) + "×"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
