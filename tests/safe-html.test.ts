// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { safeUrl, sanitizeHtml } from "@/lib/safe-html";
import { markdownToHtml } from "@/formulas/markdown";

describe("sanitizeHtml", () => {
  it("keeps plain Markdown output", () => {
    const html = markdownToHtml("# Hi\n\nSome **bold** and *it*.\n\n- a\n- b\n\n```js\nx()\n```");
    expect(sanitizeHtml(html)).toBe(html);
  });

  it("removes scripts, frames and styles with their content", () => {
    expect(sanitizeHtml('<p>a</p><script>alert(1)</script><iframe src="x"></iframe><style>p{}</style>')).toBe("<p>a</p>");
  });

  it("removes event handlers and style attributes", () => {
    const out = sanitizeHtml('<img src="a.png" onerror="alert(1)" style="x"><p onclick="y">t</p>');
    expect(out).toBe('<img src="a.png"><p>t</p>');
  });

  it("drops unsafe URLs and makes links open safely in a new tab", () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).toBe("<a>x</a>");
    expect(sanitizeHtml('<a href=" JaVaScRiPt:alert(1)">x</a>')).toBe("<a>x</a>");
    expect(sanitizeHtml('<img src="data:text/html,x">')).toBe("<img>");
    expect(sanitizeHtml('<a href="https://example.com">x</a>')).toBe('<a href="https://example.com" target="_blank" rel="noopener noreferrer nofollow">x</a>');
  });

  it("unwraps unknown elements but keeps their text", () => {
    expect(sanitizeHtml("<div><span>hi</span> <form><input>there</form></div>")).toBe("hi there");
  });

  it("returns an empty string without a DOM", () => {
    expect(sanitizeHtml("<p>x</p>", null)).toBe("");
  });
});

describe("safeUrl", () => {
  it("allows web, mail, anchors and relative paths only", () => {
    for (const u of ["https://a.com", "http://a.com", "mailto:a@b.c", "#top", "/x", "img.png", "../a"]) expect(safeUrl(u), u).toBe(true);
    for (const u of ["javascript:x", "vbscript:x", "data:x", "file:///c", "//evil.com"]) expect(safeUrl(u), u).toBe(false);
  });
});
