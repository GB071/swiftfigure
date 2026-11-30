// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Lorem Ipsum Generator",
  "intro": "Generate placeholder text for designs, mockups and prototypes.",
  "title": "Lorem Ipsum Generator - Placeholder Text",
  "ogTitle": "Lorem Ipsum Generator - Placeholder Text",
  "description": "Free Lorem Ipsum generator. Create placeholder text by paragraphs, sentences or words, with the classic opening line optional.",
  "keywords": "lorem ipsum generator, placeholder text, dummy text generator, filler text, lipsum, mock content",
  "features": "Generate by paragraphs sentences or words, classic opening optional",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose the unit",
      "text": "Generate by paragraphs, sentences or words."
    },
    {
      "name": "Set the amount",
      "text": "Enter how many you need."
    },
    {
      "name": "Copy the text",
      "text": "The placeholder text is generated instantly."
    }
  ],
  "body": [
    {
      "h2": "What is Lorem Ipsum?",
      "id": "what"
    },
    {
      "lead": "Lorem Ipsum is scrambled Latin used as placeholder text in design and publishing. It has been the standard dummy text since the 1500s, and it remains standard for one very practical reason: it looks like natural language without being readable, so nobody starts reading it instead of looking at the design."
    },
    {
      "p": "The text derives from Cicero's <em>De finibus bonorum et malorum</em>, written in 45 BC. An unknown typesetter scrambled a passage from section 1.10.32 to make a type specimen, and the resulting nonsense has outlived its source in popular awareness by a considerable margin."
    },
    {
      "p": "The familiar opening - \"Lorem ipsum dolor sit amet, consectetur adipiscing elit\" - is a corruption of \"dolorem ipsum quia dolor sit amet, consectetur, adipisci velit\", meaning roughly \"there is no one who loves pain itself, who seeks after it and wants to have it\"."
    },
    {
      "takeaways": [
        "Lorem Ipsum lets you evaluate layout and typography without being distracted by content.",
        "It has the right word-length distribution to look like real prose.",
        "Never let it reach production - it is a recurring and embarrassing site launch bug.",
        "For content-first design, realistic draft copy is often more useful than Latin.",
        "It is Latin-based, so it is a poor proxy for CJK or right-to-left layouts."
      ]
    },
    {
      "h2": "Why designers still use it",
      "id": "why"
    },
    {
      "ul": [
        "<strong>It removes content bias.</strong> Real copy invites stakeholders to critique the words when you wanted feedback on the layout.",
        "<strong>It has realistic texture.</strong> The distribution of word and sentence lengths closely resembles English, so line breaks and paragraph shapes look natural.",
        "<strong>It is instantly recognisable as placeholder.</strong> Nobody mistakes it for finished copy, which \"text text text\" cannot claim.",
        "<strong>It fills space predictably,</strong> making it easy to test how a design handles more or less content.",
        "<strong>It is universally understood</strong> across the design industry."
      ]
    },
    {
      "h2": "The arguments against it",
      "id": "criticism"
    },
    {
      "p": "Content-first designers make a reasonable case that Lorem Ipsum hides problems rather than revealing them:"
    },
    {
      "ul": [
        "<strong>Real content is never that tidy.</strong> Actual headlines are awkward lengths, actual names are inconveniently long, and actual product descriptions vary wildly.",
        "<strong>It hides content problems until late,</strong> when they are far more expensive to fix.",
        "<strong>Designs approved with Lorem Ipsum</strong> frequently break when real copy arrives.",
        "<strong>It encourages designing containers</strong> rather than designing for what goes inside them."
      ]
    },
    {
      "callout": "<strong>A pragmatic middle path.</strong> Use Lorem Ipsum for early wireframes and grid exploration, where only the shape matters. Switch to realistic draft copy - even rough copy - before any design review that will lead to approval. And always test with deliberately awkward content: a very long name, an empty field, a 90-character product title."
    },
    {
      "h2": "The classic passage",
      "id": "passage"
    },
    {
      "p": "The standard opening paragraph, in full:"
    },
    {
      "callout": "<em>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</em>"
    },
    {
      "h2": "How much placeholder text do you need?",
      "id": "amounts"
    },
    {
      "table": {
        "head": [
          "Element",
          "Suggested amount",
          "Note"
        ],
        "rows": [
          [
            "Page title",
            "3-8 words",
            "Test a long one too"
          ],
          [
            "Subheading",
            "8-15 words",
            ""
          ],
          [
            "Card description",
            "1-2 sentences",
            "Check how it truncates"
          ],
          [
            "Blog intro",
            "2-3 sentences",
            ""
          ],
          [
            "Article body",
            "5-10 paragraphs",
            "Enough to test scroll behaviour"
          ],
          [
            "Product description",
            "2-4 sentences",
            ""
          ],
          [
            "Meta description",
            "~155 characters",
            "Test the actual limit"
          ]
        ]
      }
    },
    {
      "h2": "The production leak problem",
      "id": "leaks"
    },
    {
      "callout": "<strong>Lorem Ipsum reaching production is one of the most common launch embarrassments in web development.</strong> It has appeared on national news sites, government portals and major product launches. Before going live, search your codebase and your CMS for \"lorem\" and \"ipsum\" - it takes ten seconds and has saved a great many people from a bad morning.",
      "warn": true
    },
    {
      "p": "Adding that search to a pre-deploy checklist or a CI step is worth the small effort. Placeholder images and \"TODO\" strings deserve the same treatment."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is Lorem Ipsum?",
      "a": "Scrambled Latin used as placeholder text in design and publishing since the 1500s. It derives from a passage in Cicero's De finibus bonorum et malorum, written in 45 BC, which a typesetter garbled to create a type specimen."
    },
    {
      "q": "Why do designers use Lorem Ipsum instead of real text?",
      "a": "Because readable text distracts from the design. Stakeholders start critiquing the words instead of the layout. Lorem Ipsum has realistic word and sentence length distribution, so it looks like prose without inviting anyone to read it."
    },
    {
      "q": "Does Lorem Ipsum mean anything?",
      "a": "Not as written - it is deliberately scrambled. The source passage discusses pain and pleasure, and the opening is a corruption of \"dolorem ipsum quia dolor sit amet\", roughly \"there is no one who loves pain itself\"."
    },
    {
      "q": "Should I use Lorem Ipsum or real content?",
      "a": "Both, at different stages. Lorem Ipsum suits early wireframes where only shape matters. Switch to realistic draft copy before any review that leads to approval, because designs signed off with Latin frequently break when real content arrives."
    },
    {
      "q": "Is Lorem Ipsum bad for SEO?",
      "a": "Only if it reaches a live page, in which case it is thin, meaningless content that will not rank and may look untrustworthy to visitors. As placeholder text during development it has no SEO impact whatsoever."
    },
    {
      "q": "How do I stop Lorem Ipsum reaching production?",
      "a": "Search your codebase and CMS for \"lorem\" and \"ipsum\" before every deployment. Adding that check to a pre-deploy checklist or a CI step takes almost no effort and prevents a genuinely common and embarrassing launch bug."
    },
    {
      "q": "Are there alternatives to Lorem Ipsum?",
      "a": "Plenty of themed generators exist, producing placeholder text in various styles. More usefully, realistic draft content in your actual voice reveals layout problems that Latin hides - awkward headline lengths, long names, and empty states."
    },
    {
      "q": "Can I use Lorem Ipsum for non-Latin layouts?",
      "a": "Not effectively. It is Latin-based, so it tells you nothing about how a design handles Chinese, Japanese, Arabic or Hebrew, where character widths, line heights and text direction all differ. Use script-appropriate placeholder text for those."
    }
  ],
  "related": [
    "text/word-counter",
    "text/character-counter",
    "text/case-converter",
    "text/sentence-counter",
    "text/remove-extra-spaces",
    "text/markdown-html",
    "text/html-text",
    "text/title-case"
  ]
};

export default content;
