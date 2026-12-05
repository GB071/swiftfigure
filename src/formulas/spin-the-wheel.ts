// Spin the Wheel: list parsing, an unbiased random pick and the wheel
// geometry. Used by src/calculators/generators/spin-the-wheel.tsx and the
// figure script (tools/figures/spin-the-wheel.mts).
//
// Angles are in degrees, measured clockwise from 12 o'clock, where the
// pointer sits. Segment i covers [i * 360/n, (i + 1) * 360/n) on the wheel.
// The wheel is drawn rotated clockwise by `rotation` degrees, so the point
// under the pointer is wheel angle (-rotation) mod 360.

/** Most entries the wheel takes; later lines are ignored. */
export const MAX_ENTRIES = 100;
/** Longest list (characters) the textarea and a share link accept. */
export const MAX_TEXT = 3000;
/**
 * Shape of a shared list: 1 to MAX_TEXT characters, line breaks allowed, no
 * other control characters.
 */
export const NAMES_PATTERN = new RegExp(`^[^\\u0000-\\u0009\\u000B-\\u001F\\u007F]{1,${MAX_TEXT}}$`);

/** Every non-blank line, trimmed. */
export const listLines = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

/** Entries on the wheel: the first MAX_ENTRIES lines, and how many are left off. */
export function parseEntries(text: string): { entries: string[]; dropped: number } {
  const all = listLines(text);
  return { entries: all.slice(0, MAX_ENTRIES), dropped: Math.max(0, all.length - MAX_ENTRIES) };
}

/** One random 32-bit value from the browser's cryptographic generator. */
export function cryptoUint32(): number {
  const b = new Uint32Array(1);
  crypto.getRandomValues(b);
  return b[0];
}

/**
 * A whole number from 0 to n - 1, every value equally likely. Rejection
 * sampling removes the modulo bias of `value % n`: values at or above the
 * largest multiple of n below 2^32 are thrown away and drawn again.
 */
export function randomIndex(n: number, rand: () => number = cryptoUint32): number {
  if (!Number.isInteger(n) || n < 1) throw new RangeError("n must be a whole number of 1 or more");
  const limit = 2 ** 32 - (2 ** 32 % n);
  for (;;) {
    const v = rand();
    if (v < limit) return v % n;
  }
}

/** A random fraction in [0, 1). */
export const randomFraction = (rand: () => number = cryptoUint32) => rand() / 2 ** 32;

export const segmentAngle = (n: number) => 360 / n;

/** Which segment is under the pointer when the wheel is turned by `rotation`. */
export function segmentAt(rotation: number, n: number): number {
  const a = segmentAngle(n);
  const under = (((-rotation % 360) + 360) % 360);
  return Math.min(n - 1, Math.floor(under / a));
}

/**
 * The rotation that ends a spin on segment `index`: at least `turns` full
 * turns clockwise from `current`, stopping `offset` (0 to 1) of the way
 * across the segment. Offsets near the edges are pulled in so the pointer
 * never stops on a dividing line.
 */
export function spinTarget(current: number, index: number, n: number, turns: number, offset: number): number {
  const a = segmentAngle(n);
  const f = 0.1 + 0.8 * Math.min(1, Math.max(0, offset));
  const target = (index + f) * a; // wheel angle to bring under the pointer
  const want = (((-target % 360) + 360) % 360); // rotation mod 360 that does it
  const now = (((current % 360) + 360) % 360);
  const extra = (((want - now) % 360) + 360) % 360;
  return current + turns * 360 + extra;
}

/** Ease-out: fast start, slow finish (quartic). t from 0 to 1. */
export const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

/** Spin length in milliseconds; short when the reader prefers less motion. */
export const spinDuration = (reducedMotion: boolean) => (reducedMotion ? 400 : 4500);

/** Remove the first entry equal to `name` from the list text. */
export function removeEntry(text: string, name: string): string {
  const lines = text.split("\n");
  const i = lines.findIndex((l) => l.trim() === name);
  if (i < 0) return text;
  lines.splice(i, 1);
  return lines.join("\n");
}

/** Fisher-Yates shuffle of the entries, with unbiased picks. */
export function shuffleEntries(entries: readonly string[], rand: () => number = cryptoUint32): string[] {
  const out = [...entries];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1, rand);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Label for a segment: shortened with "..." when too long for its size. */
export function wheelLabel(name: string, n: number): string {
  const max = n <= 8 ? 16 : n <= 16 ? 18 : n <= 40 ? 22 : 26;
  return name.length > max ? name.slice(0, max - 1).trimEnd() + "..." : name;
}

/** Font size for the labels (viewBox units, wheel radius 190). */
export const labelSize = (n: number) => (n <= 8 ? 17 : n <= 16 ? 14 : n <= 40 ? 10 : 7);

/* ----------------------------------------------------------- Probability */

/** Chance one entry wins a single spin. */
export const chancePerSpin = (n: number) => 1 / n;

/** Chance an entry listed `copies` times wins a single spin. */
export const chanceWithCopies = (copies: number, n: number) => copies / n;

/** Chance a given entry wins at least once in k spins (winners stay on). */
export const chanceAtLeastOnce = (n: number, k: number) => 1 - Math.pow(1 - 1 / n, k);

/**
 * Chance a given entry is picked within k spins when each winner is removed
 * (k up to n): each of the n entries is equally likely to be in any position
 * of the draw order, so it is k / n.
 */
export const chanceWithRemoval = (n: number, k: number) => Math.min(k, n) / n;

/** Average number of spins until a given entry wins (winners stay on). */
export const averageSpinsToWin = (n: number) => n;

/**
 * Dividing lines that pass the pointer as the wheel turns from `from` to
 * `to` degrees (one tick sound each). Slice 0 starts at wheel angle 0, so
 * the lines sit at every multiple of the slice angle.
 */
export function boundariesCrossed(from: number, to: number, n: number): number {
  if (n < 2) return 0;
  const a = segmentAngle(n);
  return Math.abs(Math.floor(to / a) - Math.floor(from / a));
}

/** Shortest gap between tick sounds, ms, so 100 slices do not become a buzz. */
export const MIN_TICK_GAP_MS = 35;
