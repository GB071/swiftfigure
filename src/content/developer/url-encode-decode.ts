// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { URL_ENCODE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: URL_ENCODE_SOURCES,
  "h1": "URL Encoder / Decoder",
  "intro": "Convert special characters to percent-encoding (e.g., space becomes %20) and back.",
  "title": "URL Encoder &amp; Decoder - Percent Encoding",
  "ogTitle": "URL Encoder &amp; Decoder - Percent Encoding",
  "description": "Free URL encoder and decoder. Percent-encode strings for safe use in URLs and query parameters, or decode them back, in your browser.",
  "keywords": "URL encoder, URL decoder, percent encoding, encodeURIComponent, urlencode, query string encoder",
  "features": "Full-URI and component encoding modes, decoding, bulk mode for one value per line, browser-only",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your text or URL",
      "text": "Enter the string you want to encode or decode."
    },
    {
      "name": "Choose the mode",
      "text": "Encode a whole URI, or encode a single component such as a query value."
    },
    {
      "name": "Copy the result",
      "text": "The converted string appears immediately."
    }
  ],
  "body": [
    {
      "h2": "What is URL encoding?",
      "id": "what"
    },
    {
      "lead": "URL encoding, also called percent encoding, replaces characters that have special meaning in a URL - or that cannot appear in one at all - with a percent sign followed by their hexadecimal byte value. A space becomes %20, an ampersand becomes %26."
    },
    {
      "p": "It exists because URLs have a restricted character set and a grammar in which certain characters are structural. An unencoded ampersand inside a query value would be read as the start of a new parameter, silently truncating your data."
    },
    {
      "takeaways": [
        "Percent encoding replaces a character with % followed by its hex byte value.",
        "A space becomes %20, or + in the older form-encoded style.",
        "encodeURIComponent is for individual values; encodeURI is for whole URLs.",
        "Using the wrong one of those two is the most common URL encoding bug.",
        "Non-ASCII characters are encoded per UTF-8 byte, so one character can become several triplets."
      ]
    },
    {
      "h2": "Reserved characters",
      "id": "reserved"
    },
    {
      "table": {
        "head": [
          "Character",
          "Encoded",
          "Structural meaning in a URL"
        ],
        "rows": [
          [
            "space",
            "%20",
            "Not permitted at all"
          ],
          [
            "!",
            "%21",
            "Sub-delimiter"
          ],
          [
            "#",
            "%23",
            "Starts the fragment"
          ],
          [
            "$",
            "%24",
            "Sub-delimiter"
          ],
          [
            "&",
            "%26",
            "Separates query parameters"
          ],
          [
            "'",
            "%27",
            "Sub-delimiter"
          ],
          [
            "+",
            "%2B",
            "Means a space in form encoding"
          ],
          [
            ",",
            "%2C",
            "Sub-delimiter"
          ],
          [
            "/",
            "%2F",
            "Separates path segments"
          ],
          [
            ":",
            "%3A",
            "Separates scheme and port"
          ],
          [
            "=",
            "%3D",
            "Separates parameter name and value"
          ],
          [
            "?",
            "%3F",
            "Starts the query string"
          ],
          [
            "@",
            "%40",
            "Separates userinfo from host"
          ]
        ],
        "note": "Unreserved characters - A-Z, a-z, 0-9, hyphen, underscore, full stop and tilde - never need encoding. The percent-encoded forms above are what each character becomes when it must be escaped. Note that this tool, like JavaScript's encodeURIComponent, leaves ! ' ( ) and * unencoded, because they are rarely a problem in practice; encode them by hand if a strict RFC 3986 consumer needs it."
      }
    },
    {
      "h2": "encodeURI versus encodeURIComponent",
      "id": "which"
    },
    {
      "p": "This is the distinction that causes most URL encoding bugs."
    },
    {
      "table": {
        "head": [
          "",
          "encodeURI",
          "encodeURIComponent"
        ],
        "rows": [
          [
            "Purpose",
            "Encode a complete URL",
            "Encode one value within a URL"
          ],
          [
            "Leaves : / ? # & = alone?",
            "Yes",
            "No - encodes them"
          ],
          [
            "Use for",
            "Tidying a whole URL",
            "Query values, path segments, form data"
          ],
          [
            "Encodes a space",
            "Yes, as %20",
            "Yes, as %20"
          ]
        ]
      }
    },
    {
      "formula": "Wrong:<br>\"/search?q=\" + encodeURI(\"cats & dogs\")<br>gives /search?q=cats%20&%20dogs&nbsp;&nbsp;(the & splits the parameter)<br><br>Right:<br>\"/search?q=\" + encodeURIComponent(\"cats & dogs\")<br>gives /search?q=cats%20%26%20dogs"
    },
    {
      "callout": "<strong>The rule of thumb.</strong> If you are encoding a <em>value</em> - something a user typed, a filename, an ID - use encodeURIComponent. Only use encodeURI when you have a complete URL and want to make its existing structure safe without destroying it. When in doubt, encodeURIComponent is the safer default."
    },
    {
      "h2": "The plus sign problem",
      "id": "plus"
    },
    {
      "p": "There are two conventions for encoding a space, and they are not compatible:"
    },
    {
      "ul": [
        "<strong>%20</strong> - the standard percent encoding, valid anywhere in a URL.",
        "<strong>+</strong> - the older application/x-www-form-urlencoded convention, used in HTML form submissions."
      ]
    },
    {
      "p": "This means a literal plus sign in a query value must be encoded as %2B, or it will be decoded as a space. Email addresses using plus addressing - <code>user+tag@example.com</code> - break constantly for exactly this reason: the plus arrives at the server as a space."
    },
    {
      "callout": "<strong>If a form keeps losing the plus in email addresses,</strong> this is why. The value needs to be percent-encoded as %2B before submission, or the server needs to handle the form-encoding convention consistently.",
      "warn": true
    },
    {
      "h2": "Non-ASCII characters",
      "id": "unicode"
    },
    {
      "p": "Characters outside ASCII are encoded byte by byte after conversion to UTF-8, so a single character can become several percent triplets."
    },
    {
      "table": {
        "head": [
          "Character",
          "UTF-8 bytes",
          "Encoded"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "é",
            "2",
            "%C3%A9"
          ],
          [
            "日",
            "3",
            "%E6%97%A5"
          ],
          [
            "😀",
            "4",
            "%F0%9F%98%80"
          ],
          [
            "café",
            "5 total",
            "caf%C3%A9"
          ]
        ],
        "note": "This is why an encoded URL containing non-English text looks so much longer than the original."
      }
    },
    {
      "h2": "Practical guidance",
      "id": "practice"
    },
    {
      "ul": [
        "<strong>Never encode twice.</strong> Double encoding turns %20 into %2520 and is a common bug when a value passes through several layers.",
        "<strong>Encode values, not separators.</strong> Build the URL structure first, then encode each value as you insert it.",
        "<strong>Use your platform's URL builder</strong> where one exists - URLSearchParams in JavaScript, or the equivalent in your language - rather than concatenating strings.",
        "<strong>Decode exactly once,</strong> and be wary of frameworks that decode automatically before your code sees the value.",
        "<strong>Watch for encoded slashes.</strong> Some servers reject or normalize %2F in a path, which breaks values containing slashes."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "What is URL encoding?",
      "a": "Also called percent encoding, it replaces characters that have special meaning in a URL, or that cannot appear in one, with a percent sign followed by their hexadecimal byte value. A space becomes %20 and an ampersand becomes %26."
    },
    {
      "q": "What is the difference between encodeURI and encodeURIComponent?",
      "a": "encodeURI is for a complete URL and deliberately leaves structural characters such as colon, slash, question mark and ampersand alone. encodeURIComponent is for a single value and encodes those characters too. Using encodeURI on a query value is the most common URL encoding bug."
    },
    {
      "q": "Which one should I use?",
      "a": "encodeURIComponent, almost always. If you are encoding something a user typed, a filename or an ID that will sit inside a URL, that is the right function. Only use encodeURI when you already have a complete URL and want to make it safe without destroying its structure."
    },
    {
      "q": "Why does a plus sign become a space?",
      "a": "Because the older form-encoding convention uses plus to mean a space. A literal plus must be encoded as %2B. This is why email addresses using plus addressing break so often - the plus arrives at the server as a space."
    },
    {
      "q": "Which characters need encoding?",
      "a": "The reserved characters that have structural meaning - space, ampersand, question mark, hash, slash, colon, equals, plus, at and several others. Letters, digits, hyphen, underscore, full stop and tilde are unreserved and never need encoding."
    },
    {
      "q": "Why does one accented character become several percent codes?",
      "a": "Because encoding operates on UTF-8 bytes, not characters. An accented Latin letter is two bytes, a CJK character three, and an emoji four, so each produces that many percent triplets."
    },
    {
      "q": "What is double encoding and why is it a problem?",
      "a": "It happens when an already-encoded value is encoded again, turning %20 into %2520. The receiving end decodes once and gets %20 as literal text rather than a space. It usually occurs when a value passes through several layers each applying encoding."
    },
    {
      "q": "Can I encode a list of URLs or values at once?",
      "a": "Yes. Tick One per line (bulk) and paste one value per line. Each line is encoded or decoded on its own, so the list keeps its line breaks instead of them becoming %0A. If one line cannot be decoded, the output says which line, and the rest still convert."
    },
    {
      "q": "Is my data sent anywhere?",
      "a": "No. Encoding and decoding happen entirely in your browser and nothing is transmitted or stored."
    }
  ],
  "related": [
    "security/base64",
    "developer/json-formatter",
    "text/extract-urls",
    "developer/regex-tester",
    "security/jwt-decoder",
    "security/hash-generator",
    "developer/xml-formatter",
    "text/extract-emails"
  ]
};

export default content;
