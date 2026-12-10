// Independent correctness audit (2026-12-01) for the text, SEO and image
// tools. Expected values are derived by hand or from the cited standards,
// not from our own code. Tests whose comment starts "Fixed 2026-12-01" cover
// a bug this audit found; the fix is described there.
//
// References:
// - APA 7 title case: https://apastyle.apa.org/style-grammar-guidelines/capitalization/title-case
//   (capitalize words of four letters or more, both parts of hyphenated major
//   words, the first word after a colon; lowercase minor words of three
//   letters or fewer such as and, as, but, for, if, nor, or, so, yet, a, an,
//   the, as, at, by, for, in, of, off, on, per, to, up, via).
// - Chicago 18th ed. preface: "we now recommend capitalizing prepositions of
//   more than four letters in the title of a work (A Room with a View but
//   Much Ado About Nothing)".
// - RFC 9309 sec. 2.2: product-token = identifier / "*";
//   identifier = 1*(%x2D / %x41-5A / %x5F / %x61-7A); path-pattern = "/" ...
// - sitemaps.org protocol 0.9: entity-escape & ' " < > in loc, W3C datetime
//   (YYYY-MM-DD allowed), max 50,000 URLs and 50 MB (52,428,800 bytes).
// - RFC 3986 sec. 3.5: the fragment comes after the query ("?query#fragment").
// - SSIM: Wang et al. 2004, SSIM = (2 mx my + C1)(2 cov + C2) /
//   ((mx^2 + my^2 + C1)(vx + vy + C2)), C1 = (0.01 L)^2, C2 = (0.03 L)^2.
// - PDF user space: 72 points per inch (ISO 32000-1 sec. 8.3.2.3).

import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import CaseConverter from "@/calculators/text/case-converter";
import CharacterCounter from "@/calculators/text/character-counter";
import { smsInfo, xPostLength } from "@/formulas/sms-x";
import { markdownToHtml } from "@/formulas/markdown";
import ExtractEmails from "@/calculators/text/extract-emails";
import ExtractUrls from "@/calculators/text/extract-urls";
import FindAndReplace from "@/calculators/text/find-and-replace";
import HtmlText from "@/calculators/text/html-text";
import LoremIpsum from "@/calculators/text/lorem-ipsum";
import MarkdownHtml from "@/calculators/text/markdown-html";
import RemoveDuplicateLines from "@/calculators/text/remove-duplicate-lines";
import RemoveExtraSpaces from "@/calculators/text/remove-extra-spaces";
import ReverseText from "@/calculators/text/reverse-text";
import SentenceCounter from "@/calculators/text/sentence-counter";
import SlugGenerator from "@/calculators/text/slug-generator";
import TextCompare from "@/calculators/text/text-compare";
import TextSorter from "@/calculators/text/text-sorter";
import TitleCase from "@/calculators/text/title-case";
import WordCounter from "@/calculators/text/word-counter";

import HashtagGenerator from "@/calculators/seo/hashtag-generator";
import KeywordDensity from "@/calculators/seo/keyword-density";
import MetaDescription from "@/calculators/seo/meta-description";
import MetaTitle from "@/calculators/seo/meta-title";
import OpenGraphPreview from "@/calculators/seo/open-graph-preview";
import RobotsTxt from "@/calculators/seo/robots-txt-generator";
import SchemaMarkup from "@/calculators/seo/schema-markup-generator";
import SerpPreview from "@/calculators/seo/serp-preview";
import UtmBuilder from "@/calculators/seo/utm-builder";
import XmlSitemap from "@/calculators/seo/xml-sitemap-generator";

import ResizeImage from "@/calculators/image/resize-image";
import { Dimensions, FileSize } from "@/calculators/image/shared";

import {
  CASES,
  charCount,
  extractEmails,
  extractUrls,
  htmlToText,
  lorem,
  REVERSE_ACTIONS,
  sentenceStats,
  slugify,
  SPACE_ACTIONS,
  textToHtml,
  titleCase,
  wordCount,
  wordStats,
} from "@/formulas/text";
import { compareNatural, findReplace, FIND_DEFAULTS, removeDuplicateLines, DEDUPE_DEFAULTS, sortLines, SORT_DEFAULTS, type FindOptions } from "@/formulas/text-lines";
import { applyDiff, compareTexts, COMPARE_DEFAULTS, diffArrays } from "@/formulas/diff";
import { buildUtmUrl, checkMetaDescription, checkMetaTitle, fitToWidth, hashtags, keywordDensity, serpPreview, TITLE_FONT } from "@/formulas/seo";
import { buildRobots, type RobotsGroup } from "@/formulas/robots";
import { buildSitemap, escapeXml, MAX_BYTES, MAX_URLS, normalizeUrl, validDate } from "@/formulas/sitemap";
import { buildSchema, emptyForm, parseHours, scriptSafe } from "@/formulas/schema";
import { ogTags, parseMetaTags, truncate } from "@/formulas/open-graph";
import {
  aspectRatio,
  baseName,
  batchSummary,
  compressOutcome,
  extensionOf,
  fitWithin,
  formatOfMime,
  FORMATS,
  heightForWidth,
  inputFormat,
  outputName,
  pageFileName,
  pdfPagePixels,
  pdfScale,
  qualityArg,
  resizeByPercent,
  resizeByPixels,
  safeDpi,
  sameFormat,
  savedPercent,
  sizeParts,
  sizeProblem,
  sizeText,
  uniqueNames,
  widthForHeight,
} from "@/formulas/image";
import { lumaPlane, searchQuality, ssimLuma, ssimRgba } from "@/formulas/ssim";

/* ------------------------------------------------------------- helpers */

function setup(C: ComponentType) {
  const r = render(<C />);
  const q = (s: string) => r.container.querySelector(s) as HTMLElement | null;
  const val = (s: string) => (q(s) as HTMLTextAreaElement | HTMLInputElement).value;
  const txt = (s: string) => (q(s)?.textContent ?? "").trim();
  const type = (s: string, v: string) => act(() => void fireEvent.change(q(s)!, { target: { value: v } }));
  const click = (s: string) => act(() => void fireEvent.click(q(s)!));
  return { ...r, q, val, txt, type, click };
}

const fr = (t: string, f: string, r: string, o: Partial<FindOptions> = {}) => findReplace(t, f, r, { ...FIND_DEFAULTS, ...o });

/* =============================================================== TEXT */

describe("word-counter", () => {
  it("counts whitespace-separated words", () => {
    expect(wordCount("")).toBe(0);
    expect(wordCount("   \n\t ")).toBe(0);
    expect(wordCount("one")).toBe(1);
    expect(wordCount("  one   two\tthree\nfour  ")).toBe(4);
    // A hyphenated compound and a contraction are one word each.
    expect(wordCount("well-known it's")).toBe(2);
  });
  it("reading time at 225 wpm, rounded up (article: 200-250 wpm)", () => {
    // 225 words = exactly 1 minute -> "1m"; 226 words -> ceil(1.004) = 2m.
    expect(wordStats(Array(225).fill("w").join(" ")).readingTime).toBe("1m");
    expect(wordStats(Array(226).fill("w").join(" ")).readingTime).toBe("2m");
    // 100 words = 100/225 min = 26.67 s -> 27s.
    expect(wordStats(Array(100).fill("w").join(" ")).readingTime).toBe("27s");
    expect(wordStats("").readingTime).toBe("0s");
  });
  it("paragraphs are separated by blank lines", () => {
    expect(wordStats("a\n\nb\n \nc").paragraphs).toBe(3);
    expect(wordStats("a\nb").paragraphs).toBe(1);
  });
  it("CJK text without spaces is counted as one word (convention, not stated on the page)", () => {
    expect(wordCount("\u4f60\u597d\u4e16\u754c")).toBe(1);
  });
  it("rendered: words, sentences, reading time", () => {
    const u = setup(WordCounter);
    u.type("#t", "The cat sat. The dog ran!\n\nNew paragraph here?");
    expect(u.txt("#words")).toBe("9");
    expect(u.txt("#sents")).toBe("3");
    expect(u.txt("#paras")).toBe("2");
    expect(u.txt("#read")).toBe("3s"); // 9/225 min = 2.4 s -> 3 s
    expect(u.txt("#speak")).toBe("4s"); // 9/140 min = 3.86 s -> 4 s (speaking time added 2026-12-01; the article promised it)
    expect(u.txt("#speeds")).toMatch(/225 words a minute.*140 words a minute/);
  });
});

describe("character-counter", () => {
  it("total, no-space and byte counts for ASCII", () => {
    expect(charCount("a b\tc")).toMatchObject({ chars: 5, noSpaces: 3, bytes: 5, words: 3 });
    expect(charCount("")).toMatchObject({ chars: 0, noSpaces: 0, bytes: 0, words: 0 });
  });
  it("UTF-8 bytes: 2 for e-acute, 3 for CJK, 4 for an astral emoji (RFC 3629)", () => {
    expect(charCount("\u00e9").bytes).toBe(2);
    expect(charCount("\u65e5\u672c\u8a9e").bytes).toBe(9);
    expect(charCount("\u{1F600}").bytes).toBe(4);
    // Decomposed e + U+0301: 1 + 2 bytes.
    expect(charCount("e\u0301").bytes).toBe(3);
  });
  it("chars are UTF-16 code units: one emoji counts as 2 (the article says so explicitly)", () => {
    expect(charCount("\u{1F600}").chars).toBe(2);
    expect(charCount("e\u0301").chars).toBe(2);
  });
  it("rendered: chars and bytes", () => {
    const u = setup(CharacterCounter);
    u.type("#t", "caf\u00e9 \u{1F600}");
    expect(u.txt("#chars")).toBe("7");
    expect(u.txt("#ns")).toBe("6");
    expect(u.txt("#bytes")).toBe("10"); // c a f (3) + e-acute (2) + space (1) + emoji (4)
    expect(u.txt("#words")).toBe("2");
  });
});

describe("character-counter: SMS and X rules (2026-12-10)", () => {
  it("SMS: GSM-7 160 / 153 per part, UCS-2 70 / 67, extension characters count 2", () => {
    expect(smsInfo("")).toMatchObject({ units: 0, segments: 0 });
    expect(smsInfo("a".repeat(160))).toMatchObject({ encoding: "GSM-7", segments: 1 });
    expect(smsInfo("a".repeat(161))).toMatchObject({ segments: 2 });
    expect(smsInfo("a".repeat(306))).toMatchObject({ segments: 2 });
    expect(smsInfo("a".repeat(307))).toMatchObject({ segments: 3 });
    // The audit case: 100 letters and one emoji is UCS-2, 102 units, two parts.
    expect(smsInfo("a".repeat(100) + "😀")).toMatchObject({ encoding: "UCS-2", units: 102, segments: 2, nonGsm: ["😀"] });
    expect(smsInfo("a".repeat(70))).toMatchObject({ encoding: "GSM-7" });
    // e-acute is in the GSM alphabet; e-circumflex is not.
    expect(smsInfo("café").encoding).toBe("GSM-7");
    expect(smsInfo("ê").encoding).toBe("UCS-2");
    // Euro and brackets are extension characters: 11 characters, 14 septets.
    expect(smsInfo("café €5 [x]").units).toBe(14);
    // A two-septet character is not split between parts.
    expect(smsInfo("a".repeat(152) + "€" + "a".repeat(10)).segments).toBe(2);
  });
  it("X: weights from twitter-text v3; links 23; emoji 2", () => {
    expect(xPostLength("hello").length).toBe(5);
    expect(xPostLength("Check https://example.com/very/long/path?x=1 now")).toEqual({ length: 33, links: 1 });
    expect(xPostLength("😀").length).toBe(2);
    expect(xPostLength("👨‍👩‍👧").length).toBe(2);
    expect(xPostLength("日本語").length).toBe(6);
    expect(xPostLength("café").length).toBe(4);
  });
  it("rendered: SMS row explains the encoding and parts", () => {
    const u = setup(CharacterCounter);
    u.type("#t", "a".repeat(100) + "😀");
    expect(u.txt("#smsN")).toBe("102/134");
    expect(u.txt("#smsNote")).toBe("Sent as 2 messages of up to 67. Unicode because of: 😀");
    u.type("#t", "See https://example.com");
    expect(u.txt("#tweetN")).toBe("27/280");
  });
});

describe("sentence-counter", () => {
  it("plain sentences", () => {
    const s = sentenceStats("One two three. Four five! Six?");
    expect(s.sentences).toBe(3);
    expect(s.words).toBe(6);
    expect(s.avg).toBe("2.0");
    expect(s.longest).toBe(3);
    expect(s.shortest).toBe(1);
  });
  it("empty input gives zeros, not NaN", () => {
    expect(sentenceStats("")).toMatchObject({ sentences: 0, words: 0, avg: "0", longest: 0, shortest: 0 });
  });
  it("ellipsis 'Wait... what?' counts as 2 (article: arguably correct)", () => {
    expect(sentenceStats("Wait... what?").sentences).toBe(2);
  });
  // Fixed 2026-12-01: any "." used to end a sentence, so "3.5" and "Dr." split
  // it (the article claimed decimals were handled). A sentence now ends only
  // at a mark followed by whitespace or the end, not after known abbreviations
  // or single initials. These are the article's table rows.
  it("article table: decimals, abbreviations, initials", () => {
    const n = (t: string) => sentenceStats(t).sentences;
    expect(n("It cost 3.5 million.")).toBe(1);
    expect(n("Dr. Smith arrived.")).toBe(1);
    expect(n("See fig. 4 below.")).toBe(1);
    expect(n('He said "Stop!" and left.')).toBe(2); // stated as a remaining error
    expect(n("I moved to the U.S. Then I left.")).toBe(1); // stated as a remaining error
    expect(n("J. K. Rowling wrote it. Visit example.com today.")).toBe(2);
    expect(wordStats("Pi is 3.14 roughly.").sentences).toBe(1);
  });
  it("a single line break is a space; a blank line ends a sentence", () => {
    expect(sentenceStats("line one\nline two").sentences).toBe(1);
    expect(sentenceStats("A heading\n\nBody text here.").sentences).toBe(2);
    expect(sentenceStats("... !!! ???").sentences).toBe(0);
  });
  it("rendered", () => {
    const u = setup(SentenceCounter);
    u.type("#t", "Short one. This one is a bit longer!");
    expect(u.txt("#sents")).toBe("2");
    expect(u.txt("#avgW")).toBe("4.0"); // 8 words / 2
    expect(u.txt("#longest")).toBe("6");
    expect(u.txt("#shortest")).toBe("2");
  });
});

describe("case-converter", () => {
  it("upper / lower / sentence / title on ASCII", () => {
    expect(CASES.upper("Hello World")).toBe("HELLO WORLD");
    expect(CASES.lower("Hello World")).toBe("hello world");
    expect(CASES.sentence("hELLO there. how ARE you? fine")).toBe("Hello there. How are you? Fine");
    expect(CASES.title("the QUICK brown fox")).toBe("The Quick Brown Fox");
  });
  it("programming cases on plain words", () => {
    expect(CASES.camel("hello world foo")).toBe("helloWorldFoo");
    expect(CASES.pascal("hello world foo")).toBe("HelloWorldFoo");
    expect(CASES.snake("Hello World Foo")).toBe("hello_world_foo");
    expect(CASES.kebab("Hello World Foo")).toBe("hello-world-foo");
    expect(CASES.constant("max retry count")).toBe("MAX_RETRY_COUNT");
    // Converting between programming cases.
    expect(CASES.camel("user_id_value")).toBe("userIdValue");
    expect(CASES.snake("userIdValue")).toBe("user_id_value");
    expect(CASES.kebab("user_id-value")).toBe("user-id-value");
  });
  it("Unicode upper/lower", () => {
    expect(CASES.upper("stra\u00dfe")).toBe("STRASSE");
    expect(CASES.lower("\u00c9COLE")).toBe("\u00e9cole");
  });
  // Fixed 2026-12-01: title and sentence case used ASCII-only \w / [a-z]
  // ("elan" with e-acute became "eLan").
  it("title and sentence case with accented letters", () => {
    expect(CASES.title("\u00e9lan \u00fcber")).toBe("\u00c9lan \u00dcber");
    expect(CASES.sentence("ok. \u00e9cole")).toBe("Ok. \u00c9cole");
  });
  // Fixed 2026-12-01: programming cases kept punctuation ("hello,World!").
  it("programming cases drop punctuation and split acronyms", () => {
    expect(CASES.camel("Hello, World!")).toBe("helloWorld");
    expect(CASES.snake("Hello, World!")).toBe("hello_world");
    expect(CASES.snake("it's done")).toBe("its_done");
    expect(CASES.camel("XMLHttpRequest parser")).toBe("xmlHttpRequestParser");
    expect(CASES.kebab("caf\u00e9 cr\u00e8me")).toBe("caf\u00e9-cr\u00e8me");
  });
  it("rendered: snake_case button", () => {
    const u = setup(CaseConverter);
    u.type("#t", "Make This Snake");
    u.click('[data-c="snake"]');
    expect(u.val("#out")).toBe("make_this_snake");
  });
});

describe("title-case (APA / Chicago / MLA / AP)", () => {
  it("articles, short conjunctions and prepositions lower; first word capitalized", () => {
    expect(titleCase("the lord of the rings", "apa")).toBe("The Lord of the Rings");
    expect(titleCase("a study of the effects between groups and their outcomes", "apa")).toBe("A Study of the Effects Between Groups and Their Outcomes");
  });
  it("last word: APA lowercases a short one; Chicago, MLA and AP always capitalize it", () => {
    expect(titleCase("what are you waiting for", "apa")).toBe("What Are You Waiting for");
    for (const s of ["chicago", "mla", "ap"]) expect(titleCase("what are you waiting for", s), s).toBe("What Are You Waiting For");
  });
  it("Chicago 18 preface examples; MLA lowercases every preposition", () => {
    expect(titleCase("a room with a view", "chicago")).toBe("A Room with a View");
    expect(titleCase("much ado about nothing", "chicago")).toBe("Much Ado About Nothing");
    expect(titleCase("much ado about nothing", "mla")).toBe("Much Ado about Nothing");
    expect(titleCase("a study of the effects between groups and their outcomes", "mla")).toBe("A Study of the Effects between Groups and Their Outcomes");
    expect(titleCase("a study of the effects between groups and their outcomes", "chicago")).toBe("A Study of the Effects Between Groups and Their Outcomes");
    expect(titleCase("what if it works as planned", "chicago")).toBe("What If It Works as Planned");
  });
  it("prefix rule in Chicago and MLA; both parts in APA and AP", () => {
    expect(titleCase("an anti-intellectual guide to self-help", "chicago")).toBe("An Anti-intellectual Guide to Self-Help");
    expect(titleCase("an anti-intellectual guide to self-help", "mla")).toBe("An Anti-intellectual Guide to Self-Help");
    expect(titleCase("an anti-intellectual guide to self-help", "apa")).toBe("An Anti-Intellectual Guide to Self-Help");
    expect(titleCase("a well-known and up-to-date self-report guide", "apa")).toBe("A Well-Known and Up-to-Date Self-Report Guide");
  });
  it("the article's tables are the converter's own output", () => {
    const rows: [string, string, string, string, string][] = [
      ["life with a view from above", "Life With a View From Above", "Life with a View from Above", "Life with a View from Above", "Life With a View From Above"],
      ["a study of outcomes: evidence from three schools", "A Study of Outcomes: Evidence From Three Schools", "A Study of Outcomes: Evidence from Three Schools", "A Study of Outcomes: Evidence from Three Schools", "A Study of Outcomes: Evidence From Three Schools"],
    ];
    for (const [src, apa, chicago, mla, ap] of rows) expect([titleCase(src, "apa"), titleCase(src, "chicago"), titleCase(src, "mla"), titleCase(src, "ap")]).toEqual([apa, chicago, mla, ap]);
  });
  it("mostly upper-case input is lowered first", () => {
    expect(titleCase("THE END OF THE ROAD", "apa")).toBe("The End of the Road");
  });
  it("short verbs are capitalized (Is, Are, Be)", () => {
    expect(titleCase("what is title case", "apa")).toBe("What Is Title Case");
  });
  it("AP: prepositions of four letters or more capitalized", () => {
    expect(titleCase("a study of the effects between groups", "ap")).toBe("A Study of the Effects Between Groups");
    expect(titleCase("life with a view from above", "ap")).toBe("Life With a View From Above");
  });
  it("'Capitalize All Words' mode", () => {
    expect(titleCase("the end of it", "all")).toBe("The End Of It");
  });
  // Fixed 2026-12-01 (all below): APA/Chicago shared one option, MLA had none,
  // hyphen parts and words after a colon stayed lower, "off" (APA) and
  // "as"/"if" (AP) were capitalized, acronyms were lowered, and a leading quote
  // blocked the capital.
  it("APA: hyphenated compounds and words after a colon", () => {
    expect(titleCase("the self-report study: a new method", "apa")).toBe("The Self-Report Study: A New Method");
  });
  it("APA: 'off' stays lowercase mid-title (APA's list)", () => {
    expect(titleCase("one off the list", "apa")).toBe("One off the List");
  });
  it("AP: 'as' and 'if' stay lowercase", () => {
    expect(titleCase("what if it works as planned", "ap")).toBe("What if It Works as Planned");
  });
  it("keeps existing capitals in acronyms and brand names", () => {
    expect(titleCase("how NASA tests the iPhone", "apa")).toBe("How NASA Tests the iPhone");
  });
  it("a title starting with a quotation mark", () => {
    expect(titleCase('"the end" of days', "apa")).toBe('"The End" of Days');
  });
  it("rendered: default style APA, then Chicago", () => {
    const u = setup(TitleCase);
    u.type("#t", "a room with a view");
    expect(u.val("#out")).toBe("A Room With a View");
    u.type("#style", "chicago");
    expect(u.val("#out")).toBe("A Room with a View");
  });
});

describe("remove-extra-spaces", () => {
  it("each action", () => {
    expect(SPACE_ACTIONS.extras("  a   b  \n\n\n\nc  ")).toBe("a b\n\nc");
    expect(SPACE_ACTIONS.all(" a b\tc\n d ")).toBe("abcd");
    expect(SPACE_ACTIONS.lines("a\nb\n\nc")).toBe("a b c");
    expect(SPACE_ACTIONS.empty("a\n\n  \nb")).toBe("a\nb");
    expect(SPACE_ACTIONS.trim("  a  \n b ")).toBe("a\nb");
    expect(SPACE_ACTIONS.tabs("a\tb")).toBe("a  b");
  });
  it("non-breaking space counts as whitespace in 'extras'", () => {
    expect(SPACE_ACTIONS.extras("a\u00a0\u00a0b")).toBe("a b");
  });
  it("rendered", () => {
    const u = setup(RemoveExtraSpaces);
    u.type("#t", "too    many   spaces");
    u.click('[data-a="extras"]');
    expect(u.val("#out")).toBe("too many spaces");
  });
});

describe("reverse-text", () => {
  it("character, word and line reversal on ASCII", () => {
    expect(REVERSE_ACTIONS.char("abc def")).toBe("fed cba");
    expect(REVERSE_ACTIONS.word("one two  three")).toBe("three  two one");
    expect(REVERSE_ACTIONS.line("1\n2\n3")).toBe("3\n2\n1");
    expect(REVERSE_ACTIONS.flip("hello")).toBe("o\u0283\u0283\u01dd\u0265".replace(/\u0283/g, "l"));
  });
  // Fixed 2026-12-01. Was: char reversal uses split(""), which splits surrogate pairs; an
  // emoji becomes two lone surrogates (shown as replacement boxes). The
  // article discusses this pitfall as if the tool avoided it. Fix
  // (src/formulas/text.ts REVERSE_ACTIONS.char and .flip): reverse graphemes,
  // e.g. Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(s), x => x.segment).reverse().join("").
  it("emoji survive character reversal", () => {
    expect(REVERSE_ACTIONS.char("ab\u{1F600}")).toBe("\u{1F600}ba");
  });
  it("combining accent stays on its letter", () => {
    expect(REVERSE_ACTIONS.char("cafe\u0301")).toBe("e\u0301fac");
  });
  it("rendered: word mode", () => {
    const u = setup(ReverseText);
    u.type("#t", "alpha beta gamma");
    u.click('[data-a="word"]');
    expect(u.val("#out")).toBe("gamma beta alpha");
  });
});

describe("slug-generator", () => {
  it("lowercases, strips accents, collapses separators, trims ends", () => {
    expect(slugify("The Ultimate Guide to Online Calculators!", "-", false)).toBe("the-ultimate-guide-to-online-calculators");
    expect(slugify("  Cr\u00e8me Br\u00fbl\u00e9e -- Recipe  ", "-", false)).toBe("creme-brulee-recipe");
    expect(slugify("A_B C", "_", false)).toBe("a_b_c");
    expect(slugify("Keep Case", "-", true)).toBe("Keep-Case");
    expect(slugify("a.b c", ".", false)).toBe("a.b.c");
    expect(slugify("!!!", "-", false)).toBe("");
  });
  // Fixed 2026-12-01. Was: letters that do not decompose (German sharp s, Danish o-slash, ae)
  // become separators: "Strasse" written with sharp s -> "stra-e". Fixed by:
  // transliterate a small table before NFD (sharp s -> ss, o-slash -> o,
  // ae -> ae, l-stroke -> l, thorn -> th, eth -> d).
  it("transliterates sharp s and o-slash", () => {
    expect(slugify("Stra\u00dfe Sm\u00f8rrebr\u00f8d", "-", false)).toBe("strasse-smorrebrod");
  });
  it("non-Latin scripts give an empty slug (limitation, not stated)", () => {
    expect(slugify("\u041f\u0440\u0438\u0432\u0435\u0442", "-", false)).toBe("");
  });
  it("rendered", () => {
    const u = setup(SlugGenerator);
    u.type("#t", "Hello, World & Friends");
    expect(u.val("#out")).toBe("hello-world-friends");
  });
});

describe("lorem-ipsum", () => {
  it("word mode returns exactly n words and starts with Lorem ipsum dolor", () => {
    const w = lorem(7, "w", true).split(" ");
    expect(w).toHaveLength(7);
    expect(w.slice(0, 3)).toEqual(["Lorem", "ipsum", "dolor"]);
  });
  it("sentence mode returns n sentences; paragraphs separated by blank lines", () => {
    const s = lorem(4, "s", true);
    expect(s.startsWith("Lorem ipsum dolor sit amet, consectetur adipiscing elit")).toBe(true);
    expect(s.match(/\./g)!.length).toBe(4);
    expect(lorem(3, "p", false).split("\n\n")).toHaveLength(3);
  });
  it("rendered: out-of-range count shows a notice", () => {
    const u = setup(LoremIpsum);
    expect(u.val("#out").startsWith("Lorem ipsum dolor sit amet")).toBe(true);
    expect(u.val("#out").split("\n\n")).toHaveLength(5);
    u.type("#count", "0");
    expect(u.txt("#problem")).toMatch(/whole number from 1 to 100/);
  });
});

describe("html-text", () => {
  it("strips tags, decodes entities, keeps block breaks", () => {
    expect(htmlToText("<h1>Hi</h1><p>A &amp; B &lt;3</p>", document)).toBe("Hi\n\nA & B <3"); // a blank line between blocks
  });
  it("text to HTML escapes and wraps paragraphs", () => {
    expect(textToHtml('a < b & "c"\nnext\n\npara 2')).toBe("<p>a &lt; b &amp; &quot;c&quot;<br>next</p>\n<p>para 2</p>");
  });
  // Fixed 2026-12-01. Was: script and style contents are included in the "plain text"
  // (textContent keeps them). Fixed by: remove script, style, template, noscript
  // elements from the div before reading textContent.
  it("drops <script> and <style> contents", () => {
    expect(htmlToText("<style>p{color:red}</style><p>Hello</p><script>var x=1</script>", document)).toBe("Hello");
  });
  it("rendered", () => {
    const u = setup(HtmlText);
    u.type("#in", "<p>One <b>two</b></p><p>three</p>");
    expect(u.val("#out")).toBe("One two\n\nthree");
  });
});

describe("markdown-html", () => {
  // marked puts a line break between block tags; compare without them.
  const md = (s: string) => markdownToHtml(s).replace(/>\n</g, "><");
  it("CommonMark basics", () => {
    expect(md("# Title")).toBe("<h1>Title</h1>");
    expect(md("### Sub")).toBe("<h3>Sub</h3>");
    expect(md("**b** and *i*")).toBe("<p><strong>b</strong> and <em>i</em></p>");
    expect(md("- a\n- b")).toBe("<ul><li>a</li><li>b</li></ul>");
    expect(md("1. a\n2. b")).toBe("<ol><li>a</li><li>b</li></ol>");
    expect(md("[x](https://e.com)")).toBe('<p><a href="https://e.com">x</a></p>');
    expect(md("```\n<b>\n```")).toBe("<pre><code>&lt;b&gt;\n</code></pre>");
  });
  // Switched to marked (CommonMark + GFM) on 2026-12-10; these were wrong before.
  it("CommonMark and GFM cases the regex converter got wrong", () => {
    expect(md("my_var_name")).toBe("<p>my_var_name</p>"); // was my<em>var</em>name
    expect(md("2 * 3 * 4")).toBe("<p>2 * 3 * 4</p>"); // was 2 <em> 3 </em> 4
    expect(md("**bold *it* bold**")).toBe("<p><strong>bold <em>it</em> bold</strong></p>");
    expect(md("- a\n  - b\n- c")).toBe("<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>");
    expect(md("3. three\n4. four")).toBe('<ol start="3"><li>three</li><li>four</li></ol>');
    expect(md("> one\n> two")).toBe("<blockquote><p>one\ntwo</p></blockquote>");
    expect(md("| a | b |\n|---|:-:|\n| 1 | 2 |")).toBe('<table><thead><tr><th>a</th><th align="center">b</th></tr></thead><tbody><tr><td>1</td><td align="center">2</td></tr></tbody></table>');
    expect(md("- [x] done")).toBe('<ul><li><input checked="" disabled="" type="checkbox"> done</li></ul>');
    expect(md("see https://example.com")).toBe('<p>see <a href="https://example.com">https://example.com</a></p>');
    expect(md("line one\nline two")).toBe("<p>line one\nline two</p>"); // a single newline is a soft wrap
  });
  it("the preview keeps tables, task boxes (disabled) and list numbering", () => {
    const u = setup(MarkdownHtml);
    u.type("#in", "3. x\n\n- [ ] todo\n\n| a |\n|---|\n| 1 |");
    u.click('[data-m="preview"]');
    const box = u.q("#preview") as HTMLElement;
    expect(box.querySelector("ol")!.getAttribute("start")).toBe("3");
    expect(box.querySelector("input")!.hasAttribute("disabled")).toBe(true);
    expect(box.querySelector("table td")!.textContent).toBe("1");
  });
  // Fixed 2026-12-01. Was: emphasis rules run after code spans are built, so asterisks inside
  // code are turned into <em>/<strong>. CommonMark: code span content is literal.
  it("asterisks inside inline code stay literal", () => {
    expect(md("`a*b*c`")).toBe("<p><code>a*b*c</code></p>");
  });
  it("code fence content is not parsed as Markdown", () => {
    expect(md("```\nx = 2**3**4\n# not a heading\n```")).toBe("<pre><code>x = 2**3**4\n# not a heading\n</code></pre>");
  });
  // Fixed 2026-12-01 (security). Was: raw HTML and javascript: links went
  // straight into the preview's dangerouslySetInnerHTML in the site's origin,
  // and image alt text was put into an attribute unescaped. Now all input is
  // HTML-escaped, link/image URLs are checked (javascript:, vbscript:, data:
  // refused; data:image/png etc. allowed for images), attribute values are
  // escaped, and the preview shows only sanitizeHtml output (allowlist).
  const PAYLOADS = [
    "<img src=x onerror=alert(1)>",
    "<script>alert(1)</script>",
    "<svg/onload=alert(1)>",
    '<a href="javascript:alert(1)">x</a>',
    "[x](javascript:alert%281%29)",
    "[x](JaVaScRiPt:alert(1))",
    "[x](java\tscript:alert(1))",
    "[x]( javascript:alert(1))",
    "[x](vbscript:msgbox(1))",
    "[x](data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==)",
    "![x](javascript:alert(1))",
    "![x](data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+)",
    '![a" onerror="alert(1)](x.png)',
    '[t](https://e.com "x\\" onmouseover=\\"alert(1)")',
    '[t](https://e.com" onclick="alert(1))',
    "`<img src=x onerror=alert(1)>`",
    "```\n</code></pre><img src=x onerror=alert(1)>\n```",
    "# <img src=x onerror=alert(1)>",
    "> <script>alert(1)</script>",
    "- <iframe src=javascript:alert(1)>",
  ];
  /** Parse the HTML inertly and list anything that could run script. */
  const dangers = (html: string) => {
    const doc = new DOMParser().parseFromString("<body>" + html + "</body>", "text/html");
    const found: string[] = [];
    for (const el of Array.from(doc.body.querySelectorAll("*"))) {
      if (!["P", "H1", "H2", "H3", "H4", "H5", "H6", "STRONG", "EM", "CODE", "PRE", "A", "IMG", "UL", "OL", "LI", "BLOCKQUOTE", "HR", "BR", "DEL"].includes(el.tagName)) found.push("tag " + el.tagName);
      for (const a of Array.from(el.attributes)) {
        // target/rel are added by sanitizeHtml to preview links; only their safe values are allowed.
        const safeLinkAttr = el.tagName === "A" && ((a.name === "target" && a.value === "_blank") || (a.name === "rel" && /(^| )noopener( |$)/.test(a.value)));
        if (!["href", "src", "alt", "title"].includes(a.name) && !safeLinkAttr) found.push("attr " + a.name);
        if ((a.name === "href" || a.name === "src") && /^\s*(?:javascript|vbscript|data):/i.test(a.value.replace(/[\u0000- ]/g, "")) && !/^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);/i.test(a.value)) found.push("url " + a.value);
      }
    }
    return found;
  };
  it("no payload produces a script element, event handler or script URL", () => {
    for (const p of PAYLOADS) expect(dangers(markdownToHtml(p)), p).toEqual([]);
  });
  it("strikethrough: ~~text~~ becomes <del>, also inside other formatting, and the preview keeps it", () => {
    expect(markdownToHtml("~~deleted~~")).toBe("<p><del>deleted</del></p>");
    expect(markdownToHtml("keep ~~old price~~ new")).toBe("<p>keep <del>old price</del> new</p>");
    expect(markdownToHtml("**~~both~~**")).toBe("<p><strong><del>both</del></strong></p>");
    expect(markdownToHtml("`~~code~~`")).toBe("<p><code>~~code~~</code></p>");
    // GFM allows one or two tildes (as GitHub does); an unclosed pair stays text.
    expect(markdownToHtml("~single~ and ~~unclosed")).toBe("<p><del>single</del> and ~~unclosed</p>");
    expect(dangers(markdownToHtml("~~<img src=x onerror=alert(1)>~~"))).toEqual([]);
    const u = setup(MarkdownHtml);
    u.type("#in", "a ~~b~~ c");
    u.click('[data-m="preview"]');
    expect((u.q("#preview") as HTMLElement).innerHTML).toBe("<p>a <del>b</del> c</p>");
  });
  it("raw HTML is shown as text; attribute values are escaped", () => {
    expect(markdownToHtml("<b>x</b>")).toBe("<p>&lt;b&gt;x&lt;/b&gt;</p>");
    expect(markdownToHtml('![a" b](x.png)')).toBe('<p><img src="x.png" alt="a&quot; b"></p>');
    expect(markdownToHtml("[x](javascript:alert(1))")).toBe("<p>x</p>");
    expect(markdownToHtml("![d](data:image/png;base64,AA)")).toBe('<p><img src="data:image/png;base64,AA" alt="d"></p>');
    expect(markdownToHtml('[y](https://e.com/a_b?x=1&y=2 "T")')).toBe('<p><a href="https://e.com/a_b?x=1&amp;y=2" title="T">y</a></p>');
  });
  it("rendered: the preview is drawn in the page from sanitized HTML, and the copied HTML is the safe output", () => {
    // Was a sandboxed iframe until 2026-12-10; company browser policies blocked it.
    const u = setup(MarkdownHtml);
    u.type("#in", "hello <img src=x onerror=alert(1)> [x](javascript:alert(1))");
    u.click('[data-m="preview"]');
    const box = u.q("#preview") as HTMLElement;
    expect(box.tagName).toBe("DIV");
    expect(box.getAttribute("aria-label")).toBe("Markdown preview");
    expect(box.textContent).toContain("<img src=x onerror=alert(1)>");
    expect(box.querySelector("img, script, iframe, svg")).toBeNull();
    expect(dangers(box.innerHTML)).toEqual([]);
    expect(u.val("#out")).toBe(markdownToHtml("hello <img src=x onerror=alert(1)> [x](javascript:alert(1))"));
    expect(dangers(u.val("#out"))).toEqual([]);
    for (const p of PAYLOADS) {
      u.type("#in", p);
      expect(dangers((u.q("#preview") as HTMLElement).innerHTML), p).toEqual([]);
    }
  });
  it("rendered: HTML box", () => {
    const u = setup(MarkdownHtml);
    u.type("#in", "## Hi\n\nSome **bold**.");
    expect(u.val("#out")).toBe("<h2>Hi</h2>\n<p>Some <strong>bold</strong>.</p>");
  });
});

describe("extract-emails", () => {
  it("finds addresses; trailing sentence dot is not part of the address", () => {
    expect(extractEmails("Write to ann@example.com or BOB@Example.co.uk.", { dedupe: true, sort: false, lower: false })).toEqual(["ann@example.com", "BOB@Example.co.uk"]);
    expect(extractEmails("a+tag@x.io a+tag@x.io", { dedupe: true, sort: false, lower: false })).toEqual(["a+tag@x.io"]);
    expect(extractEmails("B@x.com a@x.com", { dedupe: false, sort: true, lower: true })).toEqual(["a@x.com", "b@x.com"]);
    expect(extractEmails("", { dedupe: true, sort: true, lower: true })).toEqual([]);
  });
  // Fixed 2026-12-01 (edge). Was: RFC 5322 dot-atom cannot start with a dot; ".x@y.com" is returned whole.
  it("a local part cannot start with a dot", () => {
    expect(extractEmails("see .x@y.com", { dedupe: false, sort: false, lower: false })).toEqual(["x@y.com"]);
  });
  it("rendered", () => {
    const u = setup(ExtractEmails);
    u.type("#t", "x a@b.com y c@d.org z a@b.com");
    expect(u.val("#out")).toBe("a@b.com\nc@d.org");
  });
});

describe("extract-urls", () => {
  const o = { dedupe: false, sort: false, strip: false, domains: false };
  it("finds http(s) and www links", () => {
    expect(extractUrls("go https://a.com/x?y=1 and www.b.org/p now", o)).toEqual(["https://a.com/x?y=1", "www.b.org/p"]);
    expect(extractUrls("https://a.com/x www.a.com/y", { ...o, domains: true, dedupe: true })).toEqual(["a.com"]);
  });
  // Fixed 2026-12-01. Was: trailing sentence punctuation and a closing bracket are kept:
  // "https://example.com/a." and "https://example.com/b),". Fixed by: strip
  // /[.,;:!?)\]}'"]+$/ from each match (keep ")" only when the URL has an
  // unmatched "(").
  it("trailing punctuation is not part of a URL", () => {
    expect(extractUrls("See https://example.com/a. Or (https://example.com/b), ok", o)).toEqual(["https://example.com/a", "https://example.com/b"]);
  });
  // Fixed 2026-12-01. Was: domain mode only strips lowercase "http(s)://" and splits on "/",
  // so "HTTPS://Example.com:8080/x" gives "HTTPS:" and "https://a.com?q=1" gives "a.com?q=1".
  it("domain mode handles upper-case schemes, ports and queries", () => {
    // Host names are case-insensitive (RFC 3986 3.2.2), so domains are lowered.
    expect(extractUrls("HTTPS://Example.com:8080/x", { ...o, domains: true })).toEqual(["example.com"]);
    expect(extractUrls("https://a.com?q=1 https://user@b.com#x", { ...o, domains: true })).toEqual(["a.com", "b.com"]);
    expect(extractUrls("HTTP://C.NET/x", { ...o, strip: true })).toEqual(["C.NET/x"]);
  });
  it("a closing bracket that the URL opened is kept", () => {
    expect(extractUrls("(see https://en.wikipedia.org/wiki/Foo_(bar)).", o)).toEqual(["https://en.wikipedia.org/wiki/Foo_(bar)"]);
    expect(extractUrls('"https://a.com/x?" and https://b.com/!', o)).toEqual(["https://a.com/x", "https://b.com/"]);
  });
  it("rendered", () => {
    const u = setup(ExtractUrls);
    u.type("#t", "x https://a.com/1 y https://b.com/2");
    expect(u.val("#out")).toBe("https://a.com/1\nhttps://b.com/2");
  });
});

describe("remove-duplicate-lines", () => {
  it("keeps the first copy, trims by default, case-sensitive by default", () => {
    const r = removeDuplicateLines("a\nb\nA\na \nc", DEDUPE_DEFAULTS);
    expect(r.output).toBe("a\nb\nA\nc");
    expect([r.before, r.after, r.removed, r.repeated]).toEqual([5, 4, 1, 1]);
  });
  it("NFC: composed and decomposed accents are the same line", () => {
    expect(removeDuplicateLines("caf\u00e9\ncafe\u0301", DEDUPE_DEFAULTS).after).toBe(1);
  });
  it("keep last", () => {
    expect(removeDuplicateLines("x\ny\nx", { ...DEDUPE_DEFAULTS, keep: "last" }).output).toBe("y\nx");
  });
  it("rendered", () => {
    const u = setup(RemoveDuplicateLines);
    u.type("#t", "one\ntwo\none\nthree\ntwo");
    expect(u.val("#out")).toBe("one\ntwo\nthree");
    expect(u.txt("#removed")).toBe("2");
  });
});

describe("text-sorter", () => {
  it("natural order compares digit runs by value", () => {
    const list = ["item 10", "item 2", "item 1", "Item 3"];
    expect(sortLines(list.join("\n"), "natural", SORT_DEFAULTS).output.split("\n")).toEqual(["item 1", "item 2", "Item 3", "item 10"]);
    expect(compareNatural("v1.9", "v1.10", false)).toBeLessThan(0);
    expect(compareNatural("x99999999999999999999", "x100000000000000000000", false)).toBeLessThan(0); // beyond 2^53
  });
  it("A-Z ignores case; case-sensitive puts capitals first (code points)", () => {
    expect(sortLines("b\nA\na\nB", "az", SORT_DEFAULTS).output).toBe("A\na\nB\nb");
    expect(sortLines("b\nA\na\nB", "az", { ...SORT_DEFAULTS, caseSensitive: true }).output).toBe("A\nB\na\nb");
  });
  it("length counts code points (emoji = 1)", () => {
    expect(sortLines("abc\n\u{1F600}\nab", "length", SORT_DEFAULTS).output).toBe("\u{1F600}\nab\nabc");
  });
  it("rendered: natural", () => {
    const u = setup(TextSorter);
    u.type("#t", "file10\nfile2\nfile1");
    u.click('[data-m="natural"]');
    expect(u.val("#out")).toBe("file1\nfile2\nfile10");
  });
});

describe("find-and-replace", () => {
  it("literal mode treats regex characters and $ literally", () => {
    const r = fr("Price: $5.00 (approx.)", "$5.00", "$1 & $&");
    expect(r.kind === "ok" && r.output).toBe("Price: $1 & $& (approx.)");
  });
  it("regex mode expands $1, $& and $$", () => {
    const r = fr("2026-03-15", "(\\d+)-(\\d+)-(\\d+)", "$3/$2/$1 [$&] $$", { regex: true });
    expect(r.kind === "ok" && r.output).toBe("15/03/2026 [2026-03-15] $");
  });
  it("whole word, case options, first-only", () => {
    const r = fr("cat Cat concat cat", "cat", "dog", { wholeWord: true });
    expect(r.kind === "ok" && [r.output, r.count]).toEqual(["dog dog concat dog", 3]);
    const r2 = fr("cat Cat cat", "cat", "dog", { matchCase: true, all: false });
    expect(r2.kind === "ok" && [r2.output, r2.count, r2.replaced]).toEqual(["dog Cat cat", 2, 1]);
  });
  it("invalid regex gives an error, not an exception", () => {
    expect(fr("x", "(abc", "", { regex: true }).kind).toBe("error");
  });
  // Reviewed 2026-12-01, not a bug: a pattern that can match empty text
  // ("a*", "^") really does replace at each empty match, and the count reports
  // exactly the replacements made. "^" -> "- " is the article's bullet-list
  // recipe and relies on empty matches being counted.
  it("count equals the number of replacements, empty matches included", () => {
    const r = fr("bab", "a*", "X", { regex: true });
    expect(r.kind === "ok" && [r.output, r.count]).toEqual(["XbXXbX", 4]); // ECMAScript String.prototype.replace semantics
    const b = fr("a\nb", "^", "- ", { regex: true });
    expect(b.kind === "ok" && [b.output, b.count]).toEqual(["- a\n- b", 2]);
  });
  it("rendered", () => {
    const u = setup(FindAndReplace);
    u.type("#t", "red apple, red car");
    u.type("#find", "red");
    u.type("#replace", "blue");
    expect(u.val("#out")).toBe("blue apple, blue car");
    expect(u.txt("#cnt")).toMatch(/2 matches, 2 replaced/);
  });
});

describe("text-compare (Myers diff)", () => {
  // Independent LCS length by dynamic programming.
  const lcs = (a: string[], b: string[]) => {
    const d = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    return d[a.length][b.length];
  };
  it("edit script is minimal and rebuilds the second text (300 random cases)", () => {
    let seed = 12345;
    const rnd = (n: number) => ((seed = (seed * 1103515245 + 12345) % 2147483648) % n);
    for (let t = 0; t < 300; t++) {
      const a = Array.from({ length: rnd(25) }, () => "abcd"[rnd(4)]);
      const b = Array.from({ length: rnd(25) }, () => "abcd"[rnd(4)]);
      const ops = diffArrays(a, b);
      expect(applyDiff(a, ops)).toEqual(b);
      const edits = ops.filter((o) => o.type !== "equal").reduce((s, o) => s + o.items.length, 0);
      expect(edits).toBe(a.length + b.length - 2 * lcs(a, b));
    }
  });
  it("line counts on a simple change", () => {
    const r = compareTexts("a\nb\nc", "a\nB\nc\nd", COMPARE_DEFAULTS);
    expect([r.added, r.removed, r.unchanged]).toEqual([2, 1, 2]);
    expect(compareTexts("A b", "a  b", { ...COMPARE_DEFAULTS, ignoreCase: true, ignoreWhitespace: true }).identical).toBe(true);
  });
  it("rendered", () => {
    const u = setup(TextCompare);
    u.type("#a", "one\ntwo\nthree");
    u.type("#b", "one\n2\nthree\nfour");
    expect(u.txt("#added")).toBe("2");
    expect(u.txt("#removed")).toBe("1");
    expect(u.txt("#unchanged")).toBe("2");
  });
});

/* ================================================================ SEO */

describe("keyword-density", () => {
  it("single-word density = occurrences / total words x 100 (stop words kept)", () => {
    // 8 tokens: mortgage(2) calculator(2) for the(2) and -> 2/8 = 25.00%
    const [w1] = keywordDensity("mortgage calculator for the mortgage and the calculator", false);
    expect(w1.find((r) => r.phrase === "mortgage")).toEqual({ phrase: "mortgage", count: 2, pct: "25.00" });
    expect(w1.find((r) => r.phrase === "the")?.pct).toBe("25.00");
  });
  it("only phrases seen twice or more are listed", () => {
    expect(keywordDensity("alpha beta gamma", false)[0]).toEqual([]);
  });
  // Fixed 2026-12-01. Was: with "Ignore stop words" on (the default) the stop words are removed
  // before the n-grams are formed, so words separated by stop words become
  // false phrases: "mortgage and the calculator" counts as "mortgage
  // calculator". Here the phrase occurs once in the text but is listed with
  // count 2. Fixed in (src/formulas/seo.ts keywordDensity): build n-grams from the
  // full token list and drop those that start or end with a stop word (or
  // contain one), instead of filtering tokens first.
  it("phrases are never formed across removed stop words", () => {
    const [, w2] = keywordDensity("mortgage calculator for the mortgage and the calculator", true);
    expect(w2.find((r) => r.phrase === "mortgage calculator")).toBeUndefined();
  });
  // Fixed 2026-12-01. Was: the article defines density as occurrences / total words, but with
  // stop words ignored the denominator excludes them too: "seo tips for the
  // best seo" has 6 words; "seo" x2 is 33.33%, the tool shows 2/4 = 50.00%.
  // Fixed by: divide by the full word count in all modes (or state the
  // denominator on the page).
  it("denominator is total words even when stop words are hidden", () => {
    const [w1] = keywordDensity("seo tips for the best seo", true);
    expect(w1.find((r) => r.phrase === "seo")?.pct).toBe("33.33");
  });
  it("12 words: calculator 3 = 25.00%, mortgage calculator 2 = 16.67%, stop-word phrases hidden", () => {
    // Hand count: a, mortgage, calculator, and, a, savings, calculator, the, mortgage, calculator, is, free -> 12 words.
    const [w1, w2] = keywordDensity("a mortgage calculator and a savings calculator. the mortgage calculator is free", true);
    expect(w1[0]).toEqual({ phrase: "calculator", count: 3, pct: (300 / 12).toFixed(2) });
    expect(w2).toEqual([{ phrase: "mortgage calculator", count: 2, pct: (200 / 12).toFixed(2) }]);
  });
  it("words keep digits, accents and inner apostrophes; quote marks are not part of a word", () => {
    const [w1] = keywordDensity("'quoted' 'quoted' don't don't café café 2024 2024", false);
    expect(w1.map((r) => r.phrase)).toEqual(["quoted", "don't", "café", "2024"]);
  });
  it("rendered: densities and the stated denominator", () => {
    const u = setup(KeywordDensity);
    u.type("#t", "red ball red ball blue");
    // 5 words; red 2/5 = 40.00%
    expect(u.txt("#w1")).toMatch(/red2 \| 40\.00%/);
    expect(u.txt("#total")).toMatch(/^5 words in total\. Density = occurrences \/ total words x 100/);
  });
});

describe("meta-title", () => {
  it("bands at 300 and 580 px (Google desktop ~580-600 px; page states ~580)", () => {
    expect(checkMetaTitle("x", 299).status).toBe("Too short");
    expect(checkMetaTitle("x", 300).status).toBe("Good");
    expect(checkMetaTitle("x", 580).status).toBe("Good");
    expect(checkMetaTitle("x", 580.1).status).toBe("Too long"); // ceil -> 581
  });
  it("preview cut is proportional to pixel width", () => {
    // 10 chars at 600 px -> floor(10*580/600) = 9 chars + "..."
    expect(checkMetaTitle("abcdefghij", 600).preview).toBe("abcdefghi...");
  });
  it("rendered with a measuring canvas of 10 px per character", () => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function () {
      return { font: "", measureText: (s: string) => ({ width: s.length * 10 }) };
    } as unknown as typeof orig;
    try {
      const u = setup(MetaTitle);
      u.type("#t", "x".repeat(40));
      expect(u.txt("#chars")).toBe("40");
      expect(u.txt("#pixels")).toMatch(/^400/);
      expect(u.txt("#status")).toBe("Good");
    } finally {
      HTMLCanvasElement.prototype.getContext = orig;
    }
  });
});

describe("meta-description", () => {
  it("bands: <70 short, 70-139 good, 140-160 optimal, >160 long", () => {
    expect(checkMetaDescription("x".repeat(69)).status).toBe("Too short");
    expect(checkMetaDescription("x".repeat(70)).status).toBe("Good");
    expect(checkMetaDescription("x".repeat(140)).status).toBe("Optimal");
    expect(checkMetaDescription("x".repeat(160)).status).toBe("Optimal");
    const long = checkMetaDescription("x".repeat(161));
    expect(long.status).toBe("Too long");
    expect(long.preview).toBe("x".repeat(157) + "...");
  });
  it("rendered", () => {
    const u = setup(MetaDescription);
    u.type("#t", "one two three");
    expect(u.txt("#chars")).toBe("13");
    expect(u.txt("#words")).toBe("3");
    expect(u.txt("#status")).toBe("Too short");
  });
});

describe("pixel width shared by the SEO tools (2026-12-10)", () => {
  // Fake measurer: 10 px per character, W counts 20 (a wide letter).
  const m = (t: string) => [...t].reduce((w, c) => w + (c === "W" ? 20 : 10), 0);
  it("fitToWidth keeps text that fits and cuts at a word with ...", () => {
    expect(fitToWidth("short title", 580, TITLE_FONT, m)).toBe("short title");
    // 70 chars = 700 px > 580; longest start + "..." within 580 is 55 chars; back to the last space.
    const t = "alpha bravo charlie delta echo foxtrot golf hotel india juliet kilo lim";
    const out = fitToWidth(t, 580, TITLE_FONT, m);
    expect(m(out)).toBeLessThanOrEqual(580);
    expect(out).toBe("alpha bravo charlie delta echo foxtrot golf hotel india...");
  });
  it("meta title, description and SERP preview agree on a wide 50-character title", () => {
    const wide = "W".repeat(30) + " " + "a".repeat(19); // 50 chars, 600 + 10 + 190 = 800 px
    expect(checkMetaTitle(wide, m(wide), m).status).toBe("Too long");
    const p = serpPreview(wide, "https://a.com/", "d", "desktop", m);
    expect(p.title.endsWith("...")).toBe(true);
    expect(m(p.title)).toBeLessThanOrEqual(580);
    // Before the fix the preview kept it whole: 50 characters is under its old 60-character cut.
    expect(serpPreview(wide, "https://a.com/", "d", "desktop").title).toBe(wide);
  });
  it("meta description: too long past 920 px, preview cut to fit", () => {
    const d = "word ".repeat(40).trim(); // 199 chars = 1990 px
    const r = checkMetaDescription(d, m);
    expect(r.pixels).toBe(1990);
    expect(r.status).toBe("Too long");
    expect(m(r.preview)).toBeLessThanOrEqual(920);
    // 150 narrow characters that fit 920 px under a 6 px measure are not too long.
    expect(checkMetaDescription("i".repeat(165), (t) => t.length * 5).status).toBe("Optimal");
  });
  it("mobile view leaves the cut to two and three lines", () => {
    expect(serpPreview("t", "https://a.com/", "d", "mobile", m)).toMatchObject({ titleLines: 2, descLines: 3 });
  });
});

describe("serp-preview", () => {
  it("breadcrumb URL and truncation limits", () => {
    const s = serpPreview("t".repeat(61), "https://www.example.com/a/b/", "d".repeat(161), "desktop");
    expect(s.urlDisp).toBe("example.com \u203a a \u203a b");
    expect(s.title).toBe("t".repeat(57) + "...");
    expect(s.desc).toBe("d".repeat(157) + "...");
    // Mobile: text kept whole; the browser cuts it to two and three lines.
    const m = serpPreview("t".repeat(51), "https://e.com", "d".repeat(121), "mobile");
    expect(m.title.length).toBe(51);
    expect(m.desc.length).toBe(121);
  });
  it("rendered", () => {
    const u = setup(SerpPreview);
    u.type("#title", "My Page");
    u.type("#url", "https://www.site.com/blog/post");
    expect(u.txt("#preview")).toContain("site.com \u203a blog \u203a post");
    expect(u.txt("#preview")).toContain("My Page");
  });
});

describe("hashtag-generator", () => {
  it("most frequent words of 3+ letters, stop words dropped", () => {
    expect(hashtags("Running shoes. Running tips for running and shoes", "camel", 5)).toEqual(["#Running", "#Shoes", "#Tips"]);
    expect(hashtags("Running shoes", "lower", 1)).toEqual(["#running"]);
  });
  // Fixed 2026-12-01. Was: tokens are /[a-z]+/, so accented words are cut: "cafe" with
  // e-acute -> "#Caf", "Munchen" with u-umlaut -> "#Nchen". Fixed by: /[\p{L}\p{N}]+/gu.
  it("accented words are kept whole", () => {
    expect(hashtags("caf\u00e9 caf\u00e9", "lower", 3)).toEqual(["#caf\u00e9"]);
  });
  it("rendered", () => {
    const u = setup(HashtagGenerator);
    u.type("#t", "pizza pasta pizza");
    expect(u.val("#out")).toContain("#Pizza");
    expect(u.txt("#info")).toBe("2 hashtags generated");
  });
});

describe("utm-builder", () => {
  const base = { source: "", medium: "", campaign: "", term: "", content: "" };
  it("percent-encodes values (RFC 3986) and appends with ? or &", () => {
    expect(buildUtmUrl({ ...base, url: "https://x.com/p", source: "news letter", medium: "email", campaign: "a&b=c" })).toBe("https://x.com/p?utm_source=news%20letter&utm_medium=email&utm_campaign=a%26b%3Dc");
    expect(buildUtmUrl({ ...base, url: "https://x.com/?a=1", source: "g" })).toBe("https://x.com/?a=1&utm_source=g");
    expect(buildUtmUrl({ ...base, url: "", source: "g" })).toBe("");
  });
  // Fixed 2026-12-01. Was: a URL with a #fragment gets the parameters after the fragment
  // ("https://x.com/page#top?utm_source=g"), where browsers never send them
  // and analytics never sees them (RFC 3986 3.5: query comes before fragment).
  // Fixed in (src/formulas/seo.ts buildUtmUrl): split off the "#..." part, add the
  // query to the part before it, then re-append the fragment; or use
  // new URL(u).searchParams.set(...) when the URL parses.
  it("parameters go before the fragment", () => {
    expect(buildUtmUrl({ ...base, url: "https://x.com/page#top", source: "g" })).toBe("https://x.com/page?utm_source=g#top");
  });
  // Cosmetic: a URL ending in "?" gives "?&utm_source=".
  it("no empty parameter after a bare '?'", () => {
    expect(buildUtmUrl({ ...base, url: "https://x.com/?", source: "g" })).toBe("https://x.com/?utm_source=g");
    expect(buildUtmUrl({ ...base, url: "https://x.com/?a=1&", source: "g" })).toBe("https://x.com/?a=1&utm_source=g");
  });
  it("query and fragment together; an existing UTM value is replaced, not duplicated", () => {
    expect(buildUtmUrl({ ...base, url: "https://x.com/p?a=1#s", source: "g", medium: "cpc" })).toBe("https://x.com/p?a=1&utm_source=g&utm_medium=cpc#s");
    expect(buildUtmUrl({ ...base, url: "https://x.com/p?utm_source=old&b=2", source: "new" })).toBe("https://x.com/p?b=2&utm_source=new");
    expect(buildUtmUrl({ ...base, url: "https://x.com/p#a?b" })).toBe("https://x.com/p#a?b"); // nothing to add
  });
  it("rendered", () => {
    const u = setup(UtmBuilder);
    expect(u.val("#out")).toBe("https://example.com/landing?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale");
    u.type("#term", "running shoes");
    expect(u.val("#out")).toContain("&utm_term=running%20shoes");
  });
});

describe("robots-txt-generator (RFC 9309)", () => {
  const g = (o: Partial<RobotsGroup>): RobotsGroup => ({ agent: "*", policy: "allow", allow: "", disallow: "", crawlDelay: "", ...o });
  it("allow all / block all / custom rules / sitemaps", () => {
    expect(buildRobots({ groups: [g({})], sitemaps: "" }).text).toBe("User-agent: *\nDisallow:\n");
    expect(buildRobots({ groups: [g({ policy: "disallow" })], sitemaps: "" }).text).toBe("User-agent: *\nDisallow: /\n");
    const r = buildRobots({ groups: [g({ policy: "custom", allow: "/a/ok", disallow: "/a/\n/*.pdf$" })], sitemaps: "https://e.com/sitemap.xml" });
    expect(r.text).toBe("User-agent: *\nAllow: /a/ok\nDisallow: /a/\nDisallow: /*.pdf$\n\nSitemap: https://e.com/sitemap.xml\n");
    expect(r.errors).toEqual([]);
  });
  it("every non-empty line is a valid RFC 9309 record or Sitemap/Crawl-delay", () => {
    const r = buildRobots({ groups: [g({ agent: "Googlebot", policy: "custom", disallow: "/x" }), g({ agent: "Bingbot", crawlDelay: "5" })], sitemaps: "https://e.com/s.xml" });
    for (const line of r.text.split("\n").filter(Boolean)) {
      expect(line).toMatch(/^(User-agent: ([A-Za-z_-]+|\*)|(Allow|Disallow):( \/\S*)?|Sitemap: https?:\/\/\S+|Crawl-delay: \d+(\.\d+)?)$/);
    }
  });
  it("rejects relative paths and relative sitemap URLs", () => {
    const r = buildRobots({ groups: [g({ policy: "custom", disallow: "private/" })], sitemaps: "sitemap.xml" });
    expect(r.errors).toHaveLength(2);
    expect(r.text).not.toContain("private/");
  });
  // Edge: RFC 9309 identifier = letters, "-" and "_" only. The tool also
  // accepts digits, "." and "*" inside a token (e.g. "Google*bot"), and its
  // error message says digits and "." are allowed.
  it("user-agent tokens follow the RFC 9309 identifier grammar", () => {
    expect(buildRobots({ groups: [g({ agent: "Google*bot.2" })], sitemaps: "" }).errors.length).toBeGreaterThan(0);
    expect(buildRobots({ groups: [g({ agent: "Googlebot-Image" }), g({ agent: "Google_Extended" })], sitemaps: "" }).errors).toEqual([]);
    // A real crawler name with digits is written out, with a note on how RFC parsers read it.
    const mj = buildRobots({ groups: [g({ agent: "MJ12bot", policy: "disallow" })], sitemaps: "" });
    expect(mj.errors).toEqual([]);
    expect(mj.text).toBe("User-agent: MJ12bot\nDisallow: /\n");
    expect(mj.notes.join(" ")).toMatch(/read this one as "MJ"/);
  });
  it("rendered: preset block all", () => {
    const u = setup(RobotsTxt);
    u.click("#preset-block");
    expect(u.val("#out")).toContain("User-agent: *\nDisallow: /");
  });
});

describe("xml-sitemap-generator (sitemaps.org)", () => {
  const opts = { lastmod: "none" as const, date: "", changefreq: "", priority: "" };
  it("escapes the five XML entities", () => {
    expect(escapeXml(`a&b<c>d"e'f`)).toBe("a&amp;b&lt;c&gt;d&quot;e&apos;f");
    const r = buildSitemap("https://e.com/?a=1&b=2", opts, "2026-12-01");
    expect(r.xml).toContain("<loc>https://e.com/?a=1&amp;b=2</loc>");
  });
  it("percent-encodes non-ASCII (RFC 3986) and lowercases the host", () => {
    expect(normalizeUrl("https://Example.com/caf\u00e9")).toBe("https://example.com/caf%C3%A9");
    expect(normalizeUrl("example.com/page")).toBeNull();
    expect(normalizeUrl("ftp://e.com/x")).toBeNull();
  });
  it("W3C date validation rejects impossible dates", () => {
    expect(validDate("2026-02-28")).toBe(true);
    expect(validDate("2024-02-29")).toBe(true);
    expect(validDate("2026-02-29")).toBe(false);
    expect(validDate("2026-02-30")).toBe(false);
    expect(validDate("2026-13-01")).toBe(false);
    expect(buildSitemap("https://e.com/", { ...opts, lastmod: "custom", date: "2026-02-30" }, "x").dateError).toBe(true);
  });
  it("limits are 50,000 URLs and 50 MB (52,428,800 bytes)", () => {
    expect(MAX_URLS).toBe(50000);
    expect(MAX_BYTES).toBe(52428800);
    const many = Array.from({ length: 50001 }, (_, i) => `https://e.com/${i}`).join("\n");
    expect(buildSitemap(many, opts, "2026-12-01").overLimit).toBe(true);
    const ok = Array.from({ length: 50000 }, (_, i) => `https://e.com/${i}`).join("\n");
    expect(buildSitemap(ok, opts, "2026-12-01").overLimit).toBe(false);
  });
  it("structure, duplicates, lastmod/changefreq/priority", () => {
    const r = buildSitemap("https://e.com\nhttps://e.com/\nbad", { lastmod: "today", date: "", changefreq: "weekly", priority: "0.8" }, "2026-12-01");
    expect(r.duplicates).toBe(1);
    expect(r.invalid).toEqual([{ line: 3, text: "bad" }]);
    expect(r.xml).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://e.com/</loc>\n    <lastmod>2026-12-01</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>\n',
    );
  });
  it("rendered: count", () => {
    const u = setup(XmlSitemap);
    u.type("#urls", "https://a.com/\nhttps://a.com/x\nhttps://a.com/x");
    expect(u.txt("#count")).toBe("2");
    expect(u.txt("#dupes")).toBe("1");
    expect(u.val("#out")).toContain("<loc>https://a.com/x</loc>");
  });
});

describe("schema-markup-generator (JSON-LD)", () => {
  const form = (type: Parameters<typeof emptyForm>[0], fields: Record<string, string>, items: { a: string; b: string }[] = []) => {
    const f = emptyForm(type);
    return { fields: { ...f.fields, ...fields }, items: items.length ? items : f.items };
  };
  it("FAQPage matches the schema.org / Google structure", () => {
    const r = buildSchema("FAQPage", form("FAQPage", {}, [{ a: "Q1?", b: "A1." }]));
    expect(r.data).toEqual({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Q1?", acceptedAnswer: { "@type": "Answer", text: "A1." } }] });
  });
  it("Product offer uses schema.org enumeration URLs", () => {
    const r = buildSchema("Product", form("Product", { name: "Shoe", price: "89.99", currency: "USD", availability: "InStock" }));
    expect(r.data?.offers).toEqual({ "@type": "Offer", price: "89.99", priceCurrency: "USD", availability: "https://schema.org/InStock" });
  });
  it("HowTo totalTime is an ISO 8601 duration; BreadcrumbList positions start at 1", () => {
    expect(buildSchema("HowTo", form("HowTo", { name: "X", totalTime: "90" }, [{ a: "s", b: "" }])).data?.totalTime).toBe("PT90M");
    const b = buildSchema("BreadcrumbList", form("BreadcrumbList", {}, [{ a: "Home", b: "https://e.com/" }, { a: "Page", b: "" }]));
    expect(b.data?.itemListElement).toEqual([{ "@type": "ListItem", position: 1, name: "Home", item: "https://e.com/" }, { "@type": "ListItem", position: 2, name: "Page" }]);
  });
  it("Event datetime gains seconds; mixed attendance has Place and VirtualLocation", () => {
    const r = buildSchema("Event", form("Event", { name: "E", startDate: "2026-12-05T19:30", mode: "MixedEventAttendanceMode", venue: "Hall", onlineUrl: "https://e.com/live" }));
    expect(r.data?.startDate).toBe("2026-12-05T19:30:00");
    expect(r.data?.location).toEqual([{ "@type": "Place", name: "Hall" }, { "@type": "VirtualLocation", url: "https://e.com/live" }]);
  });
  it("opening hours", () => {
    expect(parseHours("Mo-Fr 09:00-17:00")).toEqual({ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" });
    expect(parseHours("Sa 10:00-14:00")?.dayOfWeek).toBe("Saturday");
    expect(parseHours("Fr-Mo 09:00-17:00")).toBeNull();
  });
  // Fixed 2026-12-01 (edge). Was: "24:30" passed validation.
  it("rejects 24:30 but accepts 24:00", () => {
    expect(parseHours("Mo 09:00-24:30")).toBeNull();
    expect(parseHours("Mo 09:00-24:00")?.closes).toBe("24:00");
  });
  it("script block cannot be closed by user text", () => {
    expect(scriptSafe('{"a":"</script><!--"}')).toBe('{"a":"<\\/script>\\u003c!--"}');
    const r = buildSchema("Person", form("Person", { name: "</script><script>alert(1)</script>" }));
    expect(r.script.match(/<\/script>/g)).toHaveLength(1);
    expect(JSON.parse(scriptSafe(r.json)).name).toBe("</script><script>alert(1)</script>");
  });
  it("rendered: example FAQ produces parseable JSON-LD", () => {
    const u = setup(SchemaMarkup);
    u.click("#example");
    const s = u.val("#out");
    const json = s.replace(/^<script type="application\/ld\+json">\n/, "").replace(/\n<\/script>$/, "");
    expect(JSON.parse(json)["@context"]).toBe("https://schema.org");
  });
});

describe("open-graph-preview", () => {
  it("truncate at n characters with '...'", () => {
    expect(truncate("abcdefghij", 10)).toBe("abcdefghij");
    expect(truncate("abcdefghijk", 10)).toBe("abcdefg...");
    expect(truncate("  a   b  ", 10)).toBe("a b");
  });
  it("parses OG, then Twitter, then plain tags", () => {
    const { fields, card } = parseMetaTags('<title>T</title><meta name="twitter:title" content="TW"><meta property="og:description" content="D"><meta name="twitter:card" content="summary"><link rel="canonical" href="https://e.com/">', DOMParser);
    expect(fields.title).toBe("TW");
    expect(fields.description).toBe("D");
    expect(fields.url).toBe("https://e.com/");
    expect(card).toBe("summary");
  });
  it("escapes attribute values in generated tags", () => {
    const t = ogTags({ title: 'A "B" & <C>', description: "", image: "", siteName: "", url: "", imageAlt: "" }, "summary_large_image");
    expect(t).toContain('<meta property="og:title" content="A &quot;B&quot; &amp; &lt;C&gt;">');
    expect(t).toContain('<meta name="twitter:card" content="summary">'); // no image -> summary
  });
  it("rendered", () => {
    const u = setup(OpenGraphPreview);
    expect(u.val("#out")).toContain('<meta property="og:url" content="https://www.example.com/guides/wet-weather-trail-shoes">');
  });
});

/* ============================================================== IMAGE */

describe("image helpers", () => {
  it("aspect ratio maths", () => {
    expect(heightForWidth({ width: 4000, height: 3000 }, 1920)).toBe(1440);
    expect(heightForWidth({ width: 1000, height: 667 }, 600)).toBe(400); // 400.2
    expect(widthForHeight({ width: 1920, height: 1080 }, 720)).toBe(1280);
    expect(resizeByPixels({ width: 4000, height: 3000 }, 0, 600, true, "height")).toEqual({ width: 800, height: 600 });
    expect(resizeByPixels({ width: 4000, height: 3000 }, 1000, 1000, false)).toEqual({ width: 1000, height: 1000 });
    expect(aspectRatio({ width: 1920, height: 1080 })).toBe("16:9");
    expect(aspectRatio({ width: 3024, height: 4032 })).toBe("3:4");
    expect(aspectRatio({ width: 0, height: 5 })).toBe("-");
  });
  it("percent resize rounds half up, never below 1 px", () => {
    expect(resizeByPercent({ width: 1001, height: 667 }, 50)).toEqual({ width: 501, height: 334 }); // 500.5, 333.5
    expect(resizeByPercent({ width: 3, height: 3 }, 10)).toEqual({ width: 1, height: 1 });
    expect(resizeByPercent({ width: 100, height: 100 }, -5)).toEqual({ width: 1, height: 1 });
  });
  it("compressor max side never upscales", () => {
    expect(fitWithin({ width: 4000, height: 3000 }, 1920)).toEqual({ width: 1920, height: 1440 });
    expect(fitWithin({ width: 3000, height: 4000 }, 1920)).toEqual({ width: 1440, height: 1920 });
    expect(fitWithin({ width: 800, height: 600 }, 1920)).toEqual({ width: 800, height: 600 });
    expect(fitWithin({ width: 800, height: 600 }, 0)).toEqual({ width: 800, height: 600 });
  });
  it("canvas limits", () => {
    expect(sizeProblem({ width: 16384, height: 16384 })).toBeNull();
    expect(sizeProblem({ width: 16385, height: 1 })).not.toBeNull();
    expect(sizeProblem({ width: 0, height: 10 })).not.toBeNull();
    expect(sizeProblem({ width: NaN, height: 10 })).not.toBeNull();
  });
  it("extension / MIME mapping", () => {
    expect(extensionOf("Holiday.Photo.JPEG")).toBe("jpeg");
    expect(extensionOf(".hidden")).toBe("");
    expect(baseName("C:\\pics\\a.b.png")).toBe("a.b");
    expect(inputFormat("", "x.avif")).toBe("AVIF");
    expect(inputFormat("image/pjpeg", "x")).toBe("JPG");
    expect(inputFormat("text/plain", "x.png")).toBeNull();
    expect(sameFormat("GIF")).toBe("png");
    expect(formatOfMime("IMAGE/WEBP")).toBe("webp");
    expect(FORMATS.jpeg).toMatchObject({ mime: "image/jpeg", ext: "jpg" });
    expect(outputName("photo.png", "webp", "-compressed")).toBe("photo-compressed.webp");
    expect(pageFileName("report.pdf", 3, 12, "jpeg")).toBe("report-page-03.jpg");
    expect(qualityArg(0)).toBe(0.01);
    expect(qualityArg(150)).toBe(1);
  });
  it("sizes in binary units: 1 KB = 1,024 bytes (as the article states)", () => {
    expect(sizeText(0)).toBe("0 bytes");
    expect(sizeText(1023)).toBe("1,023 bytes");
    expect(sizeText(1024)).toBe("1.0 KB");
    expect(sizeText(1536)).toBe("1.5 KB");
    expect(sizeText(150 * 1024)).toBe("150 KB");
    expect(sizeText(1.5 * 1048576)).toBe("1.5 MB");
    expect(sizeText(1073741824)).toBe("1.00 GB");
    expect(sizeParts(-5)).toEqual({ value: 0, unit: "bytes", decimals: 0 });
  });
  // Cosmetic: values just under a unit boundary round up to a number the
  // unit should not show. 1,048,524 bytes = 1023.95 KB shows "1,024 KB"
  // (whole numbers are used above 100), and 102,359 bytes = 99.96 KB shows
  // "100.0 KB". Fixed in (src/formulas/image.ts sizeParts): promote when
  // v >= 1023.5 (whole-number display), and pick decimals from the rounded
  // value (v < 99.95 ? 1 : 0).
  it("never shows 1,024 KB or 100.0 KB (fixed 2026-12-01)", () => {
    expect(sizeText(1048524)).toBe("1.0 MB"); // 1023.95 KB
    expect(sizeText(1048063)).toBe("1,023 KB"); // 1023.499 KB
    expect(sizeText(1048064)).toBe("1.0 MB"); // 1023.5 KB would show as 1,024 KB
    expect(sizeText(1047551)).toBe("1,023 KB"); // 1022.999 KB
    expect(sizeText(102359)).toBe("100 KB"); // 99.96 KB
    expect(sizeText(102348)).toBe("99.9 KB"); // 99.949 KB
    expect(sizeText(1024 * 1024 * 1024 - 1)).toBe("1.00 GB");
  });
  it("DPI to pixels = points x DPI / 72", () => {
    expect(pdfScale(300)).toBeCloseTo(300 / 72, 12);
    expect(pdfPagePixels(612, 792, 300)).toEqual({ width: 2550, height: 3300 }); // US Letter 8.5 x 11 in
    expect(pdfPagePixels(612, 792, 72)).toEqual({ width: 612, height: 792 });
    // A4 595.28 x 841.89 pt: 2480.33 x 3507.875 -> floored to 2480 x 3507.
    expect(pdfPagePixels(595.28, 841.89, 300)).toEqual({ width: 2480, height: 3507 });
    // 14400 pt at d DPI = 200 d px <= 16384 -> d <= 81.92 -> 81.
    expect(safeDpi(14400, 14400, 300)).toBe(81);
  });
  it("never-larger rule", () => {
    expect(compressOutcome(1000, "jpeg", 1200, "jpeg")).toEqual({ keepOriginal: true, bytes: 1000, savedPct: 0, larger: false });
    expect(compressOutcome(1000, "jpeg", 1000, "jpeg").keepOriginal).toBe(true);
    expect(compressOutcome(1000, "jpeg", 400, "jpeg")).toEqual({ keepOriginal: false, bytes: 400, savedPct: 60, larger: false });
    expect(compressOutcome(1000, "png", 1500, "jpeg")).toEqual({ keepOriginal: false, bytes: 1500, savedPct: 0, larger: true });
    expect(savedPercent(0, 10)).toBe(0);
  });
  it("ZIP name de-duplication (case-insensitive)", () => {
    expect(uniqueNames(["a.jpg", "A.JPG", "a.jpg", "a-1.jpg"])).toEqual(["a.jpg", "A-1.JPG", "a-2.jpg", "a-1-1.jpg"]);
    const out = uniqueNames(["x.png", "x.png", "x-1.png", "X.png"]);
    expect(new Set(out.map((s) => s.toLowerCase())).size).toBe(out.length);
  });
  it("batch totals", () => {
    expect(batchSummary([{ before: 1000, after: 600 }, { before: 3000, after: 1400 }])).toEqual({ count: 2, before: 4000, after: 2000, savedBytes: 2000, savedPct: 50 });
    expect(batchSummary([])).toEqual({ count: 0, before: 0, after: 0, savedBytes: 0, savedPct: 0 });
  });
});

describe("SSIM", () => {
  const flat = (w: number, h: number, v: number) => Float32Array.from({ length: w * h }, () => v);
  it("identical images score 1", () => {
    const a = Float32Array.from({ length: 256 }, (_, i) => (i * 37) % 256);
    expect(ssimLuma(a, a, 16, 16)).toBeCloseTo(1, 12);
  });
  it("two flat images: SSIM = (2*mx*my + C1) / (mx^2 + my^2 + C1) (variances 0)", () => {
    const C1 = (0.01 * 255) ** 2;
    const expected = (2 * 100 * 110 + C1) / (100 ** 2 + 110 ** 2 + C1); // 0.995479
    expect(ssimLuma(flat(16, 16, 100), flat(16, 16, 110), 16, 16)).toBeCloseTo(expected, 6);
  });
  it("luma is Rec. 601 and transparency composites over white", () => {
    expect(lumaPlane([255, 0, 0, 255], 1, 1)[0]).toBeCloseTo(0.299 * 255, 3);
    expect(lumaPlane([0, 0, 0, 0], 1, 1)[0]).toBeCloseTo(255, 3);
    expect(ssimRgba([0, 0, 0, 0], [255, 255, 255, 255], 1, 1)).toBeCloseTo(1, 9);
  });
  it("binary search finds the lowest passing quality", async () => {
    const q = await searchQuality(async (x) => (x >= 67 ? 0.99 : 0.98), 0.9875, 50, 90);
    expect(q).toBe(67);
    expect(await searchQuality(async () => 0, 0.9875, 50, 90)).toBe(90);
  });
});

describe("image rendered checks", () => {
  it("FileSize and Dimensions display", () => {
    const r = render(
      <div>
        <span id="s1"><FileSize bytes={1536} /></span>
        <span id="s2"><FileSize bytes={5 * 1048576} /></span>
        <span id="d"><Dimensions size={{ width: 1920, height: 1080 }} /></span>
      </div>,
    );
    expect(r.container.querySelector("#s1")!.textContent).toBe("1.5 KB");
    expect(r.container.querySelector("#s2")!.textContent).toBe("5.0 MB");
    expect(r.container.querySelector("#d")!.textContent).toBe("1,920 x 1,080 px");
  });
  it("resize page renders its file input", () => {
    const u = setup(ResizeImage);
    expect((u.q("#files") as HTMLInputElement).type).toBe("file");
  });
});
