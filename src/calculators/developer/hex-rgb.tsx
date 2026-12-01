"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { fmtAlpha, hexToRgba, hslToRgb, hsvToRgb, rgbaToHex, rgbToHsl, rgbToHsv } from "@/formulas/color";
import { Notice } from "@/components/notice";
import { ColorPad } from "./color-pad";

type HSV = { H: number; S: number; V: number };
type Field = "hex" | "rgb" | "hsl";
type Problem = "invalid" | "range";

const MONO: CSSProperties = { fontFamily: "monospace" };
// Numbers including decimals ("210.5") and an optional trailing "%".
const NUM = /-?(?:\d+\.?\d*|\.\d+)%?/g;
const HINT: Record<Field, Record<Problem, string>> = {
  hex: {
    invalid: "Not a valid HEX color yet. Use #RGB, #RRGGBB, or #RGBA / #RRGGBBAA with alpha, like #5367ff.",
    range: "",
  },
  rgb: {
    invalid: "Not a valid RGB color yet. Enter three numbers, like rgb(83, 103, 255).",
    range: "RGB values must be between 0 and 255 (alpha between 0 and 1).",
  },
  hsl: {
    invalid: "Not a valid HSL color yet. Enter three numbers, like hsl(234, 100%, 66%).",
    range: "Hue must be 0-360 and saturation and lightness 0-100% (alpha between 0 and 1).",
  },
};
const FIELDS: [Field, string][] = [
  ["hex", "HEX"],
  ["rgb", "RGB"],
  ["hsl", "HSL"],
];

/** Three or four numbers from typed text; the 4th (alpha) may be a percent. */
function numbers(v: string): { n: number[]; alpha: number } | null {
  const parts = v.match(NUM);
  if (!parts || parts.length < 3 || parts.length > 4) return null;
  const n = parts.slice(0, 3).map((p) => parseFloat(p));
  let alpha = 1;
  if (parts[3]) alpha = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
  return { n, alpha };
}

export default function Calculator() {
  // Full-precision HSV: the color is only rounded for display, so a typed
  // HEX or RGB value is shown back exactly.
  const [hsv, setHsvRaw] = useState<HSV>({ H: 234, S: 67, V: 100 });
  const [alpha, setAlpha] = useState(1);
  // Text typed into a field that does not parse yet (or is out of range).
  // Any update clears all drafts, as the old script rewrote every field.
  const [draft, setDraft] = useState<Partial<Record<Field, { text: string; problem: Problem }>>>({});

  const setHsv = (v: HSV) => {
    setHsvRaw(v);
    setDraft({});
  };
  const fromRgb = (r: number, g: number, b: number, a: number) => {
    const [H, S, V] = rgbToHsv(r, g, b);
    setHsv({ H, S, V });
    setAlpha(a);
  };

  useEffect(() => {
    const onResize = () => setDraft({});
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { H, S, V } = hsv;
  const rgb = hsvToRgb(H, S, V),
    hex = rgbaToHex(rgb[0], rgb[1], rgb[2], alpha),
    hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  const a = alpha < 1 ? ", " + fmtAlpha(alpha) : "";
  const derived: Record<Field, string> = {
    hex,
    rgb: (alpha < 1 ? "rgba(" : "rgb(") + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + a + ")",
    hsl: (alpha < 1 ? "hsla(" : "hsl(") + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%" + a + ")",
  };

  /** Apply typed text; returns the problem when it cannot be used (the field keeps it). */
  const apply = (id: Field, v: string): Problem | null => {
    if (id === "hex") {
      const c = hexToRgba(v);
      if (!c) return "invalid";
      fromRgb(c[0], c[1], c[2], c[3]);
      return null;
    }
    const p = numbers(v);
    if (!p) return "invalid";
    const [x, y, z] = p.n;
    if (!(p.alpha >= 0 && p.alpha <= 1)) return "range";
    if (id === "rgb") {
      if ([x, y, z].some((c) => !(c >= 0 && c <= 255))) return "range";
      fromRgb(x, y, z, p.alpha);
    } else {
      if (!(x >= 0 && x <= 360) || !(y >= 0 && y <= 100) || !(z >= 0 && z <= 100)) return "range";
      const c = hslToRgb(x % 360, y, z);
      fromRgb(c[0], c[1], c[2], p.alpha);
    }
    return null;
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
      <div>
        <ColorPad
          H={H}
          S={S}
          V={V}
          swatch={hex}
          onSV={(s, v) => setHsv({ H, S: s, V: v })}
          onHue={(h) => setHsv({ H: h, S, V })}
        />
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {FIELDS.map(([id, label]) => (
          <div key={id}>
            <label className="form-label" htmlFor={id}>
              {label}
            </label>
            <div className="input-wrap">
              <input
                type="text"
                id={id}
                style={MONO}
                value={draft[id]?.text ?? derived[id]}
                onChange={(e) => {
                  const v = e.target.value;
                  const problem = apply(id, v);
                  if (problem) setDraft((d) => ({ ...d, [id]: { text: v, problem } }));
                }}
              />
            </div>
          </div>
        ))}
        {FIELDS.filter(([id]) => draft[id]?.text.trim()).map(([id]) => (
          <Notice key={id} id={"bad-" + id} tone="warning">
            {HINT[id][draft[id]!.problem]} The other fields show the last valid color.
          </Notice>
        ))}
      </div>
    </div>
  );
}
