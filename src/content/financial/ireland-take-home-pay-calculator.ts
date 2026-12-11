// Written for Irish readers on 2026-12-10, tax year 2027 (Budget 2027 rates).
// Every figure comes from tools/figures/ireland-take-home-pay-calculator.mts;
// the rates and their gov.ie and revenue.ie sources are in src/formulas/ie-tax.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { IE_TAX_SOURCES } from "@/formulas/ie-tax";

const content: ToolContent = {
  h1: "Ireland Take-Home Pay Calculator",
  intro: "Work out your salary in Ireland after income tax, USC and PRSI for {year}, using the rates announced in Budget {year}.",
  title: "Ireland Take-Home Pay Calculator {year} - Salary After Tax",
  description:
    "Free Ireland take-home pay calculator for {year}. See your salary after income tax, USC and PRSI per year, month and week, single or married.",
  keywords:
    "ireland take home pay calculator, salary after tax ireland, irish tax calculator 2027, net pay calculator ireland, usc calculator, prsi calculator, budget 2027 tax calculator",
  features:
    "2027 income tax bands and tax credits from Budget 2027, single and married or civil partner (one or two incomes) with joint assessment, USC bands, employee Class A PRSI including the October 2027 rate rise and the PRSI credit, pension tax relief with age-related limits, yearly, monthly and weekly figures, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your salary", text: "Type your gross yearly salary, before tax and before any pension contribution." },
    { name: "Choose your tax status", text: "Pick single, married or civil partners with one income, or married or civil partners with two incomes. For two incomes, also enter your partner's salary." },
    { name: "Add a pension if you pay one", text: "Open More options to enter your pension contribution as a percentage of salary and your age band." },
    { name: "Read the results", text: "See take-home pay per month, year and week, the income tax, USC and PRSI you pay, and your effective and marginal rates." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a salary and the calculator shows what is left after income tax, the Universal Social Charge (USC) and PRSI, using the rates for <strong>2027</strong> announced in Budget 2027. With the default inputs, a single person earning <strong>€45,000</strong> takes home <strong>€37,408.81</strong> a year, or <strong>€3,117.40</strong> a month.",
    },
    {
      p: "On that €45,000, income tax is €4,750.00, USC is €866.82 and PRSI is €1,974.38. Together they take 16.9% of the salary (the effective rate). Each extra euro earned loses about 27.4 cent: 20% income tax, 3% USC and PRSI at 4.4% on average over the year (the marginal rate).",
    },
    {
      p: "The figures are an estimate for a PAYE employee paying Class A PRSI with no other income. The Budget 2027 rates still need to pass into law in the Finance Act; see <a href=\"#assumptions\">the assumptions</a> below.",
    },
    {
      takeaways: [
        "A single person pays 20% income tax on the first €46,500 and 40% above that; married couples and civil partners get a €55,500 band, more with two incomes.",
        "Tax credits come off the tax bill: €2,125 personal credit (€4,250 for a married couple) and €2,125 employee credit for each earner (20% of their pay if they earn under €10,625).",
        "USC is 0.5%, 2%, 3% and 8% in bands, but nothing at all if your income is €13,000 or less.",
        "Employee PRSI is 4.35% of all pay until 30 September 2027 and 4.5% from 1 October 2027, with nothing to pay on €352 a week or less.",
        "Pension contributions get income tax relief at your highest rate, but no relief from USC or PRSI.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your gross salary.</strong> Use your yearly pay before tax and before any pension contribution.",
        "<strong>Choose your tax status.</strong> Single uses the single person's rate band and credit; widowed people and surviving civil partners get a higher credit, which is not included. Married couples and civil partners are taxed together here (joint assessment), with one income or two.",
        "<strong>For two incomes, enter your partner's salary.</strong> The results are then for both of you together.",
        "<strong>Add a pension contribution if you pay one.</strong> Open More options and enter it as a percentage of salary, with your age band, which sets how much gets tax relief.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows each deduction per year, per month and per week, plus take-home pay at other salaries.",
      ],
    },

    { h2: "2027 income tax rates and tax credits", id: "rates" },
    {
      p: "Income tax is charged at 20% on income up to the standard rate cut-off point and 40% on the rest. Tax credits are then taken off the tax bill. Budget 2027 raised every cut-off point by €2,500 and the personal and employee credits by €125.",
    },
    {
      table: {
        head: ["Tax status", "Taxed at 20%", "Taxed at 40%"],
        num: [1],
        rows: [
          ["Single, widowed or surviving civil partner", "First €46,500", "The rest"],
          ["Married or civil partners, one income", "First €55,500", "The rest"],
          ["Married or civil partners, two incomes", "First €55,500 + up to €37,500", "The rest"],
        ],
        note: "For two incomes the band rises by the lower earner's income, up to €37,500, so the most a couple can have at 20% is €93,000. Source: Budget 2027 Tax Policy Changes.",
      },
    },
    {
      table: {
        head: ["Tax credit", "2027 amount"],
        num: [1],
        rows: [
          ["Personal Tax Credit (single)", "€2,125"],
          ["Married Person or Civil Partner Tax Credit", "€4,250"],
          ["Employee (PAYE) Tax Credit, per earner", "€2,125"],
        ],
        note: "A single employee has €4,250 of credits; a married couple with one income €6,375; with two incomes €8,500. Credits cannot bring tax below zero.",
      },
    },
    {
      table: {
        head: ["USC band (yearly income)", "Rate"],
        num: [1],
        rows: [
          ["€0 to €12,012", "0.5%"],
          ["€12,013 to €30,300", "2%"],
          ["€30,301 to €70,044", "3%"],
          ["Over €70,044", "8%"],
        ],
        note: "From 1 January 2027. No USC at all on total income of €13,000 or less. Each person pays USC on their own income, even when married.",
      },
    },
    {
      table: {
        head: ["Weekly pay", "Employee PRSI (Class A)"],
        num: [0, 1],
        rows: [
          ["Up to €352", "0%"],
          ["€352.01 to €424", "4.35% less the PRSI credit"],
          ["Over €424", "4.35% of all pay"],
        ],
        note: "Rates from 1 October 2026. The employee rate rises to 4.5% from 1 October 2027. The PRSI credit is €12 a week at €352.01, reduced by one-sixth of pay above that. There is no upper limit.",
      },
    },

    { h2: "How take-home pay is worked out", id: "formula" },
    {
      formula:
        "Take-home = Gross pay - Pension - Income tax - USC - PRSI<br><br>Income tax = 20% × (income up to the band) + 40% × (income above the band) - tax credits<br>USC = band rates on gross pay (zero at €13,000 or less)<br>PRSI = 39 weeks at 4.35% + 13 weeks at 4.5% of weekly pay",
      where: [
        "Income for income tax = gross pay minus pension contributions that get tax relief",
        "Band = €46,500 single, €55,500 married or civil partners, plus the lower earner's income up to €37,500 for two incomes",
        "USC and PRSI are worked out on gross pay, before the pension, for each person separately",
        "Weekly pay = yearly pay ÷ 52",
      ],
    },
    {
      p: "The effective rate is income tax plus USC plus PRSI, divided by gross pay. The pension is not counted as a tax, because the money is still yours. The marginal rate is what those three take from the next €1 of your pay.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "Aoife is single, earns €55,000 in Dublin, is in her thirties and pays 5% of her salary into a workplace pension.",
    },
    {
      ul: [
        "Pension: 5% of €55,000 = <strong>€2,750.00</strong>, well inside her 20% age limit, so all of it gets tax relief. Income for tax is €52,250",
        "Income tax: 20% of €46,500 = €9,300.00, plus 40% of the €5,750 above it = €2,300.00. That is €11,600.00 less €4,250 of credits = <strong>€7,350.00</strong>",
        "USC on the full €55,000: €60.06 + €365.76 + €741.00 = <strong>€1,166.82</strong>",
        "PRSI on the full €55,000: €1,794.38 at 4.35% for 39 weeks plus €618.75 at 4.5% for 13 weeks = <strong>€2,413.13</strong>",
        "Take-home pay: <strong>€41,320.06</strong> a year, or <strong>€3,443.34</strong> a month",
      ],
    },
    {
      p: "Her pension contribution saves €1,100.00 of income tax, because part of her income is taxed at 40%, so the €2,750 going into her pension only reduces her take-home pay by €1,650.00.",
    },

    { h2: "Take-home pay at common salaries", id: "table" },
    {
      p: "For a single PAYE employee with no pension, so you can compare salaries on the same basis. The last column is the monthly take-home pay for a married couple or civil partners with the same salary as their only income.",
    },
    {
      table: {
        head: ["Salary", "Income tax", "USC", "PRSI", "Take-home (year)", "Take-home (month)", "Married, one income (month)"],
        num: [0, 1, 2, 3, 4, 5, 6],
        rows: [
          ["€20,000", "€0", "€220", "€536", "€19,244", "€1,604", "€1,604"],
          ["€25,000", "€750", "€320", "€1,097", "€22,833", "€1,903", "€1,965"],
          ["€30,000", "€1,750", "€420", "€1,316", "€26,514", "€2,209", "€2,355"],
          ["€35,000", "€2,750", "€567", "€1,536", "€30,148", "€2,512", "€2,689"],
          ["€40,000", "€3,750", "€717", "€1,755", "€33,778", "€2,815", "€2,992"],
          ["€45,000", "€4,750", "€867", "€1,974", "€37,409", "€3,117", "€3,294"],
          ["€50,000", "€6,450", "€1,017", "€2,194", "€40,339", "€3,362", "€3,597"],
          ["€60,000", "€10,450", "€1,317", "€2,633", "€45,601", "€3,800", "€4,127"],
          ["€75,000", "€16,450", "€2,015", "€3,291", "€53,245", "€4,437", "€4,764"],
          ["€100,000", "€26,450", "€4,015", "€4,388", "€65,148", "€5,429", "€5,756"],
          ["€125,000", "€36,450", "€6,015", "€5,484", "€77,051", "€6,421", "€6,748"],
          ["€150,000", "€46,450", "€8,015", "€6,581", "€88,954", "€7,413", "€7,740"],
        ],
        note: "2027 rates from Budget 2027, Class A PRSI, no pension. Rounded to the nearest euro. The single-person income tax, USC and PRSI figures match the Department of Finance's own Budget 2027 examples at €30,000, €35,000, €50,000, €75,000 and €100,000.",
      },
    },
    {
      p: "Above €70,044 the 8% USC rate applies, so the marginal rate for a single person reaches 52.4%: 40% income tax, 8% USC and PRSI at about 4.4%. Between €46,500 and €70,044 it is 47.4%.",
    },

    { h2: "Married couples and civil partners", id: "married" },
    {
      p: "Under joint assessment the couple's incomes are added together and taxed as one, with a wider 20% band and a married person's credit of €4,250. USC and PRSI are still charged on each person's own pay.",
    },
    {
      ul: [
        "<strong>One income:</strong> on €60,000, a married couple takes home €49,525.68 a year, €3,925.00 more than a single person on the same salary, thanks to the wider band and the larger credit.",
        "<strong>Two incomes:</strong> with salaries of €40,000 and €30,000, the band is €55,500 + €30,000 = €85,500, so all €70,000 is taxed at 20%. Income tax is €14,000.00 less €8,500 of credits = €5,500.00, and the couple takes home €60,292.11 a year.",
        "When both partners earn €46,500 or less, the result is the same as for two single people on those salaries. Joint assessment helps most when one partner earns much more than the other.",
      ],
    },

    { h2: "Pensions and tax relief", id: "pension" },
    {
      p: "Contributions to a workplace pension, PRSA or similar plan come off your income before income tax, so they get relief at 20% or 40%, whichever is your highest rate. There is no relief from USC or PRSI, which are charged on your full salary.",
    },
    {
      table: {
        head: ["Age", "Most of earnings with tax relief"],
        num: [1],
        rows: [
          ["Under 30", "15%"],
          ["30 to 39", "20%"],
          ["40 to 49", "25%"],
          ["50 to 54", "30%"],
          ["55 to 59", "35%"],
          ["60 or over", "40%"],
        ],
        note: "Earnings above €115,000 a year are not counted. Source: Revenue, Tax relief limits on pension contributions.",
      },
    },
    {
      p: "For example, on €120,000 a 20% contribution is €24,000, but someone in their thirties gets relief on only 20% of €115,000, which is €23,000. The calculator gives relief up to the limit and shows a note when part of your contribution is over it.",
    },

    { h2: "Assumptions and what is not included", id: "assumptions" },
    {
      ul: [
        "<strong>Budget 2027 rates.</strong> The income tax bands, credits and USC bands are those announced in Budget 2027 for 2027. They take effect once the Finance Act is passed; the calculator will be updated if anything changes.",
        "<strong>Annual calculation.</strong> Payroll works per pay period with cumulative tax credits and cut-off points. With steady pay the totals match closely; PRSI here uses yearly pay divided by 52.",
        "<strong>PAYE employee, Class A PRSI.</strong> No self-employed income, no Earned Income Credit, no rental or investment income, and no public servants on other PRSI classes.",
        "<strong>Only the credits shown.</strong> The Single Person Child Carer Credit, the higher credit for widowed people and surviving civil partners, Home Carer Credit, rent credit, medical expenses and other reliefs are not included, so your tax may be lower.",
        "<strong>Standard USC rates.</strong> Some people, such as medical card holders and people aged 70 or over, can pay reduced USC rates, which are not modelled.",
        "<strong>Joint assessment.</strong> Couples are taxed together here; other ways of being assessed are not modelled.",
      ],
    },
  ],
  sources: IE_TAX_SOURCES,
  faq: [
    {
      q: "How much is €45,000 after tax in Ireland?",
      a: "For a single PAYE employee with no pension, €45,000 leaves €37,408.81 a year, or €3,117.40 a month, in 2027. Income tax is €4,750.00, USC €866.82 and PRSI €1,974.38.",
    },
    {
      q: "What are the income tax bands for 2027?",
      a: "Budget 2027 set the standard rate cut-off point at €46,500 for a single person and €55,500 for a married couple or civil partners, plus up to €37,500 more when both have an income. Income up to the cut-off point is taxed at 20% and the rest at 40%.",
    },
    {
      q: "What are the USC rates for 2027?",
      a: "0.5% on the first €12,012, 2% from €12,013 to €30,300, 3% from €30,301 to €70,044 and 8% above that. If your total income is €13,000 or less you pay no USC.",
    },
    {
      q: "How much PRSI will I pay in 2027?",
      a: "Class A employees pay 4.35% of all their pay until 30 September 2027 and 4.5% from 1 October 2027. Nothing is due on weekly pay of €352 or less, and a PRSI credit reduces the charge between €352.01 and €424 a week. On €45,000 a year that is €1,974.38.",
    },
    {
      q: "Do married couples pay less tax in Ireland?",
      a: "Often, yes. Under joint assessment a couple gets a wider 20% band and a €4,250 married person's credit. On €60,000 with one income, a married couple takes home €3,925.00 more a year than a single person on the same salary. USC and PRSI do not change.",
    },
    {
      q: "Do pension contributions reduce USC and PRSI?",
      a: "No. Employee pension contributions get income tax relief at your highest rate, within the age-related limits, but USC and PRSI are charged on your full salary.",
    },
    {
      q: "Why does my payslip differ from the calculator?",
      a: "Payroll works pay period by pay period with your own tax credit certificate, which may include credits not shown here, such as the rent credit. A bonus, a mid-year start or a different PRSI class also changes what you see on a payslip.",
    },
  ],
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/paycheck-calculator",
    "financial/salary-calculator",
    "financial/pay-raise-calculator",
    "financial/retirement-calculator",
  ],
};

export default withYears(content);
