// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Character Counter",
  "intro": "Count characters with live progress bars for common limits (tweet, SMS, SEO).",
  "title": "Character Counter - With &amp; Without Spaces",
  "ogTitle": "Character Counter - With &amp; Without Spaces",
  "description": "Free character counter with live limits for tweets, SMS, meta titles and descriptions. Counts with and without spaces, right in your browser.",
  "keywords": "character counter, count characters, character limit checker, tweet counter, SMS character count, letter counter",
  "features": "Characters with and without spaces, live platform limit indicators",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Paste or type your text",
      "text": "The count updates instantly as you type."
    },
    {
      "name": "Check the limits",
      "text": "Indicators show how you stand against common platform character limits."
    }
  ],
  "body": [
    {
      "h2": "Why character counts matter",
      "id": "what"
    },
    {
      "lead": "Character limits are everywhere, and unlike word counts they are usually enforced absolutely. A meta description one character too long gets truncated in search results; an SMS one character over silently becomes two messages and costs twice as much."
    },
    {
      "p": "This counter shows characters both with and without spaces, and flags the common platform limits as you type."
    },
    {
      "takeaways": [
        "Spaces are characters and count towards nearly every limit.",
        "SMS uses 160 characters, dropping to 70 if any non-GSM character is present.",
        "A single emoji can consume two or more characters of a limit.",
        "Google truncates search snippets by pixel width, not strictly by character count.",
        "URLs are often shortened to a fixed length regardless of their actual length."
      ]
    },
    {
      "h2": "Common character limits",
      "id": "limits"
    },
    {
      "table": {
        "head": [
          "Where",
          "Limit",
          "What happens if you exceed it"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "SMS (single message)",
            "160",
            "Splits into multiple billed messages"
          ],
          [
            "SMS with any Unicode",
            "70",
            "One emoji, curly quote or letter outside the GSM alphabet drops the whole message to 70"
          ],
          [
            "Tweet / X post",
            "280",
            "Cannot post"
          ],
          [
            "Meta title",
            "~60",
            "Truncated with an ellipsis in search results"
          ],
          [
            "Meta description",
            "~155-160",
            "Truncated in search results"
          ],
          [
            "LinkedIn post",
            "3,000",
            "Collapsed behind \"see more\" after about 210"
          ],
          [
            "Instagram caption",
            "2,200",
            "Truncated in the feed after about 125"
          ],
          [
            "YouTube title",
            "100",
            "Cannot save"
          ],
          [
            "YouTube description",
            "5,000",
            "Only the first ~157 show before \"show more\""
          ],
          [
            "Google Ads headline",
            "30",
            "Rejected"
          ]
        ]
      }
    },
    {
      "callout": "<strong>The SMS trap.</strong> A plain GSM-alphabet message fits 160 characters. Include a single emoji, curly quote or letter outside the GSM alphabet and the whole message switches to Unicode (UCS-2) encoding, cutting the limit to 70. Some accented letters are in the GSM alphabet (é, ü, ñ) and some are not (ê, ł). A 100-character message with one emoji becomes two billed messages; the counter shows the encoding, the number of messages and which characters forced Unicode.",
      "warn": true
    },
    {
      "h2": "Characters, bytes and code points",
      "id": "encoding"
    },
    {
      "p": "What counts as \"one character\" is less obvious than it looks, and different systems measure differently."
    },
    {
      "table": {
        "head": [
          "Text",
          "Visible characters",
          "UTF-16 units",
          "UTF-8 bytes"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "abc",
            "3",
            "3",
            "3"
          ],
          [
            "café",
            "4",
            "4",
            "5"
          ],
          [
            "日本語",
            "3",
            "3",
            "9"
          ],
          [
            "😀",
            "1",
            "2",
            "4"
          ],
          [
            "👨‍👩‍👧",
            "1 (visually)",
            "8",
            "18"
          ]
        ],
        "note": "This counter reports what most platforms use for their limits. A database column limited by bytes will fill up faster than the visible character count suggests."
      }
    },
    {
      "h2": "Writing to a character limit",
      "id": "writing"
    },
    {
      "ul": [
        "<strong>Front-load the important words.</strong> If truncation happens, it takes the end - so put the key message first.",
        "<strong>Cut filler before content.</strong> \"In order to\" becomes \"to\"; \"at this point in time\" becomes \"now\".",
        "<strong>Use digits, not words.</strong> \"5\" saves three characters over \"five\".",
        "<strong>Use an ampersand</strong> where the style allows - \"&\" saves two characters over \"and\".",
        "<strong>Drop the trailing full stop</strong> in a title if you are one character over.",
        "<strong>Beware invisible characters.</strong> Pasted text often carries non-breaking spaces or zero-width characters that count but do not show."
      ]
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "Do spaces count as characters?",
      "a": "Yes, for almost every platform limit. Twitter, SMS and meta tags all count spaces. This tool shows both figures, with and without spaces, because some academic and publishing contexts specify the without-spaces count."
    },
    {
      "q": "How many characters are in an SMS?",
      "a": "160 for a standard message using the GSM alphabet. If the message contains any character outside that set - an emoji, a curly quote, an accented letter - the whole message switches to Unicode encoding and the limit drops to 70. Longer messages are split into parts of 153 characters (GSM) or 67 (Unicode), and the euro sign and the characters ^ { } [ ] ~ | and \ count as two in GSM."
    },
    {
      "q": "How many characters can a tweet be?",
      "a": "280 for a standard post, but X weighs characters: Latin letters, digits and common punctuation count one, while emoji and most Chinese, Japanese and Korean characters count two, and every link counts as 23 whatever its length. The counter applies these rules (from X's open-source twitter-text library); it treats text starting with http, https or www as a link."
    },
    {
      "q": "What is the ideal meta description length?",
      "a": "Around 150 to 160 characters. Google truncates by pixel width rather than a strict character count, so the exact cut-off varies with the letters used, but 155 is a safe target. Put the important words first in case it is cut."
    },
    {
      "q": "Why do emojis count as more than one character?",
      "a": "Because many systems count UTF-16 code units rather than visible glyphs. A common emoji uses two, and composed emojis such as family groupings can use eight or more. SMS in Unicode mode counts the same way. X is an exception: it counts any emoji, even a family group, as two."
    },
    {
      "q": "What is the difference between characters and bytes?",
      "a": "A character is what you see; a byte is how it is stored. In UTF-8, plain English letters use one byte each, accented letters two, most CJK characters three and emojis four. A database column limited by bytes fills up faster than the character count suggests."
    },
    {
      "q": "Why does my pasted text have more characters than I expect?",
      "a": "Pasted content frequently carries invisible characters - non-breaking spaces, zero-width joiners, or trailing line breaks - that count towards the total but are not visible. Retyping the text or pasting as plain text usually removes them."
    },
    {
      "q": "Is my text sent anywhere?",
      "a": "No. Counting happens entirely in your browser and nothing is transmitted or stored. You can safely paste confidential content, and closing the tab discards it."
    }
  ],
  "related": [
    "text/word-counter",
    "text/sentence-counter",
    "seo/meta-description",
    "text/case-converter",
    "text/remove-extra-spaces",
    "text/slug-generator",
    "text/title-case",
    "seo/keyword-density"
  ]
};

export default content;
