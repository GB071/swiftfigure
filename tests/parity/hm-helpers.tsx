// Extra parity helpers for the health and math groups, built on harness.tsx.
//
// - Outputs may be "value:<selector>" to compare an input's value instead of
//   its text (the unit converters write their result into an input).
// - `now` fixes the clock on both sides: the old page runs in its own JSDOM
//   realm, which vi.setSystemTime does not reach, so its Date is replaced
//   in that window after load; the React side uses fake Date only.

import { cleanup } from "@testing-library/react";
import type { ComponentType } from "react";
import { expect, vi } from "vitest";
import { legacyDriver, reactDriver, type Case, type Step } from "./harness";
import { react, run as runX, type Options, type Step as XStep } from "./legacy-tools";

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);
// Status glyphs on the old pages are icons on the new site; compare the words.
const norm = (s: string) => s.replace(/[✓✗]\s?/g, "").replace(/\s+/g, " ").trim();

function read(doc: Document, out: string): string {
  const isValue = out.startsWith("value:");
  const s = sel(isValue ? out.slice(6) : out);
  const el = doc.querySelector(s);
  if (!el) throw new Error(`no element ${s}`);
  return isValue ? (el as HTMLInputElement).value : norm(el.textContent || "");
}

function run(d: { set(s: string, v: string): void; click(s: string): void }, steps: Step[], side: "legacy" | "react") {
  for (const st of steps) {
    if ("set" in st) d.set(st.set, st.value);
    else d.click(side === "react" && st.react ? st.react : st.click);
  }
}

/** Replace Date in a JSDOM window so that `new Date()` and `Date.now()` return `t`. */
function freezeWindowClock(win: Window & typeof globalThis, t: number) {
  (win as unknown as { eval(code: string): void }).eval(`(function(){
    var R = Date, T = ${t};
    function D() {
      if (!(this instanceof D)) return new R(T).toString();
      var a = Array.prototype.slice.call(arguments);
      return a.length ? new (Function.prototype.bind.apply(R, [null].concat(a)))() : new R(T);
    }
    D.prototype = R.prototype; D.now = function(){ return T; }; D.UTC = R.UTC; D.parse = R.parse;
    window.Date = D;
  })();`);
}

export function parity(opts: { legacy: string; Component: ComponentType; outputs: string[]; cases: Case[]; now?: number }) {
  for (const c of opts.cases) {
    const old = legacyDriver(opts.legacy);
    // The new site formats dates with en-GB instead of the old pages' en-IN.
    // Map the locale on the old side so the dates themselves are compared.
    (old.window as unknown as { eval(code: string): void }).eval(`(function(){
      var f = Date.prototype.toLocaleDateString;
      Date.prototype.toLocaleDateString = function (loc, o) { return f.call(this, loc === "en-IN" ? "en-GB" : loc, o); };
    })();`);
    if (opts.now !== undefined) freezeWindowClock(old.window as unknown as Window & typeof globalThis, opts.now);
    run(old, c.steps, "legacy");
    const want = opts.outputs.map((o) => read(old.window.document as unknown as Document, o));
    old.window.close();

    if (opts.now !== undefined) {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(opts.now);
    }
    try {
      const neu = reactDriver(opts.Component);
      run(neu, c.steps, "react");
      const got = opts.outputs.map((o) => read(document, o));
      expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
    } finally {
      cleanup();
      if (opts.now !== undefined) vi.useRealTimers();
    }
  }
}

/** Cartesian product of named value lists -> cases that set every input. */
export function grid(inputs: Record<string, string[]>, prefix: Step[] = []): Case[] {
  let cases: Step[][] = [prefix];
  for (const [id, values] of Object.entries(inputs)) cases = cases.flatMap((steps) => values.map((v) => [...steps, { set: id, value: v }]));
  return cases.map((steps) => ({ steps }));
}

/**
 * Run `fn` with the process time zone set to `tz`, then restore it. Node
 * applies a changed process.env.TZ immediately, to both the test realm and
 * the old page's JSDOM window.
 */
export function inZone<T>(tz: string, fn: () => T): T {
  const original = process.env.TZ;
  process.env.TZ = tz;
  try {
    return fn();
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
}

/** Zones for the time-zone safety tests: west of UTC, UTC, far east (and across the date line). */
export const TZ_ZONES = ["America/Los_Angeles", "America/New_York", "UTC", "Asia/Kathmandu", "Pacific/Auckland"];

/** Render `Component` fresh, apply `steps`, and read `outputs` (legacy-tools read specs). */
export function readAfter(Component: ComponentType, steps: XStep[], outputs: string[], options: Options = {}): string[] {
  const d = react(Component, options);
  try {
    runX(d, steps, "react");
    return outputs.map((o) => d.read(o));
  } finally {
    d.close();
  }
}
