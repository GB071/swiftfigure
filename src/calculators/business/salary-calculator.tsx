"use client";

import { useState, type ReactNode } from "react";
import { CurrencyPicker, CurrencySymbol, Money, Select } from "@/components/controls";
import { num } from "@/lib/format";
import { salaryBreakdown } from "@/formulas/business";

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
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  money?: boolean;
  suffix?: ReactNode;
  min?: number;
  max?: number;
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
        <input type="number" id={id} value={value} min={min} max={max} onChange={(e) => onChange(e.target.value)} />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
    </div>
  );
}

const PERIODS = [
  { value: "hour", label: "Per hour" },
  { value: "day", label: "Per day" },
  { value: "week", label: "Per week" },
  { value: "month", label: "Per month" },
  { value: "year", label: "Per year" },
];

export default function Calculator() {
  const [amount, setAmount] = useState("60000");
  const [period, setPeriod] = useState("year");
  const [hours, setHours] = useState("40");
  const [weeks, setWeeks] = useState("52");

  // Empty hours and weeks fall back to 40 and 52, as on the old page.
  const s = salaryBreakdown(num(amount), period, num(hours) || 40, num(weeks) || 52);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <Field id="amount" label="Salary amount" value={amount} onChange={setAmount} money />
        <div className="form-group">
          <label className="form-label" htmlFor="period">
            Pay period
          </label>
          <Select id="period" value={period} onChange={setPeriod} options={PERIODS} ariaLabel="Pay period" searchable={false} />
        </div>
        <Field id="hours" label="Hours per week" value={hours} onChange={setHours} min={1} max={80} suffix="hrs" />
        <Field id="weeks" label="Weeks per year" value={weeks} onChange={setWeeks} min={1} max={52} suffix="wks" />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Annual gross</div>
          <div className="value" id="annual">
            <Money value={s.annual} decimals={2} />
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Per hour</div>
            <div className="value" id="phour">
              <Money value={s.perHour} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Per day (5-day week)</div>
            <div className="value" id="pday">
              <Money value={s.perDay} decimals={2} />
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Per week</div>
            <div className="value" id="pweek">
              <Money value={s.perWeek} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Per month</div>
            <div className="value" id="pmonth">
              <Money value={s.perMonth} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
