// Written for Australian readers on 2026-12-10, income year 2026-27. Every
// figure comes from tools/figures/australia-take-home-pay-calculator.mts; the
// rates and thresholds and their ato.gov.au sources are in src/formulas/au-tax.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { AU_TAX_SOURCES } from "@/formulas/au-tax";

const content: ToolContent = {
  h1: "Australia Take-Home Pay Calculator",
  intro: "Work out your Australian salary after income tax and the Medicare levy for the {year} income year, plus the super your employer pays.",
  title: "Australia Take-Home Pay Calculator {year} - Salary After Tax",
  description:
    "Free Australian take-home pay calculator for {year}. See your salary after income tax and Medicare levy, per year, month, fortnight and week.",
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
      lead: "Enter a salary and the calculator shows what reaches your bank account after income tax and the Medicare levy, using the resident rates for the <strong>2026-27 income year</strong> (1 July 2026 to 30 June 2027). With the default inputs, an <strong>$80,000</strong> salary leaves <strong>$63,880.00</strong> a year, which is <strong>$5,323.33</strong> a month or <strong>$2,456.92</strong> a fortnight.",
    },
    {
      p: "On that $80,000, income tax is $14,520.00 and the Medicare levy $1,600.00. Together they take 20.2% of the salary (the effective rate), while each extra dollar you earn loses 32 cents to them (the marginal rate: 30% tax plus 2% Medicare levy). Your employer also pays $9,600.00 into your super fund, on top of the salary.",
    },
    {
      p: "The figures are an estimate for an Australian resident for tax purposes who claims the tax-free threshold from one employer. All amounts are in Australian dollars. See <a href=\"#assumptions\">the assumptions</a> below for what is left out.",
    },
    {
      takeaways: [
        "The first $18,200 of taxable income is tax free for residents.",
        "From 1 July 2026 the rate on income between $18,201 and $45,000 falls from 16% to 15%.",
        "The low income tax offset of up to $700 means most people pay no income tax below about $22,867.",
        "The Medicare levy is 2% of taxable income, reduced for low incomes.",
        "Employers pay 12% super on top of salary; it is not taken out of your take-home pay.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly salary.</strong> Use the amount before tax. If you only know a fortnightly or weekly figure, multiply by 26 or 52.",
        "<strong>Check how super is quoted.</strong> Most job ads say something like '$80,000 plus super'. That is the default here. If your figure is a total package (for example '$100,000 including super'), open More options and choose 'includes super'.",
        "<strong>Add the Medicare levy surcharge if it applies.</strong> It is an extra charge for people on higher incomes who do not hold private hospital cover. Leave it off if you have cover or earn $105,000 or less as a single.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows salary, tax, Medicare levy, take-home pay and employer super per year, month, fortnight and week.",
      ],
    },

    { h2: "2026-27 resident tax rates", id: "rates" },
    {
      table: {
        head: ["Taxable income", "Tax on this income"],
        rows: [
          ["$0 to $18,200", "Nil"],
          ["$18,201 to $45,000", "15c for each $1 over $18,200"],
          ["$45,001 to $135,000", "$4,020 plus 30c for each $1 over $45,000"],
          ["$135,001 to $190,000", "$31,020 plus 37c for each $1 over $135,000"],
          ["$190,001 and over", "$51,370 plus 45c for each $1 over $190,000"],
        ],
        note: "Australian resident rates for 2026-27 from the ATO. They do not include the 2% Medicare levy. In 2025-26 the second rate was 16%; under current law it falls again to 14% from 1 July 2027.",
      },
    },
    {
      table: {
        head: ["Item", "Rule for 2026-27"],
        rows: [
          ["Low income tax offset", "$700 up to $37,500; reduced by 5c per $1 to $325 at $45,000; then by 1.5c per $1, nil from $66,667"],
          ["Medicare levy", "2% of taxable income; none at or below $28,011, reduced up to $35,013 (singles)"],
          ["Medicare levy surcharge (singles, no hospital cover)", "0% to $105,000; 1% to $123,000; 1.25% to $164,000; 1.5% above"],
          ["Super guarantee", "12% of salary, paid by the employer on top"],
        ],
        note: "The Medicare levy low-income thresholds are the 2025-26 figures, the latest the ATO had published when this page was checked (10 December 2026). The offset cannot reduce your tax below zero and does not reduce the Medicare levy.",
      },
    },

    { h2: "How take-home pay is worked out", id: "formula" },
    {
      formula:
        "Take-home = Salary - Income tax - Medicare levy - Surcharge<br><br>Income tax = tax on salary from the rate table - Low income tax offset (not below zero)<br>Medicare levy = 2% × salary (10% of income above $28,011 in the reduction range)<br>Employer super = 12% × salary",
      where: [
        "Salary = your yearly salary before tax, excluding super",
        "If you enter a package that includes super, salary = package ÷ 1.12",
        "Surcharge = surcharge rate × salary, only if you tick the box",
      ],
    },
    {
      p: "The effective rate is income tax plus Medicare levy (and surcharge) divided by salary. The marginal rate is what they take from the next dollar of salary. It is highest relative to the bracket rate where the Medicare levy is being phased in: between $28,011 and $35,013 the levy takes 10c of each extra dollar, so the 15% rate becomes 25%. Where the offset is being withdrawn it is also raised: between $37,500 and $45,000 the 15% rate becomes 22% with the 5c offset withdrawal and the Medicare levy, and between $45,000 and $66,667 the 30% rate becomes 33.5%.",
    },

    { h2: "Worked example: a package that includes super", id: "example" },
    {
      p: "Mia is offered a job at $100,000 including super. Part of that figure is the 12% her employer pays into super, so her salary is less than $100,000.",
    },
    {
      ul: [
        "Salary: $100,000 ÷ 1.12 = <strong>$89,285.71</strong>, and super is 12% of that, <strong>$10,714.29</strong>",
        "Income tax: $4,020 + 30% × ($89,285.71 - $45,000) = <strong>$17,305.71</strong> (no low income tax offset at this income)",
        "Medicare levy: 2% × $89,285.71 = <strong>$1,785.71</strong>",
        "Take-home pay: <strong>$70,194.29</strong> a year, <strong>$5,849.52</strong> a month or <strong>$2,699.78</strong> a fortnight",
      ],
    },
    {
      p: "If the offer had been $100,000 plus super, her take-home pay would be $77,480.00 a year and her employer would pay $12,000.00 into super, so it is worth checking which way a salary is quoted.",
    },
    {
      p: "At a lower salary the offset matters. On $40,000, tax from the rate table is $3,270.00, the offset is $575.00, so income tax is $2,695.00. With a Medicare levy of $800.00, take-home pay is $36,505.00 a year, or $1,404.04 a fortnight.",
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
          ["$30,000", "$1,070", "$199", "$28,731", "$2,394", "$1,105", "$3,600"],
          ["$45,000", "$3,695", "$900", "$40,405", "$3,367", "$1,554", "$5,400"],
          ["$60,000", "$8,420", "$1,200", "$50,380", "$4,198", "$1,938", "$7,200"],
          ["$80,000", "$14,520", "$1,600", "$63,880", "$5,323", "$2,457", "$9,600"],
          ["$100,000", "$20,520", "$2,000", "$77,480", "$6,457", "$2,980", "$12,000"],
          ["$120,000", "$26,520", "$2,400", "$91,080", "$7,590", "$3,503", "$14,400"],
          ["$150,000", "$36,570", "$3,000", "$110,430", "$9,203", "$4,247", "$18,000"],
          ["$200,000", "$55,870", "$4,000", "$140,130", "$11,678", "$5,390", "$24,000"],
          ["$250,000", "$78,370", "$5,000", "$166,630", "$13,886", "$6,409", "$30,000"],
        ],
        note: "2026-27 resident rates, tax-free threshold claimed, income tax after the low income tax offset. Rounded to the nearest dollar.",
      },
    },
    {
      p: "This page has no chart over time: take-home pay is worked out for a single income year, so there is no year-by-year series to plot. The table above compares salaries instead.",
    },

    { h2: "The Medicare levy surcharge", id: "surcharge" },
    {
      p: "If you do not hold an appropriate level of private hospital cover and your income for surcharge purposes is above $105,000 as a single, you pay the surcharge on top of the Medicare levy. It is charged on your whole income, not just the part above the threshold, so crossing a threshold by one dollar adds the full amount.",
    },
    {
      ul: [
        "$110,000 (1%): surcharge <strong>$1,100.00</strong>, take-home $83,180.00 instead of $84,280.00",
        "$130,000 (1.25%): surcharge <strong>$1,625.00</strong>, take-home $96,255.00 instead of $97,880.00",
        "$170,000 (1.5%): surcharge <strong>$2,550.00</strong>, take-home $120,080.00 instead of $122,630.00",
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
        "<strong>Super cap.</strong> Employers only have to pay super on salary up to the maximum contribution base, $270,830 for 2026-27, so above that the super shown is capped.",
      ],
    },
  ],
  sources: AU_TAX_SOURCES,
  faq: [
    {
      q: "How much is $80,000 after tax in Australia?",
      a: "For a resident in 2026-27, $80,000 leaves $63,880.00 a year after $14,520.00 of income tax and a $1,600.00 Medicare levy. That is $5,323.33 a month, $2,456.92 a fortnight or $1,228.46 a week. Your employer also pays $9,600.00 of super.",
    },
    {
      q: "What changed in the 2026-27 tax rates?",
      a: "The rate on taxable income between $18,201 and $45,000 fell from 16% to 15% from 1 July 2026. The other rates (30%, 37% and 45%) and thresholds stayed the same. Under current law the 15% rate falls to 14% from 1 July 2027.",
    },
    {
      q: "Is super taken out of my take-home pay?",
      a: "No. The 12% super guarantee is paid by your employer on top of your salary, unless your pay is quoted as a package that includes super. In that case your salary is the package divided by 1.12.",
    },
    {
      q: "What is the low income tax offset?",
      a: "A reduction in income tax of up to $700 for incomes up to $37,500, phasing out completely at $66,667. It is applied when you lodge your tax return and cannot reduce your tax below zero or reduce the Medicare levy.",
    },
    {
      q: "Do I have to pay the Medicare levy?",
      a: "Most residents pay 2% of their taxable income. Singles pay none at or below $28,011 and a reduced amount up to $35,013 (2025-26 thresholds, the latest published). Some people are exempt, for example certain foreign residents and visitors.",
    },
    {
      q: "What is my marginal tax rate?",
      a: "It is the share of your next dollar taken by income tax and the Medicare levy. On $80,000 it is 32% (30% plus 2%). Between $45,000 and $66,667 it is 33.5% because the low income tax offset is being withdrawn, and above $190,000 it is 47%.",
    },
    {
      q: "Why is my payslip different from the calculator?",
      a: "Payslips use the ATO's withholding tables for each pay period, which round amounts and spread the low income tax offset differently. The calculator works out the full-year tax your return should show. HELP repayments, salary sacrifice and a second job also change what you see.",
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
