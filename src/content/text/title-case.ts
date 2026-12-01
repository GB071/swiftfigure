// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Title Case Converter",
  "intro": "Capitalize a headline in APA, Chicago, MLA or AP style - minor words lowercase, the first word and the word after a colon capitalized.",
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
      "p": "This converter has a separate option for each of the four most widely used guides - APA 7, Chicago (18th edition), MLA 9 and AP - so you can produce a correctly capitalized title without memorizing any of them."
    },
    {
      "takeaways": [
        "All four guides capitalize the first word. Chicago, MLA and AP also always capitalize the last word; APA lowercases a short last word such as \"for\".",
        "All guides capitalize nouns, pronouns, verbs, adjectives and adverbs.",
        "They differ on prepositions: APA and AP capitalize those of four letters or more, Chicago those of five or more, and MLA lowercases prepositions of any length.",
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
            "First word",
            "Capital",
            "Capital",
            "Capital",
            "Capital"
          ],
          [
            "Last word",
            "Capital unless a minor word",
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
            "Four-letter prepositions (with, from, into)",
            "Capital",
            "lowercase",
            "lowercase",
            "Capital"
          ],
          [
            "Longer prepositions (between, through)",
            "Capital",
            "lowercase",
            "Capital",
            "Capital"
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
            "Both parts, except after a prefix",
            "Both parts, except after a prefix",
            "Both parts"
          ]
        ],
        "note": "Chicago changed in its 18th edition (2024): it now capitalizes prepositions of more than four letters, giving \"A Room with a View\" but \"Much Ado About Nothing\". Earlier editions lowercased all prepositions, as MLA still does. A prefix that cannot stand alone (anti-, pre-, non-) keeps the next part lowercase in Chicago and MLA: \"Anti-intellectual\"."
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
            "Chicago (18th ed.)",
            "A Study of the Effects Between Groups and Their Outcomes"
          ],
          [
            "AP",
            "A Study of the Effects Between Groups and Their Outcomes"
          ]
        ],
        "note": "The only difference is \"Between\", a seven-letter preposition: APA, AP and Chicago capitalize it because it is long, MLA leaves it lowercase because it is a preposition."
      }
    },
    {
      "p": "A second pair of titles shows a four-letter preposition and a short last word: \"life with a view from above\" and \"what are you waiting for\"."
    },
    {
      "table": {
        "head": [
          "Style",
          "First title",
          "Second title"
        ],
        "rows": [
          [
            "APA 7",
            "Life With a View From Above",
            "What Are You Waiting for"
          ],
          [
            "MLA 9",
            "Life with a View from Above",
            "What Are You Waiting For"
          ],
          [
            "Chicago (18th ed.)",
            "Life with a View from Above",
            "What Are You Waiting For"
          ],
          [
            "AP",
            "Life With a View From Above",
            "What Are You Waiting For"
          ]
        ],
        "note": "Every result on this page is the converter\"s own output."
      }
    },
    {
      "h2": "Words that stay lowercase",
      "id": "lowercase"
    },
    {
      "ul": [
        "<strong>Articles (all guides):</strong> a, an, the",
        "<strong>APA and AP:</strong> conjunctions and prepositions of three letters or fewer - and, as, but, for, if, nor, or, so, yet, at, by, in, of, off, on, per, to, up, via",
        "<strong>Chicago:</strong> and, but, for, or, nor, as, and prepositions of four letters or fewer, such as at, by, from, in, into, of, on, onto, over, to, up, upon, with",
        "<strong>MLA:</strong> and, but, for, nor, or, so, yet, \"to\", and every preposition, such as between, through and without",
        "<strong>\"To\" in infinitives:</strong> \"How to Write a Headline\" - but \"How To\" would be wrong"
      ]
    },
    {
      "p": "Every one of these is capitalized when it is the first word of the title or of a subtitle after a colon. Chicago, MLA and AP also capitalize it as the last word (\"What Are You Waiting For\"); APA does not (\"What Are You Waiting for\")."
    },
    {
      "p": "<strong>What the converter cannot know.</strong> Some words change part of speech. \"Up\" in \"Set Up Your Account\" is part of the verb and every guide capitalizes it, but the converter treats it as a preposition and lowercases it. Words such as like, near, past, down and out are left capitalized because in titles they are usually adverbs or verbs. Words you type with capitals inside them (NASA, iPhone) are kept as typed, and text that is mostly in capitals is lowered first. Read the result once before you publish it."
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
      "a": "A capitalization style for titles and headlines in which the significant words are capitalized while articles, short prepositions and coordinating conjunctions remain lowercase. The first word is always capitalized; Chicago, MLA and AP also always capitalize the last word."
    },
    {
      "q": "Which words are not capitalized in title case?",
      "a": "In every guide: articles (a, an, the), the conjunctions and, but, or, nor and for, short prepositions (at, by, in, of, on, to, up) and the \"to\" in an infinitive. The guides differ on longer prepositions and on so, yet and if. All of these are capitalized as the first word, and as the last word except in APA."
    },
    {
      "q": "Should \"is\" be capitalized in a title?",
      "a": "Yes, always. \"Is\" is a verb, and every major style guide capitalizes verbs regardless of length. Lowercasing it because it is short is the single most common title case error. \"What Is Title Case\" is correct."
    },
    {
      "q": "What is the difference between APA and MLA title case?",
      "a": "Chiefly how they treat longer prepositions. APA capitalizes prepositions of four or more letters, so it produces \"Between\" and \"With\". MLA leaves prepositions lowercase regardless of length, producing \"between\" and \"with\". MLA also always capitalizes the last word, while APA lowercases a short one."
    },
    {
      "q": "How does AP style differ for headlines?",
      "a": "AP lowercases articles, and conjunctions and prepositions of three letters or fewer, so it matches APA on prepositions, but it always capitalizes the last word. It is the standard in journalism and press releases, and some publications add their own house variations on top."
    },
    {
      "q": "Should I use title case or sentence case for web content?",
      "a": "Either, as long as you are consistent. Sentence case has become the dominant convention in technology and product writing because it reads faster and feels less formal. Title case remains standard in journalism and academic publishing."
    },
    {
      "q": "How is a hyphenated word capitalized in a title?",
      "a": "All four guides capitalize both parts when both are major words, giving \"Well-Known\" and \"Self-Report\". A minor word inside a compound stays lowercase (\"Up-to-Date\"). Chicago and MLA leave the part after a prefix that cannot stand alone in lowercase, \"Anti-intellectual\", where APA and AP give \"Anti-Intellectual\"."
    },
    {
      "q": "What happens to the word after a colon?",
      "a": "It is capitalized in every major style guide, because a subtitle is treated as beginning a new title. APA and AP give \"A Study of Outcomes: Evidence From Three Schools\"; Chicago and MLA give \"A Study of Outcomes: Evidence from Three Schools\"."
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
