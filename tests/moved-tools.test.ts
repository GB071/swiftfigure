// Tool addresses (2026-12-11). A tool's address may use a category that is
// not shown yet (/construction/square-footage-calculator is listed under
// Math until Construction exists). Moved addresses must redirect, and
// stored ids from before a move map over.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/site/config";
import { MOVED_TOOLS, currentToolId, formerToolIds } from "@/site/moved";
import { TOOLS } from "@/site/tools";

const redirects = readFileSync("public/_redirects", "utf8")
  .split(/\r?\n/)
  .filter((l) => l.trim() && !l.startsWith("#"))
  .map((l) => l.trim().split(/\s+/));

const ids = new Set(TOOLS.map((t) => t.id));
const categories = new Set(Object.keys(CATEGORIES));

describe("moved tools", () => {
  for (const [from, to] of Object.entries(MOVED_TOOLS)) {
    it(`${from} -> ${to}`, () => {
      expect(ids.has(to), "new id is a tool").toBe(true);
      expect(ids.has(from), "old id is no longer a tool").toBe(false);
      expect(redirects).toContainEqual([`/${from}`, `/${to}`, "301"]);
      expect(currentToolId(from)).toBe(to);
      expect(formerToolIds(to)).toContain(from);
    });
  }

  it("redirects go straight to a live page, never through another redirect", () => {
    const sources = new Set(redirects.map(([f]) => f));
    for (const [, to] of redirects) {
      const t = to.slice(1);
      expect(ids.has(t) || categories.has(t), to).toBe(true);
      expect(sources.has(to), `${to} is itself redirected`).toBe(false);
    }
  });
});

describe("address sections without a category page", () => {
  const sections = [...new Set(TOOLS.map((t) => t.id.split("/")[0]))].filter((s) => !categories.has(s));

  it("every tool is listed under a real category", () => {
    for (const t of TOOLS) expect(categories.has(t.category), t.id).toBe(true);
  });

  for (const s of sections) {
    it(`/${s} sends visitors to where its tools are listed`, () => {
      const listed = [...new Set(TOOLS.filter((t) => t.id.startsWith(s + "/")).map((t) => t.category))];
      const rule = redirects.find(([f]) => f === `/${s}`);
      expect(rule, `add "/${s} /<category> 302" to public/_redirects`).toBeTruthy();
      expect(listed).toContain(rule![1].slice(1));
      expect(rule![2]).toBe("302");
    });
  }
});
