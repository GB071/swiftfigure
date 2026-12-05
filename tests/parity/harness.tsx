// Parity harness: drive the old static page and the new React calculator with
// the same inputs and require identical output text.
//
// The old page runs in its own JSDOM with assets/js/main.js inlined, exactly
// as a browser would run it. The new component renders in Vitest's jsdom.
// Both are addressed by the same CSS selectors, so ported calculators keep
// the old element ids.

import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { expect } from "vitest";
import { noopContext } from "../setup";

// The old static pages, kept only as parity-test fixtures.
const ROOT = path.resolve(import.meta.dirname, "../legacy-site");
const MAIN_JS = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");

/** One interaction. Selectors are CSS; a bare id like "amount" means "#amount". */
export type Step =
  /** `newOnly`: a field the old page did not have, set on the new side only. */
  | { set: string; value: string; newOnly?: boolean }
  /** `react` overrides the selector on the new side, e.g. for renamed mode tabs. */
  | { click: string; react?: string };

export type Case = { name?: string; steps: Step[] };

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);

interface Driver {
  set(selector: string, value: string): void;
  click(selector: string): void;
  text(selector: string): string;
}

export function legacyDriver(file: string): Driver & { window: JSDOM["window"] } {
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
    window,
    set(s, value) {
      const el = q(s) as HTMLInputElement;
      el.value = value;
      el.dispatchEvent(new window.Event("input", { bubbles: true }));
      el.dispatchEvent(new window.Event("change", { bubbles: true }));
    },
    click(s) {
      q(s).dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
    },
    text(s) {
      return readText(q(s));
    },
  };
}

export function reactDriver(Component: ComponentType): Driver {
  const { container } = render(<Component />);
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
    text(s) {
      return readText(q(s));
    },
  };
}

// Status glyphs on the old pages are icons on the new site; compare the words.
const norm = (s: string) => s.replace(/[\u2713\u2717]\s?/g, "").replace(/\s+/g, " ").trim();

/** Visible text: `.value` for form fields (a textarea's live value is not its textContent), else textContent. */
function readText(el: Element) {
  const tag = el.tagName;
  if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return norm((el as HTMLInputElement).value);
  return norm(el.textContent || "");
}

function run(d: Driver, steps: Step[], side: "legacy" | "react") {
  for (const st of steps) {
    if ("set" in st) {
      if (!(st.newOnly && side === "legacy")) d.set(st.set, st.value);
    } else d.click(side === "react" && st.react ? st.react : st.click);
  }
}

/**
 * For each case, apply the steps to a fresh old page and a fresh new
 * component, then compare every output selector.
 */
export function expectParity(opts: { legacy: string; Component: ComponentType; outputs: string[]; cases: Case[] }) {
  for (const c of opts.cases) {
    const old = legacyDriver(opts.legacy);
    run(old, c.steps, "legacy");
    // The old pages wrote negative money as "$-50"; the new site writes "-$50"
    // (Intl formatting, 2026-11-30). Only the sign position differs.
    const want = opts.outputs.map((o) => old.text(o).replace(/\$-(?=\d)/g, "-$"));
    old.window.close();

    const neu = reactDriver(opts.Component);
    run(neu, c.steps, "react");
    const got = opts.outputs.map((o) => neu.text(o));

    const label = c.name || JSON.stringify(c.steps);
    expect(got, label).toEqual(want);
  }
}
