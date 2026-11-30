// Tests for the four new text tools: remove duplicate lines, text sorter,
// find and replace, text compare. Direct tests of the pure functions in
// src/formulas/text-lines.ts and src/formulas/diff.ts, plus render tests.

import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FindAndReplace from "@/calculators/text/find-and-replace";
import RemoveDuplicateLines from "@/calculators/text/remove-duplicate-lines";
import TextCompare from "@/calculators/text/text-compare";
import TextSorter from "@/calculators/text/text-sorter";
import { applyDiff, collapseUnchanged, compareTexts, COMPARE_DEFAULTS, diffArrays, diffWords, tokenize, type DiffOp } from "@/formulas/diff";
import {
  compareNatural,
  cryptoRandomInt,
  DEDUPE_DEFAULTS,
  escapeRegExp,
  FIND_DEFAULTS,
  findReplace,
  findSegments,
  joinLines,
  removeDuplicateLines,
  shuffle,
  SORT_DEFAULTS,
  sortLines,
  splitLines,
  type DedupeOptions,
  type FindOptions,
  type SortMode,
  type SortOptions,
} from "@/formulas/text-lines";

const dedupe = (t: string, o: Partial<DedupeOptions> = {}) => removeDuplicateLines(t, { ...DEDUPE_DEFAULTS, ...o });
const sort = (t: string, m: SortMode, o: Partial<SortOptions> = {}) => sortLines(t, m, { ...SORT_DEFAULTS, ...o }).output;
const fr = (t: string, f: string, r: string, o: Partial<FindOptions> = {}) => findReplace(t, f, r, { ...FIND_DEFAULTS, ...o });
const out = (t: string, f: string, r: string, o: Partial<FindOptions> = {}) => {
  const x = fr(t, f, r, o);
  if (x.kind === "error") throw new Error(x.message);
  return x.output;
};

/* ------------------------------------------------------------------ lines */

describe("splitLines / joinLines", () => {
  it("handles empty input", () => {
    expect(splitLines("")).toEqual({ lines: [], eol: "\n", trailing: false });
    expect(joinLines([])).toBe("");
  });
  it("splits LF, CRLF and lone CR", () => {
    expect(splitLines("a\nb\r\nc\rd").lines).toEqual(["a", "b", "c", "d"]);
    expect(splitLines("a\r\nb").eol).toBe("\r\n");
    expect(splitLines("a\nb").eol).toBe("\n");
  });
  it("remembers a trailing newline without an extra empty line", () => {
    expect(splitLines("a\nb\n")).toEqual({ lines: ["a", "b"], eol: "\n", trailing: true });
    expect(splitLines("\n")).toEqual({ lines: [""], eol: "\n", trailing: true });
    expect(splitLines("a\n\n").lines).toEqual(["a", ""]);
  });
  it("round-trips", () => {
    for (const t of ["a\nb", "a\nb\n", "a\r\nb\r\n", "x", "\n\n"]) {
      const s = splitLines(t);
      expect(joinLines(s.lines, s.eol, s.trailing)).toBe(t);
    }
  });
});

/* ------------------------------------------------------------- dedupe */

describe("removeDuplicateLines", () => {
  const SAMPLE = "apple\nbanana\nApple\ncherry\nbanana\n  cherry\ndate";

  it("matches the article figures", () => {
    expect(dedupe(SAMPLE)).toMatchObject({ output: "apple\nbanana\nApple\ncherry\ndate", before: 7, after: 5, removed: 2, repeated: 2 });
    expect(dedupe(SAMPLE, { caseInsensitive: true }).output).toBe("apple\nbanana\ncherry\ndate");
    expect(dedupe(SAMPLE, { trim: false })).toMatchObject({ after: 6, removed: 1 });
    expect(dedupe(SAMPLE, { caseInsensitive: true, keep: "last" }).output).toBe("Apple\nbanana\n  cherry\ndate");
  });
  it("empty input", () => {
    expect(dedupe("")).toEqual({ output: "", before: 0, after: 0, removed: 0, repeated: 0 });
  });
  it("blank lines: de-duplicated by default, all kept with ignoreEmpty", () => {
    const t = "Intro\n\nPoint A\n\nPoint A\n\nEnd";
    expect(dedupe(t).output).toBe("Intro\n\nPoint A\nEnd");
    expect(dedupe(t, { ignoreEmpty: true }).output).toBe("Intro\n\nPoint A\n\n\nEnd");
    expect(dedupe("a\n \n\nb", { ignoreEmpty: true }).after).toBe(4);
  });
  it("keeps CRLF and trailing newline", () => {
    expect(dedupe("a\r\nb\r\na\r\n").output).toBe("a\r\nb\r\n");
    expect(dedupe("a\nb\na").output).toBe("a\nb");
  });
  it("CRLF and LF lines compare equal", () => {
    expect(dedupe("x\r\ny\nx").after).toBe(2);
  });
  it("unicode: NFC normalization, emoji, case folding", () => {
    const composed = "café";
    const decomposed = "café";
    expect(dedupe(`${composed}\n${decomposed}`).output).toBe(composed);
    expect(dedupe("😀 smile\n😀 smile\n😃 smile").after).toBe(2);
    expect(dedupe("ÉCOLE\nécole", { caseInsensitive: true }).after).toBe(1);
  });
  it("trim only affects comparison, not output", () => {
    expect(dedupe("  x  \nx").output).toBe("  x  ");
    expect(dedupe("x\n  x  ", { keep: "last" }).output).toBe("  x  ");
  });
  it("very long input is fast and correct", () => {
    const lines = Array.from({ length: 100000 }, (_, i) => "row " + (i % 1000));
    const t0 = performance.now();
    const r = dedupe(lines.join("\n"));
    expect(performance.now() - t0).toBeLessThan(2000);
    expect(r).toMatchObject({ before: 100000, after: 1000, removed: 99000, repeated: 1000 });
  });
});

/* ---------------------------------------------------------------- sort */

describe("sortLines", () => {
  const SAMPLE = "item 10\nBanana\nitem 2\napple\nCherry\nitem 1";
  const L = (s: string) => s.split("\n");

  it("matches the article table", () => {
    expect(L(sort(SAMPLE, "az"))).toEqual(["apple", "Banana", "Cherry", "item 1", "item 10", "item 2"]);
    expect(L(sort(SAMPLE, "za"))).toEqual(["item 2", "item 10", "item 1", "Cherry", "Banana", "apple"]);
    expect(L(sort(SAMPLE, "natural"))).toEqual(["apple", "Banana", "Cherry", "item 1", "item 2", "item 10"]);
    expect(L(sort(SAMPLE, "length"))).toEqual(["apple", "Banana", "item 2", "Cherry", "item 1", "item 10"]);
    expect(L(sort(SAMPLE, "lengthDesc"))).toEqual(["item 10", "Banana", "item 2", "Cherry", "item 1", "apple"]);
    expect(L(sort(SAMPLE, "reverse"))).toEqual(["item 1", "Cherry", "apple", "item 2", "Banana", "item 10"]);
    expect(L(sort(SAMPLE, "az", { caseSensitive: true }))).toEqual(["Banana", "Cherry", "apple", "item 1", "item 10", "item 2"]);
  });
  it("natural sort cases", () => {
    expect(L(sort("file10.txt\nfile2.txt\nFile1.txt\nfile1.txt\nfile20.txt", "natural"))).toEqual(["File1.txt", "file1.txt", "file2.txt", "file10.txt", "file20.txt"]);
    expect(L(sort("v1.10.0\nv1.2.0\nv1.9.3\nv2.0.0\nv1.2.10", "natural"))).toEqual(["v1.2.0", "v1.2.10", "v1.9.3", "v1.10.0", "v2.0.0"]);
    expect(L(sort("10\n9\n100\n1", "natural"))).toEqual(["1", "9", "10", "100"]);
    expect(L(sort("a\na1\na01\n1", "natural"))).toEqual(["1", "a", "a01", "a1"]);
    // Beyond Number precision: compared as digit strings.
    expect(L(sort("x 123456789012345678901\nx 99999999999999999999", "natural"))).toEqual(["x 99999999999999999999", "x 123456789012345678901"]);
    expect(compareNatural("item 2", "item 10", false)).toBeLessThan(0);
    expect(compareNatural("07", "7", false)).not.toBe(0);
    expect(compareNatural("abc", "abc", true)).toBe(0);
  });
  it("accents and case", () => {
    const t = "zebra\nÉclair\neclair\napple\nÄpfel";
    expect(L(sort(t, "az"))).toEqual(["Äpfel", "apple", "eclair", "Éclair", "zebra"]);
    expect(L(sort(t, "az", { caseSensitive: true }))).toEqual(["apple", "eclair", "zebra", "Äpfel", "Éclair"]);
  });
  it("length counts code points (emoji = 1)", () => {
    expect(L(sort("abc\n😀😀\nx", "length"))).toEqual(["x", "😀😀", "abc"]);
  });
  it("unique and removeEmpty", () => {
    const t = "pear\n\nPear\nfig\npear\n\nkiwi";
    expect(sortLines(t, "az", { caseSensitive: false, unique: true, removeEmpty: true })).toEqual({ output: "fig\nkiwi\npear", lines: 3, removed: 4 });
    expect(sortLines(t, "az", { caseSensitive: true, unique: true, removeEmpty: true })).toEqual({ output: "Pear\nfig\nkiwi\npear", lines: 4, removed: 3 });
    expect(L(sort(" \nb\n\t\na", "az", { removeEmpty: true }))).toEqual(["a", "b"]);
  });
  it("empty, CRLF, trailing newline", () => {
    expect(sort("", "az")).toBe("");
    expect(sort("b\r\na\r\n", "az")).toBe("a\r\nb\r\n");
    expect(sort("b\na\n", "za")).toBe("b\na\n");
    expect(sort("\n\n", "az", { removeEmpty: true })).toBe("");
  });
  it("shuffle: permutation, uses the injected random source, crypto works", () => {
    const items = Array.from({ length: 50 }, (_, i) => String(i));
    const s = shuffle(items);
    expect(s.slice().sort()).toEqual(items.slice().sort());
    // randomInt always 0 => deterministic rotation of Fisher-Yates.
    expect(shuffle(["a", "b", "c"], () => 0)).toEqual(["b", "c", "a"]);
    expect(sortLines("a\nb\nc", "shuffle", SORT_DEFAULTS, (n) => n - 1).output).toBe("a\nb\nc");
    for (let i = 0; i < 200; i++) {
      const v = cryptoRandomInt(7);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(7);
    }
    expect(cryptoRandomInt(1)).toBe(0);
  });
  it("large input sorts quickly", () => {
    const t = Array.from({ length: 30000 }, (_, i) => "item " + ((i * 7919) % 30000)).join("\n");
    const t0 = performance.now();
    const r = sort(t, "natural").split("\n");
    expect(performance.now() - t0).toBeLessThan(3000);
    expect(r[0]).toBe("item 0");
    expect(r[29999]).toBe("item 29999");
  });
});

/* ---------------------------------------------------------- find/replace */

describe("findReplace", () => {
  const CAT = "The cat sat on the mat.\nCats are curious; the cat next door is called Tom.";

  it("matches the article figures", () => {
    expect(fr(CAT, "cat", "dog")).toMatchObject({ kind: "ok", count: 3, replaced: 3, output: "The dog sat on the mat.\ndogs are curious; the dog next door is called Tom." });
    expect(fr(CAT, "cat", "dog", { matchCase: true })).toMatchObject({ count: 2 });
    expect(fr(CAT, "cat", "dog", { wholeWord: true })).toMatchObject({ count: 2, output: "The dog sat on the mat.\nCats are curious; the dog next door is called Tom." });
    expect(fr(CAT, "cat", "dog", { all: false })).toMatchObject({ count: 3, replaced: 1, output: "The dog sat on the mat.\nCats are curious; the cat next door is called Tom." });
    expect(fr(CAT, "the", "a", { wholeWord: true })).toMatchObject({ count: 3 });
    expect(fr(CAT, "the", "a", { wholeWord: true, matchCase: true })).toMatchObject({ count: 2 });
  });
  it("empty find returns the text unchanged", () => {
    expect(fr("abc", "", "x")).toEqual({ kind: "empty", output: "abc", count: 0, replaced: 0 });
    expect(out("", "a", "b")).toBe("");
  });
  it("regex special characters are literal when regex is off", () => {
    expect(fr("Price: $5.00 (approx.)", "$5.00", "$6.50")).toMatchObject({ count: 1, output: "Price: $6.50 (approx.)" });
    expect(out("a.b.c", ".", "-")).toBe("a-b-c");
    expect(out("1+1=2 (a|b) [x] {y} ^z\\w /p/ *?", "(a|b)", "OR")).toBe("1+1=2 OR [x] {y} ^z\\w /p/ *?");
    for (const s of ["[x]", "{y}", "^z", "\\w", "/p/", "*?", "1+1", "-"]) expect(fr("1+1=2 (a|b) [x] {y} ^z\\w /p/ *? -", s, "")).toMatchObject({ count: 1 });
    // $ patterns in the replacement are literal too.
    expect(out("abc", "b", "$1$&$$")).toBe("a$1$&$$c");
    expect(escapeRegExp("a.b*c")).toBe("a\\.b\\*c");
  });
  it("regex mode: capture groups, $&, $$, named groups", () => {
    expect(out("Smith, John\nDoe, Jane", "(\\w+), (\\w+)", "$2 $1", { regex: true })).toBe("John Smith\nJane Doe");
    expect(out("Due 2026-03-15, paid 2026-04-02.", "(\\d{4})-(\\d{2})-(\\d{2})", "$2/$3/$1", { regex: true })).toBe("Due 03/15/2026, paid 04/02/2026.");
    expect(out("Call 555-0100 or 555-0199.", "\\d{3}-\\d{4}", "[$&]", { regex: true })).toBe("Call [555-0100] or [555-0199].");
    expect(out("cost 5", "(\\d)", "$$$1", { regex: true })).toBe("cost $5");
    expect(out("2026-03", "(?<y>\\d+)-(?<m>\\d+)", "$<m>/$<y>", { regex: true })).toBe("03/2026");
    expect(fr("a.b.c", ".", "-", { regex: true })).toMatchObject({ count: 5, output: "-----" });
  });
  it("regex mode is multiline", () => {
    expect(out("alpha  \nbeta \ngamma", "[ \\t]+$", "", { regex: true })).toBe("alpha\nbeta\ngamma");
    expect(fr("alpha\nbeta\ngamma", "^", "- ", { regex: true })).toMatchObject({ count: 3, output: "- alpha\n- beta\n- gamma" });
  });
  it("regex valid only without the u flag still works", () => {
    expect(out("a-b c_d", "[\\w-]+", "X", { regex: true })).toBe("X X");
  });
  it("invalid regex returns an error, not a throw", () => {
    const r = fr("abc", "(abc", "x", { regex: true });
    expect(r.kind).toBe("error");
    if (r.kind === "error") expect(r.message).toMatch(/unterminated group/i);
    expect(fr("abc", "[a-", "x", { regex: true }).kind).toBe("error");
    expect(fr("abc", "*", "x", { regex: true }).kind).toBe("error");
    // The same text in literal mode is fine.
    expect(fr("(abc", "(abc", "x").kind).toBe("ok");
  });
  it("unicode: whole words with accents, case-insensitive accents, emoji", () => {
    expect(fr("café cafés Café", "café", "tea", { wholeWord: true })).toMatchObject({ count: 2, output: "tea cafés tea" });
    expect(out("ÉCOLE école", "école", "school")).toBe("school school");
    expect(out("I 😀 you 😀", "😀", "<3")).toBe("I <3 you <3");
    expect(fr("x😀y", ".", "_", { regex: true })).toMatchObject({ count: 3 });
    expect(out("naïve naive", "naive", "N", { wholeWord: true })).toBe("naïve N");
  });
  it("CRLF text is preserved around replacements", () => {
    expect(out("a\r\nb\r\n", "b", "c")).toBe("a\r\nc\r\n");
  });
  it("very long input", () => {
    const t = "word ".repeat(200000);
    const r = fr(t, "word", "w");
    expect(r).toMatchObject({ count: 200000 });
    if (r.kind === "ok") {
      expect(r.output.length).toBe(400000);
      const seg = findSegments(t, r.regex);
      expect(seg.truncated).toBe(true);
      expect(seg.segments.filter((s) => s.hit).length).toBe(5000);
      expect(seg.segments.map((s) => s.text).join("")).toBe(t);
    }
  });
  it("findSegments rebuilds the text and skips empty matches", () => {
    const r = fr("one two", "o", "", {});
    if (r.kind !== "ok") throw new Error();
    const seg = findSegments("one two", r.regex);
    expect(seg.segments).toEqual([
      { text: "o", hit: true },
      { text: "ne tw", hit: false },
      { text: "o", hit: true },
    ]);
    const e = fr("ab", "x*", "-", { regex: true });
    if (e.kind !== "ok") throw new Error();
    expect(findSegments("ab", e.regex).segments).toEqual([{ text: "ab", hit: false }]);
  });
});

/* ---------------------------------------------------------------- diff */

function lcsLength(a: string[], b: string[]): number {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}
const edits = (ops: DiffOp[]) => ops.filter((o) => o.type !== "equal").reduce((s, o) => s + o.items.length, 0);

describe("diffArrays", () => {
  it("known small cases", () => {
    expect(diffArrays([], [])).toEqual([]);
    expect(diffArrays(["a"], [])).toEqual([{ type: "delete", items: ["a"] }]);
    expect(diffArrays([], ["a", "b"])).toEqual([{ type: "insert", items: ["a", "b"] }]);
    expect(diffArrays(["a", "b", "c"], ["a", "b", "c"])).toEqual([{ type: "equal", items: ["a", "b", "c"] }]);
    expect(diffArrays(["a", "b", "c"], ["a", "x", "c"])).toEqual([
      { type: "equal", items: ["a"] },
      { type: "delete", items: ["b"] },
      { type: "insert", items: ["x"] },
      { type: "equal", items: ["c"] },
    ]);
    // Myers' paper example: ABCABBA -> CBABAC has edit distance 5.
    const ops = diffArrays([..."ABCABBA"], [..."CBABAC"]);
    expect(edits(ops)).toBe(5);
    expect(applyDiff([..."ABCABBA"], ops)).toEqual([..."CBABAC"]);
  });
  it("is minimal and reproduces the second sequence (randomized against LCS)", () => {
    let seed = 42;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let t = 0; t < 1500; t++) {
      const alpha = 1 + Math.floor(rnd() * 4);
      const gen = (n: number) => Array.from({ length: n }, () => String.fromCharCode(97 + Math.floor(rnd() * alpha)));
      const a = gen(Math.floor(rnd() * 14));
      const b = gen(Math.floor(rnd() * 14));
      const ops = diffArrays(a, b);
      expect(applyDiff(a, ops)).toEqual(b);
      expect(edits(ops)).toBe(a.length + b.length - 2 * lcsLength(a, b));
      for (let i = 1; i < ops.length; i++) expect(ops[i].type).not.toBe(ops[i - 1].type);
    }
  });
  it("custom key: equal runs carry the second sequence's items", () => {
    const ops = diffArrays(["Hello", "x"], ["hello", "x"], (s) => s.toLowerCase());
    expect(ops).toEqual([{ type: "equal", items: ["hello", "x"] }]);
  });
  it("few thousand lines is fast", () => {
    const a = Array.from({ length: 5000 }, (_, i) => "line " + ((i * 7919) % 10007));
    const b = a.map((l, i) => (i % 10 === 0 ? l + " changed" : l)).filter((_, i) => i % 13 !== 0);
    let t0 = performance.now();
    const ops = diffArrays(a, b);
    expect(performance.now() - t0).toBeLessThan(2000);
    expect(applyDiff(a, ops)).toEqual(b);
    const c = Array.from({ length: 3000 }, (_, i) => "a" + i);
    const d = Array.from({ length: 3000 }, (_, i) => "b" + i);
    t0 = performance.now();
    expect(edits(diffArrays(c, d))).toBe(6000);
    expect(performance.now() - t0).toBeLessThan(3000);
  });
});

describe("compareTexts", () => {
  const LEFT = "Dear team,\nThe meeting is on Monday at 10am.\nPlease bring the quarterly report.\nThanks,\nSam";
  const RIGHT = "Dear team,\nThe meeting is on Tuesday at 10am.\nPlease bring the quarterly report and your laptop.\nLunch will be provided.\nThanks,\nSam";

  it("matches the article example", () => {
    const r = compareTexts(LEFT, RIGHT);
    expect(r).toMatchObject({ added: 3, removed: 2, unchanged: 3, wordsAdded: 4, wordsRemoved: 1, identical: false });
    expect(r.rows.map((x) => [x.type, x.aNo, x.bNo])).toEqual([
      ["equal", 1, 1],
      ["delete", 2, undefined],
      ["delete", 3, undefined],
      ["insert", undefined, 2],
      ["insert", undefined, 3],
      ["insert", undefined, 4],
      ["equal", 4, 5],
      ["equal", 5, 6],
    ]);
    expect(r.rows[1].parts).toEqual([
      { type: "equal", text: "The meeting is on " },
      { type: "delete", text: "Monday" },
      { type: "equal", text: " at 10am." },
    ]);
    expect(r.rows[4].parts).toEqual([
      { type: "equal", text: "Please bring the quarterly report" },
      { type: "insert", text: " and your laptop" },
      { type: "equal", text: "." },
    ]);
    expect(r.rows[5].parts).toBeUndefined();
  });
  it("word parts rebuild each line exactly", () => {
    const r = compareTexts("a b, c!\nsame\nold line here", "a B, d!\nsame\nnew line there");
    for (const row of r.rows) if (row.parts) expect(row.parts.map((p) => p.text).join("")).toBe(row.text);
  });
  it("rows reproduce both texts", () => {
    const a = "1\n2\n3\n4\n5\n6";
    const b = "0\n1\n3\n4x\n5\n6\n7";
    const r = compareTexts(a, b);
    expect(r.rows.filter((x) => x.type !== "insert").map((x) => x.text).join("\n")).toBe(a);
    expect(r.rows.filter((x) => x.type !== "delete").map((x) => x.text).join("\n")).toBe(b);
  });
  it("options: ignore case and whitespace", () => {
    expect(compareTexts("Hello World\nsecond line", "hello world\nsecond line")).toMatchObject({ added: 1, removed: 1 });
    expect(compareTexts("Hello World\nsecond line", "hello world\nsecond line", { ...COMPARE_DEFAULTS, ignoreCase: true }).identical).toBe(true);
    const ws = ["total = a + b\n  return total", "total = a  +  b\nreturn total"] as const;
    expect(compareTexts(...ws)).toMatchObject({ added: 2, removed: 2 });
    expect(compareTexts(...ws, { ...COMPARE_DEFAULTS, ignoreWhitespace: true }).identical).toBe(true);
  });
  it("CRLF vs LF is identical; trailing newline is flagged", () => {
    expect(compareTexts("one\r\ntwo\r\n", "one\ntwo\n")).toMatchObject({ identical: true, trailingNewlineDiffers: false });
    expect(compareTexts("one\ntwo\n", "one\ntwo")).toMatchObject({ identical: true, trailingNewlineDiffers: true });
  });
  it("empty inputs", () => {
    expect(compareTexts("", "")).toMatchObject({ rows: [], identical: true });
    expect(compareTexts("", "a\nb")).toMatchObject({ added: 2, removed: 0 });
    expect(compareTexts("a", "")).toMatchObject({ added: 0, removed: 1 });
  });
  it("moved line = one delete + one insert", () => {
    expect(compareTexts("a\nb\nc\nd", "b\nc\nd\na")).toMatchObject({ added: 1, removed: 1, unchanged: 3 });
  });
  it("unicode tokens", () => {
    expect(tokenize("café, naïve 😀!")).toEqual(["café", ",", " ", "naïve", " ", "😀", "!"]);
    const w = diffWords("I like café", "I love café");
    expect(w.filter((o) => o.type !== "equal").map((o) => o.items.join(""))).toEqual(["like", "love"]);
  });
  it("collapseUnchanged keeps 3 lines of context", () => {
    const a = Array.from({ length: 20 }, (_, i) => "l" + i).join("\n");
    const b = a.replace("l10", "L10");
    const rows = collapseUnchanged(compareTexts(a, b).rows);
    expect(rows[0]).toEqual({ type: "skip", count: 7 });
    expect(rows.filter((r) => r.type === "skip")).toEqual([
      { type: "skip", count: 7 },
      { type: "skip", count: 6 },
    ]);
    expect(rows.length).toBe(1 + 3 + 2 + 3 + 1);
  });
});

/* -------------------------------------------------------------- render */

const change = (el: Element | null, value: string) => act(() => void fireEvent.change(el!, { target: { value } }));
const click = (el: Element | null) => act(() => void fireEvent.click(el!));
const val = (c: HTMLElement, sel: string) => (c.querySelector(sel) as HTMLTextAreaElement).value;
const txt = (c: HTMLElement, sel: string) => c.querySelector(sel)!.textContent;

describe("RemoveDuplicateLines component", () => {
  it("dedupes live and updates counts and options", () => {
    const { container: c } = render(<RemoveDuplicateLines />);
    expect(val(c, "#out")).toBe("apple\nbanana\nApple\ncherry\ndate");
    expect(txt(c, "#before")).toBe("7");
    expect(txt(c, "#removed")).toBe("2");
    click(c.querySelector("#caseInsensitive"));
    expect(val(c, "#out")).toBe("apple\nbanana\ncherry\ndate");
    click(c.querySelector('[data-keep="last"]'));
    expect(val(c, "#out")).toBe("Apple\nbanana\n  cherry\ndate");
    expect(c.querySelector('[data-keep="last"]')!.getAttribute("aria-pressed")).toBe("true");
    change(c.querySelector("#t"), "");
    expect(val(c, "#out")).toBe("");
    expect(txt(c, "#after")).toBe("0");
  });
});

describe("TextSorter component", () => {
  it("sorts in each mode and applies options", () => {
    const { container: c } = render(<TextSorter />);
    expect(val(c, "#out")).toBe("apple\nBanana\nCherry\nitem 1\nitem 10\nitem 2");
    click(c.querySelector('[data-m="natural"]'));
    expect(val(c, "#out")).toBe("apple\nBanana\nCherry\nitem 1\nitem 2\nitem 10");
    click(c.querySelector('[data-m="reverse"]'));
    expect(val(c, "#out")).toBe("item 1\nCherry\napple\nitem 2\nBanana\nitem 10");
    change(c.querySelector("#t"), "b\n\nB\na\nb");
    click(c.querySelector('[data-m="az"]'));
    click(c.querySelector("#unique"));
    click(c.querySelector("#removeEmpty"));
    expect(val(c, "#out")).toBe("a\nb");
    expect(txt(c, "#cnt")).toContain("3 removed");
    click(c.querySelector("#caseSensitive"));
    expect(val(c, "#out")).toBe("B\na\nb");
  });
  it("shuffle produces a permutation and can be re-run", () => {
    const { container: c } = render(<TextSorter />);
    change(c.querySelector("#t"), Array.from({ length: 30 }, (_, i) => "n" + i).join("\n"));
    click(c.querySelector('[data-m="shuffle"]'));
    const first = val(c, "#out");
    expect(first.split("\n").sort()).toEqual(Array.from({ length: 30 }, (_, i) => "n" + i).sort());
    click(c.querySelector('[data-m="shuffle"]'));
    // 30! orders: two identical shuffles in a row would be astronomically unlikely.
    expect(val(c, "#out")).not.toBe(first);
  });
});

describe("FindAndReplace component", () => {
  it("replaces live, counts and highlights with text nodes", () => {
    const { container: c } = render(<FindAndReplace />);
    expect(val(c, "#out")).toBe("The dog sat on the mat.\ndogs are curious; the dog next door is called Tom.");
    expect(txt(c, "#cnt")).toBe("3 matches, 3 replaced");
    expect(c.querySelectorAll("#preview mark").length).toBe(3);
    click(c.querySelector("#wholeWord"));
    expect(txt(c, "#cnt")).toBe("2 matches, 2 replaced");
    click(c.querySelector('[data-all="false"]'));
    expect(txt(c, "#cnt")).toBe("2 matches, 1 replaced");
  });
  it("treats markup in the text as text (no innerHTML)", () => {
    const { container: c } = render(<FindAndReplace />);
    change(c.querySelector("#t"), "<img src=x onerror=alert(1)> cat <b>cat</b>");
    expect(c.querySelector("#preview img")).toBeNull();
    expect(c.querySelector("#preview b")).toBeNull();
    expect(txt(c, "#preview")).toBe("<img src=x onerror=alert(1)> cat <b>cat</b>");
    expect(c.querySelectorAll("#preview mark").length).toBe(2);
  });
  it("invalid regex shows a notice, hides copy and empties output", () => {
    const { container: c } = render(<FindAndReplace />);
    click(c.querySelector("#regex"));
    change(c.querySelector("#find"), "(cat");
    expect(c.querySelector("#error")).not.toBeNull();
    expect(c.querySelector("#error")!.getAttribute("role")).toBe("alert");
    expect(txt(c, "#error")).toMatch(/not valid/);
    expect(val(c, "#out")).toBe("");
    expect(c.querySelector("#copy")).toBeNull();
    change(c.querySelector("#find"), "(c)at");
    change(c.querySelector("#replace"), "$1ow");
    expect(c.querySelector("#error")).toBeNull();
    expect(val(c, "#out")).toBe("The cow sat on the mat.\nCows are curious; the cow next door is called Tom.");
  });
});

describe("TextCompare component", () => {
  it("renders the diff rows, counts and word highlights", () => {
    const { container: c } = render(<TextCompare />);
    expect(txt(c, "#added")).toBe("3");
    expect(txt(c, "#removed")).toBe("2");
    expect(txt(c, "#unchanged")).toBe("3");
    expect(txt(c, "#words-added")).toBe("4");
    expect(c.querySelectorAll("#diff .diff-insert").length).toBe(3);
    expect(c.querySelectorAll("#diff .diff-delete").length).toBe(2);
    expect([...c.querySelectorAll("#diff ins")].map((e) => e.textContent)).toEqual(["Tuesday", " and your laptop"]);
    expect([...c.querySelectorAll("#diff del")].map((e) => e.textContent)).toEqual(["Monday"]);
    click(c.querySelector("#words"));
    expect(c.querySelectorAll("#diff ins").length).toBe(0);
    expect(c.querySelector("#words-added")).toBeNull();
  });
  it("identical texts show a notice; markup stays text", () => {
    const { container: c } = render(<TextCompare />);
    change(c.querySelector("#a"), "<b>x</b>\nY");
    change(c.querySelector("#b"), "<b>x</b>\ny");
    expect(c.querySelector("#diff b")).toBeNull();
    expect(txt(c, "#diff")).toContain("<b>x</b>");
    click(c.querySelector("#ignoreCase"));
    expect(c.querySelector("#diff")).toBeNull();
    expect(txt(c, "#status")).toMatch(/identical/);
  });
  it("hide unchanged lines collapses context", () => {
    const { container: c } = render(<TextCompare />);
    const a = Array.from({ length: 30 }, (_, i) => "line " + i).join("\n");
    change(c.querySelector("#a"), a);
    change(c.querySelector("#b"), a.replace("line 15", "line fifteen"));
    expect(c.querySelectorAll("#diff .diff-row").length).toBe(31);
    click(c.querySelector("#hide"));
    expect(c.querySelectorAll("#diff .diff-row").length).toBe(8);
    expect([...c.querySelectorAll("#diff .diff-skip")].map((e) => e.textContent)).toEqual(["12 unchanged lines", "11 unchanged lines"]);
  });
  it("empty inputs show a prompt", () => {
    const { container: c } = render(<TextCompare />);
    change(c.querySelector("#a"), "");
    change(c.querySelector("#b"), "");
    expect(txt(c, "#status")).toMatch(/Paste two versions/);
    expect(c.querySelector("#diff")).toBeNull();
  });
});
