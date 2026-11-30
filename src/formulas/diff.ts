// Text comparison: Myers' O(ND) difference algorithm in linear space
// ("An O(ND) Difference Algorithm and Its Variations", E. W. Myers, 1986),
// with common prefix/suffix trimming. Produces a minimal edit script: the
// fewest inserted plus deleted items. Pure functions, no DOM.

import { splitLines } from "./text-lines.ts";

export type DiffType = "equal" | "insert" | "delete";
/** A run of consecutive items with the same operation. */
export type DiffOp = { type: DiffType; items: string[] };

/**
 * Minimal diff of two string arrays. `key` maps an item to the value that is
 * compared (for ignore-case or ignore-whitespace); equal runs carry the items
 * from `b`.
 */
export function diffArrays(a: string[], b: string[], key: (s: string) => string = (s) => s): DiffOp[] {
  // Map each distinct key to a small integer so comparisons are cheap.
  const ids = new Map<string, number>();
  const toId = (s: string) => {
    const k = key(s);
    let v = ids.get(k);
    if (v === undefined) ids.set(k, (v = ids.size));
    return v;
  };
  const A = Int32Array.from(a, toId);
  const B = Int32Array.from(b, toId);

  const ops: DiffOp[] = [];
  const push = (type: DiffType, items: string[]) => {
    if (!items.length) return;
    const last = ops[ops.length - 1];
    if (last && last.type === type) for (const it of items) last.items.push(it);
    else ops.push({ type, items: items.slice() });
  };

  // Linear-space recursion. The explicit stack keeps deep inputs off the call stack;
  // each entry is a box [aLo, aHi, bLo, bHi] or an emit instruction.
  type Task = { box: [number, number, number, number] } | { emit: DiffType; from: number; to: number };
  const stack: Task[] = [{ box: [0, A.length, 0, B.length] }];
  while (stack.length) {
    const t = stack.pop()!;
    if ("emit" in t) {
      push(t.emit, t.emit === "delete" ? a.slice(t.from, t.to) : b.slice(t.from, t.to));
      continue;
    }
    let [aLo, aHi, bLo, bHi] = t.box;
    // Common prefix and suffix.
    let pre = 0;
    while (aLo + pre < aHi && bLo + pre < bHi && A[aLo + pre] === B[bLo + pre]) pre++;
    let suf = 0;
    while (aHi - suf > aLo + pre && bHi - suf > bLo + pre && A[aHi - 1 - suf] === B[bHi - 1 - suf]) suf++;
    const tasks: Task[] = [];
    if (pre) tasks.push({ emit: "equal", from: bLo, to: bLo + pre });
    aLo += pre;
    bLo += pre;
    aHi -= suf;
    bHi -= suf;
    if (aLo === aHi) tasks.push({ emit: "insert", from: bLo, to: bHi });
    else if (bLo === bHi) tasks.push({ emit: "delete", from: aLo, to: aHi });
    else {
      const [x1, y1, x2, y2] = middleSnake(A, aLo, aHi, B, bLo, bHi);
      tasks.push({ box: [aLo, x1, bLo, y1] });
      if (x2 > x1) tasks.push({ emit: "equal", from: y1, to: y2 });
      tasks.push({ box: [x2, aHi, y2, bHi] });
    }
    if (suf) tasks.push({ emit: "equal", from: bHi, to: bHi + suf });
    // Push in reverse so they are processed in order.
    for (let i = tasks.length - 1; i >= 0; i--) stack.push(tasks[i]);
  }
  return ops;
}

/**
 * Find the middle snake of the box. Returns absolute coordinates [x1, y1, x2, y2]
 * of a diagonal run (possibly empty) on an optimal path; both sub-boxes it
 * leaves are strictly smaller than the input box.
 */
function middleSnake(A: Int32Array, aLo: number, aHi: number, B: Int32Array, bLo: number, bHi: number): [number, number, number, number] {
  const N = aHi - aLo;
  const M = bHi - bLo;
  const delta = N - M;
  const odd = (delta & 1) !== 0;
  const max = Math.ceil((N + M) / 2);
  const off = max + 1;
  const vf = new Int32Array(2 * max + 3);
  const vb = new Int32Array(2 * max + 3);
  vf[off + 1] = 0;
  vb[off + 1] = 0;
  for (let d = 0; d <= max; d++) {
    // Forward pass.
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && vf[off + k - 1] < vf[off + k + 1]) ? vf[off + k + 1] : vf[off + k - 1] + 1;
      let y = x - k;
      const x0 = x;
      const y0 = y;
      while (x < N && y < M && A[aLo + x] === B[bLo + y]) {
        x++;
        y++;
      }
      vf[off + k] = x;
      const kb = delta - k;
      if (odd && kb >= -(d - 1) && kb <= d - 1 && x + vb[off + kb] >= N) {
        return [aLo + x0, bLo + y0, aLo + x, bLo + y];
      }
    }
    // Backward pass, in reversed coordinates.
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && vb[off + k - 1] < vb[off + k + 1]) ? vb[off + k + 1] : vb[off + k - 1] + 1;
      let y = x - k;
      const x0 = x;
      const y0 = y;
      while (x < N && y < M && A[aHi - 1 - x] === B[bHi - 1 - y]) {
        x++;
        y++;
      }
      vb[off + k] = x;
      const kf = delta - k;
      if (!odd && kf >= -d && kf <= d && x + vf[off + kf] >= N) {
        return [aHi - x, bHi - y, aHi - x0, bHi - y0];
      }
    }
  }
  // Unreachable: the paths always meet by d = max.
  throw new Error("diff: no middle snake");
}

/** Rebuild the second sequence from the first and an edit script (checks equal runs against `a`). */
export function applyDiff(a: string[], ops: DiffOp[], key: (s: string) => string = (s) => s): string[] {
  const out: string[] = [];
  let i = 0;
  for (const op of ops) {
    if (op.type === "insert") out.push(...op.items);
    else {
      for (const it of op.items) {
        if (i >= a.length || key(a[i]) !== key(it)) throw new Error(`diff: mismatch at ${i}`);
        i++;
      }
      if (op.type === "equal") out.push(...op.items);
    }
  }
  if (i !== a.length) throw new Error("diff: did not consume the first sequence");
  return out;
}

/* ------------------------------------------------------- Text compare */

export type WordPart = { type: DiffType; text: string };

export type DiffRow = {
  type: DiffType;
  /** 1-based line number in the original text (delete and equal rows). */
  aNo?: number;
  /** 1-based line number in the changed text (insert and equal rows). */
  bNo?: number;
  text: string;
  /** Word-level parts for a changed line that was paired with a line on the other side. */
  parts?: WordPart[];
};

export type CompareOptions = {
  ignoreCase: boolean;
  /** Ignore differences in spaces and tabs (runs collapse, ends are trimmed). */
  ignoreWhitespace: boolean;
  /** Highlight the changed words inside changed lines. */
  words: boolean;
};

export const COMPARE_DEFAULTS: CompareOptions = { ignoreCase: false, ignoreWhitespace: false, words: true };

export type CompareResult = {
  rows: DiffRow[];
  added: number;
  removed: number;
  unchanged: number;
  /** Word tokens (not whitespace) added and removed inside paired changed lines. */
  wordsAdded: number;
  wordsRemoved: number;
  identical: boolean;
  /** One text ends with a line break and the other does not. */
  trailingNewlineDiffers: boolean;
};

const TOKEN = /\s+|[\p{L}\p{N}\p{M}_]+|[^\s\p{L}\p{N}\p{M}_]/gu;

/** Split a line into words, whitespace runs and single punctuation characters. */
export function tokenize(s: string): string[] {
  return s.match(TOKEN) ?? [];
}

function makeKey(o: { ignoreCase: boolean; ignoreWhitespace: boolean }) {
  return (s: string) => {
    let k = s;
    if (o.ignoreWhitespace) k = k.replace(/\s+/g, " ").trim();
    if (o.ignoreCase) k = k.toLowerCase();
    return k;
  };
}

/** Word-level diff of two lines. */
export function diffWords(a: string, b: string, o: { ignoreCase: boolean; ignoreWhitespace: boolean } = { ignoreCase: false, ignoreWhitespace: false }): DiffOp[] {
  const key = (s: string) => {
    let k = s;
    if (o.ignoreWhitespace && /^\s+$/.test(k)) k = " ";
    if (o.ignoreCase) k = k.toLowerCase();
    return k;
  };
  return diffArrays(tokenize(a), tokenize(b), key);
}

function addPart(parts: WordPart[], type: DiffType, text: string) {
  const last = parts[parts.length - 1];
  if (last && last.type === type) last.text += text;
  else parts.push({ type, text });
}

export function compareTexts(left: string, right: string, opts: CompareOptions = COMPARE_DEFAULTS): CompareResult {
  const A = splitLines(left);
  const B = splitLines(right);
  const ops = diffArrays(A.lines, B.lines, makeKey(opts));
  const rows: DiffRow[] = [];
  let ai = 0;
  let bi = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;
  let wordsAdded = 0;
  let wordsRemoved = 0;

  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op.type === "equal") {
      for (const t of op.items) rows.push({ type: "equal", aNo: ++ai, bNo: ++bi, text: t });
      unchanged += op.items.length;
      continue;
    }
    // A change block: deletes and inserts between two equal runs (either order).
    let dels: string[] = [];
    let ins: string[] = [];
    while (i < ops.length && ops[i].type !== "equal") {
      if (ops[i].type === "delete") dels = dels.concat(ops[i].items);
      else ins = ins.concat(ops[i].items);
      i++;
    }
    i--;
    removed += dels.length;
    added += ins.length;
    const delRows: DiffRow[] = dels.map((t) => ({ type: "delete", aNo: ++ai, text: t }));
    const insRows: DiffRow[] = ins.map((t) => ({ type: "insert", bNo: ++bi, text: t }));
    if (opts.words) {
      const pairs = Math.min(dels.length, ins.length);
      for (let p = 0; p < pairs; p++) {
        const w = diffWords(dels[p], ins[p], opts);
        const dParts: WordPart[] = [];
        const iParts: WordPart[] = [];
        for (const o of w) {
          const text = o.items.join("");
          const words = o.items.filter((x) => !/^\s+$/.test(x)).length;
          if (o.type === "equal") {
            // Equal runs carry the right-hand tokens; rebuild the left text from its own line below.
            addPart(iParts, "equal", text);
          } else if (o.type === "delete") {
            wordsRemoved += words;
          } else {
            wordsAdded += words;
            addPart(iParts, "insert", text);
          }
        }
        // Left side: walk the same script over the left tokens so the original text is shown exactly.
        const lt = tokenize(dels[p]);
        let li = 0;
        for (const o of w) {
          if (o.type === "insert") continue;
          const text = lt.slice(li, li + o.items.length).join("");
          li += o.items.length;
          addPart(dParts, o.type, text);
        }
        delRows[p].parts = dParts;
        insRows[p].parts = iParts;
      }
    }
    rows.push(...delRows, ...insRows);
  }

  return {
    rows,
    added,
    removed,
    unchanged,
    wordsAdded,
    wordsRemoved,
    identical: added === 0 && removed === 0,
    trailingNewlineDiffers: left !== "" && right !== "" && A.trailing !== B.trailing,
  };
}

export type DisplayRow = DiffRow | { type: "skip"; count: number };

/**
 * Collapse long unchanged stretches to `context` lines either side of a change,
 * replacing the rest with a skip marker.
 */
export function collapseUnchanged(rows: DiffRow[], context = 3): DisplayRow[] {
  const out: DisplayRow[] = [];
  let i = 0;
  while (i < rows.length) {
    if (rows[i].type !== "equal") {
      out.push(rows[i++]);
      continue;
    }
    let j = i;
    while (j < rows.length && rows[j].type === "equal") j++;
    const run = rows.slice(i, j);
    const head = i === 0 ? 0 : context;
    const tail = j === rows.length ? 0 : context;
    if (run.length > head + tail + 1) {
      out.push(...run.slice(0, head), { type: "skip", count: run.length - head - tail }, ...run.slice(run.length - tail));
    } else out.push(...run);
    i = j;
  }
  return out;
}
