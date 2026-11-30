"use client";

import { VOLUME_SHAPES } from "@/formulas/geometry";
import { ShapeTool } from "./shape-tool";

export default function Calculator() {
  return (
    <ShapeTool
      shapes={VOLUME_SHAPES}
      initial="cube"
      title="Volume"
      labels={[
        ["cube", "Cube"],
        ["box", "Box"],
        ["sphere", "Sphere"],
        ["cylinder", "Cylinder"],
        ["cone", "Cone"],
        ["pyramid", "Pyramid"],
      ]}
    />
  );
}
