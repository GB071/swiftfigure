"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { hexToRgb, hslToRgb, hsvToRgb, rgbToHex, rgbToHsl, rgbToHsv } from "@/formulas/color";
import { Notice } from "@/components/notice";
import { ColorPad } from "./color-pad";

type HSV = { H: number; S: number; V: number };
type Field = "hex" | "rgb" | "hsl";

const MONO: CSSProperties = { fontFamily: "monospace" };
const TRIPLE = /(\d+)\D+(\d+)\D+(\d+)/;
const HINT: Record<Field, string> = {
  hex: "Not a valid HEX color yet. Use #RGB or #RRGGBB, like #5367ff.",
  rgb: "Not a valid RGB color yet. Enter three numbers, like rgb(83, 103, 255).",
  hsl: "Not a valid HSL color yet. Enter three numbers, like hsl(234, 100%, 66%).",
};
const FIELDS: [Field, string][] = [
  ["hex", "HEX"],
  ["rgb", "RGB"],
  ["hsl", "HSL"],
];

export default function Calculator() {
  const [hsv, setHsvRaw] = useState<HSV>({ H: 234, S: 67, V: 100 });
  // Text typed into a field that does not parse yet. Any update clears all
  // drafts, as the old script rewrote every field on each change.
  const [draft, setDraft] = useState<Partial<Record<Field, string>>>({});

  const setHsv = (v: HSV) => {
    setHsvRaw(v);
    setDraft({});
  };
  const fromRgb = (r: number, g: number, b: number) => {
    const [H, S, V] = rgbToHsv(r, g, b);
    setHsv({ H, S, V });
  };

  useEffect(() => {
    const onResize = () => setDraft({});
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { H, S, V } = hsv;
  const rgb = hsvToRgb(H, S, V),
    hex = rgbToHex(rgb[0], rgb[1], rgb[2]),
    hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  const derived: Record<Field, string> = {
    hex,
    rgb: "rgb(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ")",
    hsl: "hsl(" + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%)",
  };

  /** Apply typed text; false when it does not parse (the field keeps it). */
  const apply = (id: Field, v: string): boolean => {
    if (id === "hex") {
      const c = hexToRgb(v);
      if (c) fromRgb(c[0], c[1], c[2]);
      return !!c;
    }
    const m = v.match(TRIPLE);
    if (!m) return false;
    if (id === "rgb") fromRgb(+m[1], +m[2], +m[3]);
    else {
      const c = hslToRgb(+m[1], +m[2], +m[3]);
      fromRgb(c[0], c[1], c[2]);
    }
    return true;
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
      <div>
        <ColorPad H={H} S={S} V={V} swatch={hex} onSV={(s, v) => setHsv({ H, S: s, V: v })} onHue={(h) => setHsv({ H: h, S, V })} />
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
                value={draft[id] ?? derived[id]}
                onChange={(e) => {
                  const v = e.target.value;
                  if (!apply(id, v)) setDraft((d) => ({ ...d, [id]: v }));
                }}
              />
            </div>
          </div>
        ))}
        {FIELDS.filter(([id]) => draft[id]?.trim()).map(([id]) => (
          <Notice key={id} id={"bad-" + id} tone="warning">
            {HINT[id]} The other fields show the last valid color.
          </Notice>
        ))}
      </div>
    </div>
  );
}
