// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Date Calculator",
  "intro": "Find the duration between two dates or add/subtract days to find a date.",
  "title": "Date Calculator - Days Between Dates &amp; Add Days",
  "ogTitle": "Date Calculator - Days Between Dates &amp; Add Days",
  "description": "Free date calculator. Find the number of days between two dates, or add and subtract days, weeks, months and years from any date.",
  "keywords": "date calculator, days between dates, add days to date, subtract days, date difference calculator, days until date",
  "features": "Difference between two dates, add or subtract days weeks months years, weekday output",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose what you want to do",
      "text": "Find the difference between two dates, or add and subtract a duration from one date."
    },
    {
      "name": "Enter the dates",
      "text": "Pick your start date and, where relevant, an end date."
    },
    {
      "name": "Enter the duration",
      "text": "For add and subtract, enter the number of days, weeks, months or years."
    },
    {
      "name": "Read the result",
      "text": "The calculator shows the total difference or the resulting date, including the day of the week."
    }
  ],
  "body": [
    {
      "h2": "What a date calculator does",
      "id": "what"
    },
    {
      "lead": "Calendar arithmetic is one of those tasks that feels like it should be easy and reliably is not. Months have different lengths, leap years appear irregularly, and \"three months from 30 November\" has no obvious answer. This calculator handles both of the common cases: the gap between two dates, and shifting a date forward or backward."
    },
    {
      "takeaways": [
        "Date difference counts the days between two dates, exclusive of the start date by default.",
        "Adding months is ambiguous when the target month is shorter, so a convention is needed.",
        "Leap years must be counted individually - 365-day arithmetic drifts.",
        "For working days rather than calendar days, use the business days calculator.",
        "Time zones and daylight saving can shift a date boundary by a day."
      ]
    },
    {
      "h2": "How to use this date calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>To find a difference,</strong> enter both dates. The result gives the total in days along with a years, months and days breakdown.",
        "<strong>To shift a date,</strong> enter the starting date, the amount, and whether to add or subtract.",
        "<strong>Check the weekday shown</strong> with any resulting date - it is often the detail that actually matters for planning."
      ]
    },
    {
      "h2": "How the arithmetic works",
      "id": "method"
    },
    {
      "h3": "Difference between two dates"
    },
    {
      "p": "Both dates are converted to a day number - a count of days from a fixed reference point - and subtracted. This sidesteps month lengths and leap years entirely, because the day numbering already accounts for them."
    },
    {
      "formula": "Difference in days = day number of end date - day number of start date"
    },
    {
      "h3": "Adding days or weeks"
    },
    {
      "p": "Straightforward: add the number of days (weeks × 7) to the day number and convert back to a calendar date."
    },
    {
      "h3": "Adding months or years"
    },
    {
      "p": "This is where a convention becomes necessary. Add one month to 31 January and the result would be 31 February, which does not exist. The standard approach - used here and by most software - is to clamp to the last valid day of the target month, giving 28 or 29 February."
    },
    {
      "callout": "<strong>Clamping is not reversible.</strong> Add one month to 31 January and you get 28 February. Subtract one month from 28 February and you get 28 January, not 31 January. This is a genuine property of calendar arithmetic rather than a bug, and it is worth knowing about when chaining several operations together."
    },
    {
      "h2": "Worked examples",
      "id": "examples"
    },
    {
      "h3": "Days between two dates"
    },
    {
      "ul": [
        "From 1 January 2026 to 14 September 2026",
        "January 30 + February 28 + March 31 + April 30 + May 31 + June 30 + July 31 + August 31 + September 14",
        "Total = <strong>256 days</strong>, which is 8 months and 13 days"
      ]
    },
    {
      "h3": "Adding a duration"
    },
    {
      "ul": [
        "14 September 2026 + 90 days = <strong>13 December 2026</strong>",
        "14 September 2026 + 6 months = <strong>14 March 2027</strong>",
        "31 January 2026 + 1 month = <strong>28 February 2026</strong> (clamped)"
      ]
    },
    {
      "h2": "Days in each month",
      "id": "months"
    },
    {
      "table": {
        "head": [
          "Month",
          "Days",
          "Month",
          "Days"
        ],
        "num": [
          1,
          3
        ],
        "rows": [
          [
            "January",
            "31",
            "July",
            "31"
          ],
          [
            "February",
            "28 or 29",
            "August",
            "31"
          ],
          [
            "March",
            "31",
            "September",
            "30"
          ],
          [
            "April",
            "30",
            "October",
            "31"
          ],
          [
            "May",
            "31",
            "November",
            "30"
          ],
          [
            "June",
            "30",
            "December",
            "31"
          ]
        ],
        "note": "The old mnemonic still works: thirty days hath September, April, June and November; all the rest have thirty-one, excepting February alone."
      }
    },
    {
      "h2": "Leap year rules",
      "id": "leap"
    },
    {
      "p": "A leap year adds 29 February. The Gregorian rule is:"
    },
    {
      "ol": [
        "A year divisible by 4 is a leap year,",
        "unless it is divisible by 100, in which case it is not,",
        "unless it is also divisible by 400, in which case it is."
      ]
    },
    {
      "table": {
        "head": [
          "Year",
          "Divisible by 4?",
          "By 100?",
          "By 400?",
          "Leap year?"
        ],
        "rows": [
          [
            "1900",
            "Yes",
            "Yes",
            "No",
            "No"
          ],
          [
            "2000",
            "Yes",
            "Yes",
            "Yes",
            "Yes"
          ],
          [
            "2024",
            "Yes",
            "No",
            "-",
            "Yes"
          ],
          [
            "2026",
            "No",
            "-",
            "-",
            "No"
          ],
          [
            "2100",
            "Yes",
            "Yes",
            "No",
            "No"
          ]
        ],
        "note": "This rule gives an average year of 365.2425 days, which is within half a minute of the true solar year."
      }
    },
    {
      "h2": "Common uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Contract and notice periods</strong> - when does a 90-day notice actually end?",
        "<strong>Payment terms</strong> such as net 30 or net 45 from an invoice date.",
        "<strong>Project planning</strong> and deadline tracking.",
        "<strong>Visa and travel rules,</strong> particularly rolling windows such as 90 days in any 180.",
        "<strong>Warranty and return windows.</strong>",
        "<strong>Countdowns</strong> to an event or a launch."
      ]
    },
    {
      "p": "If weekends and holidays should be excluded, the <a href=\"/time/business-days\">business days calculator</a> is the right tool. For age specifically, use the <a href=\"/math/age-calculator\">age calculator</a>, which applies the years-months-days convention."
    }
  ],
  "faq": [
    {
      "q": "How do I calculate the number of days between two dates?",
      "a": "Enter both dates and the calculator converts each to a day number and subtracts them, which automatically accounts for varying month lengths and leap years. From 1 January 2026 to 14 September 2026, for example, is 256 days."
    },
    {
      "q": "How do I add days to a date?",
      "a": "Enter the starting date and the number of days to add. The calculator returns the resulting calendar date along with its day of the week. Adding 90 days to 14 September 2026 gives 13 December 2026."
    },
    {
      "q": "What happens when I add a month to 31 January?",
      "a": "The result is clamped to the last valid day of the target month, so you get 28 February in a common year or 29 February in a leap year. There is no 31 February, so some convention is required, and clamping is the standard one."
    },
    {
      "q": "Does the calculator include both the start and end date?",
      "a": "The difference is counted exclusive of the start date, which is the usual convention - from 1 January to 2 January is one day. If your context counts both endpoints, such as some contractual notice periods, add one to the result."
    },
    {
      "q": "How do I calculate working days instead of calendar days?",
      "a": "Use the business days calculator, which excludes Saturdays and Sundays and lets you account for public holidays. Calendar-day arithmetic on this page counts every day equally."
    },
    {
      "q": "What is a leap year and how does it affect the result?",
      "a": "A leap year has 366 days, adding 29 February. Years divisible by 4 are leap years except centuries not divisible by 400, so 1900 was not but 2000 was. Any date range spanning a 29 February is one day longer than a naive calculation suggests."
    },
    {
      "q": "Can I calculate a date in the past?",
      "a": "Yes. Choose subtract instead of add to shift a date backwards, or enter an earlier date as the second date to measure a difference into the past."
    },
    {
      "q": "Why do date calculations sometimes differ by one day?",
      "a": "Usually because of a boundary convention - whether the start date is counted - or because of time zones, where the same instant falls on different calendar dates in different places. For contractual deadlines, always confirm which convention the contract uses."
    }
  ],
  "related": [
    "math/age-calculator",
    "time/business-days",
    "time/timezone-converter",
    "math/percentage-calculator",
    "math/scientific-calculator",
    "math/random-number",
    "math/length-converter",
    "time/time-duration-calculator"
  ]
};

export default content;
