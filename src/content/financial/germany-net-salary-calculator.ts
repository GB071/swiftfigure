// Written for English-speaking readers in Germany on 2026-12-10, tax year
// 2026. Every figure comes from tools/figures/germany-net-salary-calculator.mts;
// the rates, ceilings and their official sources are in
// src/formulas/germany-net-salary.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { GERMANY_NET_SOURCES } from "@/formulas/germany-net-salary";

const content: ToolContent = {
  h1: "Germany Net Salary Calculator (Brutto Netto)",
  intro: "Work out your German net salary after income tax, solidarity surcharge, church tax and social insurance for {year}, in English.",
  title: "Germany Net Salary Calculator {year} - Brutto Netto in English",
  description:
    "Free German net salary calculator for {year} in English. See take-home pay after income tax, soli, church tax and social insurance, per year and month.",
  keywords:
    "germany net salary calculator, brutto netto rechner english, german salary after tax, germany take home pay calculator, german tax calculator 2026, net salary germany, gross to net germany",
  features:
    "2026 German income tax tariff, solidarity surcharge with its exemption threshold, church tax at 8% or 9% by state, employee pension, unemployment, health and long-term care insurance with the 2026 contribution ceilings, childless surcharge and child discounts, Saxony care rule, your health insurer's additional rate, yearly and monthly figures, effective rate",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your gross salary", text: "Type your yearly salary before tax and social insurance (Bruttogehalt), as written in your contract." },
    { name: "Choose your state", text: "Pick the state you live in. It sets the church tax rate and, in Saxony, a higher employee share of care insurance." },
    { name: "Say if you pay church tax", text: "Tick the box if you are registered as a member of a church that levies church tax." },
    { name: "Adjust the options", text: "Under More options, enter your number of children and your health insurer's additional rate if you know it." },
    { name: "Read the results", text: "See your net salary per month and per year, every tax and contribution, your effective rate and a table at other salaries." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a gross salary and the calculator shows what is left after German income tax, solidarity surcharge, church tax and the employee share of social insurance, using the official rates and ceilings for <strong>2026</strong>. With the default inputs, a <strong>€50,000</strong> salary in Berlin, with no church tax and no children, leaves <strong>€32,329.00</strong> a year, or <strong>€2,694.08</strong> a month.",
    },
    {
      p: "That €50,000 is split like this: €6,796.00 of income tax, no solidarity surcharge, and €10,875.00 of social insurance (€4,650.00 pension, €650.00 unemployment, €4,375.00 health and €1,200.00 long-term care). Taxes and social insurance together take 35.3% of the salary.",
    },
    {
      p: "The calculator works out the income tax for the whole year for a single employee, which is what your annual tax assessment is based on. Your monthly payslip uses the wage tax (Lohnsteuer) procedure for your tax class, so it can differ; see <a href=\"#assumptions\">the assumptions</a> below.",
    },
    {
      takeaways: [
        "The first €12,348 of taxable income is tax-free in 2026 (the basic allowance, Grundfreibetrag).",
        "Income tax rises gradually from 14% to 42%, and 45% applies to taxable income from €277,826.",
        "The solidarity surcharge only starts once your income tax is above €20,350 a year, and is phased in from there.",
        "Church tax is 8% of your income tax in Bavaria and Baden-Wurttemberg and 9% in the other states.",
        "Employees pay about a fifth of their salary in social insurance, up to the 2026 contribution ceilings of €69,750 (health and care) and €101,400 (pension and unemployment).",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your gross salary.</strong> Use the yearly figure before any deductions. If your contract gives a monthly salary, multiply it by the number of salaries you get a year (12, or 13 with a thirteenth month).",
        "<strong>Choose your state.</strong> It matters for church tax (8% or 9%) and for long-term care insurance in Saxony, where employees pay a larger share.",
        "<strong>Tick church tax if it applies.</strong> Church tax is due if you registered as Catholic or Protestant (or with another church that levies it) when you registered your address. Your payslip shows it as KiSt.",
        "<strong>Open More options if needed.</strong> Children lower long-term care insurance. Your health insurer's additional rate (Zusatzbeitrag) is on its website; the default is the official 2026 average of 2.9%.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows every deduction per year and per month, and a second table shows net pay at other salaries with the same settings.",
      ],
    },

    { h2: "2026 income tax rates", id: "rates" },
    {
      p: "German income tax is not charged in bands like UK or US tax. Instead, Section 32a of the Income Tax Act sets a formula for each zone of taxable income, so the rate on each extra euro rises smoothly through the middle zones.",
    },
    {
      table: {
        head: ["Taxable income (2026)", "How the tax is worked out", "Rate on the next euro"],
        num: [2],
        rows: [
          ["Up to €12,348", "No tax (basic allowance)", "0%"],
          ["€12,349 to €17,799", "(914.51 × y + 1,400) × y", "14% to about 24%"],
          ["€17,800 to €69,878", "(173.10 × z + 2,397) × z + 1,034.87", "about 24% to 42%"],
          ["€69,879 to €277,825", "0.42 × x - 11,135.63", "42%"],
          ["€277,826 and over", "0.45 × x - 19,470.38", "45%"],
        ],
        note: "x is taxable income rounded down to the euro; y is (x - 12,348) / 10,000; z is (x - 17,799) / 10,000. The tax is rounded down to the euro. Source: Section 32a EStG, version from 2026.",
      },
    },
    {
      p: "For example, a taxable income of €50,000 falls in the third zone: z = (50,000 - 17,799) / 10,000 = 3.2201, and the tax is €10,548.",
    },

    { h2: "2026 social insurance rates", id: "social" },
    {
      table: {
        head: ["Insurance", "Total rate", "You pay", "Charged on salary up to"],
        num: [1, 2, 3],
        rows: [
          ["Pension (Rentenversicherung)", "18.6%", "9.3%", "€101,400"],
          ["Unemployment (Arbeitslosenversicherung)", "2.6%", "1.3%", "€101,400"],
          ["Health (Krankenversicherung)", "14.6% + additional rate", "7.3% + half the additional rate", "€69,750"],
          ["Long-term care (Pflegeversicherung)", "3.6%", "1.8% (2.4% with no children)", "€69,750"],
        ],
        note: "Your employer pays the other half of each contribution, except the childless surcharge, which you pay alone. The average additional health rate for 2026 is 2.9%; your insurer's own rate can be higher or lower. In Saxony employees pay 2.3% of the 3.6% care rate.",
      },
    },
    {
      table: {
        head: ["Children", "Your care rate", "Your care rate in Saxony"],
        num: [1, 2],
        rows: [
          ["None", "2.4%", "2.9%"],
          ["1", "1.8%", "2.3%"],
          ["2", "1.55%", "2.05%"],
          ["3", "1.3%", "1.8%"],
          ["4", "1.05%", "1.55%"],
          ["5 or more", "0.8%", "1.3%"],
        ],
        note: "The childless surcharge of 0.6% applies from age 23. From the second to the fifth child, each child under 25 lowers the rate by 0.25%.",
      },
    },

    { h2: "How net salary is worked out", id: "formula" },
    {
      formula:
        "Net salary = Gross - Social insurance - Income tax - Solidarity surcharge - Church tax<br><br>Taxable income = Gross - €1,230 - €36 - Deductible insurance contributions<br>Solidarity surcharge = the lower of 5.5% × Income tax and 11.9% × (Income tax - €20,350)<br>Church tax = 8% or 9% × Income tax",
      where: [
        "Social insurance = your share of pension, unemployment, health and care contributions, each on salary up to its ceiling",
        "€1,230 = the employee lump sum for work expenses (Arbeitnehmer-Pauschbetrag); €36 = the special expenses lump sum",
        "Deductible contributions = your pension contribution, plus health (less 4%, because you are entitled to sick pay) and care contributions",
        "Income tax = the Section 32a formula above on taxable income",
      ],
    },
    {
      p: "Unemployment insurance can also be deducted, but only within a €1,900 limit for health, care and unemployment together. Health and care contributions alone are above that limit at most salaries, so in practice unemployment insurance adds nothing to the deduction.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "Lena earns €65,000 a year in Munich, is a Catholic church member, has two children and her health insurer charges the average 2.9% additional rate.",
    },
    {
      ul: [
        "Social insurance: pension €6,045.00, unemployment €845.00, health €5,687.50 and long-term care €1,007.50 (1.55% with two children), <strong>€13,585.00</strong> in total",
        "Deductible contributions: €12,512.50, so taxable income is €65,000 - €1,230 - €36 - €12,512.50 = <strong>€51,221</strong> (rounded down)",
        "Income tax: <strong>€10,979.00</strong>. That is below €20,350, so there is no solidarity surcharge",
        "Church tax: 8% in Bavaria = <strong>€878.32</strong>",
        "Net salary: <strong>€39,557.68</strong> a year, or <strong>€3,296.47</strong> a month; taxes and social insurance take 39.1%",
      ],
    },
    {
      p: "Her children lower only her care insurance here. Child allowances and child benefit (Kindergeld) are not included; see the assumptions below.",
    },

    { h2: "Net salary at common salaries", id: "table" },
    {
      p: "Berlin, no church tax, no children and the average 2.9% health additional rate, so the salaries can be compared on the same basis. Use the calculator for your own settings.",
    },
    {
      table: {
        head: ["Gross salary", "Social insurance", "Income tax", "Solidarity surcharge", "Net (year)", "Net (month)", "Effective rate"],
        num: [0, 1, 2, 3, 4, 5, 6],
        rows: [
          ["€25,000", "€5,438", "€1,254", "€0", "€18,309", "€1,526", "26.8%"],
          ["€30,000", "€6,525", "€2,252", "€0", "€21,223", "€1,769", "29.3%"],
          ["€40,000", "€8,700", "€4,413", "€0", "€26,887", "€2,241", "32.8%"],
          ["€50,000", "€10,875", "€6,796", "€0", "€32,329", "€2,694", "35.3%"],
          ["€60,000", "€13,050", "€9,399", "€0", "€37,551", "€3,129", "37.4%"],
          ["€70,000", "€15,197", "€12,233", "€0", "€42,570", "€3,547", "39.2%"],
          ["€80,000", "€16,257", "€15,708", "€0", "€48,035", "€4,003", "40%"],
          ["€100,000", "€18,377", "€23,262", "€347", "€58,014", "€4,835", "42%"],
          ["€120,000", "€18,526", "€31,607", "€1,340", "€68,528", "€5,711", "42.9%"],
          ["€150,000", "€18,526", "€44,207", "€2,431", "€84,836", "€7,070", "43.4%"],
          ["€200,000", "€18,526", "€65,207", "€3,586", "€112,681", "€9,390", "43.7%"],
        ],
        note: "2026, single employee, annual income tax. Rounded to the nearest euro. Above €101,400 social insurance stops rising, at €18,526 a year with these settings.",
      },
    },
    {
      p: "With church tax the €50,000 salary leaves €31,717.36 a year at 9% (church tax €611.64) or €31,785.32 at 8% in Bavaria or Baden-Wurttemberg, a difference of €67.96 a year.",
    },

    { h2: "The solidarity surcharge", id: "soli" },
    {
      p: "The solidarity surcharge (Solidaritatszuschlag, or soli) is 5.5% of income tax, but most employees pay none. For a single person in 2026 nothing is due while income tax is €20,350 a year or less. Above that, the surcharge is limited to 11.9% of the tax above €20,350, so it phases in gradually until it reaches the full 5.5%.",
    },
    {
      p: "With the default settings the surcharge starts at a gross salary between €92,300 and €92,400: at €92,400 the income tax is €20,367.00 and the surcharge €2.02. At €110,000 it is €839.78.",
    },

    { h2: "Church tax", id: "church" },
    {
      p: "Members of churches that levy church tax (Kirchensteuer), mainly the Catholic and Protestant churches, pay a percentage of their income tax on top: 8% in Bavaria and Baden-Wurttemberg and 9% in the other 14 states. Your employer deducts it with the wage tax, based on the religion recorded in your tax details. If you formally leave the church (at the registry office or local court, depending on the state), church tax stops.",
    },
    {
      p: "Some states cap church tax at a share of taxable income for high earners, and couples where only one partner is a member may pay a special church levy (besonderes Kirchgeld) instead. Neither is modeled here.",
    },

    { h2: "Assumptions and how payroll differs", id: "assumptions" },
    {
      ul: [
        "<strong>Annual income tax, tax class I.</strong> The calculator works out the income tax for the year for a single person, as in a tax assessment. Monthly payroll uses the wage tax procedure, which estimates deductions with an allowance (Vorsorgepauschale) worked out from your pay and standard contribution rates instead of your actual contributions, so a payslip can differ. Tax classes III, IV and V for married couples are not covered.",
        "<strong>No child allowances in the tax.</strong> Children change long-term care insurance only. Child benefit (Kindergeld) is not added, and child allowances, which can lower the solidarity surcharge and church tax, are not applied.",
        "<strong>Statutory health insurance.</strong> It assumes you are in the public system (GKV) with a right to sick pay. Above €77,400 a year you may be able to choose private insurance, which works differently.",
        "<strong>Full contributions.</strong> Pay of €2,000 a month or less falls in the transition band (Ubergangsbereich) with lower employee contributions, and minijobs have their own rules. Neither is modeled, so low salaries show contributions that are too high.",
        "<strong>Employment income only.</strong> No other income, no work expenses above the €1,230 lump sum and no other deductions. Higher costs, such as a long commute, lower your tax when you file a return.",
        "<strong>Age.</strong> The childless surcharge applies from age 23, and the calculator assumes you are at least 23 if you enter no children.",
      ],
    },
  ],
  sources: GERMANY_NET_SOURCES,
  faq: [
    {
      q: "How much is €50,000 gross after tax in Germany?",
      a: "For a single employee in 2026 with no church tax and no children, using the annual income tax, €50,000 leaves €32,329.00 a year, or €2,694.08 a month. Income tax is €6,796.00 and social insurance €10,875.00.",
    },
    {
      q: "What is the tax-free allowance in Germany in 2026?",
      a: "The basic allowance (Grundfreibetrag) is €12,348 of taxable income. Employees also get a €1,230 lump sum for work expenses and a €36 special expenses lump sum, and can deduct most of their social insurance contributions.",
    },
    {
      q: "Do I have to pay the solidarity surcharge?",
      a: "Only if your income tax is above €20,350 a year as a single person in 2026. With the default settings that means a gross salary above about €92,400. Above the threshold it phases in, up to 5.5% of the income tax.",
    },
    {
      q: "How much is church tax in Germany?",
      a: "8% of your income tax in Bavaria and Baden-Wurttemberg and 9% in every other state. On a €50,000 salary in Berlin that is €611.64 a year.",
    },
    {
      q: "How much social insurance do employees pay in 2026?",
      a: "9.3% for pension, 1.3% for unemployment, 7.3% plus half your insurer's additional rate for health, and 1.8% for long-term care (2.4% with no children). Health and care stop at €69,750 a year, pension and unemployment at €101,400.",
    },
    {
      q: "Why is my payslip different from the calculator?",
      a: "Payroll uses the monthly wage tax procedure for your tax class, which estimates your deductions with an allowance worked out from your pay and standard contribution rates, and it may use a different additional health rate. The calculator works out the annual income tax for tax class I. Any difference in income tax is settled when you file a tax return.",
    },
    {
      q: "Does the calculator cover tax classes III, IV and V?",
      a: "No. It covers single employees (tax class I) only. Married couples are taxed jointly by splitting, and the tax class only changes how much is withheld each month, not the final tax for the year.",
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
