"use client";

import { useState, type ReactNode } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { retirementPlan } from "@/formulas/savings";

/** A number input without a slider, as on the static page's rate fields. */
function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  step: number;
  suffix: ReactNode;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <input type="number" id={id} value={value} min={min} max={max} step={step} onChange={(e) => onChange(e.target.value)} />
        <span className="suffix">{suffix}</span>
      </div>
    </div>
  );
}

export default function Calculator() {
  const [age, setAge] = useState("30");
  const [rage, setRage] = useState("65");
  const [life, setLife] = useState("85");
  const [expense, setExpense] = useState("3000");
  const [savings, setSavings] = useState("0");
  const [infl, setInfl] = useState("3");
  const [prerate, setPrerate] = useState("7");
  const [postrate, setPostrate] = useState("5");

  // The old page read the ages and expense with a bare `+value` (an empty
  // field is 0 either way) and the rest with `+value || 0`.
  const plan = retirementPlan({
    age: +age,
    retireAge: +rage,
    lifeExpectancy: +life,
    monthlyExpense: +expense,
    saved: num(savings),
    inflationPct: num(infl),
    preReturnPct: num(prerate),
    postReturnPct: num(postrate),
  });
  // The plan needs years to save and years in retirement. Without them the
  // formula gives $0 a month (or $0 needed), which would be misleading.
  const problem =
    +rage <= +age
      ? "Retirement age must be later than your current age."
      : +life <= +rage
        ? "Life expectancy must be later than your retirement age."
        : null;
  const dash = <>-</>;

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField id="age" label="Current age" value={age} onChange={setAge} min={18} max={60} suffix="Yr" />
        <SliderField id="rage" label="Retirement age" value={rage} onChange={setRage} min={40} max={75} suffix="Yr" />
        <SliderField id="life" label="Life expectancy" value={life} onChange={setLife} min={60} max={100} suffix="Yr" />
        <SliderField
          id="expense"
          label="Current monthly expenses"
          value={expense}
          onChange={setExpense}
          min={500}
          max={20000}
          step={100}
          prefix="currency"
        />
        <SliderField
          id="savings"
          label={
            <>
              Retirement savings so far <span className="label-hint">optional lump sum</span>
            </>
          }
          value={savings}
          onChange={setSavings}
          min={0}
          max={5000000}
          step={5000}
          prefix="currency"
        />
        <NumberField id="infl" label="Inflation rate" value={infl} onChange={setInfl} min={0} max={15} step={0.1} suffix="%" />
        <NumberField id="prerate" label="Pre-retirement return" value={prerate} onChange={setPrerate} min={1} max={20} step={0.1} suffix="%" />
        <NumberField id="postrate" label="Post-retirement return" value={postrate} onChange={setPostrate} min={1} max={15} step={0.1} suffix="%" />
        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Savings needed at retirement</div>
          <div className="value" id="corpus">
            {problem ? dash : <Money value={plan.needed} decimals={2} />}
          </div>
        </div>
        <Donut
          segments={[
            { value: problem ? 0 : plan.ownMoney, color: CHART_COLORS.invested },
            { value: problem ? 0 : Math.max(plan.needed - plan.ownMoney, 0), color: CHART_COLORS.returns },
          ]}
          // The chart splits the fund needed into what you pay in and growth; the rows below are other figures.
          legend={
            <p className="text-muted" style={{ fontSize: 13, textAlign: "center", margin: "12px 0 0", display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 3, background: CHART_COLORS.invested }} /> What you pay in
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 3, background: CHART_COLORS.returns }} /> Investment growth
              </span>
            </p>
          }
        />
        <div className="result-breakdown">
          <div className="result-row">
            <div className="key">Monthly expenses at retirement</div>
            <div className="value" id="futureExp">
              {problem ? dash : <Money value={plan.futureExpense} decimals={2} />}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Years in retirement</div>
            <div className="value" id="retYears">
              {problem ? "-" : String(plan.yearsInRetirement)}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Years to retire</div>
            <div className="value" id="toRet">
              {problem ? "-" : String(plan.yearsToRetire)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Monthly investment required</div>
            <div className="value" id="sip">
              {problem ? dash : <Money value={plan.monthly} decimals={2} />}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
