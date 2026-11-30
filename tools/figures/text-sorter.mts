// Figures for src/content/text/text-sorter.ts.
// Run: node tools/figures/text-sorter.mts
// Uses the same function as the tool component.
import { sortLines, SORT_DEFAULTS, type SortMode } from "../../src/formulas/text-lines.ts";

const show = (text: string, mode: SortMode, opts = {}) => {
  const r = sortLines(text, mode, { ...SORT_DEFAULTS, ...opts });
  console.log(`${mode.padEnd(10)} ${JSON.stringify(opts).padEnd(26)} ${JSON.stringify(r.output.split("\n"))} lines=${r.lines} removed=${r.removed}`);
};

const files = "file10.txt\nfile2.txt\nFile1.txt\nfile1.txt\nfile20.txt";
console.log("== Files:", JSON.stringify(files.split("\n")));
for (const m of ["az", "za", "natural"] as SortMode[]) show(files, m);
show(files, "az", { caseSensitive: true });
show(files, "natural", { caseSensitive: true });

const items = "item 10\nBanana\nitem 2\napple\nCherry\nitem 1";
console.log("\n== Default sample:", JSON.stringify(items.split("\n")));
for (const m of ["az", "za", "natural", "length", "lengthDesc", "reverse"] as SortMode[]) show(items, m);
show(items, "az", { caseSensitive: true });

const versions = "v1.10.0\nv1.2.0\nv1.9.3\nv2.0.0\nv1.2.10";
console.log("\n== Versions:", JSON.stringify(versions.split("\n")));
show(versions, "az");
show(versions, "natural");

const dupes = "pear\n\nPear\nfig\npear\n\nkiwi";
console.log("\n== Duplicates/empty:", JSON.stringify(dupes.split("\n")));
show(dupes, "az", { unique: true, removeEmpty: true });
show(dupes, "az", { unique: true, removeEmpty: true, caseSensitive: true });

const accents = "zebra\nÉclair\neclair\napple\nÄpfel";
console.log("\n== Accents:", JSON.stringify(accents.split("\n")));
show(accents, "az");
show(accents, "az", { caseSensitive: true });

const indented = "beta\n  zeta\nalpha";
console.log("\n== Leading spaces:", JSON.stringify(indented.split("\n")));
show(indented, "az");
show(indented, "az", { caseSensitive: true });
