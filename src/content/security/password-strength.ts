// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Password Strength Checker",
  "intro": "Test your password's strength. Calculated entirely in your browser - your password is never sent anywhere.",
  "title": "Password Strength Checker - Entropy &amp; Crack Time",
  "ogTitle": "Password Strength Checker - Entropy &amp; Crack Time",
  "description": "Free password strength checker. See entropy in bits, estimated crack time and specific weaknesses - analyzed entirely in your browser.",
  "keywords": "password strength checker, password entropy, crack time estimate, how strong is my password, password tester",
  "features": "Entropy calculation, crack time estimates, weakness detection, browser-only analysis",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Type a password",
      "text": "Enter the password you want to assess."
    },
    {
      "name": "Read the analysis",
      "text": "Entropy, estimated crack time and specific weaknesses appear as you type."
    }
  ],
  "body": [
    {
      "h2": "How password strength is measured",
      "id": "what"
    },
    {
      "lead": "Password strength is measured in entropy - bits of unpredictability. A password with 60 bits of entropy has roughly 2⁶⁰ possible values, and an attacker has to work through them. Each additional bit doubles that work."
    },
    {
      "p": "This checker calculates entropy from the character set and length, then estimates how long a well-resourced offline attack would take. It also flags specific structural weaknesses that raw entropy misses."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    },
    {
      "takeaways": [
        "Entropy = length × log₂(character set size).",
        "Below 50 bits is weak; 75+ is strong; 100+ is future-proof.",
        "Entropy assumes randomness - a dictionary word scores far worse than its length suggests.",
        "Crack time depends entirely on how the site stored your password.",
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
          "Entropy",
          "Rating",
          "Offline crack time",
          "Suitable for"
        ],
        "rows": [
          [
            "Under 28 bits",
            "Very weak",
            "Instant",
            "Nothing"
          ],
          [
            "28-35 bits",
            "Weak",
            "Seconds to minutes",
            "Nothing important"
          ],
          [
            "36-59 bits",
            "Moderate",
            "Hours to months",
            "Low-value throwaway accounts"
          ],
          [
            "60-79 bits",
            "Strong",
            "Years to centuries",
            "Most accounts"
          ],
          [
            "80-99 bits",
            "Very strong",
            "Far beyond practical",
            "Financial and email accounts"
          ],
          [
            "100+ bits",
            "Excessive",
            "Cryptographically infeasible",
            "Master passwords, encryption keys"
          ]
        ],
        "note": "Crack times assume an offline attack at around 100 billion guesses per second against a fast hash. Against properly configured Argon2 or bcrypt, the same attack is millions of times slower."
      }
    },
    {
      "h2": "What entropy does not capture",
      "id": "limitations"
    },
    {
      "p": "The entropy formula assumes every character was chosen at random. Human-chosen passwords are not random, so the calculated figure is an <em>upper bound</em> that real passwords rarely reach."
    },
    {
      "table": {
        "head": [
          "Password",
          "Calculated entropy",
          "Real-world strength",
          "Why"
        ],
        "rows": [
          [
            "Password1!",
            "~59 bits",
            "Essentially zero",
            "In every cracking wordlist"
          ],
          [
            "Summer2026",
            "~52 bits",
            "Very low",
            "Predictable season-year pattern"
          ],
          [
            "qwertyuiop",
            "~47 bits",
            "Zero",
            "Keyboard walk"
          ],
          [
            "MyNameIsJohn",
            "~68 bits",
            "Low",
            "Grammatical English phrase"
          ],
          [
            "aaaaaaaaaaaa",
            "~56 bits",
            "Zero",
            "Single repeated character"
          ],
          [
            "x7#kPz$9Lq@2",
            "~79 bits",
            "~79 bits",
            "Genuinely random"
          ]
        ],
        "note": "Only the last row lives up to its calculated entropy. Any structure a human imposed is structure an attacker can exploit."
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
          "Time to crack a 60-bit password"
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
            "Around 4 months"
          ],
          [
            "SHA-256",
            "~10 billion",
            "Around 3.7 years"
          ],
          [
            "bcrypt (cost 12)",
            "~20 thousand",
            "Around 1.8 million years"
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
      "a": "By entropy: length multiplied by the base-two logarithm of the character set size. A 12-character password using the full 94-character keyboard set gives about 79 bits. Each bit doubles the number of possibilities an attacker must work through."
    },
    {
      "q": "What is a good entropy score?",
      "a": "Above 60 bits is strong enough for most accounts, above 80 for financial and email accounts, and above 100 for master passwords and encryption keys. Below 50 bits should be treated as weak."
    },
    {
      "q": "Is my password sent anywhere when I check it?",
      "a": "No. Analysis runs entirely in your browser and nothing is transmitted or stored. This is essential for a tool of this kind - you should never type a real password into a checker that sends it to a server."
    },
    {
      "q": "Why does my long password score badly?",
      "a": "Because entropy assumes randomness, and the checker also looks for structure. A long password built from dictionary words, names, dates or keyboard patterns falls to a cracking tool in seconds regardless of its length, since those patterns are tried first."
    },
    {
      "q": "How accurate are the crack time estimates?",
      "a": "They are order-of-magnitude illustrations assuming an offline attack against a fast hash at around 100 billion guesses per second. Real times vary enormously depending on how the site stored the password - bcrypt or Argon2 makes the same attack millions of times slower."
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
    "math/random-number"
  ]
};

export default content;
