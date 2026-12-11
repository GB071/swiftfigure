// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { HASH_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: HASH_SOURCES,
  "h1": "Hash Generator",
  "intro": "Hash text or a file with MD5, SHA-1, SHA-256, SHA-384 and SHA-512, add a key for HMAC, and check a published checksum.",
  "title": "Hash Generator - MD5, SHA-1, SHA-256 &amp; SHA-512",
  "ogTitle": "Hash Generator - MD5, SHA-1, SHA-256, SHA-512",
  "description": "Free hash generator for text and files: MD5, SHA-1, SHA-256, SHA-384, SHA-512 and HMAC. Verify a checksum in your browser, nothing uploaded.",
  "keywords": "hash generator, MD5 generator, SHA-256 generator, SHA-1 hash, SHA-512, checksum calculator, hash calculator",
  "features": "MD5, SHA-1, SHA-256, SHA-384 and SHA-512 of text or files, HMAC with a secret key, checksum comparison, browser-side hashing",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Enter your text",
      "text": "Type or paste the content you want to hash."
    },
    {
      "name": "Read the hashes",
      "text": "MD5, SHA-1, SHA-256, SHA-384 and SHA-512 are all generated at once."
    },
    {
      "name": "Copy what you need",
      "text": "Each hash can be copied with one click."
    }
  ],
  "body": [
    {
      "h2": "What is a hash?",
      "id": "what"
    },
    {
      "lead": "A cryptographic hash function turns any input - a word, a document, a disk image - into a fixed-length string of characters. The same input always produces the same hash, but the process only runs one way: you cannot recover the input from the hash."
    },
    {
      "p": "That one-way property is what makes hashes useful. They act as a compact fingerprint for data, letting you verify that something has not changed without needing the original to compare against."
    },
    {
      "takeaways": [
        "Hashing is one-way and is not encryption - there is no key and no way back.",
        "The same input always gives the same hash; one changed bit changes everything.",
        "MD5 and SHA-1 are broken and must not be used for security.",
        "SHA-256 is the sensible default for integrity checking.",
        "None of these are suitable for storing passwords - use Argon2, scrypt or bcrypt."
      ]
    },
    {
      "h2": "The algorithms compared",
      "id": "algorithms"
    },
    {
      "table": {
        "head": [
          "Algorithm",
          "Output length",
          "Status",
          "Use it for"
        ],
        "rows": [
          [
            "MD5",
            "128 bits (32 hex)",
            "Broken since 2004",
            "Non-security checksums only"
          ],
          [
            "SHA-1",
            "160 bits (40 hex)",
            "Broken since 2017",
            "Legacy compatibility only"
          ],
          [
            "SHA-256",
            "256 bits (64 hex)",
            "Secure",
            "The general-purpose default"
          ],
          [
            "SHA-512",
            "512 bits (128 hex)",
            "Secure",
            "Where a longer digest is wanted"
          ]
        ],
        "note": "SHA-512 is often faster than SHA-256 on 64-bit hardware despite producing a longer output, because it operates on 64-bit words natively."
      }
    },
    {
      "callout": "<strong>What \"broken\" means here.</strong> MD5 and SHA-1 are broken in the sense that researchers can construct two different inputs producing the same hash - a collision - at practical cost. This defeats any use where a hash is meant to prove a document is the one you expect. Both remain adequate for detecting accidental corruption, such as a failed download.",
      "warn": true
    },
    {
      "h2": "The avalanche effect",
      "id": "avalanche"
    },
    {
      "p": "A good hash function changes completely when the input changes even slightly. Hashing \"hello\" and \"hellp\" - one letter different - produces two entirely unrelated SHA-256 outputs with roughly half the bits differing."
    },
    {
      "p": "This is exactly what makes hashes useful for integrity checking. You cannot tell from two hashes whether the inputs were similar, and any change to a file - a single flipped bit - produces an obviously different fingerprint."
    },
    {
      "h2": "What hashes are legitimately used for",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>File integrity verification.</strong> Compare a downloaded file's hash against the publisher's to confirm it arrived intact and unaltered.",
        "<strong>Detecting duplicate files</strong> by fingerprint rather than by comparing contents byte by byte.",
        "<strong>Digital signatures,</strong> where a document's hash is signed rather than the whole document.",
        "<strong>Blockchain and version control.</strong> Git identifies every commit by a hash of its contents.",
        "<strong>Deduplication</strong> in storage and backup systems.",
        "<strong>Cache keys</strong> and content-addressed storage."
      ]
    },
    {
      "h2": "Why you must not hash passwords with these",
      "id": "passwords"
    },
    {
      "callout": "<strong>MD5, SHA-1, SHA-256 and SHA-512 are all wrong for passwords.</strong> They are designed to be fast, and speed is exactly the property an attacker wants. A modern GPU can compute billions of SHA-256 hashes per second, so a stolen database of SHA-256 password hashes falls quickly to a dictionary attack. Use Argon2id, scrypt or bcrypt - functions deliberately designed to be slow and memory-hard.",
      "warn": true
    },
    {
      "table": {
        "head": [
          "Function",
          "Designed for",
          "Guesses per second on a GPU"
        ],
        "rows": [
          [
            "SHA-256",
            "Speed",
            "Around 10 billion"
          ],
          [
            "bcrypt (cost 12)",
            "Slowness",
            "Around 20 thousand"
          ],
          [
            "scrypt",
            "Slowness + memory cost",
            "Similar to bcrypt"
          ],
          [
            "Argon2id",
            "Slowness + memory + parallelism cost",
            "Around 2 thousand"
          ]
        ],
        "note": "The difference is roughly a million-fold. That is the gap between a password database being cracked overnight and being effectively uncrackable."
      }
    },
    {
      "h2": "Rainbow tables and salting",
      "id": "salting"
    },
    {
      "p": "A rainbow table is a precomputed lookup of hashes for common inputs. Because the same input always produces the same hash, an unsalted hash of a common password can simply be looked up rather than cracked."
    },
    {
      "p": "A salt is a unique random value added to each input before hashing. It means identical passwords produce different hashes, which makes precomputed tables useless - each password must be attacked individually. Modern password hashing functions handle salting automatically."
    },
    {
      "h2": "Verifying a downloaded file",
      "id": "verifying"
    },
    {
      "ol": [
        "<strong>Find the publisher's official checksum,</strong> ideally on a different domain or channel from the download itself.",
        "<strong>Compute the hash of your downloaded file</strong> with this tool (choose File; the file stays on your device) or your operating system's built-in tool.",
        "<strong>Compare the two strings carefully</strong> - check the whole string, not just the first few characters. Paste the published value into Compare with and the tool checks every row for you.",
        "<strong>If they differ, do not run the file.</strong> It is either corrupted or has been tampered with."
      ]
    },
    {
      "table": {
        "head": [
          "Platform",
          "Command"
        ],
        "rows": [
          [
            "Windows (PowerShell)",
            "Get-FileHash file.zip -Algorithm SHA256"
          ],
          [
            "macOS",
            "shasum -a 256 file.zip"
          ],
          [
            "Linux",
            "sha256sum file.zip"
          ]
        ]
      }
    },
    {
      "callout": "<strong>A checksum on the same page as the download proves very little.</strong> Anyone who can replace the file can usually replace the checksum next to it. Checksums are most meaningful when published separately, signed with a key you already trust, or provided over a different channel."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "What is a hash function?",
      "a": "A function that converts any input into a fixed-length string of characters. The same input always produces the same output, but the process is one-way - you cannot recover the input from the hash. It acts as a compact fingerprint for data."
    },
    {
      "q": "Can a hash be reversed or decrypted?",
      "a": "No. Hashing is not encryption and has no key. What attackers actually do is guess inputs, hash them, and compare - which works well for short or common inputs but not for long random ones. There is no mathematical way back."
    },
    {
      "q": "Which hash algorithm should I use?",
      "a": "SHA-256 for general-purpose integrity checking. SHA-512 if you want a longer digest, and it is often faster on 64-bit hardware. Avoid MD5 and SHA-1 for anything security-related, though they remain fine for detecting accidental file corruption."
    },
    {
      "q": "Why are MD5 and SHA-1 considered broken?",
      "a": "Because researchers can construct two different inputs that produce the same hash, at practical cost - MD5 since 2004 and SHA-1 since 2017. That defeats any use where the hash is meant to prove a document is the one you expect."
    },
    {
      "q": "Can I use SHA-256 to store passwords?",
      "a": "No. SHA-256 is designed to be fast, and a modern GPU computes billions of them per second, so a stolen database falls quickly to a dictionary attack. Use Argon2id, scrypt or bcrypt, which are deliberately slow and memory-hard."
    },
    {
      "q": "What is a salt?",
      "a": "A unique random value added to each input before hashing, so that identical passwords produce different hashes. It defeats rainbow tables - precomputed hash lookups - by forcing each password to be attacked individually. Modern password hashing functions salt automatically."
    },
    {
      "q": "Why does changing one character change the whole hash?",
      "a": "This is the avalanche effect, and it is a deliberate design property. A single-bit change to the input flips roughly half the output bits. It means you cannot infer anything about input similarity from hash similarity, and any file change is immediately obvious."
    },
    {
      "q": "How do I verify a downloaded file with a hash?",
      "a": "Choose File above, pick the download and paste the publisher's value into Compare with: the tool says which hash matches, if any. The file is read in your browser and never uploaded. Your operating system can do the same - Get-FileHash on Windows, shasum on macOS, sha256sum on Linux. Do not run the file if the values differ."
    },
    {
      "q": "Is my input sent to a server when I hash it here?",
      "a": "No. Hashing runs entirely in your browser: SHA and HMAC-SHA with the Web Crypto API, MD5 in the page's own code. Text, files and keys are not transmitted, logged or stored."
    },
    {
      "q": "What does the secret key do?",
      "a": "With a key, every row shows an HMAC instead of a plain hash: a keyed hash (RFC 2104) that only someone with the same key can reproduce. APIs and webhooks use HMAC-SHA-256 to sign requests. For example, the key Jefe and the text what do ya want for nothing? give the HMAC-SHA-256 value 5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843, the RFC 4231 test value. The key is read as UTF-8 text."
    }
  ],
  "related": [
    "security/password-generator",
    "security/password-strength",
    "security/base64",
    "security/uuid-generator",
    "security/jwt-decoder",
    "security/random-string",
    "developer/json-formatter",
    "developer/url-encode-decode"
  ]
};

export default content;
