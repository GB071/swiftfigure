// JSON error location (formatter and validator) and bulk URL encoding,
// added 2026-12-03. Oracles: V8's JSON.parse (validity, and the "position N"
// it reports) and the ECMAScript encodeURI/decodeURI built-ins.
import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import JsonFormatter from "@/calculators/developer/json-formatter";
import JsonValidator from "@/calculators/developer/json-validator";
import UrlEncodeDecode from "@/calculators/developer/url-encode-decode";
import { jsonErrorIndex, jsonErrorPlace } from "@/formulas/data-convert";
import { urlTransform, urlTransformLines } from "@/formulas/text-tools";

const el = (id: string) => document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement;
const txt = (id: string) => (document.getElementById(id)?.textContent ?? "").replace(/\s+/g, " ").trim();
const type = (id: string, value: string) =>
  act(() => {
    fireEvent.change(el(id), { target: { value } });
  });
const click = (sel: string) =>
  act(() => {
    fireEvent.click(document.querySelector(sel)!);
  });

/** V8's verdict: null when valid, else the error position it reports (or -1 when it gives none). */
function v8(src: string): number | null {
  try {
    JSON.parse(src);
    return null;
  } catch (e) {
    const m = (e as Error).message.match(/position (\d+)/);
    return m ? +m[1] : -1;
  }
}

const BS = String.fromCharCode(92);
const VALID = [
  '{"name":"SwiftFigure","free":true,"n":null,"x":-1.5e-3,"list":[1,2,{"a":[]}],"s":"q' + BS + '"' + BS + "u00e9" + BS + 'n"}',
  '[0, -0, 10, 1.25, 2E+5, 3e-2, "", " ", true, false, null, {}, []]',
  '\n  {\n\t"deep": {"a": {"b": {"c": [1, [2, [3]]]}}}\n}\r\n',
  '"just a string"',
  "42",
];

// Small deterministic PRNG so failures are reproducible.
function rng(seed: number) {
  return () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
}

describe("JSON error location", () => {
  it("agrees with JSON.parse on validity and error position for hand-picked cases", () => {
    const cases = [
      ...VALID,
      '{"a":1,}', "{a:1}", "{'a':1}", "[1,2", "[1 2]", '{"a":1}x', '"abc', '"a' + BS + 'x"', '"' + BS + 'u12G4"', "01", "-", "1.", "1e",
      ".5", "tru", "nul", "fals", '{"a" 1}', "[,]", "", "   ", '{"s":"line\nbreak"}', '{\n  "a": 1\n  "b": 2\n}', "[1,]", '{"a":1,,"b":2}',
      "+1", "NaN", "[1]]", '{"a":[1,2}', "﻿{}",
    ];
    for (const c of cases) {
      const want = v8(c);
      const got = jsonErrorIndex(c);
      expect(got === null, JSON.stringify(c)).toBe(want === null);
      if (want !== null && want >= 0) expect(got, JSON.stringify(c)).toBe(want);
    }
  });

  it("agrees with JSON.parse on 3,000 random one-character edits of valid JSON", () => {
    const r = rng(7);
    const ALPHABET = '{}[],:"' + BS + " \n\t0123456789-+.eEtrufalsn" + "xé";
    let checked = 0;
    for (let k = 0; k < 3000; k++) {
      const base = VALID[k % VALID.length];
      const p = Math.floor(r() * (base.length + 1));
      const ch = ALPHABET[Math.floor(r() * ALPHABET.length)];
      const op = k % 3;
      const src = op === 0 ? base.slice(0, p) + ch + base.slice(p) : op === 1 ? base.slice(0, p) + base.slice(p + 1) : base.slice(0, p) + ch + base.slice(p + 1);
      const want = v8(src);
      const got = jsonErrorIndex(src);
      expect(got === null, JSON.stringify(src)).toBe(want === null);
      if (want !== null && want >= 0) {
        expect(got, JSON.stringify(src)).toBe(want);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(1000);
  });

  it("gives line, column and an excerpt with the caret under the bad character", () => {
    expect(jsonErrorPlace('{\n  "a": 1\n  "b": 2\n}')).toEqual({ line: 3, column: 3, excerpt: '  "b": 2', caret: 2 });
    expect(jsonErrorPlace('{\r\n"a":1,\r\n}')).toMatchObject({ line: 3, column: 1, excerpt: "}", caret: 0 });
    expect(jsonErrorPlace('{"a":1}')).toBeNull();
    // A long minified line is cut to 30 characters either side of the error.
    const long = '{"a":"' + "x".repeat(100) + '",}';
    const at = jsonErrorPlace(long)!;
    expect(at.column).toBe(long.length);
    expect(at.excerpt.startsWith("...")).toBe(true);
    expect(at.excerpt[at.caret]).toBe("}");
  });

  it("shows the location in the formatter and the validator", () => {
    render(<JsonFormatter />);
    type("in", '{\n  "a": 1\n  "b": 2\n}');
    expect(txt("status")).toMatch(/^Invalid:/);
    expect(txt("errPlace")).toMatch(/^Line 3, column 3/);
    type("in", '{"a":1}');
    expect(document.getElementById("errPlace")).toBeNull();
  });

  it("validator message always carries a line and column", () => {
    render(<JsonValidator />);
    type("in", "[1,2");
    expect(txt("status")).toMatch(/line 1 column 5/);
    expect(txt("errPlace")).toMatch(/^Line 1, column 5/);
  });
});

describe("URL encoder bulk mode", () => {
  it("converts each line on its own and keeps the line breaks", () => {
    const lines = ["a b&c", "https://example.com/?q=x y", "", "é"];
    expect(urlTransformLines(lines.join("\n"), true, true)).toBe(lines.map(encodeURIComponent).join("\n"));
    expect(urlTransformLines(lines.join("\r\n"), true, false)).toBe(lines.map(encodeURI).join("\n"));
    const enc = lines.map(encodeURIComponent).join("\n");
    expect(urlTransformLines(enc, false, true)).toBe(lines.join("\n"));
  });

  it("reports a bad line by number and still converts the others", () => {
    const out = urlTransformLines("a%20b\n%E0%A4%A\nc%21", false, true).split("\n");
    expect(out[0]).toBe("a b");
    expect(out[1]).toMatch(/^Error on line 2: /);
    expect(out[2]).toBe("c!");
  });

  it("is off by default, so multi-line input is encoded as one value", () => {
    render(<UrlEncodeDecode />);
    type("in", "a b\nc d");
    expect(el("out").value).toBe(urlTransform("a b\nc d", true, true));
    click("#perLine");
    expect(el("out").value).toBe("a%20b\nc%20d");
  });
});
