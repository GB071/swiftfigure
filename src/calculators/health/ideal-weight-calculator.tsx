"use client";

import { useState } from "react";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { FIVE_FEET_CM, idealWeights } from "@/formulas/health";
import { GenderSelect, NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("170");

  const r = idealWeights(gender, num(height));
  const h = num(height);
  // No height: dashes (the old page showed the 5 ft base weights).
  const kg = (n: number) => (h > 0 ? n.toFixed(1) + " kg" : "-");

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <GenderSelect value={gender} onChange={setGender} />
        <NumberField id="height" label="Height (cm)" value={height} onChange={setHeight} min={100} max={250} suffix="cm" />
        {h > 0 && h < FIVE_FEET_CM && (
          <Notice tone="info" id="short-notice">
            The Devine, Robinson and Miller formulas start at 5 ft (152.4 cm), so below that they show the 5 ft base weight. The BMI 22 figure still uses your height.
          </Notice>
        )}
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
