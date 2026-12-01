// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Title Case Converter",
  "intro": "Apply proper title-case rules - first and last words always capitalized, articles and short prepositions lowercase.",
  "title": "Title Case Converter - APA, MLA, Chicago &amp; AP",
  "ogTitle": "Title Case Converter - APA, MLA, Chicago, AP",
  "description": "Free title case converter following APA, MLA, Chicago and AP style rules. Capitalize headlines correctly, with the differences explained.",
  "keywords": "title case converter, APA title case, MLA capitalization, Chicago style title, AP style headline, headline capitalization",
  "features": "APA, MLA, Chicago and AP style rules, instant conversion",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your title",
      "text": "Enter the headline or title you want to capitalize."
    },
    {
      "name": "Choose a style guide",
      "text": "Select APA, MLA, Chicago or AP depending on your publication."
    },
    {
      "name": "Copy the result",
      "text": "The correctly capitalized title appears immediately."
    }
  ],
  "body": [
    {
      "h2": "Why title case is harder than it looks",
      "id": "what"
    },
    {
      "lead": "Title case seems simple - capitalize the important words - until you have to decide what counts as important. Is \"with\" capitalized? What about \"is\"? Does a four-letter preposition behave differently from a three-letter one? The answer depends entirely on which style guide you follow, and the major guides genuinely disagree."
    },
    {
      "p": "This converter implements the rules for the four most widely used guides, so you can produce a correctly capitalized title without memorizing any of them."
    },
    {
      "takeaways": [
        "All major guides capitalize the first and last word regardless of what it is.",
        "All guides capitalize nouns, pronouns, verbs, adjectives and adverbs.",
        "They differ on prepositions: APA and Chicago use length, AP capitalizes those of four letters or more.",
        "\"Is\", \"Are\", \"Be\" and \"Was\" are verbs and are always capitalized, however short.",
        "Subtitles after a colon start with a capital in every guide."
      ]
    },
    {
      "h2": "How the four guides differ",
      "id": "guides"
    },
    {
      "table": {
        "head": [
          "Rule",
          "APA 7",
          "MLA 9",
          "Chicago",
          "AP"
        ],
        "rows": [
          [
            "First and last word",
            "Capital",
            "Capital",
            "Capital",
            "Capital"
          ],
          [
            "Nouns, verbs, adjectives, adverbs",
            "Capital",
            "Capital",
            "Capital",
            "Capital"
          ],
          [
            "Short prepositions (in, on, of)",
            "lowercase",
            "lowercase",
            "lowercase",
            "lowercase"
          ],
          [
            "Longer prepositions (between, through)",
            "Capital if 4+ letters",
            "lowercase",
            "lowercase",
            "Capital if 4+ letters"
          ],
          [
            "Articles (a, an, the)",
            "lowercase",
            "lowercase",
            "lowercase",
            "lowercase"
          ],
          [
            "Coordinating conjunctions (and, but, or)",
            "lowercase",
            "lowercase",
            "lowercase",
            "lowercase"
          ],
          [
            "\"To\" in an infinitive",
            "lowercase",
            "lowercase",
            "lowercase",
            "lowercase"
          ],
          [
            "Word after a colon",
            "Capital",
            "Capital",
            "Capital",
            "Capital"
          ],
          [
            "Hyphenated compounds",
            "Both parts",
            "Both parts",
            "Varies",
            "Both parts"
          ]
        ],
        "note": "The practical upshot: APA and AP capitalize longer prepositions, while MLA and Chicago leave prepositions lowercase regardless of length."
      }
    },
    {
      "h2": "The same title in each style",
      "id": "example"
    },
    {
      "p": "Source: \"a study of the effects between groups and their outcomes\""
    },
    {
      "table": {
        "head": [
          "Style",
          "Result"
        ],
        "rows": [
          [
            "APA 7",
            "A Study of the Effects Between Groups and Their Outcomes"
          ],
          [
            "MLA 9",
            "A Study of the Effects between Groups and Their Outcomes"
          ],
          [
            "Chicago",
            "A Study of the Effects between Groups and Their Outcomes"
          ],
          [
            "AP",
            "A Study of the Effects Between Groups and Their Outcomes"
          ]
        ],
        "note": "The only difference is \"Between\" - a seven-letter preposition, capitalized by APA and AP because it exceeds four letters, left lowercase by MLA and Chicago because it is a preposition."
      }
    },
    {
      "h2": "Words that stay lowercase",
      "id": "lowercase"
    },
    {
      "ul": [
        "<strong>Articles:</strong> a, an, the",
        "<strong>Coordinating conjunctions:</strong> and, but, or, nor, for, so, yet",
        "<strong>Short prepositions:</strong> at, by, for, in, of, off, on, out, to, up, via",
        "<strong>\"To\" in infinitives:</strong> \"How to Write\" - but \"How To\" would be wrong"
      ]
    },
    {
      "p": "Every one of these is capitalized anyway if it is the first or last word of the title. \"The Sun Also Rises\" keeps its capital T; \"What Are You Waiting For\" keeps its capital F."
    },
    {
      "callout": "<strong>The most common title case error.</strong> Lowercasing \"is\", \"are\", \"be\" and \"was\" because they are short. They are verbs, and every style guide capitalizes verbs regardless of length. \"What Is Title Case\" is correct; \"What is Title Case\" is not.",
      "warn": true
    },
    {
      "h2": "Which style should you use?",
      "id": "which"
    },
    {
      "table": {
        "head": [
          "Context",
          "Usual style"
        ],
        "rows": [
          [
            "Psychology, education, social sciences",
            "APA"
          ],
          [
            "Literature, humanities",
            "MLA"
          ],
          [
            "History, publishing, book titles",
            "Chicago"
          ],
          [
            "Journalism, news, press releases",
            "AP"
          ],
          [
            "Web content and marketing",
            "Any consistently, or sentence case"
          ],
          [
            "Technical documentation",
            "Increasingly sentence case"
          ]
        ],
        "note": "For web content there is no obligation to follow any of them. Consistency across your site matters far more than which guide you pick."
      }
    },
    {
      "p": "Note that much of the technology industry has moved to sentence case for headings and interface text, on the grounds that it reads faster and feels less formal. If you are writing product copy rather than academic work, sentence case is a defensible and increasingly common choice."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is title case?",
      "a": "A capitalization style for titles and headlines in which the significant words are capitalized while articles, short prepositions and coordinating conjunctions remain lowercase. The first and last words are always capitalized regardless of what they are."
    },
    {
      "q": "Which words are not capitalized in title case?",
      "a": "Articles (a, an, the), coordinating conjunctions (and, but, or, nor, for, so, yet), short prepositions (at, by, in, of, on, to, up) and the \"to\" in an infinitive. All of these are still capitalized if they fall first or last in the title."
    },
    {
      "q": "Should \"is\" be capitalized in a title?",
      "a": "Yes, always. \"Is\" is a verb, and every major style guide capitalizes verbs regardless of length. Lowercasing it because it is short is the single most common title case error. \"What Is Title Case\" is correct."
    },
    {
      "q": "What is the difference between APA and MLA title case?",
      "a": "Chiefly how they treat longer prepositions. APA capitalizes prepositions of four or more letters, so it produces \"Between\". MLA leaves prepositions lowercase regardless of length, producing \"between\". Both lowercase short prepositions and articles."
    },
    {
      "q": "How does AP style differ for headlines?",
      "a": "AP capitalizes prepositions of four letters or more, matching APA on that point, and is the standard in journalism and press releases. Some publications also apply their own house variations on top of AP."
    },
    {
      "q": "Should I use title case or sentence case for web content?",
      "a": "Either, as long as you are consistent. Sentence case has become the dominant convention in technology and product writing because it reads faster and feels less formal. Title case remains standard in journalism and academic publishing."
    },
    {
      "q": "How is a hyphenated word capitalized in a title?",
      "a": "Most guides capitalize both parts, giving \"Well-Known\" and \"Self-Esteem\". Chicago has more nuanced rules that leave the second part lowercase in certain compounds, so check the specific guidance if you are writing to Chicago style."
    },
    {
      "q": "What happens to the word after a colon?",
      "a": "It is capitalized in every major style guide, because a subtitle is treated as beginning a new title. \"A Study of Outcomes: Evidence From Three Schools\" is correct."
    }
  ],
  "related": [
    "text/case-converter",
    "text/word-counter",
    "text/character-counter",
    "text/slug-generator",
    "seo/meta-description",
    "text/remove-extra-spaces",
    "text/sentence-counter",
    "text/lorem-ipsum"
  ]
};

export default content;
