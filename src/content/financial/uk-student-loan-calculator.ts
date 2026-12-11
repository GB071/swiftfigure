// Written for UK readers on 2026-12-10. Every figure comes from
// tools/figures/uk-student-loan-calculator.mts; the thresholds, interest
// rates and write-off rules and their gov.uk sources are in
// src/formulas/uk-student-loan.ts. Balances, salaries and pay rises in the
// examples are labelled as examples.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { STUDENT_LOAN_SOURCES } from "@/formulas/uk-student-loan";

const content: ToolContent = {
  h1: "UK Student Loan Repayment Calculator",
  intro: "See what you repay each month on a Plan 1, 2, 4 or 5 student loan or a Postgraduate Loan, when it would be paid off, and how much could be written off.",
  title: "UK Student Loan Repayment Calculator {year} - Plan 1, 2, 4, 5",
  description:
    "Free UK student loan calculator for {year}: Plans 1, 2, 4, 5 and Postgraduate Loans. See your monthly repayment, years to clear and the amount written off.",
  keywords:
    "student loan repayment calculator, uk student loan calculator, plan 2 student loan calculator, plan 5 student loan calculator, postgraduate loan repayment, will i pay off my student loan, student loan write off",
  features:
    "2026/27 repayment thresholds and rates for Plans 1, 2, 4, 5 and the Postgraduate Loan; Plan 2 interest on the official income-based sliding scale; year-by-year balance, repayments and interest until the loan is repaid or written off; adjustable pay rise, threshold rise, years already repaid and interest rate",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose your plan", text: "Pick Plan 1, 2, 4 (Scotland), 5 or Postgraduate Loan. Your Student Loans Company account shows which you have." },
    { name: "Enter what you owe", text: "Type your current balance from your online account." },
    { name: "Enter your salary", text: "Use your yearly pay before tax." },
    { name: "Adjust the assumptions", text: "Under More options, set a yearly pay rise, a threshold rise, the years since you were first due to repay, or your own interest rate." },
    { name: "Read the result", text: "See your monthly repayment now, whether the loan is paid off or written off, and the year-by-year table." },
  ],
  body: [
    { h2: "What this calculator shows", id: "what" },
    {
      lead: "UK student loans are repaid as a share of your income, not as a fixed monthly payment, and whatever is left is written off after 25 to 40 years. With the default example, a <strong>Plan 2</strong> borrower who owes <strong>£45,000</strong> and earns <strong>£35,000</strong> repays <strong>£42.11</strong> a month now. With pay rising 3% a year, the loan is <strong>written off after 30 years</strong> with <strong>£111,032.05</strong> still owed, after <strong>£70,523.06</strong> has been repaid.",
    },
    {
      p: "The calculator projects the loan year by year: your salary grows at the rate you choose, you repay 9% of income over your plan's threshold (6% for a Postgraduate Loan), and interest is added at your plan's rate. It stops when the balance reaches zero or when the loan reaches its write-off date, whichever comes first.",
    },
    {
      callout: "This is a projection, not a statement. Your real balance, interest and repayments are on your Student Loans Company account. Future thresholds, interest rates and your pay are unknown, so the calculator keeps today's official rates for every later year unless you change the assumptions.",
    },
    {
      takeaways: [
        "You repay 9% of your income over the threshold (Plan 2: £29,385 a year in 2026/27), or 6% over £21,000 for a Postgraduate Loan.",
        "The monthly repayment depends on your income, not on how much you owe.",
        "Plan 1, 4 and 5 interest is 4.1% from 1 September 2026; Plan 2 runs from 4.1% to a 6% cap depending on income; Postgraduate Loans are 6%.",
        "Any balance left is written off: 25 years for Plan 1, 30 for Plans 2 and 4 and Postgraduate Loans, 40 for Plan 5, counted from the April you were first due to repay.",
        "If your loan will be written off anyway, a bigger balance does not change what you repay.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose your plan.</strong> It depends on where you lived and when your course started. Your Student Loans Company online account and your payslip show it.",
        "<strong>Enter what you owe now.</strong> Use the balance from your online account, including interest added so far.",
        "<strong>Enter your salary.</strong> Your yearly pay before tax. If you earn under the threshold, the repayment is zero.",
        "<strong>Check More options.</strong> The yearly pay rise (3% by default) is your assumption. If you have been repaying for some years, enter how many, because the write-off date counts from the April you were first due to repay. You can also let the threshold rise each year or use one interest rate for every year.",
        "<strong>Read the results.</strong> The chart shows the balance and what you repay and are charged each year. The table holds the exact figures.",
      ],
    },

    { h2: "How each plan works", id: "plans" },
    {
      p: "The thresholds below are for the 2026/27 tax year (6 April 2026 to 5 April 2027). Interest rates apply from 1 September 2026 to 31 August 2027.",
    },
    {
      table: {
        head: ["Plan", "Who is on it", "Threshold a year", "You repay", "Interest", "Written off after"],
        rows: [
          ["Plan 1", "England or Wales before September 2012, Northern Ireland", "£26,900", "9%", "4.1%", "25 years"],
          ["Plan 2", "England, September 2012 to July 2023, or Wales from September 2012", "£29,385", "9%", "4.1% to 6%", "30 years"],
          ["Plan 4", "Scotland", "£33,795", "9%", "4.1%", "30 years"],
          ["Plan 5", "England, courses from August 2023", "£25,000", "9%", "4.1%", "40 years"],
          ["Postgraduate Loan", "Master's or doctoral loan, England or Wales", "£21,000", "6%", "6%", "30 years"],
        ],
        num: [2, 3, 4],
        note: "Plan 1 loans first paid before 1 September 2006 are written off at age 65, and Plan 4 loans first paid before 1 August 2007 at 65 or after 30 years, whichever comes first. The calculator uses the year-based rules. Plan 1 interest is the lower of RPI and Bank Rate plus 1%, so it can fall during the year.",
      },
    },
    {
      p: "The Plan 1 threshold has been announced as £28,005 from 6 April 2027. The calculator keeps the 2026/27 thresholds for every year unless you set a yearly threshold rise, so for Plan 1 it slightly overstates repayments from the second year.",
    },

    { h2: "The formula", id: "formula" },
    {
      formula: "Monthly repayment = R × (S - T) / 12<br><br>Plan 2 interest = RPI + 3% × (S - £29,385) / (£52,885 - £29,385), capped at 6%",
      where: [
        "R = repayment rate: 9%, or 6% for a Postgraduate Loan",
        "S = yearly salary (no repayment if S is below T)",
        "T = your plan's yearly threshold",
        "RPI = 4.1% from 1 September 2026 to 31 August 2027",
      ],
    },
    {
      p: "For the default example, £35,000 - £29,385 = £5,615, and 9% of that is £505.35 a year, or <strong>£42.11</strong> a month. The Plan 2 interest at £35,000 is <strong>4.82%</strong>. Each month the calculator adds a twelfth of the yearly interest to the balance and then takes off the repayment.",
    },

    { h2: "Monthly repayments by salary", id: "by-salary" },
    {
      table: {
        head: ["Salary", "Plan 1", "Plan 2", "Plan 4", "Plan 5", "Postgraduate"],
        rows: [
          ["£25,000", "£0.00", "£0.00", "£0.00", "£0.00", "£20.00"],
          ["£30,000", "£23.25", "£4.61", "£0.00", "£37.50", "£45.00"],
          ["£35,000", "£60.75", "£42.11", "£9.04", "£75.00", "£70.00"],
          ["£40,000", "£98.25", "£79.61", "£46.54", "£112.50", "£95.00"],
          ["£50,000", "£173.25", "£154.61", "£121.54", "£187.50", "£145.00"],
          ["£60,000", "£248.25", "£229.61", "£196.54", "£262.50", "£195.00"],
        ],
        num: [0, 1, 2, 3, 4, 5],
        note: "2026/27 thresholds, yearly salary divided by 12. Payroll uses a monthly threshold (£2,448.75 for Plan 2) and rounds each deduction down to a whole pound, so the deduction on a payslip can be up to £1 a month less than this figure. If you have a Postgraduate Loan and another plan, you repay both.",
      },
    },

    { h2: "Plan 2 interest by income", id: "plan2-interest" },
    {
      p: "After you leave your course, Plan 2 interest depends on your income: RPI at or below £29,385, RPI plus 3% at or above £52,885, and a proportion of the 3% in between. From 1 September 2026 to 31 August 2027 the rate is capped at 6%.",
    },
    {
      table: {
        head: ["Income", "Interest rate"],
        rows: [
          ["£29,385 or less", "4.10%"],
          ["£35,000", "4.82%"],
          ["£40,000", "5.46%"],
          ["£45,000", "6.00% (6.09% before the cap)"],
          ["£52,885 or more", "6.00% (7.10% before the cap)"],
        ],
        num: [1],
        note: "The 6% cap was set for 2026/27; the calculator keeps it, and RPI of 4.1%, for later years.",
      },
    },

    { h2: "Why many loans are never repaid in full", id: "written-off" },
    {
      p: "Because repayments depend on income and interest keeps being added, a loan can grow even while you repay. In the default example the first year's interest is <strong>£2,204.76</strong> and the repayments are <strong>£505.35</strong>, so the balance rises to £46,699.41. It keeps rising for the whole 30 years and <strong>£111,032.05</strong> is written off.",
    },
    {
      p: "The same £45,000 Plan 2 loan at different starting salaries, with pay rising 3% a year (example figures):",
    },
    {
      table: {
        head: ["Starting salary", "Total repaid", "Interest added", "Written off", "Result"],
        rows: [
          ["£25,000", "£29,019.16", "£146,919.22", "£162,900.06", "Written off after 30 years"],
          ["£30,000", "£49,114.12", "£147,843.74", "£143,729.61", "Written off after 30 years"],
          ["£35,000", "£70,523.06", "£136,555.11", "£111,032.05", "Written off after 30 years"],
          ["£40,000", "£91,932.00", "£116,082.99", "£69,151.00", "Written off after 30 years"],
          ["£50,000", "£105,613.99", "£60,613.99", "£0.00", "Paid off in 26 years 2 months"],
          ["£60,000", "£80,070.75", "£35,070.75", "£0.00", "Paid off in 18 years 3 months"],
          ["£80,000", "£63,219.22", "£18,219.22", "£0.00", "Paid off in 11 years 1 month"],
        ],
        num: [1, 2, 3],
        note: "In this example the £50,000 earner repays the most in total. Higher earners clear the loan sooner and pay less interest; lower earners stop at the write-off date.",
      },
    },
    {
      p: "The assumptions matter. With no pay rise at all, the default example repays only <strong>£15,160.50</strong> before <strong>£156,455.24</strong> is written off. If the threshold also rises 3% a year, it repays <strong>£24,042.24</strong>. This is why the calculator shows what happens on your numbers rather than a single answer.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "Plan 5, a recent graduate" },
    {
      p: "Owes £50,000 and earns £28,000, with pay rising 3% a year. The repayment is 9% of £3,000, <strong>£22.50</strong> a month. The loan is written off after 40 years, having repaid <strong>£100,011.17</strong>, with £74,709.46 written off.",
    },
    { h3: "Plan 1, ten years in" },
    {
      p: "Owes £12,000, earns £38,000 and was first due to repay 10 years ago, so 15 years are left. The repayment is <strong>£83.25</strong> a month and the loan is paid off in <strong>10 years 1 month</strong>, after repaying £15,046.32.",
    },
    { h3: "Plan 4 in Scotland" },
    {
      p: "Owes £20,000 and earns £35,000. With the higher Scottish threshold the repayment starts at <strong>£9.04</strong> a month, and the loan is paid off in <strong>25 years 1 month</strong> after repaying £39,062.54.",
    },
    { h3: "Postgraduate Loan" },
    {
      p: "Owes £13,000 and earns £35,000. The repayment is 6% of £14,000, <strong>£70.00</strong> a month, and the loan is paid off in <strong>15 years 9 months</strong> after repaying £21,561.72.",
    },

    { h2: "What the calculator does not include", id: "limits" },
    {
      ul: [
        "<strong>One plan at a time.</strong> If you have two plans, repayments are split between them; check each plan separately as a guide.",
        "<strong>Future rates.</strong> Thresholds, RPI and the 6% cap change. The calculator keeps the 2026/27 figures unless you change the assumptions.",
        "<strong>How interest is really charged.</strong> The Student Loans Company works out interest daily and adds it monthly, and for Plan 2 it uses your tax-year income from HMRC. The calculator adds a twelfth of the yearly rate each month and uses each year's salary.",
        "<strong>Extra payments, career breaks and self-employment.</strong> Months with no income, voluntary payments and Self Assessment timing are not modeled.",
      ],
    },
  ],
  faq: [
    {
      q: "How much will I repay each month?",
      a: "9% of your income over your plan's threshold, divided by 12. On Plan 2 the 2026/27 threshold is £29,385, so on a £35,000 salary you repay 9% of £5,615, which is £42.11 a month. Postgraduate Loans take 6% of income over £21,000.",
    },
    {
      q: "Does a bigger balance mean bigger repayments?",
      a: "No. The monthly repayment depends only on your income. The balance only decides how long you repay for, and whether anything is left to write off.",
    },
    {
      q: "When is my student loan written off?",
      a: "Plan 1: 25 years after the April you were first due to repay (or at 65 for loans first paid before September 2006). Plans 2 and 4 and Postgraduate Loans: 30 years. Plan 5: 40 years.",
    },
    {
      q: "What interest rate is charged on Plan 2?",
      a: "From 1 September 2026 to 31 August 2027, RPI of 4.1% if your income is £29,385 or less, rising in proportion to RPI plus 3% at £52,885, but capped at 6%. At £40,000 it is 5.46%.",
    },
    {
      q: "Why is my balance going up even though I am repaying?",
      a: "Because the interest added is more than you repay. In the default example, the first year adds £2,204.76 of interest while £505.35 is repaid.",
    },
    {
      q: "Should I pay off my student loan early?",
      a: "It depends on whether you would clear it before the write-off date anyway. If the calculator shows the loan being written off, extra payments may only reduce the amount written off. If it shows the loan being paid off, overpaying cuts the interest. This calculator is not financial advice.",
    },
    {
      q: "I have Plan 2 and a Postgraduate Loan. How much do I repay?",
      a: "Both: 9% of income over the Plan 2 threshold and 6% of income over £21,000. Run the calculator once for each plan.",
    },
  ],
  sources: STUDENT_LOAN_SOURCES,
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/loan-calculator",
    "financial/compound-interest-calculator",
    "financial/inflation-calculator",
    "financial/savings-goal-calculator",
  ],
};

export default withYears(content);
