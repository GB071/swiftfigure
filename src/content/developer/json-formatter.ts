// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { JSON_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: JSON_SOURCES,
  "h1": "JSON Formatter",
  "intro": "Pretty-print, minify and validate JSON. Errors are flagged with line numbers.",
  "title": "JSON Formatter - Pretty Print &amp; Minify JSON",
  "ogTitle": "JSON Formatter - Pretty Print &amp; Minify",
  "description": "Free JSON formatter and minifier. Pretty-print JSON with proper indentation or compress it to one line, validated in your browser.",
  "keywords": "JSON formatter, JSON beautifier, pretty print JSON, JSON minifier, format JSON online, JSON viewer",
  "features": "Pretty printing with indentation, minification, syntax validation",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your JSON",
      "text": "Drop in the JSON you want to format."
    },
    {
      "name": "Choose format or minify",
      "text": "Pretty-print for readability, or minify for transport."
    },
    {
      "name": "Copy the result",
      "text": "The formatted output is ready to copy."
    }
  ],
  "body": [
    {
      "h2": "What is JSON?",
      "id": "what"
    },
    {
      "lead": "JSON - JavaScript Object Notation - is the dominant data interchange format on the web. It is human-readable, maps cleanly onto the data structures of almost every programming language, and is far less verbose than the XML it largely replaced."
    },
    {
      "p": "Minified JSON is what travels over the network: no whitespace, no line breaks, everything on one line. That is efficient for machines and unreadable for people, which is what a formatter fixes."
    },
    {
      "takeaways": [
        "Pretty-printing adds indentation for reading; minifying strips it for transport.",
        "JSON supports six value types: string, number, boolean, null, object and array.",
        "Keys must be double-quoted strings - single quotes are invalid.",
        "Trailing commas and comments are not allowed in standard JSON.",
        "Formatting changes only whitespace; the data is identical, except integers beyond 2^53 (such as long IDs), which JavaScript rounds - the tool warns when that happens."
      ]
    },
    {
      "h2": "JSON data types",
      "id": "types"
    },
    {
      "table": {
        "head": [
          "Type",
          "Example",
          "Notes"
        ],
        "rows": [
          [
            "String",
            "\"hello\"",
            "Double quotes only; single quotes are invalid"
          ],
          [
            "Number",
            "42, -3.14, 1.2e10",
            "No leading zeros, no NaN, no Infinity"
          ],
          [
            "Boolean",
            "true, false",
            "Lowercase only"
          ],
          [
            "Null",
            "null",
            "Lowercase only"
          ],
          [
            "Object",
            "{\"key\": \"value\"}",
            "Unordered set of key-value pairs"
          ],
          [
            "Array",
            "[1, 2, 3]",
            "Ordered list; may mix types"
          ]
        ],
        "note": "There is no date type in JSON. Dates are conventionally sent as ISO 8601 strings such as \"2026-09-14T10:30:00Z\"."
      }
    },
    {
      "h2": "Formatted versus minified",
      "id": "compare"
    },
    {
      "p": "The same data, both ways:"
    },
    {
      "formula": "Minified:<br>{\"name\":\"Ada\",\"age\":36,\"tags\":[\"dev\",\"math\"]}<br><br>Formatted:<br>{<br>&nbsp;&nbsp;\"name\": \"Ada\",<br>&nbsp;&nbsp;\"age\": 36,<br>&nbsp;&nbsp;\"tags\": [\"dev\", \"math\"]<br>}"
    },
    {
      "ul": [
        "<strong>Minify</strong> for API responses, network payloads and anything sent at volume - whitespace is pure overhead.",
        "<strong>Format</strong> for configuration files, documentation, debugging and anything stored in version control, where a readable diff matters."
      ]
    },
    {
      "h2": "Common JSON mistakes",
      "id": "mistakes"
    },
    {
      "table": {
        "head": [
          "Invalid",
          "Valid",
          "Why"
        ],
        "rows": [
          [
            "{name: \"Ada\"}",
            "{\"name\": \"Ada\"}",
            "Keys must be quoted strings"
          ],
          [
            "{'name': 'Ada'}",
            "{\"name\": \"Ada\"}",
            "Single quotes are not JSON"
          ],
          [
            "{\"a\": 1,}",
            "{\"a\": 1}",
            "Trailing commas are not allowed"
          ],
          [
            "// a comment",
            "(remove it)",
            "JSON has no comment syntax"
          ],
          [
            "{\"n\": 007}",
            "{\"n\": 7}",
            "Leading zeros are invalid"
          ],
          [
            "{\"n\": .5}",
            "{\"n\": 0.5}",
            "A number must start with a digit"
          ],
          [
            "{\"n\": NaN}",
            "{\"n\": null}",
            "NaN and Infinity are not JSON values"
          ],
          [
            "{\"s\": \"line\nbreak\"}",
            "{\"s\": \"line\\nbreak\"}",
            "Literal newlines must be escaped"
          ]
        ]
      }
    },
    {
      "callout": "<strong>JSON is stricter than JavaScript.</strong> Much of what is legal in a JavaScript object literal - unquoted keys, single quotes, trailing commas, comments, functions - is invalid JSON. This catches people constantly, because the syntax looks so similar. If you need comments in a config file, JSON5 or YAML are the usual answers."
    },
    {
      "h2": "Escape sequences",
      "id": "escapes"
    },
    {
      "table": {
        "head": [
          "Character",
          "Escape",
          "Meaning"
        ],
        "rows": [
          [
            "\"",
            "\\\"",
            "Double quote inside a string"
          ],
          [
            "\\",
            "\\\\",
            "Literal backslash"
          ],
          [
            "/",
            "\\/",
            "Optional; only needed to avoid ending a script tag"
          ],
          [
            "Newline",
            "\\n",
            "Line feed"
          ],
          [
            "Tab",
            "\\t",
            "Horizontal tab"
          ],
          [
            "Carriage return",
            "\\r",
            ""
          ],
          [
            "Any Unicode",
            "\\uXXXX",
            "Four hex digits"
          ]
        ],
        "note": "Control characters below U+0020 must always be escaped. Everything else can appear literally in a UTF-8 encoded document."
      }
    },
    {
      "h2": "Indentation conventions",
      "id": "indentation"
    },
    {
      "ul": [
        "<strong>Two spaces</strong> is the most common convention and the default in most tooling.",
        "<strong>Four spaces</strong> suits deeply nested structures where two becomes hard to follow.",
        "<strong>Tabs</strong> let each developer choose their own display width, but render inconsistently in some viewers.",
        "<strong>Minified</strong> for anything that travels over a network."
      ]
    },
    {
      "p": "For files kept in version control, consistent formatting matters more than which convention you pick - a reformat that changes every line makes the real change impossible to review."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "What does formatting JSON do?",
      "a": "It adds indentation and line breaks so the structure is readable, without changing any of the data. Minifying does the reverse, stripping every unnecessary character to produce the smallest possible payload. Both represent exactly the same data."
    },
    {
      "q": "Why is my JSON invalid?",
      "a": "The most common causes are unquoted keys, single quotes instead of double, a trailing comma after the last element, or comments - none of which JSON permits despite all being legal in JavaScript. The formatter reports the position of the first error."
    },
    {
      "q": "Can JSON have comments?",
      "a": "No. Standard JSON has no comment syntax, which is a deliberate design decision that frequently frustrates people writing configuration files. JSON5, JSONC and YAML all support comments if you need them."
    },
    {
      "q": "Are trailing commas allowed in JSON?",
      "a": "No. A comma after the final element of an array or object is invalid, even though JavaScript allows it. This is one of the most common causes of parse errors for developers used to writing object literals."
    },
    {
      "q": "How do I represent a date in JSON?",
      "a": "There is no date type, so dates are conventionally sent as ISO 8601 strings such as \"2026-09-14T10:30:00Z\". Unix timestamps as numbers are the other common approach. Either way, both ends must agree on the convention."
    },
    {
      "q": "Should I minify JSON in production?",
      "a": "For API responses and network payloads, yes - whitespace is pure transfer overhead at volume. For configuration files and anything in version control, keep it formatted so diffs remain reviewable. Compression at the transport layer reduces the difference considerably either way."
    },
    {
      "q": "How many spaces should I indent JSON by?",
      "a": "Two is the most common convention and the default in most tooling. Four suits deeply nested structures. What matters most is consistency within a project, since a reformat that touches every line makes real changes impossible to review."
    },
    {
      "q": "Is my JSON sent to a server?",
      "a": "No. Formatting and validation happen entirely in your browser. Nothing is uploaded or stored, which matters when the payload you are debugging contains real customer data."
    }
  ],
  "related": [
    "developer/json-validator",
    "developer/json-to-csv",
    "developer/csv-to-json",
    "developer/xml-formatter",
    "developer/regex-tester",
    "developer/url-encode-decode",
    "security/base64",
    "security/jwt-decoder"
  ]
};

export default content;
