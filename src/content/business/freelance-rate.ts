// Converted from the static site on 2026-11-30. This file is now the source.
// Worked examples and tables switched to US/UK-scale dollar figures on
// 2026-11-30; every figure comes from tools/figures/freelance-rate.mts.
// Rate to salary section added 2026-12-10, figures from the same script.
import type { ToolContent } from "@/site/types";
import { FREELANCE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: FREELANCE_SOURCES,
  "h1": "Freelance Hourly Rate",
  "intro": "Reverse-calculate the hourly rate you need to charge to hit your take-home target, or turn a day or hourly rate into a yearly salary.",
  "title": "Freelance Rate Calculator - Set Your Hourly Rate",
  "ogTitle": "Freelance Rate Calculator - Set Your Hourly Rate",
  "description": "Free freelance hourly rate calculator. Work backwards from your target take-home pay, expenses, tax and billable hours to the rate you must charge.",
  "keywords": "freelance rate calculator, hourly rate calculator, contractor rate, day rate calculator, what should I charge, freelance pricing",
  "features": "Works backwards from target income, accounts for expenses tax and non-billable time",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Set your target take-home",
      "text": "Enter what you want to earn after tax and expenses."
    },
    {
      "name": "Add your business expenses",
      "text": "Include software, equipment, insurance, accounting and workspace costs."
    },
    {
      "name": "Enter your tax rate",
      "text": "Use your expected effective rate, including self-employment contributions."
    },
    {
      "name": "Set working weeks and billable hours",
      "text": "Be realistic - billable hours are far fewer than working hours."
    },
    {
      "name": "Read your rate",
      "text": "The calculator shows the hourly, daily and project rate you need to charge."
    },
    {
      "name": "Or go from rate to salary",
      "text": "Switch to the Rate to salary tab to see what a day or hourly rate is worth as a yearly salary before tax."
    }
  ],
  "body": [
    {
      "h2": "Why freelancers under-price",
      "id": "what"
    },
    {
      "lead": "The most common mistake in freelance pricing is taking a former salary, dividing by 2,080 hours, and quoting that as an hourly rate. It produces a number that is often a third to a half of what is actually needed - and it is the single biggest reason capable freelancers struggle financially."
    },
    {
      "p": "Three things break that calculation. You pay your own business expenses. You pay tax that an employer previously handled, often at a higher effective rate. And crucially, you cannot bill for anywhere near every hour you work - sales, admin, invoicing, learning and unpaid proposals all consume time that no client pays for."
    },
    {
      "p": "This calculator works backwards from what you need, through all three of those layers, to the rate you must actually charge."
    },
    {
      "takeaways": [
        "Rate = (target take-home ÷ (1 - tax rate) + expenses) ÷ billable hours.",
        "Billable hours are often only 50-75% of working hours, not 100% (a rough working assumption).",
        "A former salary divided by 2,080 hours is often a third to a half of the rate you need.",
        "Every unbilled hour must be paid for by the hours you do bill.",
        "Raising your rate is almost always easier than finding more hours."
      ]
    },
    {
      "h2": "The calculation",
      "id": "formula"
    },
    {
      "formula": "Gross needed = Target take-home ÷ (1 - Tax rate) + Annual expenses<br><br>Billable hours = Working weeks × Billable hours per week<br><br>Hourly rate = Gross needed ÷ Billable hours"
    },
    {
      "p": "Note the order. Tax is charged on your profit after allowable business expenses, so only the take-home target is grossed up: dividing it by (1 - tax rate) gives the profit you need before tax, and the expenses are then added on top. Use an effective tax rate on profit, including self-employment contributions."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Target take-home $75,000, business expenses $12,000, effective tax rate 25%, 46 working weeks, 25 billable hours a week:"
    },
    {
      "ul": [
        "Gross needed = $75,000 ÷ 0.75 + $12,000 = $100,000 + $12,000 = <strong>$112,000</strong>",
        "Billable hours = 46 × 25 = <strong>1,150 hours</strong>",
        "Hourly rate = $112,000 ÷ 1,150 ≈ <strong>$97 per hour</strong> ($97.39)",
        "Day rate (8 hours) ≈ <strong>$779</strong>"
      ]
    },
    {
      "p": "Compare that with the naive calculation: $75,000 ÷ 2,080 = $36 an hour. The correct rate is about 2.7 times higher - and the naive figure would leave this freelancer badly short."
    },
    {
      "h2": "Rate to salary: what a rate is worth",
      "id": "rate-to-salary"
    },
    {
      "p": "The <strong>Rate to salary</strong> tab works the other way round. Enter a day rate or an hourly rate, how many days or hours you expect to bill in a year, and your yearly business costs. It shows the yearly salary that rate is equal to, before tax, so you can compare a contract offer with a salaried job."
    },
    {
      "formula": "Yearly billings = Rate × Billable days (or hours) per year<br><br>Equivalent salary before tax = Yearly billings - Yearly business costs"
    },
    {
      "p": "Example: a day rate of $550, 180 billable days a year and $9,000 of business costs:"
    },
    {
      "ul": [
        "Yearly billings = $550 × 180 = <strong>$99,000</strong>",
        "Equivalent salary = $99,000 - $9,000 = <strong>$90,000</strong> before tax ($7,500 a month)",
        "Hourly equivalent (8-hour day) = <strong>$68.75</strong>, over 1,440 billable hours"
      ]
    },
    {
      "p": "The two tabs use the same formula. Put $90,000 as the take-home, $9,000 of expenses and a 0% tax rate into the Salary to rate tab with 1,440 billable hours, and it gives back $68.75 an hour, or $550 a day."
    },
    {
      "h2": "The billable hours problem",
      "id": "billable"
    },
    {
      "p": "This is the input people get most wrong. A 40-hour working week does not contain 40 billable hours."
    },
    {
      "table": {
        "head": [
          "Activity",
          "Typical hours per week",
          "Billable?"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Client work",
            "25",
            "Yes"
          ],
          [
            "Sales, proposals and calls",
            "5",
            "No"
          ],
          [
            "Admin, invoicing and chasing payment",
            "3",
            "No"
          ],
          [
            "Marketing and content",
            "3",
            "No"
          ],
          [
            "Learning and professional development",
            "2",
            "No"
          ],
          [
            "Accounts and compliance",
            "2",
            "No"
          ]
        ],
        "note": "That is 40 hours worked and 25 billed - a 62.5% utilization rate, a reasonable working assumption for an established freelancer. New freelancers are often lower."
      }
    },
    {
      "callout": "<strong>Every unbilled hour is paid for by a billed one.</strong> At 62.5% utilization, each billable hour has to carry 0.6 hours of unbillable work. That is not overhead you can eliminate - it is the actual cost of running a business rather than having a job."
    },
    {
      "h2": "Expenses freelancers forget",
      "id": "expenses"
    },
    {
      "ul": [
        "<strong>Software subscriptions</strong> - design tools, hosting, cloud storage, project management.",
        "<strong>Hardware,</strong> amortized over its replacement cycle rather than treated as a one-off.",
        "<strong>Professional indemnity and liability insurance.</strong>",
        "<strong>Accounting and legal fees,</strong> including tax filing.",
        "<strong>Workspace</strong> - a coworking desk, or a fair share of home costs.",
        "<strong>Internet, phone and utilities</strong> attributable to work.",
        "<strong>Training, courses and conferences.</strong>",
        "<strong>Marketing</strong> - website, portfolio hosting, advertising.",
        "<strong>Payment processing fees,</strong> which quietly take 2-3% of everything.",
        "<strong>Bad debt</strong> - assume some invoices will be paid late or never."
      ]
    },
    {
      "h2": "What employment gave you for free",
      "id": "benefits"
    },
    {
      "p": "A salary is not just the money. Going freelance means self-funding everything that came bundled with it, and your rate has to cover all of it."
    },
    {
      "table": {
        "head": [
          "Benefit",
          "Typical value",
          "Now your responsibility"
        ],
        "rows": [
          [
            "Paid holiday",
            "At least 5.6 weeks in the UK; none required by US law",
            "Unpaid time off - build it into working weeks"
          ],
          [
            "Sick leave",
            "Variable",
            "No income when you cannot work"
          ],
          [
            "Employer pension contribution",
            "At least 3% of qualifying earnings in the UK; often more",
            "Fund your own retirement"
          ],
          [
            "Health insurance",
            "Substantial",
            "Buy your own policy"
          ],
          [
            "Equipment and software",
            "Provided",
            "Buy and replace it yourself"
          ],
          [
            "Steady income",
            "Guaranteed monthly",
            "Feast and famine, plus late payers"
          ]
        ]
      }
    },
    {
      "h2": "Hourly, day rate or fixed price?",
      "id": "pricing-models"
    },
    {
      "table": {
        "head": [
          "Model",
          "Advantages",
          "Drawbacks",
          "Best for"
        ],
        "rows": [
          [
            "Hourly",
            "Simple, fair on scope changes",
            "Penalizes efficiency; caps your income",
            "Open-ended or unclear work"
          ],
          [
            "Day rate",
            "Fewer arguments about hours",
            "Awkward for short tasks",
            "On-site or block-booked work"
          ],
          [
            "Fixed project price",
            "Rewards speed; clients prefer certainty",
            "Scope creep is a serious risk",
            "Well-defined deliverables"
          ],
          [
            "Monthly retainer",
            "Predictable income both ways",
            "Can become an unbounded commitment",
            "Ongoing relationships"
          ],
          [
            "Value-based",
            "Highest earning potential",
            "Requires demonstrable business impact",
            "Work with measurable outcomes"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Hourly billing punishes competence.</strong> The better you get, the faster you finish, and the less you earn for the same result. Moving toward fixed-price or value-based pricing as you gain experience is how freelancers escape that trap - but it requires tightly defined scope and a written change process."
    },
    {
      "h2": "Raising your rate",
      "id": "raising"
    },
    {
      "ol": [
        "<strong>Start with new clients.</strong> Quote the new rate to everyone who has not worked with you before, and see what happens.",
        "<strong>Give existing clients notice.</strong> Thirty to sixty days is fair and rarely contested.",
        "<strong>Raise annually as a matter of routine,</strong> even modestly. Costs rise every year; rates should too.",
        "<strong>Justify with outcomes, not effort.</strong> Clients pay for results, not for how hard the work was.",
        "<strong>Accept that some clients will leave.</strong> If none do, your rate was almost certainly too low.",
        "<strong>Re-run this calculator each year,</strong> because your target income and expenses both change."
      ]
    }
  ],
  "faq": [
    {
      "q": "What salary is my day rate equal to?",
      "a": "Multiply the day rate by the days you will actually bill in a year, then subtract your business costs. A $550 day rate over 180 billable days with $9,000 of costs is $90,000 a year before tax. The Rate to salary tab does this for a day or an hourly rate."
    },
    {
      "q": "How do I calculate my freelance hourly rate?",
      "a": "Divide your target take-home pay by one minus your tax rate to gross it up (tax is charged on profit after expenses), add your annual business expenses, then divide by your realistic annual billable hours. The billable hours figure is the one people get wrong most often."
    },
    {
      "q": "Why can I not just divide my old salary by 2,080?",
      "a": "Because that ignores three things: business expenses you now pay yourself, higher self-employment tax, and the fact that you cannot bill every hour you work. The correct rate is typically two to three times the naive figure."
    },
    {
      "q": "How many hours a week can I actually bill?",
      "a": "As a rough working assumption, an established freelancer might bill 25 to 30 hours out of a 40-hour week, a utilization rate of about 60 to 75 percent. New freelancers are frequently below 50 percent because sales and marketing consume more time. Sales, admin, invoicing and learning are all unbillable but unavoidable."
    },
    {
      "q": "How many weeks a year should I plan to work?",
      "a": "Around 46 to 48. That allows for holiday, public holidays, illness and quiet periods between contracts. Using 52 assumes you never take a day off and never have a gap between clients, which is not realistic."
    },
    {
      "q": "Should I charge hourly or a fixed project price?",
      "a": "Hourly is safer for open-ended work but caps your income and penalizes efficiency. Fixed pricing rewards speed and gives clients certainty, but requires tightly defined scope and a written change process. Most freelancers move towards fixed pricing as they gain experience."
    },
    {
      "q": "What is a day rate and how does it relate to hourly?",
      "a": "A day rate is usually your hourly rate times seven or eight hours, sometimes with a small discount for a guaranteed full day. It suits on-site or block-booked work where counting individual hours would be impractical."
    },
    {
      "q": "How much should I set aside for tax?",
      "a": "It depends on your jurisdiction and income, but 25 to 35 percent of gross is a common working assumption for self-employed people once income tax and social contributions are included. Set it aside in a separate account as invoices are paid rather than finding it at year end."
    },
    {
      "q": "How often should I raise my rate?",
      "a": "At least annually. Your costs rise every year and your skills improve, so a static rate is a real-terms pay cut. Apply the new rate to new clients immediately and give existing clients 30 to 60 days notice. If no client ever objects, your rate was too low."
    }
  ],
  "related": [
    "financial/salary-calculator",
    "business/profit-margin",
    "business/roi-calculator",
    "math/percentage-calculator",
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "financial/loan-calculator",
    "everyday/tip-calculator"
  ]
};

export default content;
