// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/savings-goal-calculator.mts.
import type { ToolContent } from "@/site/types";
import { SAVINGS_GOAL_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: SAVINGS_GOAL_SOURCES,
  h1: "Savings Goal Calculator",
  intro: "Find how much to save each month to reach a target by a set date, counting what you have saved and the interest you earn.",
  title: "Savings Goal Calculator - Monthly Savings Needed",
  description:
    "Free savings goal calculator. Find the monthly amount needed to reach a target by a date, with your current savings and interest, plus a progress table by year.",
  keywords:
    "savings goal calculator, how much to save each month, monthly savings calculator, savings target calculator, save for a house deposit, emergency fund calculator",
  features:
    "Monthly deposit needed, total deposited and interest earned, current savings and monthly compounding included, years and months, progress table, works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your target", text: "Type the amount you want to have saved." },
    { name: "Enter what you have already", text: "Type your current savings toward this goal, or 0." },
    { name: "Enter the interest rate", text: "Type the yearly interest rate your savings account pays. Interest is compounded monthly, so use the stated interest rate rather than the APY (US) or AER (UK), which already include compounding." },
    { name: "Set the time", text: "Choose the years and extra months until you need the money." },
    { name: "Read the monthly amount", text: "The calculator shows the monthly deposit needed, the total you put in, the interest earned and a progress table." },
  ],
  body: [
    { h2: "What this savings goal calculator tells you", id: "what" },
    {
      lead: "Tell the calculator what you want to save, what you have and how long you have, and it works out the monthly deposit. With the defaults, reaching <strong>$20,000</strong> in <strong>3 years</strong> from <strong>$2,000</strong> already saved, at <strong>4%</strong> interest, takes <strong>$464.77 a month</strong>.",
    },
    {
      p: "Over the three years you would deposit $16,731.54 and earn $1,268.46 in interest. Without any interest you would need $500.00 a month, so interest does about $35 a month of the work in this example.",
    },
    {
      p: "The calculator assumes a fixed interest rate, monthly compounding and a deposit at the <strong>end</strong> of each month. Real accounts may compound daily or pay interest yearly, and rates change, so treat the result as a plan rather than a promise.",
    },
    {
      takeaways: [
        "The longer you have, the less you need each month, and the more of the target interest provides.",
        "Money you already have counts twice: it reduces the gap and earns interest along the way.",
        "At low interest rates, the time you allow matters far more than the rate.",
        "If your current savings will grow to the target on their own, the calculator tells you no deposits are needed.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the target.</strong> If the goal is a future price, such as a car or a course, consider raising it for inflation first (the inflation calculator does this).",
        "<strong>Enter what you have saved.</strong> Only count money set aside for this goal.",
        "<strong>Enter the interest rate.</strong> Use the annual rate on the account you will save into. Use 0% for cash or a current account that pays nothing.",
        "<strong>Set the time.</strong> Use years plus extra months, for example 4 years and 6 months.",
        "<strong>Read the result and the table.</strong> The table shows your balance at the end of each year and what share of the target you have reached.",
      ],
    },

    { h2: "The savings goal formula", id: "formula" },
    {
      formula: "D = (T - C(1 + i)<sup>n</sup>) × i / ((1 + i)<sup>n</sup> - 1)",
      where: [
        "D = monthly deposit, made at the end of each month",
        "T = savings target",
        "C = current savings",
        "i = annual interest rate / 12 (as a decimal)",
        "n = number of months",
      ],
    },
    {
      p: "The first part, C(1 + i)<sup>n</sup>, is what your current savings grow to by themselves. The rest of the target has to come from the deposits, which form an ordinary annuity: a series of equal payments at the end of each month, each earning interest until the end. At 0% interest the formula simplifies to D = (T - C) / n.",
    },
    {
      p: "Making the deposit at the start of each month instead would mean slightly less is needed, because each deposit earns one more month of interest. The difference is small: at 4% over three years, a dollar a month grows to 38.1816 dollars when paid at the end of each month and 38.3088 when paid at the start.",
    },

    { h2: "Worked example: a house deposit", id: "example" },
    {
      p: "You want £30,000 for a house deposit in 4 years and 6 months. You have £5,000 saved and an account paying 4.5%. Left alone, the £5,000 would grow to £6,119.98, so the deposits need to cover the rest. The calculator gives <strong>£399.78 a month</strong>.",
    },
    {
      table: {
        head: ["After", "Deposited", "Interest", "Balance"],
        num: [1, 2, 3],
        rows: [
          ["1 year", "£4,797.40", "£329.89", "£10,127.29"],
          ["2 years", "£9,594.80", "£895.33", "£15,490.14"],
          ["3 years", "£14,392.21", "£1,707.14", "£21,099.35"],
          ["4 years", "£19,189.61", "£2,776.63", "£26,966.24"],
          ["4 years 6 months", "£21,588.31", "£3,411.69", "£30,000.00"],
        ],
        note: "Deposited excludes the £5,000 starting balance. Balance includes it.",
      },
    },
    {
      p: "Interest earned grows faster each year because it is earned on a bigger balance: £329.89 in the first year, and £635.06 in the last six months alone.",
    },

    { h2: "Saving $10,000: time and interest rate", id: "tables" },
    {
      p: "Starting from zero at 4%, here is the monthly saving needed to reach $10,000 over different periods:",
    },
    {
      table: {
        head: ["Time", "Monthly saving", "Total deposited", "Interest earned"],
        num: [1, 2, 3],
        rows: [
          ["1 year", "$818.17", "$9,817.99", "$182.01"],
          ["2 years", "$400.92", "$9,621.98", "$378.02"],
          ["3 years", "$261.91", "$9,428.63", "$571.37"],
          ["5 years", "$150.83", "$9,049.91", "$950.09"],
          ["10 years", "$67.91", "$8,149.42", "$1,850.58"],
        ],
        note: "4% a year, compounded monthly, deposits at the end of each month.",
      },
    },
    {
      p: "And over five years, from zero, at different rates:",
    },
    {
      table: {
        head: ["Interest rate", "Monthly saving", "Total deposited", "Interest earned"],
        num: [0, 1, 2, 3],
        rows: [
          ["0%", "$166.67", "$10,000.00", "$0.00"],
          ["2%", "$158.61", "$9,516.66", "$483.34"],
          ["4%", "$150.83", "$9,049.91", "$950.09"],
          ["5%", "$147.05", "$8,822.74", "$1,177.26"],
          ["7%", "$139.68", "$8,380.72", "$1,619.28"],
        ],
        note: "$10,000 target over 5 years. Total deposited is the exact monthly amount times 60.",
      },
    },
    {
      p: "Going from 2% to 4% interest saves about $8 a month here. Giving yourself five years instead of three saves about $111 a month. For short goals, time is the stronger lever.",
    },

    { h2: "More examples", id: "examples" },
    {
      ul: [
        "<strong>Emergency fund:</strong> $15,000 in 2 years from nothing at 4% needs <strong>$601.37 a month</strong>, with $567.03 of the target coming from interest.",
        "<strong>Holiday:</strong> €3,000 in 10 months with €500 saved, at 3%, needs <strong>€245.95 a month</strong>.",
        "<strong>Already on track:</strong> with $4,500 saved toward $5,000 over 3 years at 5%, the savings grow to $5,226.63 on their own, so no monthly deposit is needed.",
      ],
    },

    { h2: "Tips for reaching a savings goal", id: "tips" },
    {
      ul: [
        "<strong>Automate it.</strong> A standing order or automatic transfer on payday makes the monthly amount happen without a decision each month.",
        "<strong>Match the account to the time.</strong> For goals a few years away, savings accounts and certificates of deposit protect the balance. Stock market investments can grow faster but can also fall just when you need the money.",
        "<strong>Allow for tax on interest.</strong> Interest may be taxable depending on your country and account type, which reduces the effective rate.",
        "<strong>Revisit the plan.</strong> If rates change or you fall behind, rerun the calculator with your current balance and the time left.",
      ],
    },
  ],
  faq: [
    {
      q: "How much do I need to save each month to reach my goal?",
      a: "Enter the target, what you have saved, the interest rate and the time. With $2,000 saved, a $20,000 target in 3 years at 4% needs $464.77 a month.",
    },
    {
      q: "Does the calculator assume deposits at the start or end of the month?",
      a: "The end of each month. Interest is compounded monthly at the annual rate divided by 12. Paying in at the start of the month would need slightly less each month.",
    },
    {
      q: "What if I have no interest?",
      a: "Enter 0%. The monthly amount is then simply the gap divided by the number of months: $18,000 over 36 months is $500.00 a month.",
    },
    {
      q: "Why is the total deposited not exactly the monthly amount times the months?",
      a: "The monthly amount is shown rounded to the cent, while totals use the exact figure. The difference is never more than half a cent per month.",
    },
    {
      q: "What does it mean if no monthly saving is needed?",
      a: "Your current savings will grow to the target on their own at the rate you entered. The calculator shows what they will grow to instead.",
    },
    {
      q: "Should I include inflation?",
      a: "If the goal is a price in the future, yes. Use the inflation calculator to turn today's price into a future one, then enter that as the target here.",
    },
    {
      q: "How is this different from the savings calculator?",
      a: "The savings calculator starts from a monthly deposit and shows what it grows to. This calculator starts from the target and works backward to the monthly deposit.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/savings-calculator",
    "financial/compound-interest-calculator",
    "financial/inflation-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator"
  ],
};

export default content;
