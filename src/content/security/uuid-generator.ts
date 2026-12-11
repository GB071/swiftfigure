// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { UUID_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: UUID_SOURCES,
  "h1": "UUID Generator (v4)",
  "intro": "Generate cryptographically random UUIDs. Useful as primary keys, request IDs, file names.",
  "title": "UUID Generator - Random v4 UUIDs in Bulk",
  "ogTitle": "UUID Generator - Random v4 UUIDs",
  "description": "Free UUID v4 generator using cryptographically secure randomness. Generate one or many unique identifiers instantly in your browser.",
  "keywords": "UUID generator, GUID generator, UUID v4, unique identifier, random UUID, bulk UUID generator",
  "features": "Cryptographically secure v4 UUIDs, bulk generation, browser-only",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Choose how many",
      "text": "Generate a single UUID or a batch."
    },
    {
      "name": "Generate",
      "text": "New UUIDs are created instantly."
    },
    {
      "name": "Copy",
      "text": "Copy individual values or the whole list."
    }
  ],
  "body": [
    {
      "h2": "What is a UUID?",
      "id": "what"
    },
    {
      "lead": "A UUID - Universally Unique Identifier, also called a GUID - is a 128-bit value used to identify something uniquely without needing a central authority to hand out numbers. Any system can generate one independently and be confident it will never collide with any other."
    },
    {
      "formula": "xxxxxxxx-xxxx-Mxxx-Nxxx-xxxxxxxxxxxx<br><br>Example: 550e8400-e29b-41d4-a716-446655440000"
    },
    {
      "p": "The format is 32 hexadecimal digits in five hyphen-separated groups. The M position indicates the version, and the N position encodes the variant."
    },
    {
      "takeaways": [
        "A UUID is 128 bits, written as 36 characters including four hyphens.",
        "Version 4 UUIDs are random - 122 bits of randomness after version and variant bits.",
        "Collision probability is negligible: you could generate billions with no realistic risk.",
        "UUIDs are identifiers, not secrets - do not use them as security tokens.",
        "Random UUIDs make poor database primary keys because they fragment indexes."
      ]
    },
    {
      "h2": "UUID versions",
      "id": "versions"
    },
    {
      "table": {
        "head": [
          "Version",
          "Based on",
          "Sortable?",
          "Common use"
        ],
        "rows": [
          [
            "v1",
            "Timestamp + MAC address",
            "Roughly",
            "Legacy; leaks the machine address"
          ],
          [
            "v3",
            "MD5 of a namespace + name",
            "No",
            "Deterministic IDs from known names"
          ],
          [
            "v4",
            "Random data",
            "No",
            "The general-purpose default"
          ],
          [
            "v5",
            "SHA-1 of a namespace + name",
            "No",
            "Deterministic IDs, preferred over v3"
          ],
          [
            "v7",
            "Unix timestamp + random",
            "Yes",
            "Modern choice for database keys"
          ]
        ],
        "note": "This generator produces v4 UUIDs, which is the right default for most purposes. Version 7 is worth knowing about if you are choosing database primary keys."
      }
    },
    {
      "h2": "How unique is \"unique\"?",
      "id": "collisions"
    },
    {
      "p": "A v4 UUID has 122 random bits, giving about 5.3 × 10³⁶ possible values. The chance of a collision is governed by the birthday problem, but the numbers involved are so large that it stops being a practical concern."
    },
    {
      "table": {
        "head": [
          "UUIDs generated",
          "Probability of any collision"
        ],
        "rows": [
          [
            "1 million",
            "About 1 in 10²⁵"
          ],
          [
            "1 billion",
            "About 1 in 10¹⁹"
          ],
          [
            "103 trillion",
            "About 1 in a billion"
          ],
          [
            "2.7 × 10¹⁸",
            "About 50%"
          ]
        ],
        "note": "To reach a 50% chance of a single collision you would need to generate roughly 2.7 quintillion UUIDs. At a billion per second that takes about 85 years."
      }
    },
    {
      "callout": "<strong>The real risk is not mathematics, it is implementation.</strong> Collisions in practice come from weak random number sources - a virtual machine cloned with an identical random seed, or an embedded device with no entropy at startup. This generator uses the browser's cryptographically secure source, which avoids that class of problem."
    },
    {
      "h2": "Where UUIDs are used",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Database primary keys,</strong> particularly in distributed systems where rows are created in several places at once.",
        "<strong>Distributed system correlation IDs,</strong> tracing a request across many services.",
        "<strong>Idempotency keys,</strong> so a retried API call is not processed twice.",
        "<strong>File and object names</strong> where collisions must be impossible.",
        "<strong>Session and transaction identifiers</strong> in logging.",
        "<strong>Message IDs</strong> in queues and event streams."
      ]
    },
    {
      "h2": "UUIDs as database keys: the trade-offs",
      "id": "database"
    },
    {
      "table": {
        "head": [
          "",
          "Auto-increment integer",
          "UUID v4",
          "UUID v7"
        ],
        "rows": [
          [
            "Generated by",
            "The database",
            "Anywhere",
            "Anywhere"
          ],
          [
            "Storage size",
            "4-8 bytes",
            "16 bytes",
            "16 bytes"
          ],
          [
            "Index locality",
            "Excellent - sequential",
            "Poor - random inserts",
            "Good - time-ordered"
          ],
          [
            "Reveals record count?",
            "Yes",
            "No",
            "Partially (timing)"
          ],
          [
            "Safe to expose publicly?",
            "Not ideal",
            "Yes",
            "Mostly"
          ],
          [
            "Sortable by creation",
            "Yes",
            "No",
            "Yes"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Why random UUIDs hurt database performance.</strong> B-tree indexes work best when new keys are appended at the end. Random UUIDs insert at arbitrary positions, causing page splits and fragmentation throughout the index, and destroying cache locality. On large tables this is measurable. UUID v7, which prefixes a timestamp, restores sequential ordering while keeping global uniqueness."
    },
    {
      "h2": "UUIDs are not secrets",
      "id": "security"
    },
    {
      "callout": "<strong>Do not use a UUID as a security token.</strong> A v4 UUID is unguessable in practice, but it is designed for uniqueness rather than secrecy, and other versions leak information - a v1 UUID contains a timestamp and the generating machine's MAC address. Password reset links, API keys and session tokens should use a purpose-built cryptographically secure random string.",
      "warn": true
    },
    {
      "p": "If you need an unguessable token, the <a href=\"/security/random-string\">random string generator</a> is the appropriate tool."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "What is a UUID?",
      "a": "A Universally Unique Identifier - a 128-bit value written as 32 hexadecimal digits in five hyphen-separated groups. It lets any system generate an identifier independently, without a central authority, and be confident it will not collide with any other."
    },
    {
      "q": "What is the difference between a UUID and a GUID?",
      "a": "Nothing meaningful. GUID is Microsoft's name for the same 128-bit identifier standard. The terms are used interchangeably, though UUID is the name used in the formal specification."
    },
    {
      "q": "What is UUID v4?",
      "a": "The random variant. After the version and variant bits are fixed, 122 bits are filled with random data, giving about 5.3 × 10³⁶ possible values. It is the right default for most purposes because it requires no coordination and leaks no information."
    },
    {
      "q": "Can two UUIDs ever be the same?",
      "a": "In theory yes, in practice no. You would need to generate roughly 2.7 quintillion v4 UUIDs before reaching a 50 percent chance of a single collision. Real-world collisions come from weak random sources, such as cloned virtual machines sharing a seed, not from the mathematics."
    },
    {
      "q": "Are these UUIDs cryptographically secure?",
      "a": "The randomness is - this generator uses the browser's cryptographically secure random source. That does not make a UUID suitable as a secret, however. Use a purpose-built random token for security purposes rather than a UUID."
    },
    {
      "q": "Should I use UUIDs as database primary keys?",
      "a": "It depends. They are excellent in distributed systems where several nodes create records simultaneously, and they avoid exposing how many records you have. But random v4 UUIDs fragment B-tree indexes badly on large tables. UUID v7, which prefixes a timestamp, avoids that problem."
    },
    {
      "q": "Why do random UUIDs slow down databases?",
      "a": "Because B-tree indexes perform best when new keys append at the end. Random UUIDs insert at arbitrary positions, causing page splits throughout the index and destroying cache locality. Sequential integers or time-ordered UUID v7 avoid this."
    },
    {
      "q": "Can I use a UUID as a password reset token?",
      "a": "Better not to. UUIDs are designed for uniqueness rather than secrecy, and some versions leak information - a v1 UUID embeds a timestamp and the generating machine's MAC address. Use a cryptographically secure random string generated specifically as a token."
    },
    {
      "q": "Are my generated UUIDs stored anywhere?",
      "a": "No. Generation happens entirely in your browser and nothing is transmitted or recorded. Refreshing the page discards everything."
    }
  ],
  "related": [
    "security/random-string",
    "security/password-generator",
    "security/hash-generator",
    "security/pin-generator",
    "security/base64",
    "security/jwt-decoder",
    "developer/json-formatter",
    "generators/random-number"
  ]
};

export default content;
