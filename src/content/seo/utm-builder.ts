// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "UTM Link Builder",
  "intro": "Tag URLs with UTM parameters for accurate campaign tracking in Google Analytics.",
  "title": "UTM Builder - Campaign Tracking Links for Analytics",
  "ogTitle": "UTM Builder - Campaign Tracking Links",
  "description": "Free UTM link builder for Google Analytics campaign tracking. Build correctly encoded tagged URLs with consistent naming conventions.",
  "keywords": "UTM builder, UTM parameters, campaign URL builder, google analytics UTM, utm_source, tracking links",
  "features": "All five UTM parameters, correct encoding, naming convention guidance",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Enter your destination URL",
      "text": "The page you want people to land on."
    },
    {
      "name": "Fill in the UTM parameters",
      "text": "Source, medium and campaign are the essential three."
    },
    {
      "name": "Copy the tagged URL",
      "text": "Use it in the specific placement you are tracking."
    }
  ],
  "body": [
    {
      "h2": "What UTM parameters do",
      "id": "what"
    },
    {
      "lead": "UTM parameters are tags appended to a URL that tell your analytics platform where a visitor came from. Without them, traffic from an email newsletter, a paid social post and an organic social post can all end up lumped together - or worse, filed as \"direct\"."
    },
    {
      "formula": "https://example.com/page<br>&nbsp;&nbsp;?utm_source=newsletter<br>&nbsp;&nbsp;&amp;utm_medium=email<br>&nbsp;&nbsp;&amp;utm_campaign=spring_launch"
    },
    {
      "p": "They are read by the analytics tag on your page and used to attribute the session. The tags themselves do nothing to the destination page."
    },
    {
      "takeaways": [
        "Source, medium and campaign are the three essential parameters.",
        "Values are case-sensitive: Facebook and facebook become two separate sources.",
        "Use lowercase and underscores consistently, always.",
        "Never use UTM tags on internal links - they overwrite the visit's original source and corrupt attribution.",
        "Document your conventions somewhere the whole team can see them."
      ]
    },
    {
      "h2": "The five parameters",
      "id": "parameters"
    },
    {
      "table": {
        "head": [
          "Parameter",
          "Required?",
          "Answers",
          "Example"
        ],
        "rows": [
          [
            "utm_source",
            "Yes",
            "Which site or platform?",
            "newsletter, facebook, partner_blog"
          ],
          [
            "utm_medium",
            "Yes",
            "What kind of channel?",
            "email, cpc, social, referral"
          ],
          [
            "utm_campaign",
            "Yes",
            "Which campaign?",
            "spring_launch, black_friday_2026"
          ],
          [
            "utm_content",
            "Optional",
            "Which specific creative or link?",
            "header_cta, blue_button"
          ],
          [
            "utm_term",
            "Optional",
            "Which paid keyword?",
            "sip_calculator"
          ]
        ],
        "note": "utm_content is particularly useful for A/B testing two links in the same email, since it lets you distinguish which one was clicked."
      }
    },
    {
      "h2": "Naming conventions",
      "id": "conventions"
    },
    {
      "p": "This is where UTM tracking succeeds or fails, and the failure mode is always the same: inconsistency fragments your reports until they are useless."
    },
    {
      "table": {
        "head": [
          "Rule",
          "Good",
          "Bad"
        ],
        "rows": [
          [
            "Always lowercase",
            "facebook",
            "Facebook, FaceBook"
          ],
          [
            "Underscores, not spaces",
            "spring_launch",
            "spring launch, spring-launch"
          ],
          [
            "Consistent medium values",
            "email",
            "e-mail, Email, newsletter"
          ],
          [
            "Descriptive campaign names",
            "q1_2026_webinar",
            "campaign1, test"
          ],
          [
            "No personal data",
            "header_cta",
            "user_12345"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Case sensitivity is the single biggest UTM problem.</strong> Google Analytics treats \"Facebook\", \"facebook\" and \"FaceBook\" as three entirely separate sources. A campaign tagged inconsistently across a team appears as several unrelated rows in your report, splitting the numbers and quietly understating every one of them. Agree on all-lowercase before anyone builds a link.",
      "warn": true
    },
    {
      "h2": "Standard medium values",
      "id": "mediums"
    },
    {
      "table": {
        "head": [
          "Medium",
          "Use for"
        ],
        "rows": [
          [
            "email",
            "Newsletters and email campaigns"
          ],
          [
            "cpc",
            "Paid search advertising"
          ],
          [
            "social",
            "Organic social posts"
          ],
          [
            "paid_social",
            "Paid social advertising"
          ],
          [
            "referral",
            "Links from partner sites"
          ],
          [
            "affiliate",
            "Affiliate program links"
          ],
          [
            "display",
            "Banner and display advertising"
          ],
          [
            "qr",
            "QR codes in print or physical placements"
          ]
        ],
        "note": "Sticking to a small fixed vocabulary for medium is what keeps channel reporting coherent. Source can vary freely; medium should not."
      }
    },
    {
      "h2": "Never tag internal links",
      "id": "internal"
    },
    {
      "callout": "<strong>Putting UTM parameters on links within your own site corrupts your analytics.</strong> The analytics tag picks up the new campaign values, so a visitor clicking an internal tagged link is credited to that internal campaign (older Universal Analytics also started a new session). Their original acquisition channel is lost, and conversions are attributed to an internal link rather than to whatever actually brought them in.",
      "warn": true
    },
    {
      "p": "For tracking internal navigation, use event tracking rather than campaign parameters. UTM tags are strictly for inbound traffic from outside your site."
    },
    {
      "h2": "Practical notes",
      "id": "practice"
    },
    {
      "ul": [
        "<strong>Tagged URLs are ugly.</strong> Use a link shortener for social bios and print, where the raw URL would be unwieldy.",
        "<strong>UTM parameters are visible</strong> to anyone who looks at the address bar, so never put anything sensitive in them.",
        "<strong>They can create duplicate URLs</strong> for search engines. Canonical tags on your pages handle this.",
        "<strong>Keep a shared spreadsheet</strong> of every tagged link your team creates.",
        "<strong>Test before sending.</strong> Click the link yourself and confirm the session appears correctly in real-time reporting.",
        "<strong>Beware of platform auto-tagging.</strong> Google Ads adds its own gclid parameter; adding UTM tags on top can conflict depending on your settings."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your content is analyzed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What are UTM parameters?",
      "a": "Tags appended to a URL that tell your analytics platform where a visitor came from. The three essential ones are utm_source, utm_medium and utm_campaign, with utm_content and utm_term available for finer detail."
    },
    {
      "q": "Which UTM parameters are required?",
      "a": "Source, medium and campaign in practice. Analytics platforms will record a link with only some of them, but incomplete tagging produces reports that are hard to interpret, so treat all three as mandatory."
    },
    {
      "q": "Are UTM parameters case-sensitive?",
      "a": "Yes, and this causes more problems than anything else. Google Analytics treats Facebook, facebook and FaceBook as three separate sources, splitting one campaign across several report rows. Agree on all-lowercase before anyone builds a link."
    },
    {
      "q": "Should I use UTM tags on internal links?",
      "a": "No, never. The analytics tag picks up the new campaign values, so an internal tagged link overwrites the visitor's original acquisition channel (older Universal Analytics also started a new session). Use event tracking for internal navigation instead."
    },
    {
      "q": "What is the difference between source and medium?",
      "a": "Source is the specific place the traffic came from - facebook, newsletter, a partner site. Medium is the type of channel - social, email, cpc, referral. Source varies freely; medium should stick to a small fixed vocabulary so channel reporting stays coherent."
    },
    {
      "q": "Do UTM parameters affect SEO?",
      "a": "Only indirectly. They create additional URL variants that search engines may see as duplicates, which a canonical tag on your pages resolves. They have no direct ranking effect, and tagged links are normally shared rather than crawled."
    },
    {
      "q": "Can I shorten a UTM-tagged URL?",
      "a": "Yes, and it is usually a good idea for social bios, print materials and anywhere the raw URL would look unwieldy. The parameters still work, because the shortener redirects to the full tagged URL."
    },
    {
      "q": "What is utm_content for?",
      "a": "Distinguishing between multiple links pointing to the same destination from the same campaign. It is particularly useful for A/B testing - tagging a header link and a footer link differently shows which placement actually drove the clicks."
    }
  ],
  "related": [
    "seo/serp-preview",
    "text/slug-generator",
    "text/extract-urls",
    "seo/meta-title",
    "seo/meta-description",
    "seo/hashtag-generator",
    "seo/meta-tag-generator",
    "seo/keyword-density"
  ]
};

export default content;
