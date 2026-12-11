// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { PIN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: PIN_SOURCES,
  "h1": "PIN Generator",
  "intro": "Generate cryptographically random PIN codes. Avoids weak patterns like 0000, 1234, 1111.",
  "title": "PIN Generator - Secure Random 4, 6 or 8 Digit PINs",
  "ogTitle": "PIN Generator - Secure Random PINs",
  "description": "Free PIN generator using cryptographically secure randomness. Create 4, 6 or 8 digit PINs that avoid weak and predictable patterns.",
  "keywords": "PIN generator, random PIN, 4 digit PIN, 6 digit PIN, secure PIN generator, bank PIN",
  "features": "Cryptographically secure randomness, 4/6/8 digit lengths, weak pattern avoidance",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Choose a length",
      "text": "Pick 4, 6 or 8 digits depending on what the system accepts."
    },
    {
      "name": "Generate",
      "text": "A secure random PIN is produced instantly."
    },
    {
      "name": "Memorize it",
      "text": "Commit it to memory rather than writing it down with the card."
    }
  ],
  "body": [
    {
      "h2": "Why randomly generated PINs matter",
      "id": "what"
    },
    {
      "lead": "A four-digit PIN has only 10,000 possible values, which is not many. That small space is tolerable because systems limit you to three attempts - but it becomes dangerous the moment your PIN is one of the handful that everyone chooses."
    },
    {
      "p": "Analysis of leaked PIN datasets has consistently found that a small number of PINs account for a startlingly large share of all PINs in use. Roughly one in ten people uses 1234. The top twenty PINs cover a substantial fraction of the total. An attacker with three guesses and a list of common PINs has far better odds than the 3-in-10,000 that the math suggests."
    },
    {
      "takeaways": [
        "1234 alone accounts for around 10% of all four-digit PINs in leaked datasets.",
        "The top 20 PINs cover a disproportionate share - three guesses is often enough.",
        "Dates are the most common weak pattern, because people use birthdays.",
        "Six digits gives 1,000,000 combinations against 10,000 for four.",
        "Never write a PIN down with the card it belongs to."
      ]
    },
    {
      "h2": "The most common - and therefore worst - PINs",
      "id": "common"
    },
    {
      "table": {
        "head": [
          "PIN",
          "Why people choose it",
          "Risk"
        ],
        "rows": [
          [
            "1234",
            "Sequential and easy",
            "Around 10% of all PINs"
          ],
          [
            "1111",
            "Single repeated digit",
            "Extremely common"
          ],
          [
            "0000",
            "Default on many devices",
            "Always tried first"
          ],
          [
            "1212",
            "Simple alternating pattern",
            "Very common"
          ],
          [
            "7777",
            "Lucky number",
            "Common"
          ],
          [
            "2000, 1990, 2010",
            "Birth or milestone years",
            "Whole 19xx/20xx range is guessable"
          ],
          [
            "2580",
            "Straight down the keypad",
            "Pattern-based, widely known"
          ],
          [
            "1004",
            "Date-shaped",
            "Common in date formats"
          ]
        ],
        "note": "Every PIN in this table would be among an attacker's first attempts. A random PIN is very unlikely to be one of them, and with Avoid weak patterns on, the generator never produces the most common ones: sequences such as 1234, repeated digits such as 0000, years from 1930 to 2029, and keypad lines and corners such as 2580."
      }
    },
    {
      "h2": "PIN length and search space",
      "id": "length"
    },
    {
      "table": {
        "head": [
          "Length",
          "Combinations",
          "Odds per guess",
          "Typical use"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "4 digits",
            "10,000",
            "1 in 10,000",
            "Bank cards, phone locks"
          ],
          [
            "6 digits",
            "1,000,000",
            "1 in 1,000,000",
            "Modern phone locks, some banking"
          ],
          [
            "8 digits",
            "100,000,000",
            "1 in 100 million",
            "High-security systems"
          ]
        ],
        "note": "Each extra digit multiplies the search space by ten. Where a system allows six digits rather than four, take it."
      }
    },
    {
      "callout": "<strong>The three-attempt limit is doing most of the work.</strong> A four-digit PIN is only safe because cards lock after three wrong tries. If an attacker could guess without limit, 10,000 combinations would fall in under a second. This is also why a PIN is never a substitute for a password on a system without attempt limits."
    },
    {
      "h2": "Patterns to avoid",
      "id": "avoid"
    },
    {
      "ul": [
        "<strong>Dates.</strong> Birthdays, anniversaries and years are the single largest category of weak PINs, and they are often discoverable from social media.",
        "<strong>Sequences.</strong> 1234, 4321, 2468, 1357 and every similar run.",
        "<strong>Repeated digits.</strong> 1111, 2222, and doubled pairs such as 1212 or 1122.",
        "<strong>Keypad patterns.</strong> 2580 goes straight down the middle column; corner patterns are equally common.",
        "<strong>Parts of a phone number,</strong> address or card number.",
        "<strong>The same PIN on multiple cards.</strong> One compromise then affects all of them."
      ]
    },
    {
      "h2": "Remembering a random PIN",
      "id": "remembering"
    },
    {
      "p": "The obvious objection to a random PIN is that it is harder to remember. Some approaches that work:"
    },
    {
      "ul": [
        "<strong>Chunking.</strong> Treat 8341 as \"83\" and \"41\" - two chunks are easier than four digits.",
        "<strong>Build a mental image.</strong> Associate each pair with something vivid; absurd images stick better than sensible ones.",
        "<strong>Use it deliberately for a few days.</strong> Muscle memory forms quickly at a keypad.",
        "<strong>Store it in a password manager</strong> if you must record it - never on paper near the card.",
        "<strong>Do not disguise it in your phone contacts.</strong> This is a well-known trick and thieves check for it."
      ]
    },
    {
      "callout": "<strong>Never write a PIN on the card or keep it in the same wallet.</strong> In the UK and EU, a bank can treat that as gross negligence and refuse to refund losses. In the US, Regulation E caps debit card liability at $50 or $500 even if the PIN was written down, but it still makes theft far easier.",
      "warn": true
    },
    {
      "h2": "General PIN safety",
      "id": "safety"
    },
    {
      "ol": [
        "<strong>Shield the keypad</strong> with your other hand when entering it. Cameras above ATMs are a standard skimming technique.",
        "<strong>Check the card slot</strong> for anything loose or protruding before inserting a card.",
        "<strong>Prefer indoor ATMs</strong> in bank branches, which are harder to tamper with.",
        "<strong>Use a different PIN for each card,</strong> so one compromise is contained.",
        "<strong>Change it immediately</strong> if you suspect anyone observed you entering it.",
        "<strong>Never share it,</strong> including with anyone claiming to be from your bank. No legitimate bank will ever ask."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "What makes a PIN secure?",
      "a": "Randomness. A four-digit PIN has only 10,000 possible values, so security depends on yours not being one of the few that everyone picks. Leaked datasets show 1234 alone accounts for around ten percent of all PINs, which makes a guessing attack far easier than the raw odds suggest."
    },
    {
      "q": "Is this PIN generator random?",
      "a": "Yes. It uses the browser's cryptographically secure random source rather than an ordinary pseudo-random function, and it avoids generating known weak patterns such as sequences, repeated digits, likely birth years and keypad lines."
    },
    {
      "q": "How many combinations does a PIN have?",
      "a": "A four-digit PIN has 10,000, a six-digit PIN has 1,000,000, and an eight-digit PIN has 100,000,000. Each additional digit multiplies the search space by ten, so use six digits wherever the system allows it."
    },
    {
      "q": "What are the worst PINs to use?",
      "a": "1234, 1111, 0000, 1212 and 7777 are among the most common, along with any birth year and keypad patterns such as 2580. All of them would be among an attacker's first few guesses."
    },
    {
      "q": "Why should I not use my birthday as a PIN?",
      "a": "Because dates are the largest single category of weak PINs and are often discoverable. If your wallet is stolen it frequently contains identification showing your date of birth, which hands the thief an excellent first guess."
    },
    {
      "q": "Is a 4-digit PIN safe enough?",
      "a": "Only because systems limit you to three attempts before locking. Without that limit, 10,000 combinations would fall almost instantly. Where a system offers six digits, take it - and never rely on a short PIN to protect something that has no attempt limit."
    },
    {
      "q": "Can I write my PIN down?",
      "a": "Not with the card, and not anywhere in the same wallet or bag. UK and EU banks can treat that as gross negligence and refuse a refund (US rules cap liability regardless, but theft becomes easy). A password manager is a reasonable place to record it if you genuinely cannot memorize it."
    },
    {
      "q": "Should I use the same PIN for all my cards?",
      "a": "No. A single compromise then affects every card at once. Generate a separate PIN for each, and change any PIN immediately if you suspect someone saw you entering it."
    }
  ],
  "related": [
    "security/password-generator",
    "security/random-string",
    "security/uuid-generator",
    "security/password-strength",
    "generators/random-number",
    "security/hash-generator",
    "security/base64",
    "security/jwt-decoder"
  ]
};

export default content;
