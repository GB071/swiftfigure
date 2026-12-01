// Structural similarity (SSIM) between two RGBA images of the same size, on
// luma (Rec. 601 weights), with 8x8 windows every 4 pixels and the usual
// constants (K1 0.01, K2 0.03, L 255). 1 means identical; photo encoders
// usually land between 0.9 and 1. Used by the compressor's Auto quality and
// by tools/dev/image-bench.mts, so both measure quality the same way.
// Pure: no DOM.

const WIN = 8;
const STEP = 4;
const C1 = (0.01 * 255) ** 2;
const C2 = (0.03 * 255) ** 2;

/** Luma plane from RGBA, alpha composited over white (what a JPEG would show). */
export function lumaPlane(rgba: ArrayLike<number>, width: number, height: number): Float32Array {
  const out = new Float32Array(width * height);
  for (let i = 0, p = 0; p < out.length; i += 4, p++) {
    const a = rgba[i + 3] / 255;
    const r = rgba[i] * a + 255 * (1 - a);
    const g = rgba[i + 1] * a + 255 * (1 - a);
    const b = rgba[i + 2] * a + 255 * (1 - a);
    out[p] = 0.299 * r + 0.587 * g + 0.114 * b;
  }
  return out;
}

/** Mean SSIM of two luma planes. */
export function ssimLuma(x: Float32Array, y: Float32Array, width: number, height: number): number {
  if (x.length !== y.length || x.length !== width * height) throw new Error("size mismatch");
  if (width < WIN || height < WIN) {
    // Too small for windows: compare as one window.
    return windowSsim(x, y, width, 0, 0, width, height);
  }
  let sum = 0;
  let n = 0;
  for (let y0 = 0; y0 + WIN <= height; y0 += STEP) {
    for (let x0 = 0; x0 + WIN <= width; x0 += STEP) {
      sum += windowSsim(x, y, width, x0, y0, WIN, WIN);
      n++;
    }
  }
  return sum / n;
}

function windowSsim(a: Float32Array, b: Float32Array, stride: number, x0: number, y0: number, w: number, h: number): number {
  let sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0;
  for (let yy = y0; yy < y0 + h; yy++) {
    let i = yy * stride + x0;
    for (let xx = 0; xx < w; xx++, i++) {
      const p = a[i];
      const q = b[i];
      sa += p;
      sb += q;
      saa += p * p;
      sbb += q * q;
      sab += p * q;
    }
  }
  const n = w * h;
  const ma = sa / n;
  const mb = sb / n;
  const va = saa / n - ma * ma;
  const vb = sbb / n - mb * mb;
  const cov = sab / n - ma * mb;
  return ((2 * ma * mb + C1) * (2 * cov + C2)) / ((ma * ma + mb * mb + C1) * (va + vb + C2));
}

/** Mean SSIM of two RGBA images of the same size. */
export function ssimRgba(a: ArrayLike<number>, b: ArrayLike<number>, width: number, height: number): number {
  return ssimLuma(lumaPlane(a, width, height), lumaPlane(b, width, height), width, height);
}

/**
 * Lowest quality in [lo, hi] whose result scores at least `threshold`
 * (binary search; quality vs SSIM is close to monotonic for mozjpeg and
 * libwebp). `score(q)` encodes at q and returns the SSIM. Returns hi when
 * nothing lower passes. Callers cache their encodes by quality.
 */
export async function searchQuality(score: (q: number) => Promise<number>, threshold: number, lo: number, hi: number): Promise<number> {
  let best = hi;
  let a = lo;
  let b = hi;
  while (a <= b) {
    const mid = Math.floor((a + b) / 2);
    if ((await score(mid)) >= threshold) {
      best = mid;
      b = mid - 1;
    } else {
      a = mid + 1;
    }
  }
  return best;
}
