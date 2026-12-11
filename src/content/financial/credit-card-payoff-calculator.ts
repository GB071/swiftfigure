// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/credit-card-payoff-calculator.mts.
import type { ToolContent } from "@/site/types";
import { CREDIT_CARD_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: CREDIT_CARD_SOURCES,
  h1: "Credit Card Payoff Calculator",
  intro: "See how long it takes to clear a credit card balance and how much interest you pay, or the monthly payment needed to clear it by a date.",
  title: "Credit Card Payoff Calculator - Time and Interest",
  description:
    "Free credit card payoff calculator. See how long a balance takes to clear, the total interest, and the payment needed to be debt-free by a date.",
  keywords:
    "credit card payoff calculator, credit card interest calculator, how long to pay off credit card, credit card minimum payment calculator, debt payoff calculator, pay off credit card in 12 months",
  features:
    "Months to pay off and total interest for a fixed payment, payment needed to clear a balance by a date, comparison with minimum payments, year-by-year or month-by-month schedule, works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose the question", text: 'Pick "I can pay a fixed amount" to see how long it takes, or "Pay off by a date" to see the payment needed.' },
    { name: "Enter the balance and APR", text: "Type what you owe and the card's annual percentage rate from your statement." },
    { name: "Enter the payment or the months", text: "Type the monthly payment you can afford, or the number of months you want to be debt-free in." },
    { name: "Set the minimum payment rule", text: "Enter your card's minimum payment percentage and floor to compare with paying only the minimum." },
    { name: "Read the results", text: "See the payoff time, total interest, total paid and a payoff schedule." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Credit card interest makes a balance expensive to carry. With the defaults, a <strong>$5,000</strong> balance at <strong>22% APR</strong>, paid off at <strong>$200 a month</strong>, takes <strong>34 payments</strong> (2 years 10 months) and costs <strong>$1,749.88</strong> in interest.",
    },
    {
      p: "Paying only a minimum of 3% of the balance, with a $25 floor, the same balance would take 198 payments (16 years 6 months) and cost $6,718.31 in interest. The fixed $200 plan saves <strong>$4,968.43</strong>.",
    },
    {
      p: "The calculator works in two directions. Give it a monthly payment and it shows how long payoff takes. Give it a number of months and it shows the fixed payment that clears the balance in exactly that time.",
    },
    {
      takeaways: [
        "Monthly interest is roughly the balance × APR / 12. On $5,000 at 22% that is $91.67 in the first month.",
        "A payment that does not beat the monthly interest never clears the balance.",
        "Small increases in the payment cut the time and interest sharply.",
        "Minimum payments shrink as the balance falls, which is why they take so long.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose a mode.</strong> Use the fixed amount mode if you know your budget. Use the pay-off-by-a-date mode if you have a deadline, such as the end of a 0% promotion.",
        "<strong>Enter the balance and APR.</strong> Both are on your statement. If parts of the balance have different rates, run each part separately or use a weighted average.",
        "<strong>Enter the payment or the months.</strong> Assume you add no new spending to the card while paying it off.",
        "<strong>Set the minimum payment rule.</strong> Issuers calculate minimum payments differently. A common shape is a percentage of the balance with a fixed floor, which is what the calculator uses. Check your card's terms and adjust the two fields to match.",
        "<strong>Read the schedule.</strong> It shows each year by default; tick \"Show every month\" for the full month-by-month table.",
      ],
    },

    { h2: "How the interest is calculated", id: "formula" },
    {
      formula: "Interest this month = balance × APR / 12<br><br>New balance = balance + interest - payment",
      where: ["APR = annual percentage rate, as a decimal", "payment = your fixed payment, or the minimum payment"],
    },
    {
      p: "The calculator repeats this each month until the balance reaches zero. The last payment is usually smaller, just enough to clear what is left. In pay-off-by-a-date mode, the fixed payment comes from the standard loan formula: P = B × i / (1 - (1 + i)<sup>-n</sup>), where B is the balance, i is APR / 12 and n is the number of months.",
    },
    {
      callout:
        "<strong>A simplification.</strong> Real cards usually charge interest on the average daily balance, compound daily or monthly, round to the cent and may charge different rates for purchases, cash advances and balance transfers. Your statement will differ slightly from these figures, but the comparison between payment plans holds.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "You owe £3,200 on a card at 24.9% APR. The first month's interest is <strong>£66.40</strong>, so any payment has to be bigger than that to make progress.",
    },
    {
      ul: [
        "At <strong>£150 a month</strong>: 29 payments, £1,070.04 in interest, £4,270.04 paid in total.",
        "At <strong>£250 a month</strong>: 16 payments, £557.83 in interest, £3,757.83 paid in total.",
        "To clear it in <strong>12 months</strong>: £303.99 a month.",
      ],
    },
    {
      p: "Adding £100 a month to the payment saves £512.21 in interest and 13 months.",
    },

    { h2: "How the payment changes the cost", id: "payments" },
    {
      table: {
        head: ["Monthly payment", "Months to pay off", "Total interest", "Total paid"],
        num: [0, 1, 2, 3],
        rows: [
          ["$100", "137", "$8,678.06", "$13,678.06"],
          ["$150", "52", "$2,798.05", "$7,798.05"],
          ["$200", "34", "$1,749.88", "$6,749.88"],
          ["$250", "26", "$1,285.72", "$6,285.72"],
          ["$300", "21", "$1,021.60", "$6,021.60"],
          ["$400", "15", "$731.60", "$5,731.60"],
          ["$500", "12", "$574.44", "$5,574.44"],
        ],
        note: "$5,000 balance at 22% APR, no new spending.",
      },
    },
    {
      p: "Going from $100 to $150 a month cuts the payoff time from 137 months to 52 and saves $5,880.01 in interest. At $100 a month, more than half of each payment goes on interest for the first 99 months.",
    },

    { h2: "Paying off by a date", id: "by-date" },
    {
      table: {
        head: ["Pay off in", "Monthly payment", "Total interest", "Total paid"],
        num: [1, 2, 3],
        rows: [
          ["12 months", "$467.97", "$615.66", "$5,615.66"],
          ["18 months", "$328.64", "$915.58", "$5,915.58"],
          ["24 months", "$259.39", "$1,225.38", "$6,225.38"],
          ["36 months", "$190.95", "$1,874.28", "$6,874.28"],
          ["48 months", "$157.53", "$2,561.46", "$7,561.46"],
          ["60 months", "$138.09", "$3,285.67", "$8,285.67"],
        ],
        note: "$5,000 balance at 22% APR.",
      },
    },
    {
      p: "If the card has a 0% promotional rate, interest does not apply while it lasts: $5,000 at 0% over 24 months is $208.33 a month. Check when the promotion ends and what rate applies after it.",
    },

    { h2: "Why minimum payments take so long", id: "minimum" },
    {
      p: "A minimum payment is usually a small percentage of the balance, so as the balance falls the payment falls too. On $5,000 at 22%, a 3% minimum with a $25 floor starts at $152.75 and keeps shrinking until the floor takes over. Most of each payment goes on interest for years.",
    },
    {
      table: {
        head: ["Minimum rule", "Time to pay off", "Total interest"],
        num: [2],
        rows: [
          ["1% of balance, $25 floor", "Never", "-"],
          ["2% of balance, $25 floor", "68 years 1 month", "$35,957.75"],
          ["2.5% of balance, $25 floor", "24 years 10 months", "$11,109.09"],
          ["3% of balance, $25 floor", "16 years 6 months", "$6,718.31"],
          ["4% of balance, $25 floor", "10 years 6 months", "$3,799.08"],
          ["5% of balance, $25 floor", "7 years 11 months", "$2,660.35"],
        ],
        note: "$5,000 balance at 22% APR. The percentage is taken of the balance after that month's interest. Real issuers' rules vary.",
      },
    },
    {
      p: "With a 1% minimum, the payment is smaller than the monthly interest, so the balance never goes down. Many issuers avoid this by setting the minimum as interest plus a percentage of the balance, or by using a higher percentage. Rules differ between issuers and countries, so check your card's terms and enter your own figures.",
    },
    {
      callout:
        "<strong>When the payment does not cover the interest,</strong> the calculator shows a notice instead of a result. On $5,000 at 22%, a $90 payment is below the $91.67 of monthly interest, and the balance would never fall.",
      warn: true,
    },

    { h2: "Ways to pay a card off faster", id: "tips" },
    {
      ul: [
        "<strong>Pay a fixed amount, not the minimum.</strong> Keeping the payment the same as the balance falls is what makes the difference.",
        "<strong>Stop adding new spending</strong> to the card you are paying off. The calculator assumes none.",
        "<strong>Target the highest APR first</strong> if you have several cards, while paying the minimum on the others. Run each card through the calculator to see the interest it costs.",
        "<strong>Consider a lower rate.</strong> A balance transfer or a personal loan at a lower rate can cut the interest, but check fees and what happens when any promotional rate ends. The personal loan calculator shows the cost of a fixed loan.",
      ],
    },
  ],
  faq: [
    {
      q: "How long will it take to pay off my credit card?",
      a: "Enter your balance, APR and monthly payment. For example, $5,000 at 22% APR paid at $200 a month takes 34 payments, or 2 years 10 months, with $1,749.88 of interest.",
    },
    {
      q: "How much do I need to pay to clear my card in a year?",
      a: "Use the pay-off-by-a-date mode with 12 months. $5,000 at 22% APR needs $467.97 a month, with $615.66 of interest in total.",
    },
    {
      q: "Why does my payment not reduce the balance?",
      a: "If the payment is less than or equal to the monthly interest, nothing is left over to reduce the balance. Monthly interest is roughly the balance × APR / 12: $91.67 on $5,000 at 22%. The calculator shows a notice when this happens.",
    },
    {
      q: "How is the minimum payment calculated?",
      a: "It depends on the issuer. Common rules are a percentage of the balance, or interest plus a percentage, with a fixed floor. This calculator uses a percentage of the balance with a floor; set both to match your card's terms.",
    },
    {
      q: "Why is my statement different from the calculator?",
      a: "Card issuers usually charge interest on the average daily balance and may round, compound daily or charge different rates on different parts of the balance. The calculator uses APR / 12 on the balance each month, which is close but not identical.",
    },
    {
      q: "Does the calculator include new purchases or fees?",
      a: "No. It assumes the balance only changes through interest and your payments. New spending, annual fees or late fees would make payoff take longer.",
    },
    {
      q: "What about a 0% APR card?",
      a: "Enter 0% for the APR. With no interest, the payoff time is just the balance divided by the payment: $5,000 at $200 a month takes 25 payments.",
    },
  ],
  related: [
    "financial/personal-loan-calculator",
    "financial/loan-calculator",
    "financial/savings-goal-calculator",
    "financial/compound-interest-calculator",
    "math/percentage-calculator",
  ],
};

export default content;
