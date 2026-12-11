// Converted from the static site on 2026-11-30. This file is now the source.
// Entropy figures are output of tools/figures/random-string.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Random String Generator",
  "intro": "Generate random strings for API keys, tokens, IDs and other unique identifiers.",
  "title": "Random String Generator - Tokens, Keys &amp; IDs",
  "ogTitle": "Random String Generator - Tokens, Keys &amp; IDs",
  "description": "Free random string generator for API keys, tokens and test IDs. Choose length and character set, generated securely in your browser.",
  "keywords": "random string generator, API key generator, token generator, random ID, nonce generator, secret key generator",
  "features": "Custom length and character set, cryptographically secure randomness, bulk generation",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Set the length",
      "text": "Choose how many characters you need."
    },
    {
      "name": "Pick a character set",
      "text": "Select which character types to include."
    },
    {
      "name": "Generate and copy",
      "text": "Strings are produced instantly and can be copied directly."
    }
  ],
  "body": [
    {
      "h2": "What random strings are for",
      "id": "what"
    },
    {
      "lead": "Random strings are the raw material of a great deal of software: API keys, session tokens, password reset links, file names, database identifiers, test fixtures and cache-busting suffixes. What they all need is unpredictability - the whole value of a token is that nobody can guess it."
    },
    {
      "p": "This generator uses the browser's cryptographically secure random source, which makes the output suitable for security purposes as well as for test data."
    },
    {
      "takeaways": [
        "Entropy = length × log₂(character set size); aim for 128 bits or more for secrets.",
        "Use a cryptographically secure source for anything security-related.",
        "A 32-character alphanumeric string gives about 190 bits - comfortably strong.",
        "Removing ambiguous characters helps for anything a human will read aloud or type.",
        "Longer and simpler beats shorter and more exotic."
      ]
    },
    {
      "h2": "Choosing a length",
      "id": "length"
    },
    {
      "table": {
        "head": [
          "Purpose",
          "Suggested length",
          "Character set",
          "Approximate entropy"
        ],
        "num": [
          1,
          3
        ],
        "rows": [
          [
            "Cache-busting suffix",
            "8",
            "Alphanumeric",
            "~48 bits"
          ],
          [
            "Short share code",
            "12",
            "Alphanumeric",
            "~71 bits"
          ],
          [
            "Session token",
            "32",
            "Alphanumeric",
            "~190 bits"
          ],
          [
            "API key",
            "32-40",
            "Alphanumeric",
            "190-238 bits"
          ],
          [
            "Password reset token",
            "32",
            "URL-safe",
            "192 bits"
          ],
          [
            "Encryption key material",
            "43",
            "URL-safe",
            "258 bits (covers a 256-bit key)"
          ]
        ],
        "note": "128 bits of entropy is the usual floor for anything that must resist attack. There is little practical benefit above 256."
      }
    },
    {
      "formula": "Entropy (bits) = length × log₂(character set size)",
      "where": [
        "Alphanumeric (62 characters) ≈ 5.95 bits per character",
        "Hexadecimal (16 characters) = 4 bits per character",
        "URL-safe (64 characters) = 6 bits per character",
        "Alphanumeric + symbols (76 characters) ≈ 6.25 bits per character"
      ]
    },
    {
      "h2": "Choosing a character set",
      "id": "charset"
    },
    {
      "table": {
        "head": [
          "Set",
          "Characters",
          "Size",
          "Good for"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Hexadecimal",
            "0-9 a-f",
            "16",
            "Hashes, IDs, anything that must be case-insensitive"
          ],
          [
            "Alphanumeric",
            "A-Z a-z 0-9",
            "62",
            "The general-purpose default"
          ],
          [
            "URL-safe",
            "A-Z a-z 0-9 - _",
            "64",
            "Tokens appearing in URLs"
          ],
          [
            "Base58",
            "Alphanumeric without 0 O I l",
            "58",
            "Anything read aloud or typed by hand"
          ],
          [
            "Alphanumeric + symbols",
            "A-Z a-z 0-9 and !@#$%^&*()_+-=",
            "76",
            "The most entropy per character this tool offers"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Drop the ambiguous characters for anything human-facing.</strong> 0 and O, 1 and l and I, 5 and S, 8 and B are routinely misread and mistyped. Removing them costs a small amount of entropy per character, which you recover instantly by adding one more character. Voucher codes, device pairing codes and recovery keys should all use an unambiguous set."
    },
    {
      "h2": "Secure versus ordinary randomness",
      "id": "secure"
    },
    {
      "table": {
        "head": [
          "",
          "Math.random()",
          "crypto.getRandomValues()"
        ],
        "rows": [
          [
            "Predictable from output?",
            "Yes, with enough samples",
            "No"
          ],
          [
            "Suitable for tokens?",
            "No",
            "Yes"
          ],
          [
            "Suitable for test data?",
            "Yes",
            "Yes"
          ],
          [
            "Speed",
            "Marginally faster",
            "Fast enough for any realistic use"
          ]
        ],
        "note": "This generator uses the secure source. The performance difference is irrelevant at these volumes, so there is no reason to use the weaker option."
      }
    },
    {
      "callout": "<strong>The classic vulnerability.</strong> Password reset tokens generated with an ordinary pseudo-random function have been broken repeatedly in real systems. Given enough observed outputs, the generator's internal state can be reconstructed and all future tokens predicted. Always use a cryptographically secure source for anything that must be unguessable.",
      "warn": true
    },
    {
      "h2": "Handling API keys and secrets",
      "id": "api-keys"
    },
    {
      "ol": [
        "<strong>Generate them server-side</strong> for production use. A browser tool is fine for development and testing.",
        "<strong>Store only a hash</strong> of the key, exactly as you would a password, so a database leak does not expose working credentials.",
        "<strong>Show the key once</strong> at creation and never again.",
        "<strong>Prefix keys with an identifier</strong> such as <code>sk_live_</code>, which makes accidental leaks detectable by automated secret scanners.",
        "<strong>Support rotation</strong> by allowing multiple active keys, so a key can be replaced without downtime.",
        "<strong>Never commit keys to version control.</strong> Use environment variables or a secret manager, and add a pre-commit scanner."
      ]
    },
    {
      "callout": "<strong>If a key is ever committed to a repository, rotate it.</strong> Removing the commit is not enough - it persists in the history, in forks, in clones and in any caching layer that saw it. Public repositories are scanned continuously by automated tools, and exposed keys are typically abused within minutes.",
      "warn": true
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "How long should a random string be?",
      "a": "It depends on the purpose. Around 8 characters is fine for a cache-busting suffix, while tokens and API keys should be 32 characters or more - roughly 190 bits of entropy for an alphanumeric set. The usual floor for anything security-related is 128 bits."
    },
    {
      "q": "Are these strings cryptographically secure?",
      "a": "Yes. The generator uses the browser's cryptographically secure random source rather than an ordinary pseudo-random function, so the output cannot be predicted from previously generated values."
    },
    {
      "q": "What is the difference between Math.random and a secure random source?",
      "a": "Math.random is a pseudo-random generator whose internal state can be reconstructed from enough observed outputs, making all future values predictable. A cryptographically secure source is specifically designed to resist that. Use the secure one for anything that must be unguessable."
    },
    {
      "q": "Which character set should I use?",
      "a": "Alphanumeric is a sensible default. Use URL-safe characters for tokens appearing in links, hexadecimal where case-insensitivity matters, and an unambiguous set that excludes 0, O, 1, l and I for anything a person will read aloud or type by hand."
    },
    {
      "q": "Can I use this to generate API keys?",
      "a": "For development and testing, yes. Production keys should be generated server-side, stored only as a hash, shown once at creation, and prefixed with an identifier so automated scanners can detect accidental leaks."
    },
    {
      "q": "What should I do if I accidentally commit an API key?",
      "a": "Rotate it immediately. Removing the commit is not sufficient - the key persists in the repository history, in every fork and clone, and in caching layers. Public repositories are scanned continuously and exposed keys are typically abused within minutes."
    },
    {
      "q": "Why exclude characters like 0 and O?",
      "a": "Because they are routinely confused when read aloud or typed by hand, along with 1, l and I. Excluding them costs a little entropy per character, which you recover by adding one more character. Worth doing for voucher codes, pairing codes and recovery keys."
    },
    {
      "q": "Are the generated strings stored anywhere?",
      "a": "No. Generation happens entirely in your browser and nothing is transmitted or recorded. Refreshing the page discards everything."
    }
  ],
  "related": [
    "security/uuid-generator",
    "security/password-generator",
    "security/pin-generator",
    "security/hash-generator",
    "security/base64",
    "security/jwt-decoder",
    "security/password-strength",
    "generators/random-number"
  ]
};

export default content;
