// Converted from the static site on 2026-11-30. This file is now the source.
// Entropy and crack-time figures are output of tools/figures/password-strength.mts.
import type { ToolContent } from "@/site/types";
import { PASSWORD_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: PASSWORD_SOURCES,
  "h1": "Password Generator",
  "intro": "Generate strong, cryptographically random passwords. Everything happens in your browser - no password ever leaves your device.",
  "title": "Password Generator - Strong Random Passwords",
  "ogTitle": "Password Generator - Strong Random Passwords",
  "description": "Free strong password generator using your browser's secure random source. Set length and character types; nothing is sent to any server.",
  "keywords": "password generator, strong password, random password generator, secure password, password creator, passphrase generator",
  "features": "Cryptographically secure randomness, adjustable length and character sets, browser-only",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Choose a length",
      "text": "Longer is stronger; 16 characters or more is a good default."
    },
    {
      "name": "Select character types",
      "text": "Enable uppercase, lowercase, numbers and symbols."
    },
    {
      "name": "Generate and copy",
      "text": "A new password is created instantly and can be copied with one click."
    }
  ],
  "body": [
    {
      "h2": "What makes a password strong",
      "id": "what"
    },
    {
      "lead": "A strong password is one that cannot be guessed, and guessing is a numbers game. Strength comes from two things only: how many characters there are, and how unpredictable each one is. Everything else - substituting 3 for E, adding an exclamation mark at the end - is decoration that attackers accounted for decades ago."
    },
    {
      "p": "This generator uses your browser's cryptographically secure random number source, the same class of generator used for encryption keys. The result is genuinely unpredictable rather than merely random-looking. Every character type you tick appears at least once, so the password passes sites that demand a number or a symbol."
    },
    {
      "takeaways": [
        "Length matters more than complexity - every extra character multiplies the search space.",
        "Uniqueness matters most of all: never reuse a password across sites.",
        "Use a password manager; nobody can remember dozens of strong unique passwords.",
        "Turn on two-factor authentication wherever it is offered.",
        "Forced periodic password changes are no longer recommended practice."
      ]
    },
    {
      "h2": "Password entropy explained",
      "id": "entropy"
    },
    {
      "p": "Entropy measures unpredictability in bits. Each bit doubles the number of possibilities an attacker must work through."
    },
    {
      "formula": "Entropy (bits) = length × log₂(character set size)"
    },
    {
      "table": {
        "head": [
          "Character set",
          "Size",
          "Bits per character",
          "16-character total"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "Digits only",
            "10",
            "3.32",
            "53 bits"
          ],
          [
            "Lowercase only",
            "26",
            "4.70",
            "75 bits"
          ],
          [
            "Upper + lower",
            "52",
            "5.70",
            "91 bits"
          ],
          [
            "Upper + lower + digits",
            "62",
            "5.95",
            "95 bits"
          ],
          [
            "All four sets (this generator, 28 symbols)",
            "90",
            "6.49",
            "104 bits"
          ]
        ],
        "note": "Anything above about 75 bits is beyond brute-force reach with current technology. Above 100 bits is comfortably future-proof."
      }
    },
    {
      "callout": "<strong>Length beats complexity.</strong> A 20-character lowercase-only password has about 94 bits of entropy. A 10-character password using every symbol on the keyboard has about 66. The simpler, longer one is roughly 370 million times harder to crack - and considerably easier to type."
    },
    {
      "h2": "How long does cracking actually take?",
      "id": "cracking"
    },
    {
      "p": "Average time for an offline attack at 10 billion guesses per second (the fast-hash case in our password strength checker), using this generator's 90-character set:"
    },
    {
      "table": {
        "head": [
          "Password",
          "Entropy",
          "Average time to crack"
        ],
        "rows": [
          [
            "password123",
            "Effectively 0",
            "Instant - it is in every wordlist"
          ],
          [
            "Tr0ub4dor&3",
            "~28 bits (xkcd's estimate)",
            "Under a second"
          ],
          [
            "8 random chars, all four sets",
            "~52 bits",
            "About 2.5 days"
          ],
          [
            "12 random chars, all four sets",
            "~78 bits",
            "About 450 thousand years"
          ],
          [
            "16 random chars, all four sets",
            "~104 bits",
            "Trillions of years - longer than the universe has existed"
          ],
          [
            "4 random dictionary words",
            "~52 bits",
            "About 2 days"
          ],
          [
            "6 random dictionary words",
            "~78 bits",
            "About 350 thousand years"
          ]
        ],
        "note": "These assume the attacker has stolen a password database and is attacking it offline. Against a live login form with rate limiting, even weak passwords take far longer - but you should assume the database will eventually leak."
      }
    },
    {
      "callout": "<strong>Why \"Tr0ub4dor&3\" is weak.</strong> Character substitution is the first thing every cracking tool tries. Replacing o with 0 and a with 4 adds almost nothing to the search space, because the attacker's software applies those same substitutions to every dictionary word automatically.",
      "warn": true
    },
    {
      "h2": "Passphrases",
      "id": "passphrases"
    },
    {
      "p": "A passphrase is several random words strung together - the approach popularized by the XKCD \"correct horse battery staple\" comic. The critical word is <em>random</em>: words picked by a person are not random, because human word choice is highly predictable."
    },
    {
      "ul": [
        "<strong>Four random words</strong> from a 7,776-word list gives about 52 bits.",
        "<strong>Five words</strong> gives about 65 bits.",
        "<strong>Six words</strong> gives about 78 bits - appropriate for a master password.",
        "<strong>Seven words</strong> gives about 90 bits, which is genuinely excessive for most uses."
      ]
    },
    {
      "p": "Passphrases are far easier to type on a phone or a TV remote, which makes them the right choice for a password manager master password or a device unlock code."
    },
    {
      "h2": "Rules worth following",
      "id": "rules"
    },
    {
      "ol": [
        "<strong>Use a different password everywhere.</strong> This is the single most important rule. One breach then compromises one account rather than all of them.",
        "<strong>Use a password manager.</strong> It is the only practical way to have unique strong passwords for hundreds of accounts.",
        "<strong>Make the master password a long passphrase</strong> - six random words, memorized, written nowhere.",
        "<strong>Enable two-factor authentication,</strong> preferably with an authenticator app or a hardware key rather than SMS.",
        "<strong>Change a password only when there is a reason</strong> - a breach, a suspicion, a shared device. Routine expiry just produces predictable variations.",
        "<strong>Never enter passwords on a link from an email.</strong> Navigate to the site yourself."
      ]
    },
    {
      "callout": "<strong>Forced password expiry is obsolete advice.</strong> NIST and the UK NCSC both now recommend against routine forced changes, because in practice people respond by making minimal predictable edits - Password1 becomes Password2. Change on evidence of compromise, not on a calendar."
    },
    {
      "h2": "Storing passwords in an application",
      "id": "developers"
    },
    {
      "p": "If you are building something that stores passwords:"
    },
    {
      "ul": [
        "<strong>Never store them in plain text,</strong> and never store them reversibly encrypted.",
        "<strong>Use a purpose-built password hash</strong> - Argon2id, scrypt or bcrypt. These are deliberately slow and memory-hard.",
        "<strong>Never use MD5, SHA-1 or plain SHA-256</strong> for passwords. They are designed to be fast, which is exactly wrong here.",
        "<strong>Salt every password uniquely.</strong> Modern password hashing functions do this for you.",
        "<strong>Enforce a minimum length, not composition rules.</strong> Requiring a symbol produces \"Password1!\" across your entire user base.",
        "<strong>Check against known breached password lists</strong> rather than inventing arbitrary rules."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    }
  ],
  "faq": [
    {
      "q": "How long should a password be?",
      "a": "At least 16 characters for important accounts, and no fewer than 15 for any password used on its own, the minimum in current US government guidance (NIST SP 800-63B). Length contributes more to strength than complexity - a 20-character lowercase password is far stronger than a 10-character one using every symbol available."
    },
    {
      "q": "Are the generated passwords really random?",
      "a": "Yes. This generator uses the browser's cryptographically secure random source, the same class of generator used for encryption keys, rather than the ordinary pseudo-random function. The output is genuinely unpredictable."
    },
    {
      "q": "Is my generated password sent anywhere?",
      "a": "No. Generation happens entirely in your browser and nothing is transmitted, logged or stored. You can confirm this by opening your browser's network tab and watching it stay empty while you generate passwords."
    },
    {
      "q": "What is password entropy?",
      "a": "A measure of unpredictability in bits, calculated as length multiplied by the base-two logarithm of the character set size. Each additional bit doubles the work an attacker must do. Above roughly 75 bits a password is beyond practical brute-force reach."
    },
    {
      "q": "Are passphrases better than random passwords?",
      "a": "They offer comparable security at a given entropy level and are much easier to type and remember, which makes them ideal for a password manager master password. The words must be chosen randomly, though - words you pick yourself are highly predictable."
    },
    {
      "q": "Should I change my passwords regularly?",
      "a": "No, not on a schedule. Both NIST and the UK NCSC now advise against routine forced expiry, because people respond by making minimal predictable changes. Change a password when there is evidence of compromise or you suspect exposure."
    },
    {
      "q": "Why is a password like Tr0ub4dor&3 considered weak?",
      "a": "Because character substitution is the first transformation every cracking tool applies. Replacing o with 0 and a with 4 barely expands the search space, since the attacker's software tries those substitutions against every dictionary word automatically."
    },
    {
      "q": "Is it safe to use a password manager?",
      "a": "Yes, and it is far safer than the alternative. Reusing passwords across sites is the single largest cause of account compromise, and no one can remember hundreds of unique strong passwords. Protect the manager with a long passphrase and two-factor authentication."
    },
    {
      "q": "What should I do if a site limits my password length?",
      "a": "Use the maximum they allow and make sure it is unique to that site, then enable two-factor authentication if available. A low maximum length often indicates the site is storing passwords badly, so assume that account could be compromised and never reuse the password elsewhere."
    }
  ],
  "related": [
    "security/password-strength",
    "security/pin-generator",
    "security/random-string",
    "security/uuid-generator",
    "security/hash-generator",
    "security/jwt-decoder",
    "security/base64",
    "generators/random-number"
  ]
};

export default content;
