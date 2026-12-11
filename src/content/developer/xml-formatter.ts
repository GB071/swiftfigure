// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { XML_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: XML_SOURCES,
  "h1": "XML Formatter",
  "intro": "Pretty-print XML with proper indentation, validate it, or minify to one line.",
  "title": "XML Formatter - Pretty Print, Minify &amp; Validate",
  "ogTitle": "XML Formatter - Pretty Print &amp; Validate",
  "description": "Free XML formatter and validator. Pretty-print XML with proper indentation, minify it, or check it for well-formedness in your browser.",
  "keywords": "XML formatter, XML beautifier, pretty print XML, XML validator, format XML online, XML minifier",
  "features": "Indentation, minification, well-formedness checking",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your XML",
      "text": "Drop in the document you want to format."
    },
    {
      "name": "Choose format or minify",
      "text": "Pretty-print for reading, or strip whitespace for transport."
    },
    {
      "name": "Copy the result",
      "text": "The formatted output is ready to use."
    }
  ],
  "body": [
    {
      "h2": "Working with XML",
      "id": "what"
    },
    {
      "lead": "XML predates JSON as the standard data interchange format and remains deeply embedded in enterprise systems, document formats and configuration. SOAP APIs, RSS feeds, SVG images, Android layouts, Maven builds and Office documents are all XML underneath."
    },
    {
      "p": "This tool pretty-prints XML with consistent indentation, minifies it, and reports whether the document is well-formed."
    },
    {
      "takeaways": [
        "Well-formed means syntactically correct; valid means it also matches a schema.",
        "XML is case-sensitive and every element must be closed.",
        "Five characters must be escaped: &amp; &lt; &gt; &quot; and &apos;.",
        "Attributes cannot repeat within an element and must be quoted.",
        "Whitespace between elements may or may not be significant, depending on the schema."
      ]
    },
    {
      "h2": "Well-formed versus valid",
      "id": "wellformed-valid"
    },
    {
      "table": {
        "head": [
          "",
          "Well-formed",
          "Valid"
        ],
        "rows": [
          [
            "Checks",
            "XML syntax rules",
            "Conformance to a DTD or XSD schema"
          ],
          [
            "Elements properly nested and closed",
            "Required",
            "Required"
          ],
          [
            "Correct element names in the right order",
            "Not checked",
            "Required"
          ],
          [
            "Correct data types in attributes",
            "Not checked",
            "Required"
          ],
          [
            "Needs a schema",
            "No",
            "Yes"
          ]
        ],
        "note": "This tool checks well-formedness. Schema validation requires the corresponding XSD or DTD and is done with a dedicated validator."
      }
    },
    {
      "h2": "XML syntax rules",
      "id": "rules"
    },
    {
      "ul": [
        "<strong>Exactly one root element</strong> containing everything else.",
        "<strong>Every element must be closed</strong> - either <code>&lt;p&gt;...&lt;/p&gt;</code> or the self-closing <code>&lt;br/&gt;</code>.",
        "<strong>Elements must nest properly.</strong> Overlapping tags are invalid, unlike in forgiving HTML.",
        "<strong>Names are case-sensitive.</strong> <code>&lt;Name&gt;</code> and <code>&lt;name&gt;</code> are different elements.",
        "<strong>Attribute values must be quoted,</strong> with single or double quotes.",
        "<strong>Attribute names cannot repeat</strong> within the same element.",
        "<strong>Names must start</strong> with a letter, underscore or colon, never a digit. Names beginning with \"xml\" in any casing are reserved for the standard, so avoid them."
      ]
    },
    {
      "h2": "The five escaped characters",
      "id": "entities"
    },
    {
      "table": {
        "head": [
          "Character",
          "Entity",
          "Must escape?"
        ],
        "rows": [
          [
            "&amp;",
            "&amp;amp;",
            "Always"
          ],
          [
            "&lt;",
            "&amp;lt;",
            "Always"
          ],
          [
            "&gt;",
            "&amp;gt;",
            "Recommended"
          ],
          [
            "\"",
            "&amp;quot;",
            "Inside double-quoted attributes"
          ],
          [
            "'",
            "&amp;apos;",
            "Inside single-quoted attributes"
          ]
        ],
        "note": "An unescaped ampersand is the single most common cause of XML parse failures, because ampersands appear constantly in URLs inside attributes."
      }
    },
    {
      "callout": "<strong>CDATA sections</strong> let you include a block of text without escaping anything: <code>&lt;![CDATA[ ... ]]&gt;</code>. They are useful for embedding code or markup. The one thing they cannot contain is the sequence <code>]]&gt;</code> itself."
    },
    {
      "h2": "XML compared with JSON",
      "id": "vs-json"
    },
    {
      "table": {
        "head": [
          "",
          "XML",
          "JSON"
        ],
        "rows": [
          [
            "Verbosity",
            "High - closing tags repeat every name",
            "Low"
          ],
          [
            "Attributes",
            "Yes, distinct from child elements",
            "No - everything is a key"
          ],
          [
            "Comments",
            "Yes",
            "No"
          ],
          [
            "Namespaces",
            "Yes",
            "No"
          ],
          [
            "Schema validation",
            "Mature - XSD, DTD, RelaxNG",
            "JSON Schema, newer"
          ],
          [
            "Native to browsers",
            "Requires parsing",
            "Parses directly to objects"
          ],
          [
            "Mixed content",
            "Handles text mixed with markup",
            "Awkward"
          ],
          [
            "Typical use today",
            "Documents, enterprise systems, config",
            "Web APIs"
          ]
        ],
        "note": "XML remains the better choice for document-shaped data with mixed text and markup. JSON won the API space because it maps directly onto programming language data structures."
      }
    },
    {
      "h2": "Where you still meet XML",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>SVG</strong> - vector graphics are XML documents you can edit in a text editor.",
        "<strong>RSS and Atom</strong> feeds.",
        "<strong>Office documents.</strong> A .docx or .xlsx file is a zip archive full of XML.",
        "<strong>Android layouts</strong> and manifests.",
        "<strong>Maven, Ant and many build tools.</strong>",
        "<strong>SOAP web services,</strong> still widespread in banking, insurance and government.",
        "<strong>XML sitemaps</strong> for search engines."
      ]
    },
    {
      "h2": "Security notes",
      "id": "security"
    },
    {
      "callout": "<strong>XML parsers have a dangerous default.</strong> XML External Entity (XXE) processing lets a document instruct the parser to read local files or make network requests, and many parsers historically enabled it by default. It has been used to read server configuration files and to pivot into internal networks. When parsing untrusted XML, disable external entity resolution and DTD processing explicitly.",
      "warn": true
    },
    {
      "p": "A related risk is the \"billion laughs\" attack, in which nested entity definitions expand exponentially and exhaust memory. Disabling DTD processing addresses both."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "What does formatting XML do?",
      "a": "It adds consistent indentation and line breaks so the document structure is readable, without changing any content. Minifying does the reverse, stripping whitespace between elements to reduce size."
    },
    {
      "q": "What is the difference between well-formed and valid XML?",
      "a": "Well-formed means the document follows XML syntax rules - one root element, everything closed and properly nested, attributes quoted. Valid additionally means it conforms to a schema defining which elements may appear where. This tool checks well-formedness."
    },
    {
      "q": "Why does my XML fail to parse?",
      "a": "The most common cause is an unescaped ampersand, which appears constantly in URLs inside attributes and must be written as &amp;amp;. Other frequent causes are unclosed elements, mismatched case in tag names, and more than one root element."
    },
    {
      "q": "Which characters must be escaped in XML?",
      "a": "Ampersand and less-than always, greater-than by convention, and quote characters inside attribute values using the matching quote style. There are five predefined entities: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos;."
    },
    {
      "q": "What is a CDATA section?",
      "a": "A block that tells the parser to treat its contents as literal text with no markup interpretation, written as an opening CDATA marker and a closing one. It is useful for embedding code or HTML without escaping every character. It cannot contain the closing sequence itself."
    },
    {
      "q": "Is XML still used?",
      "a": "Extensively. SVG graphics, RSS feeds, Office documents, Android layouts, Maven builds, XML sitemaps and SOAP web services are all XML. JSON displaced it for web APIs, but XML remains dominant for documents and in enterprise systems."
    },
    {
      "q": "Should I use XML or JSON?",
      "a": "JSON for web APIs, where it maps directly onto programming language data structures and is far less verbose. XML for document-shaped data with mixed text and markup, where you need namespaces, comments or mature schema validation."
    },
    {
      "q": "What is an XXE vulnerability?",
      "a": "XML External Entity processing allows a document to instruct the parser to read local files or make network requests. Many parsers historically enabled it by default, and it has been used to read server configuration and reach internal networks. Disable external entities and DTD processing when parsing untrusted XML."
    }
  ],
  "related": [
    "developer/json-formatter",
    "developer/json-validator",
    "developer/json-to-csv",
    "developer/csv-to-json",
    "developer/regex-tester",
    "developer/url-encode-decode",
    "security/base64",
    "security/hash-generator"
  ]
};

export default content;
