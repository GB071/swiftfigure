// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { JSON_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: JSON_SOURCES,
  "h1": "JSON Validator",
  "intro": "Paste your JSON and instantly see whether it's valid. Errors include line numbers when possible.",
  "title": "JSON Validator - Find Syntax Errors With Line Numbers",
  "ogTitle": "JSON Validator - Find Syntax Errors",
  "description": "Free JSON validator that pinpoints syntax errors with line numbers and explains what went wrong, all processed in your browser.",
  "keywords": "JSON validator, validate JSON, JSON syntax checker, JSON error, JSON lint, check JSON online",
  "features": "Syntax validation with line numbers, error explanation, browser-only",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your JSON",
      "text": "Drop in the JSON you want to check."
    },
    {
      "name": "Read the result",
      "text": "Valid JSON is confirmed; invalid JSON gets an error with its position."
    },
    {
      "name": "Fix and re-check",
      "text": "Correct the reported issue and validate again."
    }
  ],
  "body": [
    {
      "h2": "What validation checks",
      "id": "what"
    },
    {
      "lead": "A JSON validator confirms that a document conforms to the JSON grammar. It checks syntax only - that brackets balance, strings are properly quoted, and values are of legal types. It cannot tell you whether the data is correct, complete or sensible."
    },
    {
      "p": "That distinction matters. <code>{\"age\": \"forty\"}</code> is perfectly valid JSON, and also probably a bug. Validating structure is the job of JSON Schema, which is a separate layer."
    },
    {
      "takeaways": [
        "Validation checks grammar, not meaning.",
        "The reported error position is where parsing failed, not always where the mistake is.",
        "Unbalanced brackets are typically reported far from the actual problem.",
        "JSON Schema validates structure and types; syntax validation does not.",
        "A byte order mark at the start of a file is a classic invisible cause of failure."
      ]
    },
    {
      "h2": "Error messages and what they mean",
      "id": "errors"
    },
    {
      "table": {
        "head": [
          "Error",
          "Usual cause"
        ],
        "rows": [
          [
            "Expected double-quoted property name (older browsers: Unexpected token })",
            "A trailing comma before the closing brace"
          ],
          [
            "Unexpected end of JSON input",
            "A bracket or brace was never closed"
          ],
          [
            "Expected property name or '}' (older browsers: Unexpected token ')",
            "Single quotes used instead of double"
          ],
          [
            "Expected property name or }",
            "An unquoted key, or a stray comma"
          ],
          [
            "Unexpected non-whitespace character after JSON",
            "Two JSON documents concatenated, or trailing content"
          ],
          [
            "Unexpected token < in JSON",
            "The response was HTML - often an error page, not JSON"
          ],
          [
            "Bad control character in string literal",
            "A literal newline or tab inside a string"
          ]
        ]
      }
    },
    {
      "callout": "<strong>\"Unexpected token &lt; in JSON at position 0\" is the most-searched JSON error for a reason.</strong> It almost never indicates a JSON problem. It means your code tried to parse an HTML page as JSON - usually a 404 page, a login redirect, or a server error page returned where an API response was expected. Check the actual HTTP status and response body before looking at your parsing code."
    },
    {
      "h2": "Why the error position can mislead",
      "id": "positions"
    },
    {
      "p": "A parser reports where it could no longer continue, which is not necessarily where the mistake is. If you forget a closing brace on line 5, the parser happily reads on and only fails at the end of the file - reporting line 500 for a problem on line 5."
    },
    {
      "ul": [
        "<strong>For \"unexpected end of input\",</strong> look for an unclosed bracket, brace or quote somewhere <em>before</em> the reported point.",
        "<strong>For a reported line that looks fine,</strong> check the lines immediately above it.",
        "<strong>Use a formatter</strong> - pretty-printing makes unbalanced structure visually obvious.",
        "<strong>Bisect large documents.</strong> Cut the file in half and validate each part to narrow the search."
      ]
    },
    {
      "h2": "Invisible causes of failure",
      "id": "invisible"
    },
    {
      "table": {
        "head": [
          "Problem",
          "Symptom",
          "Fix"
        ],
        "rows": [
          [
            "Byte order mark (U+FEFF)",
            "Fails at position 0 despite looking valid",
            "Save the file as UTF-8 without BOM"
          ],
          [
            "Smart quotes from a word processor",
            "Unexpected token error",
            "Replace with straight double quotes"
          ],
          [
            "Non-breaking space",
            "Unexpected token error",
            "Replace with a normal space"
          ],
          [
            "Literal tab inside a string",
            "Bad control character",
            "Escape it as \\t"
          ],
          [
            "Windows line endings inside strings",
            "Bad control character",
            "Escape as \\r\\n"
          ],
          [
            "Truncated response",
            "Unexpected end of input",
            "Check for a size or timeout limit upstream"
          ]
        ]
      }
    },
    {
      "callout": "<strong>The BOM problem is genuinely maddening.</strong> A byte order mark is an invisible three-byte prefix that some Windows editors add when saving UTF-8. The file looks identical in every viewer, but the parser sees an unexpected character at position 0. If your JSON looks perfect and still fails immediately, this is the first thing to check.",
      "warn": true
    },
    {
      "h2": "Syntax validation versus schema validation",
      "id": "schema"
    },
    {
      "table": {
        "head": [
          "",
          "Syntax validation",
          "JSON Schema validation"
        ],
        "rows": [
          [
            "Checks",
            "Grammar and structure",
            "Types, required fields, formats, ranges"
          ],
          [
            "Catches a missing bracket",
            "Yes",
            "Yes, indirectly"
          ],
          [
            "Catches a missing required field",
            "No",
            "Yes"
          ],
          [
            "Catches a string where a number belongs",
            "No",
            "Yes"
          ],
          [
            "Catches an invalid email format",
            "No",
            "Yes"
          ],
          [
            "Needs a schema definition",
            "No",
            "Yes"
          ]
        ],
        "note": "This tool does syntax validation. If you need to guarantee that an API payload has the right shape, JSON Schema is the appropriate tool and is supported by libraries in every major language."
      }
    },
    {
      "h2": "Avoiding invalid JSON in the first place",
      "id": "prevention"
    },
    {
      "ol": [
        "<strong>Never build JSON by string concatenation.</strong> Use your language's serializer, which escapes correctly every time.",
        "<strong>Validate at API boundaries,</strong> not deep inside business logic where the error context is lost.",
        "<strong>Wrap parsing in error handling</strong> and log the raw response when it fails - that is how you discover you were sent HTML.",
        "<strong>Check the content type and status code</strong> before parsing.",
        "<strong>Add a linter to CI</strong> for JSON files kept in version control.",
        "<strong>Use an editor with JSON syntax highlighting,</strong> which catches most mistakes as you type."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "What does a JSON validator check?",
      "a": "It checks that the document follows the JSON grammar - balanced brackets, properly quoted strings, legal value types and correct comma placement. It validates syntax only, not whether the data itself makes sense."
    },
    {
      "q": "What does \"Unexpected token < in JSON at position 0\" mean?",
      "a": "That your code tried to parse HTML as JSON. The response was almost certainly a 404 page, a login redirect or a server error page returned where an API response was expected. Check the HTTP status and the raw response body rather than your parsing code."
    },
    {
      "q": "Why does the error point to a line that looks fine?",
      "a": "Because a parser reports where it could no longer continue, not where the mistake was made. A brace left unclosed on line 5 is only detected at the end of the file. Look above the reported position for unbalanced brackets or quotes."
    },
    {
      "q": "My JSON looks perfect but still fails at position 0. Why?",
      "a": "Almost certainly a byte order mark - an invisible three-byte prefix some Windows editors add when saving UTF-8. The file looks identical everywhere but the parser sees an unexpected character. Re-save as UTF-8 without BOM."
    },
    {
      "q": "What is the difference between JSON validation and JSON Schema?",
      "a": "Syntax validation checks that the document parses. JSON Schema checks that it has the right shape - required fields present, values of the correct type, strings matching expected formats. A document can be perfectly valid JSON and still be completely wrong for your application."
    },
    {
      "q": "Why does my JSON fail with \"bad control character\"?",
      "a": "Because a literal newline, tab or carriage return appears inside a string. Control characters below U+0020 must be escaped - use \\n for a newline and \\t for a tab rather than the raw character."
    },
    {
      "q": "Can I validate very large JSON files here?",
      "a": "Yes, subject to your device's memory. Validation runs in your browser, so very large files of many megabytes may be slow but will generally work. For files that large, a command-line tool is usually more comfortable."
    },
    {
      "q": "Is my JSON uploaded anywhere?",
      "a": "No. Validation runs entirely in your browser and nothing is transmitted or stored, which matters when the payload contains real customer or production data."
    }
  ],
  "related": [
    "developer/json-formatter",
    "developer/json-to-csv",
    "developer/csv-to-json",
    "developer/xml-formatter",
    "developer/regex-tester",
    "security/jwt-decoder",
    "developer/url-encode-decode",
    "security/base64"
  ]
};

export default content;
