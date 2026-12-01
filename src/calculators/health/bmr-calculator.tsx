"use client";

import { useState } from "react";
import { Select } from "@/components/controls";
import { num } from "@/lib/format";
import { allPositive, bmrMifflin } from "@/formulas/health";
import { NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("1.375");

  const bmr = bmrMifflin(gender, num(weight), num(height), num(age));
  const tdee = bmr * (+activity || 1.2);
  // Every input is needed; an empty or zero one shows dashes (the old page
  // printed a figure such as "5 kcal" for an empty form).
  const ok = allPositive(num(weight), num(height), num(age));
  const kcal = (v: number) => (ok ? Math.round(v) + " kcal" : "-");

  return (
    <div className="calc-layout">
      <div className="calc-form">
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
              { value: "1.2", label: "Sedentary (little/no exercise)" },
              { value: "1.375", label: "Lightly active (1-3 days/week)" },
              { value: "1.55", label: "Moderately active (3-5 days/week)" },
              { value: "1.725", label: "Very active (6-7 days/week)" },
              { value: "1.9", label: "Extra active (physical job + training)" },
            ]}
          />
        </div>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">BMR (calories/day at rest)</div>
          <div className="value" id="bmr">
            {kcal(bmr)}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">TDEE (with activity)</div>
            <div className="value" id="tdee">
              {kcal(tdee)}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Maintenance</div>
            <div className="value" id="maintain">
              {kcal(tdee)}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Mild weight loss (-250)</div>
            <div className="value" id="loss1">
              {kcal(tdee - 250)}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Weight loss (-500)</div>
            <div className="value" id="loss2">
              {kcal(tdee - 500)}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Weight gain (+500)</div>
            <div className="value" id="gain">
              {kcal(tdee + 500)}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
