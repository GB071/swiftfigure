// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30. Every figure comes from
// tools/figures/mutual-fund-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Mutual Fund Calculator",
  intro: "Estimate how a fund investment could grow, as a monthly investment or a lump sum.",
  title: "Mutual Fund Calculator - Monthly and Lump Sum Returns",
  ogTitle: "Mutual Fund Calculator - Monthly and Lump Sum Returns",
  description: "Free mutual fund calculator. Estimate how monthly investments or a lump sum in a fund could grow, and how much of the result is your money versus returns.",
  keywords: "mutual fund calculator, fund return calculator, index fund calculator, ETF calculator, monthly investment calculator, lump sum fund calculator, fund growth calculator",
  features: "Monthly investment and lump sum modes, invested amount versus estimated returns, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose the investment mode", text: "Pick Monthly for a regular amount invested each month, or Lump sum for a single investment made once." },
    { name: "Enter the amount", text: "Type the monthly amount or the one-off sum, depending on the tab you selected." },
    { name: "Set your return assumption", text: "Replace the starting return with the annual rate you want to assume, after the fund's charges if you want a net figure." },
    { name: "Set the time period", text: "Choose how many years you expect to stay invested." },
    { name: "Review the projection", text: "Read the future value, the amount you invested and the estimated returns in the results panel." },
  ],
  body: [
    { h2: "What this mutual fund calculator does", id: "what" },
    {
      lead: "This calculator estimates what money invested in a fund could grow to, assuming a steady annual return. Enter a monthly amount or a lump sum, a return assumption and a time period, and it splits the result into what you invested and what the returns added.",
    },
    {
      p: "A mutual fund pools money from many investors and buys a portfolio of shares, bonds or both. You own units or shares of the fund, and their price moves with the value of what the fund holds. The same maths applies to index funds, exchange-traded funds (ETFs) and, in the UK, unit trusts and OEICs, so the calculator works for any of them.",
    },
    {
      p: "It assumes that any income the fund pays out is reinvested, which is how accumulation share classes work. If you take the income as cash instead, your balance will grow more slowly than the projection.",
    },
    {
      callout: "<strong>The starting return of 7% is a placeholder.</strong> It is not a typical, average or expected return, and you should replace it with your own assumption before reading the result. The examples on this page use lower illustrative rates.",
      warn: true,
    },
    {
      takeaways: [
        "Monthly investments are treated as made at the start of each month and compound monthly.",
        "A lump sum compounds once a year at the annual rate you enter.",
        "Fund returns are not guaranteed and change from year to year; the value can fall below what you put in.",
        "Fund charges come out of returns, so a lower net rate is often the more realistic input.",
        "Over long periods, small differences in the rate make large differences in the result.",
      ],
    },
    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose Monthly or Lump sum.</strong> Monthly suits regular investing from your pay; Lump sum suits a single amount you invest once.",
        "<strong>Enter the amount</strong> in any currency. The currency picker only changes the symbol; the maths is identical.",
        "<strong>Enter an expected annual return.</strong> Use a rate after fund charges if you want the result to reflect what you would actually keep.",
        "<strong>Set the time period</strong> from 1 to 40 years.",
        "<strong>Read the results.</strong> The panel shows the future value, the invested amount and the estimated returns.",
      ],
    },
    { h2: "The formulas behind the projection", id: "formula" },
    {
      p: "In monthly mode the calculator uses the future value of an annuity due: a fixed payment made at the start of each month, each one compounding at one twelfth of the annual rate until the end of the period.",
    },
    {
      formula: "FV = C × [((1 + i)<sup>n</sup> - 1) ÷ i] × (1 + i)",
      where: [
        "FV = Future value",
        "C = Monthly investment",
        "i = Monthly rate = annual return ÷ 12 ÷ 100",
        "n = Number of monthly investments = years × 12",
      ],
    },
    {
      p: "The final <em>(1 + i)</em> factor is there because each payment is made at the start of the month, so it earns one extra month of growth compared with a payment made at the end.",
    },
    {
      p: "In lump sum mode the amount compounds once a year:",
    },
    {
      formula: "FV = P × (1 + r)<sup>t</sup>",
      where: ["P = Amount invested at the start", "r = Annual return as a decimal", "t = Number of years"],
    },
    { h2: "Worked example: $300 a month for 15 years", id: "example" },
    {
      p: "Suppose you invest $300 a month in a fund and assume a 6% annual return for 15 years.",
    },
    {
      ul: [
        "Monthly rate <em>i</em> = 6 ÷ 12 ÷ 100 = 0.005 (0.5% a month)",
        "Number of investments <em>n</em> = 15 × 12 = 180",
        "Invested amount = 180 × $300 = <strong>$54,000</strong>",
        "Estimated returns = <strong>$33,682</strong>",
        "Future value = <strong>$87,682</strong>",
      ],
    },
    {
      p: "Put the same figures into the calculator and you will see the same result. Change the rate or the time period and watch how much faster the returns figure moves than the invested amount.",
    },
    { h2: "How the return assumption changes the result", id: "rates" },
    {
      p: "Here is $300 a month for 20 years, a total of $72,000 invested, at a range of illustrative rates:",
    },
    {
      table: {
        head: ["Assumed return", "Invested amount", "Estimated returns", "Future value"],
        num: [1, 2, 3],
        rows: [
          ["2%", "$72,000", "$16,586", "$88,586"],
          ["4%", "$72,000", "$38,399", "$110,399"],
          ["6%", "$72,000", "$67,305", "$139,305"],
          ["8%", "$72,000", "$105,884", "$177,884"],
          ["10%", "$72,000", "$157,709", "$229,709"],
        ],
        note: "$300 invested at the start of each month for 20 years, compounded monthly. Rates are illustrative assumptions, not predictions, and no fees or tax are deducted.",
      },
    },
    {
      p: "The invested amount is identical in every row; only the assumption changes. That is the main lesson of any fund projection: the result is only as reliable as the rate you put in, and nobody knows future fund returns. Running a low, middle and high case gives a more honest picture than a single number.",
    },
    { h2: "Why fund charges matter so much", id: "fees" },
    {
      p: "Every fund has running costs, usually shown as an annual percentage of your holding (called the expense ratio in the US and the ongoing charges figure in the UK). Platforms and advisers may add their own fees. These come out of returns every year, so they compound against you in the same way returns compound for you.",
    },
    {
      p: "To see the effect, compare $300 a month for 25 years at a 7% return with the same return reduced by different amounts of annual cost:",
    },
    {
      table: {
        head: ["Net return", "Invested amount", "Estimated returns", "Future value", "Cost versus 7%"],
        num: [1, 2, 3, 4],
        rows: [
          ["7%", "$90,000", "$154,439", "$244,439", "$0"],
          ["6.5%", "$90,000", "$135,868", "$225,868", "$18,571"],
          ["6%", "$90,000", "$118,938", "$208,938", "$35,501"],
          ["5%", "$90,000", "$89,397", "$179,397", "$65,042"],
        ],
        note: "$300 a month for 25 years, compounded monthly. Lowering the rate approximates a fee deducted from returns; real fee structures vary.",
      },
    },
    {
      p: "A 1 percentage point drag costs $35,501 here, more than a third of everything you invested. When two funds hold similar things, the cheaper one starts with an advantage that compounds every year. To model a fund realistically, enter the return you assume minus its total annual charges.",
    },
    { h2: "Lump sum investing", id: "lump-sum" },
    {
      p: "A single $20,000 investment at an assumed 6% a year grows like this:",
    },
    {
      table: {
        head: ["Years", "Invested amount", "Estimated returns", "Future value", "Multiple of original"],
        num: [1, 2, 3, 4],
        rows: [
          ["5", "$20,000", "$6,765", "$26,765", "1.34×"],
          ["10", "$20,000", "$15,817", "$35,817", "1.79×"],
          ["20", "$20,000", "$44,143", "$64,143", "3.21×"],
          ["30", "$20,000", "$94,870", "$114,870", "5.74×"],
        ],
        note: "$20,000 invested once, 6% annual return compounded yearly, no fees or tax.",
      },
    },
    {
      p: "If you already have a sum to invest, putting it in at once gives it the most time to compound. $36,000 invested at the start of a 10-year period at 6% reaches $64,471, while the same $36,000 fed in as $300 a month reaches $49,410, a gap of $15,061. The catch is timing risk: a lump sum invested just before a fall takes the whole hit. Many people split the difference by investing a lump sum in several parts over a few months.",
    },
    { h2: "Limits of any fund projection", id: "limits" },
    {
      ul: [
        "<strong>Returns are uneven.</strong> A fund that averages a given rate over 20 years will have had good and bad years along the way, and the order matters when you are close to needing the money.",
        "<strong>Past performance is not a guide.</strong> A fund's history tells you what happened, not what will happen. Use it with caution as a return assumption.",
        "<strong>Tax is not modelled.</strong> Depending on the country and account type, gains and income may be taxed yearly, when you sell, or not at all. Tax-advantaged accounts such as a 401(k), IRA, ISA or pension change the picture, and their rules change over time.",
        "<strong>Inflation is not deducted.</strong> The result is in future money. Subtract an assumed inflation rate from the return to estimate the result in today's money.",
      ],
    },
    {
      p: "For a version with a yearly increase in contributions, use the <a href=\"/financial/investment-calculator\">investment calculator</a>. For a guaranteed rate instead of market returns, see the <a href=\"/financial/savings-calculator\">savings calculator</a> or the <a href=\"/financial/cd-calculator\">CD calculator</a>.",
    },
  ],
  faq: [
    {
      q: "How is mutual fund growth calculated?",
      a: "For monthly investing, each payment is assumed to go in at the start of the month and compound monthly at one twelfth of the annual rate, and the results are added together. For a lump sum, the amount is multiplied by (1 + annual rate) once for each year. Both assume a steady return, which real funds do not deliver.",
    },
    {
      q: "What return should I use for a mutual fund?",
      a: "Nobody knows future returns, so use an assumption you can defend and test a lower and a higher one alongside it. Deduct the fund's annual charges if you want a net figure. The calculator's starting value of 7% is only a placeholder.",
    },
    {
      q: "How much will $300 a month in a fund be worth?",
      a: "It depends on the return and the time period. At an assumed 6% for 15 years, $300 a month grows to $87,682, of which $54,000 is your own money. Over 20 years at 6% it reaches $139,305.",
    },
    {
      q: "Does the calculator include fund fees?",
      a: "No, it applies the return you enter as given. To allow for fees, subtract the fund's total annual cost from your return assumption. On $300 a month for 25 years, reducing a 7% return by 1 point lowers the result by $35,501.",
    },
    {
      q: "Does this work for index funds and ETFs?",
      a: "Yes. The maths is the same for any investment that grows at a percentage rate: mutual funds, index funds, ETFs, unit trusts and OEICs. What differs between them is cost, structure and tax treatment, none of which the calculator models.",
    },
    {
      q: "Can I lose money in a mutual fund?",
      a: "Yes. A fund's value rises and falls with the investments it holds, and you can get back less than you invested, particularly over short periods. The calculator assumes a steady positive return, so it cannot show losses.",
    },
    {
      q: "Is a lump sum better than investing monthly?",
      a: "If returns are positive, money invested earlier has more time to grow, so a lump sum usually ends higher. In this calculator, $36,000 invested at once for 10 years at 6% reaches $64,471, against $49,410 for $300 a month. The trade-off is the risk of investing everything just before a fall.",
    },
    {
      q: "Are dividends included?",
      a: "The calculator assumes all income is reinvested, as in an accumulation share class, so it is part of the return you enter. If you take dividends as cash, your balance will grow more slowly than the projection.",
    },
    {
      q: "What is the difference between this and the investment calculator?",
      a: "Both use the same monthly compounding for regular contributions and yearly compounding for a lump sum, so they give the same result for the same inputs over whole numbers of years. The investment calculator adds an optional yearly increase to your monthly contribution.",
    },
  ],
  related: [
    "financial/investment-calculator",
    "financial/retirement-calculator",
    "financial/cd-calculator",
    "financial/compound-interest-calculator",
    "financial/savings-calculator",
    "financial/loan-calculator",
  ],
};

export default content;
