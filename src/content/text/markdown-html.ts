// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Markdown to HTML Converter",
  "intro": "Convert Markdown to HTML, with a live preview of the result.",
  "title": "Markdown to HTML Converter with Live Preview",
  "ogTitle": "Markdown to HTML Converter with Live Preview",
  "description": "Free Markdown to HTML converter with a live preview. CommonMark and GitHub tables, task lists and code turn into clean, safe HTML in your browser.",
  "keywords": "markdown to html, markdown converter, md to html, markdown preview, markdown editor",
  "features": "Markdown to HTML following CommonMark and GitHub Flavored Markdown (tables, task lists, strikethrough, autolinks), live preview",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your Markdown",
      "text": "Enter or paste the Markdown you want to convert."
    },
    {
      "name": "Choose a view",
      "text": "See the HTML code, or switch to the live preview of the rendered result."
    },
    {
      "name": "Copy or preview",
      "text": "The converted output and a live preview appear immediately."
    }
  ],
  "body": [
    {
      "h2": "What is Markdown?",
      "id": "what"
    },
    {
      "lead": "Markdown is a lightweight markup language created by John Gruber in 2004. Its guiding principle is that the source should be readable as plain text - you can understand a Markdown document without rendering it, which is not true of HTML."
    },
    {
      "p": "It has become the default format for technical writing: README files, documentation sites, static blogs, GitHub issues, Discord and Slack messages, and most note-taking applications all use some form of it."
    },
    {
      "takeaways": [
        "Markdown converts to HTML; it is a shorthand, not a replacement.",
        "The original spec was loose, so CommonMark was created to standardize it.",
        "GitHub Flavored Markdown adds tables, strikethrough and task lists.",
        "Raw HTML is valid in most Markdown renderers; this converter shows it as text, for safety.",
        "Different renderers produce different output for the same ambiguous source."
      ]
    },
    {
      "h2": "Markdown syntax reference",
      "id": "syntax"
    },
    {
      "table": {
        "head": [
          "Element",
          "Markdown",
          "HTML output"
        ],
        "rows": [
          [
            "Heading 1",
            "# Title",
            "&lt;h1&gt;Title&lt;/h1&gt;"
          ],
          [
            "Heading 2",
            "## Subtitle",
            "&lt;h2&gt;Subtitle&lt;/h2&gt;"
          ],
          [
            "Bold",
            "**text**",
            "&lt;strong&gt;text&lt;/strong&gt;"
          ],
          [
            "Italic",
            "*text*",
            "&lt;em&gt;text&lt;/em&gt;"
          ],
          [
            "Bold italic",
            "***text***",
            "&lt;em&gt;&lt;strong&gt;text&lt;/strong&gt;&lt;/em&gt;"
          ],
          [
            "Link",
            "[text](url)",
            "&lt;a href=\"url\"&gt;text&lt;/a&gt;"
          ],
          [
            "Image",
            "![alt](src)",
            "&lt;img src=\"src\" alt=\"alt\"&gt;"
          ],
          [
            "Inline code",
            "`code`",
            "&lt;code&gt;code&lt;/code&gt;"
          ],
          [
            "Code block",
            "```lang ... ```",
            "&lt;pre&gt;&lt;code&gt;...&lt;/code&gt;&lt;/pre&gt;"
          ],
          [
            "Blockquote",
            "&gt; quoted",
            "&lt;blockquote&gt;quoted&lt;/blockquote&gt;"
          ],
          [
            "Bullet list",
            "- item",
            "&lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;"
          ],
          [
            "Numbered list",
            "1. item",
            "&lt;ol&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ol&gt;"
          ],
          [
            "Horizontal rule",
            "---",
            "&lt;hr&gt;"
          ],
          [
            "Line break",
            "Two trailing spaces",
            "&lt;br&gt;"
          ]
        ]
      }
    },
    {
      "h2": "GitHub Flavored Markdown extras",
      "id": "gfm"
    },
    {
      "table": {
        "head": [
          "Element",
          "Syntax"
        ],
        "rows": [
          [
            "Table",
            "| A | B |<br>| --- | --- |<br>| 1 | 2 |"
          ],
          [
            "Strikethrough",
            "~~deleted~~"
          ],
          [
            "Task list",
            "- [x] done<br>- [ ] to do"
          ],
          [
            "Autolink",
            "https://example.com becomes clickable"
          ],
          [
            "Fenced code with language",
            "```js for syntax highlighting"
          ],
          [
            "Footnote",
            "Text[^1] with [^1]: the note below"
          ]
        ],
        "note": "These are extensions, not part of the original Markdown or of CommonMark. Support varies by renderer, so check before relying on them outside GitHub. This converter follows CommonMark and supports these GitHub extras: tables, task lists, strikethrough and automatic links. Footnotes are not converted. As in CommonMark, a single line break inside a paragraph is a soft wrap; end the line with two spaces or a backslash for a &lt;br&gt;."
      }
    },
    {
      "h2": "Why renderers disagree",
      "id": "flavours"
    },
    {
      "p": "Gruber's original specification was written informally and left many cases undefined, which meant different implementations produced different HTML from the same source. CommonMark was created specifically to fix this with a rigorous specification and a comprehensive test suite."
    },
    {
      "table": {
        "head": [
          "Flavor",
          "Basis",
          "Notable additions"
        ],
        "rows": [
          [
            "Original Markdown",
            "Gruber, 2004",
            "The base syntax; ambiguous in places"
          ],
          [
            "CommonMark",
            "Standardized spec",
            "Precise rules, no new syntax"
          ],
          [
            "GitHub Flavored",
            "CommonMark",
            "Tables, task lists, strikethrough, autolinks"
          ],
          [
            "MultiMarkdown",
            "Original",
            "Footnotes, citations, metadata"
          ],
          [
            "Markdown Extra",
            "Original",
            "Tables, definition lists, attributes"
          ]
        ]
      }
    },
    {
      "callout": "<strong>The classic ambiguity.</strong> Does `*a*b*` produce emphasized \"a\" followed by \"b*\", or something else? The original spec did not say, and implementations differed. CommonMark defines an answer for every such case, which is why it is the sensible base for any new tool."
    },
    {
      "h2": "Practical tips",
      "id": "tips"
    },
    {
      "ul": [
        "<strong>Leave a blank line between blocks.</strong> Most Markdown confusion comes from missing blank lines around lists, headings and code fences.",
        "<strong>Use `-` consistently for bullets.</strong> Mixing `-`, `*` and `+` can create separate lists unintentionally.",
        "<strong>Indent nested lists by two or four spaces</strong> and stay consistent - inconsistent indentation is the most common list bug.",
        "<strong>Use fenced code blocks with a language tag</strong> rather than four-space indentation; they are clearer and enable highlighting.",
        "<strong>Escape literal asterisks and underscores</strong> with a backslash when you mean the character rather than emphasis.",
        "<strong>Raw HTML is allowed</strong> by most renderers for anything Markdown cannot express, though some strip it for security. This converter escapes it, so tags you type appear as text."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is Markdown?",
      "a": "A lightweight markup language created by John Gruber in 2004, designed so the source reads naturally as plain text. It converts to HTML and has become the standard for README files, documentation, static blogs and most note-taking applications."
    },
    {
      "q": "How do I convert Markdown to HTML?",
      "a": "Paste your Markdown into the tool and choose the Markdown to HTML direction. The converted markup appears immediately alongside a live preview showing how it will render."
    },
    {
      "q": "Can I convert HTML back to Markdown?",
      "a": "Not with this tool, which converts in one direction only. HTML to Markdown is imperfect by nature anyway: HTML can express things Markdown cannot - arbitrary attributes, nested inline styles, custom elements - so complex markup either stays as raw HTML or loses detail. To get plain text out of HTML, use the HTML to text converter."
    },
    {
      "q": "What is CommonMark?",
      "a": "A rigorous specification of Markdown created because Gruber's original description left many cases undefined, causing different renderers to produce different output from identical source. CommonMark defines precise rules and ships a comprehensive test suite."
    },
    {
      "q": "What is GitHub Flavored Markdown?",
      "a": "GitHub's extension of CommonMark, adding tables, task lists, strikethrough, automatic linking of bare URLs and fenced code blocks with language tags. These are extensions, so support varies outside GitHub."
    },
    {
      "q": "How do I create a table in Markdown?",
      "a": "Use pipes to separate columns and a row of dashes to separate the header from the body. Tables are a GitHub Flavored Markdown extension rather than part of the original syntax, so they will not render in every Markdown processor."
    },
    {
      "q": "Can I use HTML inside Markdown?",
      "a": "In most renderers, yes: raw HTML is the usual escape hatch for anything the syntax cannot express. Some renderers strip it for security, particularly for untrusted user content, and this converter is one of them: it escapes raw HTML so it shows as text, refuses javascript: and data: links, and cleans the preview so only plain formatting is drawn. That way Markdown pasted from an unknown source cannot run code in your browser."
    },
    {
      "q": "How do I force a line break in Markdown?",
      "a": "End the line with two spaces, or use a backslash at the end of the line in CommonMark. A single newline without either is treated as a soft wrap and joins the lines into one paragraph, which surprises people regularly."
    }
  ],
  "related": [
    "text/html-text",
    "text/case-converter",
    "text/remove-extra-spaces",
    "text/word-counter",
    "text/character-counter",
    "text/lorem-ipsum",
    "text/slug-generator",
    "text/title-case"
  ]
};

export default content;
