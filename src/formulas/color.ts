// Color conversions used by the color picker and HEX/RGB converter.
// The pages keep the color at full precision (HSV from rgbToHsv is not
// rounded) and round only for display, so a typed HEX or RGB value comes back
// exactly as typed.

export type Triple = [number, number, number];

export function hsvToRgb(h: number, s: number, v: number): Triple {
  h /= 360;
  s /= 100;
  v /= 100;
  const i = Math.floor(h * 6),
    f = h * 6 - i,
    p = v * (1 - s),
    q = v * (1 - f * s),
    t = v * (1 - (1 - f) * s);
  // The old script left r/g/b undefined when no case matched; undefined*255 is NaN.
  let r = NaN,
    g = NaN,
    b = NaN;
  switch (i % 6) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

export function rgbToHsv(r: number, g: number, b: number): Triple {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b),
    d = mx - mn,
    v = mx;
  let h = NaN;
  const s = mx === 0 ? 0 : d / mx;
  if (d === 0) h = 0;
  else {
    switch (mx) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  // Unrounded on purpose: rounding to whole degrees/percent here changed
  // typed colors (#FF5733 came back as #FF5833).
  return [h, s * 100, v * 100];
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
}

/** #RGB or #RRGGBB (the "#" is optional, surrounding spaces ignored). */
export function hexToRgb(h: string): Triple | null {
  if (!/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h.trim())) return null;
  const c = hexToRgba(h)!;
  return [c[0], c[1], c[2]];
}

export type Quad = [number, number, number, number];

/**
 * #RGB, #RGBA, #RRGGBB or #RRGGBBAA (CSS Color 4 hex notation). Alpha comes
 * back as 0-1 (CC = 204/255 = 0.8). Null when it is not a hex color.
 */
export function hexToRgba(h: string): Quad | null {
  const m = /^#?([0-9a-f]{3,8})$/i.exec(h.trim());
  if (!m) return null;
  let x = m[1];
  if (x.length === 3 || x.length === 4)
    x = x
      .split("")
      .map((c) => c + c)
      .join("");
  if (x.length !== 6 && x.length !== 8) return null;
  const n = (i: number) => parseInt(x.slice(i, i + 2), 16);
  return [n(0), n(2), n(4), x.length === 8 ? n(6) / 255 : 1];
}

/** 6-digit hex, or 8-digit when alpha is below 1. */
export function rgbaToHex(r: number, g: number, b: number, a: number): string {
  const base = rgbToHex(r, g, b);
  if (!(a < 1)) return base;
  return base + Math.max(0, Math.min(255, Math.round(a * 255))).toString(16).padStart(2, "0");
}

/** Alpha for display: at most 2 decimals, no trailing zeros (0.8, 0.5, 1). */
export const fmtAlpha = (a: number) => String(Math.round(a * 100) / 100);

export function rgbToHsl(r: number, g: number, b: number): Triple {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b),
    l = (mx + mn) / 2;
  let h = NaN,
    s: number;
  if (mx === mn) {
    h = s = 0;
  } else {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    switch (mx) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function hslToRgb(h: number, s: number, l: number): Triple {
  h /= 360;
  s /= 100;
  l /= 100;
  let r: number, g: number, b: number;
  if (s === 0) r = g = b = l;
  else {
    const hue = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s,
      p = 2 * l - q;
    r = hue(p, q, h + 1 / 3);
    g = hue(p, q, h);
    b = hue(p, q, h - 1 / 3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
