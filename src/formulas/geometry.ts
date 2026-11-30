// Area and volume formulas for the area and volume calculators. Exact ports
// of the static pages' shape tables, including field ids and formula labels.

export type Shape = {
  /** [input id, label] */
  fields: [string, string][];
  calc: (v: Record<string, number>) => number;
  formula: string;
};

export const AREA_SHAPES: Record<string, Shape> = {
  rect: { fields: [["length", "Length"], ["width", "Width"]], calc: (v) => v.length * v.width, formula: "length × width" },
  square: { fields: [["side", "Side"]], calc: (v) => v.side * v.side, formula: "side²" },
  circle: { fields: [["radius", "Radius"]], calc: (v) => Math.PI * v.radius * v.radius, formula: "π × radius²" },
  triangle: { fields: [["base", "Base"], ["height", "Height"]], calc: (v) => 0.5 * v.base * v.height, formula: "½ × base × height" },
  trap: { fields: [["a", "Side a"], ["b", "Side b"], ["height", "Height"]], calc: (v) => 0.5 * (v.a + v.b) * v.height, formula: "½ × (a + b) × height" },
  parallel: { fields: [["base", "Base"], ["height", "Height"]], calc: (v) => v.base * v.height, formula: "base × height" },
};

const P = Math.PI;

export const VOLUME_SHAPES: Record<string, Shape> = {
  cube: { fields: [["side", "Side"]], calc: (v) => Math.pow(v.side, 3), formula: "side³" },
  box: { fields: [["l", "Length"], ["w", "Width"], ["h", "Height"]], calc: (v) => v.l * v.w * v.h, formula: "length × width × height" },
  sphere: { fields: [["r", "Radius"]], calc: (v) => (4 / 3) * P * Math.pow(v.r, 3), formula: "(4/3) × π × radius³" },
  cylinder: { fields: [["r", "Radius"], ["h", "Height"]], calc: (v) => P * v.r * v.r * v.h, formula: "π × radius² × height" },
  cone: { fields: [["r", "Radius"], ["h", "Height"]], calc: (v) => (1 / 3) * P * v.r * v.r * v.h, formula: "(1/3) × π × radius² × height" },
  pyramid: { fields: [["base", "Base area"], ["h", "Height"]], calc: (v) => (1 / 3) * v.base * v.h, formula: "(1/3) × base area × height" },
};
