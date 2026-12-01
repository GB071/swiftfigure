// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Reverse Text",
  "intro": "Flip text backwards, reverse word order or line order.",
  "title": "Reverse Text - Flip Characters, Words or Lines",
  "ogTitle": "Reverse Text - Flip Characters, Words or Lines",
  "description": "Free text reverser. Flip text backwards by character, reverse word order, or reverse line order, instantly and entirely in your browser.",
  "keywords": "reverse text, backwards text generator, flip text, reverse words, reverse string, mirror text",
  "features": "Reverse by character, by word or by line",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter your text",
      "text": "Paste or type the text you want reversed."
    },
    {
      "name": "Choose a mode",
      "text": "Reverse characters, word order or line order."
    },
    {
      "name": "Copy the result",
      "text": "The reversed text appears immediately."
    }
  ],
  "body": [
    {
      "h2": "Three ways to reverse text",
      "id": "what"
    },
    {
      "lead": "Reversing text can mean three quite different things, and this tool does all of them. Which you want depends entirely on what you are trying to achieve."
    },
    {
      "table": {
        "head": [
          "Mode",
          "Input",
          "Output"
        ],
        "rows": [
          [
            "By character",
            "Hello World",
            "dlroW olleH"
          ],
          [
            "By word",
            "Hello World Again",
            "Again World Hello"
          ],
          [
            "By line",
            "Line 1, Line 2, Line 3",
            "Line 3 ⏎ Line 2 ⏎ Line 1"
          ]
        ]
      }
    },
    {
      "takeaways": [
        "Character reversal flips the whole string; word reversal keeps words intact.",
        "Line reversal is useful for flipping a chronological log or list.",
        "Reversal is its own inverse - apply it twice and you get the original back.",
        "Emojis and accented characters can break if reversed naively by code unit.",
        "Reversed text is not encryption and offers no security whatsoever."
      ]
    },
    {
      "h2": "What people use it for",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Puzzles and games</strong> - word games, escape rooms, treasure hunts.",
        "<strong>Testing text handling</strong> in software, particularly right-to-left rendering.",
        "<strong>Novelty social media posts,</strong> where reversed text catches the eye in a feed.",
        "<strong>Flipping a chronological list</strong> so the newest entry appears first.",
        "<strong>Checking palindromes</strong> - a word reads the same reversed if it is one.",
        "<strong>Teaching string manipulation,</strong> since reversal is the classic first exercise."
      ]
    },
    {
      "h2": "The Unicode problem",
      "id": "unicode"
    },
    {
      "p": "Reversing a string is the textbook example of a programming task that is simple in theory and full of traps in practice. Naively reversing by code unit corrupts anything outside the basic Latin range."
    },
    {
      "table": {
        "head": [
          "Text",
          "Naive reversal",
          "Correct reversal"
        ],
        "rows": [
          [
            "abc",
            "cba",
            "cba"
          ],
          [
            "café",
            "éfac",
            "éfac (if precomposed)"
          ],
          [
            "café (combining accent)",
            "́efac - accent detaches",
            "éfac"
          ],
          [
            "😀🎉",
            "Corrupted characters",
            "🎉😀"
          ],
          [
            "👨‍👩‍👧",
            "Family emoji falls apart",
            "👨‍👩‍👧"
          ]
        ],
        "note": "The problem is that one visible character can be several code units. Reversing them individually splits emoji sequences and detaches combining accent marks from their base letters. This tool reverses whole graphemes, so it gives the right-hand column."
      }
    },
    {
      "callout": "<strong>Why this matters beyond curiosity.</strong> \"Reverse a string\" is one of the most common programming interview questions, and the naive one-line answer is wrong for any text containing emoji or combining marks. Grapheme-aware reversal - splitting by what users perceive as characters - is the correct approach."
    },
    {
      "h2": "Palindromes",
      "id": "palindromes"
    },
    {
      "p": "A palindrome reads the same forwards and backwards. To test one properly, strip punctuation, spaces and capitalization first, then compare against the reversal."
    },
    {
      "ul": [
        "<strong>Words:</strong> level, radar, civic, rotator, racecar",
        "<strong>Phrases:</strong> \"A man, a plan, a canal: Panama\"",
        "<strong>Numbers:</strong> 12321, 45654",
        "<strong>Dates:</strong> 22/02/2022 reads the same either way"
      ]
    },
    {
      "h2": "Reversal is not obfuscation",
      "id": "security"
    },
    {
      "callout": "<strong>Do not use reversed text to hide anything.</strong> It takes one function call to undo, offers zero protection, and is trivially recognisable. It is not encryption, not encoding and not obfuscation - it is a party trick. For genuine encoding use <a href=\"/security/base64\">Base64</a>, and for actual security use proper cryptography.",
      "warn": true
    },
    {
      "callout": "<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything."
    }
  ],
  "faq": [
    {
      "q": "How do I reverse text?",
      "a": "Paste your text into the box above and choose a mode. Character mode flips the whole string so \"Hello\" becomes \"olleH\". Word mode reverses the order of words while keeping each word readable. Line mode flips the order of lines."
    },
    {
      "q": "What is the difference between reversing characters and words?",
      "a": "Character reversal flips every letter, making the text unreadable - \"Hello World\" becomes \"dlroW olleH\". Word reversal keeps each word intact and only changes their order - \"Hello World Again\" becomes \"Again World Hello\"."
    },
    {
      "q": "Can I reverse the reversed text back?",
      "a": "Yes. Reversal is its own inverse, so applying the same mode twice returns the original text exactly. This tool reverses whole graphemes, so emoji and accented letters survive the round trip too; naive code-unit reversal elsewhere can corrupt them on the first pass."
    },
    {
      "q": "Why do emojis break when text is reversed?",
      "a": "Because a single visible emoji is often several underlying code units, and composed emojis such as family groupings use many. Reversing them individually splits the sequence apart. Correct reversal has to work on graphemes - what users perceive as one character - rather than code units."
    },
    {
      "q": "How do I check if something is a palindrome?",
      "a": "Strip out punctuation, spaces and capitalization, then compare the cleaned text with its reversal. \"A man, a plan, a canal: Panama\" becomes \"amanaplanacanalpanama\", which reads identically in both directions."
    },
    {
      "q": "Is reversed text a form of encryption?",
      "a": "No, not remotely. It takes one function call to undo and is instantly recognisable. It provides no security at all. For encoding use Base64, and for anything requiring actual confidentiality use proper cryptography."
    },
    {
      "q": "Does this work with non-English text?",
      "a": "Yes for most scripts. Text with combining accent marks or complex emoji needs grapheme-aware handling to reverse correctly, which this tool uses; naive implementations produce corrupted output in exactly that case. Right-to-left scripts such as Arabic and Hebrew are reversed character by character like any other text."
    },
    {
      "q": "Is my text sent to a server?",
      "a": "No. Everything runs in your browser and nothing is uploaded or stored. Closing the tab discards it."
    }
  ],
  "related": [
    "text/case-converter",
    "text/remove-extra-spaces",
    "text/word-counter",
    "text/character-counter",
    "text/slug-generator",
    "text/title-case",
    "text/html-text",
    "text/text-sorter"
  ]
};

export default content;
