// Direct and render tests for the HTML formatter, robots.txt generator, XML
// sitemap generator, schema markup generator and Open Graph preview.
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HtmlFormatter from "@/calculators/developer/html-formatter";
import OpenGraphPreview from "@/calculators/seo/open-graph-preview";
import RobotsTxt from "@/calculators/seo/robots-txt-generator";
import SchemaMarkup from "@/calculators/seo/schema-markup-generator";
import XmlSitemap from "@/calculators/seo/xml-sitemap-generator";
import { beautifyHtml, formatHtml, minifyHtml, normalizeTag, parseHtml, tokenize } from "@/formulas/html-format";
import { absoluteHttpUrl, displayDomain, ogTags, ogWarnings, parseMetaTags, truncate, EMPTY_OG, type OgFields } from "@/formulas/open-graph";
import { buildRobots, validPath, type RobotsGroup } from "@/formulas/robots";
import { buildSchema, emptyForm, FIELDS, parseHours, prune, SCHEMA_TYPES, scriptSafe, type SchemaForm, type SchemaType } from "@/formulas/schema";
import { buildSitemap, escapeXml, normalizeUrl, validDate, type SitemapOptions } from "@/formulas/sitemap";

const val = (id: string) => (document.getElementById(id) as HTMLTextAreaElement | HTMLInputElement).value;
const type = (id: string, value: string) => fireEvent.change(document.getElementById(id)!, { target: { value } });

/* =========================================================== HTML format */

const PAGE = `<!DOCTYPE html><html><head><title>Test</title><style>
  body { color: red; }
</style></head><body><!-- nav --><div class="a" data-x="1>0"><p>Hello <b>world</b>, <a href="/x">link</a>.</p><ul><li>One<li>Two</ul><img src="a.png"><br/><pre>  keep
    this </pre><script>if (a < b && c > d) { x = "</div>"; }</script></div></body></html>`;

describe("html-format: tokenizer", () => {
  it("keeps > inside quoted attribute values", () => {
    const t = tokenize('<a title="x > y" href=\'/a>b\'>t</a>');
    expect(t[0]).toMatchObject({ kind: "open", name: "a", tag: '<a title="x > y" href=\'/a>b\'>' });
    expect(t[1]).toEqual({ kind: "text", text: "t" });
  });
  it("treats a stray < as text", () => {
    expect(tokenize("a < b and 3<4")).toEqual([{ kind: "text", text: "a < b and 3<4" }]);
  });
  it("treats an unterminated tag at the end as text", () => {
    expect(tokenize('<p>x</p><div class="y')).toContainEqual({ kind: "text", text: '<div class="y' });
  });
  it("reads comments, doctype, CDATA and processing instructions verbatim", () => {
    const t = tokenize('<?xml version="1.0"?><!DOCTYPE html><!-- a > b --><![CDATA[ x < y ]]>');
    expect(t.map((x) => x.kind)).toEqual(["decl", "decl", "comment", "decl"]);
    expect(t[2]).toEqual({ kind: "comment", text: "<!-- a > b -->" });
    expect(t[3]).toEqual({ kind: "decl", text: "<![CDATA[ x < y ]]>" });
  });
  it("keeps raw element contents, ending only at the matching close tag", () => {
    const t = tokenize("<script>var s = '<div></div>';</script><textarea> <b>x</b> </textarea>");
    expect(t[1]).toEqual({ kind: "raw", text: "var s = '<div></div>';" });
    expect(t[4]).toEqual({ kind: "raw", text: " <b>x</b> " });
  });
  it("an apostrophe in an unquoted value does not swallow the page", () => {
    const t = tokenize("<a title=it's>x</a><b>y</b>");
    expect(t.filter((x) => x.kind === "open").map((x) => (x as { name: string }).name)).toEqual(["a", "b"]);
  });
  it("normalizes whitespace inside tags but not inside quoted values", () => {
    expect(normalizeTag('<div\n   class="a  b"\n  id = "x" >')).toBe('<div class="a  b" id="x">');
    expect(normalizeTag("<br/>")).toBe("<br />");
    expect(normalizeTag("<img src=a.png   />")).toBe("<img src=a.png />");
  });
});

describe("html-format: beautify", () => {
  it("formats a full page with 2-space indent", () => {
    expect(beautifyHtml(PAGE)).toBe(
      [
        "<!DOCTYPE html>",
        "<html>",
        "  <head>",
        "    <title>Test</title>",
        "    <style>",
        "  body { color: red; }",
        "</style>",
        "  </head>",
        "  <body>",
        "    <!-- nav -->",
        '    <div class="a" data-x="1>0">',
        '      <p>Hello <b>world</b>, <a href="/x">link</a>.</p>',
        "      <ul>",
        "        <li>One",
        "        <li>Two",
        "      </ul>",
        '      <img src="a.png"><br />',
        "      <pre>  keep",
        "    this </pre>",
        '      <script>if (a < b && c > d) { x = "</div>"; }</script>',
        "    </div>",
        "  </body>",
        "</html>",
      ].join("\n"),
    );
  });
  it("uses 4 spaces or tabs when asked", () => {
    expect(beautifyHtml("<div><p>x</p></div>", "4")).toBe("<div>\n    <p>x</p>\n</div>");
    expect(beautifyHtml("<div><p>x</p></div>", "tab")).toBe("<div>\n\t<p>x</p>\n</div>");
  });
  it("keeps inline elements on the text line without adding spaces", () => {
    expect(beautifyHtml("<p><b>a</b><i>b</i> c</p>")).toBe("<p><b>a</b><i>b</i> c</p>");
  });
  it("collapses whitespace in text", () => {
    expect(beautifyHtml("<p>  lots   of\n\n  space  </p>")).toBe("<p>lots of space</p>");
  });
  it("puts void elements on their own lines among blocks and never closes them", () => {
    expect(beautifyHtml('<div><hr><input type="text"><meta charset="utf-8"></div>')).toBe('<div>\n  <hr>\n  <input type="text">\n  <meta charset="utf-8">\n</div>');
  });
  it("breaks the line after <br>", () => {
    expect(beautifyHtml("<div><span>a</span><br>b<div>c</div></div>")).toBe("<div>\n  <span>a</span><br>\n  b\n  <div>c</div>\n</div>");
  });
  it("treats an inline element holding a block as a block", () => {
    expect(beautifyHtml('<a href="/"><div>card</div></a>')).toBe('<a href="/">\n  <div>card</div>\n</a>');
  });
  it("keeps self-closing SVG children", () => {
    expect(beautifyHtml('<svg viewBox="0 0 1 1"><path d="M0 0"/><circle r="1" /></svg>')).toBe('<svg viewBox="0 0 1 1">\n  <path d="M0 0" />\n  <circle r="1" />\n</svg>');
  });
  it("keeps <pre> and <textarea> contents byte for byte", () => {
    const pre = "<pre>\n  a\n\tb  </pre>";
    expect(beautifyHtml("<div>" + pre + "</div>")).toBe("<div>\n  " + pre + "\n</div>");
    expect(beautifyHtml("<form><textarea>  x\n  y </textarea></form>")).toBe("<form><textarea>  x\n  y </textarea></form>");
  });
  it("keeps stray closing tags in place and reports them", () => {
    const r = formatHtml("<div><span>x</div></p>", "beautify");
    expect(r.out).toBe("<div><span>x</div>\n</p>");
    expect(r.stray).toEqual(["</p>"]);
    expect(r.unclosed).toEqual(["span"]);
  });
  it("does not report optional end tags as unclosed", () => {
    expect(parseHtml("<ul><li>a<li>b</ul><p>x<p>y<table><tr><td>1<td>2</table>").unclosed).toEqual([]);
  });
  it("ignores empty input", () => {
    expect(formatHtml("   \n ", "beautify")).toEqual({ out: "", stray: [], unclosed: [], inBytes: 0, outBytes: 0 });
  });
});

describe("html-format: minify", () => {
  it("minifies a page, dropping comments and whitespace between blocks", () => {
    expect(minifyHtml(PAGE)).toBe(
      '<!DOCTYPE html><html><head><title>Test</title><style>\n  body { color: red; }\n</style></head><body><div class="a" data-x="1>0"><p>Hello <b>world</b>, <a href="/x">link</a>.</p><ul><li>One<li>Two</ul><img src="a.png"><br /><pre>  keep\n    this </pre><script>if (a < b && c > d) { x = "</div>"; }</script></div></body></html>',
    );
  });
  it("keeps one space between inline elements", () => {
    expect(minifyHtml("<p>\n  <b>a</b>\n  <i>b</i>\n</p>")).toBe("<p><b>a</b> <i>b</i></p>");
  });
  it("keeps conditional comments", () => {
    expect(minifyHtml("<!--[if IE]><p>old</p><![endif]--><!-- gone --><p>x</p>")).toBe("<!--[if IE]><p>old</p><![endif]--><p>x</p>");
  });
  it("round trips: minify(beautify(x)) equals minify(x)", () => {
    const samples = [
      PAGE,
      "<div><p>Hello <b>world</b></p><ul><li>a</li><li>b</li></ul></div>",
      '<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>',
      '<form action="/s"><label>Name <input name="n"></label><select><option>a<option>b</select><button>Go</button></form>',
      "<section><h2>Title</h2><p>Text with <a href='/'>link</a> and <code>x &lt; y</code>.</p><pre>  code\n  block</pre></section>",
      '<svg width="10"><g><rect width="5"/></g></svg>',
    ];
    for (const s of samples) for (const ind of ["2", "4", "tab"] as const) expect(minifyHtml(beautifyHtml(s, ind))).toBe(minifyHtml(s));
  });
  it("beautify is idempotent", () => {
    const once = beautifyHtml(PAGE);
    expect(beautifyHtml(once)).toBe(once);
  });
  it("reports sizes in bytes", () => {
    const r = formatHtml("<p>  é  </p>", "minify");
    expect(r.out).toBe("<p>é</p>");
    expect(r.inBytes).toBe(13);
    expect(r.outBytes).toBe(9);
  });
});

/* ============================================================== robots */

const G = (p: Partial<RobotsGroup>): RobotsGroup => ({ agent: "*", policy: "allow", allow: "", disallow: "", crawlDelay: "", ...p });

describe("robots.txt", () => {
  it("allow all and block all", () => {
    expect(buildRobots({ groups: [G({})], sitemaps: "" }).text).toBe("User-agent: *\nDisallow:\n");
    expect(buildRobots({ groups: [G({ policy: "disallow" })], sitemaps: "" }).text).toBe("User-agent: *\nDisallow: /\n");
  });
  it("custom rules, several groups and sitemaps", () => {
    const r = buildRobots({
      groups: [G({ policy: "custom", disallow: "/admin/\n\n /cart/ ", allow: "/admin/public/" }), G({ agent: "GPTBot", policy: "disallow" })],
      sitemaps: "https://example.com/sitemap.xml\nhttps://example.com/news-sitemap.xml",
    });
    expect(r.errors).toEqual([]);
    expect(r.text).toBe(
      "User-agent: *\nAllow: /admin/public/\nDisallow: /admin/\nDisallow: /cart/\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://example.com/sitemap.xml\nSitemap: https://example.com/news-sitemap.xml\n",
    );
  });
  it("custom with no paths allows everything", () => {
    expect(buildRobots({ groups: [G({ policy: "custom" })], sitemaps: "" }).text).toBe("User-agent: *\nDisallow:\n");
  });
  it("validates paths and leaves invalid ones out", () => {
    const r = buildRobots({ groups: [G({ policy: "custom", disallow: "admin/\n/ok/\n/a b" })], sitemaps: "" });
    expect(r.errors).toHaveLength(2);
    expect(r.errors[0]).toContain('"admin/" must start with "/"');
    expect(r.text).toBe("User-agent: *\nDisallow: /ok/\n");
    expect(validPath("/*.pdf$")).toBe(true);
    expect(validPath("*.pdf")).toBe(false);
  });
  it("requires absolute sitemap URLs", () => {
    const r = buildRobots({ groups: [G({})], sitemaps: "/sitemap.xml\nftp://x.com/s.xml\nhttps://example.com/s.xml" });
    expect(r.errors).toHaveLength(2);
    expect(r.text).toBe("User-agent: *\nDisallow:\n\nSitemap: https://example.com/s.xml\n");
  });
  it("crawl-delay: written when positive, validated, with the Google note", () => {
    const r = buildRobots({ groups: [G({ agent: "Bingbot", crawlDelay: "5" }), G({ crawlDelay: "2.5" })], sitemaps: "" });
    expect(r.text).toBe("User-agent: Bingbot\nDisallow:\nCrawl-delay: 5\n\nUser-agent: *\nDisallow:\nCrawl-delay: 2.5\n");
    expect(r.notes.join(" ")).toContain("Google ignores Crawl-delay");
    expect(buildRobots({ groups: [G({ crawlDelay: "fast" })], sitemaps: "" }).errors[0]).toContain("crawl-delay must be a number");
    expect(buildRobots({ groups: [G({ crawlDelay: "0" })], sitemaps: "" }).text).toBe("User-agent: *\nDisallow:\n");
  });
  it("checks user-agent tokens and duplicate groups", () => {
    expect(buildRobots({ groups: [G({ agent: "" })], sitemaps: "" }).errors[0]).toContain("enter a user-agent");
    expect(buildRobots({ groups: [G({ agent: "Bad Bot" })], sitemaps: "" }).errors[0]).toContain("not a valid user-agent");
    expect(buildRobots({ groups: [G({ agent: "googlebot" }), G({ agent: "Googlebot" })], sitemaps: "" }).notes[0]).toContain("more than one group");
  });
});

/* ============================================================= sitemap */

const OPTS: SitemapOptions = { lastmod: "none", date: "", changefreq: "", priority: "" };

describe("xml sitemap", () => {
  it("escapes the five XML entities", () => {
    expect(escapeXml(`a&b<c>d"e'f`)).toBe("a&amp;b&lt;c&gt;d&quot;e&apos;f");
  });
  it("builds valid XML that DOMParser reads back", () => {
    const r = buildSitemap("https://example.com/\nhttps://example.com/p?a=1&b=2\nhttps://example.com/it's", { lastmod: "today", date: "", changefreq: "weekly", priority: "0.8" }, "2026-11-30");
    const doc = new DOMParser().parseFromString(r.xml, "application/xml");
    expect(doc.getElementsByTagName("parsererror")).toHaveLength(0);
    expect(doc.documentElement.namespaceURI).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
    const locs = Array.from(doc.getElementsByTagName("loc")).map((n) => n.textContent);
    expect(locs).toEqual(["https://example.com/", "https://example.com/p?a=1&b=2", "https://example.com/it's"]);
    expect(r.xml).toContain("<loc>https://example.com/p?a=1&amp;b=2</loc>");
    expect(r.xml).toContain("<loc>https://example.com/it&apos;s</loc>");
    expect(doc.getElementsByTagName("lastmod")[0].textContent).toBe("2026-11-30");
    expect(doc.getElementsByTagName("changefreq")).toHaveLength(3);
    expect(doc.getElementsByTagName("priority")[0].textContent).toBe("0.8");
  });
  it("produces the exact document", () => {
    expect(buildSitemap("https://example.com/a", OPTS, "2026-11-30").xml).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://example.com/a</loc>\n  </url>\n</urlset>\n',
    );
  });
  it("dedupes after normalizing and lists invalid lines with line numbers", () => {
    const r = buildSitemap("https://Example.com\nhttps://example.com/\n\nexample.com/page\nftp://example.com/f\nhttps://example.com/a b\n/relative\nhttps://example.com/x", OPTS, "");
    expect(r.urls).toEqual(["https://example.com/", "https://example.com/x"]);
    expect(r.duplicates).toBe(1);
    expect(r.invalid).toEqual([
      { line: 4, text: "example.com/page" },
      { line: 5, text: "ftp://example.com/f" },
      { line: 6, text: "https://example.com/a b" },
      { line: 7, text: "/relative" },
    ]);
  });
  it("percent-encodes non-ASCII characters", () => {
    expect(normalizeUrl("https://example.com/café")).toBe("https://example.com/caf%C3%A9");
  });
  it("custom lastmod dates are validated", () => {
    expect(validDate("2026-02-29")).toBe(false);
    expect(validDate("2028-02-29")).toBe(true);
    const bad = buildSitemap("https://example.com/", { ...OPTS, lastmod: "custom", date: "2026-13-01" }, "");
    expect(bad.dateError).toBe(true);
    expect(bad.xml).not.toContain("<lastmod>");
    expect(buildSitemap("https://example.com/", { ...OPTS, lastmod: "custom", date: "2026-10-15" }, "").xml).toContain("<lastmod>2026-10-15</lastmod>");
  });
  it("ignores unknown changefreq and priority values", () => {
    const r = buildSitemap("https://example.com/", { ...OPTS, changefreq: "sometimes", priority: "2" }, "");
    expect(r.xml).not.toContain("changefreq");
    expect(r.xml).not.toContain("priority");
  });
  it("flags more than 50,000 URLs", () => {
    const list = Array.from({ length: 50001 }, (_, i) => "https://example.com/p" + i).join("\n");
    const r = buildSitemap(list, OPTS, "");
    expect(r.urls).toHaveLength(50001);
    expect(r.overLimit).toBe(true);
    expect(buildSitemap(list.split("\n").slice(0, 50000).join("\n"), OPTS, "").overLimit).toBe(false);
  });
  it("empty input gives no XML", () => {
    expect(buildSitemap("\n  \n", OPTS, "").xml).toBe("");
  });
});

/* ============================================================== schema */

const filled = (type: SchemaType, fields: Record<string, string>, items?: { a: string; b: string }[]): SchemaForm => {
  const f = emptyForm(type);
  Object.assign(f.fields, fields);
  if (items) f.items = items;
  return f;
};

/** JSON inside the script block, parsed back. */
const scriptJson = (script: string) => JSON.parse(script.replace(/^<script type="application\/ld\+json">\n/, "").replace(/\n<\/script>$/, ""));

describe("schema markup", () => {
  const CASES: [SchemaType, SchemaForm, Record<string, unknown>][] = [
    [
      "Article",
      filled("Article", { headline: "H", authorName: "Jane", publisherName: "Pub", publisherLogo: "https://e.com/l.png", datePublished: "2026-11-02", image: "https://e.com/a.jpg\nhttps://e.com/b.jpg", url: "https://e.com/a" }),
      {
        "@type": "Article",
        headline: "H",
        image: ["https://e.com/a.jpg", "https://e.com/b.jpg"],
        author: { "@type": "Person", name: "Jane" },
        publisher: { "@type": "Organization", name: "Pub", logo: { "@type": "ImageObject", url: "https://e.com/l.png" } },
        datePublished: "2026-11-02",
        mainEntityOfPage: { "@type": "WebPage", "@id": "https://e.com/a" },
      },
    ],
    [
      "FAQPage",
      filled("FAQPage", {}, [
        { a: "Q1?", b: "A1." },
        { a: "", b: "" },
      ]),
      { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Q1?", acceptedAnswer: { "@type": "Answer", text: "A1." } }] },
    ],
    [
      "HowTo",
      filled("HowTo", { name: "Repot", totalTime: "20", tool: "Trowel" }, [{ a: "Water", b: "Water it." }]),
      { "@type": "HowTo", name: "Repot", totalTime: "PT20M", tool: [{ "@type": "HowToTool", name: "Trowel" }], step: [{ "@type": "HowToStep", position: 1, name: "Water", text: "Water it." }] },
    ],
    [
      "Product",
      filled("Product", { name: "Shoe", brand: "B", price: "89.90", currency: "GBP", availability: "PreOrder", ratingValue: "4.5", reviewCount: "12" }),
      {
        "@type": "Product",
        name: "Shoe",
        brand: { "@type": "Brand", name: "B" },
        offers: { "@type": "Offer", price: "89.90", priceCurrency: "GBP", availability: "https://schema.org/PreOrder" },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.5", reviewCount: "12" },
      },
    ],
    [
      "LocalBusiness",
      filled("LocalBusiness", { subtype: "Restaurant", name: "Cafe", locality: "Leeds", country: "GB", latitude: "53.8", longitude: "-1.55", hours: "Mo-Fr 09:00-17:00\nSa,Su 10:00-14:00" }),
      {
        "@type": "Restaurant",
        name: "Cafe",
        address: { "@type": "PostalAddress", addressLocality: "Leeds", addressCountry: "GB" },
        geo: { "@type": "GeoCoordinates", latitude: 53.8, longitude: -1.55 },
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "10:00", closes: "14:00" },
        ],
      },
    ],
    ["Organization", filled("Organization", { name: "Org", url: "https://e.com", sameAs: "https://x.com/org" }), { "@type": "Organization", name: "Org", url: "https://e.com", sameAs: ["https://x.com/org"] }],
    [
      "BreadcrumbList",
      filled("BreadcrumbList", {}, [
        { a: "Home", b: "https://e.com/" },
        { a: "Page", b: "" },
      ]),
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://e.com/" }, { "@type": "ListItem", position: 2, name: "Page" }] },
    ],
    [
      "Event",
      filled("Event", { name: "Fair", startDate: "2027-04-10T10:00", venue: "Library", locality: "Bath", price: "0", currency: "EUR" }),
      {
        "@type": "Event",
        name: "Fair",
        startDate: "2027-04-10T10:00:00",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: "Library", address: { "@type": "PostalAddress", addressLocality: "Bath" } },
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock" },
      },
    ],
    ["Person", filled("Person", { name: "Jane", worksFor: "Org", email: "j@e.com" }), { "@type": "Person", name: "Jane", worksFor: { "@type": "Organization", name: "Org" }, email: "j@e.com" }],
  ];

  it("covers every type in the selector", () => {
    expect(CASES.map((c) => c[0]).sort()).toEqual(SCHEMA_TYPES.map((t) => t.value).sort());
  });

  for (const [t, form, expected] of CASES)
    it(`${t}: valid JSON-LD, empty fields omitted`, () => {
      const r = buildSchema(t, form);
      expect(r.errors).toEqual([]);
      expect(r.data).toEqual({ "@context": "https://schema.org", ...expected });
      expect(JSON.parse(r.json)).toEqual(r.data);
      expect(scriptJson(r.script)).toEqual(r.data);
      expect(r.json).not.toMatch(/""|\[\]|\{\}/);
    });

  it("escapes </script> and <!-- inside the script block and stays valid JSON", () => {
    const r = buildSchema("FAQPage", filled("FAQPage", {}, [{ a: "Why </script><script>alert(1)</script>?", b: "Because <!-- x -->" }]));
    expect(r.script.match(/<\/script>/gi)).toHaveLength(1);
    expect(r.script).not.toContain("<!--");
    expect(r.script).toContain("<\\/script>");
    const back = scriptJson(r.script);
    expect(back.mainEntity[0].name).toBe("Why </script><script>alert(1)</script>?");
    expect(back.mainEntity[0].acceptedAnswer.text).toBe("Because <!-- x -->");
    expect(scriptSafe('"a</b"')).toBe('"a<\\/b"');
  });

  it("the script block parses as one JSON-LD script in a document", () => {
    const r = buildSchema("Article", filled("Article", { headline: "A </script> B" }));
    const doc = new DOMParser().parseFromString("<!doctype html><head>" + r.script + "</head>", "text/html");
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);
    expect(JSON.parse(scripts[0].textContent!).headline).toBe("A </script> B");
  });

  it("escapes quotes, backslashes and newlines through JSON", () => {
    const r = buildSchema("Person", filled("Person", { name: 'Ann "The" \\ O\'Neil', description: "line1\nline2" }));
    expect(scriptJson(r.script)).toMatchObject({ name: 'Ann "The" \\ O\'Neil', description: "line1\nline2" });
  });

  it("reports invalid URLs, numbers and hours, leaving them out", () => {
    const r = buildSchema("LocalBusiness", filled("LocalBusiness", { name: "X", url: "example.com", latitude: "north", hours: "Weekdays 9-5" }));
    expect(r.errors).toHaveLength(3);
    expect(r.data).not.toHaveProperty("url");
    expect(r.data).not.toHaveProperty("openingHoursSpecification");
  });

  it("warns about missing required fields and incomplete pairs", () => {
    expect(buildSchema("Article", emptyForm("Article")).warnings).toContain("Headline is required for Article.");
    expect(buildSchema("FAQPage", filled("FAQPage", {}, [{ a: "Q?", b: "" }])).warnings[0]).toContain("needs both");
    expect(buildSchema("Product", filled("Product", { name: "P", ratingValue: "4" })).warnings.join(" ")).toContain("review count");
  });

  it("empty forms produce no output", () => {
    for (const t of ["Article", "FAQPage", "Organization", "Person", "BreadcrumbList"] as SchemaType[]) expect(buildSchema(t, emptyForm(t)).script).toBe("");
  });

  it("parses opening hours", () => {
    expect(parseHours("Sa 8:00-12:30")).toEqual({ "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "12:30" });
    expect(parseHours("Mo-We,Fr 09:00-17:00")?.dayOfWeek).toEqual(["Monday", "Tuesday", "Wednesday", "Friday"]);
    expect(parseHours("Fr-Mo 09:00-17:00")).toBeNull();
    expect(parseHours("Mo 25:00-26:00")).toBeNull();
  });

  it("prune drops empty values recursively", () => {
    expect(prune({ "@type": "X", a: "", b: [], c: { "@type": "Y", d: " " }, e: "ok" })).toEqual({ "@type": "X", e: "ok" });
  });

  it("every field definition has a unique key per type", () => {
    for (const t of SCHEMA_TYPES) {
      const keys = FIELDS[t.value].map((f) => f.key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("mixed events have both a place and a virtual location", () => {
    const r = buildSchema("Event", filled("Event", { name: "E", startDate: "2027-01-01", mode: "MixedEventAttendanceMode", venue: "Hall", onlineUrl: "https://e.com/live" }));
    expect(r.data!.location).toEqual([
      { "@type": "Place", name: "Hall" },
      { "@type": "VirtualLocation", url: "https://e.com/live" },
    ]);
  });
});

/* ========================================================== open graph */

describe("open graph", () => {
  it("truncates to n characters with an ASCII ellipsis", () => {
    expect(truncate("short", 10)).toBe("short");
    expect(truncate("abcdefghij", 10)).toBe("abcdefghij");
    expect(truncate("abcdefghijk", 10)).toBe("abcdefg...");
    expect(truncate("hello world again", 10)).toBe("hello w...");
    expect(truncate("hello   big\n world", 14)).toBe("hello big w...");
    expect(truncate("hello big world", 10).length).toBeLessThanOrEqual(10);
  });

  it("parses OG tags, falling back to Twitter and standard tags", () => {
    const html = `<html><head><title>Plain title</title>
      <meta name="description" content="Plain desc">
      <link rel="canonical" href="https://e.com/c">
      <meta name="twitter:title" content="TW title">
      <meta name="twitter:image" content="https://e.com/tw.png">
      <meta name="twitter:card" content="summary">
      <meta property="og:description" content="OG &amp; desc">
      <meta property="og:site_name" content="Site">
      <script>window.__ran = true</script><img src="https://e.com/x.png" onerror="window.__ran = true">
    </head></html>`;
    const r = parseMetaTags(html, DOMParser);
    expect(r.fields).toEqual({ title: "TW title", description: "OG & desc", image: "https://e.com/tw.png", siteName: "Site", url: "https://e.com/c", imageAlt: "" });
    expect(r.card).toBe("summary");
    expect(r.found).toBe(5);
    expect((window as unknown as { __ran?: boolean }).__ran).toBeUndefined();
  });

  it("og tags win and bare tags without <head> parse", () => {
    const r = parseMetaTags('<meta property="og:title" content="OG"><meta name="twitter:title" content="TW"><meta property="og:image" content="https://e.com/i.png"><meta property="og:url" content="https://e.com/p">', DOMParser);
    expect(r.fields.title).toBe("OG");
    expect(r.fields.image).toBe("https://e.com/i.png");
    expect(r.fields.url).toBe("https://e.com/p");
    expect(parseMetaTags("no tags here", DOMParser).found).toBe(0);
  });

  it("warns about a missing image and a long title", () => {
    const f: OgFields = { ...EMPTY_OG, title: "x".repeat(61), description: "d", url: "https://e.com" };
    const w = ogWarnings(f).map((x) => x.text);
    expect(w.some((t) => t.startsWith("No image"))).toBe(true);
    expect(w.some((t) => t.includes("61 characters"))).toBe(true);
    expect(ogWarnings({ ...f, title: "x".repeat(60) }).some((x) => x.text.includes("characters. Over"))).toBe(false);
    expect(ogWarnings({ ...f, image: "/img/card.png" }).some((x) => x.text.includes("full URL"))).toBe(true);
  });

  it("writes escaped OG and Twitter tags, omitting empty fields", () => {
    const out = ogTags({ ...EMPTY_OG, title: 'A "quoted" <title> & more', image: "https://e.com/i.png" }, "summary_large_image");
    expect(out).toContain('<meta property="og:title" content="A &quot;quoted&quot; &lt;title&gt; &amp; more">');
    expect(out).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(out).not.toContain("og:description");
    expect(ogTags({ ...EMPTY_OG, title: "T" }, "summary_large_image")).toContain('content="summary"');
    expect(ogTags(EMPTY_OG, "summary")).toBe("");
    const doc = new DOMParser().parseFromString(out, "text/html");
    expect(doc.querySelector('meta[property="og:title"]')!.getAttribute("content")).toBe('A "quoted" <title> & more');
  });

  it("url helpers", () => {
    expect(displayDomain("https://www.example.com/a")).toBe("example.com");
    expect(displayDomain("nope")).toBe("");
    expect(absoluteHttpUrl("https://e.com/i.png")).toBe(true);
    expect(absoluteHttpUrl("javascript:alert(1)")).toBe(false);
    expect(absoluteHttpUrl("//e.com/i.png")).toBe(false);
  });
});

/* ============================================================ rendering */

describe("components", () => {
  it("HTML formatter beautifies, minifies and flags empty input", () => {
    render(<HtmlFormatter />);
    type("in", "<div><p>Hi <b>there</b></p></div>");
    expect(val("out")).toBe("<div>\n  <p>Hi <b>there</b></p>\n</div>");
    fireEvent.click(screen.getByText("4 spaces"));
    expect(val("out")).toBe("<div>\n    <p>Hi <b>there</b></p>\n</div>");
    fireEvent.click(document.getElementById("minify")!);
    expect(val("out")).toBe("<div><p>Hi <b>there</b></p></div>");
    type("in", "<div></span>");
    expect(document.getElementById("htmlIssues")!.textContent).toContain("</span>");
    type("in", "");
    expect(document.getElementById("htmlEmpty")).not.toBeNull();
    expect((document.getElementById("download") as HTMLButtonElement).disabled).toBe(true);
  });

  it("HTML formatter never renders the input as markup", () => {
    render(<HtmlFormatter />);
    type("in", '<img src="x" id="injected"><b id="bold">x</b>');
    expect(document.getElementById("injected")).toBeNull();
    expect(document.getElementById("bold")).toBeNull();
  });

  it("robots.txt generator builds the default file and validates paths", () => {
    render(<RobotsTxt />);
    expect(val("out")).toBe("User-agent: *\nAllow: /admin/public/\nDisallow: /admin/\nDisallow: /cart/\nDisallow: /search\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://example.com/sitemap.xml\n");
    type("disallow-0", "private/");
    expect(document.getElementById("robotsErrors")!.textContent).toContain('"private/" must start with "/"');
    expect((document.getElementById("download") as HTMLButtonElement).disabled).toBe(true);
    expect((document.getElementById("copy") as HTMLButtonElement).disabled).toBe(true);
    type("sitemaps", "sitemap.xml");
    expect(document.getElementById("robotsErrors")!.textContent).toContain("must be a full URL");
    fireEvent.click(document.getElementById("preset-block")!);
    type("sitemaps", "");
    expect(val("out")).toBe("User-agent: *\nDisallow: /\n");
    fireEvent.click(document.getElementById("add-group")!);
    type("delay-1", "10");
    expect(val("out")).toContain("User-agent: Googlebot\nDisallow:\nCrawl-delay: 10");
    expect(screen.getByText(/Google ignores Crawl-delay/)).toBeTruthy();
    type("agent-1", "custom");
    type("custom-agent-1", "MyCrawler");
    expect(val("out")).toContain("User-agent: MyCrawler");
  });

  it("XML sitemap generator outputs XML and lists invalid lines", () => {
    render(<XmlSitemap />);
    type("lastmod", "none");
    type("urls", "https://example.com/\nnot a url\nhttps://example.com/a?x=1&y=2\nhttps://example.com/");
    const xml = val("out");
    expect(new DOMParser().parseFromString(xml, "application/xml").getElementsByTagName("url")).toHaveLength(2);
    expect(xml).toContain("x=1&amp;y=2");
    expect(document.getElementById("invalid")!.textContent).toContain("Line 2: not a url");
    expect(document.getElementById("dupes")!.textContent).toBe("1");
    type("lastmod", "custom");
    expect(document.getElementById("dateError")).not.toBeNull();
    expect((document.getElementById("download") as HTMLButtonElement).disabled).toBe(true);
    type("lmdate", "2026-11-01");
    expect(val("out")).toContain("<lastmod>2026-11-01</lastmod>");
    type("priority", "0.5");
    expect(val("out")).toContain("<priority>0.5</priority>");
  });

  it("schema generator switches types and keeps valid JSON", () => {
    render(<SchemaMarkup />);
    expect(scriptJson(val("out"))["@type"]).toBe("Article");
    type("f-headline", "New </script> headline");
    expect(scriptJson(val("out")).headline).toBe("New </script> headline");
    type("type", "FAQPage");
    expect(scriptJson(val("out")).mainEntity).toHaveLength(2);
    fireEvent.click(document.getElementById("add-item")!);
    type("item-a-2", "Third?");
    type("item-b-2", "Yes.");
    expect(scriptJson(val("out")).mainEntity[2].name).toBe("Third?");
    type("type", "Organization");
    type("f-url", "example.com");
    expect(document.getElementById("schemaErrors")!.textContent).toContain("not a full URL");
    expect((document.getElementById("copy") as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(document.getElementById("clear")!);
    expect(val("out")).toBe("");
    expect(document.getElementById("schemaEmpty")).not.toBeNull();
    for (const t of SCHEMA_TYPES) {
      type("type", t.value);
      fireEvent.click(document.getElementById("example")!);
      expect(scriptJson(val("out"))["@type"]).toBeTruthy();
    }
  });

  it("Open Graph preview truncates, warns and loads the image only once entered", () => {
    render(<OpenGraphPreview />);
    expect(document.querySelector("img")).toBeNull();
    expect(document.getElementById("ogWarnings")!.textContent).toContain("No image");
    expect(document.getElementById("preview-large")!.textContent).toContain("example.com");
    type("og-title", "T".repeat(100));
    expect(document.getElementById("preview-large")!.textContent).toContain("T".repeat(85) + "...");
    expect(document.getElementById("ogWarnings")!.textContent).toContain("100 characters");
    type("og-image", "https://example.com/card.png");
    const imgs = document.querySelectorAll("img");
    expect(imgs.length).toBe(2);
    expect(imgs[0].getAttribute("src")).toBe("https://example.com/card.png");
    expect(imgs[0].getAttribute("referrerpolicy")).toBe("no-referrer");
    fireEvent.error(imgs[0]);
    expect(screen.getAllByText("Image could not be loaded")).toHaveLength(2);
    expect(val("out")).toContain('<meta name="twitter:card" content="summary_large_image">');
    type("card", "summary");
    expect(val("out")).toContain('<meta name="twitter:card" content="summary">');
  });

  it("Open Graph preview reads pasted tags", () => {
    render(<OpenGraphPreview />);
    fireEvent.click(document.getElementById("read-tags")!);
    expect(document.getElementById("parseMsg")!.textContent).toContain("Paste");
    type("paste", '<meta property="og:title" content="Pasted title"><meta property="og:url" content="https://news.example.org/x">');
    fireEvent.click(document.getElementById("read-tags")!);
    expect(val("og-title")).toBe("Pasted title");
    expect(document.getElementById("preview-large")!.textContent).toContain("news.example.org");
    expect(document.getElementById("parseMsg")!.textContent).toContain("Read 2 fields");
  });
});
