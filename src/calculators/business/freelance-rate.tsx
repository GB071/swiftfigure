"use client";

import { useState, type ReactNode } from "react";
import { CurrencyPicker, CurrencySymbol, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { freelanceRate, taxRateProblem, workTimeProblem } from "@/formulas/business";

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
    </div>
  );
}

export default function Calculator() {
  const [target, setTarget] = useState("80000");
  const [expenses, setExpenses] = useState("6000");
  const [taxPct, setTaxPct] = useState("25");
  const [weeks, setWeeks] = useState("48");
  const [hours, setHours] = useState("25");

  // Weeks and hours fall back to 1 when empty, as on the old page.
  const r = freelanceRate(num(target), num(expenses), num(taxPct), num(weeks) || 1, num(hours) || 1);
  // An unusable tax rate shows a notice and dashes instead of money figures.
  const problem = taxRateProblem(num(taxPct));
  // Negative weeks or hours would give a negative rate: notice and dashes.
  const timeProblem = workTimeProblem(num(weeks), num(hours));
  const money = (v: number, decimals?: number) => (problem || timeProblem ? "-" : <Money value={v} decimals={decimals} />);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <Field id="target" label="Target annual take-home" value={target} onChange={setTarget} money />
        <Field id="expenses" label="Annual business expenses" value={expenses} onChange={setExpenses} money />
        <Field id="taxPct" label="Tax rate" value={taxPct} onChange={setTaxPct} max={60} step={0.5} suffix="%" />
        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
        <Field id="weeks" label="Working weeks/year" value={weeks} onChange={setWeeks} min={1} max={52} suffix="wks" />
        <Field id="hours" label="Billable hours/week" value={hours} onChange={setHours} min={1} max={60} suffix="hrs" />
        {timeProblem && (
          <Notice tone="warning" id="time-problem">
            {timeProblem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Hourly rate to charge</div>
          <div className="value" id="rate">
            {money(r.rate, 2)}
            {problem || timeProblem ? "" : "/h"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Gross annual</div>
            <div className="value" id="gross">
              {money(r.gross, 2)}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total billable hours</div>
            <div className="value" id="bh">
              {timeProblem ? "-" : r.billableHours + " hrs"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Daily rate (8h)</div>
            <div className="value" id="daily">
              {money(r.daily, 2)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Project rate (40h)</div>
            <div className="value" id="proj">
              {money(r.project, 2)}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
