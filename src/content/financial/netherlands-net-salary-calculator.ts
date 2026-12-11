// Written for English-speaking readers working in the Netherlands on
// 2026-12-10, tax year 2026. Every figure comes from
// tools/figures/netherlands-net-salary-calculator.mts; the rates and their
// Belastingdienst and Rijksoverheid sources are in src/formulas/nl-tax.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { NL_TAX_SOURCES } from "@/formulas/nl-tax";

const content: ToolContent = {
  h1: "Netherlands Net Salary Calculator",
  intro: "Work out your Dutch salary after income tax, national insurance and tax credits for {year}, with or without the 30% ruling.",
  title: "Netherlands Net Salary Calculator {year} - Dutch Take-Home Pay",
  description:
    "Free Netherlands net salary calculator for {year}. See Dutch take-home pay after income tax, national insurance and tax credits, with a 30% ruling option.",
  keywords:
    "netherlands net salary calculator, dutch salary calculator, net salary netherlands 2026, bruto netto calculator, dutch tax calculator, 30% ruling calculator, take home pay netherlands",
  features:
    "2026 Dutch box 1 rates for employees below state pension age, general tax credit and labour tax credit with their phase-outs, 8% holiday allowance included or added on top, optional 30% ruling, yearly and monthly figures, effective and marginal rates, net pay at other salaries",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your salary", text: "Type your yearly gross salary in euros, before tax." },
    { name: "Say whether it includes holiday allowance", text: "Leave the box ticked if your yearly figure already includes the 8% holiday allowance; untick it if you entered 12 times your monthly salary." },
    { name: "Add the 30% ruling if you have it", text: "Open More options and tick the 30% ruling box if the Belastingdienst has granted it to you." },
    { name: "Read the results", text: "See net pay per month and per year, tax after credits, the credits applied, your effective and marginal rates, and a full breakdown." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a yearly gross salary and the calculator shows what is left after Dutch income tax and national insurance contributions, once the two main tax credits are taken off, using the rates for the <strong>2026 tax year</strong>. With the default inputs, a <strong>€50,000</strong> salary (holiday allowance included) leaves <strong>€39,140.33</strong> a year, or <strong>€3,261.69</strong> a month on average.",
    },
    {
      p: "On that €50,000, tax and national insurance before credits come to €18,076.22. The general tax credit (€1,818.51) and the labour tax credit (€5,398.04) cut that to €10,859.67, an effective rate of 21.7%. Each extra euro earned at this level costs 50.5 cents, because the 37.56% bracket rate is joined by the phase-out of both credits.",
    },
    {
      p: "The figures are an estimate for an employee below the Dutch state pension (AOW) age with salary as the only income. See <a href=\"#assumptions\">the assumptions</a> for what is left out.",
    },
    {
      takeaways: [
        "In 2026 the Netherlands has three box 1 rates for people below state pension age: 35.75%, 37.56% and 49.50%.",
        "The 35.75% first-bracket rate includes 27.65% national insurance contributions; the rest is income tax.",
        "Two tax credits lower the bill: the general tax credit (up to €3,115) and the labour tax credit (up to €5,685).",
        "Both credits shrink as income rises, which pushes the marginal rate above the bracket rate on many middle and high salaries.",
        "Holiday allowance is at least 8% of gross annual salary, and the 30% ruling can make up to 30% of pay tax-free for eligible expats.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly gross salary.</strong> Use the figure before tax. Dutch job offers often quote a monthly salary; multiply it by 12.",
        "<strong>Tell the calculator about holiday allowance.</strong> If your yearly figure already includes holiday allowance (vakantiegeld), leave the box ticked. If you entered 12 times your monthly salary, untick it and the calculator adds 8% on top.",
        "<strong>Add the 30% ruling if it applies.</strong> Open More options and tick the box only if your employer has applied for, and the Belastingdienst has granted, the ruling.",
        "<strong>Read the breakdown.</strong> The table below the calculator lists income tax, national insurance, each credit and net pay per year and per month, followed by net pay at other salaries on the same settings.",
      ],
    },

    { h2: "2026 box 1 rates and tax credits", id: "rates" },
    {
      p: "Salary is taxed in box 1, the box for income from work and home ownership. For people below state pension age, the 2026 rates combine income tax and national insurance contributions into one rate per bracket.",
    },
    {
      table: {
        head: ["Bracket", "Taxable income", "Rate"],
        num: [2],
        rows: [
          ["1", "Up to €38,883", "35.75%"],
          ["2", "€38,883 to €78,426", "37.56%"],
          ["3", "Over €78,426", "49.50%"],
        ],
        note: "2026, below state pension age. Bracket 1 is 8.10% income tax plus 27.65% national insurance contributions. Source: Belastingdienst.",
      },
    },
    {
      table: {
        head: ["Credit", "Income", "Amount"],
        rows: [
          ["General tax credit", "Up to €29,736", "€3,115"],
          ["General tax credit", "€29,737 to €78,426", "€3,115 - 6.398% × (income - €29,736)"],
          ["General tax credit", "From €78,427", "€0"],
          ["Labour tax credit", "Up to €11,965", "8.324% × labour income"],
          ["Labour tax credit", "€11,966 to €25,845", "€996 + 31.009% × (labour income - €11,965)"],
          ["Labour tax credit", "€25,846 to €45,592", "€5,300 + 1.950% × (labour income - €25,845)"],
          ["Labour tax credit", "€45,593 to €132,920", "€5,685 - 6.510% × (labour income - €45,592)"],
          ["Labour tax credit", "From €132,921", "€0"],
        ],
        note: "2026 tables for people below state pension age, from the Belastingdienst. Your employer applies both credits through payroll.",
      },
    },

    { h2: "How net salary is worked out", id: "formula" },
    {
      formula:
        "Net pay = Gross pay - (Tax and national insurance - Tax credits)<br><br>Tax and national insurance = 35.75% × income up to €38,883 + 37.56% × income from €38,883 to €78,426 + 49.50% × income above €78,426<br>Tax credits = General tax credit + Labour tax credit (never more than the tax due)",
      where: [
        "Gross pay = yearly salary including holiday allowance",
        "Income = gross pay, or gross pay minus the tax-free 30% ruling allowance",
        "General tax credit and labour tax credit = from the 2026 tables above",
      ],
    },
    {
      p: "The effective rate is tax and national insurance after credits divided by gross pay. The marginal rate is what they take from the next euro of gross pay, including the effect of the credits shrinking.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "Emma has a job offer in Amsterdam at €4,000 a month, with the 8% holiday allowance paid on top. She has no 30% ruling.",
    },
    {
      ul: [
        "Base salary: 12 × €4,000 = €48,000; holiday allowance 8% = <strong>€3,840.00</strong>; gross pay <strong>€51,840.00</strong>",
        "Bracket 1: €38,883 × 35.75% = €13,900.67; bracket 2: €12,957 × 37.56% = €4,866.65; total <strong>€18,767.32</strong> before credits",
        "General tax credit: <strong>€1,700.79</strong>; labour tax credit: <strong>€5,278.26</strong>; together €6,979.04",
        "Tax and national insurance after credits: <strong>€11,788.28</strong>, an effective rate of 22.7%",
        "Net pay: <strong>€40,051.72</strong> a year, or <strong>€3,337.64</strong> a month on average",
      ],
    },
    {
      p: "In the calculator, enter €48,000 and untick the holiday allowance box, or enter €51,840 and leave it ticked; both give the same result.",
    },

    { h2: "Net salary at common salaries", id: "table" },
    {
      p: "Yearly salary including holiday allowance, no 30% ruling. Use the calculator for your own figure.",
    },
    {
      table: {
        head: ["Salary", "Tax and NI before credits", "Credits", "Tax and NI after credits", "Net (year)", "Net (month)", "Effective rate"],
        num: [0, 1, 2, 3, 4, 5, 6],
        rows: [
          ["€20,000", "€7,150", "€6,603", "€547", "€19,453", "€1,621", "2.7%"],
          ["€30,000", "€10,725", "€8,479", "€2,246", "€27,754", "€2,313", "7.5%"],
          ["€40,000", "€14,320", "€8,034", "€6,286", "€33,714", "€2,810", "15.7%"],
          ["€50,000", "€18,076", "€7,217", "€10,860", "€39,140", "€3,262", "21.7%"],
          ["€60,000", "€21,832", "€5,926", "€15,906", "€44,094", "€3,674", "26.5%"],
          ["€75,000", "€27,466", "€3,990", "€23,477", "€51,523", "€4,294", "31.3%"],
          ["€100,000", "€39,432", "€2,143", "€37,289", "€62,711", "€5,226", "37.3%"],
          ["€150,000", "€64,182", "€0", "€64,182", "€85,818", "€7,151", "42.8%"],
        ],
        note: "2026, employee below state pension age, salary as the only income. Rounded to the nearest euro.",
      },
    },

    { h2: "Why the marginal rate can exceed the bracket rate", id: "marginal" },
    {
      p: "Above €29,736 the general tax credit falls by 6.398 cents for every extra euro, and above €45,592 the labour tax credit falls by 6.51 cents. Losing credit works like extra tax. At €50,000 the 37.56% bracket rate plus both phase-outs gives a marginal rate of 50.5%. At €100,000 the general credit is gone, but the 49.50% rate plus the labour credit phase-out gives 56%. Above €132,920 both credits are zero and the marginal rate is the plain 49.50%.",
    },
    {
      p: "At the low end the opposite happens: the labour tax credit grows by 31.009 cents per euro between €11,965 and €25,845, so at €20,000 the marginal rate is only 4.7%.",
    },

    { h2: "Holiday allowance", id: "holiday" },
    {
      p: "Dutch employees are entitled to holiday allowance (vakantiegeld) of at least 8% of their gross annual salary, according to Rijksoverheid. Most employers pay it once a year, often in May or June, so the monthly figure here is an average over the year. Holiday allowance is taxed like the rest of your salary over the year.",
    },
    {
      p: "If your contract states a yearly salary, check whether it says \"including holiday allowance\". On the default €50,000, €3,703.70 of the total is holiday allowance if it is included.",
    },

    { h2: "The 30% ruling", id: "ruling" },
    {
      p: "The 30% ruling (the expat scheme) lets an employer pay up to 30% of salary tax-free to employees recruited from abroad with specific expertise. It must be applied for and granted by the Belastingdienst. For 2026 the Belastingdienst lists these figures:",
    },
    {
      ul: [
        "Salary threshold: a taxable salary above €48,013, or €36,497 if you are under 30 with a Dutch academic master's degree or an equivalent foreign one. The threshold is measured without the tax-free allowance.",
        "Maximum tax-free allowance: €78,600 a year, reached at a salary of €262,000, and pro rata for part of a year.",
        "Duration: up to 5 years, shortened by earlier periods of work or residence in the Netherlands.",
      ],
    },
    {
      p: "On an €80,000 salary, the ruling makes €24,000.00 tax-free. Taxable income falls to €56,000.00, net pay rises from €53,912.89 to €66,112.25, a difference of €12,199.36 a year (€1,016.61 a month). The calculator warns you if your taxable salary after the allowance falls below the lower (€36,497) threshold.",
    },

    { h2: "Assumptions and what is left out", id: "assumptions" },
    {
      ul: [
        "<strong>Below state pension age.</strong> People over the AOW age pay a lower first-bracket rate and get smaller credits; this calculator does not cover them.",
        "<strong>Salary only.</strong> No box 2 (substantial shareholding) or box 3 (savings and investments) income, no partner, and no other income in box 1.",
        "<strong>No deductions.</strong> Mortgage interest, pension contributions withheld by your employer and other deductions would lower taxable income; they are not included.",
        "<strong>Two credits only.</strong> Other credits, such as those for parents or for people over state pension age, are not included. Credits are capped at the tax and national insurance due; the rules that sometimes pay out unused credit are not modelled.",
        "<strong>Health insurance.</strong> The premium you pay to your health insurer is not deducted. The income-related health insurance contribution (Zvw) is paid by the employer for employees, so it does not come off your salary.",
        "<strong>Annual calculation.</strong> Payroll works month by month, so individual payslips, especially the month holiday allowance is paid, differ from the average. Your final tax is settled through the annual tax return.",
        "<strong>Tax year 2026.</strong> Rates and credits change every 1 January; this page will be updated for 2027 once the new figures are final.",
      ],
    },
  ],
  sources: NL_TAX_SOURCES,
  faq: [
    {
      q: "How much is €50,000 net in the Netherlands?",
      a: "With holiday allowance included and no 30% ruling, €50,000 leaves €39,140.33 a year in 2026, or €3,261.69 a month on average. Tax and national insurance after credits are €10,859.67, an effective rate of 21.7%.",
    },
    {
      q: "What are the Dutch income tax rates for 2026?",
      a: "For people below state pension age: 35.75% on taxable income up to €38,883, 37.56% from €38,883 to €78,426 and 49.50% above €78,426. The first-bracket rate includes 27.65% national insurance contributions.",
    },
    {
      q: "What are the general tax credit and the labour tax credit?",
      a: "They are amounts taken off your tax bill. In 2026 the general tax credit is up to €3,115 and the labour tax credit up to €5,685. The general credit falls by 6.398% of income above €29,736, and the labour credit falls by 6.51% of labour income above €45,592.",
    },
    {
      q: "Is holiday allowance included in a Dutch salary?",
      a: "It depends on how the salary is quoted. Monthly salaries usually exclude it, and holiday allowance of at least 8% of gross annual salary is paid on top. A yearly figure may include it; check your contract and use the tick box in the calculator.",
    },
    {
      q: "How much does the 30% ruling save?",
      a: "It depends on salary. On €80,000 in 2026, making €24,000 tax-free raises net pay from €53,912.89 to €66,112.25, which is €12,199.36 a year more. The tax-free allowance is capped at €78,600 a year.",
    },
    {
      q: "Why is my marginal rate 50.5% at €50,000?",
      a: "At €50,000 each extra euro is taxed at 37.56%, and the general and labour tax credits also shrink by 6.398 and 6.51 cents. Together that is 50.5 cents of every extra euro.",
    },
    {
      q: "Why does my payslip differ from the calculator?",
      a: "The calculator works over the whole year. Payroll calculates each month separately, holiday allowance is usually paid in one month, and pension contributions or other deductions on your payslip are not included here.",
    },
  ],
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/paycheck-calculator",
    "financial/salary-calculator",
    "financial/pay-raise-calculator",
    "financial/savings-calculator",
    "financial/inflation-calculator",
  ],
};

export default withYears(content);
