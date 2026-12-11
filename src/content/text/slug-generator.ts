// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Slug Generator",
  "intro": "Turn any title into a clean URL slug. Removes special characters, lowercases everything, and joins with a separator.",
  "title": "Slug Generator - SEO-Friendly URL Slugs",
  "ogTitle": "Slug Generator - SEO-Friendly URL Slugs",
  "description": "Free URL slug generator. Turn any title into a clean, lowercase, SEO-friendly slug with hyphens, and accents and letters like the German ß spelled out.",
  "keywords": "slug generator, URL slug, SEO friendly URL, permalink generator, title to slug, url slugify",
  "features": "Lowercase hyphenated output, accent removal, custom separator",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter your title",
      "text": "Paste the page or post title you want to turn into a slug."
    },
    {
      "name": "Choose a separator",
      "text": "Hyphens are the SEO-standard choice."
    },
    {
      "name": "Copy the slug",
      "text": "The cleaned URL-safe slug is generated instantly."
    }
  ],
  "body": [
    {
      "h2": "What is a URL slug?",
      "id": "what"
    },
    {
      "lead": "A slug is the human-readable part of a URL that identifies a specific page - the \"seo-friendly-url-slugs\" at the end of this page's address. It is what turns an opaque address like /post?id=4821 into something a person can read, remember and trust before clicking."
    },
    {
      "p": "Slugs matter for search: they appear in results, they are used as anchor text when people copy a link, and search engines treat the words in them as a signal about the page. They also matter for humans, who are measurably more likely to click a URL they can understand."
    },
    {
      "takeaways": [
        "Use lowercase letters, numbers and hyphens only.",
        "Google recommends hyphens rather than underscores to separate words.",
        "Keep slugs short - three to five meaningful words is usually enough.",
        "Remove stop words unless they change the meaning.",
        "Never change a published slug without setting up a 301 redirect."
      ]
    },
    {
      "h2": "What the generator does",
      "id": "method"
    },
    {
      "ol": [
        "<strong>Converts to lowercase,</strong> because some servers treat URLs as case-sensitive.",
        "<strong>Transliterates accented characters</strong> - \"café\" becomes \"cafe\", \"Zürich\" becomes \"zurich\", and letters without a plain base letter are spelled out: \"Straße\" becomes \"strasse\", \"smørrebrød\" becomes \"smorrebrod\". Other scripts, such as Cyrillic or Chinese, are dropped, so write those slugs by hand.",
        "<strong>Replaces spaces with hyphens.</strong>",
        "<strong>Strips punctuation and special characters</strong> that would need percent-encoding.",
        "<strong>Collapses repeated separators</strong> so you never get a double hyphen.",
        "<strong>Trims leading and trailing separators.</strong>"
      ]
    },
    {
      "h2": "Examples",
      "id": "examples"
    },
    {
      "table": {
        "head": [
          "Original title",
          "Generated slug"
        ],
        "rows": [
          [
            "10 Best Coffee Shops in Paris!",
            "10-best-coffee-shops-in-paris"
          ],
          [
            "What's the Difference Between X & Y?",
            "whats-the-difference-between-x-y"
          ],
          [
            "Café Culture: A Guide (2026 Edition)",
            "cafe-culture-a-guide-2026-edition"
          ],
          [
            "   Extra   Spaces   Everywhere   ",
            "extra-spaces-everywhere"
          ],
          [
            "C++ vs C#: Which Should I Learn?",
            "c-vs-c-which-should-i-learn"
          ]
        ],
        "note": "Note the last row: symbols that carry meaning, such as ++ and #, are stripped entirely. Titles that depend on symbols usually need a manually written slug."
      }
    },
    {
      "h2": "What makes a good slug",
      "id": "best-practice"
    },
    {
      "table": {
        "head": [
          "Do",
          "Avoid",
          "Why"
        ],
        "rows": [
          [
            "best-running-shoes",
            "the-10-best-running-shoes-for-beginners-in-2026",
            "Shorter is more readable and ages better"
          ],
          [
            "hyphens-between-words",
            "underscores_between_words",
            "Search engines treat hyphens as word separators"
          ],
          [
            "all-lowercase",
            "Mixed-Case-Slug",
            "Avoids duplicate-URL problems on case-sensitive servers"
          ],
          [
            "plain-ascii",
            "café-münchen",
            "Non-ASCII gets percent-encoded and looks broken when copied"
          ],
          [
            "descriptive-words",
            "p=4821",
            "Users and search engines can both read it"
          ],
          [
            "stable-forever",
            "changed-after-publishing",
            "Changing a live URL breaks links unless you redirect"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Leave the year out unless the content is genuinely time-bound.</strong> A slug like /best-laptops-2026 forces you either to publish a new page every year or to keep a stale year in the URL. /best-laptops lets you update the same page indefinitely and keep its accumulated authority."
    },
    {
      "h2": "Stop words: remove or keep?",
      "id": "stop-words"
    },
    {
      "p": "Stop words are common words such as \"the\", \"a\", \"and\", \"of\" and \"in\" that carry little search meaning. Removing them shortens slugs, which is usually good - but not always. The generator keeps every word, so delete stop words by hand where it helps."
    },
    {
      "ul": [
        "<strong>Remove them</strong> when the meaning survives: \"the-history-of-coffee\" to  \"history-coffee\" reads fine.",
        "<strong>Keep them</strong> when removal changes or obscures the meaning. \"war-of-the-roses\" should not become \"war-roses\".",
        "<strong>Always keep them</strong> in a brand name, quoted phrase or established title."
      ]
    },
    {
      "h2": "Changing a slug after publishing",
      "id": "changing"
    },
    {
      "p": "This is where real damage gets done. Changing a published URL breaks every existing link to it, including links from other sites, which are the single most valuable thing an established page has."
    },
    {
      "ol": [
        "<strong>Set up a 301 redirect</strong> from the old slug to the new one before or at the moment of the change.",
        "<strong>Update internal links</strong> across your own site so they point directly at the new URL.",
        "<strong>Resubmit the URL</strong> in your search console so the change is discovered quickly.",
        "<strong>Expect a temporary ranking dip</strong> of a few weeks while the change settles.",
        "<strong>Keep the redirect permanently.</strong> Old links can keep sending traffic for years."
      ]
    },
    {
      "callout": "<strong>The simplest advice: get it right the first time.</strong> A slug costs nothing to think about before publishing and can be expensive to change afterwards. Decide on it deliberately rather than accepting whatever your CMS auto-generates from a long headline."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is a URL slug?",
      "a": "The readable portion of a URL that identifies a specific page - for example \"seo-friendly-url-slugs\" at the end of an address. It replaces opaque identifiers like ?id=4821 with words that people and search engines can both understand."
    },
    {
      "q": "Should I use hyphens or underscores in a URL?",
      "a": "Hyphens. Search engines treat hyphens as word separators but historically treated underscores as joiners, meaning my_blog_post could be read as a single token. Hyphens are the universal convention for URL slugs."
    },
    {
      "q": "How long should a slug be?",
      "a": "Short enough to read at a glance - usually three to five meaningful words. Long slugs get truncated in search results, are awkward to share, and dilute the emphasis on your key terms."
    },
    {
      "q": "Should I remove stop words from slugs?",
      "a": "Usually yes, when the meaning survives without them. \"the-history-of-coffee\" works fine as \"history-coffee\". Keep them when removal changes the meaning, as in \"war-of-the-roses\", or when they are part of a brand or quoted title."
    },
    {
      "q": "Can I change a slug after publishing?",
      "a": "You can, but you must set up a 301 redirect from the old URL to the new one, or you will break every existing link and lose the accumulated search value. Also update internal links and expect a short ranking dip while the change settles."
    },
    {
      "q": "Should slugs include the year?",
      "a": "Only if the content is genuinely tied to that year. Putting 2026 in the slug forces you either to publish a fresh page annually or to leave a stale year in the URL. Omitting it lets you update the same page indefinitely and keep its authority."
    },
    {
      "q": "Can slugs contain uppercase letters or accents?",
      "a": "Technically yes, but neither is a good idea. Some servers treat URLs as case-sensitive, so mixed case can create duplicate-content problems. Accented characters get percent-encoded and look broken when the URL is copied and pasted."
    },
    {
      "q": "Do slugs actually affect SEO?",
      "a": "Modestly and indirectly. The words in a slug are a minor ranking signal, but the bigger effects are on click-through rate - people prefer readable URLs - and on the anchor text used when others link to you. Content quality matters far more."
    }
  ],
  "related": [
    "text/case-converter",
    "text/title-case",
    "seo/meta-description",
    "text/character-counter",
    "text/word-counter",
    "text/extract-urls",
    "text/remove-extra-spaces",
    "seo/keyword-density"
  ]
};

export default content;
