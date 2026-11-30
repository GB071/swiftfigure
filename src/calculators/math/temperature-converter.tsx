"use client";

import { convertTemperature } from "@/formulas/units";
import { Converter } from "./converter";

const OPTIONS = [
  { value: "C", label: "Celsius (°C)" },
  { value: "F", label: "Fahrenheit (°F)" },
  { value: "K", label: "Kelvin (K)" },
  { value: "R", label: "Rankine (°R)" },
];

export default function Calculator() {
  return <Converter options={OPTIONS} convert={convertTemperature} labelFor={false} initial={{ v1: "25", u1: "C", u2: "F" }} />;
}
