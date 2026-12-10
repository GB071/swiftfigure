import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { Case, Step } from "./harness";
import { expectValueParity, reactSide, type BeforeParse } from "./security-seo-helpers";
import HashtagGenerator from "@/calculators/seo/hashtag-generator";
import KeywordDensity from "@/calculators/seo/keyword-density";
import MetaDescription from "@/calculators/seo/meta-description";
import MetaTitle from "@/calculators/seo/meta-title";
import SerpPreview from "@/calculators/seo/serp-preview";
import UtmBuilder from "@/calculators/seo/utm-builder";
import { buildUtmUrl, checkMetaTitle, hashtags, keywordDensity, serpPreview } from "@/formulas/seo";

const set = (id: string, value: string): Step => ({ set: id, value });
const click = (s: string): Step => ({ click: s });

const ARTICLE =
  "Compound interest is interest on interest. A compound interest calculator shows how savings grow. " +
  "Savings grow faster when interest compounds monthly. Monthly compounding beats yearly compounding, " +
  "and the savings calculator shows the monthly compounding effect. Don't forget: don't withdraw early. " +
  "It's the time in the market that matters; it's not timing the market.";

/* --------------------------------------------------------------- Hashtags */

describe("hashtag generator", () => {
  it("matches seo/hashtag-generator.html", () => {
    const texts = [
      "Free online calculators for finance and personal productivity. Best EMI, SIP, password and JSON tools.",
      "",
      "the and of to in on at",
      "Running running RUNNING runs ran runner",
      "Travel travel food food food photography sunset beach beach beach beach",
      "tie alpha tie beta tie gamma alpha beta gamma delta",
      "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twentyone twentytwo twentythree twentyfour twentyfive twentysix twentyseven twentyeight twentynine thirty thirtyone",
    ];
    const cases: Case[] = [];
    for (const t of texts)
      for (const style of ["camel", "lower"])
        for (const count of ["20", "5", "1", "30"])
          cases.push({ name: `${JSON.stringify(t.slice(0, 30))} ${style} ${count}`, steps: [set("t", t), set("style", style), set("count", count)] });
    expectValueParity({ legacy: "seo/hashtag-generator.html", Component: HashtagGenerator, outputs: ["out", "info"], cases });
    // Fixed 2026-12-01: the old page matched [a-z]+, so accented words were cut ("caf", "na", "ve", "sum"). "you" (from 4you) is a stop word.
    expect(hashtags("café naïve résumé 123 4you hello-world snake_case", "lower", 20)).toEqual(["#café", "#naïve", "#résumé", "#hello", "#world", "#snake", "#case"]);
    expect(hashtags("Ünïcode ünïcode", "camel", 5)).toEqual(["#Ünïcode"]);
  });

  it("invalid max count shows a notice instead of odd output", () => {
    // Changed from the old page, which accepted 0, negative, fractional and over-30 counts.
    for (const count of ["0", "", "-2", "2.5", "100"]) {
      const d = reactSide(HashtagGenerator);
      d.set("t", "beach sunset travel");
      d.set("count", count);
      expect(document.getElementById("problem")?.textContent, count).toMatch(/whole number from 1 to 30/);
      expect((document.getElementById("out") as HTMLTextAreaElement).value, count).toBe("");
      d.close();
    }
  });

  it("helper", () => {
    expect(hashtags("Beach beach sunset", "camel", 20)).toEqual(["#Beach", "#Sunset"]);
    // Fixed: the old page treated Object.prototype names as stop words; they are now ordinary words.
    expect(hashtags("constructor constructor tostring valueof hasownproperty proto __proto__", "lower", 20)).toEqual(["#constructor", "#proto", "#tostring", "#valueof", "#hasownproperty"]);
  });
});

/* -------------------------------------------------------- Keyword density */

describe("keyword density", () => {
  it("matches seo/keyword-density.html", () => {
    const texts = [
      "",
      "word",
      "the the the and and of",
      ARTICLE,
      ARTICLE.toUpperCase(),
      "a b a b a b c d c d",
      "'quoted' 'quoted' rock'n'roll rock'n'roll",
      Array.from({ length: 40 }, (_, i) => `term${String.fromCharCode(97 + (i % 26))} term${String.fromCharCode(97 + (i % 26))}`).join(" "),
      "café café naïve naïve 2024 2024",
    ];
    // Fixed 2026-12-01: with stop words ignored, the old page removed them
    // before building phrases (joining words across them) and divided by the
    // shortened word count; its tokens also kept quote marks and dropped
    // digits and accents. The old page is the reference only for "stop words
    // off" on texts without those characters.
    const cases: Case[] = [];
    for (const t of texts.filter((x) => !/['0-9À-ɏ]/.test(x.replace(/'/g, ""))))
      cases.push({ name: `${JSON.stringify(t.slice(0, 30))} stop words off`, steps: [set("t", t), click("#stopwords")] });
    expect(cases.length).toBeGreaterThanOrEqual(5);
    expectValueParity({ legacy: "seo/keyword-density.html", Component: KeywordDensity, outputs: ["w1", "w2", "w3"], cases });
    // Stop words on, checked against the shared function (whose rules are tested in tests/verify).
    for (const t of texts) {
      const d = reactSide(KeywordDensity);
      d.set("t", t);
      const [w1] = keywordDensity(t, true);
      expect(d.read("w1"), t.slice(0, 30)).toBe(w1.length ? w1.map((r) => `${r.phrase}${r.count} | ${r.pct}%`).join("") : "No results yet");
      d.close();
    }
  });

  it("helper", () => {
    const [w1, w2] = keywordDensity("big cat big cat dog", true);
    expect(w1).toEqual([
      { phrase: "big", count: 2, pct: "40.00" },
      { phrase: "cat", count: 2, pct: "40.00" },
    ]);
    expect(w2[0]).toEqual({ phrase: "big cat", count: 2, pct: "40.00" });
    // Fixed: "constructor" was an inherited key on the old page and broke its count; now it is a word.
    expect(keywordDensity("Constructor constructor constructor toString tostring", true)[0]).toEqual([
      { phrase: "constructor", count: 3, pct: "60.00" },
      { phrase: "tostring", count: 2, pct: "40.00" },
    ]);
    expect(keywordDensity("__proto__ __proto__ hasOwnProperty hasOwnProperty", false)[0].map((r) => r.phrase)).toEqual(["proto", "hasownproperty"]);
  });
});

/* ------------------------------------------------------- Meta description */

describe("meta description", () => {
  it("matches seo/meta-description.html", () => {
    const len = (n: number) => "Lorem ipsum dolor sit amet consectetur ".repeat(10).slice(0, n);
    const values = [
      "",
      "   ",
      "one",
      len(69),
      len(70),
      len(139),
      len(140),
      len(159),
      len(160),
      len(161),
      len(300),
      "multiple   spaces\n\nand\tlines here",
      "emoji 😀 count as two UTF-16 units 👍",
      "x".repeat(165),
    ];
    expectValueParity({
      legacy: "seo/meta-description.html",
      Component: MetaDescription,
      // Status, meter and preview now follow pixel width (2026-12-10, docs/migration-notes.md); tests/verify covers them.
      outputs: ["chars", "words"],
      cases: values.map((v) => ({ name: `${v.length}: ${JSON.stringify(v.slice(0, 20))}`, steps: [set("t", v)] })),
    });
  });
});

/* ------------------------------------------------------------- Meta title */

describe("meta title", () => {
  // jsdom has no canvas text metrics. Both sides get the same deterministic
  // measureText (fractional widths, so the rounding up is exercised); real
  // pixel widths depend on the browser's Arial and cannot be compared here.
  const charWidth = (c: string) => (c === " " ? 5.56 : /[iljtf.,'|!]/.test(c) ? 4.45 : /[A-Z]/.test(c) ? 13.34 : /[mwMW]/.test(c) ? 16.66 : 11.12);
  const fakeWidth = (s: string) => Array.from(s).reduce((w, c) => w + charWidth(c), 0);
  const fakeContext = () => ({ font: "", measureText: (s: string) => ({ width: fakeWidth(s) }) });
  const withCanvas: BeforeParse = (w) => {
    w.HTMLCanvasElement.prototype.getContext = fakeContext;
  };
  let saved: typeof HTMLCanvasElement.prototype.getContext;
  beforeEach(() => {
    saved = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = fakeContext as never;
  });
  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = saved;
  });

  it("matches seo/meta-title.html", () => {
    const values = [
      "",
      "Your Page Title - Brand Name",
      "a".repeat(26), // 289 px: too short
      "a".repeat(27), // 300.24 -> 301 px: good
      "a".repeat(52), // 578.24 -> 579: good
      "a".repeat(53), // 590: too long, truncated
      "Mortgage Calculator - Monthly Payments, Taxes & Insurance | SwiftFigure",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "illicit little lilt till ill ilk",
      "x".repeat(200),
      "café 😀 title",
    ];
    expectValueParity({
      legacy: "seo/meta-title.html",
      Component: MetaTitle,
      beforeParse: withCanvas,
      // The preview now cuts at a word to fit 580 px (2026-12-10); tests/verify covers it.
      outputs: ["chars", "pixels", "status", "meter@width"],
      cases: values.map((v) => ({ name: `${v.length}: ${JSON.stringify(v.slice(0, 20))}`, steps: [set("t", v)] })),
    });
  });

  it("uses the canvas width once mounted", () => {
    const d = reactSide(MetaTitle);
    d.set("t", "a".repeat(27));
    expect([d.read("pixels"), d.read("status")]).toEqual(["301", "Good"]);
    d.close();
  });

  it("helper bands", () => {
    expect(checkMetaTitle("x", 299.2)).toMatchObject({ pixels: 300, status: "Good" });
    expect(checkMetaTitle("x", 298.9)).toMatchObject({ pixels: 299, status: "Too short" });
    expect(checkMetaTitle("x", 580)).toMatchObject({ status: "Good" });
    expect(checkMetaTitle("abcdefghij", 1160)).toMatchObject({ status: "Too long", preview: "abcde..." });
  });
});

/* ----------------------------------------------------------- SERP preview */

describe("serp preview", () => {
  it("matches seo/serp-preview.html", () => {
    const title = (n: number) => "Best Savings Accounts Compared - Rates, Fees & Features Guide 2026 Edition".padEnd(80, "x").slice(0, n);
    const desc = (n: number) => "Compare savings accounts by rate, fees and access. ".repeat(5).slice(0, n);
    const titles = [title(0), title(47), title(50), title(51), title(59), title(60), title(61), title(80)];
    const descs = [desc(0), desc(117), desc(120), desc(121), desc(157), desc(160), desc(161), desc(250)];
    const urls = ["https://www.example.com/savings/accounts/", "http://example.com", "example.com/a?b=1&c=2", "https://example.com/", "ftp://files.example.com/x", "https://www.www.example.com//", ""];
    const cases: Case[] = [];
    let i = 0;
    for (const view of ["desktop", "mobile"])
      for (const t of titles)
        for (const d of descs) {
          const u = urls[i++ % urls.length];
          cases.push({ name: `${view} t${t.length} d${d.length} ${u}`, steps: [set("title", t), set("url", u), set("desc", d), click(`[data-v="${view}"]`)] });
        }
    cases.push({ name: "mobile then desktop", steps: [set("title", title(70)), set("url", urls[0]), set("desc", desc(200)), click('[data-v="mobile"]'), click('[data-v="desktop"]')] });
    expectValueParity({
      legacy: "seo/serp-preview.html",
      Component: SerpPreview,
      outputs: [
        // Title and description text now cut by pixel width on desktop and by
        // two and three lines on mobile (2026-12-10); tests/verify covers them.
        "#preview > div:nth-child(1)",
        "#preview > div:nth-child(2)@fontSize",
        '[data-v="desktop"]@class',
        '[data-v="mobile"]@class',
      ],
      cases,
    });
  });

  it("renders input as text, never markup", () => {
    // The old page built the preview with innerHTML; the port renders text.
    const d = reactSide(SerpPreview);
    d.set("title", "<b>Bold</b> & co");
    expect(d.read("#preview > div:nth-child(2)")).toBe("<b>Bold</b> & co");
    d.close();
    expect(serpPreview("t", "https://www.a.com/b/c/", "d", "mobile")).toMatchObject({ urlDisp: "a.com › b › c", titleSize: "18px" });
  });
});

/* ------------------------------------------------------------ UTM builder */

describe("utm builder", () => {
  it("matches seo/utm-builder.html", () => {
    const F = ["url", "source", "medium", "campaign", "term", "content"];
    const rows: string[][] = [
      ["https://example.com/landing", "newsletter", "email", "spring_sale", "", ""],
      ["https://example.com/landing", "google", "cpc", "brand", "running shoes", "ad-variant-b"],
      ["https://example.com/page?ref=1", "google", "cpc", "x", "", ""],
      ["  https://example.com/  ", "  spaced  ", " email ", "", "", ""],
      ["https://example.com", "", "", "", "", ""],
      ["", "google", "cpc", "brand", "", ""],
      ["   ", "google", "", "", "", ""],
    ];
    expectValueParity({
      legacy: "seo/utm-builder.html",
      Component: UtmBuilder,
      outputs: ["out"],
      cases: rows.map((r) => ({ name: r.join("|"), steps: r.map((v, i) => set(F[i], v)) })),
    });
  });

  it("helper", () => {
    expect(buildUtmUrl({ url: "https://a.com?x=1", source: "s", medium: "", campaign: "c d", term: "", content: "" })).toBe("https://a.com?x=1&utm_source=s&utm_campaign=c%20d");
    // Fixed 2026-12-01: the old page put the parameters after a #fragment and left "?&" after a bare "?".
    expect(buildUtmUrl({ url: "example.com/#section", source: "news & views", medium: "e/mail", campaign: "50% off €£", term: "café 😀", content: "a=b&c" })).toBe(
      "example.com/?utm_source=news%20%26%20views&utm_medium=e%2Fmail&utm_campaign=50%25%20off%20%E2%82%AC%C2%A3&utm_term=caf%C3%A9%20%F0%9F%98%80&utm_content=a%3Db%26c#section",
    );
    expect(buildUtmUrl({ url: "https://example.com/?", source: "fb", medium: "social", campaign: "q4", term: "", content: "" })).toBe("https://example.com/?utm_source=fb&utm_medium=social&utm_campaign=q4");
  });
});
