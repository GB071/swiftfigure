"use client";

import { useState } from "react";
import { Gauge } from "@/components/charts";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { allPositive, bmiMetric, bodyFatCategory, bodyFatProblem, navyBodyFat } from "@/formulas/health";
import { GenderSelect, NumberField } from "./fields";

const MALE_RANGES = [
  { from: 0, to: 6, label: "Ess", color: "#93C5FD" },
  { from: 6, to: 14, label: "Athlete", color: "#10B981" },
  { from: 14, to: 18, label: "Fit", color: "#34D399" },
  { from: 18, to: 25, label: "Avg", color: "#F59E0B" },
  { from: 25, to: 40, label: "Obese", color: "#EF4444" },
];
const FEMALE_RANGES = [
  { from: 0, to: 14, label: "Ess", color: "#93C5FD" },
  { from: 14, to: 21, label: "Athlete", color: "#10B981" },
  { from: 21, to: 25, label: "Fit", color: "#34D399" },
  { from: 25, to: 32, label: "Avg", color: "#F59E0B" },
  { from: 32, to: 45, label: "Obese", color: "#EF4444" },
];

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("170");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const [weight, setWeight] = useState("70");

  const h = num(height);
  const w = num(weight);
  const bf = navyBodyFat(gender, h, num(neck), num(waist), num(hip));
  const fm = (w * bf) / 100;
  const lm = w - fm;
  // Impossible or out-of-range measurements show a notice and dashes (the
  // old page clamped them to "0.0% Essential"). Fat and lean mass and BMI
  // also need a weight.
  const problem = bodyFatProblem(gender, h, num(neck), num(waist), num(hip));
  const hasWeight = !problem && allPositive(w);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <GenderSelect value={gender} onChange={setGender} />
        <NumberField id="height" label="Height (cm)" value={height} onChange={setHeight} min={100} max={250} suffix="cm" />
        <NumberField id="neck" label="Neck (cm)" value={neck} onChange={setNeck} min={20} max={80} suffix="cm" />
        <NumberField id="waist" label="Waist (cm)" value={waist} onChange={setWaist} min={40} max={200} suffix="cm" />
        <div className={"form-group" + (gender === "female" ? "" : " hidden")} id="hipGroup">
          <label className="form-label" htmlFor="hip">
            Hip (cm)
          </label>
          <div className="input-wrap">
            <input type="number" id="hip" value={hip} min={50} max={200} onChange={(e) => setHip(e.target.value)} />
            <span className="suffix">cm</span>
          </div>
        </div>
        <NumberField id="weight" label="Weight (kg)" value={weight} onChange={setWeight} min={30} max={250} suffix="kg" />
        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Body fat percentage</div>
          <div className="value" id="bf">
            {problem ? "-" : bf.toFixed(1) + "%"}
          </div>
          <div className="label mt-1" id="cat">
            {problem ? "-" : bodyFatCategory(gender, bf)}
          </div>
        </div>
        <Gauge value={problem ? 0 : bf} ranges={gender === "male" ? MALE_RANGES : FEMALE_RANGES} valueLabel={problem ? "-" : bf.toFixed(1) + "%"} />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Fat mass</div>
            <div className="value" id="fm">
              {hasWeight ? fm.toFixed(1) + " kg" : "-"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Lean mass</div>
            <div className="value" id="lm">
              {hasWeight ? lm.toFixed(1) + " kg" : "-"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">BMI</div>
            <div className="value" id="bmi">
              {allPositive(w, h) ? bmiMetric(w, h).toFixed(1) : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
