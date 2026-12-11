// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { BASE64_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: BASE64_SOURCES,
  "h1": "Base64 Encoder & Decoder",
  "intro": "Encode text to Base64 or decode it back. Works with UTF-8 characters. For images, use the Image to Base64 tool.",
  "title": "Base64 Encoder &amp; Decoder - UTF-8 Safe",
  "ogTitle": "Base64 Encoder &amp; Decoder - UTF-8 Safe",
  "description": "Free Base64 encoder and decoder with full UTF-8 support. Convert text to Base64 and back instantly, entirely in your browser.",
  "keywords": "base64 encoder, base64 decoder, base64 converter, encode base64, decode base64, base64 to text",
  "features": "Encode and decode, full UTF-8 support, browser-only processing",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Paste your content",
      "text": "Enter text to encode, or Base64 to decode."
    },
    {
      "name": "Choose a direction",
      "text": "Encode or decode."
    },
    {
      "name": "Copy the result",
      "text": "The converted output appears immediately."
    }
  ],
  "body": [
    {
      "h2": "What is Base64?",
      "id": "what"
    },
    {
      "lead": "Base64 is a way of representing binary data using only 64 printable ASCII characters. It exists because many systems - email, URLs, JSON, XML - were designed to carry text and mishandle arbitrary binary data."
    },
    {
      "p": "It is an <em>encoding</em>, not encryption. Anyone can decode Base64 instantly, and it provides no confidentiality whatsoever. Its purpose is safe transport, not secrecy."
    },
    {
      "takeaways": [
        "Base64 uses A-Z, a-z, 0-9, + and /, with = as padding.",
        "Encoded output is about 33% larger than the input.",
        "It is not encryption - decoding requires no key and takes milliseconds.",
        "URL-safe Base64 replaces + and / with - and _.",
        "Common uses: email attachments, data URIs, JWTs, and binary data in JSON."
      ]
    },
    {
      "h2": "How the encoding works",
      "id": "how"
    },
    {
      "p": "Base64 takes three bytes of input - 24 bits - and splits them into four groups of six bits. Each six-bit group indexes into a 64-character alphabet, producing four output characters."
    },
    {
      "ol": [
        "Take 3 input bytes: 24 bits total.",
        "Split into 4 groups of 6 bits.",
        "Map each 6-bit value (0-63) to a character in the Base64 alphabet.",
        "If the input is not a multiple of 3 bytes, pad the output with = signs."
      ]
    },
    {
      "p": "Because 3 bytes become 4 characters, the output is always 4/3 the size of the input - roughly a 33% increase. This is the unavoidable cost of representing binary data in a text-safe form."
    },
    {
      "table": {
        "head": [
          "Input",
          "Length",
          "Base64 output",
          "Padding"
        ],
        "rows": [
          [
            "Man",
            "3 bytes",
            "TWFu",
            "None"
          ],
          [
            "Ma",
            "2 bytes",
            "TWE=",
            "One ="
          ],
          [
            "M",
            "1 byte",
            "TQ==",
            "Two =="
          ],
          [
            "Hello",
            "5 bytes",
            "SGVsbG8=",
            "One ="
          ]
        ],
        "note": "The = padding tells the decoder how many bytes of the final group were real data rather than zero-fill."
      }
    },
    {
      "h2": "Base64 is not encryption",
      "id": "not-encryption"
    },
    {
      "callout": "<strong>Never use Base64 to protect anything.</strong> It has no key, no secret and no security property. Decoding it is a single function call available in every programming language and in every browser's developer console. Storing a password, API key or personal data \"encoded in Base64\" gives exactly the same protection as storing it in plain text, with the added risk that it looks protected to a casual observer.",
      "warn": true
    },
    {
      "table": {
        "head": [
          "",
          "Encoding (Base64)",
          "Encryption (AES)",
          "Hashing (SHA-256)"
        ],
        "rows": [
          [
            "Purpose",
            "Safe transport",
            "Confidentiality",
            "Integrity / fingerprinting"
          ],
          [
            "Requires a key?",
            "No",
            "Yes",
            "No"
          ],
          [
            "Reversible?",
            "Yes, by anyone",
            "Yes, with the key",
            "No"
          ],
          [
            "Provides secrecy?",
            "None at all",
            "Yes",
            "Not applicable"
          ]
        ]
      }
    },
    {
      "h2": "Where Base64 is genuinely used",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Email attachments.</strong> MIME encodes binary attachments as Base64 because SMTP was designed for 7-bit text.",
        "<strong>Data URIs.</strong> Embedding a small image directly in CSS or HTML as <code>data:image/png;base64,...</code> saves an HTTP request.",
        "<strong>JSON Web Tokens.</strong> Each of the three JWT segments is URL-safe Base64.",
        "<strong>HTTP Basic authentication,</strong> which Base64-encodes the username and password - which is precisely why it must only be used over HTTPS.",
        "<strong>Binary data in JSON or XML,</strong> neither of which can carry raw bytes.",
        "<strong>Certificates and keys</strong> in PEM format, which wrap Base64 in header and footer lines."
      ]
    },
    {
      "callout": "<strong>Data URIs have a size limit worth respecting.</strong> Embedding an image as Base64 removes an HTTP request, which helps for tiny icons. For anything larger it hurts: the file grows 33%, it cannot be cached separately, and it blocks rendering of the stylesheet or document containing it. A few kilobytes is a sensible ceiling."
    },
    {
      "h2": "Standard versus URL-safe Base64",
      "id": "variants"
    },
    {
      "p": "Standard Base64 uses + and /, both of which have special meaning in URLs and would need percent-encoding. URL-safe Base64 substitutes them."
    },
    {
      "table": {
        "head": [
          "Character",
          "Standard",
          "URL-safe"
        ],
        "rows": [
          [
            "Index 62",
            "+",
            "-"
          ],
          [
            "Index 63",
            "/",
            "_"
          ],
          [
            "Padding",
            "=",
            "Often omitted entirely"
          ]
        ],
        "note": "JWTs use URL-safe Base64 without padding, which is why a JWT segment can be decoded by standard tools only after converting the characters back."
      }
    },
    {
      "h2": "UTF-8 and non-English text",
      "id": "utf8"
    },
    {
      "p": "Base64 operates on bytes, not characters, so text must be converted to bytes first. For anything beyond basic ASCII, that conversion must be UTF-8 - and getting it wrong is the most common Base64 bug."
    },
    {
      "ul": [
        "A naive JavaScript <code>btoa()</code> call throws an error on any character above U+00FF.",
        "The correct approach encodes to UTF-8 bytes first, then Base64-encodes those bytes.",
        "This tool handles UTF-8 correctly, so emoji, accents and CJK text all round-trip cleanly."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "What is Base64 encoding?",
      "a": "A method of representing binary data using 64 printable ASCII characters - A to Z, a to z, 0 to 9, plus and slash. It exists so binary data can pass safely through systems designed to carry text, such as email, JSON and URLs."
    },
    {
      "q": "Is Base64 encryption?",
      "a": "No, absolutely not. It has no key and no secret, and decoding it takes a single function call available in every language and every browser console. It provides no confidentiality at all - it is a transport format, not a security measure."
    },
    {
      "q": "Why is Base64 output larger than the input?",
      "a": "Because three bytes of input become four output characters, making the result about 33 percent larger. That expansion is the unavoidable cost of representing arbitrary bytes using only a restricted set of text-safe characters."
    },
    {
      "q": "What do the equals signs at the end mean?",
      "a": "They are padding. Base64 works in groups of three input bytes, so when the input length is not a multiple of three, one or two equals signs are added to tell the decoder how many bytes in the final group were real data."
    },
    {
      "q": "What is URL-safe Base64?",
      "a": "A variant that replaces the plus with a hyphen and the slash with an underscore, because both original characters have special meaning in URLs. Padding is often omitted too. JSON Web Tokens use this variant."
    },
    {
      "q": "Can Base64 handle emoji and non-English text?",
      "a": "Yes, provided the text is converted to UTF-8 bytes before encoding. This is the most common source of Base64 bugs - JavaScript's built-in btoa function fails on characters above U+00FF unless you encode to UTF-8 first. This tool handles it correctly."
    },
    {
      "q": "Should I embed images as Base64 data URIs?",
      "a": "Only small ones. Embedding removes an HTTP request, which helps for tiny icons. For larger images it hurts: the file grows 33 percent, it cannot be cached independently, and it blocks rendering of the document containing it. A few kilobytes is a reasonable limit."
    },
    {
      "q": "Why is HTTP Basic authentication considered insecure?",
      "a": "Because it merely Base64-encodes the username and password, which anyone intercepting the request can decode instantly. It is only acceptable over HTTPS, where the transport layer provides the actual protection."
    },
    {
      "q": "Is my data sent to a server?",
      "a": "No. Encoding and decoding happen entirely in your browser. Nothing is transmitted, logged or stored."
    }
  ],
  "related": [
    "security/hash-generator",
    "security/jwt-decoder",
    "developer/url-encode-decode",
    "developer/image-base64",
    "developer/json-formatter",
    "security/password-generator",
    "security/uuid-generator",
    "security/random-string"
  ]
};

export default content;
