// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { AGE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: AGE_SOURCES,
  "h1": "Age Calculator",
  "intro": "Calculate your exact age in years, months and days, your age in total months, weeks and days, and the time to your next birthday.",
  "title": "Age Calculator - Exact Age in Years, Months, Days",
  "ogTitle": "Age Calculator - Exact Age in Years, Months, Days",
  "description": "Free age calculator. Enter a date of birth to get your exact age in years, months and days, plus total weeks, days, hours and your next birthday.",
  "keywords": "age calculator, date of birth calculator, exact age, how old am I, age in days, birthday countdown",
  "features": "Exact age in years months and days, totals in weeks and days, next birthday countdown",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter the date of birth",
      "text": "Pick the birth date from the calendar."
    },
    {
      "name": "Optionally change the \"as of\" date",
      "text": "Calculate age at any past or future date, not just today."
    },
    {
      "name": "Read the result",
      "text": "The calculator shows exact age in years, months and days, plus totals and the next birthday."
    }
  ],
  "body": [
    {
      "h2": "How age is actually calculated",
      "id": "what"
    },
    {
      "lead": "Calculating an exact age sounds trivial and is surprisingly fiddly. Subtracting the birth year from the current year gives an answer that is wrong for roughly half the year, and months contain different numbers of days, so \"one month later\" is not a fixed quantity."
    },
    {
      "p": "This calculator does it properly. It counts complete years first, then complete months from the last birthday, then the remaining days - the everyday convention. Some legal rules differ: US Social Security, for example, treats an age as reached the day before the birthday."
    },
    {
      "takeaways": [
        "Age is counted as complete years, then complete months, then remaining days.",
        "Simply subtracting birth year from current year is wrong before your birthday each year.",
        "Month lengths vary, so the days remainder depends on which months you crossed.",
        "A leap-year birthday on 29 February is observed on 28 February or 1 March in common years; this calculator uses 28 February.",
        "Different countries occasionally use different age-reckoning conventions."
      ]
    },
    {
      "h2": "How to use this age calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter the date of birth</strong> using the date picker.",
        "<strong>Change the second date if you need to.</strong> It defaults to today, but you can calculate age at any date - useful for eligibility cut-offs.",
        "<strong>Read the breakdown.</strong> The main figure is years, months and days; the totals show the same span in other units."
      ]
    },
    {
      "h2": "The calculation, step by step",
      "id": "method"
    },
    {
      "steps": [
        "<strong>Subtract the birth year from the target year.</strong> That is your provisional age in years.",
        "<strong>Check whether the birthday has happened yet</strong> in the target year. If not, subtract one year.",
        "<strong>Count complete months</strong> from the most recent birthday to the target date.",
        "<strong>Count the remaining days</strong> from the last monthly anniversary to the target date."
      ]
    },
    {
      "p": "Months have different lengths, so the anniversary of a 29th, 30th or 31st does not exist in every month. This calculator moves it to the last day of that month: born 31 January, you complete your first month on 28 February (29 February in a leap year), so on 1 March 2023 you are 1 month and 1 day old. Born 31 March, the monthly anniversary in April is 30 April. A 29 February birthday follows the same rule and falls on 28 February in common years."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Born 15 June 1990, calculating on 14 September 2026:"
    },
    {
      "ul": [
        "2026 - 1990 = 36 provisional years",
        "The birthday on 15 June 2026 has already passed, so the age stays at <strong>36 years</strong>",
        "From 15 June 2026 to 15 August 2026 is <strong>2 complete months</strong>; 15 September has not arrived yet",
        "From 15 August to 14 September is <strong>30 days</strong>",
        "Exact age: <strong>36 years, 2 months, 30 days</strong>"
      ]
    },
    {
      "h2": "The same age in different units",
      "id": "units"
    },
    {
      "p": "For a person aged exactly 36:"
    },
    {
      "table": {
        "head": [
          "Unit",
          "Approximate total",
          "How it is derived"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Years",
            "36",
            "Complete years lived"
          ],
          [
            "Months",
            "432",
            "36 × 12"
          ],
          [
            "Weeks",
            "1,878",
            "Total days ÷ 7"
          ],
          [
            "Days",
            "13,149",
            "Including 9 leap days"
          ],
          [
            "Hours",
            "315,576",
            "Days × 24"
          ],
          [
            "Minutes",
            "18,934,560",
            "Hours × 60"
          ]
        ],
        "note": "Day totals depend on exactly which leap years fall inside the span, which is why the calculator counts actual calendar days rather than multiplying by 365.25."
      }
    },
    {
      "h2": "Leap years and 29 February",
      "id": "leap"
    },
    {
      "p": "A leap year has 366 days. The rule is more subtle than \"every four years\":"
    },
    {
      "ul": [
        "A year divisible by 4 is a leap year,",
        "<strong>unless</strong> it is divisible by 100,",
        "<strong>unless</strong> it is also divisible by 400."
      ]
    },
    {
      "p": "So 1900 was not a leap year, but 2000 was. The rule makes the average calendar year 365.2425 days, within about half a minute of the solar year (about 365.2422 days)."
    },
    {
      "callout": "<strong>Birthdays on 29 February.</strong> People born on a leap day - sometimes called leaplings - have a real birthday only once every four years. In common years the birthday is conventionally observed on 28 February or 1 March (this calculator uses 28 February, for both the age and the next birthday), and different jurisdictions take different views for legal purposes such as reaching the age of majority."
    },
    {
      "h2": "What people use an age calculator for",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Official forms</strong> that require age in years, months and days at a specific date.",
        "<strong>Eligibility checks</strong> - school admission cut-offs, retirement dates, insurance age bands, visa rules.",
        "<strong>Medical and developmental contexts,</strong> where pediatric dosing and milestones are age-specific.",
        "<strong>Legal thresholds</strong> that turn on an exact date rather than a birthday year.",
        "<strong>Work anniversaries and service length</strong> for leave entitlement or long-service awards.",
        "<strong>Curiosity</strong> - how many days you have been alive is a surprisingly compelling number."
      ]
    },
    {
      "p": "For measuring an interval between two arbitrary dates rather than an age, the <a href=\"/time/date-calculator\">date calculator</a> is the better tool, and the <a href=\"/time/business-days\">business days calculator</a> excludes weekends."
    }
  ],
  "faq": [
    {
      "q": "How do I calculate my exact age?",
      "a": "Count complete years from your birth date to today, then complete months from your last birthday, then the days remaining. Simply subtracting the birth year from the current year gives an answer that is one year too high until your birthday has passed."
    },
    {
      "q": "Why does my age in days not match 365 times my age in years?",
      "a": "Because leap years add an extra day roughly every four years. Someone aged 36 has lived through about nine leap days, so their day count is nine higher than a flat 365-per-year calculation would suggest. This calculator counts actual calendar days."
    },
    {
      "q": "What is a leap year?",
      "a": "A year with 366 days instead of 365. A year is a leap year if it is divisible by 4, except that years divisible by 100 are not, unless they are also divisible by 400. So 1900 was not a leap year but 2000 was."
    },
    {
      "q": "When do people born on 29 February celebrate their birthday?",
      "a": "Conventionally on 28 February or 1 March in common years, with practice varying by family and by country. This calculator counts the birthday as 28 February in common years, so someone born on 29 February 2000 turns 26 on 28 February 2026; on 1 December 2026 their next birthday is shown as 28 February 2027, and on 1 December 2027 as 29 February 2028. For legal purposes such as reaching the age of majority, different jurisdictions specify different rules, so it is worth checking locally."
    },
    {
      "q": "Can I calculate age at a past or future date?",
      "a": "Yes. Change the second date from today to any date you need. This is useful for eligibility questions such as school admission cut-offs, where what matters is age on a specific date rather than age now."
    },
    {
      "q": "Why do months make age calculation complicated?",
      "a": "Because months are not equal in length. Moving forward one month from 31 January is ambiguous, because February has no 31st. This calculator counts complete monthly anniversaries first and days afterwards, and moves a missing anniversary to the last day of the month (31 January plus one month is 28 February), the same rule it uses for 29 February birthdays."
    },
    {
      "q": "How many days have I been alive?",
      "a": "Enter your date of birth and the calculator shows the exact number of days, counting actual calendar days including every leap day in the span. As a rough guide, 30 years is around 10,957 days and 50 years around 18,262."
    },
    {
      "q": "Do all countries calculate age the same way?",
      "a": "Mostly, but not entirely. The convention used here - complete years since birth - is the international norm. A few traditional systems count differently, for example counting a newborn as one year old, though official use of those systems has largely been discontinued."
    }
  ],
  "related": [
    "time/date-calculator",
    "time/business-days",
    "math/percentage-calculator",
    "time/timezone-converter",
    "math/scientific-calculator",
    "generators/random-number",
    "conversion/length-converter",
    "conversion/temperature-converter"
  ]
};

export default content;
