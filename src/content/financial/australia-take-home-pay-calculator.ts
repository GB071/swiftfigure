// Written for Australian readers on 2026-12-10, income year 2026-27. Every
// figure comes from tools/figures/australia-take-home-pay-calculator.mts; the
// rates and thresholds and their ato.gov.au sources are in src/formulas/au-tax.ts.
import type { ToolContent } from "@/site/types";
import { AU_TAX_SOURCES } from "@/formulas/au-tax";

const content: ToolContent = {
  h1: "Australia Take-Home Pay Calculator",
  intro: "Work out your Australian salary after income tax and the Medicare levy for the 2026-27 income year, plus the super your employer pays.",
  title: "Australia Take-Home Pay Calculator 2026-27 - Salary After Tax",
  description:
    "Free Australian take-home pay calculator for 2026-27. See your salary after income tax and Medicare levy, per year, month, fortnight and week.",
  keywords:
    "australia take home pay calculator, salary after tax australia, australian tax calculator 2026-27, pay calculator australia, fortnightly pay calculator, medicare levy calculator, super guarantee calculator",
  features:
    "2026-27 Australian resident tax rates with the new 15% rate, low income tax offset, Medicare levy with the low-income reduction, optional Medicare levy surcharge, salary with or without super, 12% super guarantee, yearly, monthly, fortnightly and weekly figures, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your salary", text: "Type your yearly salary before tax. By default this is the salary without super, as most contracts quote it." },
    { name: "Say whether it includes super", text: "Open More options and choose 'includes super' if your figure is a total package with super inside it." },
    { name: "Add the surcharge if it applies", text: "Tick the Medicare levy surcharge box if you earn over the threshold and have no private hospital cover." },
    { name: "Read the results", text: "See take-home pay per month, year, fortnight and week, your tax, the super your employer pays, and your effective and marginal rates." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a salary and the calculator shows what reaches your bank account after income tax and the Medicare levy, using the resident rates for the <strong>2026-27 income year</strong> (1 July 2026 to 30 June 2027). With the default inputs, an <strong>A$80,000</strong> salary leaves <strong>A$63,880.00</strong> a year, which is <strong>A$5,323.33</strong> a month or <strong>A$2,456.92</strong> a fortnight.",
    },
    {
      p: "On that A$80,000, income tax is A$14,520.00 and the Medicare levy A$1,600.00. Together they take 20.2% of the salary (the effective rate), while each extra dollar you earn loses 32 cents to them (the marginal rate: 30% tax plus 2% Medicare levy). Your employer also pays A$9,600.00 into your super fund, on top of the salary.",
    },
    {
      p: "The figures are an estimate for an Australian resident for tax purposes who claims the tax-free threshold from one employer. See <a href=\"#assumptions\">the assumptions</a> below for what is left out.",
    },
    {
      takeaways: [
        "The first A$18,200 of taxable income is tax free for residents.",
        "From 1 July 2026 the rate on income between A$18,201 and A$45,000 falls from 16% to 15%.",
        "The low income tax offset of up to A$700 means most people pay no income tax below about A$22,867.",
        "The Medicare levy is 2% of taxable income, reduced for low incomes.",
        "Employers pay 12% super on top of salary; it is not taken out of your take-home pay.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly salary.</strong> Use the amount before tax. If you only know a fortnightly or weekly figure, multiply by 26 or 52.",
        "<strong>Check how super is quoted.</strong> Most job ads say something like 'A$80,000 plus super'. That is the default here. If your figure is a total package (for example 'A$100,000 including super'), open More options and choose 'includes super'.",
        "<strong>Add the Medicare levy surcharge if it applies.</strong> It is an extra charge for people on higher incomes who do not hold private hospital cover. Leave it off if you have cover or earn A$105,000 or less as a single.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows salary, tax, Medicare levy, take-home pay and employer super per year, month, fortnight and week.",
      ],
    },

    { h2: "2026-27 resident tax rates", id: "rates" },
    {
      table: {
        head: ["Taxable income", "Tax on this income"],
        rows: [
          ["A$0 to A$18,200", "Nil"],
          ["A$18,201 to A$45,000", "15c for each A$1 over A$18,200"],
          ["A$45,001 to A$135,000", "A$4,020 plus 30c for each A$1 over A$45,000"],
          ["A$135,001 to A$190,000", "A$31,020 plus 37c for each A$1 over A$135,000"],
          ["A$190,001 and over", "A$51,370 plus 45c for each A$1 over A$190,000"],
        ],
        note: "Australian resident rates for 2026-27 from the ATO. They do not include the 2% Medicare levy. In 2025-26 the second rate was 16%; under current law it falls again to 14% from 1 July 2027.",
      },
    },
    {
      table: {
        head: ["Item", "Rule for 2026-27"],
        rows: [
          ["Low income tax offset", "A$700 up to A$37,500; reduced by 5c per A$1 to A$325 at A$45,000; then by 1.5c per A$1, nil from A$66,667"],
          ["Medicare levy", "2% of taxable income; none at or below A$28,011, reduced up to A$35,013 (singles)"],
          ["Medicare levy surcharge (singles, no hospital cover)", "0% to A$105,000; 1% to A$123,000; 1.25% to A$164,000; 1.5% above"],
          ["Super guarantee", "12% of salary, paid by the employer on top"],
        ],
        note: "The Medicare levy low-income thresholds are the 2025-26 figures, the latest the ATO had published when this page was checked (10 December 2026). The offset cannot reduce your tax below zero and does not reduce the Medicare levy.",
      },
    },

    { h2: "How take-home pay is worked out", id: "formula" },
    {
      formula:
        "Take-home = Salary - Income tax - Medicare levy - Surcharge<br><br>Income tax = tax on salary from the rate table - Low income tax offset (not below zero)<br>Medicare levy = 2% × salary (10% of income above A$28,011 in the reduction range)<br>Employer super = 12% × salary",
      where: [
        "Salary = your yearly salary before tax, excluding super",
        "If you enter a package that includes super, salary = package ÷ 1.12",
        "Surcharge = surcharge rate × salary, only if you tick the box",
      ],
    },
    {
      p: "The effective rate is income tax plus Medicare levy (and surcharge) divided by salary. The marginal rate is what they take from the next dollar of salary. It is highest relative to the bracket rate where the offset is being withdrawn: between A$37,500 and A$45,000 the 15% rate becomes 22% with the 5c offset withdrawal and the Medicare levy, and between A$45,000 and A$66,667 the 30% rate becomes 33.5%.",
    },

    { h2: "Worked example: a package that includes super", id: "example" },
    {
      p: "Mia is offered a job at A$100,000 including super. Part of that figure is the 12% her employer pays into super, so her salary is less than A$100,000.",
    },
    {
      ul: [
        "Salary: A$100,000 ÷ 1.12 = <strong>A$89,285.71</strong>, and super is 12% of that, <strong>A$10,714.29</strong>",
        "Income tax: A$4,020 + 30% × (A$89,285.71 - A$45,000) = <strong>A$17,305.71</strong> (no low income tax offset at this income)",
        "Medicare levy: 2% × A$89,285.71 = <strong>A$1,785.71</strong>",
        "Take-home pay: <strong>A$70,194.29</strong> a year, <strong>A$5,849.52</strong> a month or <strong>A$2,699.78</strong> a fortnight",
      ],
    },
    {
      p: "If the offer had been A$100,000 plus super, her take-home pay would be A$77,480.00 a year and her employer would pay A$12,000.00 into super, so it is worth checking which way a salary is quoted.",
    },
    {
      p: "At a lower salary the offset matters. On A$40,000, tax from the rate table is A$3,270.00, the offset is A$575.00, so income tax is A$2,695.00. With a Medicare levy of A$800.00, take-home pay is A$36,505.00 a year, or A$1,404.04 a fortnight.",
    },

    { h2: "Take-home pay at common salaries", id: "table" },
    {
      p: "Salary excluding super, no Medicare levy surcharge. Enter your own salary in the calculator for exact figures in cents.",
    },
    {
      table: {
        head: ["Salary", "Income tax", "Medicare levy", "Take-home (year)", "Take-home (month)", "Take-home (fortnight)", "Employer super"],
        num: [0, 1, 2, 3, 4, 5, 6],
        rows: [
          ["A$30,000", "A$1,070", "A$199", "A$28,731", "A$2,394", "A$1,105", "A$3,600"],
          ["A$45,000", "A$3,695", "A$900", "A$40,405", "A$3,367", "A$1,554", "A$5,400"],
          ["A$60,000", "A$8,420", "A$1,200", "A$50,380", "A$4,198", "A$1,938", "A$7,200"],
          ["A$80,000", "A$14,520", "A$1,600", "A$63,880", "A$5,323", "A$2,457", "A$9,600"],
          ["A$100,000", "A$20,520", "A$2,000", "A$77,480", "A$6,457", "A$2,980", "A$12,000"],
          ["A$120,000", "A$26,520", "A$2,400", "A$91,080", "A$7,590", "A$3,503", "A$14,400"],
          ["A$150,000", "A$36,570", "A$3,000", "A$110,430", "A$9,203", "A$4,247", "A$18,000"],
          ["A$200,000", "A$55,870", "A$4,000", "A$140,130", "A$11,678", "A$5,390", "A$24,000"],
          ["A$250,000", "A$78,370", "A$5,000", "A$166,630", "A$13,886", "A$6,409", "A$30,000"],
        ],
        note: "2026-27 resident rates, tax-free threshold claimed, income tax after the low income tax offset. Rounded to the nearest dollar.",
      },
    },
    {
      p: "This page has no chart over time: take-home pay is worked out for a single income year, so there is no year-by-year series to plot. The table above compares salaries instead.",
    },

    { h2: "The Medicare levy surcharge", id: "surcharge" },
    {
      p: "If you do not hold an appropriate level of private hospital cover and your income for surcharge purposes is above A$105,000 as a single, you pay the surcharge on top of the Medicare levy. It is charged on your whole income, not just the part above the threshold, so crossing a threshold by one dollar adds the full amount.",
    },
    {
      ul: [
        "A$110,000 (1%): surcharge <strong>A$1,100.00</strong>, take-home A$83,180.00 instead of A$84,280.00",
        "A$130,000 (1.25%): surcharge <strong>A$1,625.00</strong>, take-home A$96,255.00 instead of A$97,880.00",
        "A$170,000 (1.5%): surcharge <strong>A$2,550.00</strong>, take-home A$120,080.00 instead of A$122,630.00",
      ],
    },
    {
      p: "Income for surcharge purposes can include more than salary, such as reportable fringe benefits and salary sacrificed super. The calculator uses salary only. Family thresholds are higher and are not modeled.",
    },

    { h2: "Assumptions and what is left out", id: "assumptions" },
    {
      ul: [
        "<strong>Resident for tax purposes.</strong> Foreign resident and working holiday maker rates are different and are not included.",
        "<strong>One job, tax-free threshold claimed.</strong> A second job without the threshold has more tax withheld during the year, though the total settles at tax time.",
        "<strong>Annual calculation.</strong> Payslips use the ATO's pay-as-you-go withholding tables, which round each pay. Your tax return works out the final figure, which this calculator estimates.",
        "<strong>Study loans not included.</strong> HELP and other study and training loan repayments are not deducted. If you have one, your take-home pay will be lower above the repayment threshold.",
        "<strong>Single, no dependants.</strong> Family Medicare levy thresholds, the seniors and pensioners tax offset, deductions and other income are not modeled.",
        "<strong>Super cap.</strong> Employers only have to pay super on salary up to the maximum contribution base, A$270,830 for 2026-27, so above that the super shown is capped.",
      ],
    },
  ],
  sources: AU_TAX_SOURCES,
  faq: [
    {
      q: "How much is A$80,000 after tax in Australia?",
      a: "For a resident in 2026-27, A$80,000 leaves A$63,880.00 a year after A$14,520.00 of income tax and a A$1,600.00 Medicare levy. That is A$5,323.33 a month, A$2,456.92 a fortnight or A$1,228.46 a week. Your employer also pays A$9,600.00 of super.",
    },
    {
      q: "What changed in the 2026-27 tax rates?",
      a: "The rate on taxable income between A$18,201 and A$45,000 fell from 16% to 15% from 1 July 2026. The other rates (30%, 37% and 45%) and thresholds stayed the same. Under current law the 15% rate falls to 14% from 1 July 2027.",
    },
    {
      q: "Is super taken out of my take-home pay?",
      a: "No. The 12% super guarantee is paid by your employer on top of your salary, unless your pay is quoted as a package that includes super. In that case your salary is the package divided by 1.12.",
    },
    {
      q: "What is the low income tax offset?",
      a: "A reduction in income tax of up to A$700 for incomes up to A$37,500, phasing out completely at A$66,667. It is applied when you lodge your tax return and cannot reduce your tax below zero or reduce the Medicare levy.",
    },
    {
      q: "Do I have to pay the Medicare levy?",
      a: "Most residents pay 2% of their taxable income. Singles pay none at or below A$28,011 and a reduced amount up to A$35,013 (2025-26 thresholds, the latest published). Some people are exempt, for example certain foreign residents and visitors.",
    },
    {
      q: "What is my marginal tax rate?",
      a: "It is the share of your next dollar taken by income tax and the Medicare levy. On A$80,000 it is 32% (30% plus 2%). Between A$45,000 and A$66,667 it is 33.5% because the low income tax offset is being withdrawn, and above A$190,000 it is 47%.",
    },
    {
      q: "Why is my payslip different from the calculator?",
      a: "Payslips use the ATO's withholding tables for each pay period, which round amounts and spread the low income tax offset differently. The calculator works out the full-year tax your return should show. HELP repayments, salary sacrifice and a second job also change what you see.",
    },
  ],
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/paycheck-calculator",
    "business/salary-calculator",
    "business/pay-raise-calculator",
    "financial/retirement-calculator",
  ],
};

export default content;
