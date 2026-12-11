"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { allPositive, bmrMifflin, calorieFloor, macros, targetCalories } from "@/formulas/health";
import { GenderSelect, NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("-500");

  const fmt = useFormat();
  const w = num(weight);
  const target = targetCalories(bmrMifflin(gender, w, num(height), num(age)), +activity || 1.2, +goal || 0, gender);
  const cal = target.calories;
  const m = macros(cal);
  // Every input is needed; an empty or zero one shows dashes (the old page
  // still printed a target, often its 1000 kcal floor).
  const ok = allPositive(w, num(height), num(age));
  // A goal below the floor (1,200 kcal women, 1,500 men) shows the floor and says so.
  const raised = ok && target.raised;
  const show = (s: string) => (ok ? s : "-");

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
              { value: "-1000", label: "Aggressive loss (up to 1 kg/week)" },
              { value: "500", label: "Gain weight" },
            ]}
          />
        </div>
        {raised && (
          <Notice tone="info" id="floor-notice">
            Your target was raised to {fmt.num(calorieFloor(gender))} kcal a day, the lower end of what US weight-loss guidelines recommend for {gender === "male" ? "men" : "women"}. If you want a lower target, talk to a doctor or registered dietitian first.
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Target daily calories</div>
          <div className="value" id="cal">
            {show(Math.round(cal) + " kcal")}
          </div>
        </div>
        <Donut
          format={(n) => `${fmt.num(n)} kcal`}
          segments={[
            // Colors match the legend: carbs purple, protein green, fats amber.
            { value: ok ? cal * 0.5 : 0, color: "#5738F5", label: "Carbs" },
            { value: ok ? cal * 0.25 : 0, color: "#00B386", label: "Protein" },
            { value: ok ? cal * 0.25 : 0, color: "#F59E0B", label: "Fats" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Carbs (50%)</div>
            <div className="value" id="carbs">
              {show(Math.round(m.carbs) + " g")}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Protein (25%)</div>
            <div className="value" id="prot">
              {show(Math.round(m.protein) + " g")}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Fats (25%)</div>
            <div className="value" id="fat">
              {show(Math.round(m.fat) + " g")}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Water (estimate)</div>
            <div className="value" id="water">
              {show((w * 0.033).toFixed(1) + " L")}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
