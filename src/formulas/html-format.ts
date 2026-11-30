// HTML beautifier and minifier. Pure string work: the input is tokenized by
// hand and never handed to the browser's parser, so nothing in it is run,
// loaded or rendered.
//
// What it handles:
// - void elements (<br>, <img>, ...) and self-closing tags (<path />)
// - inline elements kept on one line with their text; block elements on
//   their own lines
// - <pre>, <textarea>, <script> and <style> contents kept byte for byte
// - comments, <!DOCTYPE>, CDATA sections and <?...?> instructions
// - ">" inside quoted attribute values
// - optional end tags (<li>, <p>, <td> ...): an element the source did not
//   close is not given a closing tag
// - stray closing tags are kept where they are and reported

export type HtmlIndent = "2" | "4" | "tab";

export const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr", "keygen", "command", "basefont", "frame"]);

/** Elements whose contents are kept exactly as written. */
export const RAW = new Set(["pre", "textarea", "script", "style"]);

/** Phrasing (inline) elements: laid out on the same line as surrounding text. */
export const INLINE = new Set([
  "a", "abbr", "acronym", "b", "bdi", "bdo", "big", "br", "button", "cite", "code", "data", "del", "dfn", "em", "font",
  "i", "img", "input", "ins", "kbd", "label", "mark", "meter", "output", "progress", "q", "s", "samp", "select",
  "small", "span", "strike", "strong", "sub", "sup", "textarea", "time", "tt", "u", "var", "wbr",
]);

/** Opening the key closes an open element listed in its value (HTML's optional end tags). */
const AUTO_CLOSE: Record<string, string[]> = {
  li: ["li"],
  dt: ["dt", "dd"],
  dd: ["dt", "dd"],
  option: ["option"],
  optgroup: ["option", "optgroup"],
  tr: ["tr", "td", "th"],
  td: ["td", "th"],
  th: ["td", "th"],
  thead: ["tbody", "tfoot", "tr", "td", "th"],
  tbody: ["thead", "tbody", "tfoot", "tr", "td", "th"],
  tfoot: ["thead", "tbody", "tr", "td", "th"],
};
const CLOSES_P = new Set([
  "address", "article", "aside", "blockquote", "details", "div", "dl", "fieldset", "figcaption", "figure", "footer", "form",
  "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "main", "menu", "nav", "ol", "p", "pre", "section", "table", "ul",
]);

/* ---------------------------------------------------------------- Tokens */

export type Token =
  | { kind: "text"; text: string }
  | { kind: "comment"; text: string }
  /** <!DOCTYPE>, <![CDATA[...]]>, <?xml ...?>: kept verbatim. */
  | { kind: "decl"; text: string }
  | { kind: "open"; name: string; tag: string; selfClosing: boolean }
  | { kind: "close"; name: string; tag: string }
  /** The verbatim contents of a raw element. */
  | { kind: "raw"; text: string };

/**
 * Index just past the ">" that ends the tag starting at `i` ("<"), skipping
 * ">" inside quoted attribute values. A quote only opens a value after "=",
 * so an apostrophe in an unquoted value does not swallow the rest of the
 * page. Returns -1 if the tag never ends.
 */
function tagEnd(s: string, i: number): number {
  let quote = "";
  let afterEq = false;
  for (let j = i + 1; j < s.length; j++) {
    const c = s[j];
    if (quote) {
      if (c === quote) quote = "";
      continue;
    }
    if (c === ">") return j + 1;
    if ((c === '"' || c === "'") && afterEq) {
      quote = c;
      afterEq = false;
      continue;
    }
    if (c === "=") afterEq = true;
    else if (!/\s/.test(c)) afterEq = false;
  }
  return -1;
}

/** Collapse whitespace outside quoted values: `<div\n  class="a" >` becomes `<div class="a">`. */
export function normalizeTag(tag: string): string {
  let out = "";
  let quote = "";
  let space = false;
  let afterEq = false;
  for (let j = 0; j < tag.length; j++) {
    const c = tag[j];
    if (quote) {
      out += c;
      if (c === quote) quote = "";
      continue;
    }
    if (/\s/.test(c)) {
      space = true;
      continue;
    }
    if (space) {
      // No space before ">", "/>", "=" or after "=".
      const prev = out[out.length - 1];
      if (c !== ">" && c !== "=" && prev !== "=" && !(c === "/" && tag[j + 1] === ">")) out += " ";
      space = false;
    }
    if ((c === '"' || c === "'") && afterEq) quote = c;
    afterEq = c === "=";
    out += c;
  }
  // "<br/>" reads better as "<br />".
  return out.replace(/([^\s/])\/>$/, "$1 />");
}

export function tokenize(s: string): Token[] {
  const tokens: Token[] = [];
  let text = "";
  const flush = () => {
    if (text) tokens.push({ kind: "text", text });
    text = "";
  };
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c !== "<") {
      text += c;
      i++;
      continue;
    }
    const rest = s.slice(i, i + 9);
    if (rest.startsWith("<!--")) {
      const end = s.indexOf("-->", i + 4);
      const stop = end < 0 ? s.length : end + 3;
      flush();
      tokens.push({ kind: "comment", text: s.slice(i, stop) });
      i = stop;
      continue;
    }
    if (rest.toUpperCase().startsWith("<![CDATA[")) {
      const end = s.indexOf("]]>", i + 9);
      const stop = end < 0 ? s.length : end + 3;
      flush();
      tokens.push({ kind: "decl", text: s.slice(i, stop) });
      i = stop;
      continue;
    }
    if (rest.startsWith("<!") || rest.startsWith("<?")) {
      const end = s.indexOf(">", i + 2);
      const stop = end < 0 ? s.length : end + 1;
      flush();
      tokens.push({ kind: "decl", text: s.slice(i, stop).replace(/\s+/g, " ") });
      i = stop;
      continue;
    }
    const m = /^<(\/?)([A-Za-z][A-Za-z0-9:._-]*)/.exec(s.slice(i, i + 64));
    const end = m ? tagEnd(s, i) : -1;
    if (!m || end < 0) {
      // "a < b", or a tag cut off at the end of the input: plain text.
      text += c;
      i++;
      continue;
    }
    flush();
    const tag = normalizeTag(s.slice(i, end));
    const name = m[2].toLowerCase();
    if (m[1]) tokens.push({ kind: "close", name, tag });
    else {
      const selfClosing = /\/>$/.test(tag);
      tokens.push({ kind: "open", name, tag, selfClosing });
      if (RAW.has(name) && !selfClosing) {
        const re = new RegExp("</" + name + "(?=[\\s/>])", "i");
        const found = re.exec(s.slice(end));
        const stop = found ? end + found.index : s.length;
        if (stop > end) tokens.push({ kind: "raw", text: s.slice(end, stop) });
        i = stop;
        continue;
      }
    }
    i = end;
  }
  flush();
  return tokens;
}

/* ------------------------------------------------------------------ Tree */

export type HtmlNode =
  | { kind: "text"; text: string }
  | { kind: "comment"; text: string }
  | { kind: "decl"; text: string }
  | { kind: "raw"; text: string }
  /** A closing tag with no matching open element. */
  | { kind: "stray"; tag: string }
  | { kind: "element"; name: string; tag: string; children: HtmlNode[]; closeTag: string | null; leaf: boolean };

type El = Extract<HtmlNode, { kind: "element" }>;

export type HtmlTree = { children: HtmlNode[]; stray: string[]; unclosed: string[] };

export function parseHtml(s: string): HtmlTree {
  const root: El = { kind: "element", name: "#root", tag: "", children: [], closeTag: null, leaf: false };
  const stack: El[] = [root];
  const stray: string[] = [];
  const unclosed: string[] = [];
  const top = () => stack[stack.length - 1];
  for (const t of tokenize(s)) {
    if (t.kind === "open") {
      const closes = AUTO_CLOSE[t.name];
      while (stack.length > 1 && ((closes && closes.includes(top().name)) || (top().name === "p" && CLOSES_P.has(t.name)))) stack.pop();
      const leaf = t.selfClosing || VOID.has(t.name);
      const el: El = { kind: "element", name: t.name, tag: t.tag, children: [], closeTag: null, leaf };
      top().children.push(el);
      if (!leaf) stack.push(el);
    } else if (t.kind === "close") {
      let k = stack.length - 1;
      while (k > 0 && stack[k].name !== t.name) k--;
      if (k === 0) {
        if (!VOID.has(t.name)) stray.push(t.tag);
        top().children.push({ kind: "stray", tag: t.tag });
        continue;
      }
      // Elements between are left unclosed, as in the source.
      for (let j = stack.length - 1; j > k; j--) if (!AUTO_CLOSE[stack[j].name] && stack[j].name !== "p") unclosed.push(stack[j].name);
      stack[k].closeTag = t.tag;
      stack.length = k;
    } else top().children.push(t);
  }
  for (let j = stack.length - 1; j > 0; j--) if (!AUTO_CLOSE[stack[j].name] && stack[j].name !== "p" && !["html", "head", "body"].includes(stack[j].name)) unclosed.push(stack[j].name);
  return { children: root.children, stray, unclosed };
}

/* ------------------------------------------------------------- Beautify */

/** A node laid out as its own line (or lines) rather than inside a line of text. */
function isBlock(n: HtmlNode): boolean {
  if (n.kind === "comment" || n.kind === "decl" || n.kind === "stray") return true;
  if (n.kind !== "element") return false;
  if (!INLINE.has(n.name)) return true;
  return n.children.some(isBlock);
}

const collapse = (t: string) => t.replace(/\s+/g, " ");

/** An inline node as one string; text whitespace collapsed, raw text verbatim. */
function inlineString(n: HtmlNode): string {
  switch (n.kind) {
    case "text":
      return collapse(n.text);
    case "raw":
      return n.text;
    case "comment":
    case "decl":
      return n.text;
    case "stray":
      return n.tag;
    case "element":
      return n.tag + (n.leaf ? "" : n.children.map(inlineString).join("") + (n.closeTag ?? ""));
  }
}

function beautifyNodes(nodes: HtmlNode[], depth: number, unit: string, lines: string[]) {
  const pad = unit.repeat(depth);
  let run: HtmlNode[] = [];
  const flushRun = () => {
    const line = run.map(inlineString).join("").trim();
    if (line) lines.push(pad + line);
    run = [];
  };
  for (const n of nodes) {
    if (!isBlock(n)) {
      run.push(n);
      // A line break in the markup reads best as a line break in the source.
      if (n.kind === "element" && n.name === "br") flushRun();
      continue;
    }
    flushRun();
    if (n.kind !== "element") {
      lines.push(pad + (n.kind === "stray" ? n.tag : n.text));
      continue;
    }
    if (n.leaf) {
      lines.push(pad + n.tag);
      continue;
    }
    const close = n.closeTag ?? "";
    if (RAW.has(n.name)) {
      // Contents byte for byte; only the opening tag is indented.
      lines.push(pad + n.tag + n.children.map(inlineString).join("") + close);
      continue;
    }
    if (!n.children.some(isBlock)) {
      lines.push(pad + n.tag + n.children.map(inlineString).join("").trim() + close);
      continue;
    }
    lines.push(pad + n.tag);
    beautifyNodes(n.children, depth + 1, unit, lines);
    if (close) lines.push(pad + close);
  }
  flushRun();
}

export function beautifyHtml(input: string, indent: HtmlIndent = "2"): string {
  const unit = indent === "tab" ? "\t" : indent === "4" ? "    " : "  ";
  const lines: string[] = [];
  beautifyNodes(parseHtml(input).children, 0, unit, lines);
  return lines.join("\n");
}

/* --------------------------------------------------------------- Minify */

/** Conditional comments (<!--[if IE]>) still do something, so they stay. */
const keepComment = (t: string) => /^<!--\[if|^<!--<!\[endif|^<!--\s*\[endif/i.test(t);

function minifyNodes(nodes: HtmlNode[], blockParent: boolean): string {
  const kept = nodes.filter((n) => n.kind !== "comment" || keepComment(n.text));
  let out = "";
  kept.forEach((n, i) => {
    if (n.kind === "text") {
      let t = collapse(n.text);
      const prev = kept[i - 1],
        next = kept[i + 1];
      // Whitespace beside a block element (or at the edge of one) does not render.
      if (prev ? isBlock(prev) : blockParent) t = t.replace(/^ /, "");
      if (next ? isBlock(next) : blockParent) t = t.replace(/ $/, "");
      out += t;
    } else if (n.kind === "element") {
      if (n.leaf) out += n.tag;
      else if (RAW.has(n.name)) out += n.tag + n.children.map(inlineString).join("") + (n.closeTag ?? "");
      else out += n.tag + minifyNodes(n.children, !INLINE.has(n.name)) + (n.closeTag ?? "");
    } else out += n.kind === "stray" ? n.tag : n.text;
  });
  return out;
}

export function minifyHtml(input: string): string {
  return minifyNodes(parseHtml(input).children, true).trim();
}

/* ----------------------------------------------------------------- Tool */

export type HtmlMode = "beautify" | "minify";

export type HtmlResult = { out: string; stray: string[]; unclosed: string[]; inBytes: number; outBytes: number };

const bytes = (s: string) => new TextEncoder().encode(s).length;

export function formatHtml(input: string, mode: HtmlMode, indent: HtmlIndent = "2"): HtmlResult {
  if (!input.trim()) return { out: "", stray: [], unclosed: [], inBytes: 0, outBytes: 0 };
  const { stray, unclosed } = parseHtml(input);
  const out = mode === "minify" ? minifyHtml(input) : beautifyHtml(input, indent);
  return { out, stray, unclosed, inBytes: bytes(input), outBytes: bytes(out) };
}
