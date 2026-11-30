// Figures for src/content/text/text-compare.ts.
// Run: node tools/figures/text-compare.mts
// Uses the same function as the tool component.
import { compareTexts, COMPARE_DEFAULTS, type CompareOptions } from "../../src/formulas/diff.ts";

const show = (label: string, a: string, b: string, opts: Partial<CompareOptions> = {}) => {
  const r = compareTexts(a, b, { ...COMPARE_DEFAULTS, ...opts });
  console.log(`-- ${label} ${JSON.stringify(opts)}`);
  console.log(`added=${r.added} removed=${r.removed} unchanged=${r.unchanged} wordsAdded=${r.wordsAdded} wordsRemoved=${r.wordsRemoved} identical=${r.identical} trailingNL=${r.trailingNewlineDiffers}`);
  for (const row of r.rows) {
    const sign = row.type === "insert" ? "+" : row.type === "delete" ? "-" : " ";
    const parts = row.parts ? "   " + row.parts.map((p) => (p.type === "equal" ? p.text : p.type === "insert" ? `{+${p.text}+}` : `[-${p.text}-]`)).join("") : "";
    console.log(`${String(row.aNo ?? "").padStart(3)} ${String(row.bNo ?? "").padStart(3)} ${sign} ${row.text}${parts}`);
  }
};

const L = "Dear team,\nThe meeting is on Monday at 10am.\nPlease bring the quarterly report.\nThanks,\nSam";
const R = "Dear team,\nThe meeting is on Tuesday at 10am.\nPlease bring the quarterly report and your laptop.\nLunch will be provided.\nThanks,\nSam";
show("default sample", L, R);
show("default sample, lines only", L, R, { words: false });

show("case", "Hello World\nsecond line", "hello world\nsecond line");
show("case ignored", "Hello World\nsecond line", "hello world\nsecond line", { ignoreCase: true });
show("whitespace", "total = a + b\n  return total", "total = a  +  b\nreturn total");
show("whitespace ignored", "total = a + b\n  return total", "total = a  +  b\nreturn total", { ignoreWhitespace: true });
show("CRLF vs LF", "one\r\ntwo\r\n", "one\ntwo\n");
show("trailing newline", "one\ntwo\n", "one\ntwo");
show("moved line", "a\nb\nc\nd", "b\nc\nd\na");
