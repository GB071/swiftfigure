"use client";

import { useState } from "react";
import { num } from "@/lib/format";
import { idealWeights } from "@/formulas/health";
import { GenderSelect, NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("170");

  const r = idealWeights(gender, num(height));
  const kg = (n: number) => n.toFixed(1) + " kg";

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <GenderSelect value={gender} onChange={setGender} />
        <NumberField id="height" label="Height (cm)" value={height} onChange={setHeight} min={100} max={250} suffix="cm" />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Average ideal weight</div>
          <div className="value" id="avg">
            {kg(r.average)}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Devine formula</div>
            <div className="value" id="dev">
              {kg(r.devine)}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Robinson formula</div>
            <div className="value" id="rob">
              {kg(r.robinson)}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Miller formula</div>
            <div className="value" id="mil">
              {kg(r.miller)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">BMI-based (22)</div>
            <div className="value" id="bmi">
              {kg(r.bmi22)}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
