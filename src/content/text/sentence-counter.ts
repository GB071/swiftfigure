// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Sentence Counter",
  "intro": "Count sentences, paragraphs and average length. Useful for essays, blog posts and SEO content.",
  "title": "Sentence Counter - Sentences, Paragraphs &amp; Length",
  "ogTitle": "Sentence Counter - Sentences &amp; Readability",
  "description": "Free sentence counter. Count sentences and paragraphs, and see average sentence length - a key readability signal for clearer writing.",
  "keywords": "sentence counter, count sentences, paragraph counter, average sentence length, readability checker, sentence length analyzer",
  "features": "Sentence and paragraph counts, average sentence length, readability guidance",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your text",
      "text": "Enter the text you want to analyze."
    },
    {
      "name": "Read the statistics",
      "text": "Sentence count, paragraph count and average sentence length update live."
    }
  ],
  "body": [
    {
      "h2": "Why sentence length matters",
      "id": "what"
    },
    {
      "lead": "Average sentence length is one of the strongest single predictors of how readable a piece of writing is. Every major readability formula uses it, because long sentences force readers to hold more in working memory before the meaning resolves."
    },
    {
      "p": "This tool counts sentences and paragraphs and reports the average, so you can see at a glance whether your prose is running long."
    },
    {
      "takeaways": [
        "Aim for an average of 15-20 words per sentence for general audiences.",
        "Variation matters as much as the average - uniform sentences read monotonously.",
        "A sentence over 30 words usually contains two ideas that want separating.",
        "Paragraphs of three to five sentences suit print; two to three suit screens.",
        "Decimals, web addresses and common abbreviations such as Dr. and e.g. do not end a sentence; an abbreviation at the very end of a sentence can still hide the break."
      ]
    },
    {
      "h2": "How sentences are detected",
      "id": "method"
    },
    {
      "p": "A sentence ends at a full stop, question mark or exclamation mark (or a run of them, such as ... or ?!) that is followed by a space, a line break or the end of the text, and a blank line between paragraphs also ends one, so a heading without a full stop counts as a sentence. A single line break inside a paragraph is read as a space, because pasted text is often wrapped mid-sentence. A full stop after a common abbreviation (Dr., Mr., Mrs., e.g., i.e., etc., fig., vs., U.S. and others) or after a single capital initial (J. K. Rowling) does not. It is a reliable heuristic rather than a perfect one, because the full stop is overloaded in English."
    },
    {
      "table": {
        "head": [
          "Text",
          "Counted as",
          "Correct?"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Dr. Smith arrived.",
            "1 sentence",
            "Yes - \"Dr.\" is a known abbreviation"
          ],
          [
            "It cost 3.5 million.",
            "1 sentence",
            "Yes - a full stop inside a number is not followed by a space"
          ],
          [
            "Wait... what?",
            "2 sentences",
            "Arguably - ellipses are ambiguous"
          ],
          [
            "He said \"Stop!\" and left.",
            "2 sentences",
            "No - the quote is embedded"
          ],
          [
            "See fig. 4 below.",
            "1 sentence",
            "Yes - another known abbreviation"
          ],
          [
            "I moved to the U.S. Then I left.",
            "1 sentence",
            "No - the abbreviation also ends the sentence"
          ]
        ],
        "note": "Quotations with their own end mark and abbreviations that close a sentence are the remaining sources of error. Text full of unusual abbreviations can still over-count, so treat the figure as close rather than exact."
      }
    },
    {
      "h2": "What average sentence length tells you",
      "id": "benchmarks"
    },
    {
      "table": {
        "head": [
          "Average words per sentence",
          "Reading difficulty",
          "Typical of"
        ],
        "rows": [
          [
            "8-11",
            "Very easy",
            "Children's books, tabloid press"
          ],
          [
            "11-14",
            "Easy",
            "Popular fiction, consumer marketing"
          ],
          [
            "15-17",
            "Standard",
            "Quality journalism, good business writing"
          ],
          [
            "18-21",
            "Fairly difficult",
            "Broadsheet features, trade press"
          ],
          [
            "22-25",
            "Difficult",
            "Academic and technical writing"
          ],
          [
            "26+",
            "Very difficult",
            "Legal documents, dense academic prose"
          ]
        ],
        "note": "Most style guides recommend an average of 15 to 20 words for general audiences. Plain-language guidance for public information often specifies 15 or fewer."
      }
    },
    {
      "callout": "<strong>Vary the length; do not just shorten it.</strong> A page of uniformly short sentences reads like machine-gun fire and feels condescending. The most readable prose mixes lengths - a long sentence that develops an idea, then a short one that lands it. The average is a diagnostic, not a target to hit mechanically."
    },
    {
      "h2": "Fixing sentences that run long",
      "id": "fixing"
    },
    {
      "ul": [
        "<strong>Split on the conjunction.</strong> A sentence joined by \"and\", \"but\" or \"which\" is usually two sentences wearing a coat.",
        "<strong>Cut subordinate clauses</strong> that merely restate or qualify without adding information.",
        "<strong>Prefer active voice.</strong> \"The committee approved the plan\" is shorter and clearer than \"The plan was approved by the committee\".",
        "<strong>Remove throat-clearing.</strong> \"It is important to note that\" adds seven words and no meaning.",
        "<strong>Turn a list inside a sentence into an actual list.</strong>",
        "<strong>Read it aloud.</strong> Any sentence you cannot finish in one breath is too long."
      ]
    },
    {
      "h2": "Paragraph length",
      "id": "paragraphs"
    },
    {
      "p": "Paragraphs are counted by blank-line separation. Ideal length depends heavily on the medium."
    },
    {
      "table": {
        "head": [
          "Medium",
          "Sentences per paragraph",
          "Why"
        ],
        "rows": [
          [
            "Print books",
            "4-8",
            "The eye tracks well on a narrow, high-contrast page"
          ],
          [
            "Web articles",
            "2-4",
            "Screens are tiring; white space aids scanning"
          ],
          [
            "Mobile-first content",
            "1-3",
            "A four-line paragraph can fill a phone screen"
          ],
          [
            "Academic writing",
            "5-10",
            "One developed argument per paragraph"
          ],
          [
            "Email",
            "1-3",
            "Readers scan rather than read"
          ]
        ]
      }
    },
    {
      "h2": "Readability formulas",
      "id": "formulas"
    },
    {
      "p": "Sentence length feeds directly into the standard readability measures:"
    },
    {
      "formula": "Flesch Reading Ease = 206.835 - 1.015 × (words/sentence) - 84.6 × (syllables/word)<br><br>Flesch-Kincaid Grade = 0.39 × (words/sentence) + 11.8 × (syllables/word) - 15.59"
    },
    {
      "p": "A Flesch Reading Ease score of 60-70 is considered plain English suitable for a general audience. Note that both formulas depend only on sentence length and word length - neither has any idea whether your writing actually makes sense, which is why they should inform your judgment rather than replace it."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is a good average sentence length?",
      "a": "Fifteen to twenty words for general audiences. Plain-language guidance for public information often recommends fifteen or fewer. Academic and legal writing typically runs longer, but that is a description of convention rather than an endorsement of it."
    },
    {
      "q": "How does this tool detect sentences?",
      "a": "It splits on full stops, question marks and exclamation marks followed by whitespace or the end of the text, and at blank lines between paragraphs. Full stops inside numbers and web addresses, after common abbreviations such as \"Dr.\" or \"fig.\", and after single initials are not treated as sentence ends."
    },
    {
      "q": "Why is my sentence count higher than expected?",
      "a": "Usually because of headings, ellipses or quotations. A heading or a line followed by a blank line counts as a sentence even without a full stop. \"Wait... what?\" counts as two, and so does a quoted exclamation inside a sentence such as He said \"Stop!\" and left. Uncommon abbreviations that are not on the tool's list also add a break."
    },
    {
      "q": "How long should a paragraph be?",
      "a": "It depends on the medium. Print books support four to eight sentences comfortably, web articles read better at two to four, and mobile-first content often works best at one to three. Screens are more tiring to read than paper, so shorter is safer online."
    },
    {
      "q": "Should all my sentences be short?",
      "a": "No. Uniformly short sentences read monotonously and can feel condescending. The most readable writing varies length deliberately - a longer sentence to develop an idea, then a short one to land it. Use the average as a diagnostic, not a target."
    },
    {
      "q": "What is the Flesch Reading Ease score?",
      "a": "A readability formula combining average sentence length and average syllables per word into a score out of 100. Sixty to seventy is considered plain English for a general audience; below thirty is very difficult. It measures structure only, not whether the writing makes sense."
    },
    {
      "q": "How do I shorten a long sentence?",
      "a": "Look for a conjunction - a sentence joined by \"and\", \"but\" or \"which\" is usually two sentences. Switch passive constructions to active, cut phrases like \"it is important to note that\", and turn embedded lists into actual lists. Reading aloud reveals the worst offenders immediately."
    },
    {
      "q": "Is my text sent to a server?",
      "a": "No. All analysis happens in your browser and nothing is uploaded or stored, so you can safely paste confidential drafts. Closing the tab discards everything."
    }
  ],
  "related": [
    "text/word-counter",
    "text/character-counter",
    "seo/keyword-density",
    "text/case-converter",
    "text/title-case",
    "text/remove-extra-spaces",
    "seo/meta-description",
    "text/lorem-ipsum"
  ]
};

export default content;
