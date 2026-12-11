// Converted from the static site on 2026-11-30. This file is now the source.
// Checker switched to zxcvbn-ts on 2026-12-10. Figures (bands, guesses, crack
// times, example ratings) are output of tools/figures/password-strength.mts,
// which uses the checker's own functions.
import type { ToolContent } from "@/site/types";
import { PASSWORD_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: PASSWORD_SOURCES,
  "h1": "Password Strength Checker",
  "intro": "Test how guessable your password is. Checked entirely in your browser - your password is never sent anywhere.",
  "title": "Password Strength Checker - How Guessable Is It?",
  "ogTitle": "Password Strength Checker - How Guessable Is It?",
  "description": "Free password strength checker that spots common passwords, words, names, dates and keyboard patterns, with crack times. Runs entirely in your browser.",
  "keywords": "password strength checker, how strong is my password, password crack time, password tester, zxcvbn",
  "features": "Pattern-aware strength rating (zxcvbn), guesses needed, crack times for online and leaked-database attacks, warnings and tips, browser-only analysis",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Type a password",
      "text": "Enter the password you want to assess."
    },
    {
      "name": "Read the analysis",
      "text": "The rating, guesses needed, crack times and any warning appear as you type."
    }
  ],
  "body": [
    {
      "h2": "How password strength is measured",
      "id": "what"
    },
    {
      "lead": "A password is only as strong as it is hard to guess. This checker estimates how many guesses an attacker would need, using the patterns real attackers try first, then turns that into a rating and crack times."
    },
    {
      "p": "It uses <a href=\"https://zxcvbn-ts.github.io/zxcvbn/\" target=\"_blank\" rel=\"noopener\">zxcvbn</a>, an open-source estimator first built at Dropbox. It splits your password into pieces and recognizes common passwords, English words, names and surnames, dates and years, keyboard walks such as qwerty, sequences such as abcd or 1234, repeats, and letter swaps such as @ for a. Each piece is scored by how early an attacker would reach it; anything it cannot recognize is treated as random characters."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> The checker and its word lists load into the page, and nothing you type is transmitted to a server, logged or stored. You can verify this yourself by opening your browser's network tab and watching it stay quiet while you type."
    },
    {
      "takeaways": [
        "Strength is the number of guesses an attacker needs, not how complicated the password looks.",
        "Common passwords, words, names, dates and keyboard patterns are guessed first, whatever their length.",
        "A rating of Strong or Very strong means more than 100 million or 10 billion guesses.",
        "Crack time depends on how the site stored your password: a slow hash such as bcrypt buys months, a fast hash seconds.",
        "Uniqueness matters more than strength: a strong reused password is still dangerous."
      ]
    },
    {
      "h2": "Strength bands",
      "id": "bands"
    },
    {
      "table": {
        "head": [
          "Rating",
          "Guesses needed",
          "Online attack (100 tries an hour)",
          "Leaked database, slow hash",
          "Protects against"
        ],
        "rows": [
          [
            "Very weak",
            "Under 1,000",
            "Under 10 hours",
            "Under a second",
            "Nothing: too guessable"
          ],
          [
            "Weak",
            "1,000 to 1 million",
            "10 hours to 1 year",
            "Up to 2 minutes",
            "Online attacks on a site that limits attempts"
          ],
          [
            "Fair",
            "1 million to 100 million",
            "1 to 114 years",
            "2 minutes to 3 hours",
            "Online attacks, even without limits"
          ],
          [
            "Strong",
            "100 million to 10 billion",
            "114 to 11,400 years",
            "3 hours to 12 days",
            "Some protection if the site leaks a slow-hashed database"
          ],
          [
            "Very strong",
            "Over 10 billion",
            "Over 11,400 years",
            "Over 12 days",
            "Strong protection if the site leaks a slow-hashed database"
          ]
        ],
        "note": "Ratings are zxcvbn's score bands. Times are the guesses divided by each attack rate: 100 an hour online, 10,000 a second against a slow hash such as bcrypt. The checker also shows a fast-hash case (10 billion a second, such as plain SHA-256), where even a Very strong password can fall in seconds or minutes."
      }
    },
    {
      "h2": "Example passwords",
      "id": "limitations"
    },
    {
      "p": "How the checker rates some typical passwords. Each row is the tool's own output."
    },
    {
      "table": {
        "head": [
          "Password",
          "Rating",
          "Guesses needed",
          "Leaked, slow hash",
          "Why"
        ],
        "rows": [
          [
            "Password1!",
            "Very weak",
            "5",
            "Less than a second",
            "One of the most used passwords"
          ],
          [
            "p@ssw0rd",
            "Very weak",
            "3",
            "Less than a second",
            "Letter swaps on a common password"
          ],
          [
            "qwertyuiop",
            "Very weak",
            "24",
            "Less than a second",
            "Keyboard row, in common password lists"
          ],
          [
            "aaaaaaaaaaaa",
            "Very weak",
            "25",
            "Less than a second",
            "One character repeated"
          ],
          [
            "Summer2026",
            "Weak",
            "15,000",
            "2 seconds",
            "Common word plus a recent year"
          ],
          [
            "JohnSmith1985",
            "Strong",
            "10^8",
            "3 hours",
            "Name, surname and a year"
          ],
          [
            "x7#kPz$9Lq@2",
            "Very strong",
            "10^12",
            "3 years",
            "Random characters"
          ],
          [
            "correct horse battery staple",
            "Very strong",
            "10^20",
            "474.4 million years",
            "Four words, long"
          ]
        ],
        "note": "Guesses above a million are shown as powers of ten (10^8 is 100 million). No estimator knows every pattern: zxcvbn's lists are mainly English, and it cannot know personal facts such as your pet's name or your birthday unless they are common words or dates."
      }
    },
    {
      "callout": "<strong>Attackers do not brute-force in alphabetical order.</strong> Modern cracking tools work through leaked password lists first, then dictionary words, then common substitutions and patterns, then keyboard walks - and only then resort to true brute force. A password that fits any known pattern falls in the first few seconds regardless of its character count.",
      "warn": true
    },
    {
      "h2": "Common patterns that get caught immediately",
      "id": "patterns"
    },
    {
      "ul": [
        "<strong>Dictionary words,</strong> in any language, with or without substitutions.",
        "<strong>Names</strong> - yours, your family's, your pet's, your employer's.",
        "<strong>Dates</strong> - birthdays, anniversaries, years appended to anything.",
        "<strong>Keyboard patterns</strong> - qwerty, asdf, 1qaz2wsx and every variation.",
        "<strong>Sequences</strong> - 123456, abcdef, and reversals of both.",
        "<strong>Repetition</strong> - aaaa, abcabc, or doubling a short password.",
        "<strong>Leetspeak substitution</strong> - a to 4, e to 3, o to 0, i to 1, s to $.",
        "<strong>A capital at the start and a symbol at the end,</strong> which is what composition rules produce."
      ]
    },
    {
      "h2": "Why the site's storage matters more than your password",
      "id": "hashing"
    },
    {
      "p": "The same password can be trivial or impossible to crack depending entirely on how the site stored it."
    },
    {
      "table": {
        "head": [
          "Storage method",
          "Guesses per second",
          "Average time to crack a 60-bit password"
        ],
        "rows": [
          [
            "Plain text",
            "N/A",
            "No cracking needed at all"
          ],
          [
            "MD5",
            "~100 billion",
            "Around 67 days"
          ],
          [
            "SHA-256",
            "~10 billion",
            "Around 1.8 years"
          ],
          [
            "bcrypt (cost 12)",
            "~20 thousand",
            "Around 914 thousand years"
          ],
          [
            "Argon2id (tuned)",
            "~2 thousand",
            "Effectively never"
          ]
        ],
        "note": "Figures are order-of-magnitude illustrations using high-end GPU hardware. The point is the scale of the difference, not the precise numbers."
      }
    },
    {
      "p": "You cannot control how a site stores your password, which is precisely why unique passwords matter. When a badly-secured site leaks, a unique password limits the damage to that one account."
    },
    {
      "h2": "Improving a weak password",
      "id": "improving"
    },
    {
      "ol": [
        "<strong>Make it longer</strong> before making it more complex. Every character multiplies the search space.",
        "<strong>Remove the meaning.</strong> If any part is a word, name or date, an attacker gets it cheaply.",
        "<strong>Use a generator</strong> rather than inventing one. Human-chosen randomness is consistently poor.",
        "<strong>Make it unique</strong> to this one account.",
        "<strong>Enable two-factor authentication,</strong> which protects you even if the password leaks.",
        "<strong>Check whether it has already appeared in a breach</strong> using a reputable breach notification service."
      ]
    }
  ],
  "faq": [
    {
      "q": "How is password strength calculated?",
      "a": "By estimating how many guesses an attacker would need. The checker uses zxcvbn, which recognizes common passwords, words, names, dates, keyboard walks, sequences, repeats and letter swaps, and treats anything it cannot recognize as random characters. Fewer than 1,000 guesses is very weak; more than 10 billion is very strong."
    },
    {
      "q": "What is a good score?",
      "a": "Aim for Strong or Very strong: more than 100 million or 10 billion guesses. For email, banking and password-manager master passwords, use Very strong and make it unique. A random 12-character password or four or more random words gets there."
    },
    {
      "q": "Is my password sent anywhere when I check it?",
      "a": "No. Analysis runs entirely in your browser and nothing is transmitted or stored. This is essential for a tool of this kind - you should never type a real password into a checker that sends it to a server."
    },
    {
      "q": "Why does my long password score badly?",
      "a": "Because the checker looks for structure, not just length. A password built from common words, names, dates, keyboard patterns or repeats is guessed early by cracking tools, so it scores low even when it is long."
    },
    {
      "q": "How accurate are the crack time estimates?",
      "a": "They are order-of-magnitude illustrations: the estimated guesses divided by an attack rate. Online, a site that limits attempts allows about 100 an hour; if a site's database leaks, a slow hash such as bcrypt allows about 10,000 guesses a second and a fast hash about 10 billion. Real attackers and real sites vary widely."
    },
    {
      "q": "Does adding a symbol at the end make a password strong?",
      "a": "Barely. Composition rules produce highly predictable results - a capital at the start and an exclamation mark at the end is exactly what cracking tools expect. Adding four more random characters helps far more than adding one symbol in a predictable place."
    },
    {
      "q": "Should I worry if a site limits password length?",
      "a": "Yes, somewhat. A low maximum length often indicates the site stores passwords in a way that constrains them, which is a poor sign. Use the maximum allowed, make it unique to that site, and enable two-factor authentication if offered."
    },
    {
      "q": "What matters more, strength or uniqueness?",
      "a": "Uniqueness. A very strong password reused across ten sites becomes a liability the moment any one of them is breached, because attackers immediately try the same credentials elsewhere. A moderately strong unique password limits any breach to one account."
    }
  ],
  "related": [
    "security/password-generator",
    "security/hash-generator",
    "security/pin-generator",
    "security/random-string",
    "security/uuid-generator",
    "security/jwt-decoder",
    "security/base64",
    "generators/random-number"
  ]
};

export default content;
