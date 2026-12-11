"use client";

import { convertLength, LENGTH_UNITS } from "@/formulas/units";
import { Converter } from "../math/converter";

const OPTIONS = Object.keys(LENGTH_UNITS).map((k) => ({ value: k, label: k }));

export default function Calculator() {
  return <Converter options={OPTIONS} convert={convertLength} initial={{ v1: "1", u1: "Meter (m)", u2: "Foot (ft)" }} />;
}
