// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { EMAIL_HARVEST_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: EMAIL_HARVEST_SOURCES,
  "h1": "Email Extractor",
  "intro": "Paste any text and get all email addresses. Optionally deduplicate and sort.",
  "title": "Email Extractor - Pull Email Addresses From Text",
  "ogTitle": "Email Extractor - Pull Addresses From Text",
  "description": "Free email extractor. Find every email address in any block of text, deduplicate and sort the results, entirely in your browser.",
  "keywords": "email extractor, extract emails from text, find email addresses, email finder, bulk email extraction, email parser",
  "features": "Regex-based extraction, deduplication, sorting, browser-only processing",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste your text",
      "text": "Drop in any text containing email addresses."
    },
    {
      "name": "Extract",
      "text": "Every address is found and listed."
    },
    {
      "name": "Copy the results",
      "text": "Deduplicated and sorted addresses are ready to copy."
    }
  ],
  "body": [
    {
      "h2": "Pulling addresses out of messy text",
      "id": "what"
    },
    {
      "lead": "This tool scans any block of text and pulls out every email address it contains, removing duplicates and sorting the results. It is useful when you have a wall of text - an exported thread, a signup list, a document - and need just the addresses."
    },
    {
      "takeaways": [
        "Addresses are found using a pattern match, then deduplicated and sorted.",
        "Everything runs in your browser - no addresses are uploaded anywhere.",
        "The pattern catches standard addresses; rare valid forms may be missed.",
        "Extracting addresses is easy; using them lawfully is the harder part.",
        "Sending unsolicited email to scraped addresses is illegal in most jurisdictions."
      ]
    },
    {
      "h2": "How extraction works",
      "id": "method"
    },
    {
      "p": "A regular expression scans for the standard address shape: a local part, an @ symbol, a domain, and a top-level domain of at least two characters."
    },
    {
      "formula": "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}"
    },
    {
      "p": "Matches are collected, lowercased for comparison, deduplicated and sorted. This catches the overwhelming majority of real addresses."
    },
    {
      "table": {
        "head": [
          "Input",
          "Extracted?",
          "Note"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "john@example.com",
            "Yes",
            "Standard form"
          ],
          [
            "first.last+tag@sub.example.co.uk",
            "Yes",
            "Plus addressing and subdomains work"
          ],
          [
            "user@localhost",
            "No",
            "No dotted top-level domain"
          ],
          [
            "\"odd name\"@example.com",
            "No",
            "Quoted local parts are valid but very rare"
          ],
          [
            "user@[192.168.1.1]",
            "No",
            "IP literals are valid but almost never used"
          ],
          [
            "Contact us at sales(at)example.com",
            "No",
            "Deliberately obfuscated"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Fully validating an email address by regex is effectively impossible.</strong> The official specification permits comments, quoted strings and nested constructs that no practical pattern handles. The only real validation is sending a message and seeing whether it arrives, which is why confirmation emails exist."
    },
    {
      "h2": "Legitimate uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Cleaning up your own contact exports</strong> from a CRM or mail client.",
        "<strong>Pulling addresses from a form submission dump</strong> or survey export.",
        "<strong>Extracting recipients from a long email thread</strong> for a follow-up.",
        "<strong>Auditing a document</strong> for exposed addresses before publishing it.",
        "<strong>Migrating a list</strong> between systems that will not talk to each other.",
        "<strong>Data cleaning</strong> where addresses are buried in a free-text field."
      ]
    },
    {
      "h2": "The legal position on scraped addresses",
      "id": "legal"
    },
    {
      "callout": "<strong>Extracting addresses from a web page and emailing them is unlawful in most of the world.</strong> GDPR requires a lawful basis for processing personal data, and an email address is personal data. CAN-SPAM in the US adds aggravated penalties when unlawful commercial email is sent to harvested addresses. Similar rules apply under PECR in the UK, CASL in Canada and the Privacy Act in Australia. Penalties are substantial and enforcement is real.",
      "warn": true
    },
    {
      "table": {
        "head": [
          "Jurisdiction",
          "Law",
          "Position on scraped addresses"
        ],
        "rows": [
          [
            "EU / EEA",
            "GDPR",
            "Requires a lawful basis; consent normally needed for marketing"
          ],
          [
            "United Kingdom",
            "UK GDPR + PECR",
            "Consent required for marketing to individuals"
          ],
          [
            "United States",
            "CAN-SPAM",
            "Aggravated penalties when unlawful email goes to harvested addresses"
          ],
          [
            "Canada",
            "CASL",
            "Express or implied consent required; among the strictest regimes"
          ],
          [
            "Australia",
            "Spam Act",
            "Consent required; address-harvesting software is prohibited"
          ]
        ],
        "note": "This is general information, not legal advice. If you are building a mailing list, take proper advice for the jurisdictions you operate in."
      }
    },
    {
      "h2": "Building a list the right way",
      "id": "better"
    },
    {
      "ol": [
        "<strong>Collect addresses with explicit consent</strong> through a signup form that says what you will send.",
        "<strong>Use double opt-in.</strong> A confirmation email proves consent and filters out typos and bad actors.",
        "<strong>Keep records</strong> of when and how each subscriber consented.",
        "<strong>Include an unsubscribe link</strong> in every message and honor it immediately.",
        "<strong>Clean your list regularly.</strong> Bounces and inactive addresses damage deliverability.",
        "<strong>Never buy a list.</strong> They are almost always scraped, they perform terribly, and they can get your sending domain blacklisted."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How does the email extractor work?",
      "a": "It scans your text with a regular expression that matches the standard email address pattern - a local part, an @ symbol, a domain and a top-level domain of at least two characters. Matches are then deduplicated and sorted."
    },
    {
      "q": "Are the extracted addresses sent anywhere?",
      "a": "No. Extraction runs entirely in your browser using JavaScript. No addresses are uploaded, logged or stored, which matters a great deal given that email addresses are personal data."
    },
    {
      "q": "Will it find every email address?",
      "a": "It finds the overwhelming majority. Some technically valid but very rare forms are missed, such as quoted local parts or IP-literal domains, and deliberately obfuscated addresses like \"name (at) example.com\" are not matched by design."
    },
    {
      "q": "Does it validate that the addresses are real?",
      "a": "No. It checks the shape only. An address can be perfectly formatted and not exist at all. The only way to confirm an address works is to send a message to it, which is exactly what confirmation emails are for."
    },
    {
      "q": "Is it legal to extract email addresses from a website?",
      "a": "Extracting them may be, but emailing them generally is not. GDPR requires a lawful basis for processing personal data, CAN-SPAM adds aggravated penalties for emailing harvested addresses, and CASL and the Australian Spam Act take similar positions. Penalties are significant."
    },
    {
      "q": "Can I use this to build a marketing list?",
      "a": "Not from scraped sources. Build lists through explicit opt-in with a clear description of what subscribers will receive, use double opt-in to prove consent, keep records, and honor unsubscribes immediately. Bought lists perform badly and risk blacklisting your domain."
    },
    {
      "q": "Why are some addresses written as \"name (at) example.com\"?",
      "a": "It is a deliberate anti-scraping measure. Writing the @ symbol as text stops automated harvesters from matching the address while leaving it readable to humans. This tool does not attempt to decode such forms."
    },
    {
      "q": "Can I extract addresses from a PDF or spreadsheet?",
      "a": "Yes, indirectly. Copy the text out of the document and paste it in. The tool works on plain text, so any format you can copy from will work."
    }
  ],
  "related": [
    "text/extract-urls",
    "text/word-counter",
    "text/character-counter",
    "text/remove-extra-spaces",
    "developer/regex-tester",
    "text/case-converter",
    "text/slug-generator",
    "seo/keyword-density"
  ]
};

export default content;
