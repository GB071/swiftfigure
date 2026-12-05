"use client";

// Shareable result links: a calculator lists its inputs once, and
//  - on load, values in the address bar (?price=350000&rate=6) fill the form;
//  - the Share button (sharePage) adds the inputs that differ from the
//    defaults to the link it shares.
// The address bar itself is never rewritten while typing: history changes
// would count as extra page views in analytics. Canonical tags stay on the
// clean URL, so search engines see one page however it is shared.

import { useEffect, useRef, useState } from "react";

export type ShareField = {
  value: string;
  set: (v: string) => void;
  /** Allowed values for a choice; omit for a number. */
  options?: readonly string[];
  /** Allowed shape for a value that is neither (a list of rooms, say). */
  pattern?: RegExp;
};

/** Up to 12 digits before the point and 6 after; optional minus. */
const NUMBER = /^-?(\d{1,12}(\.\d{0,6})?|\.\d{1,6})$/;

/**
 * Values from a query string that are valid for these fields. Anything
 * unknown, malformed or outside a choice list is ignored, so a bad link
 * falls back to the defaults instead of breaking the page.
 */
export function readShareParams(search: string, fields: Record<string, { options?: readonly string[]; pattern?: RegExp }>): Record<string, string> {
  const params = new URLSearchParams(search);
  const out: Record<string, string> = {};
  for (const [key, field] of Object.entries(fields)) {
    const v = params.get(key);
    if (v === null) continue;
    const ok = field.options ? field.options.includes(v) : field.pattern ? field.pattern.test(v) : NUMBER.test(v);
    if (ok) out[key] = v;
  }
  return out;
}

/** Query string for the values that differ from the defaults ("" if none). */
export function buildShareQuery(values: Record<string, string>, defaults: Record<string, string>): string {
  const params = new URLSearchParams();
  for (const [key, v] of Object.entries(values)) if (v !== defaults[key]) params.set(key, v);
  const q = params.toString();
  return q ? "?" + q : "";
}

// The calculator on the current page (one per page).
let currentQuery: (() => string) | null = null;

/** The current page's link, with the calculator inputs when it has any. */
export function shareUrl(): string {
  const { origin, pathname } = window.location;
  return origin + pathname + (currentQuery ? currentQuery() : "");
}

/** Booleans as "1"/"0" for a share field. */
export function flag(value: boolean, set: (v: boolean) => void): ShareField {
  return { value: value ? "1" : "0", set: (v) => set(v === "1"), options: ["0", "1"] };
}

export function useShareInputs(fields: Record<string, ShareField>) {
  // Defaults are the values on the first render, before any link is applied.
  const [defaults] = useState(() => Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, f.value])));
  const latest = useRef(fields);
  useEffect(() => {
    latest.current = fields;
  });

  useEffect(() => {
    const found = readShareParams(window.location.search, latest.current);
    for (const [key, v] of Object.entries(found)) latest.current[key].set(v);

    currentQuery = () =>
      buildShareQuery(Object.fromEntries(Object.entries(latest.current).map(([k, f]) => [k, f.value])), defaults);
    return () => {
      currentQuery = null;
    };
  }, [defaults]);
}
