// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Random Name Generator",
  "intro": "Generate random first + last name pairs. Useful for placeholder data, characters, or anonymous handles.",
  "title": "Random Name Generator - Test Data &amp; Characters",
  "ogTitle": "Random Name Generator - Test Data &amp; Characters",
  "description": "Free random name generator for test data, characters and placeholder content. Generate first and last names in bulk, filtered by gender.",
  "keywords": "random name generator, fake name generator, test data names, character name generator, placeholder names",
  "features": "First and last names, gender filtering, bulk generation",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose a filter",
      "text": "Select gender if you need one."
    },
    {
      "name": "Set how many",
      "text": "Generate one name or a batch."
    },
    {
      "name": "Copy the results",
      "text": "Use them as test data or character names."
    }
  ],
  "body": [
    {
      "h2": "What random names are for",
      "id": "what"
    },
    {
      "lead": "Realistic placeholder names are surprisingly useful. Testing with \"Test User 1\" through \"Test User 50\" hides problems that only appear with real-looking data - names that are too long for a column, names with apostrophes that break a query, names that sort unexpectedly."
    },
    {
      "takeaways": [
        "Realistic test data reveals layout and encoding bugs that placeholder strings hide.",
        "Never use real customer names in test or demo environments.",
        "Deliberately test awkward names - long, hyphenated, single-word, non-Latin.",
        "Most assumptions programmers make about names are wrong.",
        "Generated names may coincidentally match real people, so use them carefully."
      ]
    },
    {
      "h2": "Where they are useful",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Populating a test database</strong> with something that looks like production.",
        "<strong>UI mockups and design reviews,</strong> where \"Lorem Ipsum\" in a name field looks obviously fake.",
        "<strong>Demo environments</strong> shown to prospective customers.",
        "<strong>Character names</strong> for fiction, games and tabletop campaigns.",
        "<strong>Anonymizing a dataset</strong> by replacing real names consistently.",
        "<strong>QA test cases</strong> for validation, sorting and display."
      ]
    },
    {
      "callout": "<strong>Never populate a staging environment with real customer data.</strong> It is a data protection breach in most jurisdictions regardless of intent, staging systems are almost always less well secured than production, and the data tends to end up in developer laptops, screenshots and logs. Generated names cost nothing and remove the entire problem.",
      "warn": true
    },
    {
      "h2": "Things programmers believe about names that are wrong",
      "id": "falsehoods"
    },
    {
      "p": "This is a well-known list in software engineering, and almost every entry has caused a real production bug somewhere."
    },
    {
      "table": {
        "head": [
          "Assumption",
          "Reality"
        ],
        "rows": [
          [
            "People have a first and last name",
            "Many cultures use one name, or three, or more"
          ],
          [
            "Names use Latin characters",
            "Most of the world does not"
          ],
          [
            "Names have no punctuation",
            "O'Brien, Jean-Luc, D'Angelo"
          ],
          [
            "Names fit in 50 characters",
            "Some are considerably longer"
          ],
          [
            "Names do not change",
            "Marriage, transition, legal change"
          ],
          [
            "Given name comes first",
            "In much of East Asia the family name does"
          ],
          [
            "Names have consistent capitalization",
            "van der Berg, de la Cruz, McDonald"
          ],
          [
            "Two people cannot share a name",
            "Extremely common"
          ]
        ],
        "note": "The practical conclusion: store a single flexible name field where you can, allow generous length, accept Unicode, and never validate names against a restrictive pattern."
      }
    },
    {
      "h2": "Test cases worth including",
      "id": "testing"
    },
    {
      "table": {
        "head": [
          "Test case",
          "Example",
          "What it checks"
        ],
        "rows": [
          [
            "Very long name",
            "A 60-character full name",
            "Column widths and truncation"
          ],
          [
            "Single name",
            "Prince",
            "Required-field assumptions"
          ],
          [
            "Apostrophe",
            "O'Brien",
            "SQL escaping and encoding"
          ],
          [
            "Hyphen",
            "Jean-Luc Picard",
            "Word splitting logic"
          ],
          [
            "Accented characters",
            "Zoë Müller",
            "UTF-8 handling"
          ],
          [
            "Non-Latin script",
            "李伟, محمد",
            "Encoding, fonts and text direction"
          ],
          [
            "Lowercase particle",
            "Ludwig van Beethoven",
            "Capitalization and sorting"
          ],
          [
            "Very short name",
            "Li",
            "Minimum length validation"
          ]
        ],
        "note": "A test suite containing only ASCII names of ordinary length gives false confidence. These cases catch real bugs."
      }
    },
    {
      "h2": "Validating names in software",
      "id": "validation"
    },
    {
      "ul": [
        "<strong>Do not require both a first and last name.</strong> Plenty of people have one.",
        "<strong>Do not restrict to letters only.</strong> Apostrophes, hyphens and spaces are all legitimate.",
        "<strong>Allow generous length</strong> - 100 characters or more per field.",
        "<strong>Accept Unicode</strong> and store as UTF-8 throughout.",
        "<strong>Do not auto-capitalize.</strong> It mangles van der Berg and McDonald.",
        "<strong>Consider one field</strong> rather than separate given and family fields, unless you genuinely need them apart.",
        "<strong>Ask for a preferred display name</strong> separately from a legal name where the distinction matters."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "What are random names useful for?",
      "a": "Populating test databases, filling UI mockups, building demo environments, naming fictional characters and anonymizing datasets. Realistic names reveal layout and encoding bugs that placeholder strings like \"Test User 1\" hide entirely."
    },
    {
      "q": "Are these real people?",
      "a": "The names are assembled from common first and last name lists, so a generated combination may coincidentally match a real person. Treat them as placeholder data rather than as guaranteed-fictional identities, and avoid using them in a context that could imply something about a real individual."
    },
    {
      "q": "Can I use these for test data?",
      "a": "Yes, and you should. Using generated names rather than real customer data in test and staging environments avoids a data protection breach, and realistic-looking names catch bugs that sequential placeholders do not."
    },
    {
      "q": "Why should I not use real customer data in testing?",
      "a": "Because it is a data protection breach in most jurisdictions regardless of intent. Staging systems are typically less well secured than production, and copied data spreads into developer laptops, screenshots and logs where it should never be."
    },
    {
      "q": "What name test cases should I include?",
      "a": "A very long name, a single-word name, one with an apostrophe, one with a hyphen, one with accented characters, one in a non-Latin script, and one with a lowercase particle such as \"van der\". Each catches a distinct class of bug."
    },
    {
      "q": "How should I validate names in a form?",
      "a": "As little as possible. Do not require both given and family names, do not restrict to letters, allow at least 100 characters, accept Unicode, and never auto-capitalize. Almost every restrictive name validation rule excludes somebody legitimate."
    },
    {
      "q": "Should I use separate first and last name fields?",
      "a": "Only if you genuinely need them apart, for example to address someone by given name. A single full-name field accommodates the enormous variety of naming conventions worldwide far better, and asking for a preferred display name separately handles most remaining cases."
    },
    {
      "q": "Are the generated names stored anywhere?",
      "a": "No. Generation happens entirely in your browser and nothing is recorded. Refreshing the page discards everything."
    }
  ],
  "related": [
    "generators/business-name",
    "generators/random-number",
    "text/lorem-ipsum",
    "generators/qr-code",
    "generators/spin-the-wheel",
    "generators/quote-generator",
    "text/slug-generator",
    "productivity/todo-list"
  ]
};

export default content;
