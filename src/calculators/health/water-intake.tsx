"use client";

import { useState } from "react";
import { Select } from "@/components/controls";
import { num } from "@/lib/format";
import { waterLitres } from "@/formulas/health";
import { NumberField } from "./fields";

export default function Calculator() {
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("0");
  const [climate, setClimate] = useState("0");
  const [special, setSpecial] = useState("0");

  // The old page read the selects with a bare `+value` (no `|| 0`).
  const L = waterLitres(num(weight), +activity, +climate, +special);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <NumberField id="weight" label="Weight (kg)" value={weight} onChange={setWeight} min={20} max={250} suffix="kg" />
        <div className="form-group">
          <label className="form-label" htmlFor="activity">
            Activity level
          </label>
          <Select
            id="activity"
            value={activity}
            onChange={setActivity}
            options={[
              { value: "0", label: "Sedentary" },
              { value: "0.35", label: "Light exercise (30 min)" },
              { value: "0.7", label: "Moderate (60 min)" },
              { value: "1.05", label: "Heavy (90+ min)" },
            ]}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="climate">
            Climate
          </label>
          <Select
            id="climate"
            value={climate}
            onChange={setClimate}
            options={[
              { value: "0", label: "Cool / temperate" },
              { value: "0.3", label: "Warm" },
              { value: "0.6", label: "Hot / humid" },
            ]}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="pregnant">
            Special
          </label>
          <Select
            id="pregnant"
            value={special}
            onChange={setSpecial}
            options={[
              { value: "0", label: "None" },
              { value: "0.3", label: "Pregnant" },
              { value: "0.7", label: "Breastfeeding" },
            ]}
          />
        </div>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Daily water intake</div>
          <div className="value" id="result">
            {L.toFixed(2) + " L"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">In ounces</div>
            <div className="value" id="oz">
              {(L * 33.814).toFixed(0) + " oz"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">In cups (250 mL)</div>
            <div className="value" id="cups">
              {(L / 0.25).toFixed(1)}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">In glasses (200 mL)</div>
            <div className="value" id="glasses">
              {(L / 0.2).toFixed(1)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Per hour (16 awake)</div>
            <div className="value" id="hourly">
              {((L * 1000) / 16).toFixed(0) + " mL"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
