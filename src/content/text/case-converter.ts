// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Case Converter",
  "intro": "Transform text between common case styles instantly.",
  "title": "Case Converter - Upper, Lower, Title, camelCase",
  "ogTitle": "Case Converter - Upper, Lower, Title, camelCase",
  "description": "Free text case converter. Switch between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case instantly.",
  "keywords": "case converter, uppercase to lowercase, title case converter, camelCase converter, snake case, kebab case, text case",
  "features": "Seven case styles including programming conventions, instant conversion",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your text",
      "text": "Enter or paste the text you want to convert."
    },
    {
      "name": "Pick a case style",
      "text": "Choose from upper, lower, title, sentence, camel, snake or kebab case."
    },
    {
      "name": "Copy the result",
      "text": "The converted text appears immediately, ready to copy."
    }
  ],
  "body": [
    {
      "h2": "Converting text case",
      "id": "what"
    },
    {
      "lead": "Changing the capitalization of text by hand is tedious and error-prone, particularly for anything longer than a line. This converter applies seven common case styles instantly, including the naming conventions used in programming."
    },
    {
      "takeaways": [
        "Sentence case capitalizes only the first letter; Title Case capitalizes most words.",
        "camelCase and PascalCase differ only in whether the first letter is capitalized.",
        "snake_case uses underscores, kebab-case uses hyphens.",
        "URL slugs conventionally use kebab-case in lowercase.",
        "Converting to uppercase and back does not restore the original capitalization."
      ]
    },
    {
      "h2": "The case styles",
      "id": "styles"
    },
    {
      "table": {
        "head": [
          "Style",
          "Example",
          "Where it is used"
        ],
        "rows": [
          [
            "UPPERCASE",
            "THE QUICK BROWN FOX",
            "Headings, acronyms, emphasis, constants"
          ],
          [
            "lowercase",
            "the quick brown fox",
            "Casual writing, tags, email addresses"
          ],
          [
            "Sentence case",
            "The quick brown fox",
            "Body text, UI labels, most modern headlines"
          ],
          [
            "Title Case",
            "The Quick Brown Fox",
            "Headlines, book and article titles"
          ],
          [
            "camelCase",
            "theQuickBrownFox",
            "Variables in JavaScript, Java, C#"
          ],
          [
            "PascalCase",
            "TheQuickBrownFox",
            "Class names, React components, types"
          ],
          [
            "snake_case",
            "the_quick_brown_fox",
            "Python variables, database columns"
          ],
          [
            "kebab-case",
            "the-quick-brown-fox",
            "URL slugs, CSS classes, HTML attributes"
          ],
          [
            "SCREAMING_SNAKE",
            "THE_QUICK_BROWN_FOX",
            "Constants and environment variables"
          ]
        ]
      }
    },
    {
      "h2": "Sentence case versus Title Case",
      "id": "sentence-title"
    },
    {
      "p": "These two are confused constantly, and the distinction matters for anything published."
    },
    {
      "ul": [
        "<strong>Sentence case</strong> capitalizes only the first word and any proper nouns: \"How to write a better headline in 2026\".",
        "<strong>Title Case</strong> capitalizes most words but not short articles, conjunctions and prepositions: \"How to Write a Better Headline in 2026\"."
      ]
    },
    {
      "p": "Sentence case has become the dominant convention in digital publishing and user interfaces, because it reads faster and feels less shouty. Title Case remains standard for book titles, academic references and many news publications. If you need proper style-guide handling, the <a href=\"/text/title-case\">title case converter</a> implements APA, MLA, Chicago and AP rules."
    },
    {
      "h2": "Programming naming conventions",
      "id": "programming"
    },
    {
      "table": {
        "head": [
          "Language / context",
          "Variables",
          "Functions",
          "Classes",
          "Constants"
        ],
        "rows": [
          [
            "JavaScript",
            "camelCase",
            "camelCase",
            "PascalCase",
            "SCREAMING_SNAKE"
          ],
          [
            "Python",
            "snake_case",
            "snake_case",
            "PascalCase",
            "SCREAMING_SNAKE"
          ],
          [
            "Java / C#",
            "camelCase",
            "camelCase / PascalCase",
            "PascalCase",
            "SCREAMING_SNAKE"
          ],
          [
            "Go",
            "camelCase / PascalCase",
            "PascalCase exports",
            "PascalCase",
            "PascalCase"
          ],
          [
            "Ruby",
            "snake_case",
            "snake_case",
            "PascalCase",
            "SCREAMING_SNAKE"
          ],
          [
            "CSS",
            "kebab-case",
            "-",
            "-",
            "--kebab-case"
          ],
          [
            "SQL",
            "snake_case",
            "-",
            "-",
            "-"
          ]
        ],
        "note": "Conventions are enforced by community style guides and linters rather than by the languages themselves, but following them is expected in almost every codebase."
      }
    },
    {
      "h2": "Things to watch out for",
      "id": "gotchas"
    },
    {
      "ul": [
        "<strong>Case conversion is lossy.</strong> Once you uppercase \"iPhone\" to \"IPHONE\", nothing can tell it should return to \"iPhone\" rather than \"Iphone\".",
        "<strong>Acronyms suffer in Title Case.</strong> \"NASA\" can become \"Nasa\" depending on the implementation.",
        "<strong>Some languages have no case at all</strong> - Chinese, Japanese, Arabic and Hebrew are unaffected by these operations.",
        "<strong>Turkish dotted and dotless i</strong> is a classic source of bugs, because uppercasing \"i\" gives \"İ\" in Turkish locales rather than \"I\".",
        "<strong>The German ß</strong> traditionally uppercases to \"SS\", changing the string length."
      ]
    },
    {
      "callout": "<strong>Keep an original copy.</strong> Because case conversion cannot be reliably reversed, paste into the converter rather than replacing your only copy - especially with text containing brand names, acronyms or proper nouns."
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "What is the difference between Title Case and Sentence case?",
      "a": "Sentence case capitalizes only the first word and proper nouns, like an ordinary sentence. Title Case capitalizes most words but usually leaves short articles, conjunctions and prepositions lowercase. Sentence case dominates digital publishing; Title Case remains standard for book titles and academic references."
    },
    {
      "q": "What is camelCase?",
      "a": "A naming convention where words are joined with no spaces and each word after the first starts with a capital, as in theQuickBrownFox. It is the standard for variables in JavaScript, Java and C#. PascalCase is identical except the first letter is also capitalized."
    },
    {
      "q": "What is the difference between snake_case and kebab-case?",
      "a": "Only the separator. snake_case joins words with underscores and is standard in Python and database column names. kebab-case uses hyphens and is standard for URL slugs, CSS class names and HTML attributes."
    },
    {
      "q": "Can I convert text back to its original case?",
      "a": "No. Case conversion is lossy - once \"iPhone\" becomes \"IPHONE\", there is no way to know it should return to \"iPhone\" rather than \"Iphone\". Always keep the original text rather than converting your only copy."
    },
    {
      "q": "Which case should I use for URLs?",
      "a": "Lowercase kebab-case, such as my-blog-post-title. Hyphens are treated as word separators by search engines while underscores are not, and lowercase avoids problems on case-sensitive servers."
    },
    {
      "q": "How are acronyms handled in Title Case?",
      "a": "Imperfectly. A simple algorithm cannot tell that \"NASA\" should stay fully capitalized while \"nasa\" as an ordinary word should not, so acronyms sometimes come out as \"Nasa\". Check any text containing acronyms or brand names after converting."
    },
    {
      "q": "Does case conversion work for non-English text?",
      "a": "For most Latin, Greek and Cyrillic scripts, yes. Scripts without letter case - Chinese, Japanese, Arabic, Hebrew, Devanagari - are unaffected. A few locale-specific rules, such as the Turkish dotless i and the German ß, need special handling."
    },
    {
      "q": "Is my text uploaded anywhere?",
      "a": "No. Conversion happens entirely in your browser using JavaScript, so nothing is transmitted or stored. Closing the tab discards everything."
    }
  ],
  "related": [
    "text/title-case",
    "text/slug-generator",
    "text/word-counter",
    "text/character-counter",
    "text/remove-extra-spaces",
    "text/reverse-text",
    "text/html-text",
    "text/markdown-html"
  ]
};

export default content;
