// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/inflation-calculator.mts. No historical inflation figures are
// quoted; readers are pointed to BLS, ONS and Eurostat instead.
import type { ToolContent } from "@/site/types";
import { INFLATION_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: INFLATION_SOURCES,
  h1: "Inflation Calculator",
  intro: "See what something will cost in the future, or what your money will be worth, at an inflation rate you choose.",
  title: "Inflation Calculator - Future Cost and Purchasing Power",
  description:
    "Free inflation calculator. See what something costing $1,000 today will cost in future years, and what your money will be worth in today's terms, year by year.",
  keywords:
    "inflation calculator, future value inflation, purchasing power calculator, future cost calculator, inflation adjusted value, what will money be worth, cost of living increase",
  features:
    "Future cost and purchasing power at a constant inflation rate, total price rise and purchasing power lost, year-by-year table, works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose the question", text: "Pick Future cost to see what a price will become, or Purchasing power to see what money will be worth." },
    { name: "Enter the amount", text: "Type today's price or the sum of money you have." },
    { name: "Enter an inflation rate", text: "Type the yearly rate you expect, such as 2 or 3. The calculator assumes it stays the same every year." },
    { name: "Enter the number of years", text: "Type how many years ahead you want to look." },
    { name: "Read the results", text: "See the future cost, the purchasing power, the total price rise and a year-by-year table." },
  ],
  body: [
    { h2: "What this inflation calculator shows", id: "what" },
    {
      lead: "Inflation means prices rise over time, so the same money buys less. At the default <strong>3%</strong> a year, something that costs <strong>$1,000</strong> today would cost <strong>$1,343.92</strong> in 10 years. Turned around, $1,000 held for 10 years would buy only what <strong>$744.09</strong> buys today.",
    },
    {
      p: "The calculator answers both questions, which are two sides of the same calculation. Future cost tells you how much more you will need to pay. Purchasing power tells you what a fixed sum, such as cash under the mattress or a pension that does not rise, will really be worth. It also shows the total price rise over the period (34.39% in the default example) and the share of purchasing power lost (25.59%).",
    },
    {
      p: "This is a forward-looking, rate-based calculator. It does not contain historical price data. You choose the rate, and the calculator applies it every year.",
    },
    {
      takeaways: [
        "Future cost = today's cost × (1 + inflation)<sup>years</sup>.",
        "Purchasing power = today's amount / (1 + inflation)<sup>years</sup>.",
        "Inflation compounds: 2% a year for 20 years raises prices by 48.59%, not 40%.",
        "At 3% a year, prices double in about 23.4 years.",
        "Savings only keep their value if they earn more than inflation after tax.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Pick Future cost or Purchasing power.</strong> The headline changes; both figures are always shown underneath.",
        "<strong>Enter the amount.</strong> For future cost, use today's price of the thing you are planning for. For purchasing power, use the sum of money.",
        "<strong>Choose an inflation rate.</strong> There is no single correct number. Try a few rates to see a range, and look at recent official figures for your country (see the sources at the end of this article).",
        "<strong>Enter the years.</strong> Whole years from 0 to 100.",
        "<strong>Read the table.</strong> It shows the future cost, the purchasing power and the total price rise for every year.",
      ],
    },

    { h2: "The inflation formulas", id: "formula" },
    {
      formula: "Future cost = A × (1 + r/100)<sup>n</sup><br><br>Purchasing power = A / (1 + r/100)<sup>n</sup>",
      where: ["A = amount today", "r = yearly inflation rate, in percent", "n = number of years"],
    },
    {
      p: "The total price rise is (1 + r/100)<sup>n</sup> - 1, and the purchasing power lost is 1 - 1 / (1 + r/100)<sup>n</sup>. They are not the same number: over 10 years at 3%, prices rise 34.39% but money loses 25.59% of its value. A price that goes up by a third means each dollar buys a quarter less.",
    },

    { h2: "Worked examples", id: "example" },
    {
      p: "<strong>Planning a future cost.</strong> A year of college costs $25,000 today and your child starts in 15 years. If those costs rise 4% a year, the same year would cost <strong>$45,023.59</strong>, an 80.09% increase. Saving $25,000 would cover a little over half of it.",
    },
    {
      p: "<strong>Checking a fixed income.</strong> You expect a pension of $40,000 a year that does not rise with inflation. After 25 years at 2.5% inflation, it would buy what <strong>$21,575.62</strong> buys today, a loss of 46.06% of its purchasing power.",
    },
    {
      p: "<strong>Pounds and euros.</strong> The maths is the same in any currency. £500 at 2% inflation for 5 years has the purchasing power of £452.87 today. €1,000 at 2% for 20 years is worth €672.97 in today's money, while an item costing €1,000 now would cost €1,485.95.",
    },

    { h2: "Year by year at 3% inflation", id: "table" },
    {
      table: {
        head: ["Year", "Cost of $1,000 today", "Value of $1,000 in today's money", "Total price rise"],
        num: [0, 1, 2, 3],
        rows: [
          ["1", "$1,030.00", "$970.87", "3.00%"],
          ["2", "$1,060.90", "$942.60", "6.09%"],
          ["3", "$1,092.73", "$915.14", "9.27%"],
          ["4", "$1,125.51", "$888.49", "12.55%"],
          ["5", "$1,159.27", "$862.61", "15.93%"],
          ["6", "$1,194.05", "$837.48", "19.41%"],
          ["7", "$1,229.87", "$813.09", "22.99%"],
          ["8", "$1,266.77", "$789.41", "26.68%"],
          ["9", "$1,304.77", "$766.42", "30.48%"],
          ["10", "$1,343.92", "$744.09", "34.39%"],
        ],
        note: "Constant 3% inflation each year. This is the calculator's default table.",
      },
    },

    { h2: "What $100 becomes at different rates", id: "rates" },
    {
      table: {
        head: ["Inflation", "Cost in 10 years", "Cost in 20 years", "Cost in 30 years", "Value in 30 years"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["2%", "$121.90", "$148.59", "$181.14", "$55.21"],
          ["3%", "$134.39", "$180.61", "$242.73", "$41.20"],
          ["4%", "$148.02", "$219.11", "$324.34", "$30.83"],
          ["5%", "$162.89", "$265.33", "$432.19", "$23.14"],
          ["6%", "$179.08", "$320.71", "$574.35", "$17.41"],
        ],
        note: "Cost = what $100 of goods today would cost. Value = what $100 would buy, in today's money.",
      },
    },
    {
      p: "Small differences in the rate matter a lot over long periods. Over 30 years, the gap between 2% and 4% inflation turns a $100 basket into $181.14 or $324.34.",
    },

    { h2: "How long until prices double", id: "doubling" },
    {
      p: "The time for prices to double, which is also the time for money to lose half its purchasing power, is ln 2 / ln(1 + r/100). The \"rule of 72\" approximates it as 72 divided by the rate, and it is close for typical rates.",
    },
    {
      table: {
        head: ["Inflation", "Years to double", "Rule of 72"],
        num: [0, 1, 2],
        rows: [
          ["1%", "69.7", "72.0"],
          ["2%", "35.0", "36.0"],
          ["3%", "23.4", "24.0"],
          ["4%", "17.7", "18.0"],
          ["5%", "14.2", "14.4"],
          ["6%", "11.9", "12.0"],
          ["8%", "9.0", "9.0"],
          ["10%", "7.3", "7.2"],
        ],
      },
    },

    { h2: "Inflation and your savings", id: "savings" },
    {
      p: "Interest only makes you better off if it beats inflation. $1,000 earning 4% a year grows to $1,480.24 in 10 years. With 3% inflation over the same period, that is worth <strong>$1,101.44</strong> in today's money: a real gain of $101.44 over the 10 years, before any tax on the interest. Money in an account paying less than inflation loses purchasing power even though the balance goes up.",
    },
    {
      callout:
        "To plan a savings target in future money, work out the future cost here first, then use the savings goal calculator to find the monthly amount needed to reach it.",
    },

    { h2: "Where to find actual inflation rates", id: "inflation-data" },
    {
      p: "Past inflation varies a great deal between countries and over time, and a single long-run average can hide years of much higher or lower inflation. For actual figures, use your country's official statistics agency:",
    },
    {
      ul: [
        "<strong>United States:</strong> the Consumer Price Index (CPI) from the Bureau of Labor Statistics (bls.gov).",
        "<strong>United Kingdom:</strong> CPI and CPIH from the Office for National Statistics (ons.gov.uk).",
        "<strong>Euro area and EU:</strong> the Harmonised Index of Consumer Prices (HICP) from Eurostat, with national figures from each country's statistics office.",
      ],
    },
    {
      p: "Your own inflation can differ from the official figure. The index tracks a typical basket of goods and services, and if you spend more than average on rent, energy, childcare or travel, the prices you face may rise faster or slower.",
    },
  ],
  faq: [
    {
      q: "How do I calculate the future cost of something with inflation?",
      a: "Multiply today's price by (1 + inflation rate) raised to the number of years. At 3% for 10 years, $1,000 × 1.03<sup>10</sup> = $1,343.92.",
    },
    {
      q: "How do I work out what money will be worth in the future?",
      a: "Divide the amount by (1 + inflation rate) raised to the number of years. At 3% for 10 years, $1,000 / 1.03<sup>10</sup> = $744.09 in today's money.",
    },
    {
      q: "What inflation rate should I use?",
      a: "There is no right answer, because nobody knows future inflation. Try two or three rates to see a range, and check your country's official statistics agency for recent figures.",
    },
    {
      q: "Why is 2% a year for 20 years more than 40%?",
      a: "Inflation compounds: each year's rise is on top of the previous years' higher prices. 1.02<sup>20</sup> is about 1.4859, so prices rise 48.59%.",
    },
    {
      q: "Does this calculator use historical inflation data?",
      a: "No. It applies the rate you choose every year. For past inflation, use the Bureau of Labor Statistics (US), the Office for National Statistics (UK) or Eurostat (EU).",
    },
    {
      q: "Can I enter deflation?",
      a: "Yes, type a negative rate. At -1% a year for 10 years, $1,000 of goods would cost $904.38, and $1,000 would buy what $1,105.73 buys today.",
    },
    {
      q: "Why are the price rise and the purchasing power loss different?",
      a: "They are measured from different starting points. At 3% for 10 years prices rise 34.39%, measured from today's price, while money loses 25.59% of its value, measured from today's buying power.",
    },
  ],
  related: [
    "financial/savings-goal-calculator",
    "financial/retirement-calculator",
    "financial/compound-interest-calculator",
    "financial/savings-calculator",
    "financial/investment-calculator",
  ],
};

export default content;
