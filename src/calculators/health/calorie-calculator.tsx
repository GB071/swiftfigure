"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { Select } from "@/components/controls";
import { num } from "@/lib/format";
import { bmrMifflin, macros, targetCalories } from "@/formulas/health";
import { GenderSelect, NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("-500");

  const w = num(weight);
  const cal = targetCalories(bmrMifflin(gender, w, num(height), num(age)), +activity || 1.2, +goal || 0);
  const m = macros(cal);

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <GenderSelect value={gender} onChange={setGender} />
        <NumberField id="age" label="Age" value={age} onChange={setAge} min={15} max={100} suffix="Yr" />
        <NumberField id="height" label="Height (cm)" value={height} onChange={setHeight} min={100} max={250} suffix="cm" />
        <NumberField id="weight" label="Weight (kg)" value={weight} onChange={setWeight} min={30} max={250} suffix="kg" />
        <div className="form-group">
          <label className="form-label" htmlFor="activity">
            Activity level
          </label>
          <Select
            id="activity"
            value={activity}
            onChange={setActivity}
            options={[
              { value: "1.2", label: "Sedentary" },
              { value: "1.375", label: "Lightly active" },
              { value: "1.55", label: "Moderately active" },
              { value: "1.725", label: "Very active" },
              { value: "1.9", label: "Extra active" },
            ]}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="goal">
            Goal
          </label>
          <Select
            id="goal"
            value={goal}
            onChange={setGoal}
            options={[
              { value: "0", label: "Maintain weight" },
              { value: "-500", label: "Lose weight (0.5 kg/week)" },
              { value: "-1000", label: "Aggressive loss (1 kg/week)" },
              { value: "500", label: "Gain weight" },
            ]}
          />
        </div>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Target daily calories</div>
          <div className="value" id="cal">
            {Math.round(cal) + " kcal"}
          </div>
        </div>
        <Donut
          segments={[
            { value: cal * 0.5, color: "#F59E0B" },
            { value: cal * 0.25, color: "#5738F5" },
            { value: cal * 0.25, color: "#10B981" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Carbs (50%)</div>
            <div className="value" id="carbs">
              {Math.round(m.carbs) + " g"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Protein (25%)</div>
            <div className="value" id="prot">
              {Math.round(m.protein) + " g"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Fats (25%)</div>
            <div className="value" id="fat">
              {Math.round(m.fat) + " g"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Water (estimate)</div>
            <div className="value" id="water">
              {(w * 0.033).toFixed(1) + " L"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
