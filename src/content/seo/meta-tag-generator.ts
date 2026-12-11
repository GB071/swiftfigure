// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Meta Tag Generator",
  "intro": "Build SEO, Open Graph (Facebook/LinkedIn) and Twitter Card meta tags. Copy and paste into your &lt;head&gt;.",
  "title": "Meta Tag Generator - SEO, Open Graph &amp; Twitter",
  "ogTitle": "Meta Tag Generator - SEO &amp; Social",
  "description": "Free meta tag generator for SEO, Open Graph and Twitter Cards. Fill in your page details and copy complete, correct head markup.",
  "keywords": "meta tag generator, open graph tags, twitter card generator, SEO meta tags, og tags, social meta tags",
  "features": "SEO, Open Graph and Twitter Card tags, copy-ready head markup",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Enter your page details",
      "text": "Title, description, URL and image."
    },
    {
      "name": "Review the generated tags",
      "text": "SEO, Open Graph and Twitter Card markup is produced together."
    },
    {
      "name": "Paste into your head",
      "text": "Copy the block into the head section of your page."
    }
  ],
  "body": [
    {
      "h2": "What meta tags do",
      "id": "what"
    },
    {
      "lead": "Meta tags sit in the head of an HTML document and describe the page to machines rather than to visitors. Search engines use them to build result snippets; social platforms use them to build link previews; browsers use some of them to control rendering behavior."
    },
    {
      "p": "They do not directly determine your ranking - content and links do that - but they heavily influence whether someone clicks your result once it appears, which is the part you actually control."
    },
    {
      "takeaways": [
        "Title and description shape the search snippet and drive click-through rate.",
        "Open Graph tags control how links look on Facebook, LinkedIn, WhatsApp and Slack.",
        "Twitter Card tags fall back to Open Graph if omitted.",
        "A canonical URL is essential wherever the same content is reachable at more than one address.",
        "The meta keywords tag has been ignored by search engines for many years."
      ]
    },
    {
      "h2": "Essential SEO tags",
      "id": "seo"
    },
    {
      "table": {
        "head": [
          "Tag",
          "Purpose",
          "Guidance"
        ],
        "rows": [
          [
            "title",
            "The clickable headline in search results",
            "50-60 characters; unique per page"
          ],
          [
            "meta description",
            "The snippet beneath the title",
            "150-160 characters; write it as ad copy"
          ],
          [
            "link canonical",
            "Names the preferred URL for this content",
            "Essential when duplicates exist"
          ],
          [
            "meta robots",
            "Controls indexing and following",
            "Only needed to deviate from the default"
          ],
          [
            "meta viewport",
            "Mobile rendering",
            "Required on every page"
          ],
          [
            "html lang",
            "Declares the language",
            "Helps screen readers and browsers (Google ignores it for language)"
          ]
        ],
        "note": "The meta keywords tag is obsolete. Google confirmed it ignores the tag entirely, and it has no effect on ranking anywhere that matters."
      }
    },
    {
      "callout": "<strong>The description is not a ranking factor, but it is a click factor.</strong> Google frequently rewrites descriptions to match the query, but a well-written one is used as-is more often than a poor one, and it is the only sales copy you get in the results page. Write it for a human deciding whether to click."
    },
    {
      "h2": "Open Graph tags",
      "id": "open-graph"
    },
    {
      "p": "Open Graph was created by Facebook and is now the de facto standard used by LinkedIn, WhatsApp, Slack, Discord, Signal and most messaging apps."
    },
    {
      "table": {
        "head": [
          "Property",
          "Required?",
          "Notes"
        ],
        "rows": [
          [
            "og:title",
            "Yes",
            "Can differ from the SEO title"
          ],
          [
            "og:description",
            "Recommended",
            "Two to four lines is usually shown"
          ],
          [
            "og:image",
            "Yes",
            "Absolute URL; 1200×630 is the safe size"
          ],
          [
            "og:url",
            "Yes",
            "The canonical absolute URL"
          ],
          [
            "og:type",
            "Yes",
            "website, article, product and others"
          ],
          [
            "og:site_name",
            "Recommended",
            "Your site or brand name"
          ],
          [
            "og:locale",
            "Optional",
            "For example en_GB"
          ],
          [
            "article:published_time",
            "For articles",
            "ISO 8601 format"
          ]
        ]
      }
    },
    {
      "callout": "<strong>og:image must be an absolute URL.</strong> A relative path such as /images/share.png will simply not work - crawlers fetch the image independently and have no page context to resolve it against. Always include the full scheme and domain. This is the single most common Open Graph mistake.",
      "warn": true
    },
    {
      "h2": "Twitter Card tags",
      "id": "twitter"
    },
    {
      "table": {
        "head": [
          "Tag",
          "Purpose"
        ],
        "rows": [
          [
            "twitter:card",
            "summary or summary_large_image"
          ],
          [
            "twitter:title",
            "Falls back to og:title if omitted"
          ],
          [
            "twitter:description",
            "Falls back to og:description"
          ],
          [
            "twitter:image",
            "Falls back to og:image"
          ],
          [
            "twitter:site",
            "The publisher account handle"
          ],
          [
            "twitter:creator",
            "The author account handle"
          ]
        ],
        "note": "Because Twitter falls back to Open Graph for title, description and image, the only tag you genuinely need to add is twitter:card to select the large image layout."
      }
    },
    {
      "h2": "Image dimensions for social previews",
      "id": "images"
    },
    {
      "table": {
        "head": [
          "Platform",
          "Recommended size",
          "Aspect ratio"
        ],
        "rows": [
          [
            "Open Graph (general)",
            "1200 × 630",
            "1.91:1"
          ],
          [
            "Twitter large image",
            "1200 × 628",
            "1.91:1"
          ],
          [
            "Twitter summary",
            "600 × 600",
            "1:1"
          ],
          [
            "LinkedIn",
            "1200 × 627",
            "1.91:1"
          ],
          [
            "WhatsApp",
            "400 × 400 minimum",
            "1:1 preferred"
          ]
        ],
        "note": "One 1200×630 image serves every platform adequately. Keep any text well inside the center, since different platforms crop the edges differently."
      }
    },
    {
      "h2": "Common mistakes",
      "id": "mistakes"
    },
    {
      "ul": [
        "<strong>Relative image URLs</strong> in og:image - the most frequent failure by a wide margin.",
        "<strong>The same title and description on every page,</strong> which wastes the snippet entirely.",
        "<strong>Descriptions that are truncated</strong> because they run well past 160 characters.",
        "<strong>Missing canonical tags</strong> on sites where the same content is reachable with and without trailing slashes or query parameters.",
        "<strong>A stale cached preview.</strong> Platforms cache aggressively; use their debugging tools to force a refresh after changing tags.",
        "<strong>Leaving a noindex tag in place</strong> after a staging site goes live - an error that can remove an entire site from search."
      ]
    },
    {
      "callout": "<strong>Always validate with the platform's own debugger</strong> after changing tags. Facebook, LinkedIn and Twitter all provide tools that show exactly what they see and let you clear their cache. Guessing whether a preview will render correctly is a poor use of time when checking takes thirty seconds."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What meta tags do I actually need?",
      "a": "A unique title, a meta description, a viewport tag, a canonical link, and Open Graph tags for title, description, image, URL and type. Adding twitter:card gives you the large image layout on Twitter. Everything else is situational."
    },
    {
      "q": "Does the meta keywords tag still matter?",
      "a": "No. Google confirmed years ago that it ignores the tag entirely, and no major search engine uses it for ranking. It is a relic of early search engines and can be safely omitted."
    },
    {
      "q": "Do meta descriptions affect rankings?",
      "a": "Not directly. They influence click-through rate, which matters a great deal in practice. Google often rewrites descriptions to match the query, but a well-written one is used as-is more often, and it is the only sales copy you get on the results page."
    },
    {
      "q": "What is Open Graph?",
      "a": "A protocol created by Facebook for controlling how a link looks when shared. It has become the de facto standard, used by LinkedIn, WhatsApp, Slack, Discord and most messaging apps, so a single set of og tags covers nearly every platform."
    },
    {
      "q": "Why is my social preview image not showing?",
      "a": "Most often because og:image uses a relative path. Crawlers fetch the image independently with no page context, so it must be an absolute URL including scheme and domain. The other common cause is a cached preview from before you added the tag."
    },
    {
      "q": "What size should my Open Graph image be?",
      "a": "1200 by 630 pixels, a 1.91:1 ratio, which works well across Facebook, LinkedIn and Twitter. Keep any text well inside the center, because different platforms crop the edges differently."
    },
    {
      "q": "Do I need both Open Graph and Twitter Card tags?",
      "a": "Not really. Twitter falls back to Open Graph for title, description and image, so the only tag worth adding separately is twitter:card to choose the large image layout. Duplicating the rest achieves nothing."
    },
    {
      "q": "What is a canonical tag and when do I need one?",
      "a": "It names the preferred URL for a piece of content, which matters whenever the same page is reachable at several addresses - with and without a trailing slash, with tracking parameters, or across http and https. Without it, search engines may split ranking signals across the duplicates."
    },
    {
      "q": "How do I refresh a cached social preview?",
      "a": "Use the platform's own debugging tool. Facebook, LinkedIn and Twitter each provide one that shows exactly what they see and lets you force a re-scrape. Simply updating the tags is not enough, because previews are cached aggressively."
    }
  ],
  "related": [
    "seo/meta-title",
    "seo/meta-description",
    "seo/serp-preview",
    "developer/json-formatter",
    "developer/css-minifier",
    "developer/color-picker",
    "developer/image-base64",
    "seo/open-graph-preview"
  ]
};

export default content;
