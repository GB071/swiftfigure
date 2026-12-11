// Written in English for readers working in France on 2026-12-10. Every
// figure comes from tools/figures/france-net-salary-calculator.mts; the rates
// and their official sources are in src/formulas/france-tax.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { FRANCE_TAX_SOURCES } from "@/formulas/france-tax";

const content: ToolContent = {
  h1: "France Net Salary Calculator",
  intro: "Turn a French gross salary (salaire brut) into net pay before and after income tax, per year and per month.",
  title: "France Net Salary Calculator {year} - Gross to Net Pay",
  description:
    "Free France net salary calculator for {year}. Turn a gross salary (brut) into net pay before and after income tax, with family shares, per year and month.",
  keywords:
    "france net salary calculator, salaire brut en net, gross to net salary france, french salary after tax, france take home pay calculator, french income tax calculator, net avant impot",
  features:
    "2026 employee social contributions for a private-sector employee (old-age insurance, AGIRC-ARRCO, CEG, CET, CSG, CRDS), Alsace-Moselle option, income tax barème for 2025 income with the 10% expense deduction, family quotient shares for single people, couples and children with the cap, décote, couples with two salaries, withholding rate, yearly and monthly figures",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your gross salary", text: "Type your yearly gross salary (salaire brut annuel) from your contract or payslip." },
    { name: "Choose your family status", text: "Pick Single or Married or PACS; couples are taxed together." },
    { name: "Add your children", text: "Enter the number of dependent children, which adds shares to the family quotient." },
    { name: "Check more options", text: "For a couple, add your partner's gross salary; single parents and Alsace-Moselle employees have their own options." },
    { name: "Read the results", text: "See net pay after income tax per month, net before tax, contributions, income tax and the effective rate." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "French salaries are quoted gross (brut). This calculator takes off the employee social contributions to give your <strong>net before income tax</strong> (net avant impôt), then takes off income tax withheld at source to give what reaches your bank account. With the default inputs, a single person on <strong>€35,000</strong> a year gets <strong>€2,308.83</strong> a month before income tax and <strong>€2,194.07</strong> a month after it.",
    },
    {
      p: "On that €35,000, social contributions take €7,294.09 a year (20.84% of gross) and income tax takes €1,377.05, so €26,328.86 a year is left. Contributions plus tax come to 24.77% of the gross salary.",
    },
    {
      p: "The figures are an estimate for a full-time employee of a private company on non-cadre rates, with salary as the household's only income. Read <a href=\"#assumptions\">the assumptions</a> before relying on a figure.",
    },
    {
      takeaways: [
        "For a non-cadre employee earning up to the Social Security ceiling (€48,060 in 2026), employee contributions are about 20.84% of gross, so net before tax is about 79% of gross.",
        "Income tax is worked out on net taxable pay minus a standard 10% deduction for work expenses.",
        "The tax scale for 2025 income runs 0%, 11%, 30%, 41% and 45%, applied to income per share (part).",
        "A couple has two shares; each of the first two children adds half a share and each further child a whole share.",
        "Since 2019 income tax is withheld from pay each month at a household rate, which is why your payslip shows net before and after tax.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly gross salary.</strong> Use the brut annuel figure from your contract. If you only know a monthly gross, multiply it by 12 (or by 13 if you are paid a 13th month).",
        "<strong>Choose Single or Married or PACS.</strong> Married couples and PACS partners file one joint return, so their tax depends on both incomes.",
        "<strong>Enter your dependent children.</strong> Children add shares, which lower the tax, up to a cap.",
        "<strong>Open More options if needed.</strong> A couple can add the partner's gross salary. A single parent who lives alone gets an extra half-share (on by default; untick it if you live with a partner you are not married to). Tick Alsace-Moselle if you work in Bas-Rhin, Haut-Rhin or Moselle.",
        "<strong>Read the breakdown.</strong> Below the calculator you can see every contribution, the shares, the household tax and the withholding rate, plus net pay at other salaries.",
      ],
    },

    { h2: "Employee social contributions in 2026", id: "contributions" },
    {
      p: "Contributions are charged on slices of the yearly gross salary. Tranche 1 (T1) is pay up to the Social Security ceiling (plafond de la Sécurité sociale, PASS) of €48,060 a year; tranche 2 (T2) is pay between €48,060 and €384,480 (8 times the ceiling).",
    },
    {
      table: {
        head: ["Contribution (employee share)", "Charged on", "Rate"],
        num: [2],
        rows: [
          ["Old-age insurance, capped", "Pay up to €48,060", "6.90%"],
          ["Old-age insurance, uncapped", "All pay", "0.40%"],
          ["AGIRC-ARRCO pension, T1", "Pay up to €48,060", "3.15%"],
          ["AGIRC-ARRCO pension, T2", "€48,060 to €384,480", "8.64%"],
          ["CEG, T1", "Pay up to €48,060", "0.86%"],
          ["CEG, T2", "€48,060 to €384,480", "1.08%"],
          ["CET (only if pay is above €48,060)", "Pay up to €384,480", "0.14%"],
          ["CSG, deductible", "98.25% of pay up to €192,240, all pay above", "6.80%"],
          ["CSG, non-deductible", "Same base", "2.40%"],
          ["CRDS", "Same base", "0.50%"],
          ["Alsace-Moselle health contribution", "All pay", "1.30%"],
        ],
        note: "Sources: URSSAF private-sector rates updated 1 January 2026; Agirc-Arrco 2026 parameters (2.48% and 6.80% employee shares times the 127% call rate); ceiling from the CNAV circular of 5 January 2026. There is no employee health or unemployment contribution outside Alsace-Moselle.",
      },
    },
    {
      p: "Net taxable pay (net imposable) is gross pay minus every contribution except the non-deductible CSG and the CRDS. Those two are paid but still taxed, which is why net taxable pay is higher than net before tax: €28,703.15 against €27,705.91 on a €35,000 salary.",
    },

    { h2: "Income tax: the 2025 income scale", id: "tax" },
    {
      table: {
        head: ["Income per share", "Rate"],
        num: [1],
        rows: [
          ["Up to €11,600", "0%"],
          ["€11,600 to €29,579", "11%"],
          ["€29,579 to €84,577", "30%"],
          ["€84,577 to €181,917", "41%"],
          ["Over €181,917", "45%"],
        ],
        note: "Barème for 2025 income (loi de finances pour 2026, limits raised by 0.9%), used for tax assessed in 2026. Source: BOFiP BOI-IR-LIQ-20-10.",
      },
    },
    {
      ul: [
        "<strong>10% expense deduction.</strong> Each earner's net taxable pay is reduced by 10%, at least €509 and at most €14,555 (2025 income).",
        "<strong>Family quotient.</strong> Taxable income is divided by the number of shares, the scale is applied to one share, and the result is multiplied back. A single person has 1 share, a couple 2; the first two children add 0.5 each and each further child 1. A single parent living alone gets a whole share for the first child.",
        "<strong>Cap.</strong> Each extra half-share can cut the tax by at most €1,807 (€4,262 for a single parent's first child's whole share).",
        "<strong>Décote.</strong> When the tax is below €1,982 (single) or €3,277 (couple), it is reduced by €897 or €1,483 minus 45.25% of the tax.",
        "<strong>Withholding.</strong> The household tax divided by household net taxable pay gives the withholding rate, which is applied to each person's monthly net taxable pay.",
      ],
    },

    { h2: "How net pay is worked out", id: "formula" },
    {
      formula:
        "Net before tax = Gross - employee contributions<br>Net taxable = Gross - contributions except non-deductible CSG and CRDS<br>Taxable income = Net taxable - 10% deduction<br>Tax = shares × scale(Taxable income ÷ shares), then cap and décote<br>Net after tax = Net before tax - Net taxable × (household tax ÷ household net taxable)",
      where: [
        "Gross = yearly gross salary",
        "Shares = 1 (single) or 2 (couple), plus shares for children",
        "Scale = the 0%, 11%, 30%, 41% and 45% bands above",
      ],
    },
    {
      p: "The effective rate shown is social contributions plus your income tax, divided by gross salary.",
    },

    { h2: "Worked examples", id: "examples" },
    {
      p: "<strong>A couple with two salaries.</strong> Camille earns €45,000 and her husband €35,000; they have one child (2.5 shares).",
    },
    {
      ul: [
        "Camille's contributions: <strong>€9,378.11</strong>, leaving net before tax of €35,621.89 (€2,968.49 a month)",
        "Her net taxable pay is €36,904.05; after both 10% deductions the household's taxable income is €59,046.48",
        "Household income tax: <strong>€3,305.11</strong>, a withholding rate of 5.04%",
        "Tax withheld from Camille's pay: €1,859.13 a year, leaving <strong>€33,762.76</strong>, or <strong>€2,813.56</strong> a month",
      ],
    },
    {
      p: "<strong>A single parent.</strong> Lucas earns €40,000 and raises one child alone, so he has 2 shares. His net before tax is €31,663.90 a year. Income tax is €695.56 before the décote and €113.30 after it, so he takes home €31,550.60 a year (€2,629.22 a month). Without the single-parent half-share (1.5 shares) the tax would be €1,039.99 and his monthly pay €2,551.99.",
    },
    {
      p: "<strong>Above the ceiling.</strong> On €70,000 the pay above €48,060 is charged at the higher T2 pension rates and the CET applies, but the capped old-age contribution stops. Contributions are €14,425.09 (20.61%), income tax €8,647.72 and net after tax €3,910.60 a month.",
    },

    { h2: "Net salary at common salaries", id: "table" },
    {
      p: "Single person with no children, outside Alsace-Moselle. The last column is a married couple with two children where only one partner earns. Figures rounded to the nearest euro.",
    },
    {
      table: {
        head: ["Gross (year)", "Contributions", "Net before tax (year)", "Income tax", "Net after tax (month)", "Couple, 2 children (month)"],
        num: [0, 1, 2, 3, 4, 5],
        rows: [
          ["€20,000", "€4,168", "€15,832", "€0", "€1,319", "€1,319"],
          ["€25,000", "€5,210", "€19,790", "€198", "€1,633", "€1,649"],
          ["€30,000", "€6,252", "€23,748", "€787", "€1,913", "€1,979"],
          ["€35,000", "€7,294", "€27,706", "€1,377", "€2,194", "€2,309"],
          ["€40,000", "€8,336", "€31,664", "€1,967", "€2,475", "€2,639"],
          ["€50,000", "€10,467", "€39,533", "€4,163", "€2,948", "€3,294"],
          ["€60,000", "€12,446", "€47,554", "€6,405", "€3,429", "€3,959"],
          ["€80,000", "€16,404", "€63,596", "€10,890", "€4,392", "€5,097"],
          ["€100,000", "€20,362", "€79,638", "€15,376", "€5,355", "€6,231"],
        ],
        note: "Worked out by this calculator with 2026 contribution rates and the scale for 2025 income.",
      },
    },

    { h2: "Assumptions and what is left out", id: "assumptions" },
    {
      ul: [
        "<strong>Non-cadre, private sector.</strong> Rates are the general private-sector employee rates. Cadres (managers) also pay the APEC contribution, which is not included. Public-sector pay works differently.",
        "<strong>No health plan or provident plan.</strong> The employee share of the company health insurance (mutuelle) and provident plan (prévoyance) varies by employer and is not deducted. The employer's share of them, which is added to the CSG base and to taxable pay, is also left out.",
        "<strong>Steady pay for a full year.</strong> No overtime, bonuses, meal vouchers or benefits in kind. Payroll works month by month and rounds, so payslips can differ slightly.",
        "<strong>Salary only.</strong> Income tax covers salaries with the standard 10% deduction (not actual expenses), with no other income, tax credits or reductions (childcare, home help, donations) and no high-income contributions.",
        "<strong>Withholding rate.</strong> The calculator uses the household rate for the full year. The rate your employer applies is set by the tax office from your last return, so it may lag a change in pay; the difference is settled when the return is processed.",
      ],
    },
  ],
  sources: FRANCE_TAX_SOURCES,
  faq: [
    {
      q: "How much is €35,000 gross in net in France?",
      a: "For a single non-cadre employee with no children, €35,000 gross gives €27,705.91 a year net before income tax (€2,308.83 a month). Income tax of €1,377.05 leaves €26,328.86 a year, or €2,194.07 a month.",
    },
    {
      q: "What percentage of gross salary is net in France?",
      a: "For a non-cadre employee earning up to €48,060 a year, employee contributions are 20.84% of gross, so net before income tax is 79.16% of gross. Cadres pay slightly more, and a company health plan reduces net pay further.",
    },
    {
      q: "What is the difference between net avant impôt and net imposable?",
      a: "Net avant impôt is what you receive before income tax is withheld. Net imposable is the figure income tax is based on: it adds back the non-deductible CSG (2.40%) and CRDS (0.50%), which you pay but which are still taxed.",
    },
    {
      q: "How do children reduce income tax in France?",
      a: "Through the family quotient. Each of the first two children adds half a share and each further child a whole share, so the household's income is divided by more shares before the scale is applied. Each extra half-share can save at most €1,807 for 2025 income.",
    },
    {
      q: "How are married couples taxed in France?",
      a: "Married couples and PACS partners file one joint return with two shares. Their incomes are added together, so a couple with one high and one low income pays less than two single people with the same incomes. Enter your partner's salary in More options.",
    },
    {
      q: "What is the 10% deduction for professional expenses?",
      a: "Employees can deduct 10% of their net taxable salary for work expenses without proof. For 2025 income the deduction is at least €509 and at most €14,555 per person. Employees with higher real costs can claim actual expenses instead, which this calculator does not do.",
    },
    {
      q: "Why does my payslip show a different net figure?",
      a: "Payslips include items this calculator leaves out: the company health plan, cadre contributions, overtime and meal vouchers. The withholding rate on your payslip also comes from your last tax return, so it can differ from the rate worked out here.",
    },
  ],
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/paycheck-calculator",
    "financial/salary-calculator",
    "financial/pay-raise-calculator",
    "financial/retirement-calculator",
    "business/vat-calculator",
  ],
};
export default withYears(content);
