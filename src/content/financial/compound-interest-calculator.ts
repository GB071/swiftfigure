// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30. Every figure comes from
// tools/figures/compound-interest-calculator.mts.
import type { ToolContent } from "@/site/types";
import { COMPOUND_INTEREST_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: COMPOUND_INTEREST_SOURCES,
  h1: "Compound Interest Calculator",
  intro: "See how your money grows with compound interest at any frequency, with or without monthly additions.",
  title: "Compound Interest Calculator - Daily to Yearly",
  ogTitle: "Compound Interest Calculator - Daily to Yearly",
  description: "Free compound interest calculator with daily, monthly, quarterly and yearly compounding. See total interest, final balance and the effect of monthly additions.",
  keywords: "compound interest calculator, compound interest formula, daily compound interest calculator, monthly compounding calculator, APY calculator, AER calculator, interest calculator",
  features: "Yearly, half-yearly, quarterly, monthly and daily compounding, optional monthly contributions, dividend reinvestment, year-by-year table and chart, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose the deposit type", text: "Pick Lump sum only for a single starting amount, or Lump sum + monthly to add a regular contribution at the start of each month." },
    { name: "Enter the amounts", text: "Type the starting principal and, if you chose the second tab, the monthly contribution." },
    { name: "Set the rate and period", text: "Enter the annual interest rate and the number of years." },
    { name: "Pick the compounding frequency", text: "Choose yearly, half-yearly, quarterly, monthly or daily to match how the account adds interest." },
    { name: "Add dividends if needed", text: "For shares or funds, open More options, enter the dividend yield and choose whether to reinvest the dividends or take them as cash." },
    { name: "Read the result", text: "The panel shows the total deposited, the compound interest earned and the final amount, with a year-by-year chart and table below." },
  ],
  body: [
    { h2: "What compound interest is", id: "what" },
    {
      lead: "Compound interest is interest earned on interest. Each time interest is added to your balance, the next round of interest is calculated on the larger total, so the balance grows faster every year even at a fixed rate.",
    },
    {
      p: "Simple interest, by contrast, is paid only on the original amount. At 5% a year, $10,000 earns $500 of simple interest every year, forever. With compounding, the first year still earns about $500, but the second year earns interest on $10,500, the third on a little more, and so on.",
    },
    {
      p: "The gap starts tiny and becomes very large. Over 30 years at 5% compounded monthly, $10,000 earns $34,677 of compound interest against $15,000 of simple interest, 2.31 times as much.",
    },
    {
      takeaways: [
        "Compound interest is calculated on the balance including past interest, not just the original deposit.",
        "Time matters far more than compounding frequency.",
        "More frequent compounding helps, but the step from monthly to daily is very small.",
        "The effective annual rate, often quoted as APY in the US or AER in the UK, already includes the compounding effect.",
        "Regular monthly additions usually contribute more to the final balance than the starting sum.",
      ],
    },
    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose a tab.</strong> Lump sum only compounds a single starting amount. Lump sum + monthly adds a fixed contribution at the start of every month.",
        "<strong>Enter the principal</strong> and, if relevant, the monthly contribution. Use the currency picker for pounds, euros or another currency.",
        "<strong>Enter the annual interest rate</strong> as the nominal rate, not the effective rate. If your account quotes only an APY or AER, choose yearly compounding and enter that figure.",
        "<strong>Set the time period</strong> in years.",
        "<strong>Choose the compounding frequency</strong> that matches the account: yearly, half-yearly, quarterly, monthly or daily.",
      ],
    },
    { h2: "The compound interest formula", id: "formula" },
    {
      p: "For a single deposit, the calculator uses the standard formula:",
    },
    {
      formula: "A = P × (1 + r/n)<sup>n × t</sup>",
      where: [
        "A = Final amount",
        "P = Principal (starting amount)",
        "r = Annual interest rate as a decimal",
        "n = Number of times interest is compounded per year",
        "t = Number of years",
      ],
    },
    {
      p: "The compound interest earned is simply A minus P.",
    },
    {
      p: "In Lump sum + monthly mode, each monthly contribution is added at the start of the month and grows at the monthly equivalent of the chosen compounding, (1 + r/n)<sup>n/12</sup> per month, until the end of the period. The contributions are added to the compounded principal to give the final amount.",
    },
    { h2: "Worked example", id: "example" },
    {
      p: "$5,000 at 6% a year, compounded monthly, for 3 years:",
    },
    {
      ul: [
        "Rate per period <em>r/n</em> = 0.06 ÷ 12 = 0.005",
        "Number of periods <em>n × t</em> = 12 × 3 = 36",
        "Growth factor = 1.005<sup>36</sup> ≈ 1.19668",
        "Final amount ≈ $5,000 × 1.19668 = <strong>$5,983</strong>",
        "Compound interest = <strong>$983</strong>",
      ],
    },
    {
      p: "The calculator's starting values, $10,000 at 8% compounded quarterly for 10 years, give a final amount of $22,080, of which $12,080 is interest.",
    },
    { h2: "How much compounding frequency matters", id: "frequency" },
    {
      p: "Banks and lenders compound at different intervals. Here is $10,000 at 5% for 10 years under each option the calculator offers:",
    },
    {
      table: {
        head: ["Compounding", "Final amount", "Interest earned", "Effective annual rate"],
        num: [1, 2, 3],
        rows: [
          ["Yearly", "$16,289", "$6,289", "5.000%"],
          ["Half-yearly", "$16,386", "$6,386", "5.062%"],
          ["Quarterly", "$16,436", "$6,436", "5.095%"],
          ["Monthly", "$16,470", "$6,470", "5.116%"],
          ["Daily", "$16,487", "$6,487", "5.127%"],
        ],
        note: "$10,000 at a nominal 5% a year for 10 years, no additions. Effective annual rate is the growth over one year at each frequency.",
      },
    },
    {
      p: "Daily compounding beats yearly by $198 over ten years, and monthly beats yearly by $181. The step from monthly to daily is worth just $17. Frequency matters, but much less than the rate itself or the length of time.",
    },
    {
      callout: "<strong>Compare effective rates, not nominal ones.</strong> A savings account quoting 5% compounded daily and one quoting 5.1% compounded yearly are almost identical. The effective annual rate (APY in the US, AER in the UK) folds the frequency in, which is why it is the fairer number for comparing accounts.",
    },
    { h2: "Time is the biggest lever", id: "time" },
    {
      p: "The longer money compounds, the more of the balance is interest. $10,000 at 5% compounded monthly, compared with simple interest at the same rate:",
    },
    {
      table: {
        head: ["Years", "Compound final amount", "Compound interest", "Simple interest", "Simple final amount"],
        num: [1, 2, 3, 4],
        rows: [
          ["1", "$10,512", "$512", "$500", "$10,500"],
          ["5", "$12,834", "$2,834", "$2,500", "$12,500"],
          ["10", "$16,470", "$6,470", "$5,000", "$15,000"],
          ["20", "$27,126", "$17,126", "$10,000", "$20,000"],
          ["30", "$44,677", "$34,677", "$15,000", "$25,000"],
        ],
        note: "$10,000 at 5% a year. Compound figures use monthly compounding; simple interest is 5% of $10,000 per year.",
      },
    },
    {
      p: "In the first year the difference is $12. By year 30 compound interest is more than double simple interest. This is the whole case for starting early: years 21 to 30 alone add $17,551 of interest, against $6,470 in the first ten years.",
    },
    { h2: "Adding monthly contributions", id: "monthly" },
    {
      p: "Most people do not deposit one sum and walk away; they add to it. Switch to Lump sum + monthly to model that. Starting with $10,000 and adding $200 at the start of each month, at 5% compounded monthly for 20 years:",
    },
    {
      ul: [
        "Total deposited: $10,000 + $48,000 of monthly additions = <strong>$58,000</strong>",
        "Compound interest: <strong>$51,676</strong>",
        "Final amount: <strong>$109,676</strong>",
      ],
    },
    {
      p: "On its own, the $10,000 would have grown to $27,126 over the same period. The monthly additions account for the other $82,549. Regular saving usually matters more than the size of the starting sum.",
    },
    { h2: "Dividend reinvestment", id: "dividends" },
    {
      p: "Shares and funds can pay dividends as well as growing in price. Open More options to enter a dividend yield, the yearly dividend as a percentage of the balance, and choose what happens to it. With Reinvest dividends, each dividend buys more of the investment, so it compounds with the balance and the yield is added to the growth rate. With Take as cash, the balance grows at the interest rate alone and the dividends are shown separately as Dividends received; each month pays one twelfth of the yearly yield on the balance at the start of that month.",
    },
    {
      p: "Example: $10,000 growing at 5% a year with a 3% dividend yield, compounded monthly for 20 years. These rates are examples, not forecasts:",
    },
    {
      ul: [
        "Dividends reinvested: final amount <strong>$49,268</strong>",
        "Dividends taken as cash: balance $27,126 plus <strong>$10,276</strong> of dividends received, <strong>$37,402</strong> in all",
        "Reinvesting is worth <strong>$11,866</strong> more, because every dividend goes on to earn growth and dividends of its own",
      ],
    },
    {
      p: "Cash dividends grow as the balance grows: $307 in the first year and $792 in the twentieth. The calculator does not include tax on dividends, fund fees or changes in the yield, and real dividends are not guaranteed.",
    },
    { h2: "The rule of 72", id: "rule-of-72" },
    {
      p: "A quick mental shortcut: divide 72 by the annual rate to estimate how many years it takes money to double. With yearly compounding in this calculator, the rule holds up well in the common range:",
    },
    {
      table: {
        head: ["Rate", "Rule of 72 estimate", "Actual multiple after that many years"],
        num: [1, 2],
        rows: [
          ["3%", "24 years", "2.033×"],
          ["6%", "12 years", "2.012×"],
          ["8%", "9 years", "1.999×"],
          ["9%", "8 years", "1.993×"],
          ["12%", "6 years", "1.974×"],
        ],
        note: "Yearly compounding. The rule is most accurate around 8% and drifts slightly at lower and higher rates.",
      },
    },
    { h2: "Where compound interest applies, and where it works against you", id: "uses" },
    {
      p: "Savings accounts, certificates of deposit and many bonds pay compound interest at a stated rate, so this calculator models them directly. For a fixed-term deposit, the <a href=\"/financial/cd-calculator\">CD calculator</a> is set up for that case, and the <a href=\"/financial/savings-calculator\">savings calculator</a> handles regular monthly deposits.",
    },
    {
      p: "Investments such as shares and funds do not pay a fixed rate, but their growth compounds in the same way when returns are reinvested. Using a fixed rate for them is a simplification, and actual returns are not guaranteed. The <a href=\"/financial/investment-calculator\">investment calculator</a> is designed for that use.",
    },
    {
      callout: "<strong>Debt compounds too.</strong> An unpaid credit card balance grows by the same arithmetic, usually at a far higher rate than any savings account pays. Paying off high-interest debt is often the best guaranteed return available.",
      warn: true,
    },
    {
      p: "The calculator does not deduct tax on interest or account for inflation. Both reduce what the final amount is really worth, and the rules for tax on interest differ by country and change over time.",
    },
  ],
  faq: [
    {
      q: "What is the formula for compound interest?",
      a: "A = P × (1 + r/n)^(n × t), where P is the principal, r the annual rate as a decimal, n the number of compounding periods per year and t the number of years. The interest earned is A minus P.",
    },
    {
      q: "How much is $10,000 worth after 10 years of compound interest?",
      a: "It depends on the rate and frequency. At 5% compounded monthly it grows to $16,470. At 8% compounded quarterly, the calculator's starting values, it reaches $22,080.",
    },
    {
      q: "Is daily compounding much better than monthly?",
      a: "No. On $10,000 at 5% for 10 years, daily compounding gives $16,487 and monthly gives $16,470, a difference of $17. The rate and the time period matter far more.",
    },
    {
      q: "What is the difference between APY, AER and the interest rate?",
      a: "The quoted interest rate is the nominal annual rate before compounding. APY (annual percentage yield, used in the US) and AER (annual equivalent rate, used in the UK) show the actual growth over a year once compounding is included. A nominal 5% compounded monthly is an effective 5.116%.",
    },
    {
      q: "Should I enter the APY or the nominal rate?",
      a: "Enter the nominal rate with the account's actual compounding frequency. If you only know the APY or AER, enter it with yearly compounding instead, which gives the same one-year growth.",
    },
    {
      q: "How do monthly contributions work in this calculator?",
      a: "In Lump sum + monthly mode, each contribution is added at the start of the month and grows at the monthly equivalent of the chosen compounding frequency until the end of the period. The number of contributions is the number of years times 12.",
    },
    {
      q: "What is the difference between simple and compound interest?",
      a: "Simple interest is paid only on the original amount; compound interest is paid on the balance including earlier interest. On $10,000 at 5% for 30 years, simple interest totals $15,000 while monthly compound interest totals $34,677.",
    },
    {
      q: "How long does it take to double money with compound interest?",
      a: "Divide 72 by the annual rate for a quick estimate. At 6% that gives 12 years, and the calculator confirms $10,000 becomes 2.012 times as much after 12 years of yearly compounding.",
    },
    {
      q: "Should I reinvest dividends?",
      a: "Reinvesting lets dividends compound. In the example of $10,000 growing at 5% with a 3% dividend yield for 20 years, reinvesting gives $49,268, against $37,402 from the balance plus dividends taken as cash. Taking the cash can still suit someone who needs the income.",
    },
    {
      q: "Does the result include tax or inflation?",
      a: "No. Interest may be taxable depending on your country and account type, and inflation reduces the buying power of the final amount. Treat the figure as a pre-tax, nominal balance.",
    },
  ],
  related: [
    "financial/401k-calculator",
    "financial/savings-goal-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator",
    "financial/savings-calculator",
    "financial/loan-calculator",
    "financial/mutual-fund-calculator",
    "financial/retirement-calculator"
  ],
};

export default content;
