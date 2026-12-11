// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30. Every figure comes from
// tools/figures/investment-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Investment Calculator",
  intro: "See how regular monthly investing or a single lump sum could grow over time.",
  title: "Investment Calculator - Monthly and Lump Sum Growth",
  description: "Free investment calculator. See how monthly contributions or a lump sum could grow, with yearly increases, total contributed and estimated returns.",
  keywords: "investment calculator, monthly investment calculator, lump sum investment calculator, compound growth calculator, regular investing calculator, investment growth calculator, future value calculator",
  features: "Monthly contribution and lump sum modes, optional yearly contribution increase, total contributed versus estimated growth, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose monthly or lump sum", text: "Pick the Monthly tab for regular contributions or the Lump sum tab for a single amount invested once." },
    { name: "Enter the amount", text: "Type the monthly contribution or the one-off lump sum, in whichever currency you selected." },
    { name: "Set the return and time period", text: "Enter the annual return you want to assume and the number of years the money stays invested." },
    { name: "Add a yearly increase (optional)", text: "In monthly mode, set a percentage by which your contribution rises each year, for example in line with pay rises." },
    { name: "Read the projection", text: "The results panel splits the future value into the money you put in and the estimated growth on top." },
  ],
  body: [
    { h2: "What this investment calculator does", id: "what" },
    {
      lead: "This calculator projects what money invested today could be worth in the future, assuming a steady annual return. It handles the two ways most people invest: a fixed amount every month, or a single lump sum put in once.",
    },
    {
      p: "The result is split into two parts: the total you contributed and the estimated growth on top. That split is the useful part. Over short periods almost all of the final value is your own money; over long periods growth can overtake contributions, and the calculator shows exactly when that happens for your numbers.",
    },
    {
      p: "It works for any account that holds investments: a general brokerage account, a workplace pension, a 401(k) or IRA in the US, or a stocks and shares ISA in the UK. The calculator does not model tax, fees or account rules, so treat the figure as growth before those costs.",
    },
    {
      takeaways: [
        "Monthly contributions are added at the start of each month and compound monthly.",
        "A lump sum compounds once a year at the full annual rate.",
        "The return you enter is an assumption, not a forecast. Real returns vary from year to year and can be negative.",
        "Time in the market does most of the work: at 7% a year, growth overtakes contributions somewhere between years 15 and 20.",
        "An optional yearly increase lets your contribution rise with your income.",
      ],
    },
    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Pick a mode.</strong> Monthly is for regular contributions from your pay. Lump sum is for a single amount, such as a bonus, an inheritance or savings you are moving into investments.",
        "<strong>Enter the amount.</strong> Use the currency picker if you want pounds, euros or another currency; the math is the same in any currency.",
        "<strong>Enter an expected annual return.</strong> This is the average yearly growth you want to assume. Try a cautious figure and a more hopeful one to see the range.",
        "<strong>Set the time period</strong> in years, up to 50 on the slider.",
        "<strong>Optionally add a yearly increase</strong> in monthly mode. A 3% increase means a $500 contribution becomes $515 in the second year, and so on.",
      ],
    },
    {
      callout: "<strong>Returns are not guaranteed.</strong> Every figure on this page uses a fixed, illustrative rate of return. Investments that can grow can also fall in value, and you may get back less than you put in. Use the calculator to compare scenarios, not to predict an outcome.",
      warn: true,
    },
    { h2: "How the math works", id: "formula" },
    {
      p: "In monthly mode, each contribution is made at the start of the month and grows at one twelfth of the annual rate per month until the end of the period. The first contribution compounds for the whole term; the last one compounds for a single month. The future value is the sum of all of them:",
    },
    {
      formula: "FV = Σ C × (1 + r/12)<sup>m</sup>",
      where: [
        "FV = Future value",
        "C = Monthly contribution (rising by the yearly increase, if you set one)",
        "r = Expected annual return as a decimal",
        "m = Months remaining from that contribution to the end of the period",
      ],
    },
    {
      p: "In lump sum mode, the amount grows once a year at the full annual rate:",
    },
    {
      formula: "FV = P × (1 + r)<sup>t</sup>",
      where: ["P = Lump sum invested at the start", "r = Expected annual return as a decimal", "t = Number of years"],
    },
    {
      p: "The two modes therefore treat the same headline rate slightly differently. A 7% rate in lump sum mode means exactly 7% growth per year: $1,000 becomes $1,070 after one year. In monthly mode, 7% is split into twelve monthly steps of 7/12%, which compounds to an effective 7.23% over a full year. The gap is small, but it is why the two modes will not match exactly if you try to make them describe the same money.",
    },
    { h2: "Worked example: $500 a month for 10 years", id: "example" },
    {
      p: "Using the calculator's starting values: $500 a month, an assumed 7% annual return, for 10 years, with no yearly increase.",
    },
    {
      ul: [
        "Total contributed: 120 contributions of $500 = <strong>$60,000</strong>",
        "Estimated growth: <strong>$27,047</strong>",
        "Future value: <strong>$87,047</strong>",
      ],
    },
    {
      p: "Growth makes up 31.1% of the final value. That share climbs steeply with time, which the next table shows.",
    },
    { h2: "How $500 a month grows at 7%", id: "growth-table" },
    {
      table: {
        head: ["Years", "Total contributed", "Estimated growth", "Future value", "Growth share"],
        num: [1, 2, 3, 4],
        rows: [
          ["5", "$30,000", "$6,005", "$36,005", "16.7%"],
          ["10", "$60,000", "$27,047", "$87,047", "31.1%"],
          ["15", "$90,000", "$69,406", "$159,406", "43.5%"],
          ["20", "$120,000", "$141,983", "$261,983", "54.2%"],
          ["25", "$150,000", "$257,399", "$407,399", "63.2%"],
          ["30", "$180,000", "$433,544", "$613,544", "70.7%"],
        ],
        note: "Assumes $500 contributed at the start of each month, a constant 7% annual return compounded monthly, no yearly increase, and no tax or fees.",
      },
    },
    {
      p: "Between years 15 and 20, estimated growth passes the total you have paid in. By year 30, growth is more than twice your contributions. Nothing about the monthly amount changed; only the time did.",
    },
    { h2: "How much the assumed return matters", id: "rates" },
    {
      p: "The return you type in has more effect on the result than almost anything else, so it is worth trying a range. Here is $500 a month for 20 years at different illustrative rates:",
    },
    {
      table: {
        head: ["Assumed return", "Total contributed", "Estimated growth", "Future value"],
        num: [1, 2, 3],
        rows: [
          ["0%", "$120,000", "$0", "$120,000"],
          ["3%", "$120,000", "$44,561", "$164,561"],
          ["5%", "$120,000", "$86,373", "$206,373"],
          ["7%", "$120,000", "$141,983", "$261,983"],
          ["9%", "$120,000", "$216,448", "$336,448"],
        ],
        note: "$500 a month for 20 years, compounded monthly, no yearly increase. Rates are illustrative, not predictions.",
      },
    },
    {
      p: "Moving from 5% to 9% multiplies the growth figure by about two and a half. Because no one knows future returns, a sensible habit is to plan around a cautious rate and treat anything better as a bonus. Also remember that inflation reduces what a future sum will buy, so a nominal figure 20 years out is worth less in today's money.",
    },
    { h2: "Lump sum or monthly contributions?", id: "lump-sum-vs-monthly" },
    {
      p: "A $10,000 lump sum at an assumed 7% grows to $19,672 after 10 years, $38,697 after 20 and $76,123 after 30. Money invested earlier simply has longer to compound.",
    },
    {
      p: "That is why, on paper, investing a large sum all at once beats feeding it in monthly. Compare $60,000 invested on day one with the same $60,000 spread as $500 a month over 10 years, both at 7%:",
    },
    {
      table: {
        head: ["Approach", "Total contributed", "Estimated growth", "Future value"],
        num: [1, 2, 3],
        rows: [
          ["$60,000 lump sum", "$60,000", "$58,029", "$118,029"],
          ["$500 a month", "$60,000", "$27,047", "$87,047"],
        ],
        note: "10 years at 7%. The lump sum compounds yearly; monthly contributions compound monthly.",
      },
    },
    {
      p: "The lump sum ends $30,982 ahead, even though it compounds only yearly, because on average the money is invested for twice as long. In practice the comparison only applies if you actually have the lump sum. Most people invest monthly because that is how they are paid. Spreading a lump sum over several months can also reduce the regret of investing just before a fall, at the cost of a lower expected result if markets rise. Neither choice is guaranteed to win.",
    },
    { h2: "The yearly increase option", id: "step-up" },
    {
      p: "Most people's pay rises over a career, and a fixed contribution shrinks as a share of income. The yearly increase field raises your monthly amount by a set percentage every 12 months. Starting from $500 a month for 20 years at 7%:",
    },
    {
      table: {
        head: ["Yearly increase", "Total contributed", "Estimated growth", "Future value"],
        num: [1, 2, 3],
        rows: [
          ["0%", "$120,000", "$141,983", "$261,983"],
          ["3%", "$161,222", "$167,808", "$329,030"],
          ["5%", "$198,396", "$188,982", "$387,377"],
          ["10%", "$343,650", "$261,099", "$604,749"],
        ],
        note: "$500 a month in year one, rising each year by the percentage shown; 7% annual return compounded monthly. Figures are rounded separately, as the calculator shows them.",
      },
    },
    {
      p: "A 3% yearly increase adds $67,047 to the final value compared with a flat $500. Notice that the growth share falls as the increase rises: the larger, later contributions have less time to compound. The extra value comes mostly from putting more money in, not from compounding.",
    },
    { h2: "The cost of starting later", id: "delay" },
    {
      p: "$500 a month at 7% for 30 years reaches $613,544. Starting ten years later and investing for 20 years reaches $261,983. The extra ten years cost $60,000 in contributions but add $351,561 to the final value, because those early contributions compound for the longest. If you can only change one thing, starting earlier usually beats choosing a slightly better investment.",
    },
    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>Volatility.</strong> Real returns arrive unevenly. The same average return can produce different results depending on the order of good and bad years, especially near the end.",
        "<strong>Fees.</strong> Fund charges and platform fees come out of returns. To approximate them, lower the return you enter by the total annual fee.",
        "<strong>Tax.</strong> Depending on the account and where you live, growth may be taxed each year, on withdrawal, or not at all. Tax rules change and are not modeled here.",
        "<strong>Inflation.</strong> The result is in future money. To think roughly in today's money, subtract an assumed inflation rate from the return you enter (7% minus 3% gives 4%; the exact real return is slightly lower, about 3.9%).",
      ],
    },
    {
      p: "For money that must not fall in value, a fixed-rate product is a better fit: see the <a href=\"/financial/savings-calculator\">savings calculator</a> or the <a href=\"/financial/cd-calculator\">CD calculator</a>. To work out how much you need for retirement and the monthly amount to get there, use the <a href=\"/financial/retirement-calculator\">retirement calculator</a>.",
    },
  ],
  faq: [
    {
      q: "How much will $500 a month be worth in 20 years?",
      a: "At an assumed 7% annual return, compounded monthly, $500 a month for 20 years grows to $261,983, of which $120,000 is your own contributions. At 5% it would be $206,373, and at 0% it is simply the $120,000 you put in. Real returns vary, so treat these as illustrations.",
    },
    {
      q: "What return should I enter?",
      a: "There is no correct figure, because future returns are unknown. A practical approach is to run a cautious rate and a more hopeful one and plan around the lower result. Remember that the result is before fees, tax and inflation, so lower the rate if you want to allow for those.",
    },
    {
      q: "Does the calculator compound monthly or yearly?",
      a: "Both, depending on the mode. Monthly contributions are added at the start of each month and compound monthly at one twelfth of the annual rate. A lump sum compounds once a year at the full annual rate.",
    },
    {
      q: "Is it better to invest a lump sum or monthly?",
      a: "If you already have the money and returns are positive, a lump sum invested earlier usually ends higher because it is invested for longer. In this calculator, $60,000 invested at once for 10 years at 7% reaches $118,029, against $87,047 for $500 a month. Spreading it out reduces the risk of investing just before a fall, but neither approach is guaranteed to win.",
    },
    {
      q: "What does the yearly increase do?",
      a: "It raises your monthly contribution by the percentage you set every 12 months, so $500 with a 5% increase becomes $525 in year two. Over 20 years at 7%, a 5% yearly increase lifts the future value from $261,983 to $387,377, mostly because you contribute more.",
    },
    {
      q: "Does the result include inflation?",
      a: "No. The future value is in future money, which will buy less than the same amount today. To see a rough result in today's money, enter a return that is your assumed return minus your assumed inflation rate.",
    },
    {
      q: "Does it account for fees and tax?",
      a: "No. Fund charges, platform fees and tax all reduce what you keep. You can approximate fees by lowering the return by the total annual fee. Tax depends on the account type and the country, and is not modeled.",
    },
    {
      q: "Can I use this for a 401(k), IRA, ISA or pension?",
      a: "Yes, as a growth estimate for the money inside the account. The calculator does not know about contribution limits, employer matches, tax relief or withdrawal rules, so add any employer contribution to your monthly amount yourself and check the account's rules separately.",
    },
    {
      q: "Why is the growth figure sometimes $1 different from the future value minus contributions?",
      a: "The calculator rounds each figure to the nearest whole unit separately. When the unrounded values both end close to a half, the rounded growth can differ by $1 from the rounded future value minus the rounded contributions.",
    },
  ],
  related: [
    "financial/401k-calculator",
    "financial/mutual-fund-calculator",
    "financial/retirement-calculator",
    "financial/cd-calculator",
    "financial/savings-calculator",
    "financial/compound-interest-calculator"
  ],
};

export default content;
