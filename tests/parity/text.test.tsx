// Parity tests for the text tools.
//
// The shared harness compares textContent, but most text tools write their
// result into a <textarea>'s value (textContent there is only the initial
// markup). This file drives both sides with the shared drivers' conventions
// and reads `.value` for form fields. An output spec may also be
// "selector@attr" to compare an attribute-like property:
// @class, @innerHTML, @style.width, @style.background.

import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it, vi } from "vitest";
import { legacyDriver } from "./harness";
import CaseConverter from "@/calculators/text/case-converter";
import CharacterCounter from "@/calculators/text/character-counter";
import ExtractEmails from "@/calculators/text/extract-emails";
import ExtractUrls from "@/calculators/text/extract-urls";
import HtmlText from "@/calculators/text/html-text";
import LoremIpsum from "@/calculators/text/lorem-ipsum";
import MarkdownHtml from "@/calculators/text/markdown-html";
import RemoveExtraSpaces from "@/calculators/text/remove-extra-spaces";
import ReverseText from "@/calculators/text/reverse-text";
import SentenceCounter from "@/calculators/text/sentence-counter";
import SlugGenerator from "@/calculators/text/slug-generator";
import TitleCase from "@/calculators/text/title-case";
import WordCounter from "@/calculators/text/word-counter";
import { CASES, markdownToHtml, REVERSE_ACTIONS, slugify, titleCase } from "@/formulas/text";

/** Render, apply steps, read outputs: for direct assertions where behavior intentionally differs from the old page. */
function reactRead(Component: ComponentType, steps: Step[], outputs: string[]): string[] {
  const { container, unmount } = render(<Component />);
  for (const st of steps) {
    if (!("set" in st) && !("click" in st)) continue;
    const el = container.querySelector(sel("set" in st ? st.set : st.click));
    if (!el) throw new Error("react: no element");
    if ("set" in st) act(() => void fireEvent.change(el, { target: { value: st.value } }));
    else act(() => void fireEvent.click(el));
  }
  const got = outputs.map((o) => read(container, o));
  unmount();
  return got;
}

type Step = { set: string; value: string } | { click: string } | { seed: number };
type Case = { name?: string; steps: Step[] };

const sel = (s: string) => (/^[a-zA-Z][\w-]*$/.test(s) ? `#${s}` : s);
// Status glyphs on the old pages are icons on the new site; compare the words.
const norm = (s: string) => s.replace(/[✓✗]\s?/g, "").replace(/\s+/g, " ").trim();

/** Small deterministic PRNG (mulberry32) so random tools can be compared. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function read(root: ParentNode, spec: string): string {
  const [s, attr] = spec.split("@");
  const el = root.querySelector(sel(s)) as HTMLElement | null;
  if (!el) throw new Error(`no element ${s}`);
  if (attr === "class") return el.className;
  if (attr === "innerHTML") return el.innerHTML;
  if (attr === "style.width") return el.style.width;
  if (attr === "style.background") return el.style.background;
  if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") return (el as HTMLInputElement).value;
  return norm(el.textContent || "");
}

function textParity(opts: { legacy: string; Component: ComponentType; outputs: string[]; cases: Case[] }) {
  for (const c of opts.cases) {
    const old = legacyDriver(opts.legacy);
    for (const st of c.steps) {
      if ("set" in st) old.set(st.set, st.value);
      else if ("click" in st) old.click(st.click);
      else (old.window as unknown as { Math: Math }).Math.random = seeded(st.seed);
    }
    const want = opts.outputs.map((o) => read(old.window.document, o));
    old.window.close();

    const { container, unmount } = render(<opts.Component />);
    const q = (s: string) => {
      const el = container.querySelector(sel(s));
      if (!el) throw new Error(`react: no element ${s}`);
      return el;
    };
    for (const st of c.steps) {
      if ("set" in st) act(() => void fireEvent.change(q(st.set), { target: { value: st.value } }));
      else if ("click" in st) act(() => void fireEvent.click(q(st.click)));
      else vi.spyOn(Math, "random").mockImplementation(seeded(st.seed));
    }
    const got = opts.outputs.map((o) => read(container, o));
    unmount();
    vi.restoreAllMocks();

    expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
  }
}

/* ----------------------------------------------------------- Test texts */

const LONG = "Lorem ipsum dolor sit amet. ".repeat(2000) + "The end";
const TEXTS: Record<string, string> = {
  empty: "",
  whitespace: "   \n\t  \n\n   ",
  simple: "The quick brown fox jumps over the lazy dog.",
  paragraphs: "First paragraph here. It has two sentences!\n\nSecond one? Yes.\n\n\n\nThird after many breaks\nwith a soft break.",
  unicode: "Caf\u00e9 na\u00efve r\u00e9sum\u00e9. \u65e5\u672c\u8a9e\u306e\u6587\u7ae0\u3002 Emoji \ud83d\ude00\ud83d\udc4d! \u00dcber Stra\u00dfe.",
  combining: "Cafe\u0301 \u0645\u0631\u062d\u0628\u0627 \u05e9\u05dc\u05d5\u05dd",
  punctuation: "Wait... what?! Dr. Smith said \"hi\" (twice); e.g. 3.14 is pi... Really?!?  ",
  camelish: "helloWorld foo_bar baz-qux XMLHttpRequest  __init__ -- a",
  tabs: "\tindented\t\tline   with   spaces \t\n\n\n\n  next \t line  \n\t\n",
  urlsEmails:
    "Mail Bob@Example.COM or bob@example.com, x.y+z@sub.domain.org; bad@nodot and @nouser.com.\nVisit https://a.com/path?q=1&r=2, www.b.org/x, HTTP://C.NET and https://a.com/path?q=1&r=2 again. ftp://no.com 'https://quoted.io/x'",
  html: '<div><h2>Title &amp; more</h2><p>Para <b>one</b><br>line two</p><ul><li>A</li><li>B</li></ul><script>var x=1;</script>&lt;not a tag&gt; &nbsp;end</div>',
  long: LONG,
};

const textCases = (input: string, extra: Step[] = []): Case[] =>
  Object.entries(TEXTS).map(([name, value]) => ({ name: `${name}`, steps: [{ set: input, value }, ...extra] }));

/* ---------------------------------------------------------------- Tests */

describe("text parity", () => {
  it("case converter", () => {
    const modes = ["upper", "lower", "title", "sentence", "camel", "pascal", "snake", "kebab", "constant", "alternating"];
    const cases: Case[] = [{ name: "initial output", steps: [] }];
    for (const [name, value] of Object.entries(TEXTS))
      for (const m of modes) cases.push({ name: `${name} ${m}`, steps: [{ set: "t", value }, { click: `[data-c="${m}"]` }] });
    textParity({ legacy: "text/case-converter.html", Component: CaseConverter, outputs: ["out"], cases });
  });

  it("case converter updates live, keeping the chosen case", () => {
    // Fixed: the old page only updated the output on a button press.
    expect(reactRead(CaseConverter, [{ click: '[data-c="upper"]' }, { set: "t", value: "changed text" }], ["out", '[data-c="upper"]@class'])).toEqual(["CHANGED TEXT", "tool-action-btn active"]);
    expect(reactRead(CaseConverter, [{ set: "t", value: "hello big world" }], ["out"])).toEqual([CASES.title("hello big world")]);
    expect(reactRead(CaseConverter, [{ click: '[data-c="snake"]' }, { set: "t", value: "a" }, { set: "t", value: "Hello Big World" }], ["out"])).toEqual(["hello_big_world"]);
  });

  it("reverse text updates live, keeping the chosen action", () => {
    // Fixed: the old page only updated the output on a button press.
    expect(reactRead(ReverseText, [{ set: "t", value: "abc def" }], ["out"])).toEqual(["fed cba"]);
    expect(reactRead(ReverseText, [{ click: '[data-a="word"]' }, { set: "t", value: "one two three" }], ["out", '[data-a="word"]@class'])).toEqual(["three two one", "tool-action-btn active"]);
    expect(reactRead(ReverseText, [{ click: '[data-a="flip"]' }, { set: "t", value: "Hi!" }], ["out"])).toEqual([REVERSE_ACTIONS.flip("Hi!")]);
  });

  it("character counter", () => {
    const outputs = ["chars", "ns", "bytes", "words"];
    for (const m of ["tweet", "sms", "meta", "title"]) outputs.push(`${m}N`, `${m}@style.width`, `${m}@style.background`);
    const cases = [
      ...textCases("t"),
      // Meter thresholds: below 90%, above 90%, exactly at, over the limit.
      ...[50, 54, 55, 60, 61, 144, 145, 160, 161, 252, 253, 280, 281, 1000].map((n) => ({ name: `len ${n}`, steps: [{ set: "t", value: "x".repeat(n) }] })),
      { name: "lone surrogate", steps: [{ set: "t", value: "a\ud800b" }] },
    ];
    textParity({ legacy: "text/character-counter.html", Component: CharacterCounter, outputs, cases });
  });

  it("email extractor", () => {
    const opts = ["dedupe", "sort", "lower"];
    // The new default sample differs (no old brand domain), so type the new one on both sides.
    const cases: Case[] = [{ name: "sample", steps: [{ set: "t", value: "Contact us at hello@example.com or support@example.org.\nAlso try info+marketing@anywhere.co.uk" }] }];
    for (const [name, value] of Object.entries(TEXTS))
      for (let mask = 0; mask < 8; mask++) {
        // dedupe starts checked on both sides; clicking toggles it.
        const clicks = opts.filter((_, i) => mask & (1 << i)).map((o) => ({ click: o }));
        cases.push({ name: `${name} mask ${mask}`, steps: [{ set: "t", value }, ...clicks] });
      }
    textParity({ legacy: "text/extract-emails.html", Component: ExtractEmails, outputs: ["out", "cnt"], cases });
  });

  it("URL extractor", () => {
    const opts = ["dedupe", "sort", "strip", "domains"];
    const cases: Case[] = [{ name: "sample", steps: [{ set: "t", value: "Check out https://www.example.com and www.example.org for more.\nAlso: http://docs.example.com/page?q=1" }] }];
    for (const name of ["empty", "whitespace", "simple", "unicode", "urlsEmails", "html", "long"])
      for (let mask = 0; mask < 16; mask++) {
        const clicks = opts.filter((_, i) => mask & (1 << i)).map((o) => ({ click: o }));
        cases.push({ name: `${name} mask ${mask}`, steps: [{ set: "t", value: TEXTS[name] }, ...clicks] });
      }
    textParity({ legacy: "text/extract-urls.html", Component: ExtractUrls, outputs: ["out", "cnt"], cases });
  });

  it("HTML to text", () => {
    const outputs = ["out", "inL", "outL", '[data-m="strip"]@class', '[data-m="wrap"]@class'];
    const cases: Case[] = [
      { name: "sample", steps: [] },
      ...textCases("in"),
      ...textCases("in", [{ click: '[data-m="wrap"]' }]).map((c) => ({ ...c, name: c.name + " wrap" })),
      { name: "wrap then strip", steps: [{ set: "in", value: TEXTS.html }, { click: '[data-m="wrap"]' }, { click: '[data-m="strip"]' }] },
      { name: "nested blocks", steps: [{ set: "in", value: "<table><tr><td>a</td><td>b</td></tr><tr><td>c</td></tr></table><h6>x</h6><div><div><p>deep</p></div></div>" }] },
    ];
    textParity({ legacy: "text/html-text.html", Component: HtmlText, outputs, cases });
  });

  it("lorem ipsum (seeded random)", () => {
    const cases: Case[] = [];
    for (const type of ["p", "s", "w"])
      for (const std of ["1", "0"])
        for (const count of ["1", "2", "3", "5", "100"])
          cases.push({
            name: `${type} std=${std} count=${count}`,
            steps: [{ set: "count", value: count }, { set: "type", value: type }, { set: "startStd", value: std }, { seed: 12345 + count.length }, { click: "gen" }],
          });
    textParity({ legacy: "text/lorem-ipsum.html", Component: LoremIpsum, outputs: ["out"], cases });
  });

  it("lorem ipsum: invalid count shows a notice and disables Generate", () => {
    // Changed from the old page, which quietly treated invalid counts as 1.
    for (const count of ["", "0", "-2", "2.5", "101"]) {
      const { container, unmount } = render(<LoremIpsum />);
      act(() => void fireEvent.change(container.querySelector("#count")!, { target: { value: count } }));
      expect(container.querySelector("#problem")?.textContent, count).toMatch(/whole number from 1 to 100/);
      expect((container.querySelector("#gen") as HTMLButtonElement).disabled, count).toBe(true);
      unmount();
    }
  });

  it("lorem ipsum (deterministic shape, real random)", () => {
    // Without seeding: word counts and the classic opening must still match.
    for (const std of ["1", "0"]) {
      const old = legacyDriver("text/lorem-ipsum.html");
      old.set("count", "7");
      old.set("type", "w");
      old.set("startStd", std);
      old.click("gen");
      const oldOut = (old.window.document.getElementById("out") as HTMLTextAreaElement).value;
      old.window.close();
      const { container, unmount } = render(<LoremIpsum />);
      act(() => void fireEvent.change(container.querySelector("#count")!, { target: { value: "7" } }));
      act(() => void fireEvent.change(container.querySelector("#type")!, { target: { value: "w" } }));
      act(() => void fireEvent.change(container.querySelector("#startStd")!, { target: { value: std } }));
      act(() => void fireEvent.click(container.querySelector("#gen")!));
      const newOut = (container.querySelector("#out") as HTMLTextAreaElement).value;
      unmount();
      expect(newOut.split(" ").length).toBe(oldOut.split(" ").length);
      if (std === "1") expect(newOut.startsWith("Lorem ipsum dolor ")).toBe(oldOut.startsWith("Lorem ipsum dolor "));
    }
  });

  it("markdown to HTML", () => {
    const first = render(<MarkdownHtml />);
    const SAMPLE_MD = (first.container.querySelector("#in") as HTMLTextAreaElement).value;
    first.unmount();
    const MD = [
      "# H1\n## H2 with `code`\n###### H6\n####### seven",
      "**bold** __also__ *it* _it2_ ***both*** a*b*c snake_case_word",
      "> quote line\n> another\n\nText with <b>raw html</b> & <script>x</script>",
      "- a\n- b\n* c\n\n1. one\n2. two\n10. ten",
      "![alt text](img.png) and [link](https://x.com/a_b_c) [bad](",
      "```\nplain <code> & stuff\n```\n\n```python\ndef f():\n    return 1\n```\n\n---\n\nafter hr",
      "line one\nline two\n\n\n\npara two\n   \n para three",
      "<img src=x onerror=alert(1)>\n\n**unclosed",
    ];
    const cases: Case[] = [
      { name: "sample", steps: [] },
      ...textCases("in"),
      ...MD.map((value, i) => ({ name: `md ${i}`, steps: [{ set: "in", value }] })),
    ];
    textParity({ legacy: "text/markdown-html.html", Component: MarkdownHtml, outputs: ["out", "outL", "out@class", "preview@class"], cases });

    // Preview mode: rendered HTML and labels. The HTML box is checked below.
    const pv: Case[] = [
      { name: "preview sample", steps: [{ click: '[data-m="preview"]' }] },
      ...MD.map((value, i) => ({ name: `preview md ${i}`, steps: [{ click: '[data-m="preview"]' }, { set: "in", value }] })),
      ...MD.map((value, i) => ({ name: `set then preview ${i}`, steps: [{ set: "in", value }, { click: '[data-m="preview"]' }, { set: "in", value: "# changed" }] })),
      { name: "preview whitespace", steps: [{ click: '[data-m="preview"]' }, { set: "in", value: TEXTS.whitespace }] },
    ];
    textParity({
      legacy: "text/markdown-html.html",
      Component: MarkdownHtml,
      outputs: ["outL", "out@class", "preview@class", "preview@innerHTML", '[data-m="preview"]@class', '[data-m="m2h"]@class'],
      cases: pv,
    });
    // Fixed: in preview mode the old HTML box (and Copy) kept the last HTML-mode result; it now follows the input.
    for (const c of pv) {
      const last = [...c.steps].reverse().find((st) => "set" in st) as { value: string } | undefined;
      expect(reactRead(MarkdownHtml, c.steps, ["out"]), c.name).toEqual([markdownToHtml(last ? last.value : SAMPLE_MD)]);
    }
    textParity({
      legacy: "text/markdown-html.html",
      Component: MarkdownHtml,
      outputs: ["out", "outL", "out@class", "preview@class"],
      cases: [{ name: "preview and back", steps: [{ click: '[data-m="preview"]' }, { set: "in", value: MD[3] }, { click: '[data-m="m2h"]' }] }],
    });
  });

  it("remove extra spaces", () => {
    const cases: Case[] = [{ name: "initial", steps: [] }];
    for (const [name, value] of Object.entries(TEXTS))
      for (const a of ["extras", "all", "lines", "empty", "trim", "tabs"]) cases.push({ name: `${name} ${a}`, steps: [{ set: "t", value }, { click: `[data-a="${a}"]` }] });
    cases.push({ name: "crlf extras", steps: [{ set: "t", value: "a  b\r\n\r\n\r\n\r\nc \u00a0 d" }, { click: '[data-a="extras"]' }] });
    textParity({ legacy: "text/remove-extra-spaces.html", Component: RemoveExtraSpaces, outputs: ["out"], cases });
  });

  it("reverse text", () => {
    const cases: Case[] = [{ name: "initial", steps: [] }];
    for (const [name, value] of Object.entries(TEXTS))
      for (const a of ["char", "word", "line", "flip"]) cases.push({ name: `${name} ${a}`, steps: [{ set: "t", value }, { click: `[data-a="${a}"]` }] });
    cases.push({ name: "flip all mapped", steps: [{ set: "t", value: "abcdefghijklmnopqrstuvwxyz.,?!\"'()[]{}<>&_ ABC 123" }, { click: '[data-a="flip"]' }] });
    textParity({ legacy: "text/reverse-text.html", Component: ReverseText, outputs: ["out"], cases });
  });

  it("sentence counter", () => {
    const cases = [
      ...textCases("t"),
      { name: "no terminal punctuation", steps: [{ set: "t", value: "one two three\nfour five" }] },
      { name: "only punctuation", steps: [{ set: "t", value: "... !!! ???" }] },
    ];
    textParity({ legacy: "text/sentence-counter.html", Component: SentenceCounter, outputs: ["sents", "paras", "words", "avgW", "longest", "shortest"], cases });
  });

  it("slug generator", () => {
    const inputs = [
      ...Object.values(TEXTS).filter((t) => t !== LONG),
      "The Ultimate Guide to Online Calculators!",
      "  --Already-a-slug--  ",
      "Cr\u00e8me Br\u00fbl\u00e9e & \u00c5ngstr\u00f6m",
      "___under__score___",
      "a.b.c..d",
    ];
    const cases: Case[] = [{ name: "initial", steps: [] }];
    for (const value of inputs)
      for (const sep of ["-", "_"])
        for (const cs of ["lower", "keep"])
          cases.push({ name: `${JSON.stringify(value).slice(0, 30)} ${sep} ${cs}`, steps: [{ set: "t", value }, { set: "sep", value: sep }, { set: "case", value: cs }] });
    textParity({ legacy: "text/slug-generator.html", Component: SlugGenerator, outputs: ["out"], cases });
    // Fixed: the old page put "." into a RegExp unescaped, so the Dot separator always gave "".
    expect(slugify("The Ultimate Guide to Online Calculators!", ".", false)).toBe("the.ultimate.guide.to.online.calculators");
    expect(slugify("  --Already-a-slug--  ", ".", true)).toBe("Already.a.slug");
    expect(slugify("a.b.c..d", ".", false)).toBe("a.b.c.d");
    expect(slugify("Crème Brûlée & Ångström", ".", false)).toBe("creme.brulee.angstrom");
    expect(slugify("   ", ".", false)).toBe("");
    expect(reactRead(SlugGenerator, [{ set: "t", value: "Hello World" }, { set: "sep", value: "." }], ["out"])).toEqual(["hello.world"]);
  });

  it("title case", () => {
    const inputs = [
      ...Object.values(TEXTS),
      "the ultimate guide to title case for blog posts and books",
      "a tale of two cities: as told via the internet vs the world",
      "IN THE BEGINNING was the word, and the word was GOOD",
      "  leading and trailing spaces   ",
      "of",
    ];
    const cases: Case[] = [{ name: "initial", steps: [] }];
    for (const value of inputs)
      for (const style of ["apa", "ap", "all"])
        cases.push({ name: `${JSON.stringify(value).slice(0, 30)} ${style}`, steps: [{ set: "t", value }, { set: "style", value: style }] });
    textParity({ legacy: "text/title-case.html", Component: TitleCase, outputs: ["out"], cases });
    // Fixed: the old page looked words up in a plain object, so "constructor" etc. stayed lowercase as if small words.
    const tricky = "the constructor of tostring and valueof is the hasownproperty __proto__ of it";
    expect(titleCase(tricky, "apa")).toBe("The Constructor of Tostring and Valueof Is the Hasownproperty __proto__ of It");
    expect(titleCase(tricky, "ap")).toBe("The Constructor of Tostring and Valueof Is the Hasownproperty __proto__ of It");
  });

  it("word counter", () => {
    const cases = [
      ...textCases("t"),
      // Reading-time boundaries at 225 words per minute.
      ...[1, 224, 225, 226, 450, 451].map((n) => ({ name: `${n} words`, steps: [{ set: "t", value: Array(n).fill("w").join(" ") }] })),
    ];
    textParity({ legacy: "text/word-counter.html", Component: WordCounter, outputs: ["words", "chars", "charsns", "sents", "paras", "read"], cases });
  });
});
