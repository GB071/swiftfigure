// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "URL Extractor",
  "intro": "Pull all URLs out of any text. Choose to include or exclude http(s) protocol.",
  "title": "URL Extractor - Pull Links Out of Any Text",
  "ogTitle": "URL Extractor - Pull Links Out of Any Text",
  "description": "Free URL extractor. Find every link in a block of text or HTML, deduplicate and sort the results, entirely in your browser.",
  "keywords": "URL extractor, extract links from text, find URLs, link extractor, get all links, URL parser",
  "features": "Regex-based URL extraction, deduplication, sorting, browser-only processing",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your text or HTML",
      "text": "Drop in any content containing links."
    },
    {
      "name": "Extract",
      "text": "Every URL is found and listed."
    },
    {
      "name": "Copy the results",
      "text": "Deduplicated and sorted links are ready to copy."
    }
  ],
  "body": [
    {
      "h2": "Getting every link out of a block of text",
      "id": "what"
    },
    {
      "lead": "This tool scans text or HTML source and pulls out every URL it contains, removing duplicates and sorting the results. It saves a great deal of manual copying when auditing a page, checking a document's references, or cleaning up an export."
    },
    {
      "takeaways": [
        "Matches http and https URLs, with query strings and fragments preserved.",
        "Results are deduplicated and sorted.",
        "Trailing punctuation is a common source of malformed matches.",
        "Extraction is not validation - a well-formed URL may still be dead.",
        "Everything runs locally in your browser."
      ]
    },
    {
      "h2": "What gets matched",
      "id": "method"
    },
    {
      "p": "The pattern looks for a scheme, followed by a host, followed by an optional path, query and fragment:"
    },
    {
      "formula": "\\b(?:https?:\\/\\/|www\\.)[^\\s\"'&lt;&gt;]+"
    },
    {
      "table": {
        "head": [
          "Input",
          "Extracted",
          "Note"
        ],
        "rows": [
          [
            "https://example.com",
            "https://example.com",
            "Standard"
          ],
          [
            "http://a.com/path?q=1#top",
            "Full URL with query and fragment",
            "Query strings preserved"
          ],
          [
            "&lt;a href=\"https://x.com\"&gt;",
            "https://x.com",
            "Works on raw HTML"
          ],
          [
            "See https://example.com.",
            "https://example.com",
            "Trailing full stop trimmed"
          ],
          [
            "www.example.com",
            "Matched",
            "Starts with www."
          ],
          [
            "ftp://files.example.com",
            "Not matched",
            "Only http and https"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Trailing punctuation is the classic extraction bug.</strong> In the sentence \"Visit https://example.com.\" the full stop is not part of the URL, but a naive pattern grabs it. Parentheses cause the same problem - a URL inside brackets often ends up with a stray closing bracket attached. This tool drops sentence punctuation from the end of each link, and a closing bracket unless the link itself opened one (as in Wikipedia addresses such as /wiki/Foo_(bar)). A link that genuinely ends in a full stop is rare, but it would lose it, so check those by hand."
    },
    {
      "h2": "Anatomy of a URL",
      "id": "anatomy"
    },
    {
      "p": "Understanding the parts helps when you need to filter or clean the results:"
    },
    {
      "table": {
        "head": [
          "Part",
          "Example",
          "What it is"
        ],
        "rows": [
          [
            "Scheme",
            "https",
            "The protocol used"
          ],
          [
            "Subdomain",
            "blog",
            "An optional prefix on the host"
          ],
          [
            "Domain",
            "example",
            "The registered name"
          ],
          [
            "TLD",
            ".com",
            "The top-level domain"
          ],
          [
            "Port",
            ":8080",
            "Optional; defaults to 80 or 443"
          ],
          [
            "Path",
            "/articles/2026/post",
            "Location of the resource"
          ],
          [
            "Query string",
            "?utm_source=news&id=5",
            "Parameters after the question mark"
          ],
          [
            "Fragment",
            "#section-2",
            "An in-page anchor, never sent to the server"
          ]
        ]
      }
    },
    {
      "h2": "Common uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Auditing outbound links</strong> on a page before publishing.",
        "<strong>Collecting references</strong> from a research document.",
        "<strong>Extracting links from an email or chat export</strong> to check them.",
        "<strong>Building a list of URLs to submit</strong> to a crawler or link checker.",
        "<strong>Finding tracking parameters</strong> across a set of campaign links.",
        "<strong>Migration work,</strong> where you need every URL referenced in old content."
      ]
    },
    {
      "h2": "Cleaning tracking parameters",
      "id": "tracking"
    },
    {
      "p": "Extracted URLs frequently carry campaign parameters that are irrelevant to the destination. The common ones are worth recognizing:"
    },
    {
      "table": {
        "head": [
          "Parameter",
          "Added by",
          "Safe to strip?"
        ],
        "rows": [
          [
            "utm_source, utm_medium, utm_campaign",
            "Google Analytics tagging",
            "Yes, for reference purposes"
          ],
          [
            "fbclid",
            "Facebook click tracking",
            "Yes"
          ],
          [
            "gclid",
            "Google Ads click tracking",
            "Yes"
          ],
          [
            "ref, referrer",
            "Various referral schemes",
            "Usually"
          ],
          [
            "?id=, ?page=",
            "Application parameters",
            "No - often required"
          ]
        ],
        "note": "Strip tracking parameters when storing URLs for reference, but be careful: some applications use query parameters that genuinely identify the page. Removing those breaks the link."
      }
    },
    {
      "p": "The <a href=\"/seo/utm-builder\">UTM builder</a> is the corresponding tool for constructing tagged links properly in the first place."
    },
    {
      "h2": "Extraction is not validation",
      "id": "validation"
    },
    {
      "ul": [
        "<strong>A well-formed URL can be completely dead.</strong> The pattern checks shape, not existence.",
        "<strong>Links rot steadily.</strong> A meaningful proportion of links in any document more than a few years old will have broken.",
        "<strong>Redirects hide the real destination.</strong> Shortened links in particular reveal nothing about where they lead.",
        "<strong>Never open an extracted URL blindly</strong> if the source text was untrusted - check the domain first."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How does the URL extractor work?",
      "a": "It scans your text with a regular expression matching http and https URLs, capturing the scheme, host, path, query string and fragment. Matches are then deduplicated and sorted alphabetically."
    },
    {
      "q": "Does it extract URLs from HTML?",
      "a": "Yes. It works on raw HTML source as well as plain text, so pasting a page's source will pull out the URLs from href and src attributes along with any written in the visible text."
    },
    {
      "q": "Why do some extracted URLs have a stray full stop or bracket?",
      "a": "Punctuation immediately after a URL is ambiguous - a pattern cannot always tell whether a trailing dot belongs to the URL or ends the sentence. This tool removes trailing full stops, commas, colons, semicolons, quote marks and unmatched closing brackets, which is right for links written in prose. Other extractors may not, so check the last character of links from them."
    },
    {
      "q": "Will it find URLs without http or https?",
      "a": "Links starting with www. are matched, such as www.example.com. Other bare hostnames such as example.com are not, because matching every word with a dot would pick up enormous numbers of false positives from ordinary text."
    },
    {
      "q": "Does it check whether the links work?",
      "a": "No. It extracts URLs based on their shape only. A perfectly well-formed URL can point to a page that no longer exists. Use a dedicated link checker to test whether they actually resolve."
    },
    {
      "q": "Should I remove tracking parameters from extracted URLs?",
      "a": "Usually yes when storing links for reference - utm_source, fbclid and gclid add nothing to the destination. Be careful with parameters like ?id= or ?page=, which often identify the actual content and cannot be removed without breaking the link."
    },
    {
      "q": "Is it safe to open extracted URLs?",
      "a": "Only if you trust the source. Check the domain before clicking anything extracted from untrusted text, and be especially wary of shortened links, which reveal nothing about their destination until you follow them."
    },
    {
      "q": "Is my text uploaded anywhere?",
      "a": "No. Extraction runs entirely in your browser and nothing is transmitted or stored. Closing the tab discards everything."
    }
  ],
  "related": [
    "text/extract-emails",
    "text/slug-generator",
    "developer/regex-tester",
    "text/word-counter",
    "text/character-counter",
    "text/remove-extra-spaces",
    "text/html-text",
    "seo/keyword-density"
  ]
};

export default content;
