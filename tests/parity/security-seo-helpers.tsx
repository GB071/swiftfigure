// Parity helpers for the security and SEO tools.
//
// harness.tsx compares textContent, but these tools write their results into
// <textarea>/<input> values and meter widths, and two of them need hooks in
// the old page's JSDOM before its script runs (Web Crypto for the hash
// generator, a deterministic canvas for the meta title checker). This file
// mirrors harness.tsx's legacy driver with those additions.
//
// Output selectors: "id" or a CSS selector. Form fields (input, textarea,
// select) are read by value, everything else by normalised textContent.
// A suffix picks something else: "@width" (style.width), "@fontSize",
// "@placeholder", "@class".

import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { expect } from "vitest";
import { noopContext } from "../setup";
import type { Case, Step } from "./harness";

// The old static pages, kept only as parity-test fixtures.
const ROOT = path.resolve(import.meta.dirname, "../legacy-site");
const MAIN_JS = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);
// Status glyphs on the old pages are icons on the new site; compare the words.
const norm = (s: string) => s.replace(/[✓✗]\s?/g, "").replace(/\s+/g, " ").trim();

export function readOut(root: ParentNode, out: string): string {
  const [s, attr] = out.split("@");
  const el = root.querySelector(sel(s)) as HTMLElement | null;
  if (!el) throw new Error(`no element ${s}`);
  if (attr === "width") return el.style.width;
  if (attr === "fontSize") return el.style.fontSize;
  if (attr === "placeholder") return el.getAttribute("placeholder") || "";
  if (attr === "class") return el.className;
  if (el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.tagName === "SELECT") return (el as HTMLInputElement).value;
  return norm(el.textContent || "");
}

export interface Side {
  set(selector: string, value: string): void;
  click(selector: string): void;
  read(out: string): string;
  close(): void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type BeforeParse = (window: any) => void;

export function legacySide(file: string, beforeParse?: BeforeParse): Side {
  const html = fs
    .readFileSync(path.join(ROOT, file), "utf8")
    .replace(/<script src="[^"]*main\.js"><\/script>/, () => `<script>${MAIN_JS}</script>`);
  const dom = new JSDOM(html, {
    url: "http://localhost/" + file,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.HTMLCanvasElement.prototype.getContext = (() => noopContext()) as never;
      window.scrollTo = () => {};
      window.HTMLElement.prototype.scrollIntoView = () => {};
      beforeParse?.(window);
    },
  });
  const { window } = dom;
  const doc = window.document;
  const q = (s: string) => {
    const el = doc.querySelector(sel(s));
    if (!el) throw new Error(`legacy ${file}: no element ${s}`);
    return el as HTMLElement;
  };
  return {
    set(s, value) {
      const el = q(s) as HTMLInputElement;
      el.value = value;
      el.dispatchEvent(new window.Event("input", { bubbles: true }));
      el.dispatchEvent(new window.Event("change", { bubbles: true }));
    },
    click(s) {
      q(s).dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
    },
    read: (o) => readOut(doc, o),
    close: () => window.close(),
  };
}

export function reactSide(Component: ComponentType): Side {
  const { container, unmount } = render(<Component />);
  const q = (s: string) => {
    const el = container.querySelector(sel(s));
    if (!el) throw new Error(`react: no element ${s}`);
    return el as HTMLElement;
  };
  return {
    set(s, value) {
      act(() => {
        fireEvent.change(q(s), { target: { value } });
      });
    },
    click(s) {
      act(() => {
        fireEvent.click(q(s));
      });
    },
    read: (o) => readOut(container, o),
    close: unmount,
  };
}

export function runSteps(d: Side, steps: Step[], side: "legacy" | "react") {
  for (const st of steps) {
    if ("set" in st) d.set(st.set, st.value);
    else d.click(side === "react" && st.react ? st.react : st.click);
  }
}

/**
 * Like harness expectParity, reading values as well as text. `random` lists
 * outputs that differ run to run: they are not compared, but `check` is run
 * on each side's values so both sides must satisfy the same rules.
 */
export function expectValueParity(opts: {
  legacy: string;
  Component: ComponentType;
  outputs: string[];
  cases: Case[];
  random?: { outputs: string[]; check: (values: string[], c: Case, side: "legacy" | "react") => void };
  beforeParse?: BeforeParse;
  /** Applied to every compared output on both sides. */
  normalize?: (value: string) => string;
}) {
  const norm = opts.normalize ?? ((v: string) => v);
  for (const c of opts.cases) {
    const label = c.name || JSON.stringify(c.steps);
    const results: Record<string, string[]> = {};
    for (const side of ["legacy", "react"] as const) {
      const d = side === "legacy" ? legacySide(opts.legacy, opts.beforeParse) : reactSide(opts.Component);
      runSteps(d, c.steps, side);
      results[side] = opts.outputs.map((o) => norm(d.read(o)));
      if (opts.random) {
        const vals = opts.random.outputs.map((o) => d.read(o));
        try {
          opts.random.check(vals, c, side);
        } catch (e) {
          (e as Error).message = `${side} ${label}: ${(e as Error).message}`;
          throw e;
        }
      }
      d.close();
    }
    expect(results.react, label).toEqual(results.legacy);
  }
}
