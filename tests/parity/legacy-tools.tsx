// Extra parity helpers for tools whose output depends on the clock, on random
// numbers or on saved data (time, generators and productivity groups).
//
// harness.tsx runs the old page's script during construction, so there is no
// way to seed localStorage, freeze the clock or fix the random numbers before
// it runs. This file loads the old page the same way (main.js inlined, no-op
// canvas) but installs those hooks first:
// - a manual clock on the old window (its own Date, setTimeout, setInterval);
//   vi.useFakeTimers() only reaches the test realm, not the JSDOM window;
// - seeded Math.random and crypto.getRandomValues on both sides;
// - localStorage seeding on both sides.

import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { expect, vi } from "vitest";
import { noopContext } from "../setup";

// The old static pages, kept only as parity-test fixtures.
const ROOT = path.resolve(import.meta.dirname, "../legacy-site");
const MAIN_JS = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);
// Status glyphs on the old pages are icons on the new site; compare the words.
const norm = (s: string) => s.replace(/[✓✗]\s?/g, "").replace(/\s+/g, " ").trim();

/* ------------------------------------------------------------- Randomness */

/** mulberry32: small seeded PRNG giving floats in [0, 1). */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type RandomTarget = { Math: { random: () => number }; crypto: { getRandomValues: (a: never) => unknown } };

/** Route Math.random and crypto.getRandomValues of `target` through one seeded stream. */
function seedTarget(target: RandomTarget, seed: number) {
  const next = seeded(seed);
  target.Math.random = () => next();
  target.crypto.getRandomValues = ((arr: Uint32Array) => {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(next() * 4294967296);
    return arr;
  }) as never;
}

/* ------------------------------------------------------------ Legacy clock */

type Timer = { id: number; fn: () => void; ms: number; at: number; repeat: boolean };

function installClock(win: JSDOM["window"], start: number) {
  let now = start;
  let seq = 1;
  const timers = new Map<number, Timer>();
  const RealDate = win.Date as DateConstructor;
  class FakeDate extends RealDate {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(now);
      else super(...(args as [number]));
    }
    static now() {
      return now;
    }
  }
  const w = win as unknown as Record<string, unknown>;
  w.Date = FakeDate;
  const add = (fn: () => void, ms = 0, repeat = false) => {
    const id = seq++;
    timers.set(id, { id, fn, ms: Math.max(ms, 1), at: now + Math.max(ms, 1), repeat });
    return id;
  };
  w.setTimeout = (fn: () => void, ms?: number) => add(fn, ms, false);
  w.setInterval = (fn: () => void, ms?: number) => add(fn, ms, true);
  w.clearTimeout = w.clearInterval = (id: number) => timers.delete(id);
  return {
    advance(ms: number) {
      const end = now + ms;
      for (;;) {
        let next: Timer | null = null;
        for (const t of timers.values()) if (t.at <= end && (!next || t.at < next.at || (t.at === next.at && t.id < next.id))) next = t;
        if (!next) break;
        now = next.at;
        if (next.repeat) next.at += next.ms;
        else timers.delete(next.id);
        next.fn();
      }
      now = end;
    },
  };
}

/* ----------------------------------------------------------------- Drivers */

export type Step =
  | { set: string; value: string }
  | { click: string; react?: string }
  /** Reseed the random streams on both sides. */
  | { reseed: number }
  /** Advance both clocks by `ms`, one second at a time. */
  | { advance: number }
  /** Key press (keydown) on an element. */
  | { key: string; on: string };

export type Case = { name?: string; steps: Step[]; storage?: Record<string, string> };

export interface Driver {
  set(s: string, value: string): void;
  click(s: string): void;
  key(s: string, key: string): void;
  reseed(seed: number): void;
  advance(ms: number): void;
  /** Text content; "value:<sel>" a form value; "attr:<name>:<sel>" an attribute; "storage:<key>" localStorage; "doctitle"; "classes:<sel>", "checked:<sel>", "values:<sel>". */
  read(spec: string): string;
  el(s: string): Element | null;
  close(): void;
}

export type Options = {
  /** Fixed clock start (ms since epoch); omit for the real clock. */
  now?: number;
  /** Seed for Math.random / crypto.getRandomValues before the page runs. */
  seed?: number;
  storage?: Record<string, string>;
  /** Replace or add scripts in the old page, e.g. a library stub. */
  patchHtml?: (html: string) => string;
};

function reader(q: (s: string) => Element, doc: Document, getStorage: (k: string) => string | null) {
  return (spec: string) => {
    if (spec === "doctitle") return doc.title;
    // "classes:<sel>" and "checked:<sel>" summarise every match, in order.
    if (spec.startsWith("classes:")) return Array.from(doc.querySelectorAll(spec.slice(8)), (e) => e.className).join("|");
    if (spec.startsWith("values:")) return Array.from(doc.querySelectorAll(spec.slice(7)), (e) => (e as HTMLInputElement).value).join("|");
    if (spec.startsWith("checked:")) return Array.from(doc.querySelectorAll(spec.slice(8)), (e) => String((e as HTMLInputElement).checked)).join("|");
    // "texts:<sel>": the words of every match (icons and glyphs aside).
    if (spec.startsWith("texts:")) return Array.from(doc.querySelectorAll(spec.slice(6)), (e) => norm(e.textContent || "")).join("|");
    if (spec.startsWith("storage:")) return String(getStorage(spec.slice(8)));
    if (spec.startsWith("value:")) return (q(spec.slice(6)) as HTMLInputElement).value;
    if (spec.startsWith("attr:")) {
      const [, name, ...rest] = spec.split(":");
      return String(q(rest.join(":")).getAttribute(name));
    }
    return norm(q(spec).textContent || "");
  };
}

export function legacy(file: string, opts: Options = {}): Driver {
  let html = fs
    .readFileSync(path.join(ROOT, file), "utf8")
    .replace(/<script src="[^"]*main\.js"><\/script>/, () => `<script>${MAIN_JS}</script>`);
  if (opts.patchHtml) html = opts.patchHtml(html);
  let clock: ReturnType<typeof installClock> | null = null;
  const dom = new JSDOM(html, {
    url: "http://localhost/" + file,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.HTMLCanvasElement.prototype.getContext = (() => noopContext()) as never;
      window.scrollTo = () => {};
      window.HTMLElement.prototype.scrollIntoView = () => {};
      window.alert = () => {};
      if (opts.now != null) clock = installClock(window, opts.now);
      if (opts.seed != null) seedTarget(window as unknown as RandomTarget, opts.seed);
      for (const [k, v] of Object.entries(opts.storage || {})) window.localStorage.setItem(k, v);
    },
  });
  const { window } = dom;
  const q = (s: string) => {
    const el = window.document.querySelector(sel(s));
    if (!el) throw new Error(`legacy ${file}: no element ${s}`);
    return el;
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
    key(s, key) {
      q(s).dispatchEvent(new window.KeyboardEvent("keydown", { key, bubbles: true }));
    },
    reseed(seed) {
      seedTarget(window as unknown as RandomTarget, seed);
    },
    advance(ms) {
      if (!clock) throw new Error("legacy clock not installed");
      clock.advance(ms);
    },
    read: reader(q, window.document, (k) => window.localStorage.getItem(k)),
    el: (s) => window.document.querySelector(sel(s)),
    close: () => window.close(),
  };
}

export function react(Component: ComponentType, opts: Options = {}): Driver {
  if (opts.now != null) {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    vi.setSystemTime(opts.now);
  }
  const target = { Math: { random: Math.random }, crypto: { getRandomValues: crypto.getRandomValues.bind(crypto) } } as RandomTarget;
  const install = (seed: number) => {
    seedTarget(target, seed);
    vi.spyOn(Math, "random").mockImplementation(() => target.Math.random());
    vi.spyOn(crypto, "getRandomValues").mockImplementation(((a: never) => target.crypto.getRandomValues(a)) as never);
  };
  if (opts.seed != null) install(opts.seed);
  vi.spyOn(window, "alert").mockImplementation(() => {});
  for (const [k, v] of Object.entries(opts.storage || {})) localStorage.setItem(k, v);
  const { container, unmount } = render(<Component />);
  const q = (s: string) => {
    const el = container.querySelector(sel(s));
    if (!el) throw new Error(`react: no element ${s}`);
    return el;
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
    key(s, key) {
      act(() => {
        fireEvent.keyDown(q(s), { key });
      });
    },
    reseed(seed) {
      install(seed);
    },
    advance(ms) {
      act(() => {
        vi.advanceTimersByTime(ms);
      });
    },
    read: reader(q, document, (k) => localStorage.getItem(k)),
    el: (s) => container.querySelector(sel(s)),
    close() {
      unmount();
      vi.restoreAllMocks();
      if (opts.now != null) vi.useRealTimers();
      localStorage.clear();
    },
  };
}

export function run(d: Driver, steps: Step[], side: "legacy" | "react") {
  for (const st of steps) {
    if ("set" in st) d.set(st.set, st.value);
    else if ("click" in st) d.click(side === "react" && st.react ? st.react : st.click);
    else if ("reseed" in st) d.reseed(st.reseed);
    else if ("key" in st) d.key(st.on, st.key);
    else for (let t = 0; t < st.advance; t += 1000) d.advance(Math.min(1000, st.advance - t));
  }
}

/**
 * Same contract as harness.expectParity, plus clock, seed and storage
 * options. Each case gets a fresh old page and a fresh component.
 */
export function expectParityX(opts: {
  legacy: string;
  Component: ComponentType;
  outputs: string[];
  cases: Case[];
  options?: Options;
  /** Adjust the old page's output before comparing, for intended differences. */
  legacyFix?: (output: string, selector: string) => string;
}) {
  for (const c of opts.cases) {
    const o = { ...opts.options, storage: { ...opts.options?.storage, ...c.storage } };
    const old = legacy(opts.legacy, o);
    run(old, c.steps, "legacy");
    const want = opts.outputs.map((s) => (opts.legacyFix ? opts.legacyFix(old.read(s), s) : old.read(s)));
    old.close();

    const neu = react(opts.Component, o);
    run(neu, c.steps, "react");
    const got = opts.outputs.map((s) => neu.read(s));
    neu.close();

    expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
  }
}
