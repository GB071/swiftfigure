// Lists every rate review that is overdue or due within 30 days, from the
// `review: { checked, by }` entries in src/formulas/*.ts. Run by
// `npm run check`; always exits 0 (tests/rates-review.test.ts is what fails
// on an overdue review). Usage: node tools/dev/rates-due.mjs [days]
//
// Refresh steps: docs/project/rate-calendar.md.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const days = Number(process.argv[2] ?? 30);
const dir = join(import.meta.dirname, "..", "..", "src", "formulas");
const today = new Date().toISOString().slice(0, 10);
const DAY = 86_400_000;
const due = [];

for (const name of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  const src = readFileSync(join(dir, name), "utf8");
  for (const m of src.matchAll(/export const (\w+)[^=]*= \{\s*review: \{ checked: "([\d-]+)", by: "([\d-]+)"/g)) {
    const left = Math.round((Date.parse(m[3]) - Date.parse(today)) / DAY);
    if (left <= days) due.push({ file: name, name: m[1], checked: m[2], by: m[3], left });
  }
}

due.sort((a, b) => a.by.localeCompare(b.by));
if (!due.length) {
  console.log(`Rate reviews: none due in the next ${days} days.`);
} else {
  console.log(`Rate reviews due in the next ${days} days (see docs/project/rate-calendar.md):`);
  for (const d of due) {
    const when = d.left < 0 ? `OVERDUE by ${-d.left} days` : `${d.left} days left`;
    console.log(`  ${d.by}  ${when.padEnd(20)} src/formulas/${d.file} (${d.name}, checked ${d.checked})`);
  }
}
