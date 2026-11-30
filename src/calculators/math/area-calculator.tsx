"use client";

import { AREA_SHAPES } from "@/formulas/geometry";
import { ShapeTool } from "./shape-tool";

export default function Calculator() {
  return (
    <ShapeTool
      shapes={AREA_SHAPES}
      initial="rect"
      title="Area"
      labels={[
        ["rect", "Rectangle"],
        ["square", "Square"],
        ["circle", "Circle"],
        ["triangle", "Triangle"],
        ["trap", "Trapezoid"],
        ["parallel", "Parallelogram"],
      ]}
    />
  );
}
