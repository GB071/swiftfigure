// Allowlist sanitizer for HTML we draw straight into the page (the Markdown
// preview). The Markdown converter already escapes raw HTML and refuses
// javascript:/vbscript:/data: links; this is the second layer that used to be a
// sandboxed iframe. Some company browser policies and privacy extensions block
// sandboxed srcdoc frames, which left the preview blank (owner report, 2026-12-10).
//
// Anything not listed is dropped: unknown elements keep only their text, every
// attribute not listed is removed (so no on* handlers or style), and URLs must
// be http(s), mailto, an in-page #anchor or a relative path.

const TAGS = new Set([
  "a", "b", "blockquote", "br", "code", "del", "em", "h1", "h2", "h3", "h4", "h5", "h6",
  "hr", "i", "img", "input", "li", "ol", "p", "pre", "s", "strong", "table", "tbody", "td", "th",
  "thead", "tr", "ul",
]);
const DROP_WITH_CONTENT = new Set(["script", "style", "iframe", "object", "embed", "template", "noscript", "svg", "math"]);
// input is only the disabled checkbox of a GFM task list; any other input is dropped.
const ATTRS: Record<string, string[]> = { a: ["href", "title"], img: ["src", "alt", "title"], code: ["class"], th: ["align"], td: ["align"], ol: ["start"], input: ["type", "checked", "disabled"] };

export function safeUrl(url: string): boolean {
  const u = url.trim();
  if (u.startsWith("#") || u.startsWith("/") || u.startsWith("./") || u.startsWith("../")) return !u.startsWith("//");
  const m = /^([a-z][a-z0-9+.-]*):/i.exec(u);
  if (!m) return true; // relative path such as img.png
  return ["http", "https", "mailto"].includes(m[1].toLowerCase());
}

function clean(node: Node, doc: Document): void {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === 3) continue; // text
    if (child.nodeType !== 1) {
      child.remove(); // comments and the rest
      continue;
    }
    const el = child as Element;
    const tag = el.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag)) {
      el.remove();
      continue;
    }
    if (!TAGS.has(tag)) {
      clean(el, doc);
      el.replaceWith(...Array.from(el.childNodes));
      continue;
    }
    if (tag === "input" && el.getAttribute("type") !== "checkbox") {
      el.remove();
      continue;
    }
    if (tag === "input") el.setAttribute("disabled", "");
    const allowed = ATTRS[tag] ?? [];
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const keep =
        allowed.includes(name) &&
        (name === "href" || name === "src" ? safeUrl(attr.value) : true) &&
        (name !== "class" || /^language-[\w-]+$/.test(attr.value)) &&
        (name !== "start" || /^\d+$/.test(attr.value));
      if (!keep) el.removeAttribute(attr.name);
    }
    if (tag === "a" && el.hasAttribute("href")) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer nofollow");
    }
    clean(el, doc);
  }
}

/** Returns sanitized HTML. Needs a DOM (browser or jsdom); returns "" without one. */
export function sanitizeHtml(html: string, doc: Document | null = typeof document === "undefined" ? null : document): string {
  if (!doc) return "";
  const tpl = doc.createElement("template");
  tpl.innerHTML = html;
  clean(tpl.content, doc);
  const box = doc.createElement("div");
  box.appendChild(tpl.content.cloneNode(true));
  return box.innerHTML;
}
