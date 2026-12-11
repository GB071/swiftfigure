// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/debt-payoff-calculator.mts. The debts in the examples are
// labelled as examples, not typical rates. General information, no advice.
import type { ToolContent } from "@/site/types";
import { DEBT_PAYOFF_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: DEBT_PAYOFF_SOURCES,
  h1: "Debt Payoff Calculator: Snowball vs Avalanche",
  intro: "List your debts and an extra monthly payment to see when you could be debt-free with the snowball and avalanche methods, and which costs less interest.",
  title: "Debt Payoff Calculator - Snowball vs Avalanche",
  description:
    "Free debt payoff calculator. Compare the debt snowball and debt avalanche methods and see your debt-free date, total interest and payoff order.",
  keywords:
    "debt payoff calculator, debt snowball calculator, debt avalanche calculator, snowball vs avalanche, debt free date calculator, pay off debt faster, debt repayment calculator",
  features:
    "Any number of debts with balance, interest rate and minimum payment; extra monthly payment; snowball and avalanche simulated month by month; debt-free date; total interest for each method; payoff order; balance by year chart and table; shareable link; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "List your debts", text: "For each debt enter a name, the balance, the interest rate and the minimum monthly payment. Add or remove rows as needed." },
    { name: "Add an extra payment", text: "Enter how much you can pay each month on top of all the minimums." },
    { name: "Compare the methods", text: "See how long each method takes, the total interest and how much the avalanche method saves." },
    { name: "Check the plan", text: "Read the payoff order and the balance by year in the chart and table below the result." },
  ],
  body: [
    { h2: "What this debt payoff calculator shows", id: "what" },
    {
      lead: "When you owe money on several debts, the order you pay them off changes how much interest you pay. With the three example debts the calculator opens with, a total of <strong>$24,500</strong> and <strong>$200</strong> a month on top of the minimums, both methods clear everything in <strong>2 years 10 months</strong>, but the avalanche method costs <strong>$418.28</strong> less in interest.",
    },
    {
      p: "The calculator runs both plans month by month. Each month it adds interest to every debt, pays the minimum on each one and puts everything left over on one target debt. When a debt is paid off, its minimum payment rolls into the next target, so the amount you pay each month stays the same until you are debt-free.",
    },
    {
      callout: "The debts the calculator opens with are examples, not typical rates or balances. Use the figures on your own statements. The results are an estimate for comparing methods, not financial advice.",
    },
    {
      takeaways: [
        "Snowball: pay off the smallest balance first.",
        "Avalanche: pay off the highest interest rate first.",
        "The avalanche method normally costs less interest; how much less depends on your debts.",
        "The snowball method clears your first debt sooner, which some people find motivating.",
        "When the smallest debt also has the highest rate, the two methods are the same.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>List your debts.</strong> For each one, enter the balance you owe, the interest rate (the APR on a card) and the minimum monthly payment from your statement. Use + Add another debt for more rows and Remove to delete one. Rows left blank are ignored.",
        "<strong>Enter an extra payment.</strong> This is the amount you can pay each month on top of all the minimums. Enter 0 to see what happens with minimums only.",
        "<strong>Read the result.</strong> The headline shows how much less interest the avalanche method costs. Below it are the time to debt-free, the month you would get there and the total interest for each method.",
        "<strong>Look at the plan.</strong> The payoff order table shows which debt is cleared first under each method and in which month. The chart and the year-by-year table show your total balance falling.",
      ],
    },

    { h2: "The debt snowball method", id: "snowball" },
    {
      p: "With the snowball method you list your debts from the smallest balance to the largest. You pay the minimum on every debt and put all your extra money on the smallest one. When it is gone, its minimum and your extra payment go to the next smallest, so the payment you throw at each debt grows like a snowball rolling downhill.",
    },
    {
      p: "The interest rate plays no part in the order. The appeal is that you clear whole debts early: in the default example the snowball method pays off the personal loan in <strong>month 11</strong>, while the avalanche method does not clear any debt until <strong>month 22</strong>.",
    },

    { h2: "The debt avalanche method", id: "avalanche" },
    {
      p: "With the avalanche method you list your debts from the highest interest rate to the lowest and put your extra money on the most expensive one first. The balance does not matter. Because each extra dollar goes to the debt charging the most interest, less interest builds up overall.",
    },
    {
      p: "The trade-off is that the first win can take longer if your most expensive debt is also a large one. In the default example the avalanche method works on the $7,500 credit card at 22.9% first and clears it in month 22.",
    },

    { h2: "How the calculation works", id: "formula" },
    {
      formula: "Interest this month = balance × (rate / 100) / 12<br><br>Monthly budget = sum of all minimum payments + extra payment",
      where: ["balance = what is owed on that debt at the start of the month", "rate = annual interest rate in percent"],
    },
    {
      ol: [
        "Add one month's interest to every debt that is not yet paid off.",
        "Pay the minimum on each debt, or the whole balance if that is less.",
        "Put the rest of the monthly budget on the target debt: the smallest starting balance (snowball) or the highest rate (avalanche). If that clears it, the rest goes to the next debt in line.",
        "Repeat until every balance is zero.",
      ],
    },
    {
      p: "The budget stays the same every month, which is how a paid-off debt's minimum rolls into the next one. If the budget does not cover a month's interest the debts would never be paid off, and the calculator says so. It uses a simplification: card issuers charge interest on the average daily balance, round to the cent and may change your minimum payment as the balance falls, so real statements will differ a little.",
    },

    { h2: "Worked example", id: "examples" },
    {
      p: "These three debts are examples. The minimum payments add up to <strong>$655</strong> a month and the extra payment is <strong>$200</strong>, so <strong>$855</strong> goes to the debts every month. The first month's interest on all three is $255.38.",
    },
    {
      table: {
        head: ["Debt", "Balance", "Interest rate", "Minimum payment"],
        rows: [
          ["Credit card", "$7,500", "22.9%", "$225"],
          ["Car loan", "$14,000", "7.5%", "$320"],
          ["Personal loan", "$3,000", "9.9%", "$110"],
        ],
        num: [1, 2, 3],
      },
    },
    { h3: "Snowball" },
    {
      p: "The personal loan has the smallest balance, so it goes first and is paid off in month 11. The credit card follows in month 25 and the car loan in month 34. Total interest: <strong>$4,468.40</strong>; total paid: $28,968.40.",
    },
    { h3: "Avalanche" },
    {
      p: "The credit card has the highest rate, so it goes first and is paid off in month 22. The personal loan follows in month 24 and the car loan in month 34. Total interest: <strong>$4,050.13</strong>; total paid: $28,550.13.",
    },
    { h3: "The difference" },
    {
      p: "Both plans finish in the same month, 2 years 10 months from now, but the avalanche method saves <strong>$418.28</strong> in interest. The snowball method gives the first paid-off debt 11 months sooner.",
    },
    {
      table: {
        head: ["End of year", "Snowball balance", "Avalanche balance"],
        rows: [
          ["1", "$16,934.00", "$16,780.24"],
          ["2", "$8,165.72", "$7,774.83"],
          ["3", "$0.00", "$0.00"],
        ],
        num: [1, 2],
        note: "Total still owed at the end of each year for the example debts with $200 extra a month.",
      },
    },

    { h2: "How the extra payment changes the result", id: "extra" },
    {
      p: "The same three example debts with different extra payments. Paying more each month shortens the time to debt-free and cuts the interest under both methods.",
    },
    {
      table: {
        head: ["Extra per month", "Time to debt-free", "Snowball interest", "Avalanche interest", "Avalanche saves"],
        rows: [
          ["$0", "4 years 1 month", "$6,963.71", "$6,963.71", "$0.00"],
          ["$100", "3 years 4 months", "$5,444.57", "$5,060.37", "$384.20"],
          ["$200", "2 years 10 months", "$4,468.40", "$4,050.13", "$418.28"],
          ["$400", "2 years 3 months", "$3,322.99", "$2,977.84", "$345.15"],
          ["$600", "1 year 10 months", "$2,665.77", "$2,389.17", "$276.61"],
        ],
        num: [2, 3, 4],
        note: "Both methods take the same number of months for these debts at every extra payment shown.",
      },
    },
    {
      p: "With no extra payment the two methods tie here. Nothing is left over for a target debt until the personal loan is cleared by its own minimum in month 32, and by then the credit card is next in line under both methods.",
    },

    { h2: "When the two methods are the same", id: "same" },
    {
      p: "If your smallest debt also has the highest interest rate, and so on down the list, both methods pick the same order and cost the same. For example, a $1,200 store card at 27.9%, a $5,000 credit card at 21.9% and a $9,000 car loan at 6.9%, with $150 extra a month, are cleared in 2 years 5 months either way, with $2,346.54 of interest.",
    },

    { h2: "A UK example", id: "uk" },
    {
      p: "The calculator works in any currency. With example debts of a £2,000 personal loan at 6.9% (minimum £90), a £5,500 credit card at 24.9% (minimum £165) and £9,000 of car finance at 8.9% (minimum £280), plus £150 extra a month, both methods take 2 years 5 months. The snowball method costs £3,047.10 in interest and the avalanche method £2,736.67, a saving of <strong>£310.43</strong>.",
    },

    { h2: "Choosing a method", id: "choosing" },
    {
      ul: [
        "<strong>The gap depends on your debts.</strong> When the rates are far apart and the expensive debt is not the smallest, the avalanche method saves more. When they are close, the difference can be small.",
        "<strong>Sticking to a plan matters most.</strong> Either method beats paying only the minimums, as long as you keep paying the same total each month.",
        "<strong>Try both with your own numbers.</strong> The calculator shows the cost of each, so you can see what the quicker first win of the snowball method would cost you.",
        "<strong>Check the terms of each debt.</strong> Some loans charge for paying early, and promotional 0% rates end. If a rate is due to change, the calculator cannot know that.",
      ],
    },
  ],
  faq: [
    {
      q: "What is the difference between the debt snowball and debt avalanche?",
      a: "Both pay the minimum on every debt and put extra money on one debt at a time. The snowball method targets the smallest balance first; the avalanche method targets the highest interest rate first.",
    },
    {
      q: "Which saves more money, snowball or avalanche?",
      a: "Usually the avalanche method, because extra money always goes to the debt charging the most interest. With the example debts and $200 extra a month it saves $418.28. If your smallest debt also has the highest rate, the two are the same.",
    },
    {
      q: "Why would anyone choose the snowball method?",
      a: "It clears whole debts sooner. In the example the first debt is gone in month 11 with the snowball method and month 22 with the avalanche method. Some people find those early wins help them keep going.",
    },
    {
      q: "What happens to the minimum payment when a debt is paid off?",
      a: "It rolls into the next debt in line. The calculator keeps your total monthly payment the same, so the money that went to a paid-off debt is added to the target debt.",
    },
    {
      q: "What if my payments do not cover the interest?",
      a: "If the minimums plus the extra payment are less than a month's interest on all your debts, the balance would never go down. The calculator shows a notice instead of a result; raise the extra payment.",
    },
    {
      q: "How is the debt-free date worked out?",
      a: "From the number of monthly payments needed, counted from the current month on your device. The first payment is assumed to be next month.",
    },
    {
      q: "Will my real payoff date match the calculator?",
      a: "Closely, but not exactly. Lenders charge interest on the daily balance, round to the cent and may lower your minimum payment as the balance falls. Treat the result as an estimate for comparing the two methods.",
    },
  ],
  related: [
    "financial/credit-card-payoff-calculator",
    "financial/personal-loan-calculator",
    "financial/loan-calculator",
    "financial/car-loan-calculator",
    "financial/savings-goal-calculator",
  ],
};

export default content;
