// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { TIME_ZONE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: TIME_ZONE_SOURCES,
  "h1": "World Clock",
  "intro": "Live time in major cities. Add any IANA time zone. Choices persist locally.",
  "title": "World Clock - Live Time in Cities Worldwide",
  "ogTitle": "World Clock - Live Time Worldwide",
  "description": "Free world clock showing live local time in major cities. Add the cities you care about and see them all at a glance.",
  "keywords": "world clock, current time in cities, international time, global clock, what time is it, time around the world",
  "features": "Live time for multiple cities, add and remove your own selection",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "View the default cities",
      "text": "Major world cities are shown with their current local time."
    },
    {
      "name": "Add the cities you need",
      "text": "Build a list matching your team or family."
    },
    {
      "name": "Leave it open",
      "text": "All clocks update live while the page is open."
    }
  ],
  "body": [
    {
      "h2": "Seeing several time zones at once",
      "id": "what"
    },
    {
      "lead": "A world clock answers the question anyone working across regions asks several times a day: is it a reasonable hour to contact this person? Seeing the times side by side is considerably faster than converting each one individually."
    },
    {
      "takeaways": [
        "Times are calculated from your device clock and the IANA time zone database.",
        "Daylight saving is applied automatically per city.",
        "Cities in the same country can be in different zones - or not.",
        "The date can differ between cities, not just the time.",
        "There is rarely a good meeting hour across three widely separated regions."
      ]
    },
    {
      "h2": "Reference offsets",
      "id": "offsets"
    },
    {
      "table": {
        "head": [
          "City",
          "Standard offset",
          "Observes DST?"
        ],
        "rows": [
          [
            "London",
            "UTC+0",
            "Yes, +1 in summer"
          ],
          [
            "New York",
            "UTC-5",
            "Yes, -4 in summer"
          ],
          [
            "Los Angeles",
            "UTC-8",
            "Yes, -7 in summer"
          ],
          [
            "São Paulo",
            "UTC-3",
            "No, discontinued 2019"
          ],
          [
            "Berlin / Paris",
            "UTC+1",
            "Yes, +2 in summer"
          ],
          [
            "Dubai",
            "UTC+4",
            "No"
          ],
          [
            "Singapore",
            "UTC+8",
            "No"
          ],
          [
            "Beijing",
            "UTC+8",
            "No"
          ],
          [
            "Tokyo",
            "UTC+9",
            "No"
          ],
          [
            "Sydney",
            "UTC+10",
            "Yes, +11 in southern summer"
          ],
          [
            "Auckland",
            "UTC+12",
            "Yes, +13 in southern summer"
          ]
        ],
        "note": "Because the northern and southern hemispheres shift daylight saving at opposite times of year, the gap between London and Sydney varies between nine and eleven hours across the year."
      }
    },
    {
      "h2": "Countries with one zone and countries with many",
      "id": "country-zones"
    },
    {
      "table": {
        "head": [
          "Country",
          "Zones",
          "Note"
        ],
        "rows": [
          [
            "China",
            "1",
            "Spans five geographic zones but uses Beijing time throughout"
          ],
          [
            "United States",
            "6",
            "Including Alaska and Hawaii"
          ],
          [
            "Russia",
            "11",
            "The most in a single connected territory"
          ],
          [
            "Australia",
            "3",
            "Plus varying daylight saving by state"
          ],
          [
            "France",
            "12",
            "The most in total, counting overseas territories"
          ]
        ],
        "note": "China is the striking case. Western Xinjiang is geographically about two hours behind Beijing but officially uses the same clock, so the sun can rise there at 10am."
      }
    },
    {
      "h2": "Finding a workable meeting time",
      "id": "meetings"
    },
    {
      "p": "The uncomfortable arithmetic of distributed teams:"
    },
    {
      "table": {
        "head": [
          "Regions involved",
          "Overlap of 9am-5pm days",
          "Practical approach"
        ],
        "rows": [
          [
            "Europe + US East",
            "3 hours from London, 2 from Paris or Berlin",
            "Early afternoon in Europe, morning in New York"
          ],
          [
            "US West + Europe",
            "None",
            "One side starts early or stays late: 8am in Los Angeles is 4pm in London for most of the year"
          ],
          [
            "Europe + Australia",
            "None",
            "Early morning or late evening for one side"
          ],
          [
            "All three of US, Europe, Asia",
            "None",
            "Rotate the inconvenience"
          ]
        ]
      }
    },
    {
      "callout": "<strong>When there is no good hour, rotate the bad one.</strong> Teams spanning three regions cannot find a time that suits everyone, and always choosing the hour that suits headquarters quietly penalizes the same people every week. Rotating which region takes the awkward slot is fairer, and recording the meeting for anyone who cannot attend is better still."
    },
    {
      "h2": "Practical notes",
      "id": "notes"
    },
    {
      "ul": [
        "<strong>The date can differ,</strong> not just the time. Friday evening in Los Angeles is Saturday afternoon in Sydney.",
        "<strong>Daylight saving transitions</strong> shift the gap between regions for a few weeks each year.",
        "<strong>Public holidays differ</strong> and are easy to forget when scheduling internationally.",
        "<strong>Working hours differ by culture,</strong> as do lunch times and the acceptability of evening contact.",
        "<strong>Some countries have a different working week,</strong> with Friday-Saturday weekends."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "How does the world clock work?",
      "a": "It reads your device's clock and converts that instant into each selected city's local time using the IANA time zone database, which your browser provides. Daylight saving is applied automatically per city."
    },
    {
      "q": "Why do cities in the same country show different times?",
      "a": "Because large countries span multiple time zones - the 50 US states use six and Russia eleven. Others take the opposite approach: China spans five geographic zones but uses a single official time throughout."
    },
    {
      "q": "Why does the difference between two cities change during the year?",
      "a": "Because daylight saving starts and ends on different dates in different countries, and the northern and southern hemispheres shift at opposite times of year. The London to Sydney gap varies between nine and eleven hours."
    },
    {
      "q": "Which countries do not observe daylight saving?",
      "a": "Most of Asia, including China, Japan and Singapore, along with most of Africa and the Middle East. Brazil discontinued it in 2019. Broadly, countries near the equator gain little from it because day length varies less."
    },
    {
      "q": "How do I find a meeting time across several regions?",
      "a": "Look for overlap in normal working hours. Europe and the Gulf states overlap comfortably; the US West Coast and East Asia barely overlap at all. Where three widely separated regions are involved there is no good hour, so rotating which region takes the awkward slot is the fairest approach."
    },
    {
      "q": "Why is it a different day in some cities?",
      "a": "Because official offsets run from 12 hours behind UTC to 14 hours ahead, a spread of 26 hours. Friday evening in Los Angeles is already Saturday afternoon in Sydney, which is a common source of scheduling confusion."
    },
    {
      "q": "Is the time accurate?",
      "a": "It is as accurate as your device clock, which is normally synchronized automatically with a network time server. If a clock looks wrong, the device time or time zone setting is almost always the cause."
    },
    {
      "q": "What is UTC and how does it relate to GMT?",
      "a": "UTC is the modern reference standard against which all zones are defined, maintained by atomic clocks. GMT is a time zone that happens to align with UTC in winter. For everyday purposes they are interchangeable, but UTC is the correct technical term."
    }
  ],
  "related": [
    "time/timezone-converter",
    "time/unix-timestamp",
    "time/countdown-timer",
    "time/business-days",
    "time/date-calculator",
    "time/age-calculator",
    "productivity/pomodoro-timer",
    "productivity/todo-list"
  ]
};

export default content;
