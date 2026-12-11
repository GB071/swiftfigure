// A tool that sends what the visitor enters to a server must not promise that
// it runs in the browser or that nothing is uploaded (2026-12-11). Mark such
// a tool with `usesServer: true` in src/site/tools.ts; this test then checks
// its card text, its article (src/content/<id>.ts) and its category's text.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/site/config";
import { TOOLS } from "@/site/tools";
import type { Tool } from "@/site/types";

/** Promises that are only true for tools that work entirely on the device. */
export const BROWSER_ONLY_CLAIM =
  /in your browser|on your (own )?device|never (sent|uploaded|leaves|stored)|nothing (you type |you enter )?(is )?(sent|uploaded|stored|leaves)|not (sent|uploaded) to|never leaves|stays on your|privately|without uploading/i;

/** Every place a tool's own claims appear. */
export function claimProblems(tool: Tool, article: string): string[] {
  const out: string[] = [];
  const check = (where: string, text: string) => {
    const m = text.match(BROWSER_ONLY_CLAIM);
    if (m) out.push(`${tool.id}: ${where} says "${m[0]}"`);
  };
  check("card text (tools.ts desc)", tool.desc);
  check("article (src/content)", article);
  const cat = CATEGORIES[tool.category];
  check(`category "${tool.category}" description`, cat.description);
  check(`category "${tool.category}" tagline`, cat.tagline);
  return out;
}

describe("browser-only claims", () => {
  it("no server-based tool promises that it runs in the browser", () => {
    const problems = TOOLS.filter((t) => t.usesServer).flatMap((t) =>
      claimProblems(t, readFileSync(`src/content/${t.id}.ts`, "utf8")),
    );
    expect(problems, "Reword these before the tool goes live, and update the privacy policy:\n" + problems.join("\n")).toEqual([]);
  });

  it("catches the promises the site uses today", () => {
    const tool = TOOLS.find((t) => t.id === "image/compress-image")!;
    const article = readFileSync(`src/content/${tool.id}.ts`, "utf8");
    // If this tool were marked as server-based, its card and article would be flagged.
    const found = claimProblems({ ...tool, usesServer: true }, article).join("\n");
    expect(found).toContain("card text");
    expect(found).toContain("article");
    for (const phrase of ["Your files are never uploaded", "Nothing is sent to a server", "in your browser", "stays on your device"])
      expect(BROWSER_ONLY_CLAIM.test(phrase), phrase).toBe(true);
    expect(BROWSER_ONLY_CLAIM.test("Upload a file and we convert it on our server.")).toBe(false);
  });
});
