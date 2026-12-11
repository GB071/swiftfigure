// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Word Counter",
  "intro": "Paste or type your text below to get a live count of words, characters, sentences, paragraphs and estimated reading time.",
  "title": "Word Counter - Words, Characters &amp; Reading Time",
  "ogTitle": "Word Counter - Words, Characters &amp; Reading Time",
  "description": "Free online word counter. Count words, characters, sentences and paragraphs, with estimated reading and speaking time, entirely in your browser.",
  "keywords": "word counter, count words, word count tool, character count, reading time calculator, essay word counter",
  "features": "Live word and character count, sentences, paragraphs, reading and speaking time",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste or type your text",
      "text": "Enter text into the box; counting begins immediately."
    },
    {
      "name": "Read the statistics",
      "text": "Words, characters, sentences, paragraphs and reading time all update as you type."
    }
  ],
  "body": [
    {
      "h2": "What this word counter does",
      "id": "what"
    },
    {
      "lead": "Paste any text and this tool counts words, characters, sentences and paragraphs live as you type, and estimates how long the piece takes to read aloud or silently. There is no button to press and no limit on length."
    },
    {
      "p": "Word count matters more than writers would like. Essays have limits, articles have targets, meta descriptions get truncated, and speeches have to fit a slot. Knowing the number as you write is considerably more useful than discovering it afterwards."
    },
    {
      "takeaways": [
        "A word is counted as any sequence of characters separated by whitespace.",
        "Average silent reading speed is around 200-250 words per minute.",
        "Speaking pace is much slower - roughly 130-150 words per minute.",
        "Different tools can disagree slightly on hyphenated and numeric tokens.",
        "Nothing you paste leaves your browser."
      ]
    },
    {
      "h2": "How words are counted",
      "id": "method"
    },
    {
      "p": "The text is trimmed and split on any run of whitespace - spaces, tabs and line breaks. Each resulting non-empty token counts as one word. This is the same convention used by most word processors, so the result should closely match Word or Google Docs."
    },
    {
      "p": "Small differences between tools are normal, and they come down to edge cases:"
    },
    {
      "table": {
        "head": [
          "Text",
          "Counted here as",
          "Why"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "well-known",
            "1 word",
            "No whitespace inside the hyphen"
          ],
          [
            "New York",
            "2 words",
            "Separated by a space"
          ],
          [
            "don't",
            "1 word",
            "The apostrophe does not split it"
          ],
          [
            "1,250",
            "1 word",
            "Numbers count as words"
          ],
          [
            "-",
            "1 word",
            "A standalone symbol is a token"
          ],
          [
            "a  b (double space)",
            "2 words",
            "Runs of whitespace collapse"
          ]
        ]
      }
    },
    {
      "h2": "Reading and speaking time",
      "id": "timing"
    },
    {
      "p": "Reading time is an estimate based on average pace. Actual speed varies enormously with the difficulty of the material and the reader."
    },
    {
      "table": {
        "head": [
          "Word count",
          "Silent reading (~225 wpm)",
          "Speaking aloud (~140 wpm)",
          "Typical use"
        ],
        "num": [
          0
        ],
        "rows": [
          [
            "100",
            "~27 seconds",
            "~43 seconds",
            "A short paragraph"
          ],
          [
            "300",
            "~1.3 minutes",
            "~2.1 minutes",
            "A blog intro or news brief"
          ],
          [
            "500",
            "~2.2 minutes",
            "~3.6 minutes",
            "A short article"
          ],
          [
            "1,000",
            "~4.4 minutes",
            "~7.1 minutes",
            "A standard blog post"
          ],
          [
            "2,000",
            "~8.9 minutes",
            "~14.3 minutes",
            "A long-form article"
          ],
          [
            "5,000",
            "~22 minutes",
            "~36 minutes",
            "A short paper"
          ],
          [
            "10,000",
            "~44 minutes",
            "~71 minutes",
            "A dissertation chapter"
          ]
        ],
        "note": "Technical or unfamiliar material can halve reading speed. Presentation pace is usually slower still, since you pause, breathe and respond to the room."
      }
    },
    {
      "callout": "<strong>Rehearsing a talk?</strong> Plan on roughly 130 words per minute, not 140 or more. A 10-minute slot is about 1,300 words of script - and almost everyone writes too much the first time."
    },
    {
      "h2": "Common word count targets",
      "id": "targets"
    },
    {
      "table": {
        "head": [
          "Format",
          "Typical length",
          "Note"
        ],
        "rows": [
          [
            "Tweet / X post",
            "280 characters",
            "Counted in characters, not words"
          ],
          [
            "Meta description",
            "150-160 characters",
            "Google truncates beyond roughly this"
          ],
          [
            "LinkedIn post",
            "3,000 characters",
            "Collapsed behind a \"see more\" link after about 210"
          ],
          [
            "Blog post",
            "800-2,000 words",
            "Length should fit the topic; Google has no preferred word count"
          ],
          [
            "News article",
            "400-800 words",
            ""
          ],
          [
            "University essay",
            "1,500-5,000 words",
            "Usually with a strict limit"
          ],
          [
            "Cover letter",
            "250-400 words",
            "One page maximum"
          ],
          [
            "Conference talk",
            "130 words per minute",
            "Script length for a given slot"
          ]
        ]
      }
    },
    {
      "h2": "Writing to a word limit",
      "id": "limits"
    },
    {
      "ul": [
        "<strong>Check whether references count.</strong> Many academic limits exclude the bibliography, and some exclude footnotes and appendices too.",
        "<strong>Most limits allow a 10% margin either way,</strong> but confirm rather than assume - some are enforced strictly.",
        "<strong>Cut adverbs and qualifiers first.</strong> \"Very\", \"quite\", \"really\" and \"in order to\" are almost always removable.",
        "<strong>Combine sentences</strong> that share a subject rather than deleting whole points.",
        "<strong>Write long, then cut.</strong> Editing down almost always produces better prose than padding up."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How does this tool count words?",
      "a": "It trims the text and splits it on any run of whitespace - spaces, tabs or line breaks - then counts the non-empty tokens. This matches the convention used by most word processors, so results should closely track Word or Google Docs."
    },
    {
      "q": "Is a hyphenated word counted as one word or two?",
      "a": "One. \"Well-known\" contains no whitespace, so it counts as a single word. Most word processors do the same, though a few tools split on hyphens, which is why counts occasionally differ slightly between applications."
    },
    {
      "q": "How is reading time calculated?",
      "a": "By dividing the word count by an average silent reading speed of about 225 words per minute. Speaking time uses a slower rate of around 140 words per minute. Both are estimates - technical material reads considerably more slowly."
    },
    {
      "q": "How many words should I write for a talk?",
      "a": "Roughly 130 words per minute of speaking time, so a 10-minute slot is about 1,300 words of script. Most people write far too much the first time, then have to rush or cut on stage."
    },
    {
      "q": "Is there a limit on how much text I can paste?",
      "a": "No practical limit. The tool runs in your browser, so the only constraint is your device's memory. Very large documents of hundreds of thousands of words may feel slightly slow to update as you type."
    },
    {
      "q": "Is my text stored or uploaded anywhere?",
      "a": "No. All processing happens locally in your browser using JavaScript. Nothing is sent to a server, logged or saved, so it is safe for confidential drafts and client work. Closing the tab discards everything."
    },
    {
      "q": "Why does my word count differ from Microsoft Word?",
      "a": "Usually because of edge cases such as hyphenated compounds, numbers, standalone symbols or text in headers, footnotes and text boxes. Differences are normally a fraction of a percent and rarely matter for a word limit."
    },
    {
      "q": "Do word limits usually include references?",
      "a": "It varies. Many academic institutions exclude the bibliography, and some also exclude footnotes, tables and appendices. Always check the specific guidance rather than assuming, since the difference can be several hundred words."
    }
  ],
  "related": [
    "text/character-counter",
    "text/sentence-counter",
    "text/case-converter",
    "seo/keyword-density",
    "text/remove-extra-spaces",
    "text/title-case",
    "text/lorem-ipsum",
    "text/text-compare"
  ]
};

export default content;
