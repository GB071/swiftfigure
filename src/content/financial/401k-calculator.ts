// Written for US readers on 2026-11-30; updated to the 2027 limits on 2026-12-04. Every figure
// comes from tools/figures/401k-calculator.mts; official limits and their
// sources are in src/formulas/retirement-401k.ts.
import type { ToolContent } from "@/site/types";
import { K401_SOURCES } from "@/formulas/retirement-401k";

const content: ToolContent = {
  h1: "401(k) Calculator",
  intro: "Project your 401(k) balance at retirement from your salary, contribution rate, employer match and expected return.",
  title: "401(k) Calculator - Balance at Retirement With Employer Match",
  description:
    "Free 401(k) calculator. See your balance at retirement with salary raises, employer match, 2027 contribution limits and catch-ups, plus a year-by-year table.",
  keywords:
    "401k calculator, 401(k) calculator, 401k retirement calculator, employer match calculator, 401k growth calculator, 401k contribution limit 2027, catch-up contributions, 403b calculator",
  features:
    "Balance at retirement, your contributions, employer contributions and investment growth, annual salary increases, employer match with a cap, 2027 contribution limit with age 50+ and age 60-63 catch-ups, monthly compounding, year-by-year table",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your ages", text: "Enter your current age and the age you plan to retire." },
    { name: "Enter your balance and salary", text: "Enter what is in your 401(k) today, your annual salary, and the raise you expect each year." },
    { name: "Enter your contribution", text: "Enter the percentage of your salary you contribute each year." },
    {
      name: "Enter the employer match",
      text: "Enter the match rate and the salary percentage it applies up to. For 50% up to 6%, enter 50 and 6.",
    },
    { name: "Enter an expected return", text: "Enter the average yearly return you expect on your investments." },
    { name: "Read the projection", text: "See your balance at retirement, what you, your employer and investment growth each contributed, and the year-by-year table." },
  ],
  body: [
    { h2: "What this 401(k) calculator shows", id: "what" },
    {
      lead: "Enter your age, salary, contribution rate and employer match to see what your 401(k) could be worth when you retire. With the default inputs, a 35-year-old earning <strong>$75,000</strong> with <strong>$25,000</strong> already saved, contributing 8% of pay with a 50% match on the first 6%, a 3% yearly raise and a 7% return, would have about <strong>$1,293,602</strong> at 65.",
    },
    {
      p: "Of that balance, $285,452 would be your own contributions, $107,045 would come from your employer, $25,000 is the starting balance, and $876,105 would be investment growth. The year-by-year table shows how growth overtakes contributions as the balance gets bigger. The same maths applies to a 403(b) or a governmental 457(b) plan, which share the same employee limit.",
    },
    {
      takeaways: [
        "The 2027 employee contribution limit is $25,500, plus a catch-up of $8,500 from age 50 or $11,750 at ages 60 to 63.",
        "An employer match is part of your pay: contribute at least enough to get all of it.",
        "Time matters most. Starting at 25 instead of 35 gives more than twice the balance at 65 in the example below.",
        "The figures are in future dollars and are not adjusted for inflation.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your current age and retirement age.</strong> The calculator projects one row per year from now until the year before you retire.",
        "<strong>Enter your current 401(k) balance</strong>, including any old plans you have rolled in.",
        "<strong>Enter your salary and expected raise.</strong> The salary rises by that percentage at the start of each year after the first.",
        "<strong>Enter your contribution as a percentage of salary.</strong> Include both traditional and Roth contributions; they share one limit.",
        '<strong>Enter the employer match.</strong> A common formula is "50% of contributions up to 6% of pay". Enter 50 and 6. For a dollar-for-dollar match on the first 4%, enter 100 and 4. Enter 0 if there is no match.',
        "<strong>Enter an expected annual return</strong> after fund fees. The default 7% is an assumption, not a forecast.",
      ],
    },

    { h2: "How the projection is calculated", id: "formula" },
    {
      formula:
        "Your contribution = min(Salary x Your % , Limit for your age)<br><br>Employer contribution = Match % x min(Your contribution, Salary x Match cap %)<br><br>Monthly growth rate = (1 + r)<sup>1/12</sup> - 1",
      where: [
        "Salary in year n = Starting salary x (1 + raise)<sup>n - 1</sup>",
        "Limit = $25,500, or $34,000 at age 50 to 59 and 64 and over, or $37,250 at ages 60 to 63",
        "r = expected annual return",
      ],
    },
    {
      p: "Each year's contributions are paid in 12 equal monthly amounts at the end of each month, as they would be from monthly paychecks, and the balance compounds monthly. The monthly rate is chosen so that a full year with no contributions grows by exactly the annual return: at 7%, $25,000 left alone for a year becomes $26,750. The age used for the catch-up is your current age plus the number of years elapsed, treated as your age at the end of that year.",
    },
    {
      p: "Limits are held at their 2027 amounts for every future year. In reality the IRS raises the base limit and the age 50 catch-up with inflation most years, so a projection for someone who maxes out their 401(k) is conservative. The calculator also applies two less familiar limits: employee and employer contributions together (catch-ups excluded) cannot exceed $75,000 a year, and pay above $375,000 is ignored when working out percentages.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "A 30-year-old earns $60,000, has $10,000 in a 401(k) and plans to retire at 67. They contribute 6%, their employer matches 100% of contributions up to 4% of pay, salary rises 3% a year and the investments return 7% a year.",
    },
    {
      ul: [
        "Year 1: they contribute 6% x $60,000 = <strong>$3,600</strong>; the employer matches 100% of the first 4% of pay, <strong>$2,400</strong>",
        "End of year 1: <strong>$16,890</strong>, of which $890 is growth",
        "End of year 10, age 39: <strong>$116,119</strong>",
        "End of year 20, age 49: <strong>$358,042</strong>",
        "At 67, after 37 years: <strong>$1,551,912</strong>",
      ],
    },
    {
      p: "Over the 37 years they put in $238,227 and their employer adds $158,818. The other $1,144,866 is investment growth, almost three quarters of the final balance.",
    },

    { h2: "How your contribution rate changes the result", id: "rate" },
    {
      p: "Default inputs (age 35 to 65, $25,000 balance, $75,000 salary rising 3%, 50% match up to 6%, 7% return), changing only your contribution rate.",
    },
    {
      table: {
        head: ["You contribute", "Your contributions", "Employer contributions", "Balance at 65"],
        num: [0, 1, 2, 3],
        rows: [
          ["3%", "$107,045", "$53,522", "$641,655"],
          ["4%", "$142,726", "$71,363", "$792,104"],
          ["6%", "$214,089", "$107,045", "$1,093,003"],
          ["8%", "$285,452", "$107,045", "$1,293,602"],
          ["10%", "$356,816", "$107,045", "$1,494,201"],
          ["15%", "$535,223", "$107,045", "$1,995,699"],
        ],
        note: "Employer contributions stop growing above 6% because the match only applies to the first 6% of pay.",
      },
    },
    {
      callout:
        "<strong>Do not leave the match on the table.</strong> Contributing 3% instead of 6% in the example above gives up $53,522 of employer money and ends with $451,348 less at 65 once growth is counted.",
    },

    { h2: "How the return assumption changes the result", id: "returns" },
    {
      table: {
        head: ["Annual return", "Investment growth", "Balance at 65"],
        num: [0, 1, 2],
        rows: [
          ["4%", "$349,156", "$766,653"],
          ["5%", "$489,860", "$907,357"],
          ["6%", "$662,868", "$1,080,365"],
          ["7%", "$876,105", "$1,293,602"],
          ["8%", "$1,139,462", "$1,556,959"],
        ],
        note: "Default inputs. Contributions are the same in every row: $285,452 from you and $107,045 from your employer.",
      },
    },
    {
      p: "Real returns vary from year to year and the order of good and bad years matters near retirement. Try a lower return to see a cautious case, and remember that higher fund fees reduce your return directly.",
    },

    { h2: "The cost of starting later", id: "start" },
    {
      p: "Starting from a zero balance with the default salary, contribution, match and return, retiring at 65:",
    },
    {
      table: {
        head: ["Start at age", "Years saving", "Total contributed (you and employer)", "Balance at 65"],
        num: [0, 1, 2, 3],
        rows: [
          ["25", "40", "$622,060", "$2,492,243"],
          ["30", "35", "$498,812", "$1,673,079"],
          ["35", "30", "$392,497", "$1,103,296"],
          ["40", "25", "$300,789", "$709,356"],
          ["45", "20", "$221,681", "$439,100"],
          ["50", "15", "$153,441", "$255,570"],
        ],
        note: "Each saver starts on a $75,000 salary at the age shown, rising 3% a year; 8% contribution, 50% match up to 6%, 7% return.",
      },
    },

    { h2: "2027 contribution limits and catch-ups", id: "limits" },
    {
      table: {
        head: ["Age at the end of the year", "Base limit", "Catch-up", "Total you can contribute"],
        num: [1, 2, 3],
        rows: [
          ["Under 50", "$25,500", "$0", "$25,500"],
          ["50 to 59, or 64 and over", "$25,500", "$8,500", "$34,000"],
          ["60 to 63", "$25,500", "$11,750", "$37,250"],
        ],
        note: "Employee elective deferrals to 401(k), 403(b) and governmental 457(b) plans, 2027. Source: IRS, IR-2026-136.",
      },
    },
    {
      p: "The higher catch-up for ages 60 to 63 comes from the SECURE 2.0 Act. At 64 the catch-up returns to the standard amount. A 55-year-old earning $180,000 who contributes 25% of pay is capped at $34,000 a year, rising to $37,250 from 60 to 63 and returning to $34,000 at 64; the year-by-year table marks capped years with an asterisk.",
    },
    {
      p: "Since 2026, catch-up contributions must go in as Roth (after-tax) contributions if you earned more than a set amount from your employer the previous year. For 2027 catch-ups the threshold is $155,000 of 2026 wages. That changes the tax treatment but not the amount, so it does not change this projection.",
    },

    { h2: "What the calculator does not include", id: "not-included" },
    {
      ul: [
        "<strong>Inflation.</strong> All figures are in future dollars. To see the balance in today's money, use the inflation calculator.",
        "<strong>Taxes on withdrawal.</strong> Traditional 401(k) money is taxed as income when you take it out; qualified Roth withdrawals are not.",
        "<strong>Vesting.</strong> Employer contributions may take several years to vest. If you leave early you may forfeit some of them.",
        "<strong>Fees</strong>, other than through the return you enter.",
        "<strong>Breaks in work, pay cuts or changes in your contribution rate</strong> over time.",
        "<strong>Future limit increases.</strong> Limits are held at 2027 amounts.",
      ],
    },
  ],
  sources: K401_SOURCES,
  faq: [
    {
      q: "What is the 401(k) contribution limit for 2027?",
      a: "$25,500 of employee contributions. Workers aged 50 or over can add a catch-up of $8,500, for $34,000 in total, and workers aged 60 to 63 can add $11,750 instead, for $37,250. Employer contributions do not count toward these limits.",
    },
    {
      q: "How does an employer match work?",
      a: "The employer adds a percentage of what you contribute, up to a cap measured as a percentage of your salary. With a 50% match up to 6% on a $75,000 salary, contributing 6% ($4,500) earns $2,250 from your employer. Contributing 8% earns the same $2,250, because only the first 6% is matched.",
    },
    {
      q: "Does the calculator use monthly or annual compounding?",
      a: "Monthly. Each year's contributions are spread over 12 monthly deposits and the balance grows at a monthly rate equal to the annual return compounded over 12 months, so money left for a whole year earns exactly the annual return you enter.",
    },
    {
      q: "How much will I have in my 401(k) at retirement?",
      a: "It depends mainly on how much you contribute, how long you save and your return. With the default inputs (age 35, $75,000 salary, 8% contribution, 50% match up to 6%, 7% return) the projection is about $1,293,602 at 65. Change the inputs to see your own case.",
    },
    {
      q: "Are the results adjusted for inflation?",
      a: "No. They are in the dollars of the year you retire. Prices will have risen by then, so the spending power of the balance will be lower than the number suggests.",
    },
    {
      q: "What happens if my contribution goes over the limit?",
      a: "The calculator caps it at the limit for your age in that year and marks the year with an asterisk in the table. Your plan would normally stop your contributions once you reach the limit.",
    },
    {
      q: "Does this work for a 403(b) or 457(b)?",
      a: "Yes for the projection. 403(b) and governmental 457(b) plans have the same 2027 employee limit of $25,500 and the same age 50 and age 60 to 63 catch-ups. Some 403(b) and 457(b) plans have extra catch-up options this calculator does not model.",
    },
  ],
  related: [
    "financial/retirement-calculator",
    "financial/paycheck-calculator",
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "financial/inflation-calculator",
    "business/salary-calculator",
  ],
};

export default content;
