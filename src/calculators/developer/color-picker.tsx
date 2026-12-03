"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { fmtAlpha, hexToRgb, hexToRgba, hsvToRgb, rgbToHex, rgbToHsl, rgbToHsv } from "@/formulas/color";
import { Notice } from "@/components/notice";
import { ColorPad } from "./color-pad";
import { CopyBtn } from "./copy-btn";

type HSV = { H: number; S: number; V: number };

const OUT_STYLE: CSSProperties = { minHeight: "auto", height: 50, fontSize: 14, width: "100%", textAlign: "left" };
const SMALL_LABEL: CSSProperties = { fontSize: 12 };


/** Black or white, whichever reads better on `hex` (WCAG relative luminance). */
function textOn(hex: string): string {
  const ch = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const lum = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return (lum + 0.05) / 0.05 >= 1.05 / (lum + 0.05) ? "black" : "white";
}

export default function Calculator() {
  const [hsv, setHsvRaw] = useState<HSV>({ H: 152, S: 100, V: 70 });
  const [aText, setAText] = useState("1");
  // Text typed into HEX that is not a valid color yet. Any update clears it,
  // as the old script rewrote every field on each change.
  const [hexDraft, setHexDraft] = useState<string | null>(null);
  // An R/G/B box holding a value outside 0-255 (shown as typed, with a notice).
  const [rgbDraft, setRgbDraft] = useState<{ id: "r" | "g" | "b"; text: string } | null>(null);

  const setHsv = (v: HSV) => {
    setHsvRaw(v);
    setHexDraft(null);
    setRgbDraft(null);
  };
  const fromRgb = (r: number, g: number, b: number) => {
    const [H, S, V] = rgbToHsv(r, g, b);
    setHsv({ H, S, V });
  };

  useEffect(() => {
    const onResize = () => setHexDraft(null);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { H, S, V } = hsv;
  // Alpha outside 0-1 (or blank) is not used: the outputs keep 1 and a notice explains.
  const aOk = aText.trim() !== "" && +aText >= 0 && +aText <= 1;
  const A = aOk ? +aText : 1;
  const rgb = hsvToRgb(H, S, V),
    hex = rgbToHex(rgb[0], rgb[1], rgb[2]),
    hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  const rgbT = "rgba(" + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ", " + A + ")";
  const hslT = "hsla(" + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%, " + A + ")";
  const varT = "--brand: " + hex + ";";
  const fields = { r: String(rgb[0]), g: String(rgb[1]), b: String(rgb[2]) };

  // The old handler read all three boxes, treating blanks as 0. Values
  // outside 0-255 are kept in the box with a notice instead of being used.
  const rgbInput = (id: "r" | "g" | "b", value: string) => {
    const x = +value;
    if (value.trim() !== "" && !(x >= 0 && x <= 255)) {
      setRgbDraft({ id, text: value });
      return;
    }
    const f = { ...fields, [id]: value };
    fromRgb(+f.r || 0, +f.g || 0, +f.b || 0);
  };

  const shades: { i: number; hex: string }[] = [];
  for (let i = 10; i <= 90; i += 10) {
    const sg = hsvToRgb(H, S, i);
    shades.push({ i, hex: rgbToHex(sg[0], sg[1], sg[2]) });
  }

  const outputs: [string, string, string][] = [
    ["rgbT", "RGB / RGBA", rgbT],
    ["hslT", "HSL / HSLA", hslT],
    ["varT", "CSS variable", varT],
  ];

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
        <div>
          <ColorPad
            H={H}
            S={S}
            V={V}
            swatch={"rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + A + ")"}
            onSV={(s, v) => setHsv({ H, S: s, V: v })}
            onHue={(h) => setHsv({ H: h, S, V })}
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 14 }}>
            {(["r", "g", "b"] as const).map((id) => (
              <div key={id}>
                <label className="form-label" style={SMALL_LABEL} htmlFor={id}>
                  {id.toUpperCase()}
                </label>
                <div className="input-wrap">
                  <input type="number" id={id} min={0} max={255} value={rgbDraft?.id === id ? rgbDraft.text : fields[id]} onChange={(e) => rgbInput(id, e.target.value)} />
                </div>
              </div>
            ))}
            <div>
              <label className="form-label" style={SMALL_LABEL} htmlFor="a">
                A
              </label>
              <div className="input-wrap">
                <input
                  type="number"
                  id="a"
                  min={0}
                  max={1}
                  step={0.01}
                  value={aText}
                  onChange={(e) => {
                    setAText(e.target.value);
                    setHexDraft(null);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="io-block">
              <label className="form-label" htmlFor="hex">
                HEX
              </label>
              <CopyBtn getText={() => hexDraft ?? hex} />
              <input
                type="text"
                id="hex"
                className="tool-output"
                style={OUT_STYLE}
                value={hexDraft ?? hex}
                onChange={(e) => {
                  const v = e.target.value;
                  const c = hexToRgba(v);
                  if (c) {
                    fromRgb(c[0], c[1], c[2]);
                    // #RGBA / #RRGGBBAA also set the alpha box.
                    if (/^#?([0-9a-f]{4}|[0-9a-f]{8})$/i.test(v.trim())) setAText(fmtAlpha(c[3]));
                  } else setHexDraft(v);
                }}
              />
            </div>
            {hexDraft?.trim() && (
              <Notice id="bad-hex" tone="warning">
                Not a valid HEX color yet. Use #RGB, #RRGGBB, #RGBA or #RRGGBBAA, like #00b386. The values below are for the last valid color.
              </Notice>
            )}
            {!aOk && (
              <Notice id="bad-alpha" tone="warning">
                Alpha must be a number from 0 (transparent) to 1 (opaque).
              </Notice>
            )}
            {rgbDraft && (
              <Notice id="bad-rgb" tone="warning">
                {rgbDraft.id.toUpperCase()} must be a number from 0 to 255. The values shown are for the last valid color.
              </Notice>
            )}
            {outputs.map(([id, label, value]) => (
              <div className="io-block" key={id}>
                <label className="form-label" htmlFor={id}>
                  {label}
                </label>
                <CopyBtn getText={() => value} />
                <input type="text" id={id} className="tool-output" readOnly style={OUT_STYLE} value={value} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 style={{ marginTop: 32, fontSize: 18 }}>Tints &amp; Shades</h2>
      <div id="shades" style={{ display: "grid", gridTemplateColumns: "repeat(11,1fr)", gap: 4, marginTop: 8 }}>
        {shades.map(({ i, hex: hexS }) => (
          <div
            key={i}
            title={hexS}
            style={{
              height: 48,
              borderRadius: 8,
              background: hexS,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              fontSize: 10,
              color: textOn(hexS),
              padding: 4,
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={() => {
              const c = hexToRgb(hexS);
              if (c) fromRgb(c[0], c[1], c[2]);
            }}
          >
            {i}%
          </div>
        ))}
      </div>
    </>
  );
}
