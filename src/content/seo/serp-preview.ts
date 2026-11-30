// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "SERP Preview",
  "intro": "See how your page will appear in Google search results before publishing.",
  "title": "SERP Preview - See Your Google Result Before Publishing",
  "ogTitle": "SERP Preview - Google Result Preview",
  "description": "Free SERP preview tool. See exactly how your title, URL and description will appear in Google results on desktop and mobile before you publish.",
  "keywords": "SERP preview, google search preview, snippet preview, SERP simulator, search result preview",
  "features": "Desktop and mobile previews, live truncation, title URL and description",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Enter your title, URL and description",
      "text": "Fill in the three fields that make up a search snippet."
    },
    {
      "name": "Switch between desktop and mobile",
      "text": "Each has different width and truncation behaviour."
    },
    {
      "name": "Adjust until it reads well",
      "text": "Edit until nothing important is cut off."
    }
  ],
  "body": [
    {
      "h2": "Why preview a search result?",
      "id": "what"
    },
    {
      "lead": "Your search snippet is the advertisement for your page, and it is the only version of your content most people will ever see. Seeing it rendered before publishing catches truncation, awkward line breaks and weak copy that are invisible when you are editing fields in a CMS."
    },
    {
      "takeaways": [
        "A snippet has three parts: title, URL breadcrumb and description.",
        "Desktop and mobile truncate at different points.",
        "Google frequently rewrites both title and description - the preview shows your intended version.",
        "Rich results such as ratings and FAQs can substantially change how a result looks.",
        "Preview before publishing, not after discovering the problem in search."
      ]
    },
    {
      "h2": "Anatomy of a search result",
      "id": "anatomy"
    },
    {
      "table": {
        "head": [
          "Element",
          "Source",
          "Desktop limit"
        ],
        "rows": [
          [
            "Favicon",
            "Your site icon",
            "16 × 16 rendered"
          ],
          [
            "Site name",
            "Domain or structured data",
            "Short"
          ],
          [
            "Breadcrumb URL",
            "URL path or breadcrumb structured data",
            "Truncated if deep"
          ],
          [
            "Title",
            "Title tag, often rewritten",
            "~580 px"
          ],
          [
            "Description",
            "Meta description or an extracted passage",
            "~920 px"
          ],
          [
            "Date",
            "Publication date when detected",
            "Prefixed to the description"
          ],
          [
            "Sitelinks",
            "Chosen by Google",
            "Up to six on brand queries"
          ]
        ]
      }
    },
    {
      "h2": "Desktop versus mobile",
      "id": "devices"
    },
    {
      "table": {
        "head": [
          "",
          "Desktop",
          "Mobile"
        ],
        "rows": [
          [
            "Title width",
            "~580 px, one line",
            "Wraps to two lines"
          ],
          [
            "Description",
            "Around two lines",
            "Around three lines"
          ],
          [
            "URL display",
            "Breadcrumb path",
            "Domain plus a short path"
          ],
          [
            "Effective title characters",
            "50-60",
            "55-70"
          ],
          [
            "Effective description characters",
            "150-160",
            "~120 before the fold"
          ]
        ],
        "note": "The majority of searches now happen on mobile, so if you have to optimise for one, optimise for mobile - while staying inside the desktop title limit, which is the tighter constraint."
      }
    },
    {
      "h2": "Rich results change everything",
      "id": "rich-results"
    },
    {
      "p": "Structured data can add elements that make a result considerably more prominent than a plain blue link:"
    },
    {
      "ul": [
        "<strong>FAQ rich results</strong> expand your listing with collapsible questions, taking far more vertical space.",
        "<strong>Review stars</strong> add a visual element that measurably improves click-through.",
        "<strong>Breadcrumbs</strong> replace a raw URL with a readable path.",
        "<strong>Sitelinks</strong> appear on brand and navigational queries.",
        "<strong>Product information</strong> - price, availability, rating - for e-commerce pages.",
        "<strong>How-to steps</strong> for instructional content."
      ]
    },
    {
      "callout": "<strong>Structured data is a request, not a guarantee.</strong> Adding FAQPage markup makes your page eligible for an FAQ rich result; it does not entitle you to one. Google decides per query, and it has substantially reduced the number of FAQ rich results shown since 2023. Add the markup because it is accurate and costs little, not because it guarantees a visual upgrade."
    },
    {
      "h2": "A pre-publish checklist",
      "id": "checklist"
    },
    {
      "ol": [
        "<strong>Is the title under 580 pixels</strong> and does it read well if cut?",
        "<strong>Is the description within 155 characters</strong> with the key point first?",
        "<strong>Does the URL read cleanly</strong> as a breadcrumb, without opaque IDs?",
        "<strong>Are title and description unique</strong> across your site?",
        "<strong>Does the snippet match search intent</strong> for the query you are targeting?",
        "<strong>Would you click it</strong> if it appeared third in a list of ten?"
      ]
    },
    {
      "p": "That last question is the most useful one. A snippet that is technically correct but gives no reason to choose it over a competitor is a wasted position."
    },
    {
      "h2": "What the preview cannot show",
      "id": "limitations"
    },
    {
      "ul": [
        "<strong>Whether Google will use your title and description at all</strong> - it frequently rewrites both.",
        "<strong>Query-specific bolding,</strong> which varies with what each person searched for.",
        "<strong>Your actual position,</strong> which depends on everything other than the snippet.",
        "<strong>Personalised and localised variations</strong> in the results page.",
        "<strong>Ads and other features</strong> above your result, which affect how far down you appear."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your content is analysed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What is a SERP preview?",
      "a": "A rendering of how your page will appear in a search engine results page, showing the title, URL breadcrumb and description as a searcher would see them, with realistic truncation applied."
    },
    {
      "q": "Why does the preview differ from what I see in Google?",
      "a": "Because Google frequently rewrites titles and descriptions to better match the query, and it bolds terms specific to each search. The preview shows your intended snippet, which is the part you control."
    },
    {
      "q": "How many characters show in a Google snippet?",
      "a": "Roughly 50 to 60 for the title and 150 to 160 for the description on desktop. Both limits are actually pixel widths - around 580 and 920 pixels - so wide characters reduce the effective character count."
    },
    {
      "q": "Should I optimise for mobile or desktop?",
      "a": "Mobile, since that is where most searches now happen, while staying within the desktop title limit because it is the tighter constraint. Mobile shows more title text by wrapping to two lines but cuts the description sooner."
    },
    {
      "q": "What are rich results?",
      "a": "Enhanced search listings generated from structured data - review stars, FAQ expanders, breadcrumbs, product prices, how-to steps. They make a result visually larger and typically improve click-through rate."
    },
    {
      "q": "Does structured data guarantee a rich result?",
      "a": "No. It makes your page eligible, and Google decides per query whether to show one. It has significantly reduced FAQ rich results since 2023. Add accurate markup because it is inexpensive and correct, not because it guarantees a visual upgrade."
    },
    {
      "q": "Can I control how my URL appears in results?",
      "a": "Partly. Google shows a breadcrumb path derived from your URL structure or from BreadcrumbList structured data. A clean, shallow, readable URL displays better than a deep path full of identifiers."
    },
    {
      "q": "How often should I review my snippets?",
      "a": "Whenever click-through rate is lower than expected for a given position. A page ranking third but drawing few clicks usually has a snippet problem rather than a ranking problem, and rewriting the title and description is a fast, cheap experiment."
    }
  ],
  "related": [
    "seo/meta-title",
    "seo/meta-description",
    "developer/meta-tag-generator",
    "text/slug-generator",
    "seo/keyword-density",
    "seo/utm-builder",
    "text/word-counter",
    "seo/schema-markup-generator"
  ]
};

export default content;
