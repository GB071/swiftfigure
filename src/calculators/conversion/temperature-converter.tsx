"use client";

import { convertTemperature, temperatureProblem } from "@/formulas/units";
import { Converter } from "../math/converter";

const OPTIONS = [
  { value: "C", label: "Celsius (°C)" },
  { value: "F", label: "Fahrenheit (°F)" },
  { value: "K", label: "Kelvin (K)" },
  { value: "R", label: "Rankine (°R)" },
];

export default function Calculator() {
  return <Converter options={OPTIONS} convert={convertTemperature} labelFor={false} problem={temperatureProblem} initial={{ v1: "25", u1: "C", u2: "F" }} />;
}
