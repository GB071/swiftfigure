// Written for Canadian readers on 2026-12-10, tax year 2026. Every figure
// comes from tools/figures/canada-take-home-pay-calculator.mts; the rates and
// thresholds and their canada.ca sources are in src/formulas/canada-tax.ts.
import type { ToolContent } from "@/site/types";
import { CANADA_TAX_SOURCES } from "@/formulas/canada-tax";

const content: ToolContent = {
  h1: "Canada Take-Home Pay Calculator",
  intro:
    "Work out your Canadian salary after federal and provincial income tax, CPP and EI for 2026, in Ontario, British Columbia or Alberta.",
  title: "Canada Take-Home Pay Calculator 2026 - Salary After Tax",
  description:
    "Free Canadian take-home pay calculator for 2026. Salary after federal and provincial tax, CPP and EI in Ontario, BC or Alberta, by year, month and paycheck.",
  keywords:
    "canada take home pay calculator, salary after tax canada, canadian income tax calculator 2026, ontario take home pay, bc take home pay, alberta take home pay, cpp ei calculator, net pay calculator canada",
  features:
    "2026 federal tax brackets with the 14% lowest rate, Ontario, British Columbia and Alberta tax, Ontario surtax, Ontario Health Premium and Ontario and BC tax reductions, CPP, CPP2 and EI, optional RRSP contribution, yearly, monthly and two-week figures, province comparison, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your salary", text: "Type your yearly salary before tax and deductions." },
    { name: "Choose your province", text: "Pick the province you live in on December 31: Ontario, British Columbia or Alberta." },
    { name: "Add an RRSP contribution", text: "Open More options to enter RRSP contributions taken through payroll, which lower your taxable income." },
    {
      name: "Read the results",
      text: "See take-home pay per month, year and two weeks, federal and provincial tax, CPP and EI, your rates, and the same salary in each province.",
    },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a salary and province and the calculator shows what reaches your bank account after income tax, Canada Pension Plan (CPP) contributions and Employment Insurance (EI) premiums for the <strong>2026 tax year</strong>. With the default inputs, a <strong>$60,000</strong> salary in Ontario leaves <strong>$47,339.75</strong> a year, which is <strong>$3,944.98</strong> a month or <strong>$1,820.76</strong> every two weeks.",
    },
    {
      p: "On that $60,000, federal tax is $5,338.29 and Ontario tax $2,982.20 (including a $600.00 Ontario Health Premium). CPP takes $3,361.75 and EI $978.00. Together they take 21.1% of the salary (the effective rate), while each extra dollar you earn loses 35.7 cents (the marginal rate: 28.1% income tax plus 7.58% CPP and EI).",
    },
    {
      p: "The figures are an estimate for an employee with only salary income who claims the basic personal amount. All amounts are in Canadian dollars. See <a href=\"#assumptions\">the assumptions</a> below for what is left out.",
    },
    {
      takeaways: [
        "The lowest federal rate is 14% for 2026, down from 15% before July 2025.",
        "You pay federal tax plus tax to the province you live in; the province changes take-home pay by hundreds of dollars or more.",
        "CPP stops at $4,646.45 and EI at $1,123.07 a year, so higher earners keep more of each extra dollar once they reach the maximums.",
        "Ontario adds a surtax and the Ontario Health Premium; Ontario and BC give tax reductions at low incomes.",
        "RRSP contributions lower income tax but not CPP or EI.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly salary.</strong> Use the amount before tax. If you only know a pay amount, multiply a two-week paycheck by 26 or a monthly one by 12.",
        "<strong>Choose your province.</strong> Tax is based on the province you live in on December 31, not where your employer is. Quebec and the other provinces and territories are not covered yet.",
        "<strong>Add an RRSP contribution if you make one.</strong> Open More options and enter the yearly amount. Stay within the RRSP deduction limit on your latest notice of assessment.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows gross pay, each tax and deduction, and take-home pay per year, month and two weeks, then the same salary in each province.",
      ],
    },

    { h2: "2026 federal tax rates", id: "federal-rates" },
    {
      table: {
        head: ["Taxable income", "Federal rate"],
        rows: [
          ["$0 to $58,523", "14%"],
          ["$58,523 to $117,045", "20.5%"],
          ["$117,045 to $181,440", "26%"],
          ["$181,440 to $258,482", "29%"],
          ["Over $258,482", "33%"],
        ],
        note: "Federal rates for 2026 from the Canada Revenue Agency. Each rate applies only to the income within its band. The basic personal amount of $16,452 (falling to $14,829 between $181,440 and $258,482) and the Canada employment amount of $1,501 give credits at 14%.",
      },
    },

    { h2: "2026 provincial tax rates", id: "provincial-rates" },
    {
      table: {
        head: ["Ontario", "British Columbia", "Alberta"],
        rows: [
          ["5.05% to $53,891", "5.06% to $50,363", "8% to $61,200"],
          ["9.15% to $107,785", "7.7% to $100,728", "10% to $154,259"],
          ["11.16% to $150,000", "10.5% to $115,648", "12% to $185,111"],
          ["12.16% to $220,000", "12.29% to $140,430", "13% to $246,813"],
          ["13.16% above", "14.7% to $190,405", "14% to $370,220"],
          ["", "16.8% to $265,545", "15% above"],
          ["", "20.5% above", ""],
        ],
        note: "Provincial rates and thresholds for 2026 from CRA payroll formulas (T4127, January 2026). Basic personal amounts: Ontario $12,989, British Columbia $13,216, Alberta $22,769, credited at each province's lowest rate.",
      },
    },
    {
      table: {
        head: ["Rule", "How it works in 2026"],
        rows: [
          ["Ontario surtax", "20% of basic Ontario tax over $5,818, plus 36% of basic Ontario tax over $7,446"],
          [
            "Ontario Health Premium",
            "None up to $20,000 of taxable income, then rising in steps to $300, $450, $600, $750 and a maximum of $900 above $200,000",
          ],
          ["Ontario tax reduction", "$600 minus Ontario tax (before the health premium), so it is gone once that tax reaches $600"],
          ["BC tax reduction", "Up to $575, reduced by 3.56% of income over $25,570, gone from about $41,722"],
          ["CPP", "5.95% of earnings between $3,500 and $74,600 (maximum $4,230.45)"],
          ["CPP2", "4% of earnings between $74,600 and $85,000 (maximum $416)"],
          ["EI", "1.63% of earnings up to $68,900 (maximum $1,123.07)"],
        ],
        note: "Single person with no dependants. Alberta has no surtax, health premium or low-income reduction in this calculation.",
      },
    },

    { h2: "How take-home pay is worked out", id: "formula" },
    {
      formula:
        "Take-home = Salary - RRSP - Federal tax - Provincial tax - CPP - CPP2 - EI<br><br>Taxable income = Salary - RRSP - (1/5.95 × CPP) - CPP2<br>Federal tax = brackets on taxable income - 14% × (basic personal amount + base CPP + EI + Canada employment amount)<br>Provincial tax = brackets - lowest rate × (provincial basic personal amount + base CPP + EI), plus surtax and health premium, minus reduction",
      where: [
        "Base CPP = 4.95/5.95 of your CPP contribution, which gives a tax credit",
        "The rest of CPP (the enhanced part) and all of CPP2 are deducted from income instead",
        "Neither tax can fall below zero",
      ],
    },
    {
      p: "The effective rate is income tax, CPP and EI divided by salary. The marginal rate is what they take from the next dollar of salary. In Ontario it is 35.7% at $60,000 but 31.5% at $100,000, because above $74,600 you no longer pay CPP and above $68,900 no EI, even though the tax rate is higher.",
    },

    { h2: "Worked example: Ontario with an RRSP", id: "example" },
    {
      p: "Priya earns $75,000 in Ontario and puts $5,000 a year into her RRSP through payroll.",
    },
    {
      ul: [
        "CPP: <strong>$4,230.45</strong> (the maximum), CPP2: <strong>$16.00</strong>, EI: <strong>$1,123.07</strong> (the maximum)",
        "Taxable income: $75,000 - $5,000 RRSP - $727.00 enhanced CPP and CPP2 = <strong>$69,273.00</strong>",
        "Federal tax: $10,396.97 from the brackets - $3,163.37 of credits = <strong>$7,233.60</strong>",
        "Ontario tax: basic tax $3,238.56 + Ontario Health Premium $600.00 = <strong>$3,838.56</strong>",
        "Take-home pay: <strong>$53,558.33</strong> a year, <strong>$4,463.19</strong> a month or <strong>$2,059.94</strong> every two weeks",
      ],
    },
    {
      p: "Without the RRSP, her take-home pay would be $56,925.83. The $5,000 contribution cuts her income tax by $1,632.50, so her take-home pay falls by only $3,367.50 while $5,000 goes into her retirement savings. Part of the saving is a lower Ontario Health Premium ($600 instead of $750). Amounts are worked out to the cent and rounded, so a sum of the rounded parts can differ by a cent.",
    },

    { h2: "Take-home pay at common salaries", id: "table" },
    {
      p: "No RRSP contribution. Enter your own salary in the calculator for exact figures in cents.",
    },
    {
      table: {
        head: ["Salary", "CPP and EI", "Ontario (year)", "Ontario (month)", "BC (year)", "BC (month)", "Alberta (year)", "Alberta (month)"],
        num: [0, 1, 2, 3, 4, 5, 6, 7],
        rows: [
          ["$30,000", "$2,066", "$25,482", "$2,124", "$26,219", "$2,185", "$26,124", "$2,177"],
          ["$40,000", "$2,824", "$32,814", "$2,734", "$33,347", "$2,779", "$33,332", "$2,778"],
          ["$50,000", "$3,582", "$40,145", "$3,345", "$40,753", "$3,396", "$40,541", "$3,378"],
          ["$60,000", "$4,340", "$47,340", "$3,945", "$47,935", "$3,995", "$47,691", "$3,974"],
          ["$75,000", "$5,370", "$56,926", "$4,744", "$57,886", "$4,824", "$57,362", "$4,780"],
          ["$100,000", "$5,770", "$74,206", "$6,184", "$75,549", "$6,296", "$74,459", "$6,205"],
          ["$125,000", "$5,770", "$90,172", "$7,514", "$92,328", "$7,694", "$91,458", "$7,621"],
          ["$150,000", "$5,770", "$104,320", "$8,693", "$107,552", "$8,963", "$107,458", "$8,955"],
          ["$200,000", "$5,770", "$131,278", "$10,940", "$136,450", "$11,371", "$137,854", "$11,488"],
        ],
        note: "2026 tax year, basic personal amount only. CPP and EI (including CPP2) are the same in all three provinces. Rounded to the nearest dollar.",
      },
    },
    {
      p: "This page has no chart over time: take-home pay is worked out for a single tax year, so there is no year-by-year series to plot. The table above compares salaries instead.",
    },

    { h2: "Which province leaves you the most?", id: "provinces" },
    {
      p: "Federal tax, CPP and EI are the same everywhere outside Quebec, so the difference comes from provincial tax. On $100,000, take-home pay is $74,206.13 in Ontario, $75,548.89 in British Columbia and $74,458.50 in Alberta, so BC leaves $1,342.75 more than Ontario.",
    },
    {
      p: "Alberta's large basic personal amount ($22,769) is offset by its 8% lowest rate, so at middle incomes it is not the cheapest. At high incomes its flatter rates win: on $200,000, Alberta leaves $137,854, against $136,450 in BC and $131,278 in Ontario.",
    },
    {
      table: {
        head: ["Salary", "Ontario", "British Columbia", "Alberta"],
        num: [0, 1, 2, 3],
        rows: [
          ["$50,000", "25.2%", "25.2%", "27.9%"],
          ["$60,000", "35.7%", "34.2%", "34.3%"],
          ["$80,000", "32.5%", "31.1%", "33.3%"],
          ["$100,000", "31.5%", "28.2%", "30.5%"],
          ["$120,000", "43.4%", "38.3%", "36%"],
          ["$160,000", "45%", "40.7%", "38%"],
          ["$200,000", "48.3%", "46.1%", "42.3%"],
          ["$300,000", "53.5%", "53.5%", "47%"],
        ],
        note: "Marginal rate on the next dollar at each salary: federal and provincial tax plus CPP, CPP2 and EI. Rates change at each bracket threshold, so nearby salaries can differ.",
      },
    },

    { h2: "Low incomes", id: "low-incomes" },
    {
      p: "Credits and reductions mean little or no income tax at low salaries, though CPP and EI still apply. On $15,000 there is no income tax in any of the three provinces and take-home pay is $14,071.25. On $20,000 the federal tax is $103.49 and the Ontario and BC tax reductions wipe out provincial tax (in Alberta the larger basic personal amount already covers it), leaving $18,588.76 in all three.",
    },
    {
      p: "On $25,000 in Ontario, the Ontario tax reduction of $78.63 lowers the basic tax, but the health premium of $287.10 starts to apply, so Ontario tax is $729.85. In BC at the same salary the BC tax reduction of $510.92 removes provincial tax entirely. At $30,000 the BC reduction has shrunk to $426.73, leaving $318.02 of BC tax.",
    },

    { h2: "Assumptions and what is left out", id: "assumptions" },
    {
      ul: [
        "<strong>Ontario, British Columbia and Alberta only.</strong> Quebec has its own income tax return, the Quebec Pension Plan and QPIP, and is not included. The other provinces and territories are not covered yet.",
        "<strong>Salary only, basic personal amount.</strong> Other credits you claim on your return (tuition, medical expenses, donations, spouse or dependants) lower the tax, and other income such as investments or self-employment is not modeled.",
        "<strong>Annual calculation.</strong> Payroll works out deductions per pay period with the CRA's formulas, so pay stubs can differ by a few dollars. Your tax return settles the final amount, which this calculator estimates.",
        "<strong>One employer for the whole year.</strong> With two jobs, each employer deducts CPP and EI separately, and any overpayment is refunded when you file.",
        "<strong>RRSP through payroll.</strong> Contributions lower taxable income but not CPP or EI. If you contribute on your own instead, the tax saving comes back as a refund when you file.",
        "<strong>Benefits not included.</strong> Taxable benefits, union dues, pension plan contributions and other payroll deductions are not modeled, nor are refundable credits such as the GST/HST credit.",
      ],
    },
  ],
  sources: CANADA_TAX_SOURCES,
  faq: [
    {
      q: "How much is $60,000 after tax in Ontario?",
      a: "For 2026, $60,000 in Ontario leaves $47,339.75 a year after $5,338.29 of federal tax, $2,982.20 of Ontario tax, $3,361.75 of CPP and $978.00 of EI. That is $3,944.98 a month or $1,820.76 every two weeks.",
    },
    {
      q: "How much is $100,000 after tax in Canada?",
      a: "It depends on the province. For 2026, $100,000 leaves $74,206.13 in Ontario ($6,183.84 a month), $75,548.89 in British Columbia ($6,295.74 a month) and $74,458.50 in Alberta ($6,204.88 a month).",
    },
    {
      q: "What is the lowest federal tax rate for 2026?",
      a: "14%, on taxable income up to $58,523. It was cut from 15% on July 1, 2025. Federal credits such as the basic personal amount are also worked out at 14%.",
    },
    {
      q: "What is the maximum CPP and EI for 2026?",
      a: "The maximum employee CPP contribution is $4,230.45, plus up to $416.00 of CPP2 on earnings between $74,600 and $85,000. The maximum EI premium is $1,123.07, reached at $68,900. Together that is $5,769.52 a year at most.",
    },
    {
      q: "Does an RRSP contribution lower my take-home pay?",
      a: "Yes, but by less than the amount you contribute, because it lowers your income tax. In the worked example, $5,000 into an RRSP on a $75,000 Ontario salary cuts income tax by $1,632.50, so take-home pay falls by $3,367.50.",
    },
    {
      q: "What is the Ontario Health Premium?",
      a: "An extra amount collected with Ontario income tax. It is zero up to $20,000 of taxable income and rises in steps to a maximum of $900 above $200,000. On a $60,000 salary it is $600.",
    },
    {
      q: "Why is my pay stub different from the calculator?",
      a: "Payroll works out tax, CPP and EI for each pay period, and stops CPP and EI once you reach the yearly maximums, so later paychecks in the year are larger. Benefits, pension plans, union dues and tax credits on your TD1 form also change what you see. The calculator estimates the full-year amount.",
    },
  ],
  related: [
    "financial/paycheck-calculator",
    "financial/uk-take-home-pay-calculator",
    "business/salary-calculator",
    "business/pay-raise-calculator",
    "financial/retirement-calculator",
  ],
};

export default content;
