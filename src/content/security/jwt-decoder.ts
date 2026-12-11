// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { JWT_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: JWT_SOURCES,
  "h1": "JWT Decoder",
  "intro": "Decode the header and payload of a JSON Web Token. Inspect claims, expiry and algorithm.",
  "title": "JWT Decoder - Inspect JSON Web Token Claims",
  "ogTitle": "JWT Decoder - Inspect Token Claims",
  "description": "Free JWT decoder. Inspect the header, payload and claims of any JSON Web Token in your browser - nothing is transmitted anywhere.",
  "keywords": "JWT decoder, JSON web token decoder, decode JWT, JWT parser, JWT claims, jwt debugger",
  "features": "Header and payload decoding, claim explanation, expiry checking, browser-only",
  "appCategory": "SecurityApplication",
  "howto": [
    {
      "name": "Paste your token",
      "text": "Drop in a JSON Web Token."
    },
    {
      "name": "Read the parts",
      "text": "The header and payload are decoded and displayed as formatted JSON."
    },
    {
      "name": "Check the claims",
      "text": "Standard claims such as issuer, subject and expiry are explained."
    }
  ],
  "body": [
    {
      "h2": "What is a JWT?",
      "id": "what"
    },
    {
      "lead": "A JSON Web Token is a compact, self-contained way to transmit claims between parties. It consists of three Base64URL-encoded segments separated by dots: a header describing the algorithm, a payload containing the claims, and a signature proving the token has not been altered."
    },
    {
      "formula": "header.payload.signature<br><br>eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiIxMjMifQ . dBjftJeZ4CVP..."
    },
    {
      "p": "The defining characteristic of a JWT is that it is self-contained. A server can validate a token and read its claims without a database lookup, which is what makes JWTs attractive for stateless authentication across distributed systems."
    },
    {
      "takeaways": [
        "A JWT has three dot-separated parts: header, payload and signature.",
        "The payload is encoded, not encrypted - anyone holding the token can read it.",
        "Never put sensitive data in a JWT payload.",
        "This decoder reads tokens; it does not verify signatures.",
        "Tokens cannot easily be revoked before expiry, which is their main drawback."
      ]
    },
    {
      "h2": "The three parts",
      "id": "parts"
    },
    {
      "h3": "Header"
    },
    {
      "p": "Describes how the token is signed:"
    },
    {
      "formula": "{ \"alg\": \"HS256\", \"typ\": \"JWT\" }"
    },
    {
      "h3": "Payload"
    },
    {
      "p": "Carries the claims - statements about the subject and metadata about the token itself."
    },
    {
      "h3": "Signature"
    },
    {
      "p": "Computed over the header and payload using a secret or private key. It proves the token was issued by someone holding that key and has not been modified since."
    },
    {
      "h2": "Standard claims",
      "id": "claims"
    },
    {
      "table": {
        "head": [
          "Claim",
          "Name",
          "Meaning"
        ],
        "rows": [
          [
            "iss",
            "Issuer",
            "Who issued the token"
          ],
          [
            "sub",
            "Subject",
            "Who or what the token is about, usually a user ID"
          ],
          [
            "aud",
            "Audience",
            "Who the token is intended for"
          ],
          [
            "exp",
            "Expiration time",
            "Unix timestamp after which the token is invalid"
          ],
          [
            "nbf",
            "Not before",
            "Unix timestamp before which the token is invalid"
          ],
          [
            "iat",
            "Issued at",
            "Unix timestamp of issuance"
          ],
          [
            "jti",
            "JWT ID",
            "A unique identifier, used to prevent replay"
          ]
        ],
        "note": "Beyond these, any custom claims can be added - roles, permissions, tenant identifiers. Keep them small; the token travels on every request."
      }
    },
    {
      "p": "Timestamps are in Unix epoch seconds. The <a href=\"/time/unix-timestamp\">Unix timestamp converter</a> turns them into readable dates."
    },
    {
      "h2": "The payload is readable by anyone",
      "id": "not-encrypted"
    },
    {
      "callout": "<strong>A JWT payload is encoded, not encrypted.</strong> Base64URL decoding requires no key and takes milliseconds - this page does it entirely in your browser. Anyone who obtains a token, including the user it was issued to, can read every claim inside it. Never put passwords, payment details, personal identifiers or anything else confidential in a JWT payload.",
      "warn": true
    },
    {
      "p": "The signature protects <em>integrity</em>, not confidentiality. It proves nobody altered the claims; it does nothing to hide them. If you need the contents hidden, you need JWE (JSON Web Encryption), which is a different specification."
    },
    {
      "h2": "Signing algorithms",
      "id": "algorithms"
    },
    {
      "table": {
        "head": [
          "Algorithm",
          "Type",
          "Key",
          "Suits"
        ],
        "rows": [
          [
            "HS256",
            "HMAC + SHA-256",
            "One shared secret",
            "A single service signing and verifying"
          ],
          [
            "HS512",
            "HMAC + SHA-512",
            "One shared secret",
            "The same, with a longer digest"
          ],
          [
            "RS256",
            "RSA + SHA-256",
            "Private signs, public verifies",
            "Many services verifying, one issuing"
          ],
          [
            "ES256",
            "ECDSA + SHA-256",
            "Private signs, public verifies",
            "The same, with smaller keys and signatures"
          ],
          [
            "none",
            "No signature at all",
            "None",
            "Nothing - reject these outright"
          ]
        ],
        "note": "Use asymmetric algorithms such as RS256 when multiple services need to verify tokens. Only the issuer then needs the private key."
      }
    },
    {
      "callout": "<strong>The \"alg: none\" attack.</strong> Early JWT libraries honored a header claiming no signature was used, letting an attacker strip the signature and forge any claims they liked. A related attack switches RS256 to HS256 so the public key is used as an HMAC secret. Always validate against an expected algorithm on the server rather than trusting the header.",
      "warn": true
    },
    {
      "h2": "What this decoder does and does not do",
      "id": "scope"
    },
    {
      "ul": [
        "<strong>It decodes</strong> the header and payload from Base64URL and formats them as JSON.",
        "<strong>It explains</strong> the standard claims and converts timestamps to readable dates.",
        "<strong>It does not verify the signature,</strong> because that requires the secret or public key.",
        "<strong>A decoded token is not a valid token.</strong> Only the issuing server can confirm authenticity."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> This tool is implemented entirely in client-side JavaScript. Nothing you enter is transmitted to a server, logged or stored, which matters a great deal for anything security-related. You can verify this yourself by opening your browser's network tab and watching it stay empty while you work."
    },
    {
      "h2": "Using JWTs safely",
      "id": "best-practice"
    },
    {
      "ol": [
        "<strong>Keep access tokens short-lived</strong> - fifteen minutes is a common choice - and use refresh tokens for longer sessions.",
        "<strong>Always verify the signature server-side,</strong> against an explicitly expected algorithm.",
        "<strong>Validate exp, nbf, iss and aud</strong> on every request, not just the signature.",
        "<strong>Transmit only over HTTPS.</strong> A token is a bearer credential - whoever holds it can use it.",
        "<strong>Prefer httpOnly cookies over localStorage</strong> for browser storage, since localStorage is readable by any script running on the page.",
        "<strong>Keep the payload small.</strong> It is sent with every single request.",
        "<strong>Have a revocation strategy.</strong> Short expiry, a token ID denylist, or a token version claim you can invalidate."
      ]
    },
    {
      "callout": "<strong>Revocation is the hard part of JWTs.</strong> The advantage of a self-contained token is that no database lookup is needed - which is also why you cannot easily cancel one. Once issued, a JWT remains valid until it expires. Short lifetimes and refresh tokens are the standard answer, at the cost of some of the statelessness that made JWTs appealing."
    }
  ],
  "faq": [
    {
      "q": "What is a JWT?",
      "a": "A JSON Web Token - a compact, self-contained way to transmit claims between parties. It has three Base64URL-encoded parts separated by dots: a header naming the algorithm, a payload of claims, and a signature proving the token has not been altered."
    },
    {
      "q": "Is a JWT encrypted?",
      "a": "No. The payload is Base64URL-encoded, which anyone can decode instantly without a key. The signature proves integrity - that nobody changed the claims - but provides no confidentiality. Never put sensitive data in a JWT payload."
    },
    {
      "q": "Does this tool verify the signature?",
      "a": "No. Verification requires the secret or public key used to sign the token, which you should never paste into a third-party tool. This decoder reads the header and payload only. A decoded token is not a verified token."
    },
    {
      "q": "Is my token sent anywhere when I decode it?",
      "a": "No. Decoding happens entirely in your browser using JavaScript. Nothing is transmitted, logged or stored, which is essential for a tool handling credentials."
    },
    {
      "q": "What do the standard JWT claims mean?",
      "a": "iss is the issuer, sub the subject (usually a user ID), aud the intended audience, exp the expiry timestamp, nbf the earliest valid time, iat when it was issued, and jti a unique token identifier. All timestamps are Unix epoch seconds."
    },
    {
      "q": "What is the \"alg: none\" vulnerability?",
      "a": "Early JWT libraries honored a header claiming no signature was used, allowing attackers to strip the signature and forge any claims. A related attack switches RS256 to HS256 so the public key is misused as an HMAC secret. Always validate against an explicitly expected algorithm server-side."
    },
    {
      "q": "Where should I store a JWT in a browser?",
      "a": "An httpOnly cookie is safer than localStorage, because localStorage is readable by any JavaScript running on the page, making it vulnerable to cross-site scripting. Cookies need CSRF protection in turn, so neither option is free of trade-offs."
    },
    {
      "q": "How do I revoke a JWT?",
      "a": "You largely cannot, which is the main drawback of self-contained tokens. The standard answers are short expiry times with refresh tokens, a denylist of revoked token IDs, or a version claim you can invalidate server-side. Each sacrifices some of the statelessness that made JWTs attractive."
    },
    {
      "q": "How long should a JWT last?",
      "a": "Access tokens are commonly given fifteen minutes to an hour, with longer-lived refresh tokens handling session continuity. Short lifetimes limit the damage if a token is stolen, since it cannot easily be revoked before it expires."
    }
  ],
  "related": [
    "security/base64",
    "security/hash-generator",
    "developer/json-formatter",
    "security/password-generator",
    "security/uuid-generator",
    "developer/url-encode-decode",
    "security/random-string",
    "security/password-strength"
  ]
};

export default content;
