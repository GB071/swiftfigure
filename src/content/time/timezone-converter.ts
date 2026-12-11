// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { TIME_ZONE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: TIME_ZONE_SOURCES,
  "h1": "Time Zone Converter",
  "intro": "Convert any time between time zones. DST is handled automatically.",
  "title": "Time Zone Converter - Compare Times Across Zones",
  "ogTitle": "Time Zone Converter",
  "description": "Free time zone converter for scheduling across regions. Convert any time between zones with daylight saving handled automatically.",
  "keywords": "time zone converter, timezone calculator, convert time zones, meeting planner, UTC converter, world time",
  "features": "Any-to-any zone conversion, automatic daylight saving handling",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Pick the source zone and time",
      "text": "Set the time you already know."
    },
    {
      "name": "Pick the target zone",
      "text": "Choose where you want to convert it to."
    },
    {
      "name": "Read the converted time",
      "text": "Daylight saving is applied automatically for both zones."
    }
  ],
  "body": [
    {
      "h2": "Why time zones are harder than they look",
      "id": "what"
    },
    {
      "lead": "Converting a time between two places sounds like adding or subtracting hours. In practice it involves daylight saving rules that differ by country, offsets that are not whole hours, and political changes that alter the map without much notice."
    },
    {
      "p": "This converter uses the IANA time zone database through your browser, which means daylight saving transitions and historical rule changes are handled correctly rather than by naive arithmetic."
    },
    {
      "takeaways": [
        "A time zone is a set of rules over time, not a fixed offset.",
        "Some offsets are 30 or 45 minutes, not whole hours.",
        "Daylight saving dates differ by country and hemisphere.",
        "Always name the zone, never just the offset, when scheduling.",
        "UTC is the fixed reference that everything else is defined against."
      ]
    },
    {
      "h2": "Offset versus zone",
      "id": "offset-zone"
    },
    {
      "p": "This distinction resolves most time zone confusion."
    },
    {
      "ul": [
        "<strong>An offset</strong> is a fixed difference from UTC, such as +05:30. It is a number.",
        "<strong>A time zone</strong> is a geographic region with rules that determine which offset applies at any given moment - such as Europe/London, which is +00:00 in winter and +01:00 in summer."
      ]
    },
    {
      "p": "Storing a meeting as \"3pm +01:00\" breaks the moment daylight saving ends. Storing it as \"3pm Europe/London\" remains correct, because the rules resolve the offset for that date."
    },
    {
      "callout": "<strong>Store times in UTC, display them in local zones.</strong> This is the standard rule in software and it avoids almost every time zone bug. Convert at the boundary where a human sees the value, never in the database."
    },
    {
      "h2": "Offsets that are not whole hours",
      "id": "odd-offsets"
    },
    {
      "table": {
        "head": [
          "Offset",
          "Where",
          "Note"
        ],
        "rows": [
          [
            "UTC+05:30",
            "Sri Lanka",
            "One zone for the whole country"
          ],
          [
            "UTC+05:45",
            "Nepal",
            "A 45-minute offset"
          ],
          [
            "UTC+08:45",
            "Eucla, Australia",
            "Unofficial but widely observed"
          ],
          [
            "UTC+09:30",
            "Central Australia",
            "Adelaide and Darwin"
          ],
          [
            "UTC+12:45",
            "Chatham Islands",
            "New Zealand territory"
          ],
          [
            "UTC-03:30",
            "Newfoundland",
            "Canada"
          ]
        ],
        "note": "Any code that assumes offsets are whole hours will produce wrong answers for a substantial number of people."
      }
    },
    {
      "h2": "Daylight saving is not universal",
      "id": "dst"
    },
    {
      "table": {
        "head": [
          "Region",
          "Observes DST?",
          "Typical dates"
        ],
        "rows": [
          [
            "European Union",
            "Yes",
            "Last Sunday in March to last Sunday in October"
          ],
          [
            "United States",
            "Yes, mostly",
            "Second Sunday in March to first Sunday in November"
          ],
          [
            "China, Japan",
            "No",
            "-"
          ],
          [
            "Most of Africa",
            "No",
            "-"
          ],
          [
            "Australia",
            "Some states only",
            "October to April - southern hemisphere"
          ],
          [
            "Brazil",
            "Discontinued in 2019",
            "-"
          ]
        ],
        "note": "The UK and EU change on different dates from the US, so for two or three weeks each spring and one week each autumn the difference between London and New York is four hours rather than the usual five."
      }
    },
    {
      "callout": "<strong>The spring window that catches everyone out.</strong> The US moves to daylight saving on the second Sunday in March; the UK and EU on the last Sunday in March, two or three weeks later. During that gap the London-to-New York difference is four hours instead of five, and recurring calendar invites created before the change land an hour out. Naming the zone rather than the offset is what prevents this.",
      "warn": true
    },
    {
      "h2": "Scheduling across zones",
      "id": "scheduling"
    },
    {
      "ol": [
        "<strong>Always state the zone.</strong> \"3pm\" is meaningless in an international thread; \"3pm GMT\" is not.",
        "<strong>Prefer a zone name over an abbreviation.</strong> CST means Central Standard Time in the US, China Standard Time, and Cuba Standard Time.",
        "<strong>Use a calendar invitation</strong> rather than a written time, so each attendee's software converts it.",
        "<strong>Check for daylight saving transitions</strong> between now and the meeting date for recurring events.",
        "<strong>Watch for date changes.</strong> A Monday afternoon in London can be Tuesday morning in Sydney.",
        "<strong>Be considerate of the spread.</strong> Between Los Angeles, London and Singapore there is no hour that is convenient for everyone."
      ]
    },
    {
      "h2": "Ambiguous abbreviations",
      "id": "abbreviations"
    },
    {
      "table": {
        "head": [
          "Abbreviation",
          "Could mean",
          "And also"
        ],
        "rows": [
          [
            "CST",
            "US Central Standard (UTC-6)",
            "China Standard (UTC+8)"
          ],
          [
            "IST",
            "India Standard (UTC+5:30)",
            "Israel Standard (UTC+2) or Irish Standard (UTC+1, summer)"
          ],
          [
            "BST",
            "British Summer (UTC+1)",
            "Bangladesh Standard (UTC+6)"
          ],
          [
            "AMT",
            "Amazon Time",
            "Armenia Time"
          ],
          [
            "ECT",
            "Ecuador Time",
            "European Central Time"
          ]
        ],
        "note": "Abbreviations are not standardized and are genuinely ambiguous. Use IANA zone names such as America/Chicago, or an explicit UTC offset."
      }
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "What is the difference between a time zone and an offset?",
      "a": "An offset is a fixed difference from UTC, such as +05:30. A time zone is a region with rules determining which offset applies at any given date - Europe/London is +00:00 in winter and +01:00 in summer. Storing a zone rather than an offset survives daylight saving changes."
    },
    {
      "q": "Why are some time zones offset by 30 or 45 minutes?",
      "a": "Because zones follow political and geographic boundaries rather than neat hourly divisions. Sri Lanka uses UTC+05:30, Nepal uses +05:45, and Newfoundland uses -03:30."
    },
    {
      "q": "Does the converter handle daylight saving?",
      "a": "Yes. It uses the IANA time zone database through your browser, so daylight saving transitions are applied correctly for both the source and target zones based on the actual date, rather than assuming a fixed offset. On the night the clocks change, a time that is skipped (such as 02:30 when New York springs forward) is moved forward by the change and read as 03:30, and a time that happens twice when the clocks go back is read as the first occurrence. The converter shows a note when either applies."
    },
    {
      "q": "Why does the difference between London and New York change?",
      "a": "Because the US and the UK and EU switch on different dates. The US changes on the second Sunday in March and the UK and EU on the last Sunday in March, so for two or three weeks each spring (and one week each autumn) the difference is four hours instead of the usual five."
    },
    {
      "q": "Should I use time zone abbreviations?",
      "a": "No, they are genuinely ambiguous. CST means US Central Standard, China Standard and Cuba Standard depending on context, and IST can mean India, Israel or Ireland. Use IANA zone names such as America/Chicago, or an explicit UTC offset."
    },
    {
      "q": "How should I store times in a database?",
      "a": "In UTC, converting to local zones only when displaying to a user. This is the standard practice and avoids almost every time zone bug. Store the user's zone separately if you need to reconstruct their local time."
    },
    {
      "q": "What is UTC?",
      "a": "Coordinated Universal Time, the reference against which all other zones are defined. It does not observe daylight saving, which is what makes it a stable baseline. It is essentially equivalent to GMT for everyday purposes."
    },
    {
      "q": "How do I schedule a meeting across many time zones?",
      "a": "Send a calendar invitation rather than a written time, so each attendee's software converts it automatically. If you must write it, name the zone explicitly and check whether a daylight saving transition falls before the meeting date."
    }
  ],
  "related": [
    "time/world-clock",
    "time/unix-timestamp",
    "time/countdown-timer",
    "time/business-days",
    "time/date-calculator",
    "time/age-calculator",
    "productivity/todo-list",
    "productivity/pomodoro-timer"
  ]
};

export default content;
