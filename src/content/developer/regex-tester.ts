// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Regex Tester",
  "intro": "Test JavaScript regular expressions against any text. Matches highlighted in real-time.",
  "title": "Regex Tester - Live Match Highlighting &amp; Groups",
  "ogTitle": "Regex Tester - Live Match Highlighting",
  "description": "Free regex tester with live match highlighting, capture groups and flag support. Test JavaScript regular expressions in your browser.",
  "keywords": "regex tester, regular expression tester, regex online, test regex, regex debugger, javascript regex",
  "features": "Live match highlighting, capture groups, flags, browser-only",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Enter your pattern",
      "text": "Type the regular expression you want to test."
    },
    {
      "name": "Set the flags",
      "text": "Enable global, case-insensitive, multiline and others as needed."
    },
    {
      "name": "Paste test text",
      "text": "Matches are highlighted live as you type."
    }
  ],
  "body": [
    {
      "h2": "What regular expressions do",
      "id": "what"
    },
    {
      "lead": "A regular expression is a pattern that describes a set of strings. Given a pattern and some text, a regex engine finds every part of the text matching that pattern - which makes regex the standard tool for searching, validating, extracting and replacing text."
    },
    {
      "p": "They have a well-earned reputation for being hard to read. Building one incrementally against real test data, which is what this tester is for, is considerably more productive than writing one in your head and hoping."
    },
    {
      "takeaways": [
        "Build patterns incrementally and test against real data as you go.",
        "Quantifiers are greedy by default - add ? to make them lazy.",
        "Anchors ^ and $ change meaning with the multiline flag.",
        "Escape characters that have special meaning if you mean them literally.",
        "Do not parse HTML with regex; use a real parser."
      ]
    },
    {
      "h2": "Core syntax",
      "id": "syntax"
    },
    {
      "table": {
        "head": [
          "Pattern",
          "Matches"
        ],
        "rows": [
          [
            ".",
            "Any character except a newline"
          ],
          [
            "\\d",
            "Any digit, 0-9"
          ],
          [
            "\\w",
            "Any word character: letter, digit or underscore"
          ],
          [
            "\\s",
            "Any whitespace"
          ],
          [
            "\\D \\W \\S",
            "The negation of each of the above"
          ],
          [
            "[abc]",
            "Any one of a, b or c"
          ],
          [
            "[^abc]",
            "Any character except a, b or c"
          ],
          [
            "[a-z]",
            "Any character in the range"
          ],
          [
            "^",
            "Start of string, or of a line with the m flag"
          ],
          [
            "$",
            "End of string, or of a line with the m flag"
          ],
          [
            "\\b",
            "A word boundary"
          ]
        ]
      }
    },
    {
      "h2": "Quantifiers",
      "id": "quantifiers"
    },
    {
      "table": {
        "head": [
          "Quantifier",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "*",
            "Zero or more",
            "ab*c matches ac, abc, abbc"
          ],
          [
            "+",
            "One or more",
            "ab+c matches abc, abbc, not ac"
          ],
          [
            "?",
            "Zero or one",
            "colou?r matches color and colour"
          ],
          [
            "{n}",
            "Exactly n",
            "\\d{4} matches a four-digit year"
          ],
          [
            "{n,}",
            "n or more",
            "\\d{3,} matches three or more digits"
          ],
          [
            "{n,m}",
            "Between n and m",
            "\\d{2,4} matches two to four digits"
          ],
          [
            "*? +? ??",
            "The lazy versions",
            "Match as little as possible"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Greedy versus lazy, the classic example.</strong> Against <code>&lt;a&gt;&lt;b&gt;</code>, the pattern <code>&lt;.*&gt;</code> matches the whole string, because <code>*</code> takes as much as it can and then backtracks only enough to let the final <code>&gt;</code> match. The lazy version <code>&lt;.*?&gt;</code> matches just <code>&lt;a&gt;</code>. This single behavior accounts for a large share of confusing regex results."
    },
    {
      "h2": "Groups and references",
      "id": "groups"
    },
    {
      "table": {
        "head": [
          "Syntax",
          "Meaning"
        ],
        "rows": [
          [
            "(abc)",
            "Capturing group - the match is kept"
          ],
          [
            "(?:abc)",
            "Non-capturing group - grouping only"
          ],
          [
            "(?&lt;name&gt;abc)",
            "Named capturing group"
          ],
          [
            "\\1",
            "Backreference to the first captured group"
          ],
          [
            "$1 (\\1 works only inside the pattern)",
            "Reference to a group in the replacement string"
          ],
          [
            "a|b",
            "Alternation - matches a or b"
          ]
        ],
        "note": "Use non-capturing groups when you only need grouping for alternation or quantification. It keeps the capture numbering clean and is marginally faster."
      }
    },
    {
      "h2": "Lookarounds",
      "id": "lookarounds"
    },
    {
      "table": {
        "head": [
          "Syntax",
          "Name",
          "Matches"
        ],
        "rows": [
          [
            "(?=abc)",
            "Positive lookahead",
            "A position followed by abc"
          ],
          [
            "(?!abc)",
            "Negative lookahead",
            "A position not followed by abc"
          ],
          [
            "(?&lt;=abc)",
            "Positive lookbehind",
            "A position preceded by abc"
          ],
          [
            "(?&lt;!abc)",
            "Negative lookbehind",
            "A position not preceded by abc"
          ]
        ],
        "note": "Lookarounds are zero-width: they assert a condition without consuming characters, so the matched text does not include them."
      }
    },
    {
      "p": "A common use is password validation - <code>(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}</code> requires at least one digit, one lowercase and one uppercase letter in a string of eight or more characters. Though as the <a href=\"/security/password-generator\">password generator</a> page argues, composition rules of this kind are poor security practice."
    },
    {
      "h2": "Flags",
      "id": "flags"
    },
    {
      "table": {
        "head": [
          "Flag",
          "Name",
          "Effect"
        ],
        "rows": [
          [
            "g",
            "Global",
            "Find all matches, not just the first"
          ],
          [
            "i",
            "Ignore case",
            "Case-insensitive matching"
          ],
          [
            "m",
            "Multiline",
            "^ and $ match at line boundaries"
          ],
          [
            "s",
            "Dot all",
            ". also matches newlines"
          ],
          [
            "u",
            "Unicode",
            "Enables full Unicode and \\p{...} property escapes"
          ],
          [
            "y",
            "Sticky",
            "Match only from the exact lastIndex position"
          ]
        ]
      }
    },
    {
      "h2": "Catastrophic backtracking",
      "id": "performance"
    },
    {
      "callout": "<strong>A badly constructed regex can hang your application.</strong> Patterns with nested quantifiers over overlapping character sets - <code>(a+)+b</code> is the textbook example - can take exponential time on input that nearly matches but ultimately does not. Each extra character can double the time, so a string of 30 or so characters can take seconds to minutes and longer inputs far more. This is a real denial-of-service vector known as ReDoS, and it has taken down production systems.",
      "warn": true
    },
    {
      "ul": [
        "<strong>Avoid nested quantifiers</strong> such as <code>(x+)+</code> or <code>(a|a)*</code>.",
        "<strong>Make character classes mutually exclusive</strong> so the engine has no ambiguous choices to backtrack through.",
        "<strong>Anchor patterns</strong> where possible to limit the search space.",
        "<strong>Set a timeout</strong> when running regex against user-supplied input.",
        "<strong>Prefer a parser</strong> for structured formats rather than an elaborate regex."
      ]
    },
    {
      "h2": "When not to use regex",
      "id": "limits"
    },
    {
      "ul": [
        "<strong>HTML and XML.</strong> They are nested and recursive; regex fundamentally cannot handle arbitrary nesting. Use a parser.",
        "<strong>JSON.</strong> Same reason - use a JSON parser.",
        "<strong>Email validation.</strong> The fully correct pattern is enormous and still does not prove an address exists. Check for an @ with something either side and send a confirmation.",
        "<strong>CSV with quoted fields,</strong> where the delimiter can appear inside data.",
        "<strong>Anything you can do with simple string functions.</strong> A regex for something <code>startsWith</code> handles is harder to read and slower."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "What is a regular expression?",
      "a": "A pattern describing a set of strings. A regex engine takes the pattern and some text and finds every part of the text that matches, which makes it the standard tool for searching, validating, extracting and replacing text."
    },
    {
      "q": "What is the difference between greedy and lazy quantifiers?",
      "a": "Greedy quantifiers match as much as possible then backtrack; lazy ones, written with a trailing question mark, match as little as possible. Against &quot;&lt;a&gt;&lt;b&gt;&quot;, the pattern &lt;.*&gt; matches everything while &lt;.*?&gt; matches only the first tag."
    },
    {
      "q": "What does the global flag do?",
      "a": "It makes the engine find every match rather than stopping at the first. Without it, methods like replace change only the first occurrence, which is a frequent source of confusion."
    },
    {
      "q": "What is a non-capturing group?",
      "a": "A group written (?:...) that provides grouping for alternation or quantification without storing the match. It keeps your capture group numbering clean and avoids the small cost of capturing text you do not need."
    },
    {
      "q": "What are lookaheads and lookbehinds?",
      "a": "Zero-width assertions that check whether a position is followed or preceded by a pattern, without consuming any characters. They are useful for conditions such as \"a digit not preceded by a currency symbol\", or for requiring several character types in a password."
    },
    {
      "q": "Why should I not parse HTML with regex?",
      "a": "Because HTML is nested and arbitrarily recursive, and regular expressions cannot express arbitrary nesting - it is a fundamental limitation, not a matter of writing a cleverer pattern. Use a proper HTML parser, which every language has."
    },
    {
      "q": "What is catastrophic backtracking?",
      "a": "A performance failure where a pattern with nested quantifiers over overlapping character sets takes exponential time on input that nearly matches. The time doubles with each extra character, so short strings can already take seconds and longer ones effectively forever. It is a genuine denial-of-service vector called ReDoS and has brought down production systems."
    },
    {
      "q": "How should I validate an email address?",
      "a": "Loosely. Check there is an @ with something either side and a dot in the domain, then send a confirmation email. The fully RFC-compliant pattern is enormous, rejects some valid addresses, and still cannot tell you whether the mailbox exists."
    },
    {
      "q": "Is my pattern or test data sent anywhere?",
      "a": "No. Everything runs in your browser using the JavaScript regex engine. Nothing is transmitted or stored."
    }
  ],
  "related": [
    "developer/json-formatter",
    "text/extract-urls",
    "text/extract-emails",
    "developer/url-encode-decode",
    "developer/xml-formatter",
    "developer/csv-to-json",
    "developer/json-validator",
    "security/hash-generator"
  ]
};

export default content;
