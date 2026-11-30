"use client";

import { useState } from "react";
import { Select } from "@/components/controls";
import { num } from "@/lib/format";
import { bmrMifflin } from "@/formulas/health";
import { NumberField } from "./fields";

export default function Calculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("1.375");

  const bmr = bmrMifflin(gender, num(weight), num(height), num(age));
  const tdee = bmr * (+activity || 1.2);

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
            {Math.round(bmr) + " kcal"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">TDEE (with activity)</div>
            <div className="value" id="tdee">
              {Math.round(tdee) + " kcal"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Maintenance</div>
            <div className="value" id="maintain">
              {Math.round(tdee) + " kcal"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Mild weight loss (-250)</div>
            <div className="value" id="loss1">
              {Math.round(tdee - 250) + " kcal"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Weight loss (-500)</div>
            <div className="value" id="loss2">
              {Math.round(tdee - 500) + " kcal"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Weight gain (+500)</div>
            <div className="value" id="gain">
              {Math.round(tdee + 500) + " kcal"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
