// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30; fees, sales charge and fee
// comparison added 2026-12-05. Every figure comes from
// tools/figures/mutual-fund-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Mutual Fund Calculator",
  intro: "Estimate how a fund investment could grow after fees, and see what the fund's expense ratio or ongoing charge costs you over time.",
  title: "Mutual Fund Calculator - Returns After Fees and Charges",
  ogTitle: "Mutual Fund Calculator - Returns After Fees and Charges",
  description:
    "Free mutual fund calculator. See how monthly or lump sum investing in a fund could grow after its expense ratio or ongoing charge, and what the fees cost you.",
  keywords:
    "mutual fund calculator, mutual fund fee calculator, expense ratio calculator, fund fee calculator, ongoing charges calculator, index fund calculator, fund return calculator, fund cost calculator",
  features:
    "Monthly investment and lump sum modes, yearly fund fee (expense ratio or ongoing charge), what the fees cost you, year-by-year cost of fees, invested amount versus estimated returns, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose the investment mode", text: "Pick Monthly for a regular amount invested each month, or Lump sum for a single investment made once." },
    { name: "Enter the amount", text: "Type the monthly amount or the one-off sum, depending on the tab you selected." },
    { name: "Set the return before fees", text: "Replace the starting return with the yearly rate you want to assume, before the fund's charges." },
    { name: "Enter the fund's fees", text: "Type the fund's yearly fee: the expense ratio (US) or ongoing charge (UK)." },
    { name: "Review the projection", text: "Read the future value after fees and what the fees cost you. Change the fee to compare funds." },
  ],
  body: [
    { h2: "What this mutual fund calculator does", id: "what" },
    {
      lead: "This calculator estimates what money invested in a fund could grow to <strong>after the fund's fees</strong>. Enter a monthly amount or a lump sum, a return before fees and the fund's yearly fee. It shows the future value and how much the fees cost you. Change the fee to see what a cheaper fund would leave you.",
    },
    {
      p: "A mutual fund pools money from many investors and buys a portfolio of shares, bonds or both. Every fund charges a yearly fee for running it, taken from the fund's assets, so you never see a bill: you just get a lower return. Over decades that small percentage adds up to a large sum, which is why the fee is one of the few things about a fund you can know in advance and control.",
    },
    {
      p: "The same math applies to index funds, exchange-traded funds (ETFs) and, in the UK, unit trusts and OEICs. The calculator assumes any income the fund pays is reinvested, as in accumulation share classes.",
    },
    {
      callout: "<strong>The starting return of 7% is a placeholder.</strong> It is not a typical, average or expected return. Replace it with your own assumption before reading the result. The 0.5% fee is also only a starting value: enter your fund's real fee.",
      warn: true,
    },
    {
      takeaways: [
        "The yearly fee comes off the return: 7% before fees with a 0.5% fee grows at 6.5%.",
        "On $300 a month for 25 years at 7% before fees, a 1% fee costs $35,501, against $3,854 for a 0.1% fee.",
        "Monthly investments are treated as made at the start of each month and compound monthly; a lump sum compounds yearly.",
        "Fund returns are not guaranteed; the value can fall below what you put in.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose Monthly or Lump sum.</strong> Monthly suits regular investing from your pay; Lump sum suits a single amount you invest once.",
        "<strong>Enter the amount</strong> in any currency. The currency picker only changes the symbol; the math is identical.",
        "<strong>Enter an expected yearly return before fees.</strong> Try a low, middle and high case, because nobody knows future returns.",
        "<strong>Enter the fund fee.</strong> In the US this is the expense ratio in the fund's prospectus; in the UK it is the ongoing charges figure (OCF) on the factsheet or key information document. If you pay a platform or adviser a percentage fee too, add it in.",
        "<strong>Compare funds</strong> by changing the fee, for example to the fee of an index fund tracking the same market, and watch the result change.",
      ],
    },

    { h2: "The formulas behind the projection", id: "formula" },
    {
      p: "The fee is taken off the yearly return. This is the usual way fund costs are illustrated; real funds take the fee a little at a time through the year.",
    },
    {
      formula: "Net return = return before fees - yearly fee",
      where: ["Both are percentages per year"],
    },
    {
      p: "In monthly mode the calculator then uses the future value of an annuity due: a fixed payment at the start of each month, compounding at one twelfth of the net yearly rate.",
    },
    {
      formula: "FV = C × [((1 + i)<sup>n</sup> - 1) ÷ i] × (1 + i)",
      where: [
        "FV = Future value",
        "C = Monthly investment",
        "i = Monthly rate = net yearly return ÷ 12 ÷ 100",
        "n = Number of monthly investments = years × 12",
      ],
    },
    {
      p: "The final <em>(1 + i)</em> factor is there because each payment is made at the start of the month, so it earns one extra month of growth. In lump sum mode the amount compounds once a year:",
    },
    {
      formula: "FV = P × (1 + r)<sup>t</sup>",
      where: ["P = Amount invested at the start", "r = Net yearly return as a decimal", "t = Number of years"],
    },
    {
      p: "With the starting values, $500 a month for 10 years at 7% before fees and a 0.5% fee grows at 6.5% to <strong>$84,658</strong>. Without the fee it would be $87,047, so the fee costs <strong>$2,390</strong>. Change the fee to 0.1% and you would have $86,563, which is <strong>$1,905</strong> more.",
    },

    { h2: "What fund fees cost over time", id: "fees" },
    {
      p: "Here is $300 a month for 25 years, $90,000 invested in total, at 7% a year before fees, with different yearly fees:",
    },
    {
      table: {
        head: ["Yearly fee", "Future value", "Fees cost you", "Cost as share of invested"],
        num: [0, 1, 2, 3],
        rows: [
          ["0%", "$244,439", "$0", "0.0%"],
          ["0.1%", "$240,586", "$3,854", "4.3%"],
          ["0.25%", "$234,938", "$9,501", "10.6%"],
          ["0.5%", "$225,868", "$18,571", "20.6%"],
          ["0.75%", "$217,208", "$27,231", "30.3%"],
          ["1%", "$208,938", "$35,501", "39.4%"],
          ["1.5%", "$193,494", "$50,945", "56.6%"],
        ],
        note: "$300 invested at the start of each month for 25 years, 7% a year before fees, compounded monthly, no sales charge or tax. The return is an illustrative assumption.",
      },
    },
    {
      p: "A 1% fee costs $35,501 here, more than a third of everything you invested, because each year's fee also removes the growth that money would have earned later. When two funds hold similar things, the cheaper one starts with an advantage that compounds every year.",
    },
    {
      p: "The effect is the same for a lump sum. $10,000 invested for 20 years at 7% before fees grows to $38,697 with no fee, $37,980 with a 0.1% fee and $32,071 with a 1% fee.",
    },
    {
      p: "Other costs work the same way. If you also pay a platform or adviser a yearly percentage, add it to the fund fee. Some US funds also take a one-off sales charge (a load) when you invest; that money is never invested, so it costs more than its face value over time.",
    },

    { h2: "Worked example: $300 a month for 15 years", id: "example" },
    {
      p: "Suppose you invest $300 a month at a 6% yearly return for 15 years, with the fee set to 0 to show the basic calculation.",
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
      p: "Now enter your fund's fee to see how much of the $33,682 it would take.",
    },

    { h2: "How the return assumption changes the result", id: "rates" },
    {
      p: "Here is $300 a month for 20 years, a total of $72,000 invested, at a range of illustrative net returns (the fee set to 0, or already taken off):",
    },
    {
      table: {
        head: ["Net return", "Invested amount", "Estimated returns", "Future value"],
        num: [1, 2, 3],
        rows: [
          ["2%", "$72,000", "$16,586", "$88,586"],
          ["4%", "$72,000", "$38,399", "$110,399"],
          ["6%", "$72,000", "$67,305", "$139,305"],
          ["8%", "$72,000", "$105,884", "$177,884"],
          ["10%", "$72,000", "$157,709", "$229,709"],
        ],
        note: "$300 invested at the start of each month for 20 years, compounded monthly. Rates are illustrative assumptions, not predictions; no tax is deducted.",
      },
    },
    {
      p: "The invested amount is identical in every row; only the assumption changes. The result is only as reliable as the rate you put in, so running a low, middle and high case gives a more honest picture than a single number. The fee, unlike the return, is known in advance.",
    },

    { h2: "Lump sum investing", id: "lump-sum" },
    {
      p: "A single $20,000 investment at an assumed 6% a year (fee set to 0) grows like this:",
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
        note: "$20,000 invested once, 6% net yearly return compounded yearly, no tax.",
      },
    },
    {
      p: "If you already have a sum to invest, putting it in at once gives it the most time to compound. $36,000 invested at the start of a 10-year period at 6% reaches $64,471, while the same $36,000 fed in as $300 a month reaches $49,410, a gap of $15,061. The catch is timing risk: a lump sum invested just before a fall takes the whole hit.",
    },

    { h2: "Limits of any fund projection", id: "limits" },
    {
      ul: [
        "<strong>Returns are uneven.</strong> A fund that averages a given rate over 20 years will have had good and bad years along the way, and the order matters when you are close to needing the money.",
        "<strong>Past performance is not a guide.</strong> A fund's history tells you what happened, not what will happen.",
        "<strong>Fees can change.</strong> The calculator applies the same fee every year. Check the fund's current figure in its prospectus, factsheet or key information document.",
        "<strong>Tax is not modeled.</strong> Depending on the country and account type, gains and income may be taxed yearly, when you sell, or not at all. A 401(k), IRA, ISA or pension changes the picture.",
        "<strong>Inflation is not deducted.</strong> The result is in future money.",
      ],
    },
    {
      p: "For a yearly increase in contributions, use the <a href=\"/financial/investment-calculator\">investment calculator</a>. For a guaranteed rate instead of market returns, see the <a href=\"/financial/savings-calculator\">savings calculator</a> or the <a href=\"/financial/cd-calculator\">CD calculator</a>.",
    },
  ],
  faq: [
    {
      q: "How do fees affect mutual fund returns?",
      a: "The yearly fee comes off the return every year, so it compounds against you. On $300 a month for 25 years at 7% before fees, a 0.5% fee costs $18,571 and a 1% fee costs $35,501.",
    },
    {
      q: "What is an expense ratio or ongoing charge?",
      a: "It is the yearly cost of running a fund, as a percentage of your holding, taken from the fund's assets. US funds call it the expense ratio (in the prospectus); UK funds show it as the ongoing charges figure (OCF) on the factsheet or key information document.",
    },
    {
      q: "What return should I use for a mutual fund?",
      a: "Nobody knows future returns, so use an assumption you can defend and test a lower and a higher one alongside it. Enter it before fees; the calculator takes the fee off. The starting value of 7% is only a placeholder.",
    },
    {
      q: "How much will $300 a month in a fund be worth?",
      a: "It depends on the return, the fee and the time period. At 6% after fees for 15 years, $300 a month grows to $87,682, of which $54,000 is your own money.",
    },
    {
      q: "Does this work for index funds and ETFs?",
      a: "Yes. Enter the fund's expense ratio or ongoing charge as the fee. The math is the same for mutual funds, index funds, ETFs, unit trusts and OEICs.",
    },
    {
      q: "Can I lose money in a mutual fund?",
      a: "Yes. A fund's value rises and falls with the investments it holds, and you can get back less than you invested. The calculator assumes a steady return, so it cannot show losses.",
    },
    {
      q: "What is the difference between this and the investment calculator?",
      a: "This calculator focuses on a fund's yearly fee and what it costs you over time. The investment calculator projects growth at a rate you choose and adds an optional yearly increase to your monthly contribution.",
    },
  ],
  related: [
    "financial/investment-calculator",
    "financial/401k-calculator",
    "financial/retirement-calculator",
    "financial/compound-interest-calculator",
    "financial/inflation-calculator",
    "financial/savings-calculator",
  ],
};

export default content;
