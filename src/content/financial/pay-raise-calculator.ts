// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/pay-raise-calculator.mts. Salaries and raises in the
// examples are examples, not averages; the page states no average-raise or
// inflation figures.
import type { ToolContent } from "@/site/types";
import { PAY_RAISE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: PAY_RAISE_SOURCES,
  h1: "Pay Raise Calculator",
  intro: "See your new salary or hourly rate after a raise, what the raise is worth per month, week and hour, and the raise as a percentage.",
  title: "Pay Raise Calculator - New Salary After a Raise",
  description:
    "Free pay raise calculator. Enter your salary or hourly rate and a raise in percent or money to see your new pay and the raise per month, week and hour.",
  keywords:
    "pay raise calculator, salary increase calculator, raise calculator, pay rise calculator, salary raise percentage, new salary after raise, hourly raise calculator, how to calculate a raise",
  features:
    "New pay after a raise for yearly salary or hourly pay; raise entered as a percentage or an amount; raise per year, month, week and hour; raise as a percentage of current pay; new pay at 2%, 3%, 4%, 5% and 10%; adjustable hours per week; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your current pay", text: "Choose Per year or Per hour and type your current pay before tax." },
    { name: "Enter the raise", text: "Choose By % for a percentage raise or By amount for a raise in money, then type it." },
    { name: "Check the hours", text: "Under More options, set your hours per week if they are not 40. They are only used to convert between hourly and yearly pay." },
    { name: "Read the results", text: "See your new pay, the raise per year, month, week and hour, the raise as a percentage and the new pay at other common percentages." },
  ],
  body: [
    { h2: "What this pay raise calculator shows", id: "what" },
    {
      lead: "A <strong>4%</strong> raise on a salary of <strong>$60,000</strong> takes it to <strong>$62,400</strong> a year. That is <strong>$2,400</strong> more a year, <strong>$200</strong> a month, <strong>$46.15</strong> a week or <strong>$1.15</strong> an hour for someone working 40 hours a week.",
    },
    {
      p: "Enter your pay as a yearly salary or an hourly rate, and the raise as a percentage or as an amount of money. The calculator shows the new pay in the same period, breaks the raise down per year, month, week and hour, and works out the raise as a percentage, so an offer of a fixed amount can be compared with a percentage offer. A table shows what your pay would be at 2%, 3%, 4%, 5% and 10%.",
    },
    {
      callout: "All figures are before tax. Your take-home pay rises by less than the gross raise, because part of it goes in income tax and other deductions.",
    },
    {
      takeaways: [
        "New pay = current pay × (1 + raise % / 100).",
        "Raise % = (new pay - current pay) / current pay × 100.",
        "A raise per month is the yearly raise divided by 12; per week, divided by 52.",
        "Two raises of 5% add up to 10.25%, not 10%, because the second applies to the higher pay.",
        "A raise smaller than the rise in prices still leaves you worse off in real terms.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your current pay.</strong> Pick Per year for a salary or Per hour for an hourly rate, and enter the amount before tax. Switching between the two converts the figure for you.",
        "<strong>Enter the raise.</strong> Pick By % if you were offered a percentage, or By amount if you were offered a sum of money per year or per hour.",
        "<strong>Check the hours.</strong> Hours per week, under More options, start at 40. They only matter for converting an hourly rate to yearly pay and back, and for the raise per hour.",
        "<strong>Read the results.</strong> The headline is your new pay. Below it are the raise per year, month, week and hour and the raise as a percentage.",
      ],
    },

    { h2: "The pay raise formula", id: "formula" },
    {
      formula: "New pay = P × (1 + r / 100)<br><br>Raise amount = P × r / 100",
      where: ["P = current pay, per year or per hour", "r = raise in percent: 4 for a 4% raise"],
    },
    {
      p: "For the default example, $60,000 × 4 / 100 = <strong>$2,400</strong>, so the new salary is $60,000 + $2,400 = <strong>$62,400</strong>, the same as $60,000 × 1.04.",
    },
    {
      p: "The calculator converts between periods with 52 weeks a year and 12 months a year. At 40 hours a week that is 2,080 paid hours a year, so a $60,000 salary works out at <strong>$28.85</strong> an hour and $62,400 at <strong>$30.00</strong> an hour.",
    },

    { h2: "How to work out a raise percentage", id: "percentage" },
    {
      p: "If you know your old and new pay, subtract the old pay from the new pay, divide by the old pay and multiply by 100.",
    },
    {
      formula: "Raise % = (new pay - old pay) / old pay × 100",
    },
    {
      p: "A salary that goes from $52,000 to $55,000 has risen by $3,000. $3,000 / $52,000 × 100 is <strong>5.77%</strong>. An hourly rate that goes from $20.00 to $21.50 has risen by <strong>7.50%</strong>. In the calculator, choose By amount and enter the difference: the raise as a percentage appears in the results.",
    },
    {
      p: "Always divide by the <em>old</em> pay. Dividing by the new pay gives a smaller number that understates the raise.",
    },

    { h2: "Raise at other percentages", id: "table" },
    {
      p: "What a salary of $60,000 becomes at common raise percentages, and how much more it pays each month. For a salary in pounds or euros the figures are the same with the other currency symbol.",
    },
    {
      table: {
        head: ["Raise", "New salary", "Extra per year", "Extra per month"],
        rows: [
          ["2%", "$61,200.00", "$1,200.00", "$100.00"],
          ["3%", "$61,800.00", "$1,800.00", "$150.00"],
          ["4%", "$62,400.00", "$2,400.00", "$200.00"],
          ["5%", "$63,000.00", "$3,000.00", "$250.00"],
          ["10%", "$66,000.00", "$6,000.00", "$500.00"],
        ],
        num: [1, 2, 3],
        note: "Before tax. The calculator shows the same table for the pay you enter.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A 4% raise on a US salary" },
    {
      p: "A salary of $60,000 with a 4% raise becomes <strong>$62,400</strong>. The raise is $2,400 a year, $200.00 a month and $46.15 a week.",
    },
    { h3: "A fixed raise on a UK salary" },
    {
      p: "A salary of £35,000 with a raise of £1,500 a year becomes <strong>£36,500</strong>. That is a raise of <strong>4.29%</strong>, or £125.00 a month and £28.85 a week. At 37.5 hours a week the raise is worth £0.77 an hour and the new pay £18.72 an hour.",
    },
    { h3: "A 3% raise on a salary in euros" },
    {
      p: "A salary of €45,000 with a 3% raise becomes <strong>€46,350</strong>, which is €1,350 a year more, or €112.50 a month. At 40 hours a week that is €22.28 an hour.",
    },
    { h3: "An hourly raise" },
    {
      p: "An hourly rate going from $20.00 to $21.50 is a raise of $1.50 an hour, or <strong>7.50%</strong>. At 40 hours a week that is $60.00 a week, $260.00 a month and $3,120 a year, and the new rate is $44,720 a year. A 5% raise on $20.00 would give $21.00 an hour, $173.33 a month more.",
    },
    { h3: "Two raises in a row" },
    {
      p: "A $60,000 salary raised by 5% becomes $63,000. Another 5% the next year takes it to <strong>$66,150</strong>, a total rise of <strong>10.25%</strong>. Each raise applies to the pay you had after the last one, so raises compound like interest.",
    },

    { h2: "A raise below inflation is a pay cut in real terms", id: "inflation" },
    {
      p: "A raise is only worth something if your pay rises faster than prices. If the things you buy cost more each year and your pay rises by a smaller percentage than prices, you can afford less than before, even though the number on your payslip went up. That is a cut in <em>real</em> pay.",
    },
    {
      p: 'When you weigh up a raise, compare it with the inflation rate for the same year, published by the national statistics office. The <a href="/financial/inflation-calculator">inflation calculator</a> shows what a sum of money is worth after prices rise.',
    },

    { h2: "Why your take-home pay rises by less", id: "take-home" },
    {
      p: "The figures here are gross pay, before tax. The extra pay is taxed like the rest of your income: in the US with federal and often state income tax and payroll taxes, and in the UK with Income Tax and National Insurance. Pension contributions taken as a percentage of pay also rise with it. So your take-home pay rises by less than the gross raise.",
    },
    {
      p: 'Income tax bands are marginal: a higher rate applies only to the part of income above each threshold. There are exceptions, though. In the UK the Personal Allowance goes down by £1 for every £2 of income above £100,000 and is gone at £125,140, so in that range a raise does increase the tax on income you already had, and in the US some credits and deductions phase out as income rises. To see what a raise does to your take-home pay, enter the new salary in the <a href="/financial/paycheck-calculator">paycheck calculator</a> (US) or the <a href="/financial/uk-take-home-pay-calculator">UK take-home pay calculator</a>.',
    },

    { h2: "Asking for a raise", id: "asking" },
    {
      ul: [
        "<strong>Know the numbers.</strong> Work out what the raise you want is in money per month and per year, as well as a percentage.",
        "<strong>Compare like with like.</strong> Turn a fixed-amount offer into a percentage, or a percentage into money, before comparing it with another offer.",
        "<strong>Look at the whole package.</strong> Bonuses, pension contributions, paid leave and hours can matter as much as the salary.",
        "<strong>Check the take-home effect.</strong> Use a paycheck or take-home pay calculator to see what reaches your bank account.",
      ],
    },
  ],
  faq: [
    {
      q: "How do I calculate a pay raise?",
      a: "Multiply your current pay by the raise percentage and divide by 100 to get the raise amount, then add it to your pay. A 4% raise on $60,000 is $2,400, so the new salary is $62,400.",
    },
    {
      q: "How do I work out the percentage of my raise?",
      a: "Subtract your old pay from your new pay, divide by your old pay and multiply by 100. Going from $52,000 to $55,000 is $3,000 / $52,000 × 100 = 5.77%.",
    },
    {
      q: "How much is a 4% raise per month?",
      a: "One twelfth of the yearly raise. On a $60,000 salary a 4% raise is $2,400 a year, which is $200.00 a month before tax.",
    },
    {
      q: "How does an hourly raise convert to a yearly one?",
      a: "Multiply the hourly raise by your hours per week and by 52. A raise of $1.50 an hour at 40 hours a week is $3,120 a year.",
    },
    {
      q: "Are two 5% raises the same as one 10% raise?",
      a: "No, slightly more. The second raise applies to the higher pay, so $60,000 raised by 5% twice becomes $66,150, a total rise of 10.25%.",
    },
    {
      q: "Is my raise really a raise if prices are rising?",
      a: "Only if it is larger than the rise in prices. A raise smaller than inflation means you can buy less with your pay than before, which is a pay cut in real terms.",
    },
    {
      q: "Why did my paycheck go up by less than my raise?",
      a: "The raise is gross pay. Income tax, payroll taxes or National Insurance, and pension contributions take a share of it, so take-home pay rises by less.",
    },
  ],
  related: [
    "financial/salary-calculator",
    "financial/paycheck-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/inflation-calculator",
    "business/freelance-rate",
  ],
};

export default content;
