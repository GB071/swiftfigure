"use client";

import { useState, type ReactNode } from "react";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  HOURS_PER_DAY,
  freelanceRate,
  freelanceSalary,
  freelanceSalaryProblem,
  taxRateProblem,
  workTimeProblem,
  type RateUnit,
} from "@/formulas/business";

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

type Mode = "rate" | "salary";

/** A typed number scaled by `factor`, rounded to 2 decimals; empty stays empty. */
const scale = (v: string, factor: number) => (v === "" ? v : String(Math.round(num(v) * factor * 100) / 100));

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("rate");
  const [target, setTarget] = useState("80000");
  const [expenses, setExpenses] = useState("6000");
  const [taxPct, setTaxPct] = useState("25");
  const [weeks, setWeeks] = useState("48");
  const [hours, setHours] = useState("25");
  // Rate to salary mode.
  const [unit, setUnit] = useState<RateUnit>("day");
  const [rate, setRate] = useState("600");
  const [billable, setBillable] = useState("150");
  const [costs, setCosts] = useState("6000");
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as Mode), options: ["rate", "salary"] },
    target: { value: target, set: setTarget },
    expenses: { value: expenses, set: setExpenses },
    tax: { value: taxPct, set: setTaxPct },
    weeks: { value: weeks, set: setWeeks },
    hours: { value: hours, set: setHours },
    per: { value: unit, set: (v) => setUnit(v as RateUnit), options: ["day", "hour"] },
    rate: { value: rate, set: setRate },
    billable: { value: billable, set: setBillable },
    costs: { value: costs, set: setCosts },
  });

  const tabs = (
    <ModeTabs
      ariaLabel="Calculate"
      value={mode}
      onChange={setMode}
      modes={[
        { value: "rate", label: "Salary to rate" },
        { value: "salary", label: "Rate to salary" },
      ]}
    />
  );
  if (mode === "salary") return <RateToSalary {...{ tabs, unit, setUnit, rate, setRate, billable, setBillable, costs, setCosts }} />;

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
        {tabs}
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

/** Rate to salary: what a day or hourly rate is worth as a yearly salary before tax. */
function RateToSalary({
  tabs,
  unit,
  setUnit,
  rate,
  setRate,
  billable,
  setBillable,
  costs,
  setCosts,
}: {
  tabs: ReactNode;
  unit: RateUnit;
  setUnit: (u: RateUnit) => void;
  rate: string;
  setRate: (v: string) => void;
  billable: string;
  setBillable: (v: string) => void;
  costs: string;
  setCosts: (v: string) => void;
}) {
  // Switching day/hour converts the typed rate and billable time, so the same
  // work is shown in the new unit (a day is 8 hours, as in the other mode).
  const changeUnit = (next: RateUnit) => {
    if (next === unit) return;
    const f = next === "hour" ? HOURS_PER_DAY : 1 / HOURS_PER_DAY;
    setRate(scale(rate, 1 / f));
    setBillable(scale(billable, f));
    setUnit(next);
  };
  const daily = unit === "day";
  const r = freelanceSalary(num(rate), unit, num(billable), num(costs));
  const problem = freelanceSalaryProblem(num(rate), num(billable), num(costs));
  const money = (v: number) => (problem ? "-" : <Money value={v} decimals={2} />);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        {tabs}
        <CurrencyPicker />
        <ModeTabs
          ariaLabel="Rate charged"
          value={unit}
          onChange={changeUnit}
          modes={[
            { value: "day", label: "Day rate" },
            { value: "hour", label: "Hourly rate" },
          ]}
        />
        <Field id="revRate" label={daily ? "Day rate" : "Hourly rate"} value={rate} onChange={setRate} money step={0.01} suffix={daily ? "/day" : "/h"} />
        <Field
          id="revBillable"
          label={daily ? "Billable days/year" : "Billable hours/year"}
          value={billable}
          onChange={setBillable}
          max={daily ? 366 : 8784}
          suffix={daily ? "days" : "hrs"}
        />
        <Field id="revCosts" label="Yearly business costs" value={costs} onChange={setCosts} money />
        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
        {!problem && r.salary < 0 && (
          <Notice tone="info" id="loss">
            Your business costs are more than you bill in a year.
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Equivalent yearly salary (before tax)</div>
          <div className="value" id="salary">
            {money(r.salary)}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Yearly billings</div>
            <div className="value" id="revenue">
              {money(r.revenue)}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Per month (salary / 12)</div>
            <div className="value" id="monthly">
              {money(r.monthly)}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">{daily ? "Hourly rate (8h day)" : "Day rate (8h)"}</div>
            <div className="value" id={daily ? "revHourly" : "revDaily"}>
              {money(daily ? r.hourly : r.daily)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total billable hours</div>
            <div className="value" id="revHours">
              {problem ? "-" : Math.round(r.billableHours * 100) / 100 + " hrs"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
