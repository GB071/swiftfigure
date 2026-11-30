// Figures for src/content/text/find-and-replace.ts.
// Run: node tools/figures/find-and-replace.mts
// Uses the same function as the tool component.
import { findReplace, FIND_DEFAULTS, type FindOptions } from "../../src/formulas/text-lines.ts";

const show = (text: string, find: string, rep: string, opts: Partial<FindOptions> = {}) => {
  const r = findReplace(text, find, rep, { ...FIND_DEFAULTS, ...opts });
  const o = JSON.stringify(opts);
  if (r.kind === "error") console.log(`find=${find} ${o} -> ERROR ${r.message}`);
  else console.log(`find=${find} rep=${rep} ${o} -> count=${r.count} replaced=${r.replaced} out=${JSON.stringify(r.output)}`);
};

const cat = "The cat sat on the mat.\nCats are curious; the cat next door is called Tom.";
console.log("== Default sample:", JSON.stringify(cat));
show(cat, "cat", "dog");
show(cat, "cat", "dog", { matchCase: true });
show(cat, "cat", "dog", { wholeWord: true });
show(cat, "cat", "dog", { matchCase: true, wholeWord: true });
show(cat, "cat", "dog", { all: false });
show(cat, "the", "a", { wholeWord: true });
show(cat, "the", "a", { wholeWord: true, matchCase: true });

console.log("\n== Regex: swap names");
show("Smith, John\nDoe, Jane", String.raw`(\w+), (\w+)`, "$2 $1", { regex: true });
console.log("\n== Regex: dates");
show("Due 2026-03-15, paid 2026-04-02.", String.raw`(\d{4})-(\d{2})-(\d{2})`, "$2/$3/$1", { regex: true });
show("Due 2026-03-15, paid 2026-04-02.", String.raw`(\d{4})-(\d{2})-(\d{2})`, "$3/$2/$1", { regex: true });
console.log("\n== Literal special characters");
show("Price: $5.00 (approx.)", "$5.00", "$6.50");
show("Price: $5.00 (approx.)", "$5.00", "$6.50", { regex: true });
show("a.b.c", ".", "-");
show("a.b.c", ".", "-", { regex: true });
console.log("\n== Whitespace cleanup");
show("one  two   three", " {2,}", " ", { regex: true });
console.log("\n== Trailing spaces and line starts (regex mode is multiline)");
show("alpha  \nbeta \ngamma", String.raw`[ \t]+$`, "", { regex: true });
show("alpha\nbeta\ngamma", "^", "- ", { regex: true });
console.log("\n== Wrap matches with $&");
show("Call 555-0100 or 555-0199.", String.raw`\d{3}-\d{4}`, "[$&]", { regex: true });
console.log("\n== Invalid regex");
show("abc", "(abc", "x", { regex: true });
show("abc", "[a-", "x", { regex: true });
console.log("\n== Accents whole word");
show("café cafés Café", "café", "tea", { wholeWord: true });
