// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { UNIX_TIME_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: UNIX_TIME_SOURCES,
  "h1": "Unix Timestamp Converter",
  "intro": "Convert Unix epoch timestamps to dates and back.",
  "title": "Unix Timestamp Converter - Epoch to Date &amp; Back",
  "ogTitle": "Unix Timestamp Converter - Epoch to Date",
  "description": "Free Unix timestamp converter. Convert epoch seconds or milliseconds to a readable date and back, with UTC and local time shown.",
  "keywords": "unix timestamp converter, epoch converter, timestamp to date, epoch time, unix time, milliseconds to date",
  "features": "Seconds and milliseconds, UTC and local output, two-way conversion",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter a timestamp or a date",
      "text": "Paste an epoch value, or pick a date and time."
    },
    {
      "name": "Check the unit",
      "text": "Choose seconds or milliseconds. A 13-digit value entered as seconds shows a hint to switch."
    },
    {
      "name": "Read both forms",
      "text": "The converted value is shown in UTC and in your local time."
    }
  ],
  "body": [
    {
      "h2": "What is a Unix timestamp?",
      "id": "what"
    },
    {
      "lead": "A Unix timestamp is the number of seconds that have elapsed since 00:00:00 UTC on 1 January 1970 - a moment known as the Unix epoch. It is the standard way computers represent a point in time, because it is a single number with no time zone, no formatting and no ambiguity."
    },
    {
      "p": "That simplicity is the whole point. Comparing two timestamps is comparing two integers. Adding a day is adding 86,400. None of the complications of calendars, zones or locales apply until you convert to a human-readable form."
    },
    {
      "takeaways": [
        "A timestamp counts seconds since 1 January 1970 UTC.",
        "JavaScript uses milliseconds; most other systems use seconds.",
        "A timestamp has no time zone - it is an absolute instant.",
        "Leap seconds are ignored by convention.",
        "32-bit signed timestamps overflow in January 2038."
      ]
    },
    {
      "h2": "Seconds or milliseconds?",
      "id": "units"
    },
    {
      "p": "This is the most common source of confusion, and the symptom is unmistakable: a date in 1970, or one about fifty thousand years in the future."
    },
    {
      "table": {
        "head": [
          "Digits",
          "Unit",
          "Example",
          "Represents"
        ],
        "num": [
          0
        ],
        "rows": [
          [
            "10",
            "Seconds",
            "1789000000",
            "A date in 2026"
          ],
          [
            "13",
            "Milliseconds",
            "1789000000000",
            "The same moment"
          ],
          [
            "16",
            "Microseconds",
            "1789000000000000",
            "Used by some databases"
          ],
          [
            "19",
            "Nanoseconds",
            "1789000000000000000",
            "Go and some time-series systems"
          ]
        ],
        "note": "A quick check: a current timestamp in seconds is 10 digits, and in milliseconds 13. If you get 1970, you passed milliseconds to something expecting seconds."
      }
    },
    {
      "callout": "<strong>JavaScript is the odd one out.</strong> <code>Date.now()</code> returns milliseconds, while Unix tooling, most databases and most APIs use seconds. Passing a JavaScript timestamp to an API expecting seconds produces a date around the year 58,000; passing seconds where milliseconds are expected gives 1970. Both are instantly recognisable once you know to look."
    },
    {
      "h2": "Useful reference values",
      "id": "reference"
    },
    {
      "table": {
        "head": [
          "Timestamp",
          "Date (UTC)",
          "Significance"
        ],
        "rows": [
          [
            "0",
            "1 Jan 1970 00:00:00",
            "The Unix epoch"
          ],
          [
            "1000000000",
            "9 Sep 2001",
            "One billion seconds"
          ],
          [
            "1234567890",
            "13 Feb 2009",
            "A sequential curiosity"
          ],
          [
            "1500000000",
            "14 Jul 2017",
            ""
          ],
          [
            "2000000000",
            "18 May 2033",
            "Two billion seconds"
          ],
          [
            "2147483647",
            "19 Jan 2038",
            "The 32-bit signed limit"
          ]
        ]
      }
    },
    {
      "h2": "The year 2038 problem",
      "id": "y2038"
    },
    {
      "callout": "<strong>A 32-bit signed integer overflows at 03:14:07 UTC on 19 January 2038.</strong> Systems still storing timestamps that way will wrap round to December 1901. It is the same class of problem as Y2K, and while most modern systems use 64-bit values, embedded devices, older databases and legacy file formats remain genuinely at risk. A 64-bit timestamp is good for about 292 billion years.",
      "warn": true
    },
    {
      "h2": "Timestamps and time zones",
      "id": "timezones"
    },
    {
      "p": "A timestamp is an absolute instant with no zone attached. The same value converts to different wall-clock times in different places, but it refers to one moment."
    },
    {
      "table": {
        "head": [
          "Timestamp 1789000000",
          "Local time"
        ],
        "rows": [
          [
            "UTC",
            "2026-09-10 00:26:40"
          ],
          [
            "London (BST)",
            "2026-09-10 01:26:40"
          ],
          [
            "New York (EDT)",
            "2026-09-09 20:26:40"
          ],
          [
            "Tokyo (JST)",
            "2026-09-10 09:26:40"
          ]
        ],
        "note": "One instant, five ways of writing it. This is exactly why storing timestamps rather than formatted date strings avoids so many bugs."
      }
    },
    {
      "h2": "Leap seconds",
      "id": "leap-seconds"
    },
    {
      "p": "Occasionally a leap second is added to UTC to keep it aligned with the Earth's rotation, which is gradually slowing. Unix time ignores them by definition - every day is exactly 86,400 seconds."
    },
    {
      "ul": [
        "This means Unix time is not strictly a count of elapsed SI seconds since the epoch.",
        "During a leap second, the same timestamp value is used twice or a value is skipped, depending on the implementation.",
        "Some large providers, such as Google, instead \"smear\" the extra second across a longer period, so no value repeats.",
        "For almost all applications this is entirely irrelevant; for high-precision timing it is not."
      ]
    },
    {
      "h2": "Converting in code",
      "id": "code"
    },
    {
      "table": {
        "head": [
          "Language",
          "Current timestamp",
          "Unit"
        ],
        "rows": [
          [
            "JavaScript",
            "Date.now()",
            "Milliseconds"
          ],
          [
            "JavaScript (seconds)",
            "Math.floor(Date.now() / 1000)",
            "Seconds"
          ],
          [
            "Python",
            "int(time.time())",
            "Seconds"
          ],
          [
            "PHP",
            "time()",
            "Seconds"
          ],
          [
            "Java",
            "Instant.now().getEpochSecond()",
            "Seconds"
          ],
          [
            "Go",
            "time.Now().Unix()",
            "Seconds"
          ],
          [
            "SQL (Postgres)",
            "EXTRACT(EPOCH FROM NOW())",
            "Seconds"
          ],
          [
            "Shell",
            "date +%s",
            "Seconds"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "What is a Unix timestamp?",
      "a": "The number of seconds elapsed since 00:00:00 UTC on 1 January 1970, known as the Unix epoch. It represents an absolute instant as a single number, with no time zone or formatting attached."
    },
    {
      "q": "Why does my timestamp convert to 1970?",
      "a": "Because you passed a value in seconds to something expecting milliseconds, or the value is genuinely near zero. A current timestamp is 10 digits in seconds and 13 in milliseconds - checking the digit count identifies the problem immediately."
    },
    {
      "q": "What is the difference between seconds and milliseconds?",
      "a": "A factor of 1,000. JavaScript's Date.now() returns milliseconds, while Unix tools, most databases and most APIs use seconds. Mixing them gives either 1970 or a date tens of thousands of years away."
    },
    {
      "q": "Does a Unix timestamp have a time zone?",
      "a": "No. It is an absolute instant, always measured from UTC. The same timestamp displays as different local times around the world, but it refers to one moment. This is precisely why storing timestamps avoids so many time zone bugs."
    },
    {
      "q": "What is the year 2038 problem?",
      "a": "A 32-bit signed integer can hold timestamps only up to 03:14:07 UTC on 19 January 2038, after which it overflows and wraps to December 1901. Most modern systems use 64-bit values, but embedded devices and legacy formats remain at risk."
    },
    {
      "q": "Does Unix time account for leap seconds?",
      "a": "No. By definition every day is exactly 86,400 seconds, so Unix time is not strictly a count of elapsed SI seconds. Most systems smear leap seconds across a longer period. This is irrelevant for almost all applications."
    },
    {
      "q": "How do I get the current timestamp in code?",
      "a": "Date.now() in JavaScript for milliseconds, or divide by 1000 for seconds. time.time() in Python, time() in PHP, time.Now().Unix() in Go, and date +%s in a shell - all of which return seconds."
    },
    {
      "q": "Why use timestamps instead of formatted dates?",
      "a": "Because a timestamp is unambiguous, sorts correctly as a number, requires no parsing, and carries no time zone or locale assumptions. Formatted date strings introduce all of those problems and are a frequent source of bugs."
    }
  ],
  "related": [
    "time/timezone-converter",
    "time/world-clock",
    "time/date-calculator",
    "time/countdown-timer",
    "time/business-days",
    "time/age-calculator",
    "productivity/todo-list",
    "productivity/pomodoro-timer"
  ]
};

export default content;
