// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Remove Extra Spaces",
  "intro": "Clean up text by collapsing extra whitespace, removing line breaks, or trimming.",
  "title": "Remove Extra Spaces - Clean Up Messy Text",
  "ogTitle": "Remove Extra Spaces - Clean Up Messy Text",
  "description": "Free tool to remove extra spaces, tabs and blank lines from text. Clean up pasted content, fix double spaces and trim whitespace instantly.",
  "keywords": "remove extra spaces, remove double spaces, whitespace remover, trim text, clean up text, remove blank lines",
  "features": "Collapse multiple spaces, strip tabs, remove blank lines, trim each line",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your messy text",
      "text": "Drop in text copied from a PDF, email or web page."
    },
    {
      "name": "Choose what to clean",
      "text": "Select which kinds of whitespace to collapse or remove."
    },
    {
      "name": "Copy the cleaned text",
      "text": "The tidied version is ready to copy immediately."
    }
  ],
  "body": [
    {
      "h2": "Why pasted text is full of stray whitespace",
      "id": "what"
    },
    {
      "lead": "Text copied from a PDF, an email client or a web page almost never arrives clean. It carries double spaces, tab characters, line breaks in the middle of sentences, trailing spaces at the end of every line, and invisible characters that survive a visual inspection."
    },
    {
      "p": "This tool strips all of it in one pass, leaving text you can paste into a document or a CMS without spending ten minutes tidying by hand."
    },
    {
      "takeaways": [
        "PDF copying is the worst offender - it preserves layout line breaks as real ones.",
        "Double spaces after full stops are a typewriter convention that modern typography does not need.",
        "Trailing whitespace is invisible but breaks diffs, YAML and Markdown.",
        "Non-breaking spaces look identical to normal ones but behave differently.",
        "Zero-width characters can survive copy-paste and silently break searches."
      ]
    },
    {
      "h2": "What it cleans",
      "id": "operations"
    },
    {
      "table": {
        "head": [
          "Operation",
          "Before",
          "After"
        ],
        "rows": [
          [
            "Collapse multiple spaces",
            "Hello&nbsp;&nbsp;&nbsp;&nbsp;world",
            "Hello world"
          ],
          [
            "Remove tabs",
            "Name[tab][tab]Value",
            "Name Value"
          ],
          [
            "Trim line ends",
            "\"text&nbsp;&nbsp;&nbsp;\"",
            "\"text\""
          ],
          [
            "Remove blank lines",
            "Line 1, then blank lines, then Line 2",
            "Line 1 ⏎ Line 2"
          ],
          [
            "Join lines",
            "a sentence[newline]broken up",
            "a sentence broken up"
          ]
        ]
      }
    },
    {
      "h2": "The one space or two debate",
      "id": "two-spaces"
    },
    {
      "p": "Double spacing after a full stop is a habit inherited from mechanical typewriters, which used monospaced type where every character occupied the same width. The extra space helped mark sentence boundaries visually."
    },
    {
      "p": "Proportional fonts - everything you read on a screen or in a printed book - already space sentences correctly. Every current style guide, including Chicago, APA and MLA, specifies a single space. HTML collapses consecutive spaces anyway, so double spaces on the web achieve nothing except inflating your character count."
    },
    {
      "callout": "<strong>If you learned to type on a typewriter, this is a genuinely hard habit to break.</strong> Rather than retraining your thumbs, just run the text through this tool before publishing. The result is identical and considerably less irritating."
    },
    {
      "h2": "Invisible characters worth knowing about",
      "id": "invisible"
    },
    {
      "table": {
        "head": [
          "Character",
          "Code",
          "Why it causes trouble"
        ],
        "rows": [
          [
            "Non-breaking space",
            "U+00A0",
            "Looks like a space but does not wrap or match a normal space in search"
          ],
          [
            "Zero-width space",
            "U+200B",
            "Completely invisible; breaks string matching"
          ],
          [
            "Zero-width joiner",
            "U+200D",
            "Used in composed emoji; can appear unexpectedly"
          ],
          [
            "Byte order mark",
            "U+FEFF",
            "Often prefixes files exported from Windows tools"
          ],
          [
            "Line separator",
            "U+2028",
            "Broke JavaScript string literals before ES2019; still trips some older tools"
          ],
          [
            "Ideographic space",
            "U+3000",
            "A full-width space common in CJK text"
          ]
        ],
        "note": "These survive copy-paste and are invisible on screen, which makes them a common cause of \"but it looks identical\" bugs in spreadsheets, config files and search queries."
      }
    },
    {
      "callout": "<strong>A recurring spreadsheet mystery.</strong> A VLOOKUP fails even though two cells look identical, because one contains a trailing space or a non-breaking space. Running both columns through a whitespace cleaner resolves it more often than any other fix.",
      "warn": true
    },
    {
      "h2": "Where line breaks matter",
      "id": "line-breaks"
    },
    {
      "ul": [
        "<strong>Markdown</strong> treats a single line break as a space within a paragraph, and a blank line as a paragraph break. Two trailing spaces force a hard break - which is why removing trailing whitespace can change Markdown output.",
        "<strong>YAML</strong> is whitespace-significant and will fail to parse if indentation is altered. Do not run YAML through a generic space cleaner.",
        "<strong>Python</strong> uses indentation as syntax, so the same warning applies.",
        "<strong>CSV</strong> fields containing line breaks must stay quoted, or the file structure breaks.",
        "<strong>Windows and Unix line endings</strong> differ - CRLF versus LF - and mixing them causes spurious changes in version control."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How do I remove double spaces from text?",
      "a": "Paste the text into the tool above and it collapses every run of consecutive spaces into a single space in one pass. This is considerably faster and more reliable than a manual find-and-replace, which has to be run repeatedly to catch triple and quadruple spaces."
    },
    {
      "q": "Why does text copied from a PDF look broken?",
      "a": "Because PDFs store text positioned on a page rather than as flowing paragraphs. Copying preserves the layout line breaks as real line breaks, so sentences arrive chopped up mid-word. Joining the lines turns each line break into a space, which repairs the sentences. It also joins paragraphs, so run it one paragraph at a time if you need to keep them."
    },
    {
      "q": "Should I use one space or two after a full stop?",
      "a": "One. Double spacing came from monospaced typewriters where every character had the same width. Proportional fonts space sentences correctly on their own, and every current style guide specifies a single space. HTML collapses double spaces anyway."
    },
    {
      "q": "What is a non-breaking space?",
      "a": "A space character that prevents a line break at that point, written as &nbsp; in HTML. It looks identical to a normal space but is a different character, so text searches and spreadsheet lookups treat the two as non-matching - a very common source of confusion."
    },
    {
      "q": "Why does my spreadsheet lookup fail on identical-looking text?",
      "a": "Almost always a trailing space or a non-breaking space in one of the cells. The values look the same on screen but are different strings. Cleaning whitespace in both columns resolves this more often than any other fix."
    },
    {
      "q": "Does removing trailing whitespace affect Markdown?",
      "a": "Yes, in one specific way. Two trailing spaces at the end of a Markdown line force a hard line break. Removing them turns that into a normal soft wrap. If you rely on that syntax, use explicit line-break markup instead."
    },
    {
      "q": "Is it safe to clean whitespace in code?",
      "a": "Not blindly. YAML and Python treat indentation as syntax, so a generic space cleaner will break them. Trailing whitespace removal is generally safe and often desirable in code, but leading indentation must be preserved."
    },
    {
      "q": "Is my text uploaded anywhere?",
      "a": "No. Cleaning happens entirely in your browser, so nothing is transmitted or stored. You can safely paste confidential content, and closing the tab discards it."
    }
  ],
  "related": [
    "text/word-counter",
    "text/character-counter",
    "text/case-converter",
    "text/html-text",
    "text/markdown-html",
    "text/sentence-counter",
    "text/slug-generator",
    "text/remove-duplicate-lines"
  ]
};

export default content;
