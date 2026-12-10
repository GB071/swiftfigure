// Markdown to HTML with marked (MIT, https://marked.js.org): CommonMark plus
// GitHub Flavored Markdown (tables, task lists, strikethrough, autolinks).
// Replaced a regex converter on 2026-12-10, which turned underscores inside
// words into italics and had no tables or nested lists.
//
// Kept from the old converter, as safety rules for HTML people paste into
// their own pages: raw HTML in the source is escaped so it shows as text,
// and javascript:, vbscript: and data: links are refused (data: images
// allowed). The preview adds a second layer (src/lib/safe-html.ts).
import { Marked, type Tokens } from "marked";
import { safeUrl } from "./text.ts";

const escText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s: string) => escText(s).replace(/"/g, "&quot;");

const md = new Marked({ gfm: true, breaks: false, async: false });
md.use({
  renderer: {
    html(token: Tokens.HTML | Tokens.Tag) {
      return escText(token.text);
    },
    link(token: Tokens.Link) {
      const text = this.parser.parseInline(token.tokens);
      const href = safeUrl(token.href);
      if (href === null) return text;
      return `<a href="${escAttr(href)}"${token.title ? ` title="${escAttr(token.title)}"` : ""}>${text}</a>`;
    },
    image(token: Tokens.Image) {
      const src = safeUrl(token.href, true);
      if (src === null) return escText(token.text);
      return `<img src="${escAttr(src)}" alt="${escAttr(token.text)}"${token.title ? ` title="${escAttr(token.title)}"` : ""}>`;
    },
  },
});

/** HTML for a Markdown source (CommonMark + GFM). */
export function markdownToHtml(source: string): string {
  return (md.parse(source) as string).trimEnd();
}
