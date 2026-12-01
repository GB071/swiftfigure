// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "HTML to Text Converter",
  "intro": "Strip HTML tags from any markup, or wrap plain text in basic HTML.",
  "title": "HTML to Text Converter - Strip Tags Both Ways",
  "ogTitle": "HTML to Text Converter - Strip Tags Both Ways",
  "description": "Free HTML to text converter. Strip HTML tags to get clean plain text, or wrap plain text in basic HTML markup, instantly in your browser.",
  "keywords": "html to text, strip html tags, remove html, text to html converter, html tag remover, plain text extractor",
  "features": "Strip tags to plain text, wrap text in HTML, entity decoding",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your content",
      "text": "Enter HTML to strip, or plain text to wrap."
    },
    {
      "name": "Choose a direction",
      "text": "HTML to text, or text to HTML."
    },
    {
      "name": "Copy the result",
      "text": "The converted output appears immediately."
    }
  ],
  "body": [
    {
      "h2": "Converting between HTML and plain text",
      "id": "what"
    },
    {
      "lead": "This tool works in both directions. Strip HTML to pull clean readable text out of markup, or wrap plain text in basic HTML paragraphs to get valid markup from a draft."
    },
    {
      "takeaways": [
        "Stripping tags leaves the text content and decodes HTML entities.",
        "Block-level elements become line breaks; inline elements do not.",
        "Script and style contents are removed entirely, not converted to text.",
        "Wrapping text in HTML escapes the reserved characters so they display correctly.",
        "Stripping tags is not the same as sanitizing untrusted input."
      ]
    },
    {
      "h2": "HTML to text",
      "id": "html-to-text"
    },
    {
      "p": "Stripping HTML involves more than deleting anything between angle brackets:"
    },
    {
      "ol": [
        "<strong>Remove script and style blocks entirely,</strong> including their contents, which are code rather than readable text.",
        "<strong>Convert block-level elements to line breaks</strong> so paragraph structure survives.",
        "<strong>Remove all remaining tags,</strong> keeping the text between them.",
        "<strong>Decode HTML entities</strong> - &amp;amp; becomes &amp;, &amp;nbsp; becomes a space.",
        "<strong>Collapse excess whitespace,</strong> since HTML source is usually indented."
      ]
    },
    {
      "table": {
        "head": [
          "HTML input",
          "Plain text output"
        ],
        "rows": [
          [
            "&lt;p&gt;Hello &lt;strong&gt;world&lt;/strong&gt;&lt;/p&gt;",
            "Hello world"
          ],
          [
            "&lt;h1&gt;Title&lt;/h1&gt;&lt;p&gt;Body&lt;/p&gt;",
            "Title ⏎ Body"
          ],
          [
            "&lt;a href=\"#\"&gt;Click&lt;/a&gt;",
            "Click"
          ],
          [
            "Fish &amp;amp; chips",
            "Fish & chips"
          ],
          [
            "&lt;script&gt;alert(1)&lt;/script&gt;Text",
            "Text"
          ],
          [
            "&lt;br&gt;",
            "A line break"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Links lose their destination.</strong> Stripping tags keeps the anchor text but discards the href entirely, so \"&lt;a href=&quot;https://example.com&quot;&gt;click here&lt;/a&gt;\" becomes just \"click here\". If you need the URLs, run the HTML through the <a href=\"/text/extract-urls\">URL extractor</a> first."
    },
    {
      "h2": "Text to HTML",
      "id": "text-to-html"
    },
    {
      "p": "Going the other way wraps text in basic markup and escapes anything that would otherwise be interpreted as HTML:"
    },
    {
      "table": {
        "head": [
          "Character",
          "Escaped as",
          "Why"
        ],
        "rows": [
          [
            "&lt;",
            "&amp;lt;",
            "Would otherwise start a tag"
          ],
          [
            "&gt;",
            "&amp;gt;",
            "Would otherwise close a tag"
          ],
          [
            "&amp;",
            "&amp;amp;",
            "Starts an entity reference"
          ],
          [
            "\"",
            "&amp;quot;",
            "Can break out of an attribute"
          ],
          [
            "'",
            "&amp;#39;",
            "Can break out of an attribute"
          ]
        ],
        "note": "Blank lines become paragraph breaks and single line breaks become <br> tags, which mirrors how most people expect plain text to translate."
      }
    },
    {
      "h2": "Block versus inline elements",
      "id": "elements"
    },
    {
      "p": "Whether an element becomes a line break depends on how it displays:"
    },
    {
      "ul": [
        "<strong>Block elements</strong> - p, div, h1 to h6, li, tr, blockquote, section - start on a new line, so they become line breaks.",
        "<strong>Inline elements</strong> - span, a, strong, em, code, small - flow within a line, so they leave no trace at all.",
        "<strong>Void elements</strong> - br produces a break, hr often becomes a separator, img may leave its alt text or nothing."
      ]
    },
    {
      "h2": "Where this is useful",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Getting clean text out of a web page</strong> without the formatting noise.",
        "<strong>Preparing a plain-text version of an HTML email,</strong> which improves deliverability.",
        "<strong>Extracting content for word counting</strong> or readability analysis.",
        "<strong>Cleaning content pasted from a word processor,</strong> which carries enormous amounts of junk markup.",
        "<strong>Converting a draft into valid HTML</strong> to paste into a CMS.",
        "<strong>Producing accessible text alternatives</strong> from rich content."
      ]
    },
    {
      "h2": "Stripping tags is not sanitizing",
      "id": "security"
    },
    {
      "callout": "<strong>Do not rely on tag stripping as an XSS defense.</strong> Removing tags from untrusted input is not the same as sanitizing it. Attackers have many ways to smuggle executable content past naive strippers - malformed tags, unusual encodings, event handlers in surviving attributes. For user-generated content, use an established sanitizing library with an allow-list of permitted elements and attributes, and escape on output.",
      "warn": true
    },
    {
      "p": "This tool is a convenience for content you control, not a security boundary."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How do I strip HTML tags from text?",
      "a": "Paste the HTML into the tool and choose the HTML to text direction. It removes script and style blocks entirely, converts block-level elements to line breaks, strips remaining tags, decodes HTML entities and collapses excess whitespace."
    },
    {
      "q": "Does stripping tags keep the link URLs?",
      "a": "No. Only the anchor text survives, so a link becomes just the words that were clickable. If you need the destinations too, run the HTML through a URL extractor before stripping the tags."
    },
    {
      "q": "What happens to HTML entities?",
      "a": "They are decoded back to the characters they represent - &amp;amp; becomes an ampersand, &amp;nbsp; becomes a space, &amp;lt; becomes a less-than sign. Leaving them encoded would produce text full of visible entity codes."
    },
    {
      "q": "Why do some tags create line breaks and others do not?",
      "a": "Because block-level elements such as p, div and h1 start on a new line in rendered HTML, so a line break preserves that structure. Inline elements such as span, strong and a flow within a line, so removing them leaves no gap."
    },
    {
      "q": "Is stripping HTML tags enough to make user input safe?",
      "a": "No. Tag stripping is not sanitization. Attackers can smuggle executable content past naive strippers using malformed tags, unusual encodings or surviving event handlers. Use an established sanitizing library with an allow-list, and escape on output."
    },
    {
      "q": "How do I convert plain text into HTML?",
      "a": "Choose the text to HTML direction. Blank lines become paragraph tags, single line breaks become br tags, and reserved characters such as angle brackets and ampersands are escaped so they display as intended rather than being parsed as markup."
    },
    {
      "q": "Can I use this to clean text pasted from Word?",
      "a": "Yes, and it is one of the better uses for it. Word carries a very large amount of proprietary markup into any paste. Converting to plain text and then back to HTML strips all of it and leaves clean, minimal markup."
    },
    {
      "q": "Is my content uploaded anywhere?",
      "a": "No. Conversion runs entirely in your browser and nothing is transmitted or stored. Closing the tab discards it."
    }
  ],
  "related": [
    "text/markdown-html",
    "text/remove-extra-spaces",
    "text/extract-urls",
    "text/case-converter",
    "text/word-counter",
    "text/character-counter",
    "text/slug-generator",
    "text/lorem-ipsum"
  ]
};

export default content;
