// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "CSS Minifier & Beautifier",
  "intro": "Paste CSS and minify for production, or beautify minified CSS with proper indentation.",
  "title": "CSS Minifier &amp; Beautifier - Compress Stylesheets",
  "ogTitle": "CSS Minifier &amp; Beautifier",
  "description": "Free CSS minifier and beautifier using csso: shorter colors and values, merged rules, no comments or whitespace, or reformat minified CSS.",
  "keywords": "CSS minifier, minify CSS, CSS compressor, CSS beautifier, format CSS, optimize CSS",
  "features": "Minification and beautification, comment stripping, size comparison",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your CSS",
      "text": "Drop in the stylesheet you want to process."
    },
    {
      "name": "Choose minify or beautify",
      "text": "Compress for production, or expand for readability."
    },
    {
      "name": "Copy the result",
      "text": "The processed CSS is ready to use."
    }
  ],
  "body": [
    {
      "h2": "What minification does",
      "id": "what"
    },
    {
      "lead": "Minifying CSS removes everything a browser does not need: comments, indentation, line breaks, the space after a colon, the final semicolon in a block. The result is functionally identical and considerably smaller."
    },
    {
      "p": "Typical savings are 20-40% before compression. That is worth having, though as the section on gzip below explains, the benefit is smaller than the raw numbers suggest once transport compression is in play."
    },
    {
      "takeaways": [
        "Minification removes whitespace and comments without changing behavior.",
        "Expect 20-40% size reduction before compression.",
        "Gzip and Brotli already compress whitespace well, so the incremental gain is modest.",
        "The bigger win is usually removing unused CSS, not compressing what you ship.",
        "Always keep the readable source; minified CSS is a build output."
      ]
    },
    {
      "h2": "What gets removed",
      "id": "operations"
    },
    {
      "table": {
        "head": [
          "Operation",
          "Before",
          "After",
          "This tool"
        ],
        "rows": [
          [
            "Strip comments",
            "/* header styles */",
            "(removed)",
            "Yes"
          ],
          [
            "Remove whitespace",
            "color: red;",
            "color:red;",
            "Yes"
          ],
          [
            "Remove the last semicolon",
            "{color:red;}",
            "{color:red}",
            "Yes"
          ],
          [
            "Collapse line breaks",
            "Multiple lines",
            "One line",
            "Yes"
          ],
          [
            "Shorten hex colors",
            "#FFFFFF",
            "#FFF",
            "Yes"
          ],
          [
            "Trim zero units",
            "0px",
            "0",
            "Yes"
          ],
          [
            "Drop leading zeros",
            "0.5em",
            ".5em",
            "Yes"
          ]
        ],
        "note": "This tool uses csso, which also merges rules with the same declarations (.a{color:red}.b{color:red} becomes .a,.b{color:red}). It keeps quoted strings exactly as written, the spaces calc() needs around + and -, and the space in selectors such as div :first-child."
      }
    },
    {
      "h2": "Minification versus compression",
      "id": "gzip"
    },
    {
      "p": "This is the part most people misjudge. Gzip and Brotli are extremely good at compressing repetitive text, and whitespace is about as repetitive as text gets. So minification and compression overlap substantially."
    },
    {
      "table": {
        "head": [
          "State",
          "Typical size",
          "Saving versus original"
        ],
        "rows": [
          [
            "Original CSS",
            "100 KB",
            "-"
          ],
          [
            "Minified",
            "~70 KB",
            "30%"
          ],
          [
            "Original + gzip",
            "~20 KB",
            "80%"
          ],
          [
            "Minified + gzip",
            "~17 KB",
            "83%"
          ],
          [
            "Minified + Brotli",
            "~15 KB",
            "85%"
          ]
        ],
        "note": "Illustrative figures. Minification on top of gzip typically adds only a few percentage points - worth doing, but not the dramatic win the standalone numbers imply."
      }
    },
    {
      "callout": "<strong>The bigger opportunity is usually unused CSS.</strong> Most sites ship a great deal of CSS that no page actually uses, particularly when a large framework is included wholesale. Removing unused rules routinely cuts a stylesheet by 80-90%, which dwarfs anything minification achieves. Tools that analyze your actual markup and strip what is never matched are where the real savings are."
    },
    {
      "h2": "Why CSS size matters for performance",
      "id": "performance"
    },
    {
      "ul": [
        "<strong>CSS is render-blocking.</strong> The browser will not paint until it has parsed the stylesheets in the head, so every kilobyte delays first paint directly.",
        "<strong>It delays Largest Contentful Paint,</strong> which is a Core Web Vital and a ranking factor.",
        "<strong>Parse time scales with size,</strong> and matters disproportionately on low-end mobile devices.",
        "<strong>Unused CSS still costs</strong> download, parse and memory even though it never matches anything."
      ]
    },
    {
      "h2": "A sensible CSS delivery strategy",
      "id": "strategy"
    },
    {
      "ol": [
        "<strong>Remove unused CSS</strong> first - the largest single win by a wide margin.",
        "<strong>Minify</strong> as part of the build, never by hand.",
        "<strong>Enable Brotli</strong> on the server, falling back to gzip.",
        "<strong>Inline critical CSS</strong> for above-the-fold content and load the rest asynchronously.",
        "<strong>Split by route</strong> so a page loads only the CSS it needs.",
        "<strong>Set long cache headers</strong> with a content hash in the filename.",
        "<strong>Preload the main stylesheet</strong> so the browser discovers it immediately."
      ]
    },
    {
      "h2": "Keep the readable source",
      "id": "workflow"
    },
    {
      "callout": "<strong>Minified CSS is a build artifact, not source code.</strong> Never edit it by hand and never commit it as the only copy. Keep your readable stylesheet in version control and generate the minified version during the build, so diffs stay reviewable and the next developer is not confronted with a single 70-kilobyte line.",
      "warn": true
    },
    {
      "p": "If you only have a minified file - inherited from an old project, say - beautifying it restores readable formatting. It cannot restore the comments, which are gone permanently."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What does minifying CSS do?",
      "a": "It removes everything the browser does not need - comments, indentation, line breaks, spaces around colons and braces, and the final semicolon in each block. This tool also shortens colors and values and merges duplicate rules. The stylesheet behaves identically; the sample on this page is 24.8% smaller."
    },
    {
      "q": "How much does minification actually save?",
      "a": "The sample on this page loses 24.8% of its raw size, but only a few extra percentage points once gzip or Brotli compression is applied, because those algorithms already compress whitespace very effectively. It is worth doing, but it is not the dominant factor."
    },
    {
      "q": "Is minified CSS slower to parse?",
      "a": "No, slightly faster if anything, since there is less text to read. The browser does not care about formatting - the parser treats whitespace as a separator and discards it either way."
    },
    {
      "q": "Should I minify CSS by hand?",
      "a": "No. Minification belongs in your build process, run automatically on every deployment. Keep the readable source in version control so diffs stay reviewable, and treat the minified file as a generated artifact."
    },
    {
      "q": "Can I recover the original CSS from a minified file?",
      "a": "You can restore the formatting by beautifying it, which makes it readable again. You cannot recover the comments - those are removed permanently, which is another reason to keep the original source."
    },
    {
      "q": "What gives a bigger performance win than minification?",
      "a": "Removing unused CSS, by a wide margin. Most sites ship rules no page ever matches, especially when a full framework is included. Stripping what is genuinely unused routinely cuts a stylesheet by 80 to 90 percent."
    },
    {
      "q": "Why does CSS size affect page speed so much?",
      "a": "Because CSS is render-blocking - the browser will not paint anything until it has parsed the stylesheets in the head. Every kilobyte directly delays first paint and Largest Contentful Paint, which is a Core Web Vital."
    },
    {
      "q": "What is critical CSS?",
      "a": "The minimum set of rules needed to render what is visible without scrolling. Inlining it in the head lets the browser paint immediately while the full stylesheet loads asynchronously, which improves perceived speed considerably."
    }
  ],
  "related": [
    "developer/js-minifier",
    "developer/color-picker",
    "developer/hex-rgb",
    "developer/meta-tag-generator",
    "developer/json-formatter",
    "developer/image-base64",
    "developer/regex-tester",
    "developer/html-formatter"
  ]
};

export default content;
