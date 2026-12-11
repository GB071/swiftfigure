// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "QR Code Generator",
  "intro": "Create QR codes for URLs, text, WiFi networks, email addresses, phone numbers and SMS messages. Download as PNG.",
  "title": "QR Code Generator - URLs, WiFi, Email, SMS, Free",
  "ogTitle": "QR Code Generator - URLs, WiFi, Email, SMS",
  "description": "Free QR code generator for links, text, WiFi networks, email, phone numbers and SMS. Download as PNG, unlimited and with no tracking or expiry.",
  "keywords": "QR code generator, free QR code, WiFi QR code, URL QR code, SMS QR code, QR code maker, create QR code",
  "features": "Text/URL, WiFi, email, phone and SMS formats, PNG download with quiet zone, no expiry or tracking",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose the content type",
      "text": "Text or a link, WiFi credentials, an email address, a phone number or an SMS."
    },
    {
      "name": "Enter the details",
      "text": "Fill in the fields for that type."
    },
    {
      "name": "Download the code",
      "text": "Save the QR code as a PNG image."
    }
  ],
  "body": [
    {
      "h2": "How QR codes work",
      "id": "what"
    },
    {
      "lead": "A QR code is a two-dimensional barcode that stores data as a grid of black and white squares. Unlike a traditional barcode, which only encodes along one axis, a QR code holds information in both directions - which is why it can carry thousands of characters in a small square."
    },
    {
      "p": "The three large squares in the corners are position markers, letting a scanner find and orient the code from any angle. That is why a QR code works upside down or at a slant."
    },
    {
      "takeaways": [
        "QR codes are static images - the data is in the pattern itself.",
        "Error correction lets a code work even when partly damaged or obscured.",
        "A shorter URL produces a simpler, more reliable code.",
        "Codes generated here contain no tracking and never expire.",
        "Always test a code with a real phone before printing it."
      ]
    },
    {
      "h2": "What you can encode",
      "id": "types"
    },
    {
      "table": {
        "head": [
          "Type",
          "Format",
          "What happens on scan"
        ],
        "rows": [
          [
            "URL",
            "https://example.com",
            "Opens the link"
          ],
          [
            "Plain text",
            "Any text",
            "Displays the text"
          ],
          [
            "WiFi",
            "WIFI:S:name;T:WPA;P:password;;",
            "Offers to join the network"
          ],
          [
            "Contact",
            "vCard or MECARD format",
            "Offers to save the contact"
          ],
          [
            "Email",
            "mailto:someone@example.com",
            "Opens a new email"
          ],
          [
            "Phone",
            "tel:+441234567890",
            "Starts a call"
          ],
          [
            "SMS",
            "sms:+441234567890",
            "Opens a message"
          ],
          [
            "Location",
            "geo:51.5074,-0.1278",
            "Opens a map"
          ]
        ],
        "note": "This generator has forms for text and links, WiFi, email, phone and SMS (it writes SMS codes as SMSTO:number:message, which phones also accept). There is no contact or location form: to make one of those, paste the vCard or geo: text into the Text/URL box."
      }
    },
    {
      "callout": "<strong>The WiFi QR code is the most underused of these.</strong> Encoding your guest network credentials means visitors join by pointing a camera at a card on the wall, with no password to read out or mistype. Both iOS and Android support it natively with no app required."
    },
    {
      "h2": "Error correction",
      "id": "error-correction"
    },
    {
      "p": "QR codes include redundant data so they still scan when partially damaged, dirty or covered. There are four levels, and the trade-off is between resilience and capacity."
    },
    {
      "table": {
        "head": [
          "Level",
          "Recoverable damage",
          "Capacity cost",
          "Use for"
        ],
        "rows": [
          [
            "L (Low)",
            "~7%",
            "Smallest code",
            "Clean digital display"
          ],
          [
            "M (Medium)",
            "~15%",
            "Slightly larger",
            "The general-purpose default"
          ],
          [
            "Q (Quartile)",
            "~25%",
            "Larger",
            "Industrial or outdoor use"
          ],
          [
            "H (High)",
            "~30%",
            "Largest",
            "Codes with a logo overlaid"
          ]
        ],
        "note": "High error correction is what makes it possible to place a logo in the center of a QR code - the covered modules fall within the recoverable margin."
      }
    },
    {
      "h2": "Capacity",
      "id": "capacity"
    },
    {
      "table": {
        "head": [
          "Data type",
          "Maximum characters"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Numeric only",
            "7,089"
          ],
          [
            "Alphanumeric",
            "4,296"
          ],
          [
            "Binary / UTF-8",
            "2,953 bytes"
          ],
          [
            "Kanji",
            "1,817"
          ]
        ],
        "note": "These are the standard's maximums at the lowest error correction (L). This generator encodes everything as UTF-8 bytes, so its limit is the byte row: 2,953 bytes at L and 2,331 at the default M. Plain English letters take 1 byte each, accented letters 2, Chinese or Japanese characters 3 and emoji 4. In practice, keep the payload short - more data means a denser grid, which is harder to scan."
      }
    },
    {
      "callout": "<strong>Shorter data makes a better code.</strong> A long URL produces a dense pattern of tiny modules that needs a steady hand, good light and a decent camera. Shortening the URL first produces a visibly simpler code that scans instantly from further away. This matters enormously for print."
    },
    {
      "h2": "Printing QR codes",
      "id": "printing"
    },
    {
      "ol": [
        "<strong>Minimum 2 × 2 cm</strong> for close scanning; larger for anything read at a distance.",
        "<strong>A useful rule:</strong> the code should be at least one tenth of the scanning distance. A code read from 2 meters should be at least 20 cm across.",
        "<strong>Keep the quiet zone.</strong> A clear margin of at least four modules around the code is part of the specification, not decoration.",
        "<strong>Maintain contrast.</strong> Dark on light. Inverted codes fail on many scanners.",
        "<strong>Never stretch it.</strong> A QR code must stay square.",
        "<strong>Avoid glossy or curved surfaces</strong> where reflections and distortion interfere.",
        "<strong>Test the actual printed piece</strong> with several phones before the full run."
      ]
    },
    {
      "callout": "<strong>Always test before printing at volume.</strong> A QR code that fails on ten thousand printed flyers is an expensive and entirely avoidable mistake. Print one, scan it with an old phone in poor light, and only then approve the run.",
      "warn": true
    },
    {
      "h2": "Static versus dynamic codes",
      "id": "static-dynamic"
    },
    {
      "table": {
        "head": [
          "",
          "Static (this tool)",
          "Dynamic (paid services)"
        ],
        "rows": [
          [
            "Data location",
            "Encoded in the image",
            "Points at a redirect service"
          ],
          [
            "Can change the destination?",
            "No",
            "Yes"
          ],
          [
            "Scan analytics",
            "No",
            "Yes"
          ],
          [
            "Expires?",
            "Never",
            "If the subscription lapses"
          ],
          [
            "Third-party dependency",
            "None",
            "Yes"
          ],
          [
            "Cost",
            "Free",
            "Usually a subscription"
          ]
        ],
        "note": "A static code works forever with no dependency on anyone. A dynamic code stops working entirely if the provider shuts down or you stop paying - which has caught out organizations with codes already printed on physical products."
      }
    },
    {
      "p": "If you want to change the destination later without a subscription, encode a URL on a domain you control and set up your own redirect. You keep both the flexibility and the independence."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "Are these QR codes free to use commercially?",
      "a": "Yes. The codes are generated in your browser, contain no tracking, never expire and carry no usage restrictions. QR codes themselves are free to use: Denso Wave, which invented them, chose not to enforce its patent."
    },
    {
      "q": "Do the QR codes expire?",
      "a": "No. These are static codes - the data is encoded directly in the image pattern, with no dependency on any service. The code will work for as long as the destination it points to exists."
    },
    {
      "q": "What is the difference between static and dynamic QR codes?",
      "a": "A static code contains the data itself and works forever with no dependency. A dynamic code points at a redirect service, which allows the destination to be changed and scans to be tracked, but stops working entirely if that service ends or the subscription lapses."
    },
    {
      "q": "How much data can a QR code hold?",
      "a": "The QR standard allows up to 7,089 digits or 4,296 alphanumeric characters using its numeric and alphanumeric modes. This generator encodes text as UTF-8 bytes, which works for any language, so its limit is 2,953 bytes at Low error correction and 2,331 at the default Medium: about 2,331 plain English characters, 1,165 accented letters or 777 Chinese or Japanese characters at Medium. Keep the payload much shorter in practice, because more data means a denser pattern that is harder to scan."
    },
    {
      "q": "What is error correction in a QR code?",
      "a": "Redundant data allowing the code to be read even when partly damaged or covered. Four levels exist, recovering roughly 7 to 30 percent. High correction is what allows a logo to be placed in the center of a code."
    },
    {
      "q": "How large should a printed QR code be?",
      "a": "At least 2 by 2 centimeters for close scanning. A useful rule is that the code should be about one tenth of the intended scanning distance, so a poster read from 2 meters needs a code around 20 centimeters across."
    },
    {
      "q": "Why is my QR code not scanning?",
      "a": "Common causes are insufficient size, missing quiet zone margin, poor contrast, a stretched non-square image, a glossy or curved surface, or too much data creating an overly dense pattern. Test on a real device before printing."
    },
    {
      "q": "Can I put my logo in the middle of a QR code?",
      "a": "Yes, if you use high error correction. The covered modules then fall within the recoverable margin. Keep the logo to roughly 20 to 30 percent of the code area and always test the result before using it."
    },
    {
      "q": "How do WiFi QR codes work?",
      "a": "They encode the network name, security type and password in a standard format. Both iOS and Android recognize it natively and offer to join the network, so guests connect without typing a password. No app is required. Characters the format reserves (backslash, semicolon, comma, colon and double quote) are escaped automatically, so passwords containing them still work."
    }
  ],
  "related": [
    "generators/business-name",
    "generators/random-name",
    "generators/spin-the-wheel",
    "generators/quote-generator",
    "seo/utm-builder",
    "text/slug-generator",
    "generators/random-number",
    "text/lorem-ipsum"
  ]
};

export default content;
