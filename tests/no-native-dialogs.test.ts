// The site never uses browser dialogs (alert, confirm, prompt); messages are
// shown in the page with <Notice> / useFlash() from src/components/notice.tsx.
import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";

const SRC = path.resolve(import.meta.dirname, "../src");

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : /\.(tsx?|css)$/.test(e.name) ? [p] : [];
  });
}

it("no alert(), confirm() or prompt() in site code", () => {
  const hits: string[] = [];
  for (const f of files(SRC)) {
    if (f.includes(`${path.sep}content${path.sep}`)) continue; // article prose may show such code as text
    fs.readFileSync(f, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (/^\s*(\/\/|\*)/.test(line)) return;
        if (/(^|[^\w.])(window\.)?(alert|confirm|prompt)\s*\(/.test(line)) hits.push(`${path.relative(SRC, f)}:${i + 1}: ${line.trim()}`);
      });
  }
  expect(hits).toEqual([]);
});
