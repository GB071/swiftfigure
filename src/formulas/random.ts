// Random integer generation for the random number tool.
//
// Fixed 2026-11-30 (the static page had both bugs): values are drawn without
// modulo bias (rejection sampling), and unique draws always return exactly
// `n` numbers. The old page reused a fixed buffer of n*4 random values and
// capped attempts, so e.g. "10 unique numbers from 1 to 10" could silently
// return 9.
//
// Fixed 2026-12-01: a range wider than 2^32 values made the rejection limit 0
// and the loop never ended (the page froze on a 10-digit maximum). Wide
// ranges now draw 53-bit values; ranges beyond the safe-integer limit are
// refused (null) and the page explains why.

const MAX_U32 = 0x100000000;
const TWO_53 = 2 ** 53;

/** Largest number of values a range may hold (exact integer maths in a double). */
export const MAX_RANGE = Number.MAX_SAFE_INTEGER;

/** A source of uniform 32-bit values backed by `fill` (crypto.getRandomValues). */
function u32Source(fill: (a: Uint32Array) => void) {
  const buf = new Uint32Array(256);
  let i = buf.length;
  return () => {
    if (i >= buf.length) {
      fill(buf);
      i = 0;
    }
    return buf[i++];
  };
}

/** Uniform integer in [0, range), range <= 2^53, with no modulo bias. */
function below(range: number, next: () => number): number {
  if (range <= MAX_U32) {
    const limit = MAX_U32 - (MAX_U32 % range);
    let v = next();
    while (v >= limit) v = next();
    return v % range;
  }
  // 53 random bits: 21 from one word, 32 from the next. limit >= 2^52, so
  // fewer than half of the draws are rejected.
  const limit = TWO_53 - (TWO_53 % range);
  let v: number;
  do v = (next() >>> 11) * MAX_U32 + next();
  while (v >= limit);
  return v % range;
}

/**
 * `n` integers in [min, max] (swapped if min > max). Returns null when
 * unique values are requested and the range is too small, or when min/max
 * are not safe integers or the range holds more than MAX_RANGE values (the
 * page shows a notice and keeps the previous output).
 * `fill` fills a Uint32Array with random values (crypto.getRandomValues).
 */
export function randomIntegers(min: number, max: number, n: number, unique: boolean, fill: (a: Uint32Array) => void): number[] | null {
  if (min > max) {
    const t = min;
    min = max;
    max = t;
  }
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) return null;
  const range = max - min + 1;
  if (range > MAX_RANGE) return null;
  if (unique && n > range) return null;
  const next = u32Source(fill);
  const out: number[] = [];

  if (unique && range <= 2 * n) {
    // Small range: partial Fisher-Yates shuffle of every candidate.
    const pool = Array.from({ length: range }, (_, k) => min + k);
    for (let k = 0; k < n; k++) {
      const j = k + below(range - k, next);
      [pool[k], pool[j]] = [pool[j], pool[k]];
      out.push(pool[k]);
    }
    return out;
  }

  const seen = new Set<number>();
  while (out.length < n) {
    const v = min + below(range, next);
    if (unique) {
      if (seen.has(v)) continue;
      seen.add(v);
    }
    out.push(v);
  }
  return out;
}
