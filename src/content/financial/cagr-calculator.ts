// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/cagr-calculator.mts. All values in the examples are
// illustrations, not real investments or companies.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "CAGR Calculator",
  intro: "Work out the compound annual growth rate of an investment, a business or any value from where it started, where it ended and how many years it took.",
  title: "CAGR Calculator - Compound Annual Growth Rate",
  description:
    "Free CAGR calculator. Enter a beginning value, ending value and number of years to get the compound annual growth rate, total growth and a yearly table.",
  keywords:
    "cagr calculator, compound annual growth rate calculator, cagr formula, how to calculate cagr, annual growth rate calculator, investment growth rate, revenue cagr, cagr vs average return",
  features:
    "Compound annual growth rate from a beginning value, ending value and number of years; fractional years; negative CAGR for a fall; total growth, growth multiple and gain or loss; year-by-year table at the CAGR; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the beginning value", text: "Type the value at the start of the period, such as what you invested or last period's revenue." },
    { name: "Enter the ending value", text: "Type the value at the end of the period." },
    { name: "Enter the number of years", text: "Type how many years passed between the two values. Decimals such as 2.5 are fine." },
    { name: "Read the CAGR", text: "See the yearly growth rate, the total growth, the growth multiple and a year-by-year table." },
  ],
  body: [
    { h2: "What CAGR means", id: "what" },
    {
      lead: "CAGR, the <strong>compound annual growth rate</strong>, is the single yearly rate that would take a value from where it started to where it ended if it had grown at the same pace every year. An investment that grew from <strong>$10,000</strong> to <strong>$18,000</strong> in <strong>5 years</strong> has a CAGR of <strong>12.47%</strong> a year.",
    },
    {
      p: "Real investments and businesses rarely grow evenly: one year is up 30%, the next is down 10%. CAGR ignores the bumps and answers one question: what steady yearly rate gives the same result? That makes it a fair way to compare things measured over different periods, such as a fund over 7 years and a property over 12, or sales growth at two companies.",
    },
    {
      takeaways: [
        "CAGR = (ending value / beginning value)<sup>1/years</sup> - 1.",
        "It is the steady yearly rate that links the two values, with growth compounding each year.",
        "A fall gives a negative CAGR: €20,000 to €15,000 in 3 years is -9.14% a year.",
        "CAGR is lower than the simple average of yearly returns whenever returns vary.",
        "It ignores money added or taken out along the way, so use it on values without deposits or withdrawals.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the beginning value.</strong> The amount at the start: what you invested, a share price, or revenue in the first year.",
        "<strong>Enter the ending value.</strong> The amount at the end of the period, in the same currency.",
        "<strong>Enter the number of years.</strong> The time between the two values. Use decimals for part years: 2 years and 6 months is 2.5.",
        "<strong>Read the results.</strong> The headline is the CAGR. Below it are the total growth, the growth multiple (how many times the value multiplied) and the gain or loss. The table shows the value growing at the CAGR each year and ends exactly at your ending value.",
      ],
    },

    { h2: "The CAGR formula", id: "formula" },
    {
      formula: "CAGR = (E / B)<sup>1/n</sup> - 1",
      where: ["E = ending value", "B = beginning value", "n = number of years"],
    },
    {
      p: "For the default example, $18,000 / $10,000 = 1.8. One fifth of a power (1/5 = 0.2) of 1.8 is <strong>1.124746</strong>, and subtracting 1 gives <strong>12.47%</strong> a year. Check it the other way: $10,000 growing by 12.47% a year is $11,247.46 after one year, $12,650.54 after two and <strong>$18,000.00</strong> after five.",
    },
    {
      p: "The total growth is E / B - 1, here 80.00%, and the growth multiple is E / B, here 1.80×. CAGR spreads that total over the years with compounding, which is why it is not simply 80% / 5 = 16%. To go the other way and see what a rate does to a sum over time, use the <a href=\"/financial/compound-interest-calculator\">compound interest calculator</a>.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "An investment" },
    {
      p: "You invested $10,000 and five years later it is worth $18,000, a gain of $8,000. The CAGR is <strong>12.47%</strong> a year and the money grew 1.80 times.",
    },
    {
      table: {
        head: ["Year", "Value", "Change that year", "Total growth"],
        rows: [
          ["1", "$11,247.46", "$1,247.46", "12.47%"],
          ["2", "$12,650.54", "$1,403.08", "26.51%"],
          ["3", "$14,228.64", "$1,578.11", "42.29%"],
          ["4", "$16,003.61", "$1,774.97", "60.04%"],
          ["5", "$18,000.00", "$1,996.39", "80.00%"],
        ],
        num: [0, 1, 2, 3],
        note: "The yearly change grows each year because each year's growth is earned on a larger value.",
      },
    },
    { h3: "Business revenue (UK)" },
    {
      p: "A small company's revenue rose from £250,000 to £420,000 over 4 years, up 68.00% in total. Its revenue CAGR is <strong>13.85%</strong> a year. At that steady rate, revenue would have been £284,621.25 after the first year and £324,037.03 after the second.",
    },
    { h3: "A fall in value (EU)" },
    {
      p: "A holding bought for €20,000 is worth €15,000 three years later, a loss of €5,000 or -25.00% in total. The CAGR is <strong>-9.14%</strong> a year: €20,000 shrinking by 9.14% a year is €18,171.21 after one year, €16,509.64 after two and €15,000.00 after three.",
    },
    { h3: "Part of a year" },
    {
      p: "$5,000 grows to $6,000 in 2 years and 6 months. With 2.5 years, the CAGR is <strong>7.57%</strong> a year. The table shows years 1 and 2 ($5,378.27 and $5,785.16) and a last row at 2.5 years at $6,000.00.",
    },

    { h2: "CAGR needed to double your money", id: "doubling" },
    {
      p: "The yearly rate needed to double (or triple) a value in a given number of years, from the same formula with E / B = 2 or 3. The rule of 72 (72 divided by the years) is a quick mental estimate of the doubling rate; it is close for periods of about 6 to 12 years.",
    },
    {
      table: {
        head: ["Years", "CAGR to double", "Rule of 72 estimate", "CAGR to triple"],
        rows: [
          ["2", "41.42%", "36.00%", "73.21%"],
          ["3", "25.99%", "24.00%", "44.22%"],
          ["4", "18.92%", "18.00%", "31.61%"],
          ["5", "14.87%", "14.40%", "24.57%"],
          ["6", "12.25%", "12.00%", "20.09%"],
          ["7", "10.41%", "10.29%", "16.99%"],
          ["8", "9.05%", "9.00%", "14.72%"],
          ["10", "7.18%", "7.20%", "11.61%"],
          ["12", "5.95%", "6.00%", "9.59%"],
          ["15", "4.73%", "4.80%", "7.60%"],
          ["20", "3.53%", "3.60%", "5.65%"],
          ["25", "2.81%", "2.88%", "4.49%"],
          ["30", "2.34%", "2.40%", "3.73%"],
        ],
        num: [0, 1, 2, 3],
      },
    },

    { h2: "CAGR vs average annual return", id: "vs-average" },
    {
      p: "The simple average of yearly returns is not the same as CAGR, and it flatters an investment whose returns go up and down. Take $10,000 that returns +60%, then -30%, then +20%:",
    },
    {
      ul: [
        "After +60%: $16,000.00",
        "After -30%: $11,200.00",
        "After +20%: $13,440.00",
      ],
    },
    {
      p: "The average of the three returns is (60 - 30 + 20) / 3 = <strong>16.67%</strong>. But $10,000 growing at 16.67% a year for three years would be $15,879.63, not $13,440.00. The CAGR from $10,000 to $13,440 in 3 years is <strong>10.36%</strong>, and that is the rate that matches what actually happened.",
    },
    {
      p: "The gap comes from losses hurting more than gains help: after a fall, you need a bigger gain just to get back. In the extreme, +50% followed by -50% averages 0.00%, yet $10,000 ends at $7,500.00, a CAGR of <strong>-13.40%</strong>. When a fund or an ad quotes an average annual return, check whether it is a simple average or a compound one.",
    },
    {
      callout: "Past growth rates do not predict future ones. CAGR describes what happened between two dates; a different start or end date can give a very different rate.",
    },

    { h2: "Limits of CAGR", id: "limits" },
    {
      ul: [
        "<strong>It smooths out volatility.</strong> A CAGR of 8% could come from steady 8% years or from wild swings. It says nothing about how bumpy the ride was or how far the value fell along the way.",
        "<strong>It ignores deposits and withdrawals.</strong> If you added money during the period, the ending value includes your own contributions, and CAGR counts them as growth. Use start and end values with no money added or taken out, or see how regular contributions grow with the <a href=\"/financial/investment-calculator\">investment calculator</a>.",
        "<strong>It depends on the dates chosen.</strong> Starting just after a crash or ending just before one changes the answer a lot. Compare periods with the same start and end dates.",
        "<strong>It does not include costs, taxes or inflation</strong> unless the values you enter already do. A nominal CAGR above inflation is a real gain; one below it is a loss of buying power.",
        "<strong>It needs positive values.</strong> A value that starts at zero, ends at zero or goes negative has no CAGR.",
      ],
    },
  ],
  faq: [
    {
      q: "How do I calculate CAGR?",
      a: "Divide the ending value by the beginning value, raise the result to the power of 1 divided by the number of years, and subtract 1. $10,000 to $18,000 in 5 years: 1.8 to the power 0.2 is 1.124746, so the CAGR is 12.47% a year.",
    },
    {
      q: "Can CAGR be negative?",
      a: "Yes. If the ending value is below the beginning value, CAGR is negative. €20,000 falling to €15,000 over 3 years is a CAGR of -9.14% a year.",
    },
    {
      q: "What is the difference between CAGR and average annual return?",
      a: "The average annual return is the simple average of each year's return; CAGR is the steady compound rate that links the start and end values. Returns of +60%, -30% and +20% average 16.67%, but the CAGR is 10.36%, which matches the real result.",
    },
    {
      q: "Can I use CAGR for part of a year?",
      a: "Yes. Enter the years as a decimal: 2 years and 6 months is 2.5. $5,000 growing to $6,000 in 2.5 years is a CAGR of 7.57% a year.",
    },
    {
      q: "Why is CAGR lower than total growth divided by years?",
      a: "Because growth compounds: each year's growth is earned on the previous years' growth as well. 80% over 5 years is 16% a year without compounding, but only 12.47% a year with it.",
    },
    {
      q: "Does CAGR work if I added money along the way?",
      a: "Not well. CAGR treats the whole ending value as growth, so deposits make the rate look higher and withdrawals make it look lower. Use values with no money added or taken out.",
    },
    {
      q: "What CAGR do I need to double my money?",
      a: "It depends on the time: 14.87% a year doubles a value in 5 years, 7.18% in 10 years and 3.53% in 20 years. The rule of 72 (72 divided by the years) gives a close estimate for periods of about 6 to 12 years.",
    },
  ],
  related: [
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "business/roi-calculator",
    "financial/inflation-calculator",
    "financial/retirement-calculator",
  ],
};

export default content;
