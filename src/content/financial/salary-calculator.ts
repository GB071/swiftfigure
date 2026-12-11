// Converted from the static site on 2026-11-30. This file is now the source.
// Worked examples and tables switched to US/UK-scale dollar figures on
// 2026-11-30; every figure comes from tools/figures/salary-calculator.mts.
import type { ToolContent } from "@/site/types";
import { SALARY_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: SALARY_SOURCES,
  "h1": "Salary Calculator",
  "intro": "Convert salary between hourly, daily, weekly, monthly and annual.",
  "title": "Salary Calculator - Hourly, Daily, Monthly, Yearly",
  "ogTitle": "Salary Calculator - Convert Any Pay Period",
  "description": "Free salary calculator. Convert pay between hourly, daily, weekly, monthly and annual figures using your actual hours and working weeks.",
  "keywords": "salary calculator, hourly to annual salary, annual to hourly, pay converter, wage calculator, monthly salary calculator",
  "features": "Convert between any pay period, custom hours per week and weeks per year",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter your pay",
      "text": "Type the amount you are paid."
    },
    {
      "name": "Select the pay period",
      "text": "Choose whether that figure is hourly, daily, weekly, monthly or annual."
    },
    {
      "name": "Set your hours and weeks",
      "text": "Enter hours worked per week and paid weeks per year."
    },
    {
      "name": "Read every equivalent",
      "text": "The calculator shows the same pay expressed in every other period."
    }
  ],
  "body": [
    {
      "h2": "Converting between pay periods",
      "id": "what"
    },
    {
      "lead": "Job offers arrive in inconsistent units. One role quotes an hourly rate, another a monthly figure, a third an annual package. Comparing them means converting everything to the same basis - and that requires knowing not just the money but the hours behind it."
    },
    {
      "p": "This calculator converts in any direction, using your actual hours per week and paid weeks per year rather than assuming a standard. That matters: the same annual salary is a very different deal at 35 hours a week than at 55."
    },
    {
      "takeaways": [
        "Annual pay = hourly rate × hours per week × weeks per year.",
        "The standard full-time assumption is 40 hours × 52 weeks = 2,080 hours a year. US federal pay rules divide an annual salary by 2,087 hours instead.",
        "Monthly pay is annual ÷ 12, not weekly × 4 - there are about 4.33 weeks in a month.",
        "These are gross figures; tax and deductions come out separately.",
        "Always compare offers on hourly rate, since that is the only measure that accounts for hours worked."
      ]
    },
    {
      "h2": "The conversion formulas",
      "id": "formulas"
    },
    {
      "formula": "Annual = Hourly × Hours per week × Weeks per year<br><br>Hourly = Annual ÷ (Hours per week × Weeks per year)<br><br>Monthly = Annual ÷ 12<br><br>Weekly = Annual ÷ Weeks per year<br><br>Daily = Weekly ÷ 5 (the calculator assumes a five-day week)"
    },
    {
      "callout": "<strong>A month is not four weeks.</strong> There are 52 weeks in a year and 12 months, so the average month is about 4.33 weeks. Multiplying weekly pay by 4 understates monthly pay by roughly 8%, which over a year is nearly a month's salary.",
      "warn": true
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "An hourly rate of $45, working 40 hours a week for 52 weeks:"
    },
    {
      "ul": [
        "Annual = $45 × 40 × 52 = <strong>$93,600</strong>",
        "Monthly = $93,600 ÷ 12 = <strong>$7,800</strong>",
        "Weekly = $45 × 40 = <strong>$1,800</strong>",
        "Daily (a fifth of the week) = $1,800 ÷ 5 = <strong>$360</strong>"
      ]
    },
    {
      "h2": "Standard working hours reference",
      "id": "hours"
    },
    {
      "table": {
        "head": [
          "Pattern",
          "Hours/week",
          "Weeks/year",
          "Total hours",
          "Note"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "Full time",
            "40",
            "52",
            "2,080",
            "The usual default assumption"
          ],
          [
            "Full time with 4 weeks leave",
            "40",
            "48",
            "1,920",
            "If leave is unpaid"
          ],
          [
            "Standard UK week",
            "37.5",
            "52",
            "1,950",
            "Excludes an unpaid lunch break"
          ],
          [
            "Part time",
            "20",
            "52",
            "1,040",
            "Half of full time"
          ],
          [
            "Six-day week",
            "48",
            "52",
            "2,496",
            "Common in some sectors"
          ]
        ],
        "note": "Salaried employees are normally paid for holiday, so 52 weeks is the right figure. Contractors paid only for days worked should use 46 to 48."
      }
    },
    {
      "callout": "<strong>The quick mental conversion.</strong> To turn an hourly rate into a rough annual salary, double it and add three zeros. A rate of $25 an hour is about $50,000 a year (exactly $52,000 at 2,080 hours). It works because 2,080 hours is close to 2,000."
    },
    {
      "h2": "Gross pay is not take-home pay",
      "id": "gross-net"
    },
    {
      "p": "Everything on this page is gross - the figure before anything is deducted. What actually reaches your account is lower, typically by a substantial margin."
    },
    {
      "ul": [
        "<strong>Income tax,</strong> at whatever rate your total income attracts.",
        "<strong>Social security contributions,</strong> such as Social Security and Medicare in the US or National Insurance in the UK, usually a percentage of pay.",
        "<strong>State or local income tax</strong> in some places.",
        "<strong>Health insurance premiums</strong> where deducted at source.",
        "<strong>Pension contributions,</strong> voluntary or mandatory."
      ]
    },
    {
      "p": "Check the current rates published by your tax authority to estimate what remains after income tax and other deductions."
    },
    {
      "h2": "Total compensation is not salary",
      "id": "total-compensation"
    },
    {
      "p": "Job offers sometimes quote total compensation: everything the employer spends on you, which is more than the salary you are paid. It can include:"
    },
    {
      "ul": [
        "Base salary - the part you actually see in your pay",
        "Employer retirement contributions, such as a 401(k) match in the US or employer pension contributions in the UK",
        "Health, dental and life insurance paid on your behalf",
        "Performance bonuses, which are usually variable and not guaranteed",
        "Stock or equity awards, which may vest over several years"
      ]
    },
    {
      "callout": "<strong>Compare like with like.</strong> When weighing offers, separate the guaranteed base salary from benefits and variable pay, and ask what the take-home pay would be rather than relying on a headline total."
    },
    {
      "h2": "Comparing two job offers properly",
      "id": "comparing"
    },
    {
      "ol": [
        "<strong>Convert both to an hourly rate</strong> using the real hours each job expects, not the contractual ones.",
        "<strong>Count paid leave</strong> - 30 days of holiday instead of 15 means three fewer working weeks a year for the same salary.",
        "<strong>Value the benefits</strong> that would otherwise cost you money: health insurance, pension matching, transport, meals.",
        "<strong>Separate guaranteed from variable pay.</strong> A bonus that depends on company performance is not salary.",
        "<strong>Adjust for cost of living</strong> if the roles are in different cities.",
        "<strong>Include commuting time and cost,</strong> which is unpaid but very real."
      ]
    },
    {
      "p": "A higher headline salary at 55 hours a week is frequently a lower hourly rate than a modest one at 38. The hourly figure is what makes that visible."
    }
  ],
  "faq": [
    {
      "q": "How do I convert an hourly wage to an annual salary?",
      "a": "Multiply the hourly rate by hours worked per week, then by paid weeks per year. At $45 an hour for 40 hours a week over 52 weeks, that is $45 × 40 × 52 = $93,600 a year."
    },
    {
      "q": "How many working hours are in a year?",
      "a": "The standard full-time assumption is 2,080 hours, which is 40 hours a week for 52 weeks. If your leave is unpaid, use 48 weeks for 1,920 hours. A 37.5 hour week over 52 weeks gives 1,950."
    },
    {
      "q": "How do I convert weekly pay to monthly?",
      "a": "Multiply weekly pay by 52 and divide by 12, or equivalently multiply by 4.333. Do not simply multiply by 4 - that understates monthly pay by about 8 percent, which adds up to nearly a month of salary over a year."
    },
    {
      "q": "Is this calculator showing gross or net pay?",
      "a": "Gross - the figure before income tax, social security contributions and any other deductions. Net take-home pay is meaningfully lower; your tax authority publishes the current rates you need to estimate it."
    },
    {
      "q": "What is the difference between total compensation and salary?",
      "a": "Total compensation is everything the employer spends on you, including retirement contributions, insurance and variable bonuses or stock. Your salary is the guaranteed amount paid to you, and your take-home pay is what remains after taxes and deductions."
    },
    {
      "q": "How do I compare two job offers with different hours?",
      "a": "Convert both to an hourly rate using the hours each job realistically expects rather than the contractual figure. A higher salary at 55 hours a week is often a lower hourly rate than a modest one at 38, and the hourly comparison is what makes that visible."
    },
    {
      "q": "Should I use 48 or 52 weeks per year?",
      "a": "Use 52 if you are a salaried employee whose holiday is paid, since you are paid for all 52 weeks. Use 46 to 48 if you are a contractor or freelancer paid only for days actually worked, because unpaid leave reduces your billable weeks."
    },
    {
      "q": "Is a quick way to estimate annual salary from an hourly rate?",
      "a": "Double the hourly rate and add three zeros. A rate of $25 an hour is roughly $50,000 a year. The shortcut works because full-time hours of 2,080 are close to 2,000."
    }
  ],
  "related": [
    "financial/paycheck-calculator",
    "financial/uk-take-home-pay-calculator",
    "business/freelance-rate",
    "business/roi-calculator",
    "business/profit-margin",
    "math/percentage-calculator",
    "financial/loan-calculator",
    "financial/investment-calculator",
    "financial/compound-interest-calculator",
    "everyday/tip-calculator"
  ]
};

export default content;
