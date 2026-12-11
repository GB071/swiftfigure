// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Keyword Density Checker",
  "intro": "Find the most-used words and phrases in your content, and spot accidental repetition. There is no target percentage to aim for.",
  "title": "Keyword Density Checker - Words, 2-Grams &amp; 3-Grams",
  "ogTitle": "Keyword Density Checker",
  "description": "Free keyword density checker. Analyze the most frequent words and phrases in your content, with honest guidance on what density actually means.",
  "keywords": "keyword density checker, keyword frequency, content analysis, n-gram analysis, SEO content checker",
  "features": "Single word frequency, two and three word phrases, density percentages",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Paste your content",
      "text": "Drop in the article or page copy you want to analyze."
    },
    {
      "name": "Review the frequencies",
      "text": "Top words, two-word and three-word phrases are listed with counts and percentages."
    },
    {
      "name": "Read it as a diagnostic",
      "text": "Use it to spot repetition and gaps, not to hit a target number."
    }
  ],
  "body": [
    {
      "h2": "What keyword density measures",
      "id": "what"
    },
    {
      "lead": "Keyword density is the percentage of total words that a given term accounts for. If \"mortgage calculator\" appears 12 times in a 1,200 word article, its density is 1%."
    },
    {
      "formula": "Density % = (keyword occurrences ÷ total words) × 100"
    },
    {
      "p": "The tool applies that formula to single words and to two- and three-word phrases, and the total always counts every word, stop words included. Ticking \"Ignore stop words\" only hides words and phrases that contain one (the, and, of...); it never joins words across them, so \"mortgage and the calculator\" is not counted as \"mortgage calculator\". Only words and phrases that appear at least twice are listed."
    },
    {
      "p": "It is worth being direct about this: keyword density is not a ranking factor and has not been a useful optimization target for well over a decade. Search engines moved to semantic understanding long ago and can recognize that a page about mortgages is about mortgages without counting how many times the word appears."
    },
    {
      "takeaways": [
        "Keyword density is not a ranking factor and has not been for many years.",
        "It remains a useful editorial diagnostic for spotting unintentional repetition.",
        "There is no correct percentage - anyone quoting one is repeating obsolete advice.",
        "Topical coverage matters far more than the frequency of any single term.",
        "Unnaturally high density reads badly and can look like manipulation."
      ]
    },
    {
      "h2": "Why density stopped mattering",
      "id": "history"
    },
    {
      "p": "In the late 1990s search engines really did rank largely on term frequency, and stuffing a page with repetitions worked. Everything since has been engines getting better at ignoring that."
    },
    {
      "table": {
        "head": [
          "Era",
          "How relevance was judged"
        ],
        "rows": [
          [
            "1995-2000",
            "Term frequency - density genuinely worked"
          ],
          [
            "2000-2010",
            "Links and anchor text dominate; stuffing penalized"
          ],
          [
            "2011-2013",
            "Content quality updates target thin, repetitive pages"
          ],
          [
            "2013-2019",
            "Semantic search - entities and meaning, not strings"
          ],
          [
            "2019-present",
            "Language models understand passages and intent directly"
          ]
        ],
        "note": "A modern search engine understands that \"home loan\", \"mortgage\" and \"housing finance\" refer to the same concept. Counting occurrences of one exact string tells it very little."
      }
    },
    {
      "h2": "What this tool is actually good for",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Spotting unintentional repetition.</strong> Writers repeat crutch words without noticing; seeing them ranked is genuinely useful.",
        "<strong>Checking topical coverage.</strong> If an article about retirement planning never mentions inflation, the n-gram list makes that gap visible.",
        "<strong>Auditing inherited content</strong> for legacy keyword stuffing that now looks spammy.",
        "<strong>Comparing against competitors</strong> to see which concepts they cover that you do not.",
        "<strong>Finding phrases worth turning into headings,</strong> based on what the content actually emphasizes."
      ]
    },
    {
      "callout": "<strong>A more useful question than \"what is my density?\"</strong> is \"does this article discuss the things a reader would expect it to?\". A page about mortgages should naturally mention interest rates, loan terms, amortization, down payments and overpayments - not because of keyword targets, but because an article that omits them is incomplete."
    },
    {
      "h2": "N-grams: single words versus phrases",
      "id": "ngrams"
    },
    {
      "table": {
        "head": [
          "Type",
          "Example",
          "What it reveals"
        ],
        "rows": [
          [
            "1-gram",
            "calculator",
            "Individual term frequency; often dominated by stop words"
          ],
          [
            "2-gram",
            "loan calculator",
            "Actual phrases people search for"
          ],
          [
            "3-gram",
            "monthly loan payment",
            "Long-tail phrasing and topical specificity"
          ]
        ],
        "note": "Two and three-word phrases are far more informative than single words, because they show how concepts are actually expressed rather than which common words appear most."
      }
    },
    {
      "h2": "Keyword stuffing and its consequences",
      "id": "stuffing"
    },
    {
      "callout": "<strong>Keyword stuffing is an explicit spam policy violation.</strong> Repeating terms unnaturally, adding blocks of unrelated keywords, or hiding text in the same color as the background can all result in ranking suppression or manual action. The rule of thumb is simple: if reading it aloud makes you wince, it is too much.",
      "warn": true
    },
    {
      "ul": [
        "Repeating the exact phrase in every paragraph.",
        "Lists of city names or variations appended to otherwise normal content.",
        "Hidden text using CSS to make it invisible to readers.",
        "Stuffing alt attributes with keywords rather than describing the image.",
        "Awkward exact-match repetition where a pronoun or synonym would read naturally."
      ]
    },
    {
      "h2": "What to optimize instead",
      "id": "better"
    },
    {
      "ol": [
        "<strong>Cover the topic completely.</strong> Answer the obvious follow-up questions a reader will have.",
        "<strong>Match search intent.</strong> Informational queries want explanation; transactional queries want a tool or a product.",
        "<strong>Use natural language,</strong> including synonyms and related concepts, because that is how the content is understood.",
        "<strong>Structure with clear headings</strong> so both readers and engines can find the relevant passage.",
        "<strong>Earn links</strong> by being genuinely the best answer available.",
        "<strong>Keep it current.</strong> Updating an existing strong page usually beats publishing a new weak one."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your content is analyzed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What is keyword density?",
      "a": "The percentage of total words that a given term accounts for. Twelve occurrences in a 1,200 word article is a density of one percent. It is calculated by dividing occurrences by total words and multiplying by 100."
    },
    {
      "q": "What is the ideal keyword density?",
      "a": "There is no ideal figure, and anyone quoting one - commonly 1 to 3 percent - is repeating advice that stopped being accurate well over a decade ago. Search engines use semantic understanding rather than term counting."
    },
    {
      "q": "Does keyword density affect rankings?",
      "a": "No. It has not been a meaningful ranking factor since search engines moved to semantic understanding. A modern engine recognizes that \"home loan\" and \"mortgage\" mean the same thing, which makes counting one exact string largely pointless."
    },
    {
      "q": "So why use a keyword density tool at all?",
      "a": "As an editorial diagnostic. It reveals unintentional repetition, shows whether an article covers the concepts a reader would expect, and helps audit inherited content for legacy keyword stuffing. Those are useful; hitting a percentage target is not."
    },
    {
      "q": "What is keyword stuffing?",
      "a": "Repeating terms unnaturally to manipulate rankings - the same phrase in every paragraph, lists of unrelated keywords, or text hidden with CSS. It is an explicit spam policy violation and can result in ranking suppression or manual action."
    },
    {
      "q": "What are n-grams?",
      "a": "Sequences of consecutive words. A 1-gram is a single word, a 2-gram a two-word phrase, a 3-gram a three-word phrase. Two and three-word phrases are more informative than single words, because they show how concepts are actually expressed."
    },
    {
      "q": "How do I know if I am over-optimizing?",
      "a": "Read the content aloud. If the repetition sounds awkward or you find yourself avoiding a natural pronoun in order to repeat a phrase, it is too much. Writing that reads well to a person is the standard worth aiming for."
    },
    {
      "q": "What should I optimize instead of density?",
      "a": "Topical completeness, search intent match, clear structure with useful headings, and genuine quality that earns links. Covering the questions a reader actually has matters far more than the frequency of any single term."
    }
  ],
  "related": [
    "seo/meta-description",
    "seo/meta-title",
    "text/sentence-counter",
    "text/word-counter",
    "seo/serp-preview",
    "text/slug-generator",
    "text/character-counter",
    "seo/hashtag-generator"
  ]
};

export default content;
