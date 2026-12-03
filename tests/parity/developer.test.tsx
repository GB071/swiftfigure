// Parity for the developer tools. These write their results into textareas
// and inputs, whose `.value` the shared harness (textContent only) cannot
// see, so this file drives the old page through the harness's legacyDriver
// and reads values itself. Outputs:
//   "sel"           value for input/textarea/select, else exact textContent
//   "sel@attr"      that attribute of every match, joined with "|"
//   "sel@text"      textContent of every match, joined with "|"
//   "sel@style.p"   el.style.getPropertyValue(p) of every match

import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { legacyDriver } from "./harness";
import ColorPicker from "@/calculators/developer/color-picker";
import CssMinifier from "@/calculators/developer/css-minifier";
import CsvToJson from "@/calculators/developer/csv-to-json";
import HexRgb from "@/calculators/developer/hex-rgb";
import { hexToRgb, rgbToHsl } from "@/formulas/color";
import ImageBase64 from "@/calculators/developer/image-base64";
import JsMinifier from "@/calculators/developer/js-minifier";
import JsonFormatter from "@/calculators/developer/json-formatter";
import JsonToCsv from "@/calculators/developer/json-to-csv";
import JsonValidator from "@/calculators/developer/json-validator";
import MetaTagGenerator from "@/calculators/developer/meta-tag-generator";
import RegexTester from "@/calculators/developer/regex-tester";
import UrlEncodeDecode from "@/calculators/developer/url-encode-decode";
import XmlFormatter from "@/calculators/developer/xml-formatter";
import { cssMinify, jsBeautify, jsMinify, regexAllowed } from "@/formulas/minify";
import { metaTags } from "@/formulas/text-tools";

type FileSpec = { name: string; type: string; bytes: number[] };
type Step = { set: string; value: string } | { click: string } | { check: string; on: boolean } | { file: string; spec: FileSpec };
type Case = { name?: string; steps: Step[] };

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Wait until every FileReader started in `win` has finished. A fixed sleep
 * was flaky when the full suite ran in parallel.
 */
async function readsSettled(win: { FileReader: typeof FileReader }) {
  const pending = () => (win as unknown as { __pendingReads?: number }).__pendingReads ?? 0;
  const deadline = Date.now() + 5000;
  while (pending() > 0 && Date.now() < deadline) await sleep(5);
  await sleep(5); // let the load handler's state updates flush
}

/** Count FileReader reads in `win` so readsSettled() can wait for them. */
function trackReads(win: { FileReader: typeof FileReader }) {
  const w = win as unknown as { __pendingReads?: number; __tracked?: boolean };
  if (w.__tracked) return;
  w.__tracked = true;
  w.__pendingReads = 0;
  const proto = win.FileReader.prototype;
  for (const m of ["readAsDataURL", "readAsText", "readAsArrayBuffer", "readAsBinaryString"] as const) {
    const orig = proto[m] as (this: FileReader, ...a: unknown[]) => void;
    (proto as unknown as Record<string, unknown>)[m] = function (this: FileReader, ...a: unknown[]) {
      w.__pendingReads = (w.__pendingReads ?? 0) + 1;
      this.addEventListener("loadend", () => setTimeout(() => (w.__pendingReads = (w.__pendingReads ?? 1) - 1)), { once: true });
      return orig.apply(this, a);
    };
  }
}

function read(root: ParentNode, spec: string): string {
  const at = spec.indexOf("@");
  if (at < 0) {
    const el = root.querySelector(sel(spec));
    if (!el) throw new Error(`no element ${spec}`);
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") return (el as HTMLInputElement).value;
    // Status glyphs on the old pages are icons on the new site; compare the words.
    return (el.textContent || "").replace(/^[✓✗] /, "");
  }
  const s = spec.slice(0, at),
    what = spec.slice(at + 1);
  const els = Array.from(root.querySelectorAll(sel(s))) as HTMLElement[];
  return els
    .map((el) => {
      if (what === "text") return el.textContent || "";
      if (what.startsWith("style.")) return el.style.getPropertyValue(what.slice(6));
      return el.getAttribute(what) ?? "<none>";
    })
    .join("|");
}

// The shared no-op canvas context returns undefined from
// createLinearGradient, which crashes both color pages' drawing code at
// load. These two pages get a context whose gradients accept color stops.
function canvasContext(): unknown {
  const gradient = { addColorStop: () => {} };
  return new Proxy({}, { get: (_t, prop) => (prop === "createLinearGradient" ? () => gradient : () => {}), set: () => true });
}

// The old static pages, kept only as parity-test fixtures.
const ROOT = path.resolve(import.meta.dirname, "../legacy-site");

/** legacyDriver from the harness, with canvasContext() instead of the no-op. */
function canvasLegacyDriver(file: string) {
  const mainJs = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");
  const html = fs.readFileSync(path.join(ROOT, file), "utf8").replace(/<script src="[^"]*main\.js"><\/script>/, () => `<script>${mainJs}</script>`);
  const { window } = new JSDOM(html, {
    url: "http://localhost/" + file,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(w) {
      w.HTMLCanvasElement.prototype.getContext = (() => canvasContext()) as never;
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
    },
  });
  const q = (s: string) => window.document.querySelector(sel(s)) as HTMLInputElement;
  return {
    window,
    set(s: string, value: string) {
      const el = q(s);
      el.value = value;
      el.dispatchEvent(new window.Event("input", { bubbles: true }));
      el.dispatchEvent(new window.Event("change", { bubbles: true }));
    },
    click(s: string) {
      q(s).dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
    },
  };
}

let useCanvas = false;

/** Run color-page cases with gradient-capable canvases on both sides. */
async function withCanvas<T>(fn: () => Promise<T>): Promise<T> {
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = (() => canvasContext()) as never;
  useCanvas = true;
  try {
    return await fn();
  } finally {
    useCanvas = false;
    HTMLCanvasElement.prototype.getContext = orig;
  }
}

async function legacyRun(file: string, steps: Step[], outputs: string[]) {
  const d = useCanvas ? canvasLegacyDriver(file) : legacyDriver(file);
  const doc = d.window.document;
  const q = (s: string) => doc.querySelector(sel(s)) as HTMLInputElement;
  let async = false;
  for (const st of steps) {
    if ("set" in st) d.set(st.set, st.value);
    else if ("click" in st) d.click(st.click);
    else if ("check" in st) {
      if (q(st.check).checked !== st.on) d.click(st.check);
    } else {
      const f = new d.window.File([new Uint8Array(st.spec.bytes)], st.spec.name, { type: st.spec.type });
      const el = q(st.file);
      trackReads(d.window as unknown as { FileReader: typeof FileReader });
      Object.defineProperty(el, "files", { value: [f], configurable: true });
      el.dispatchEvent(new d.window.Event("change", { bubbles: true }));
      async = true;
    }
  }
  if (async) await readsSettled(d.window as unknown as { FileReader: typeof FileReader });
  const got = outputs.map((o) => read(doc, o));
  d.window.close();
  return got;
}

async function reactRun(Component: ComponentType, steps: Step[], outputs: string[]) {
  const { container, unmount } = render(<Component />);
  const q = (s: string) => {
    const el = container.querySelector(sel(s));
    if (!el) throw new Error(`react: no element ${s}`);
    return el as HTMLInputElement;
  };
  for (const st of steps) {
    if ("set" in st) act(() => void fireEvent.change(q(st.set), { target: { value: st.value } }));
    else if ("click" in st) act(() => void fireEvent.click(q(st.click)));
    else if ("check" in st) {
      if (q(st.check).checked !== st.on) act(() => void fireEvent.click(q(st.check)));
    } else {
      const f = new File([new Uint8Array(st.spec.bytes)], st.spec.name, { type: st.spec.type });
      trackReads(window);
      fireEvent.change(q(st.file), { target: { files: [f] } });
      await act(async () => {
        await readsSettled(window);
      });
    }
  }
  const got = outputs.map((o) => read(container, o));
  unmount();
  return got;
}

async function expectValueParity(opts: { legacy: string; Component: ComponentType; outputs: string[]; cases: Case[] }) {
  for (const c of opts.cases) {
    const want = await legacyRun(opts.legacy, c.steps, opts.outputs);
    const got = await reactRun(opts.Component, c.steps, opts.outputs);
    expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
  }
  return opts.cases.length;
}

const cross = <A, B>(as: A[], bs: B[]) => as.flatMap((a) => bs.map((b) => [a, b] as [A, B]));

/* ---------------------------------------------------------------- inputs */

const CSS_SAMPLES = [
  "/* Sample CSS */\n.container {\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 16px 24px;\n}\n\n.card { background: white; border-radius: 12px; padding: 20px; }\n.card:hover { transform: translateY(-2px); }",
  "",
  "   ",
  "a,b , c > d ~ e + f{color:red;;}",
  "@media (max-width: 600px) {\n  .a { display: none; }\n  .b, .c { margin: 0 }\n}\n/* end */\nbody{font:12px/1.5 'Open Sans',sans-serif}",
  "h1{color:#fff}".repeat(400),
];

const JS_LICENSE = "/*! keep me */\n/* drop me */\n/** @license MIT */\nvar a = 1;\n/// triple slash\n// double slash\nvar b = 2;";
const JS_LICENSE_END = "a = 1 /*! license at end *";
// Preserved license comments are now kept verbatim (the old minifier collapsed
// spaces inside them and let a "///" line swallow the next statement).
const MINIFY_DIFFERS = new Set([JS_LICENSE, JS_LICENSE_END]);

const JS_SAMPLES = [
  '// Sample JavaScript\nfunction greet(name) {\n  // Build the message\n  var message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\nconst users = ["Alice", "Bob", "Charlie"];\nusers.forEach(function(u) {\n  greet(u);\n});',
  "",
  JS_LICENSE,
  "var re = /ab+c/gi; var x = a / b / c; if (re.test(s)) return /x\\/y[/]z/.test(s);",
  "const t = `hello ${name + `inner ${x}`} world`;\nlet s = 'it\\'s'; let d = \"q\\\"q\";",
  "x = a++ + ++b; y = c-- - --d; z = e + +f;",
  "for (var i = 0; i < 10; i++) { if (i % 2) { continue; } else { a[i] = {k: i, v: [1, 2]}; } }",
  "var s = 'unterminated string\nvar t = 1;",
  JS_LICENSE_END,
  "function f(){return typeof x/2}",
];

const URL_INPUTS = [
  "Hello World & special=characters?",
  "https://example.com/a b/c?q=1&r=café#frag ment",
  "a%20b%2Fc%3Fd%26e",
  "100%",
  "%E0%A4%A",
  "",
  "😀 emoji + plus",
  "lone \ud800 surrogate",
];

const JSON_INPUTS = [
  '{"name":"CalcHub","tools":200,"features":["fast","free","private"]}',
  '{"b":2,"a":{"d":[3,{"z":1,"y":2}],"c":null},"e":"café"}',
  "[1, 2.50, -3e2, true, false, null]",
  "  42  ",
  '"just a string"',
  "{a:1}",
  '{"a":1,}',
  "[1,2",
  "",
  "   \n  ",
  '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n  "c": 3\n}',
];

/* ----------------------------------------------------------------- tests */

describe("developer parity", { timeout: 120000 }, () => {
  it("css minifier keeps strings, calc() spacing and descendant pseudo-classes", () => {
    // Fixed: the old page rewrote string contents (".x{content:\"a;b:c\"}"),
    // removed the spaces calc() needs around "+", and joined "div :first-child"
    // into "div:first-child" (a different selector).
    expect(cssMinify('.x{content:"a ; b : c"}\n\n\n\n.y{}')).toBe('.x{content:"a ; b : c"}.y{}');
    expect(cssMinify("a { width: calc(100% + 2px) }")).toBe("a{width:calc(100% + 2px)}");
    expect(cssMinify("div :first-child { color: red }")).toBe("div :first-child{color:red}");
    // An unterminated comment runs to the end of the file (CSS Syntax 4.3.2),
    // so nothing after it is CSS; the old page kept it as text.
    expect(cssMinify("/* unterminated comment\n.a{b:c}")).toBe("");
  });

  it("css minifier matches css-minifier.html", async () => {
    const cases: Case[] = [];
    for (const css of CSS_SAMPLES) {
      cases.push({ steps: [{ set: "in", value: css }] });
      cases.push({ steps: [{ click: '[data-m="beautify"]' }, { set: "in", value: css }] });
      cases.push({ steps: [{ set: "in", value: css }, { click: '[data-m="beautify"]' }, { click: '[data-m="minify"]' }] });
    }
    const n = await expectValueParity({ legacy: "developer/css-minifier.html", Component: CssMinifier, outputs: ["out", "stats", "outLbl", ".tool-action-btn@class"], cases });
    console.log("css-minifier cases:", n);
  });

  it("js minifier matches js-minifier.html", async () => {
    const cases: Case[] = [];
    // Fixed: a template literal nested inside ${ } used to end at the inner
    // backtick, so beautify treated the rest of the template as code.
    const NESTED = JS_SAMPLES.find((j) => j.includes("inner ${x}"))!;
    expect(jsBeautify(NESTED)).toContain("`hello ${name + `inner ${x}`} world`");
    for (const js of JS_SAMPLES) if (js !== NESTED) cases.push({ steps: [{ set: "in", value: js }, { click: '[data-m="beautify"]' }] });
    const n = await expectValueParity({ legacy: "developer/js-minifier.html", Component: JsMinifier, outputs: ["out", "stats", "outLbl"], cases });
    console.log("js-minifier cases:", n);
    // Minify: the new minifier keeps a line break wherever removing it could
    // change meaning through automatic semicolon insertion (the old one joined
    // "let x = 1\nlet y = 2" into a syntax error), so outputs are compared with
    // spaces and line breaks removed.
    const squash = (t: string) => t.replace(/[ \n]/g, "");
    for (const js of JS_SAMPLES) {
      if (MINIFY_DIFFERS.has(js)) continue;
      for (const steps of [[{ set: "in", value: js }], [{ click: '[data-m="beautify"]' }, { set: "in", value: js }, { click: '[data-m="minify"]' }]] as Step[][]) {
        const [want] = await legacyRun("developer/js-minifier.html", steps, ["out"]);
        const [got] = await reactRun(JsMinifier, steps, ["out"]);
        expect(squash(got), js).toBe(squash(want));
      }
    }
  });

  it("js minifier keeps license comments intact", async () => {
    // Fixed: verbatim license comments, "/* drop me */" is dropped, and a "///" line no longer comments out the next statement.
    expect(jsMinify(JS_LICENSE)).toBe("/*! keep me */\n/** @license MIT */\nvar a=1;/// triple slash\nvar b=2;");
    expect(jsMinify(JS_LICENSE_END)).toBe("a=1/*! license at end *");
    const [out] = await reactRun(JsMinifier, [{ set: "in", value: JS_LICENSE }], ["out"]);
    expect(out).toBe(jsMinify(JS_LICENSE));
  });

  it("js minifier tells regex literals from division", async () => {
    // Fixed: the old regex-context check never matched, so regex literals were minified as code.
    const cases: [string, string][] = [
      ["var re = / +/g; x = a / b;", "var re=/ +/g;x=a/b;"],
      ["x = 10 / 2 / y; z = arr[0] / 3; w = (a + b) / 2;", "x=10/2/y;z=arr[0]/3;w=(a+b)/2;"],
      ["n = i++ / 2; m = 'a' / 1; o.return / 2", "n=i++/2;m='a'/1;o.return/2"],
      ["if (ok) /a b/.test(s);", "if(ok)/a b/.test(s);"],
      ["return /x y/i.test(s)", "return/x y/i.test(s)"],
      ["a = b ? /c d/ : /e f/; f(/'/, /`/, /\"/)", "a=b?/c d/:/e f/;f(/'/,/`/,/\"/)"],
      ["s.split(/[;{} ]/) ; t = typeof /x/", "s.split(/[;{} ]/);t=typeof/x/"],
      ["x = [/a b/, !/c d/, a && /e f/, a || /g h/]", "x=[/a b/,!/c d/,a&&/e f/,a||/g h/]"],
      ["{ } /a b/.exec(s)", "{}/a b/.exec(s)"],
      ["x = a / /b c/.source.length", "x=a/ /b c/.source.length"],
      ["s = s.replace(/\\/\\* x \\*\\//g, '')", "s=s.replace(/\\/\\* x \\*\\//g,'')"],
    ];
    for (const [src, want] of cases) expect(jsMinify(src), src).toBe(want);
    // Beautify leaves braces, semicolons and quotes inside regex literals alone.
    expect(jsBeautify("x = s.split(/[;{}]/);y = 1;")).toBe("x = s.split(/[;{}]/);\ny = 1;");
    expect(jsBeautify("if(a){r = /'{/;}")).toBe("if(a) {\n  r = /'{/;\n}");
    // The context check itself.
    for (const before of ["", "(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";", "+", "return", "typeof", "x = typeof ", "if (a)", "while (x > 1)"])
      expect(regexAllowed(before, before.length), JSON.stringify(before)).toBe(true);
    for (const before of ["a", "x1", "10", "1.5", ")", "f(a)", "]", "'s'", '"s"', "`t`", "i++", "x--", "obj.return", "this"])
      expect(regexAllowed(before, before.length), JSON.stringify(before)).toBe(false);
    const [out, stats] = await reactRun(JsMinifier, [{ set: "in", value: "var re = / +/g;" }], ["out", "stats"]);
    expect([out, stats]).toEqual(["var re=/ +/g;", "Input: 15 chars | Output: 13 chars | Saved 2 chars (13.3%)"]);
  });

  it("url encoder matches url-encode-decode.html", async () => {
    const cases: Case[] = [{ name: "labels before any mode click", steps: [{ set: "in", value: "a b" }, { check: "component", on: true }] }];
    for (const [v, comp] of cross(URL_INPUTS, [true, false]))
      for (const m of ["enc", "dec"]) cases.push({ steps: [{ click: `[data-m="${m}"]` }, { check: "component", on: comp }, { set: "in", value: v }] });
    const n = await expectValueParity({ legacy: "developer/url-encode-decode.html", Component: UrlEncodeDecode, outputs: ["out", "inL", "outL", "component"], cases });
    console.log("url-encode-decode cases:", n);
  });

  it("json formatter matches json-formatter.html", async () => {
    const cases: Case[] = [];
    for (const j of JSON_INPUTS) {
      cases.push({ steps: [{ set: "in", value: j }] });
      for (const a of ["pretty2", "pretty4", "tab", "minify", "sort"]) cases.push({ steps: [{ set: "in", value: j }, { click: `[data-a="${a}"]` }] });
    }
    cases.push({ name: "typing after a button resets to 2 spaces", steps: [{ set: "in", value: "[1]" }, { click: '[data-a="minify"]' }, { set: "in", value: '{"x":[1,2]}' }] });
    const n = await expectValueParity({ legacy: "developer/json-formatter.html", Component: JsonFormatter, outputs: ["out", "status"], cases });
    console.log("json-formatter cases:", n);
  });

  it("json validator matches json-validator.html", async () => {
    const cases: Case[] = JSON_INPUTS.map((j) => ({ steps: [{ set: "in", value: j }] }));
    cases.push({ name: "deep", steps: [{ set: "in", value: '{"a":{"b":{"c":[[[]]],"d":{}}},"e":[]}' }] });
    cases.push({ name: "null root", steps: [{ set: "in", value: "null" }] });
    cases.push({ name: "untouched", steps: [] });
    cases.push({ name: "cleared after invalid", steps: [{ set: "in", value: '{"a":1}' }, { set: "in", value: "{bad" }, { set: "in", value: "  " }] });
    cases.push({ name: "error on line 3", steps: [{ set: "in", value: '{\n"a": 1,\n"b": tru\n}' }] });
    // Fixed: when the engine message already says "(line L column C)" the old
    // page appended "(line L)" again. Compare with that duplicate removed.
    // Added 2026-12-03: when the engine message has no position, the new tool
    // appends its own "(line L column C)"; compare with that suffix removed.
    const outs = ["status", "size", "keys", "depth", "type", "status@style.color"];
    for (const c of cases) {
      const want = await legacyRun("developer/json-validator.html", c.steps, outs);
      want[0] = want[0].replace(/(\(line \d+ column \d+\)) \(line \d+\)$/, "$1");
      const got = await reactRun(JsonValidator, c.steps, outs);
      if (!/line \d+/.test(want[0])) got[0] = got[0].replace(/ \(line \d+ column \d+\)$/, "");
      expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
    }
    console.log("json-validator cases:", cases.length);
  });

  it("json validator resets its figures when the input is cleared or invalid", async () => {
    // Fixed: the old page kept the last valid input's key, depth and type figures.
    const outputs = ["status", "size", "keys", "depth", "type"];
    const valid = '{"a":[1,{"b":2}]}';
    expect(await reactRun(JsonValidator, [{ set: "in", value: valid }], outputs)).toEqual(["Valid JSON", "17", "2", "3", "object"]);
    expect(await reactRun(JsonValidator, [{ set: "in", value: valid }, { set: "in", value: "" }], outputs)).toEqual(["Paste JSON to validate", "0", "0", "0", "-"]);
    const bad = await reactRun(JsonValidator, [{ set: "in", value: valid }, { set: "in", value: "{bad" }], outputs);
    expect(bad.slice(1)).toEqual(["4", "0", "0", "-"]);
    expect(bad[0].length > 0 && !/[\u2713\u2717]/.test(bad[0])).toBe(true);
  });

  it("csv to json matches csv-to-json.html", async () => {
    const inputs = [
      "name,age,city\nAlice,30,NYC\nBob,25,LA",
      'name,quote\r\n"Smith, J","He said ""hi"""\r\n"multi\nline",x\r\n',
      "a;b;c\n1;2.5;-3\ntrue;false;null\n7;1e3;",
      "a\tb\n1\t2",
      "a|b\n|\n,|x",
      "",
      "\n\n,,\n",
      "h1,h1,h2\n1,2\n3,4,5,6",
    ];
    const cases: Case[] = [];
    for (const [t, sep] of cross(inputs, [",", ";", "\\t", "|"]))
      for (const [hdr, indent] of cross(["1", "0"], ["2", "4", "0"]))
        cases.push({ steps: [{ set: "in", value: t }, { set: "sep", value: sep }, { set: "hdr", value: hdr }, { set: "indent", value: indent }] });
    const n = await expectValueParity({ legacy: "developer/csv-to-json.html", Component: CsvToJson, outputs: ["out", "status", "sep", "hdr", "indent"], cases });
    console.log("csv-to-json cases:", n);
  });

  it("csv to json keeps leading zeros and long digit strings as text", async () => {
    // Fixed: the old page turned "007" into 7 and "02134" (a ZIP code) into
    // 2134, and rounded digit strings beyond 2^53.
    const steps: Step[] = [{ set: "in", value: "a;b;c\n007;02134;12345678901234567890" }, { set: "sep", value: ";" }, { set: "hdr", value: "1" }, { set: "indent", value: "0" }];
    expect(await reactRun(CsvToJson, steps, ["out"])).toEqual(['[{"a":"007","b":"02134","c":"12345678901234567890"}]']);
  });

  it("csv to json keeps a __proto__ column", async () => {
    // Fixed: the old page assigned o["__proto__"], which hit the prototype setter and dropped the column.
    const steps: Step[] = [{ set: "in", value: "__proto__,constructor,x\nfoo,bar,baz" }, { set: "sep", value: "," }, { set: "hdr", value: "1" }, { set: "indent", value: "0" }];
    expect(await reactRun(CsvToJson, steps, ["out", "status"])).toEqual(['[{"__proto__":"foo","constructor":"bar","x":"baz"}]', "Converted 1 rows"]);
  });

  it("json to csv matches json-to-csv.html", async () => {
    const inputs = [
      '[{"name":"Alice","age":30,"city":"NYC"},{"name":"Bob","age":25,"city":"LA"}]',
      '[{"a":"x,y","b":"say \\"hi\\"","c":"line\\nbreak"},{"d":{"n":[1,2]},"a":null}]',
      '[{"a":"semi;colon","b":"pipe|bar","c":"tab\\there"}]',
      '{"not":"array"}',
      "[1, 2",
      "",
      "[]",
      '[null, 0, "ab", true, {"k": false}]',
    ];
    const cases: Case[] = [];
    for (const [t, sep] of cross(inputs, [",", ";", "\\t", "|"]))
      for (const hdr of ["1", "0"]) cases.push({ steps: [{ set: "in", value: t }, { set: "sep", value: sep }, { set: "hdr", value: hdr }] });
    const n = await expectValueParity({ legacy: "developer/json-to-csv.html", Component: JsonToCsv, outputs: ["out", "status", "status@style.color"], cases });
    console.log("json-to-csv cases:", n);
  });

  it("xml formatter matches xml-formatter.html", async () => {
    const inputs = [
      '<root><user id="1"><name>Alice</name><email>alice@example.com</email></user></root>',
      '<?xml version="1.0"?>\n<a>\n  <b/>\n  <c x="1">text</c>\n  <!-- note -->\n  <d><e>1</e>\n</d></a>',
      "<a><b></a>",
      "not xml at all",
      "",
      "   ",
      "<a>  <b>x</b>   <c/>  </a>",
    ];
    const cases: Case[] = [];
    for (const t of inputs) {
      cases.push({ steps: [{ set: "in", value: t }] });
      for (const a of ["pretty2", "pretty4", "minify"]) cases.push({ steps: [{ set: "in", value: t }, { click: `[data-a="${a}"]` }] });
    }
    // Validation (the status line) matches the old page. The output itself
    // differs on purpose and is checked directly below.
    const n = await expectValueParity({ legacy: "developer/xml-formatter.html", Component: XmlFormatter, outputs: ["status"], cases });
    console.log("xml-formatter cases:", n);
  });

  it("xml formatter output keeps data and indents correctly", async () => {
    // Fixed: the old page indented everything after an XML declaration or a
    // comment, did not indent children of one-letter elements, rewrote
    // whitespace inside CDATA and deleted line breaks inside text on minify.
    const run = async (t: string, a: string) => (await reactRun(XmlFormatter, [{ set: "in", value: t }, { click: `[data-a="${a}"]` }], ["out"]))[0];
    const doc = '<?xml version="1.0"?>\n<a>\n  <b/>\n  <c x="1">text</c>\n  <!-- note -->\n  <d><e>1</e>\n</d></a>';
    expect(await run(doc, "pretty2")).toBe('<?xml version="1.0"?>\n<a>\n  <b/>\n  <c x="1">text</c>\n  <!-- note -->\n  <d>\n    <e>1</e>\n  </d>\n</a>');
    expect(await run(doc, "pretty4")).toBe('<?xml version="1.0"?>\n<a>\n    <b/>\n    <c x="1">text</c>\n    <!-- note -->\n    <d>\n        <e>1</e>\n    </d>\n</a>');
    expect(await run(doc, "minify")).toBe('<?xml version="1.0"?><a><b/><c x="1">text</c><!-- note --><d><e>1</e></d></a>');
    expect(await run("<a>  <b>x</b>   <c/>  </a>", "pretty2")).toBe("<a>\n  <b>x</b>\n  <c/>\n</a>");
    expect(await run("<a><![CDATA[<b> </b>]]></a>", "pretty2")).toBe("<a><![CDATA[<b> </b>]]></a>");
    expect(await run("<a>line1\nline2</a>", "minify")).toBe("<a>line1\nline2</a>");
  });

  it("meta tag generator outputs every filled-in tag", async () => {
    // Fixed: the old page's template had lost its description, Open Graph and Twitter lines, so parity is replaced by direct checks.
    const ids = ["title", "desc", "url", "img", "site", "twitter"];
    const fill = (vals: string[]): Step[] => ids.map((id, i) => ({ set: id, value: vals[i] }));

    const [full] = await reactRun(MetaTagGenerator, fill(["My Awesome Page", "A description.", "https://example.com/page", "https://example.com/og.png", "My Site", "@mysite"]), ["out"]);
    expect(full).toBe(
      [
        "<!-- Primary -->",
        "<title>My Awesome Page</title>",
        '<meta name="description" content="A description.">',
        '<link rel="canonical" href="https://example.com/page">',
        "",
        "<!-- Open Graph (Facebook, LinkedIn) -->",
        '<meta property="og:type" content="website">',
        '<meta property="og:title" content="My Awesome Page">',
        '<meta property="og:description" content="A description.">',
        '<meta property="og:image" content="https://example.com/og.png">',
        '<meta property="og:url" content="https://example.com/page">',
        '<meta property="og:site_name" content="My Site">',
        "",
        "<!-- Twitter Card -->",
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="My Awesome Page">',
        '<meta name="twitter:description" content="A description.">',
        '<meta name="twitter:image" content="https://example.com/og.png">',
        '<meta name="twitter:site" content="@mysite">',
        "",
      ].join("\n"),
    );

    // Escaping, and tags for empty fields left out (no image: summary card).
    const [esc] = await reactRun(MetaTagGenerator, fill(['Tom & Jerry <"live">', "Desc with <b> & 'quotes'", 'https://ex.com/?a=1&b="2"', "", "", ""]), ["out"]);
    expect(esc).toBe(
      [
        "<!-- Primary -->",
        "<title>Tom &amp; Jerry &lt;&quot;live&quot;&gt;</title>",
        '<meta name="description" content="Desc with &lt;b&gt; &amp; \'quotes\'">',
        '<link rel="canonical" href="https://ex.com/?a=1&amp;b=&quot;2&quot;">',
        "",
        "<!-- Open Graph (Facebook, LinkedIn) -->",
        '<meta property="og:type" content="website">',
        '<meta property="og:title" content="Tom &amp; Jerry &lt;&quot;live&quot;&gt;">',
        '<meta property="og:description" content="Desc with &lt;b&gt; &amp; \'quotes\'">',
        '<meta property="og:url" content="https://ex.com/?a=1&amp;b=&quot;2&quot;">',
        "",
        "<!-- Twitter Card -->",
        '<meta name="twitter:card" content="summary">',
        '<meta name="twitter:title" content="Tom &amp; Jerry &lt;&quot;live&quot;&gt;">',
        '<meta name="twitter:description" content="Desc with &lt;b&gt; &amp; \'quotes\'">',
        "",
      ].join("\n"),
    );

    // All empty: no output, and a hint instead.
    const [empty, hint] = await reactRun(MetaTagGenerator, fill(["", "", "", "", "", "  "]), ["out", "#metaEmpty@text"]);
    expect(empty).toBe("");
    expect(hint).toContain("Fill in");

    // Handle without "@" gets one; whitespace is trimmed.
    const tw = metaTags({ title: "", desc: "", url: "", img: " https://x.io/a.png ", site: "", twitter: "brand" });
    expect(tw).toContain('<meta name="twitter:site" content="@brand">');
    expect(tw).toContain('<meta property="og:image" content="https://x.io/a.png">');
    expect(tw).not.toContain("<title>");
    expect(tw).not.toContain("<!-- Primary -->");
  });

  it("regex tester matches regex-tester.html", async () => {
    const TEXT = "Contact us at hello@example.com or support@calchub.io for help.\nAlso try info@anywhere.com";
    const HTMLY = 'a <b>&amp; "x"</b>\nline2 AB ab\ncafé über';
    const NONE = { g: false, i: false, m: false, s: false, u: false };
    const combos: [string, string, Partial<typeof NONE>][] = [
      ["\\b\\w+@\\w+\\.\\w+\\b", TEXT, { g: true }],
      ["\\b\\w+@\\w+\\.\\w+\\b", TEXT, {}],
      ["(\\w+)@(\\w+)\\.(\\w+)", TEXT, { g: true }],
      ["(a)|(b)", HTMLY, { g: true }],
      ["(a)|(b)", HTMLY, {}],
      ["x*", "axxb", { g: true }],
      ["^\\w+", HTMLY, { g: true }],
      ["^\\w+", HTMLY, { g: true, m: true }],
      ["ab", HTMLY, { g: true, i: true }],
      ["2.c", HTMLY, { g: true }],
      ["2.c", HTMLY, { g: true, s: true }],
      ["\\p{L}+", HTMLY, { g: true, u: true }],
      ["\\p{L}+", HTMLY, { g: true }],
      ["\\-", HTMLY, { g: true, u: true }],
      ["<b>", HTMLY, { g: true }],
      ["zzz", HTMLY, { g: true }],
      ["(", HTMLY, { g: true }],
      ["[a-", HTMLY, { g: true, i: true }],
      ["*", HTMLY, {}],
      ["a{2,1}", HTMLY, { g: true, i: true, m: true, s: true, u: true }],
      ["", HTMLY, { g: true }],
      ["(?<year>\\d{4})-(\\d\\d)?", "2024- and 2025-07", { g: true }],
    ];
    const cases: Case[] = combos.map(([p, t, f]) => {
      const flags = { ...NONE, ...f };
      return {
        steps: [
          { set: "pattern", value: p },
          { set: "text", value: t },
          ...(Object.keys(flags) as (keyof typeof NONE)[]).map((k) => ({ check: k, on: flags[k] })),
        ],
      };
    });
    const n = await expectValueParity({
      legacy: "developer/regex-tester.html",
      Component: RegexTester,
      outputs: ["cnt", "result", "#result span@class", "groups", "#groups li@text"],
      cases,
    });
    console.log("regex-tester cases:", n);
  });

  it("color picker shows typed colors exactly", async () => {
    // Fixed: the old page stored the color as whole-number HSV, so a typed
    // color changed (#5367ff came back as #5468ff, #00b386 shades drifted).
    // The new page keeps full precision and rounds only for display, so
    // parity with the old page is replaced by direct checks.
    const outputs = ["r", "g", "b", "a", "hex", "rgbT", "hslT", "varT"];
    const base = (hex: string): Step[] => [{ set: "a", value: "1" }, { set: "hex", value: hex }];
    for (const hex of ["#00b386", "#5367ff", "#ffffff", "#000000", "#ff0000", "#abcdef", "#123456", "#7f7f80"]) {
      const c = hexToRgb(hex)!;
      const h = rgbToHsl(c[0], c[1], c[2]);
      expect(await withCanvas(() => reactRun(ColorPicker, base(hex), outputs))).toEqual([
        String(c[0]),
        String(c[1]),
        String(c[2]),
        "1",
        hex,
        `rgba(${c[0]}, ${c[1]}, ${c[2]}, 1)`,
        `hsla(${h[0]}, ${h[1]}%, ${h[2]}%, 1)`,
        `--brand: ${hex};`,
      ]);
    }
    // 3-digit, missing "#", and 8-digit hex (sets alpha).
    expect((await withCanvas(() => reactRun(ColorPicker, base("abc"), ["hex"])))[0]).toBe("#aabbcc");
    expect(await withCanvas(() => reactRun(ColorPicker, base("#11223380"), ["a", "rgbT"]))).toEqual(["0.5", "rgba(17, 34, 51, 0.5)"]);
    // A draft stays in the box with a notice; the outputs keep the last color.
    expect(await withCanvas(() => reactRun(ColorPicker, [...base("#336699"), { set: "hex", value: "#12" }], ["hex", "rgbT", "#bad-hex@text"]))).toEqual([
      "#12",
      "rgba(51, 102, 153, 1)",
      expect.stringContaining("Not a valid HEX color yet"),
    ]);
    // R/G/B boxes: exact values, out-of-range kept with a notice.
    const rgbSteps = (r: string, g: string, b: string): Step[] => [...base("#000000"), { set: "r", value: r }, { set: "g", value: g }, { set: "b", value: b }];
    expect(await withCanvas(() => reactRun(ColorPicker, rgbSteps("18", "52", "86"), ["r", "g", "b", "hex"]))).toEqual(["18", "52", "86", "#123456"]);
    expect(await withCanvas(() => reactRun(ColorPicker, rgbSteps("300", "0", "0"), ["r", "hex", "#bad-rgb@text"]))).toEqual([
      "300",
      "#000000",
      expect.stringContaining("0 to 255"),
    ]);
    // Alpha outside 0-1 is not used.
    expect(await withCanvas(() => reactRun(ColorPicker, [...base("#123456"), { set: "a", value: "2" }], ["rgbT", "#bad-alpha@text"]))).toEqual([
      "rgba(18, 52, 86, 1)",
      expect.stringContaining("0 (transparent) to 1"),
    ]);
    expect((await withCanvas(() => reactRun(ColorPicker, [...base("#123456"), { set: "a", value: "0.25" }], ["rgbT"])))[0]).toBe("rgba(18, 52, 86, 0.25)");
  });

  it("hex to rgb converts typed values exactly", async () => {
    // Fixed: as above (whole-number HSV changed typed colors), and the old
    // RGB/HSL parser split decimals ("210.5" read as 210 and 5) and accepted
    // out-of-range numbers. Parity replaced by direct checks.
    const outputs = ["hex", "rgb", "hsl"];
    const start: Step = { set: "hex", value: "#5367ff" };
    const run1 = (id: string, v: string) => withCanvas(() => reactRun(HexRgb, [start, { set: id, value: v }], outputs));
    expect(await run1("hex", "#5367ff")).toEqual(["#5367ff", "rgb(83, 103, 255)", "hsl(233, 100%, 66%)"]);
    expect(await run1("hex", "#FF5733")).toEqual(["#ff5733", "rgb(255, 87, 51)", "hsl(11, 100%, 60%)"]);
    expect(await run1("hex", "abc")).toEqual(["#aabbcc", "rgb(170, 187, 204)", "hsl(210, 25%, 73%)"]);
    expect(await run1("hex", "#FF5733CC")).toEqual(["#ff5733cc", "rgba(255, 87, 51, 0.8)", "hsla(11, 100%, 60%, 0.8)"]);
    expect(await run1("hex", "#F53C")).toEqual(["#ff5533cc", "rgba(255, 85, 51, 0.8)", "hsla(10, 100%, 60%, 0.8)"]);
    expect(await run1("rgb", "rgb(10, 20, 30)")).toEqual(["#0a141e", "rgb(10, 20, 30)", "hsl(210, 50%, 8%)"]);
    expect(await run1("rgb", "10 20 30")).toEqual(["#0a141e", "rgb(10, 20, 30)", "hsl(210, 50%, 8%)"]);
    expect(await run1("hsl", "hsl(120, 50%, 50%)")).toEqual(["#40bf40", "rgb(64, 191, 64)", "hsl(120, 50%, 50%)"]);
    // CSS Color 4: hsl(210.5 50% 40%) = rgb(51, 101, 153).
    expect((await run1("hsl", "hsl(210.5, 50%, 40%)"))[1]).toBe("rgb(51, 101, 153)");
    // Drafts and out-of-range values stay in the field with a notice.
    for (const [id, v, msg] of [
      ["hex", "#12345", "Not a valid HEX"],
      ["rgb", "300,0,0", "between 0 and 255"],
      ["rgb", "rgb(1,2)", "Not a valid RGB"],
      ["hsl", "hsl(400, 150%, 50%)", "Hue must be 0-360"],
      ["hsl", "hsl(210, 40", "Not a valid HSL"],
    ]) {
      const got = await withCanvas(() => reactRun(HexRgb, [start, { set: id, value: v }], [id, "rgb", `#bad-${id}@text`]));
      expect(got[0]).toBe(v);
      if (id !== "rgb") expect(got[1]).toBe("rgb(83, 103, 255)");
      expect(got[2]).toContain(msg);
    }
  });

  it("image to base64 matches image-base64.html", async () => {
    // A 1x1 PNG and a 3000-byte binary blob.
    const png = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130];
    const big = Array.from({ length: 3000 }, (_, i) => (i * 37) % 256);
    const outputs = ["out", "info", "#enc@class", "#dec@class", "#preview@src", "#preview@style.display"];
    const cases: Case[] = [
      { name: "png", steps: [{ file: "file", spec: { name: "dot.png", type: "image/png", bytes: png } }] },
      { name: "big jpeg", steps: [{ file: "file", spec: { name: "photo one.jpg", type: "image/jpeg", bytes: big } }] },
      { name: "no type", steps: [{ file: "file", spec: { name: "raw", type: "", bytes: [1, 2, 3] } }] },
      { name: "decode bare base64", steps: [{ click: '[data-m="dec"]' }, { set: "dataIn", value: "  iVBORw0KGgo=  " }] },
      { name: "decode data url", steps: [{ click: '[data-m="dec"]' }, { set: "dataIn", value: "data:image/gif;base64,R0lGOD" }] },
      { name: "decode untouched", steps: [{ click: '[data-m="dec"]' }] },
      { name: "back to encode", steps: [{ click: '[data-m="dec"]' }, { click: '[data-m="enc"]' }] },
    ];
    const n = await expectValueParity({ legacy: "developer/image-base64.html", Component: ImageBase64, outputs, cases });
    console.log("image-base64 cases:", n);
  });

  it("image to base64 detects the image type and clears the preview", async () => {
    // Fixed: the old page kept the last preview after clearing and labelled all bare Base64 as PNG.
    const outputs = ["#preview@src", "#preview@style.display", "#decError@text", "#decInfo@text"];
    const dec = (value: string): Step[] => [{ click: '[data-m="dec"]' }, { set: "dataIn", value }];
    const b64 = (bytes: number[] | string) => btoa(typeof bytes === "string" ? bytes : String.fromCharCode(...bytes));

    const jpeg = b64([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70]);
    expect(await reactRun(ImageBase64, dec(jpeg), outputs)).toEqual(["data:image/jpeg;base64," + jpeg, "block", "", "Detected: JPEG image"]);
    expect(await reactRun(ImageBase64, dec("data:image/png;base64," + jpeg), outputs)).toEqual(["data:image/jpeg;base64," + jpeg, "block", "", "Detected: JPEG image"]);

    const kinds: [string, string, string][] = [
      ["PNG", "image/png", b64([137, 80, 78, 71, 13, 10, 26, 10, 0, 0])],
      ["GIF", "image/gif", b64("GIF89a\x01\x00")],
      ["WebP", "image/webp", b64("RIFF\x24\x00\x00\x00WEBPVP8 ")],
      ["BMP", "image/bmp", b64("BM" + "\x00".repeat(14))],
      ["ICO", "image/x-icon", b64([0, 0, 1, 0, 1, 0, 16, 16])],
      ["SVG", "image/svg+xml", b64('<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg"></svg>')],
    ];
    for (const [label, mime, data] of kinds) {
      const got = await reactRun(ImageBase64, dec("\n " + data + " \n"), outputs);
      expect(got, label).toEqual([`data:${mime};base64,${data}`, "block", "", `Detected: ${label} image`]);
    }
    // URL-encoded SVG data URL.
    const svgUrl = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2F%3E";
    expect((await reactRun(ImageBase64, dec(svgUrl), outputs)).slice(0, 2)).toEqual([svgUrl, "block"]);

    // Not an image: notice, no preview.
    for (const bad of ["abc", "hello world!", b64("just some text"), "data:text/plain;base64," + b64("hi there"), "data:image/png;base64,%%%"]) {
      const [src, display, err] = await reactRun(ImageBase64, dec(bad), outputs);
      expect([src, display], bad).toEqual(["<none>", "none"]);
      expect(err, bad).toContain("doesn't look like an image");
    }

    // Cleared after a valid image: preview gone, no notice.
    const pngB64 = kinds[0][2];
    expect(await reactRun(ImageBase64, [...dec(pngB64), { set: "dataIn", value: "  " }], outputs)).toEqual(["<none>", "none", "", ""]);
  });
});
