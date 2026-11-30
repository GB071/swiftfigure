// Every browser-storage key the site uses must be listed in
// src/lib/site-storage.ts, which drives the cookie policy table and the
// Privacy settings page. An unlisted key would make the policy untrue.
import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { STORED_ITEMS } from "../src/lib/site-storage";

const SRC = path.resolve(import.meta.dirname, "../src");

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : /\.tsx?$/.test(e.name) ? [p] : [];
  });
}

it("every localStorage key in src/ is listed in site-storage.ts", () => {
  const listed = (k: string) => STORED_ITEMS.some((i) => (i.prefix ? k.startsWith(i.key) : i.key === k || i.legacy?.includes(k)));
  const unlisted: string[] = [];
  for (const f of files(SRC)) {
    const s = fs.readFileSync(f, "utf8");
    if (!/localStorage|sessionStorage/.test(s)) continue;
    // Keys appear as KEY constants or as literal arguments to the storage helpers.
    const keys = [
      ...s.matchAll(/const \w*KEY\w* = "([^"]+)"/g),
      ...s.matchAll(/(?:getItem|setItem|removeItem)\("([^"]+)"/g),
      ...s.matchAll(/=> "([a-z]+_[a-z_]*)" \+/g), // key builders such as "pomo_done_" + date
    ].map((m) => m[1]);
    for (const k of keys) if (!listed(k)) unlisted.push(`${path.relative(SRC, f)}: ${k}`);
  }
  expect(unlisted).toEqual([]);
});

it("the site sets no cookies", () => {
  const hits = files(SRC).filter((f) => /document\.cookie\s*=/.test(fs.readFileSync(f, "utf8")));
  expect(hits.map((f) => path.relative(SRC, f))).toEqual([]);
});
