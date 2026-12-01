// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Meta Title Checker",
  "intro": "Check if your meta title fits Google's display limit. Counts characters AND pixels (more accurate).",
  "title": "Meta Title Checker - Pixel Width &amp; Length",
  "ogTitle": "Meta Title Checker - Pixel Width &amp; Length",
  "description": "Free meta title length checker measuring pixel width, not just characters. See whether your title will be truncated in Google search results.",
  "keywords": "meta title checker, title tag length, SEO title length, pixel width title, title tag checker, google title truncation",
  "features": "Pixel width measurement, character count, live truncation preview",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Type your title",
      "text": "Enter the page title you want to check."
    },
    {
      "name": "Watch the width",
      "text": "Pixel width and character count update as you type."
    },
    {
      "name": "Adjust to fit",
      "text": "Keep it under the truncation threshold so nothing is cut off."
    }
  ],
  "body": [
    {
      "h2": "Why Google measures pixels, not characters",
      "id": "what"
    },
    {
      "lead": "Search result titles are truncated by width, not by character count. Google renders your title in a specific font at a specific size and cuts it when it exceeds the available space - currently around 580 pixels on desktop."
    },
    {
      "p": "This matters because characters are not equal in width. A capital W is roughly four times as wide as a lowercase i. A title of 60 narrow characters may fit comfortably while a title of 50 wide ones gets cut. Character counting is a rough proxy; pixel measurement is what actually decides."
    },
    {
      "takeaways": [
        "Truncation happens at roughly 580 pixels on desktop, not at a fixed character count.",
        "That corresponds to roughly 50-60 characters for typical English text.",
        "Put your most important words first, in case the title is cut.",
        "Google rewrites titles it considers unhelpful, regardless of length.",
        "Every page needs a distinct title - duplicates waste the snippet entirely."
      ]
    },
    {
      "h2": "How character width varies",
      "id": "width"
    },
    {
      "table": {
        "head": [
          "Characters",
          "Count",
          "Approximate pixel width"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "iiiiiiiiii",
            "10",
            "~40 px"
          ],
          [
            "nnnnnnnnnn",
            "10",
            "~90 px"
          ],
          [
            "MMMMMMMMMM",
            "10",
            "~150 px"
          ],
          [
            "WWWWWWWWWW",
            "10",
            "~160 px"
          ]
        ],
        "note": "Four titles, all exactly 10 characters, spanning a four-fold difference in width. This is why a character-count limit can only ever be an approximation."
      }
    },
    {
      "h2": "Writing a title that works",
      "id": "writing"
    },
    {
      "ol": [
        "<strong>Lead with the primary keyword.</strong> If the title is truncated, the end is what disappears.",
        "<strong>Make it unique across the site.</strong> Duplicate titles give search engines nothing to distinguish your pages by.",
        "<strong>Write for a person choosing between ten results,</strong> not for an algorithm.",
        "<strong>Keep the brand suffix short,</strong> or drop it on pages where the space is better used.",
        "<strong>Match the search intent.</strong> A title promising something the page does not deliver produces a click and an immediate bounce.",
        "<strong>Avoid keyword stuffing.</strong> It reads badly and tends to trigger a rewrite."
      ]
    },
    {
      "callout": "<strong>Google rewrites titles more often than most people realize.</strong> Studies have found it changes the displayed title for a substantial share of results, typically when the title is stuffed with keywords, identical across many pages, or a poor match for the query. A clear, specific, human title is the most reliable way to have your own version shown."
    },
    {
      "h2": "Title patterns that work",
      "id": "patterns"
    },
    {
      "table": {
        "head": [
          "Pattern",
          "Example",
          "Suits"
        ],
        "rows": [
          [
            "Primary keyword - modifier | Brand",
            "Mortgage Calculator - Monthly Payment &amp; Schedule | SwiftFigure",
            "Tools and product pages"
          ],
          [
            "How to [outcome]",
            "How to Calculate Compound Interest",
            "Guides and tutorials"
          ],
          [
            "[Number] [things] for [audience]",
            "12 Budget Templates for Freelancers",
            "List articles"
          ],
          [
            "[Thing] vs [Thing]: Which to Choose",
            "Lump Sum vs Monthly Investing: Which to Choose",
            "Comparison pages"
          ],
          [
            "[Keyword] [Year]",
            "Income Tax Slabs 2026",
            "Time-sensitive content"
          ]
        ],
        "note": "Separators are interchangeable. A pipe and a hyphen both work; pick one and use it consistently across the site."
      }
    },
    {
      "h2": "Desktop and mobile differ",
      "id": "devices"
    },
    {
      "table": {
        "head": [
          "Device",
          "Approximate width available",
          "Roughly how many characters"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "Desktop",
            "~580 px",
            "50-60"
          ],
          [
            "Mobile",
            "~920 px over two lines",
            "~55-70"
          ]
        ],
        "note": "Mobile often shows more because the title wraps to a second line. Designing for the desktop limit is the safe approach, since it is the tighter constraint."
      }
    },
    {
      "h2": "Title tag versus H1",
      "id": "h1"
    },
    {
      "p": "These are different things and serve different readers, though they often say similar things."
    },
    {
      "ul": [
        "<strong>The title tag</strong> lives in the head, appears in search results and the browser tab, and is written for someone deciding whether to click.",
        "<strong>The H1</strong> appears on the page itself and is written for someone who has already arrived.",
        "<strong>They can differ,</strong> and frequently should - the title may need a brand suffix and keyword that the on-page heading does not.",
        "<strong>Use exactly one H1 per page,</strong> describing what the page is about."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your content is analyzed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "How long should a meta title be?",
      "a": "Under about 580 pixels, which is roughly 50 to 60 characters of typical English text. Because Google truncates by width rather than character count, a title of wide characters can be cut sooner than a longer title of narrow ones."
    },
    {
      "q": "Why is pixel width used instead of character count?",
      "a": "Because characters have different widths. A capital W is around four times as wide as a lowercase i, so two titles of identical length can occupy very different amounts of space. Google renders the text and cuts it when it exceeds the available width."
    },
    {
      "q": "What happens if my title is too long?",
      "a": "It is truncated with an ellipsis, so the end is lost. This is why the most important words should come first. Very long titles are also more likely to be rewritten by Google entirely."
    },
    {
      "q": "Why does Google show a different title than mine?",
      "a": "Google rewrites titles it judges unhelpful for the query - typically ones that are keyword-stuffed, duplicated across many pages, or a poor match for what the searcher asked. A clear, specific, human-readable title is the most reliable way to have yours shown."
    },
    {
      "q": "Should my title tag match my H1?",
      "a": "They can differ, and often should. The title is written for someone deciding whether to click in a results page and may need a brand suffix. The H1 is for someone already on the page. Keeping them thematically aligned is sensible; making them identical is not required."
    },
    {
      "q": "Should I include my brand name in the title?",
      "a": "On most pages yes, as a short suffix, because it builds recognition and trust in the results page. On pages where the space is genuinely needed for descriptive words, dropping it is a reasonable trade."
    },
    {
      "q": "Do titles differ between mobile and desktop?",
      "a": "Mobile often displays more, because the title wraps to a second line rather than being cut at one. Designing for the desktop limit of around 580 pixels is safest, since it is the tighter of the two constraints."
    },
    {
      "q": "Does the title tag affect rankings?",
      "a": "Yes, it is one of the stronger on-page signals, though far less influential than content quality and links. Its larger practical effect is on click-through rate - it is the headline that decides whether your result gets chosen over the nine others on the page."
    }
  ],
  "related": [
    "seo/meta-description",
    "seo/serp-preview",
    "developer/meta-tag-generator",
    "text/slug-generator",
    "seo/keyword-density",
    "text/character-counter",
    "text/word-counter",
    "seo/utm-builder"
  ]
};

export default content;
