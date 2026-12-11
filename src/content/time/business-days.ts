// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { BUSINESS_DAYS_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: BUSINESS_DAYS_SOURCES,
  "h1": "Business Days Calculator",
  "intro": "Count business days between two dates, or add/subtract business days. Weekends, US or UK public holidays and your own days off are skipped.",
  "title": "Business Days Calculator - Working Days Between Dates",
  "ogTitle": "Business Days Calculator - Working Days",
  "description": "Free business days calculator. Count or add working days, skipping weekends, US federal or UK bank holidays and your own days off.",
  "keywords": "business days calculator, working days between dates, add business days, weekday calculator, net working days",
  "features": "Count working days, add or subtract business days, US federal holidays, UK bank holidays (England and Wales, Scotland, Northern Ireland), custom days off",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose what to calculate",
      "text": "Count the working days between two dates, or add working days to one date."
    },
    {
      "name": "Enter the dates",
      "text": "Pick the start date and either an end date or a number of days."
    },
    {
      "name": "Read the result",
      "text": "Weekends are excluded from the count automatically."
    }
  ],
  "body": [
    {
      "h2": "Why business days differ from calendar days",
      "id": "what"
    },
    {
      "lead": "A great many real-world deadlines are expressed in working days rather than calendar days - payment terms, notice periods, delivery estimates, statutory response times. Counting them by hand is error-prone, because the answer depends on which day of the week you start."
    },
    {
      "p": "Ten business days from any weekday is exactly two weeks later, but shorter counts are less predictable: three business days from a Monday is Thursday, while three from a Wednesday is the following Monday."
    },
    {
      "takeaways": [
        "Business days exclude Saturdays and Sundays.",
        "Five business days is one calendar week; ten is two.",
        "The calendar span depends on which weekday you start from.",
        "Choose US federal or UK bank holidays, and add your own days off; holidays skipped are listed under the result.",
        "Contracts should always state whether days are business or calendar days."
      ]
    },
    {
      "h2": "How the count works",
      "id": "method"
    },
    {
      "p": "Counting between two dates (this calculator counts both the start and the end date, so Monday to Friday of one week is 5):"
    },
    {
      "ol": [
        "Take the total number of calendar days.",
        "Count the complete weeks and multiply by five.",
        "Add the remaining weekdays, skipping any Saturday or Sunday."
      ]
    },
    {
      "p": "Adding business days works the other way: step forward one day at a time, counting only weekdays, until the required number is reached. The start date itself is not counted, so 1 business day after a Friday is the following Monday."
    },
    {
      "table": {
        "head": [
          "Start day",
          "Add 5 business days",
          "Calendar days elapsed"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Monday",
            "Following Monday",
            "7"
          ],
          [
            "Tuesday",
            "Following Tuesday",
            "7"
          ],
          [
            "Wednesday",
            "Following Wednesday",
            "7"
          ],
          [
            "Thursday",
            "Following Thursday",
            "7"
          ],
          [
            "Friday",
            "Following Friday",
            "7"
          ]
        ],
        "note": "Five business days is always exactly one calendar week. The picture changes once the count is not a multiple of five."
      }
    },
    {
      "table": {
        "head": [
          "Start day",
          "Add 3 business days",
          "Calendar days elapsed"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Monday",
            "Thursday",
            "3"
          ],
          [
            "Wednesday",
            "Monday",
            "5"
          ],
          [
            "Thursday",
            "Tuesday",
            "5"
          ],
          [
            "Friday",
            "Wednesday",
            "5"
          ]
        ],
        "note": "The same three business days span either three or five calendar days depending on where the weekend falls."
      }
    },
    {
      "h2": "Public holidays",
      "id": "holidays"
    },
    {
      "p": "Choose a holiday calendar and the calculator skips those days as well as weekends. The US setting uses the federal holidays in 5 U.S.C. 6103, moved to the Friday before when they fall on a Saturday and the Monday after on a Sunday, as federal offices observe them. The UK settings use the bank holidays of England and Wales, Scotland or Northern Ireland, with substitute days, and match the official gov.uk list. In 2026 a full year has 261 weekdays, 250 business days with US federal holidays and 253 with England and Wales bank holidays."
    },
    {
      "ul": [
        "<strong>Holidays differ by country</strong> and often by state or province within one. US state holidays and other countries are not built in: add them as your own days off.",
        "<strong>Some move each year.</strong> Easter is the obvious case, and many countries observe holidays on the following Monday when they fall at a weekend.",
        "<strong>Religious holidays follow different calendars,</strong> so their Gregorian dates shift annually.",
        "<strong>Industries differ.</strong> Banking holidays are not the same as retail closures, and international shipping observes yet another set.",
        "<strong>One-off holidays are announced late.</strong> Jubilees, a coronation and Scotland's World Cup holiday on 15 June 2026 were all proclaimed a few months ahead. They are added here when proclaimed.",
        "<strong>Older dates.</strong> Holidays are counted from the year today's rules were complete: 1986 for US federal holidays (Martin Luther King Jr. Day), 1995 for England, Wales and Northern Ireland, and 2007 for Scotland (St Andrew's Day). Before then the calculator skips weekends only and says so."
      ]
    },
    {
      "callout": "<strong>For contractual deadlines, always check the specific holiday calendar that applies.</strong> A payment due in \"10 business days\" from a UK bank means something different around Christmas than it does in June, and something different again if the counterparty is in a country with a separate holiday schedule."
    },
    {
      "h2": "Where business day counting matters",
      "id": "uses"
    },
    {
      "table": {
        "head": [
          "Context",
          "Typical term",
          "Note"
        ],
        "rows": [
          [
            "Invoice payment terms",
            "Net 30 - usually calendar days",
            "Check which is meant; it is often ambiguous"
          ],
          [
            "Bank transfers",
            "1-3 business days",
            "Weekends genuinely halt processing"
          ],
          [
            "Notice periods",
            "Often calendar days",
            "Employment contracts vary"
          ],
          [
            "Delivery estimates",
            "Business days",
            "Couriers rarely deliver at weekends"
          ],
          [
            "Statutory response times",
            "Usually business days",
            "Defined in the relevant legislation"
          ],
          [
            "Cooling-off periods",
            "Usually calendar days",
            "Consumer protection rules commonly use calendar days"
          ]
        ],
        "note": "The single most useful habit is to ask which definition applies rather than assuming. The difference on a 30-day term is roughly two weeks."
      }
    },
    {
      "h2": "Working weeks that are not Monday to Friday",
      "id": "variations"
    },
    {
      "ul": [
        "<strong>Some Middle Eastern countries</strong> observe Friday-Saturday or Friday-only weekends.",
        "<strong>Retail and hospitality</strong> operate seven days, with rest days rotating.",
        "<strong>Some organizations use a four-day week,</strong> compressing hours into fewer days.",
        "<strong>Shift patterns</strong> in manufacturing and healthcare may run continuously."
      ]
    },
    {
      "p": "This calculator uses the Monday-to-Friday convention, which is the standard assumption in most commercial contexts internationally."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "What is a business day?",
      "a": "A day when normal commercial operations take place - conventionally Monday to Friday, excluding weekends and public holidays. It is also called a working day, and it is the basis for most commercial deadlines."
    },
    {
      "q": "How many business days are in a week?",
      "a": "Five, under the standard Monday to Friday convention. That means five business days always span exactly one calendar week, regardless of which weekday you start from."
    },
    {
      "q": "Why does adding three business days give different results?",
      "a": "Because it depends where the weekend falls. Three business days from a Monday is Thursday, three calendar days later. Three business days from a Wednesday is the following Monday, five calendar days later."
    },
    {
      "q": "Does this calculator exclude public holidays?",
      "a": "Yes, if you choose a calendar: US federal holidays, or UK bank holidays for England and Wales, Scotland or Northern Ireland. It preselects the US or UK list from your browser language. You can add your own days off, such as a state holiday or an office closure, and every holiday skipped is listed under the result."
    },
    {
      "q": "Does \"net 30\" mean 30 business days?",
      "a": "Usually calendar days, but it is genuinely ambiguous and worth confirming. The difference is substantial - 30 business days is about six weeks, while 30 calendar days is just over four."
    },
    {
      "q": "How do I count business days across countries?",
      "a": "Weekends are straightforward, but holiday calendars differ entirely and some countries do not observe a Saturday-Sunday weekend at all. For cross-border deadlines, agree explicitly which calendar governs."
    },
    {
      "q": "Is the start date included in the count?",
      "a": "It depends on the mode. When counting between two dates, both dates are included, so Monday to Friday of one week is 5 business days (the same as the NETWORKDAYS function in spreadsheets). When adding business days, the start date is not counted and day one is the next business day, which is how a deadline such as \"within 5 business days of receipt\" is normally read. Check the wording of your contract."
    },
    {
      "q": "What about countries with different weekends?",
      "a": "Several Middle Eastern countries observe Friday-Saturday weekends rather than Saturday-Sunday. This calculator uses the Monday to Friday convention, which is standard in most international commercial contexts."
    }
  ],
  "related": [
    "time/date-calculator",
    "time/age-calculator",
    "time/countdown-timer",
    "time/timezone-converter",
    "time/unix-timestamp",
    "time/world-clock",
    "productivity/todo-list",
    "time/time-duration-calculator"
  ]
};

export default content;
