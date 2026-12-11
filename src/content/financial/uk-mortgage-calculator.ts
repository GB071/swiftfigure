// Written for UK readers on 2026-12-10. Every figure comes from
// tools/figures/uk-mortgage-calculator.mts. The rates in the examples (4.5%
// fixed, 7.5% after the deal, and the others in the tables) are labelled as
// examples, never as market rates. No lending rules (income multiples,
// affordability tests) are stated: none were verified at an official source.
import type { ToolContent } from "@/site/types";
import { UK_MORTGAGE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: UK_MORTGAGE_SOURCES,
  h1: "UK Mortgage Calculator",
  intro: "Work out your monthly mortgage payments in pounds during a fixed-rate deal and after it ends, with your deposit, loan-to-value and total interest.",
  title: "UK Mortgage Calculator - Repayments, Fixed Deals and LTV",
  description:
    "Free UK mortgage calculator. See monthly repayments during a 2 or 5-year fixed rate and after it ends, loan-to-value, interest-only and total repaid.",
  keywords:
    "uk mortgage calculator, mortgage repayment calculator uk, monthly mortgage payments uk, fixed rate mortgage calculator, interest only mortgage calculator, loan to value calculator, mortgage calculator with deposit",
  features:
    "Monthly repayment in pounds from the property price, deposit (pounds or percent), rate and term up to 40 years; repayment or interest-only; 2 or 5-year fixed-rate deal with a separate rate after the deal; arrangement fee added to the loan or paid upfront; loan-to-value; total interest and total repaid; year-by-year table and chart",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the property price", text: "Type the price of the home you want to buy, or drag the slider." },
    { name: "Enter your deposit", text: "Give the deposit as a percentage of the price or as an amount in pounds." },
    { name: "Enter the rate and term", text: "Use the interest rate from a lender's quote and the number of years you will repay over, up to 40." },
    { name: "Check the deal in More options", text: "Choose repayment or interest-only, the length of the fixed-rate deal, the rate after it ends and any arrangement fee." },
    { name: "Read the payments", text: "See the monthly payment during the deal and after it, the loan-to-value, the total interest and the year-by-year table." },
  ],
  body: [
    { h2: "What this UK mortgage calculator shows", id: "what" },
    {
      lead: "Buy a <strong>£300,000</strong> home with a <strong>10%</strong> deposit and you borrow <strong>£270,000</strong>, a loan-to-value of <strong>90%</strong>. On a 25-year repayment mortgage with an example 5-year fixed rate of <strong>4.5%</strong>, the monthly payment is <strong>£1,500.75</strong>. If the rate then moves to an example <strong>7.5%</strong>, the payment rises to <strong>£1,911.00</strong> for the remaining 20 years.",
    },
    {
      p: "A UK mortgage can start with an introductory deal: a fixed rate for two or five years, after which the loan moves to the lender's revert rate, often called the standard variable rate (SVR). The calculator works out both payments, so you can see what happens if you do nothing when the deal ends. It also shows the loan amount, loan-to-value (LTV), the total interest and everything you repay over the term, with a year-by-year table and chart.",
    },
    {
      callout: "The rates the calculator opens with are examples, not today's rates or an offer. Enter the rates from a lender's quote, a broker or a comparison site.",
    },
    {
      takeaways: [
        "Loan = property price - deposit (plus any fee you add to the loan).",
        "Loan-to-value is the loan as a percentage of the price: £270,000 on £300,000 is 90%.",
        "When a fixed deal ends, the payment is worked out again on the balance still owed, over the years left, at the new rate.",
        "Interest-only payments cover the interest alone, so the whole loan is still owed at the end of the term.",
        "A fee added to the loan costs more than paying it upfront, because you pay interest on it.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the property price.</strong> The price you expect to pay for the home.",
        "<strong>Enter your deposit.</strong> Switch between Deposit % and Deposit £. The loan is the price minus the deposit.",
        "<strong>Enter the interest rate and the term.</strong> The rate is the one for the introductory deal (or for the whole term if there is no deal). Terms go up to 40 years.",
        "<strong>Open More options.</strong> Choose repayment or interest-only, the deal length (none, 2 years or 5 years), the rate after the deal ends and any arrangement fee, added to the loan or paid upfront.",
        "<strong>Read the results.</strong> The headline is the monthly payment during the deal; the line beneath it gives the payment after the deal. The table and chart below show each year's repayments and the balance still owed.",
      ],
    },

    { h2: "The mortgage repayment formula", id: "formula" },
    {
      formula: "M = P × r / (1 - (1 + r)<sup>-n</sup>)",
      where: ["M = monthly payment", "P = amount borrowed", "r = yearly interest rate / 12 (4.5% is 0.00375 a month)", "n = number of monthly payments (25 years is 300)"],
    },
    {
      p: "For the default loan, £270,000 at 4.5% over 300 months gives <strong>£1,500.75</strong> a month. In the first month, interest is £270,000 × 0.00375 = <strong>£1,012.50</strong>, so <strong>£488.25</strong> of the payment goes toward the loan. Each month the balance falls a little, so less of the payment is interest and more repays the loan.",
    },
    {
      p: "When the deal ends, the calculator uses the same formula again with the balance still owed as P, the months left as n and the new rate as r. After five years of the default mortgage, <strong>£237,216.34</strong> is still owed. Over the remaining 240 months at 7.5%, the payment becomes <strong>£1,911.00</strong>, which is <strong>£410.25</strong> a month more.",
    },
    {
      p: "On an interest-only mortgage the payment is simply the loan × yearly rate / 12: £270,000 × 4.5% / 12 = <strong>£1,012.50</strong> a month.",
    },

    { h2: "Fixed-rate deals and the revert rate", id: "deals" },
    {
      p: "A fixed rate keeps your payment the same for the length of the deal. When it ends, the mortgage moves to the lender's revert rate unless you switch to a new deal with the same lender (a product transfer) or move to another lender (a remortgage). Your mortgage offer states what happens at the end of the deal and whether early repayment charges apply during it, so check it for the real terms.",
    },
    {
      p: "With the example rates, the default mortgage looks like this. Years 1 to 5 are at 4.5%, then the rate becomes 7.5%:",
    },
    {
      table: {
        head: ["Year", "Paid in the year", "Loan repaid", "Interest", "Balance owed"],
        rows: [
          ["1", "£18,008.97", "£5,981.34", "£12,027.64", "£264,018.66"],
          ["2", "£18,008.97", "£6,256.12", "£11,752.85", "£257,762.54"],
          ["3", "£18,008.97", "£6,543.52", "£11,465.45", "£251,219.02"],
          ["4", "£18,008.97", "£6,844.13", "£11,164.84", "£244,374.89"],
          ["5", "£18,008.97", "£7,158.55", "£10,850.42", "£237,216.34"],
          ["6", "£22,931.98", "£5,321.21", "£17,610.78", "£231,895.13"],
          ["7", "£22,931.98", "£5,734.31", "£17,197.68", "£226,160.83"],
        ],
        num: [1, 2, 3, 4],
        note: "£270,000 over 25 years, 5-year fixed rate of 4.5% then 7.5%. Example rates. Totals may differ by a penny from rounding.",
      },
    },
    {
      p: "Staying on the 7.5% example revert rate for the remaining 20 years makes the total interest <strong>£278,684.55</strong>. At 4.5% for the full 25 years it would be <strong>£180,224.31</strong>, a difference of <strong>£98,460.24</strong>. If you moved to a new deal at 4.5% when the fix ended, the payment on the £237,216.34 left over 20 years would stay at £1,500.75. That is why it pays to look for a new deal before the old one ends.",
    },
    {
      p: "A 2-year deal at the same example rates reverts sooner: <strong>£257,762.54</strong> is still owed after two years, and the payment rises to <strong>£1,962.58</strong> for the remaining 23 years if nothing changes.",
    },

    { h2: "Repayment or interest-only", id: "interest-only" },
    {
      p: "On a <strong>repayment mortgage</strong> each payment covers that month's interest and repays part of the loan, so the balance reaches zero at the end of the term. On an <strong>interest-only mortgage</strong> the payment covers the interest alone. It is lower, but the balance does not fall, and the whole loan must be repaid at the end from savings, investments, the sale of the property or another plan.",
    },
    {
      table: {
        head: ["Mortgage type", "Monthly payment", "Owed at the end", "Total interest"],
        rows: [
          ["Repayment, 4.5% for 25 years", "£1,500.75", "£0.00", "£180,224.31"],
          ["Interest-only, 4.5% for 25 years", "£1,012.50", "£270,000.00", "£303,750.00"],
          ["Repayment, 5-year fix 4.5% then 7.5%", "£1,500.75 then £1,911.00", "£0.00", "£278,684.55"],
          ["Interest-only, 5-year fix 4.5% then 7.5%", "£1,012.50 then £1,687.50", "£270,000.00", "£465,750.00"],
        ],
        num: [1, 2, 3],
        note: "£270,000 borrowed over 25 years. Example rates.",
      },
    },

    { h2: "Deposit and loan-to-value", id: "ltv" },
    {
      p: "Loan-to-value (LTV) is the loan as a percentage of the property price. A bigger deposit means a lower LTV, a smaller loan and smaller payments. The calculator works out LTV on the price minus the deposit, before any arrangement fee is added to the loan; a lender may work it out differently, so check the figure in your quote.",
    },
    {
      table: {
        head: ["Deposit", "Loan", "LTV", "Payment at 4.5%", "Payment at 7.5% after 5 years", "Total interest"],
        rows: [
          ["5% (£15,000)", "£285,000", "95%", "£1,584.12", "£2,017.17", "£294,167.02"],
          ["10% (£30,000)", "£270,000", "90%", "£1,500.75", "£1,911.00", "£278,684.55"],
          ["15% (£45,000)", "£255,000", "85%", "£1,417.37", "£1,804.83", "£263,202.07"],
          ["25% (£75,000)", "£225,000", "75%", "£1,250.62", "£1,592.50", "£232,237.12"],
          ["40% (£120,000)", "£180,000", "60%", "£1,000.50", "£1,274.00", "£185,789.70"],
        ],
        num: [1, 2, 3, 4, 5],
        note: "£300,000 property, 25-year repayment mortgage, 5-year fixed rate of 4.5% then 7.5%. The same example rates are used at every LTV to show the effect of the loan size alone.",
      },
    },

    { h2: "Longer terms: lower payments, more interest", id: "term" },
    {
      p: "Stretching the term lowers the monthly payment but adds interest, because the loan is repaid more slowly. For £270,000 at an example 4.5% for the whole term:",
    },
    {
      table: {
        head: ["Term", "Monthly payment", "Total interest", "Total repaid"],
        rows: [
          ["20 years", "£1,708.15", "£139,956.80", "£409,956.80"],
          ["25 years", "£1,500.75", "£180,224.31", "£450,224.31"],
          ["30 years", "£1,368.05", "£222,498.12", "£492,498.12"],
          ["35 years", "£1,277.79", "£266,673.14", "£536,673.14"],
          ["40 years", "£1,213.82", "£312,633.44", "£582,633.44"],
        ],
        num: [1, 2, 3],
      },
    },

    { h2: "Monthly payment per £100,000 borrowed", id: "per-100k" },
    {
      p: "A quick guide at a range of example rates. For a different loan, scale the figure: £250,000 is 2.5 times the payment shown.",
    },
    {
      table: {
        head: ["Interest rate", "Repayment, 25 years", "Repayment, 35 years", "Interest-only"],
        rows: [
          ["3%", "£474.21", "£384.85", "£250.00"],
          ["4%", "£527.84", "£442.77", "£333.33"],
          ["4.5%", "£555.83", "£473.26", "£375.00"],
          ["5%", "£584.59", "£504.69", "£416.67"],
          ["6%", "£644.30", "£570.19", "£500.00"],
          ["7%", "£706.78", "£638.86", "£583.33"],
          ["7.5%", "£738.99", "£674.24", "£625.00"],
        ],
        num: [0, 1, 2, 3],
        note: "One rate for the whole term. Example rates, not market rates.",
      },
    },

    { h2: "Arrangement fees: add to the loan or pay upfront?", id: "fees" },
    {
      p: "Some mortgage deals carry an arrangement (product) fee, which you may be able to pay upfront or add to the loan. Adding it keeps cash in your pocket on completion day, but you then pay interest on the fee for the whole term.",
    },
    {
      p: "On the default mortgage, a £999 fee added to the loan makes the borrowing <strong>£270,999</strong> and the payment <strong>£1,506.30</strong> during the deal, £5.55 more. Over 25 years, adding the fee costs <strong>£1,031.13</strong> more than paying it upfront (£550,714.68 repaid in total against £549,683.55, which includes the £999 paid upfront). Compare deals on the total cost over the fixed period, not on the rate alone: a lower rate with a high fee is not always cheaper.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A £450,000 home on a 2-year fix with the fee added" },
    {
      p: "A buyer puts down £90,000 (20%) on a £450,000 home, takes a 30-year repayment mortgage on an example 2-year fixed rate of 4% with a £1,499 fee added to the loan, then an example revert rate of 7%. The loan is <strong>£361,499</strong> at an LTV of <strong>80%</strong>. The payment is <strong>£1,725.85</strong> a month for two years. <strong>£348,507.38</strong> is then still owed, and at 7% the payment rises to <strong>£2,368.49</strong>. Staying on that rate for the rest of the term, the total interest is <strong>£475,732.78</strong>.",
    },
    { h3: "A first flat with a 5% deposit over 35 years" },
    {
      p: "A £220,000 flat with a 5% deposit (£11,000) needs a loan of <strong>£209,000</strong>, an LTV of <strong>95%</strong>. At an example 5% for the whole 35 years the payment is <strong>£1,054.80</strong> a month, with <strong>£234,014.84</strong> of interest over the term.",
    },
    { h3: "Interest-only on the default loan" },
    {
      p: "£270,000 interest-only at an example 4.5% for five years, then 7.5%, costs <strong>£1,012.50</strong> a month during the deal and <strong>£1,687.50</strong> after. The full £270,000 is still owed after 25 years.",
    },

    { h2: "Other costs of buying a home", id: "other-costs" },
    {
      p: "The monthly payment is not the only cost. Buyers in the UK may also pay stamp duty (Land and Buildings Transaction Tax in Scotland, Land Transaction Tax in Wales), solicitor or conveyancing fees, a survey, valuation and broker fees, and buildings insurance. Work out the property tax on your purchase with the <a href=\"/financial/stamp-duty-calculator\">Stamp Duty Calculator</a>; this calculator does not include it.",
    },
  ],
  faq: [
    {
      q: "How much is a £270,000 mortgage a month?",
      a: "On a 25-year repayment mortgage at an example rate of 4.5%, £1,500.75 a month. At an example 7.5% over 25 years with no deal it would be £1,995.28 a month. Enter your own rate for your figure.",
    },
    {
      q: "What happens to my payment when my fixed rate ends?",
      a: "The mortgage moves to the lender's revert rate and the payment is worked out again on the balance still owed over the years left. In the default example, the payment goes from £1,500.75 to £1,911.00 when an example 4.5% fix ends and the rate becomes 7.5%.",
    },
    {
      q: "What is loan-to-value (LTV)?",
      a: "The loan as a percentage of the property price. Borrowing £270,000 on a £300,000 home is an LTV of 90%; a 25% deposit makes it 75%.",
    },
    {
      q: "Is interest-only cheaper than repayment?",
      a: "The monthly payment is lower, but you pay more interest overall and still owe the whole loan at the end. £270,000 at an example 4.5% for 25 years costs £303,750.00 in interest on interest-only against £180,224.31 on repayment, and the £270,000 must still be repaid.",
    },
    {
      q: "Should I add the arrangement fee to my mortgage?",
      a: "Adding it means you pay interest on the fee for the whole term. A £999 fee added to the default mortgage costs £1,031.13 more over 25 years than paying it upfront.",
    },
    {
      q: "Does a longer mortgage term save money?",
      a: "No. It lowers the monthly payment but raises the total interest. £270,000 at an example 4.5% costs £1,500.75 a month over 25 years and £1,213.82 over 40 years, but the interest grows from £180,224.31 to £312,633.44.",
    },
    {
      q: "Does the calculator include stamp duty?",
      a: "No. It covers the mortgage itself. Use the Stamp Duty Calculator for SDLT in England and Northern Ireland, LBTT in Scotland or LTT in Wales.",
    },
  ],
  related: ["financial/stamp-duty-calculator",
    "financial/mortgage-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/rental-yield-calculator",
    "financial/loan-calculator", "financial/uk-mortgage-overpayment-calculator"],
};

export default content;
