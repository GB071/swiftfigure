"use client";

import { convertWeight, WEIGHT_UNITS } from "@/formulas/units";
import { Converter } from "../math/converter";

const OPTIONS = Object.keys(WEIGHT_UNITS).map((k) => ({ value: k, label: k }));

export default function Calculator() {
  return <Converter options={OPTIONS} convert={convertWeight} labelFor={false} initial={{ v1: "1", u1: "Kilogram (kg)", u2: "Pound (lb)" }} />;
}
