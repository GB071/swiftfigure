// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/business-loan-calculator.mts. Loan amounts, rates and fees
// are labelled as examples, never as market rates. SBA facts were checked on
// sba.gov on 2026-12-10 (BUSINESS_LOAN_SOURCES); only the 7(a) maximum is
// stated, because the guarantee fees and rate caps were not given clearly
// there and the 504 page gives two different maximums.
import { BUSINESS_LOAN_SOURCES } from "@/formulas/business-loan";
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Business Loan Calculator",
  intro: "Work out the payment on a business loan, the total interest, the full cost with fees and the true yearly rate once an upfront fee is included.",
  title: "Business Loan Calculator - Payments, Fees and APR",
  description:
    "Free business loan calculator. See the monthly, biweekly or weekly payment, total interest, total cost with fees and effective APR, plus a yearly table.",
  keywords:
    "business loan calculator, small business loan calculator, business loan payment calculator, SBA loan calculator, commercial loan calculator, loan origination fee calculator, business loan APR calculator, weekly business loan payments",
  features:
    "Payment per month, two weeks or week; total interest; total cost including an upfront fee; fee as a percent or an amount, paid upfront or added to the loan; effective yearly rate (APR) with the fee; year-by-year table and chart; works in dollars, pounds, euros and other currencies",
  appCategory: "BusinessApplication",
  howto: [
    { name: "Enter the loan", text: "Type the amount you want to borrow and the yearly interest rate the lender quotes." },
    { name: "Set the term", text: "Choose years or months and enter how long you have to repay." },
    { name: "Add fees and frequency", text: "Open More options to add an upfront fee and choose monthly, every-two-weeks or weekly payments." },
    { name: "Read the results", text: "See the payment, total interest, total cost, the effective rate with fees and the year-by-year repayment." },
  ],
  body: [
    { h2: "What this business loan calculator shows", id: "what" },
    {
      lead: "A business term loan is repaid in equal payments that cover interest and part of the amount borrowed. Borrowing <strong>$100,000</strong> at an example rate of <strong>9%</strong> over <strong>5 years</strong> costs <strong>$2,075.84</strong> a month, and <strong>$24,550.13</strong> in interest over the life of the loan.",
    },
    {
      p: "The calculator shows the payment, the number of payments, the total interest and the total cost. Many business loans also carry an upfront fee, called an origination, arrangement or guarantee fee. Add it under More options and the calculator shows what the fee does to the total cost and the <strong>effective yearly rate</strong>: the rate you are really paying on the money you receive. Below the result, a chart and a table show how much principal and interest you pay each year and what is left to repay.",
    },
    {
      callout: "The rates and fees on this page are examples, not offers. Your rate depends on the lender, your business and the type of loan, so use the figures from your own quote.",
    },
    {
      takeaways: [
        "The payment depends on the amount, the rate and the term; the fee does not change it unless the fee is added to the loan.",
        "A 3% fee paid upfront on a 5-year loan at 9% raises the effective rate to 10.31%.",
        "The shorter the loan, the more a fee raises the effective rate: 12.05% over 2 years, 9.72% over 10 years.",
        "Weekly or every-two-weeks payments at the same yearly rate cost slightly less interest than monthly ones.",
        "Compare loans on the effective rate and the total cost, not on the headline rate alone.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the loan amount.</strong> The amount you are borrowing, before any fee.",
        "<strong>Enter the interest rate.</strong> The yearly rate from the lender's quote.",
        "<strong>Set the term.</strong> Switch between years and months; short-term loans are often quoted in months.",
        "<strong>Open More options if you need them.</strong> Choose how often you pay (monthly, every two weeks or weekly) and enter an upfront fee as a percent of the loan or as an amount. Say whether you pay the fee upfront (or the lender keeps it from the money it sends you) or the lender adds it to the loan.",
        "<strong>Read the results.</strong> The headline is the payment. The table below shows each year of the loan.",
      ],
    },

    { h2: "The business loan formula", id: "formula" },
    {
      formula: "Payment = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)",
      where: [
        "P = the amount repaid (the loan, plus the fee if it is added to the loan)",
        "r = yearly rate / payments per year (12 monthly, 26 every two weeks, 52 weekly)",
        "n = number of payments: years × payments per year",
      ],
    },
    {
      p: "For the default loan, r = 9% / 12 = 0.75% a month and n = 5 × 12 = 60, which gives <strong>$2,075.84</strong>. Sixty payments total <strong>$124,550.13</strong>, so the interest is <strong>$24,550.13</strong>. Each payment first covers the interest on the balance, and the rest pays down the loan, so early payments are mostly interest and later ones mostly principal.",
    },
    { h3: "The effective rate with a fee" },
    {
      p: "With a fee, you receive less than you repay. The effective rate is the yearly rate at which your payments, discounted back to today, equal the money you actually receive. There is no direct formula for it, so the calculator finds it by trial: it tries rates until the two sides match to a tiny fraction of a cent. It is quoted the same way as the loan rate (rate per payment × payments per year), which is how US Regulation Z defines APR for consumer loans (business loans do not have to quote one). A UK or EU APR compounds the rate over the year instead, so it comes out higher for the same loan.",
    },

    { h2: "Year-by-year repayment", id: "schedule" },
    {
      p: "For the default $100,000 loan at 9% over 5 years with monthly payments, each year looks like this. The calculator shows the same table for your own figures.",
    },
    {
      table: {
        head: ["Year", "Principal paid", "Interest paid", "Balance at year end"],
        rows: [
          ["1", "$16,583.00", "$8,327.02", "$83,417.00"],
          ["2", "$18,138.60", "$6,771.42", "$65,278.40"],
          ["3", "$19,840.13", "$5,069.90", "$45,438.27"],
          ["4", "$21,701.27", "$3,208.76", "$23,737.00"],
          ["5", "$23,737.00", "$1,173.03", "$0.00"],
        ],
        num: [0, 1, 2, 3],
      },
    },

    { h2: "Upfront fees: paid upfront or added to the loan", id: "fees" },
    {
      p: "Take the default loan with a 3% fee, which is $3,000 on $100,000 (an example fee, not a market figure).",
    },
    {
      table: {
        head: ["Fee", "Monthly payment", "You receive", "Total cost", "Effective rate"],
        rows: [
          ["No fee", "$2,075.84", "$100,000.00", "$124,550.13", "9.00%"],
          ["3% paid upfront", "$2,075.84", "$97,000.00", "$127,550.13", "10.31%"],
          ["3% added to the loan", "$2,138.11", "$100,000.00", "$128,286.64", "10.27%"],
        ],
        num: [1, 2, 3, 4],
        note: "$100,000 at 9% over 5 years, monthly payments. Total cost is every payment plus a fee paid upfront.",
      },
    },
    {
      p: "Paying the fee upfront leaves the payment unchanged but means you start with $97,000. Adding it to the loan keeps the full $100,000 in your hands, but you pay interest on the fee too, so the total cost is <strong>$736.51</strong> higher. The effective rate is slightly lower when the fee is added, because you pay it off over five years instead of on day one.",
    },
    {
      p: "A fee matters most on short loans, because it is spread over fewer payments. The same 3% fee paid upfront at 9% gives an effective rate of <strong>12.05%</strong> over 2 years, <strong>10.31%</strong> over 5 years and <strong>9.72%</strong> over 10 years.",
    },

    { h2: "Monthly, every two weeks or weekly", id: "frequency" },
    {
      p: "Some business lenders, especially for short-term loans, take payments weekly or every two weeks. At the same yearly rate, paying more often reduces the balance sooner, so the interest is slightly lower.",
    },
    {
      table: {
        head: ["How often", "Payments", "Each payment", "Total interest"],
        rows: [
          ["Monthly", "60", "$2,075.84", "$24,550.13"],
          ["Every 2 weeks", "130", "$956.55", "$24,351.92"],
          ["Weekly", "260", "$477.95", "$24,266.90"],
        ],
        num: [1, 2, 3],
        note: "$100,000 at 9% over 5 years with no fee.",
      },
    },

    { h2: "How the rate and term change the cost", id: "tables" },
    {
      table: {
        head: ["Yearly rate", "Monthly payment", "Total interest"],
        rows: [
          ["6%", "$1,933.28", "$15,996.81"],
          ["8%", "$2,027.64", "$21,658.37"],
          ["9%", "$2,075.84", "$24,550.13"],
          ["10%", "$2,124.70", "$27,482.27"],
          ["12%", "$2,224.44", "$33,466.69"],
          ["15%", "$2,378.99", "$42,739.58"],
          ["20%", "$2,649.39", "$58,963.30"],
        ],
        num: [1, 2],
        note: "$100,000 over 5 years, monthly payments, no fee. Example rates.",
      },
    },
    {
      table: {
        head: ["Term", "Monthly payment", "Total interest"],
        rows: [
          ["1 year", "$8,745.15", "$4,941.77"],
          ["2 years", "$4,568.47", "$9,643.38"],
          ["3 years", "$3,179.97", "$14,479.04"],
          ["5 years", "$2,075.84", "$24,550.13"],
          ["7 years", "$1,608.91", "$35,148.26"],
          ["10 years", "$1,266.76", "$52,010.93"],
        ],
        num: [1, 2],
        note: "$100,000 at 9%, monthly payments, no fee.",
      },
    },
    {
      p: "A longer term lowers the payment, which helps cash flow, but the interest grows quickly: the 10-year loan costs more than ten times the interest of the 1-year loan.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A short-term loan with weekly payments" },
    {
      p: "$50,000 over 18 months at 12% with weekly payments and a 2% fee ($1,000) paid upfront: 78 payments of <strong>$701.19</strong>, $4,692.44 of interest and a total cost of <strong>$55,692.44</strong>. You receive $49,000, so the effective rate is <strong>14.76%</strong>.",
    },
    { h3: "An equipment loan with the fee added" },
    {
      p: "$250,000 over 10 years at 7.5%, with a $2,500 fee added to the loan: you repay $252,500 in 120 payments of <strong>$2,997.22</strong>. Interest is $107,166.36 and the total cost is <strong>$359,666.36</strong>, an effective rate of <strong>7.73%</strong>.",
    },
    { h3: "A UK loan with an arrangement fee" },
    {
      p: "£75,000 over 4 years at 8% with a 1.5% arrangement fee (£1,125) paid upfront: 48 payments of <strong>£1,830.97</strong>, £12,886.52 of interest and a total cost of <strong>£89,011.52</strong>. The effective rate is <strong>8.79%</strong> the US way, or <strong>9.15%</strong> as a UK APR, which compounds the rate over the year.",
    },
    { h3: "A euro loan with no fee" },
    {
      p: "€40,000 over 3 years at 6.5% with no fee: 36 payments of <strong>€1,225.96</strong> and €4,134.56 of interest, a total of <strong>€44,134.56</strong>.",
    },

    { h2: "SBA loans in the US", id: "sba" },
    {
      p: "In the US, the Small Business Administration backs loans made by banks and other lenders. Its main program is the 7(a) loan; the SBA states that the maximum 7(a) loan amount is <strong>$5 million</strong>. The 504 program provides long-term, fixed-rate financing for major fixed assets such as buildings and equipment. Rates, fees and terms depend on the program and the lender, so check the SBA pages in the sources below and your lender's quote, then enter those figures here.",
    },

    { h2: "What the calculator does not include", id: "limits" },
    {
      ul: [
        "<strong>Variable rates.</strong> It assumes the rate stays the same for the whole term.",
        "<strong>Other loan types.</strong> Lines of credit, merchant cash advances and invoice finance are not repaid in equal installments, so this calculator does not fit them.",
        "<strong>Ongoing fees.</strong> Monthly service fees, insurance or prepayment penalties are not included; add them to the total yourself.",
        "<strong>Rounding.</strong> Lenders round each payment to the cent and adjust the last one, so their figures can differ by a few cents.",
      ],
    },
  ],
  sources: BUSINESS_LOAN_SOURCES,
  faq: [
    {
      q: "How do I calculate a business loan payment?",
      a: "Divide the yearly rate by the number of payments a year to get r, and use Payment = P × r × (1 + r)^n / ((1 + r)^n - 1), where n is the number of payments. $100,000 at 9% over 5 years is $2,075.84 a month.",
    },
    {
      q: "What is the monthly payment on a $100,000 business loan?",
      a: "It depends on the rate and term. At an example rate of 9%, it is $8,745.15 over 1 year, $3,179.97 over 3 years, $2,075.84 over 5 years and $1,266.76 over 10 years.",
    },
    {
      q: "How does an origination fee change the cost of a loan?",
      a: "A fee paid upfront means you receive less than you repay, so the real rate is higher than the quoted one. A 3% fee on $100,000 at 9% over 5 years raises the effective rate to 10.31% and the total cost from $124,550.13 to $127,550.13.",
    },
    {
      q: "Is it better to pay the fee upfront or add it to the loan?",
      a: "Adding it keeps more cash in the business but you pay interest on the fee, so the total cost is higher: $128,286.64 against $127,550.13 in the 3% example. Paying upfront costs less overall if you can spare the cash.",
    },
    {
      q: "What is the effective rate or APR?",
      a: "The yearly rate at which your payments equal the money you actually receive, so it includes the upfront fee. Use it to compare loans with different fees. The calculator shows it two ways: the US method (rate per payment × payments a year), which equals the quoted rate when there is no fee, and the UK and EU method, which compounds over the year and is higher: 10.31% and 10.81% for a 3% fee on a 5-year loan at 9%. Compare offers using the same method.",
    },
    {
      q: "Do weekly payments save money?",
      a: "A little, at the same yearly rate, because the balance falls sooner. On $100,000 at 9% over 5 years, weekly payments cost $24,266.90 in interest against $24,550.13 monthly. Check that the lender quotes the same rate for both.",
    },
    {
      q: "How much can I borrow with an SBA 7(a) loan?",
      a: "The SBA states that the maximum 7(a) loan amount is $5 million. How much you can borrow depends on the lender and your business.",
    },
  ],
  related: [
    "financial/loan-calculator",
    "business/roi-calculator",
    "business/profit-margin",
    "financial/personal-loan-calculator",
    "financial/compound-interest-calculator",
  ],
};

export default content;
