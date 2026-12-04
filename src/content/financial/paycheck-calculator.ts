// Written for US readers on 2026-11-30; updated to tax year 2027 on 2026-12-04. Every figure comes from
// tools/figures/paycheck-calculator.mts; official parameters and their sources
// are in src/formulas/us-tax.ts.
import type { ToolContent } from "@/site/types";
import { US_TAX_SOURCES } from "@/formulas/us-tax";

const content: ToolContent = {
  h1: "Paycheck Calculator",
  intro: "Estimate your US take-home pay per paycheck and per year after federal income tax, Social Security, Medicare, 401(k) and state tax.",
  title: "Paycheck Calculator 2027 - US Take-Home Pay After Taxes",
  description:
    "Free 2027 US paycheck calculator. Enter a salary or hourly wage to see federal tax, Social Security, Medicare, 401(k) and take-home pay.",
  keywords:
    "paycheck calculator, take home pay calculator, salary after tax calculator, net pay calculator, hourly paycheck calculator, 2027 tax brackets, biweekly paycheck calculator, FICA calculator",
  features:
    "2027 federal brackets and standard deductions, single, married filing jointly and head of household, Social Security wage base, Additional Medicare Tax, 401(k) and Section 125 pre-tax deductions, flat state tax estimate, weekly to annual pay periods, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your pay", text: "Choose Annual salary or Hourly. For hourly pay, enter your rate and the hours you work in a typical week." },
    { name: "Pick your pay frequency and filing status", text: "Choose how often you are paid and whether you file as single, married filing jointly or head of household." },
    { name: "Add your 401(k) contribution", text: "Enter the percentage of gross pay you put into a 401(k) or 403(b), and your age band so the right contribution limit applies." },
    { name: "Add other pre-tax deductions", text: "Enter health, dental or vision premiums and HSA or FSA contributions taken from each paycheck before tax." },
    { name: "Enter a state and local tax rate", text: "Type one flat percentage as an estimate of your state and local income tax, or 0 if your state has none." },
    { name: "Read your take-home pay", text: "The result shows net pay per paycheck and a line-by-line breakdown per paycheck and per year, with your effective and marginal tax rates." },
  ],
  body: [
    { h2: "What this paycheck calculator shows", id: "what" },
    {
      lead: "Enter your salary or hourly wage and the calculator estimates what reaches your bank account after federal income tax, Social Security, Medicare, retirement contributions and state tax. With the default inputs, a single filer earning <strong>$75,000</strong> a year, paid every two weeks, putting 5% into a 401(k) and paying an estimated 4% state tax, takes home about <strong>$2,157.62</strong> per paycheck, or <strong>$56,098.00</strong> a year.",
    },
    {
      p: "The calculator uses the federal rules for the <strong>2027 tax year</strong>: the 2027 income tax brackets and standard deductions published by the IRS, the 2027 Social Security wage base of $192,300 and the Medicare rates. It is an estimate of the tax on a full year's pay, spread evenly over your paychecks. Your employer's actual withholding follows your Form W-4 and the IRS withholding tables, so individual paychecks can differ by a few dollars, and your final tax bill is settled when you file your return.",
    },
    {
      takeaways: [
        "Gross pay minus pre-tax deductions, minus the standard deduction, is your federal taxable income.",
        "Federal income tax is charged in bands: only the income inside each bracket is taxed at that bracket's rate.",
        "Social Security is 6.2% of wages up to $192,300 in 2027; Medicare is 1.45% of all wages, plus 0.9% on wages over $200,000.",
        "401(k) and 403(b) contributions lower federal income tax but not Social Security or Medicare.",
        "Section 125 deductions such as health premiums lower income tax and Social Security and Medicare.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your pay.</strong> Use your annual salary before tax, or switch to Hourly and enter your rate and usual weekly hours. Hourly pay is converted to a year as rate x hours x 52 weeks, so $22 an hour for 40 hours is $45,760 a year.",
        "<strong>Choose your pay frequency.</strong> Weekly (52 paychecks), every two weeks (26), twice a month (24), monthly (12) or annually. The year's totals do not change; only the size of each paycheck does.",
        "<strong>Choose your filing status.</strong> Single, married filing jointly or head of household. This sets the standard deduction and the bracket thresholds.",
        "<strong>Enter your 401(k) or 403(b) percentage</strong> and your age band. Contributions above the 2027 limit for your age are capped, and a notice tells you when that happens.",
        "<strong>Enter other pre-tax deductions per paycheck.</strong> Health, dental and vision premiums and HSA or FSA contributions run through a cafeteria plan come out before tax.",
        "<strong>Enter a state and local tax rate.</strong> A single flat percentage of your taxable wages. Use 0 if you live in a state without an income tax.",
      ],
    },

    { h2: "How take-home pay is calculated", id: "formula" },
    {
      formula:
        "Federal taxable income = Gross - 401(k) - Section 125 deductions - Standard deduction<br><br>FICA wages = Gross - Section 125 deductions<br><br>Net pay = Gross - 401(k) - Section 125 - Federal tax - Social Security - Medicare - State tax",
      where: [
        "Federal tax = the 2027 brackets applied to federal taxable income",
        "Social Security = 6.2% x FICA wages, up to $192,300 of wages",
        "Medicare = 1.45% x FICA wages, plus 0.9% x FICA wages above $200,000",
        "State tax = your flat rate x (Gross - 401(k) - Section 125 deductions)",
      ],
    },
    {
      p: "Everything is worked out on a full year and then divided by the number of paychecks. That gives a steady paycheck all year. In practice, if you earn more than the Social Security wage base, your employer stops withholding Social Security once your year-to-date pay passes $192,300, so your last paychecks of the year are larger; the calculator spreads that saving evenly instead.",
    },

    { h2: "2027 federal tax brackets and standard deductions", id: "brackets" },
    {
      p: "The 2025 tax law known as the One Big Beautiful Bill Act made the seven tax rates introduced in 2018 permanent and raised the standard deduction. The IRS figures for 2027, from Revenue Procedure 2026-35, are below. The thresholds apply to taxable income, which is income after the standard deduction.",
    },
    {
      table: {
        head: ["Rate", "Single", "Married filing jointly", "Head of household"],
        num: [0],
        rows: [
          ["10%", "$0 to $12,800", "$0 to $25,600", "$0 to $18,250"],
          ["12%", "$12,800 to $52,025", "$25,600 to $104,050", "$18,250 to $69,650"],
          ["22%", "$52,025 to $109,125", "$104,050 to $218,250", "$69,650 to $109,100"],
          ["24%", "$109,125 to $208,325", "$218,250 to $416,650", "$109,100 to $208,300"],
          ["32%", "$208,325 to $264,550", "$416,650 to $529,100", "$208,300 to $264,550"],
          ["35%", "$264,550 to $661,375", "$529,100 to $793,650", "$264,550 to $661,350"],
          ["37%", "Over $661,375", "Over $793,650", "Over $661,350"],
        ],
        note: "Standard deduction for 2027: $16,600 single, $33,200 married filing jointly, $24,925 head of household. Source: IRS Rev. Proc. 2026-35.",
      },
    },
    {
      callout:
        "<strong>Moving into a higher bracket does not reduce your take-home pay.</strong> Only the dollars above a threshold are taxed at the higher rate. A single filer with $58,900 of taxable income pays 10% on the first $12,800, 12% on the next $39,225 and 22% on the remaining $6,875: $7,499.50 in total, an average of about 13% of taxable income even though the top bracket is 22%.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "A single filer earns $60,000 a year, paid every two weeks. They contribute 6% to a 401(k), pay $100 per paycheck in health premiums through a cafeteria plan, and estimate state and local tax at 5%.",
    },
    {
      ul: [
        "Gross pay: $60,000 a year, or <strong>$2,307.69</strong> per paycheck",
        "401(k): 6% x $60,000 = <strong>$3,600</strong> a year",
        "Health premiums: $100 x 26 = <strong>$2,600</strong> a year",
        "FICA wages: $60,000 - $2,600 = $57,400. Social Security: 6.2% = <strong>$3,558.80</strong>. Medicare: 1.45% = <strong>$832.30</strong>",
        "Federal taxable income: $60,000 - $3,600 - $2,600 - $16,600 = <strong>$37,200</strong>",
        "Federal income tax: 10% x $12,800 + 12% x $24,400 = <strong>$4,208</strong>",
        "State and local: 5% x $53,800 = <strong>$2,690</strong>",
        "Take-home pay: <strong>$42,510.90</strong> a year, or <strong>$1,635.03</strong> per paycheck",
      ],
    },
    {
      p: "Total taxes come to 18.82% of gross pay, the effective tax rate. The marginal rate on a raise would be 24.65%: the 12% federal bracket, 7.65% for Social Security and Medicare, and the 5% state rate.",
    },

    { h2: "Take-home pay at common salaries", id: "table" },
    {
      p: "Federal tax and FICA only, with no 401(k), no other deductions and no state tax, so you can add your own state's tax on top. Paid every two weeks.",
    },
    {
      table: {
        head: ["Salary", "Single: federal tax", "Single: take-home per paycheck", "Married jointly: federal tax", "Married jointly: take-home per paycheck"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["$30,000", "$1,352.00", "$1,013.58", "$0.00", "$1,065.58"],
          ["$50,000", "$3,752.00", "$1,631.65", "$1,680.00", "$1,711.35"],
          ["$75,000", "$7,389.50", "$2,379.73", "$4,504.00", "$2,490.71"],
          ["$100,000", "$12,889.50", "$3,056.17", "$7,504.00", "$3,263.31"],
          ["$150,000", "$24,375.00", "$4,390.38", "$14,779.00", "$4,759.46"],
          ["$200,000", "$36,375.00", "$5,723.17", "$25,779.00", "$6,130.71"],
          ["$300,000", "$66,946.50", "$8,303.11", "$48,750.00", "$9,002.98"],
        ],
        note: "Tax year 2027, standard deduction, 26 paychecks a year. Federal tax is per year. Married jointly assumes one earner with this salary.",
      },
    },
    {
      p: "Filing status makes a large difference at the same salary. On $90,000 paid monthly with nothing else deducted, federal income tax is $10,689.50 a year for a single filer, $7,444 for a head of household and $6,304 for a married couple filing jointly, giving monthly take-home pay of $6,035.46, $6,305.92 and $6,400.92.",
    },

    { h2: "Social Security, Medicare and the Additional Medicare Tax", id: "fica" },
    {
      p: "Social Security and Medicare together are called FICA taxes. Your employer pays a matching amount on top of your salary, but only your share comes out of your paycheck.",
    },
    {
      table: {
        head: ["Wages", "Social Security", "Medicare", "Additional Medicare", "Total FICA"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["$192,300", "$11,922.60", "$2,788.35", "$0.00", "$14,710.95"],
          ["$200,000", "$11,922.60", "$2,900.00", "$0.00", "$14,822.60"],
          ["$250,000", "$11,922.60", "$3,625.00", "$450.00", "$15,997.60"],
          ["$400,000", "$11,922.60", "$5,800.00", "$1,800.00", "$19,522.60"],
        ],
        note: "Employee share, 2027. Social Security stops at the $192,300 wage base; the 0.9% Additional Medicare Tax applies to wages over $200,000.",
      },
    },
    {
      p: "Employers must withhold the 0.9% Additional Medicare Tax on wages over $200,000 whatever your filing status, and the calculator does the same. The tax you finally owe uses thresholds that depend on filing status: $250,000 for married couples filing jointly, $125,000 for married filing separately and $200,000 for everyone else. A married couple with one $250,000 salary has $450 withheld but owes no Additional Medicare Tax, and gets it back as a credit when they file.",
    },

    { h2: "How 401(k) and pre-tax deductions change your paycheck", id: "pretax" },
    {
      p: "A traditional 401(k) or 403(b) contribution comes out of your pay before federal income tax, so each dollar you save costs you less than a dollar of take-home pay. It does not reduce Social Security or Medicare. A single filer on $75,000 who raises their contribution from 0% to 10% saves $7,500 a year, yet take-home pay falls by only $5,962.50, because federal income tax drops by $1,537.50.",
    },
    {
      p: "Health, dental and vision premiums, HSA contributions and FSA contributions paid through an employer's cafeteria plan (Section 125) go further: they also reduce the wages that Social Security and Medicare are charged on. The same $75,000 earner paying $200 per paycheck in premiums pays $5,200 a year but loses only $3,658.20 of take-home pay, a tax saving of $1,541.80.",
    },
    {
      p: "The calculator treats all other pre-tax deductions this way. A few states do not allow every pre-tax deduction, so the flat state estimate is applied to wages after both kinds of deduction. Roth 401(k) contributions are taken after tax; leave them out of the 401(k) box and subtract them from the take-home figure yourself.",
    },

    { h2: "2027 401(k) contribution limits", id: "limits" },
    {
      table: {
        head: ["Age at the end of 2027", "Employee contribution limit"],
        num: [1],
        rows: [
          ["Under 50", "$25,500"],
          ["50 to 59, or 64 and over", "$34,000"],
          ["60 to 63", "$37,250"],
        ],
        note: "The $25,500 limit plus a catch-up of $8,500 (age 50 and over) or $11,750 (ages 60 to 63). Source: IRS, IR-2026-136.",
      },
    },
    {
      p: "If 15% of a $200,000 salary ($30,000) is entered for someone under 50, the contribution is capped at $25,500 and the calculator shows a notice. The same contribution goes through in full for someone aged 50 or over.",
    },

    { h2: "What the calculator does not include", id: "limits-of-estimate" },
    {
      ul: [
        "<strong>Tax credits</strong> such as the Child Tax Credit, which reduce the tax on your return and, if you claim them on your W-4, your withholding.",
        "<strong>Itemized deductions</strong>: the standard deduction is always used.",
        "<strong>The new temporary deductions</strong> for tips, overtime pay, car loan interest and people aged 65 and over, introduced from the 2025 tax year. They are claimed on the tax return and are not included.",
        "<strong>Individual state rules.</strong> State brackets, credits and local taxes vary widely; the flat rate is a rough estimate. Some states also have payroll taxes for disability or family leave. Pennsylvania and New Jersey tax traditional 401(k) contributions, so for those states the estimate here is slightly low.",
        "<strong>A second job or a working spouse.</strong> Married filing jointly uses the full joint brackets for this one salary. If both spouses work, combined income may fall into higher brackets.",
        "<strong>Bonuses and other income</strong>, which employers often withhold at a flat supplemental rate rather than through your regular paycheck.",
      ],
    },
  ],
  sources: US_TAX_SOURCES,
  faq: [
    {
      q: "How much is $75,000 a year after taxes?",
      a: "For a single filer in 2027 with no 401(k), no other deductions and no state tax, federal income tax is $7,389.50, Social Security $4,650 and Medicare $1,087.50, leaving $61,873 a year, or $2,379.73 per paycheck if paid every two weeks. State and local income tax would come off that.",
    },
    {
      q: "What are the 2027 federal tax brackets?",
      a: "The rates are 10%, 12%, 22%, 24%, 32%, 35% and 37%. For single filers the 10% bracket covers taxable income up to $12,800 and the 37% rate starts above $661,375. For married couples filing jointly the 10% bracket goes up to $25,600 and the 37% rate starts above $793,650.",
    },
    {
      q: "What is the 2027 standard deduction?",
      a: "$16,600 for single filers, $33,200 for married couples filing jointly and $24,925 for heads of household, according to IRS Revenue Procedure 2026-35. The calculator subtracts it from your wages before applying the brackets.",
    },
    {
      q: "Does a 401(k) reduce Social Security and Medicare tax?",
      a: "No. Traditional 401(k) and 403(b) contributions reduce federal income tax and usually state income tax, but Social Security and Medicare are charged on your pay before the contribution. Health premiums paid through a Section 125 cafeteria plan reduce both.",
    },
    {
      q: "When do I stop paying Social Security tax?",
      a: "Once your wages for the year pass the wage base, which is $192,300 in 2027. The most an employee pays in Social Security tax for 2027 is $11,922.60. If you have two employers, each withholds up to the limit and you claim the excess back on your tax return.",
    },
    {
      q: "Why is my actual paycheck different from this estimate?",
      a: "Employers withhold using your Form W-4 and the IRS withholding tables, which can differ slightly from an even split of the year's tax. Credits or extra withholding on your W-4, state rules, post-tax deductions such as Roth 401(k) or union dues, and the Social Security cap partway through the year all change individual paychecks.",
    },
    {
      q: "What is the difference between effective and marginal tax rate?",
      a: "The effective rate is your total tax divided by your gross pay. The marginal rate is the tax on your next dollar of pay. With the default inputs the effective rate is 20.2% and the combined marginal rate is 33.65%: 22% federal, 7.65% Social Security and Medicare, and 4% state.",
    },
    {
      q: "Does the calculator include the no tax on tips or overtime deductions?",
      a: "No. Those deductions, and the extra deduction for people aged 65 and over, are claimed on your tax return and depend on rules this calculator does not model. Your real tax may be lower if you qualify.",
    },
  ],
  related: [
    "business/salary-calculator",
    "financial/401k-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/retirement-calculator",
    "financial/savings-calculator",
    "financial/mortgage-calculator"
  ],
};

export default content;
