"use client";

import { useState } from "react";
import { Gauge } from "@/components/charts";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { allPositive, bmi as calcBmi, bmiCategory, bmiHealthyRange, bmiToImperial, bmiToMetric, heightMetres, type BmiUnit } from "@/formulas/health";

const RANGES = [
  { from: 10, to: 18.5, label: "Under", color: "#93C5FD" },
  { from: 18.5, to: 25, label: "Normal", color: "#10B981" },
  { from: 25, to: 30, label: "Over", color: "#F59E0B" },
  { from: 30, to: 40, label: "Obese", color: "#EF4444" },
];

export default function Calculator() {
  const [unit, setUnit] = useState<BmiUnit>("metric");
  const [cm, setCm] = useState("170");
  const [ft, setFt] = useState("5");
  const [inch, setInch] = useState("7");
  const [weight, setWeight] = useState("70");
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");

  // Switching units converts the values already entered, as the old page did.
  const changeUnit = (next: string) => {
    const u = next as BmiUnit;
    if (u === unit) return;
    if (u === "imperial") {
      const r = bmiToImperial(num(cm), num(weight));
      setFt(r.ft);
      setInch(r.inch);
      setWeight(r.weight);
    } else {
      const r = bmiToMetric(num(ft), num(inch), num(weight));
      setCm(r.cm);
      setWeight(r.weight);
    }
    setUnit(u);
  };

  const hm = heightMetres(unit, num(cm), num(ft), num(inch));
  const b = calcBmi(unit, hm, num(weight));
  // No height or weight: dashes rather than "0.0 / Underweight" (old page).
  const ok = allPositive(hm, num(weight));
  const hasHeight = allPositive(hm);
  // Adult bands apply from 20. Under 20, BMI is judged against children of
  // the same age and sex (CDC BMI-for-age percentiles), so no adult category
  // or healthy-weight range is shown.
  const child = age.trim() !== "" && num(age) < 20;

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <div className="form-group">
          <label className="form-label" htmlFor="unit">
            Unit system
          </label>
          <Select
            id="unit"
            value={unit}
            onChange={changeUnit}
            options={[
              { value: "metric", label: "Metric (cm, kg)" },
              { value: "imperial", label: "Imperial (ft, lb)" },
            ]}
          />
        </div>
        <div className={"form-group" + (unit === "metric" ? "" : " hidden")} id="hMetric">
          <label className="form-label" htmlFor="cm">
            Height (cm)
          </label>
          <div className="input-wrap">
            <input type="number" id="cm" value={cm} min={50} max={250} onChange={(e) => setCm(e.target.value)} />
            <span className="suffix">cm</span>
          </div>
        </div>
        <div className={"form-group" + (unit === "imperial" ? "" : " hidden")} id="hImperial">
          <label className="form-label">Height</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div className="input-wrap">
              <input type="number" id="ft" value={ft} min={1} max={8} onChange={(e) => setFt(e.target.value)} />
              <span className="suffix">ft</span>
            </div>
            <div className="input-wrap">
              <input type="number" id="in" value={inch} min={0} max={11} onChange={(e) => setInch(e.target.value)} />
              <span className="suffix">in</span>
            </div>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="weight">
            Weight
          </label>
          <div className="input-wrap">
            <input type="number" id="weight" value={weight} min={20} max={300} onChange={(e) => setWeight(e.target.value)} />
            <span className="suffix" id="wUnit">
              {unit === "metric" ? "kg" : "lb"}
            </span>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="age">
            Age
          </label>
          <div className="input-wrap">
            <input type="number" id="age" value={age} min={2} max={120} onChange={(e) => setAge(e.target.value)} />
            <span className="suffix">Yr</span>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="gender">
            Gender
          </label>
          <Select
            id="gender"
            value={gender}
            onChange={setGender}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
        </div>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Your BMI</div>
          <div className="value" id="bmi">
            {ok ? b.toFixed(1) : "-"}
          </div>
          <div className="label mt-1" id="cat">
            {!ok ? "-" : child ? "Adult bands do not apply" : bmiCategory(b)}
          </div>
        </div>
        {child && (
          <Notice tone="info" id="child">
            Under 20, BMI is compared with children of the same age and sex using the CDC BMI-for-age growth charts, not the adult bands below. Ask a doctor or use the CDC child and teen BMI calculator.
          </Notice>
        )}
        <Gauge value={ok ? b : 0} ranges={RANGES} valueLabel={ok ? b.toFixed(1) : "-"} />
        <div className="result-breakdown">
          <div className="result-row">
            <div className="key">Underweight</div>
            <div className="value text-muted">&lt; 18.5</div>
          </div>
          <div className="result-row">
            <div className="key">Normal</div>
            <div className="value text-success">18.5 - 24.9</div>
          </div>
          <div className="result-row">
            <div className="key">Overweight</div>
            <div className="value text-muted">25.0 - 29.9</div>
          </div>
          <div className="result-row">
            <div className="key">Obese</div>
            <div className="value text-danger">≥ 30.0</div>
          </div>
          <div className="result-row total">
            <div className="key">Healthy weight range</div>
            <div className="value" id="range">
              {hasHeight && !child ? bmiHealthyRange(unit, hm) : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
