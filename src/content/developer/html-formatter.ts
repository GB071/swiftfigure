import type { ToolContent } from "@/site/types";

/** Show code in a formula box: escaped, line breaks and indentation kept. */
const code = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .split("\n")
    .map((l) => l.replace(/^ +/, (m) => "&nbsp;".repeat(m.length)))
    .join("<br>");

// Examples below are output of tools/figures/html-formatter.mts.
const content: ToolContent = {
  h1: "HTML Formatter",
  intro: "Beautify messy HTML with clean indentation, or minify it to one compact line. Runs entirely in your browser.",
  title: "HTML Formatter - Beautify or Minify HTML Online",
  ogTitle: "HTML Formatter - Beautify or Minify HTML",
  description: "Free HTML formatter and beautifier. Indent HTML with 2 spaces, 4 spaces or tabs, or minify it. Keeps pre, script and style contents exactly as written.",
  keywords: "HTML formatter, HTML beautifier, format HTML online, HTML minifier, pretty print HTML, indent HTML, minify HTML",
  features: "Beautify with 2 spaces, 4 spaces or tabs; minify; preserves pre, textarea, script and style; reports stray and unclosed tags; download as .html",
  appCategory: "DeveloperApplication",
  howto: [
    { name: "Paste your HTML", text: "Drop a snippet or a whole page into the input box. The output updates as you type." },
    { name: "Choose Beautify or Minify", text: "Beautify indents the markup for reading; Minify strips comments and the whitespace that does not render." },
    { name: "Pick an indent", text: "When beautifying, choose 2 spaces, 4 spaces or a tab to match your project's style." },
    { name: "Copy or download", text: "Copy the result, or download it as an .html file. Check any warning about stray or unclosed tags." },
  ],
  body: [
    { h2: "What the formatter does", id: "what" },
    {
      lead: "HTML copied from a CMS, an email builder or a minified production page usually arrives as one long line or with indentation that no longer matches the structure. This tool rewrites it so each block element sits on its own line, indented by its depth, while text and inline tags stay together on readable lines.",
    },
    {
      p: "It works the other way too. Minify removes comments and the whitespace between block elements, which is useful for email templates, embedded snippets and anywhere a few hundred bytes matter. Both modes leave your content and attributes untouched: only whitespace and comments change.",
    },
    {
      takeaways: [
        "Beautify puts block elements on their own lines and keeps inline elements with their text.",
        "Minify removes comments and the whitespace that browsers do not render, but keeps a single space where it matters.",
        "&lt;pre&gt;, &lt;textarea&gt;, &lt;script&gt; and &lt;style&gt; contents are never changed.",
        "The formatter never adds closing tags you did not write; it warns about stray and unclosed tags instead.",
        "Your HTML is treated as text only. It is not rendered, run or uploaded.",
      ],
    },
    { h2: "A worked example", id: "example" },
    { p: "Here is a compressed fragment of the kind you might copy from a page source. It has a list with optional closing tags left out, a line break and a preformatted block:" },
    {
      formula: code(
        '<div class="card"><h2>Plans</h2><p>Pick a plan.   <a href="/pricing">See <b>all</b> prices</a></p><ul><li>Basic<li>Pro</ul><br><pre>  keep\n    spacing</pre></div>',
      ),
    },
    { p: "Beautified with a 2-space indent, the tool gives:" },
    {
      formula: code('<div class="card">\n  <h2>Plans</h2>\n  <p>Pick a plan. <a href="/pricing">See <b>all</b> prices</a></p>\n  <ul>\n    <li>Basic\n    <li>Pro\n  </ul>\n  <br>\n  <pre>  keep\n    spacing</pre>\n</div>'),
    },
    {
      p: "Three details are worth noticing. The run of spaces after \"Pick a plan.\" collapsed to one, because browsers render any run of whitespace as a single space anyway. The link and the bold text stayed on the paragraph's line, because splitting inline elements across lines can add visible spaces. And the &lt;pre&gt; block kept its own spacing, because inside &lt;pre&gt; whitespace is the content.",
    },
    {
      p: "The &lt;li&gt; elements had no closing tags in the input, which HTML allows. The formatter recognizes that a new &lt;li&gt; ends the previous one and indents them as siblings, but it does not invent &lt;/li&gt; tags that were not there.",
    },
    { h2: "How whitespace and inline elements are handled", id: "whitespace" },
    {
      p: "The hard part of formatting HTML is that whitespace is sometimes meaningful. Between two block elements, such as a &lt;/p&gt; and the next &lt;p&gt;, line breaks and indentation make no visible difference. Between two inline elements they do: a space between two links shows on the page, and no space means the words run together.",
    },
    { p: "Minifying shows the rule clearly. These two paragraphs render differently, and the minifier keeps the difference:" },
    {
      table: {
        head: ["Input", "Minified output"],
        rows: [
          ["&lt;p&gt; (newline) &lt;b&gt;one&lt;/b&gt; (newline) &lt;i&gt;two&lt;/i&gt; (newline) &lt;/p&gt;", "&lt;p&gt;&lt;b&gt;one&lt;/b&gt; &lt;i&gt;two&lt;/i&gt;&lt;/p&gt;"],
          ["&lt;p&gt;&lt;b&gt;one&lt;/b&gt;&lt;i&gt;two&lt;/i&gt;&lt;/p&gt;", "&lt;p&gt;&lt;b&gt;one&lt;/b&gt;&lt;i&gt;two&lt;/i&gt;&lt;/p&gt;"],
        ],
        note: "The first paragraph shows \"one two\"; the second shows \"onetwo\". The line breaks in the first are reduced to one space rather than removed.",
      },
    },
    {
      p: "The formatter treats these elements as inline: a, abbr, b, bdi, bdo, br, button, cite, code, data, del, dfn, em, i, img, input, ins, kbd, label, mark, meter, output, progress, q, s, samp, select, small, span, strong, sub, sup, textarea, time, u, var and wbr, plus a few obsolete ones such as font and tt. Everything else, including div, p, the headings, lists, tables, forms and the HTML5 sectioning elements, is laid out as a block. An inline element that contains a block, such as a link wrapped around a whole card, is laid out as a block too.",
    },
    { h2: "What is kept exactly as written", id: "preserved" },
    {
      ul: [
        "<strong>&lt;pre&gt; and &lt;textarea&gt;</strong>: whitespace inside them is displayed, so re-indenting would change the page.",
        "<strong>&lt;script&gt; and &lt;style&gt;</strong>: their contents are JavaScript and CSS, not HTML. A &lt;div&gt; inside a script string is just text, and the formatter looks only for the matching &lt;/script&gt; or &lt;/style&gt;. To tidy the code itself, use a dedicated CSS or JavaScript tool.",
        "<strong>Attributes</strong>: values are untouched, including a &gt; inside quotes such as title=\"a &gt; b\". Extra spaces and line breaks between attributes are reduced to one space.",
        "<strong>Comments, the doctype and CDATA sections</strong>: kept verbatim when beautifying. Minify removes ordinary comments but keeps old Internet Explorer conditional comments, which still change behavior in some email clients.",
        "<strong>Tag and attribute case</strong>: an uppercase &lt;DIV&gt; stays uppercase. Only whitespace changes.",
      ],
    },
    { h2: "How much minifying saves", id: "savings" },
    {
      p: "On hand-written, indented HTML the saving comes mostly from indentation and newlines. A small 14-line page with a comment, indented two spaces per level, goes from 264 bytes to 188 bytes when minified, a 28.8% reduction. Pages with deep nesting, generous indentation or many comments save more; pages that are mostly text save less.",
    },
    {
      callout:
        "If your server already sends pages with gzip or Brotli compression, minifying HTML usually saves far less on the wire than these raw figures suggest, because repeated whitespace compresses very well. It still helps for HTML embedded in JavaScript, email templates and anywhere compression is not applied.",
    },
    { h2: "Stray and unclosed tags", id: "errors" },
    {
      p: "Browsers are forgiving: they repair broken markup silently, which is why mistakes survive for years. The formatter is deliberately not a repair tool. If it meets a closing tag with no matching opening tag, it leaves it where it is and lists it. If an element is never closed, it reports that too, instead of guessing where the closing tag belongs. For &lt;div&gt;&lt;span&gt;Note&lt;/div&gt;&lt;/p&gt; it reports the stray &lt;/p&gt; and the unclosed &lt;span&gt;.",
    },
    {
      p: "Elements whose closing tags HTML makes optional, such as li, p, td, tr, dt, dd and option, are not reported when they are left open, because that is valid HTML.",
    },
    {
      callout:
        "<strong>Everything runs in your browser.</strong> The formatter reads your HTML as plain text. It never renders it, runs its scripts or loads its images, and nothing is uploaded.",
    },
  ],
  faq: [
    {
      q: "Does formatting HTML change how the page looks?",
      a: "Almost never. The formatter only changes whitespace between tags and collapses runs of spaces in text, which browsers already display as one space. It keeps inline elements on the same line so no visible spaces appear or disappear, and it leaves pre, textarea, script and style contents untouched. The one case to check is CSS that uses white-space: pre on an ordinary element, since the browser would then show the new line breaks.",
    },
    {
      q: "Why are some tags kept on one line?",
      a: "Inline elements such as a, b, span and code sit on the same line as their surrounding text. Putting them on separate lines can add a visible space between words, so they stay together. Block elements such as div, p and ul get their own lines.",
    },
    {
      q: "Will it fix broken HTML?",
      a: "No. It reports closing tags that have no matching opening tag and elements that are never closed, but it does not add or remove tags. Guessing where a missing tag belongs can make things worse, so the fix is left to you.",
    },
    {
      q: "Does it format the JavaScript and CSS inside the page?",
      a: "No. Script and style contents are kept exactly as written, so code that relies on its own formatting is never broken. Use a dedicated JavaScript or CSS tool for those.",
    },
    {
      q: "Should I use 2 spaces, 4 spaces or tabs?",
      a: "Use whatever your project already uses. Two spaces is common for HTML because markup nests deeply and lines get long quickly. Tabs let each person set their own display width. Consistency matters more than the choice.",
    },
    {
      q: "What does minifying remove?",
      a: "Comments (except old conditional comments), whitespace between block elements, whitespace at the start and end of block elements, and extra spaces in text and inside tags. A single space between inline elements is kept because it is visible.",
    },
    {
      q: "Is minified HTML bad for SEO?",
      a: "No. Search engines read the same content and links either way. Minifying makes the file smaller, which can help load time slightly, but it has no direct effect on rankings.",
    },
    {
      q: "Is my HTML uploaded anywhere?",
      a: "No. Formatting happens in your browser. The HTML is treated as text: it is not rendered, its scripts are not run and its images are not loaded.",
    },
    {
      q: "Why does a link with a div inside it get its own lines?",
      a: "An inline element that contains block elements, such as a link wrapped around a whole card, behaves like a block in the layout, so the formatter indents it and its children as a block.",
    },
  ],
  related: ["developer/css-minifier", "developer/js-minifier", "developer/xml-formatter", "developer/json-formatter", "text/html-text", "text/markdown-html", "developer/meta-tag-generator", "seo/schema-markup-generator"],
};

export default content;
