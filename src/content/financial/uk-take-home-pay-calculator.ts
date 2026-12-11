// Written for UK readers on 2026-11-30, tax year 2026/27. Every figure comes
// from tools/figures/uk-take-home-pay-calculator.mts; the rates and
// thresholds and their gov.uk sources are in src/formulas/uk-tax.ts.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { UK_TAX_SOURCES } from "@/formulas/uk-tax";

const content: ToolContent = {
  h1: "UK Take-Home Pay Calculator",
  intro: "Work out your UK salary after Income Tax, National Insurance, pension and student loan for the {year} tax year.",
  title: "UK Take-Home Pay Calculator {year} - Salary After Tax",
  description:
    "Free UK take-home pay calculator for {year}. See your salary after Income Tax, National Insurance, pension and student loan, per year, month and week.",
  keywords:
    "uk take home pay calculator, salary after tax uk, uk tax calculator 2026/27, net pay calculator uk, income tax and national insurance calculator, scottish tax calculator, student loan repayment calculator",
  features:
    "2026/27 Income Tax for England, Wales and Northern Ireland or Scotland, Personal Allowance taper above £100,000, employee National Insurance, salary sacrifice or net pay pension, student loan Plans 1, 2, 4 and 5 and Postgraduate Loan, yearly, monthly and weekly figures, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your pay", text: "Type your annual salary before tax, or switch to Hourly rate and enter your hourly pay and hours per week." },
    { name: "Choose where you pay tax", text: "Pick Scotland if you live in Scotland; everyone else uses the England, Wales and Northern Ireland rates." },
    { name: "Add your pension", text: "Enter your own pension contribution as a percentage of pay and say whether it is salary sacrifice or a net pay arrangement." },
    { name: "Add any student loan", text: "Choose your repayment plan and tick the Postgraduate Loan box if you have one." },
    { name: "Read the results", text: "See take-home pay per month, the yearly totals, your effective and marginal rates, and a year, month and week breakdown." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a salary and the calculator shows what reaches your bank account after Income Tax, National Insurance, pension and any student loan, using the rates for the <strong>2026/27 tax year</strong> (6 April 2026 to 5 April 2027). With the default inputs, a <strong>£35,000</strong> salary in England with a 5% pension contribution leaves <strong>£27,319.60</strong> a year, or <strong>£2,276.63</strong> a month.",
    },
    {
      p: "That £35,000 is split like this: £1,750.00 into your pension, £4,136.00 of Income Tax and £1,794.40 of National Insurance. Tax and National Insurance together take 16.9% of the salary (the effective rate), while each extra pound you earn loses 28p to them (the marginal rate: 20% tax plus 8% National Insurance).",
    },
    {
      p: "The figures are an estimate for an employee on the standard tax code, 1257L, with no other income. Your payslip can differ by a few pounds because payroll works pay period by pay period; see <a href=\"#assumptions\">the assumptions</a> below.",
    },
    {
      takeaways: [
        "Most people pay no Income Tax on the first £12,570 (the Personal Allowance) and no National Insurance on the first £12,570 either.",
        "England, Wales and Northern Ireland use three bands (20%, 40%, 45%); Scotland uses six (19% to 48%).",
        "Employee National Insurance is 8% between £12,570 and £50,270 and 2% above that.",
        "Between £100,000 and £125,140 the Personal Allowance is withdrawn, which creates a 60% Income Tax rate in that band.",
        "Student loans take 9% of pay above your plan's threshold, and a Postgraduate Loan another 6% above £21,000.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your gross pay.</strong> Use your salary before tax and before any pension contribution. If you are paid by the hour, switch to Hourly rate; the calculator multiplies the rate by your weekly hours and 52 weeks.",
        "<strong>Choose your tax region.</strong> You pay Scottish Income Tax if you live in Scotland, wherever your employer is based. National Insurance and student loans are the same across the UK.",
        "<strong>Enter your pension contribution.</strong> Use your own contribution as a percentage of gross pay, not your employer's. Then choose how it is taken (see the pension section below if you are not sure).",
        "<strong>Choose your student loan plan.</strong> Plan 1, 2, 4 or 5 depends on when and where you started your course; your payslip or your Student Loans Company account shows it. Tick the Postgraduate Loan box if you also have one.",
        "<strong>Read the breakdown.</strong> The table below the calculator shows every deduction per year, per month and per week.",
      ],
    },

    { h2: "2026/27 Income Tax rates and bands", id: "rates" },
    {
      p: "The Personal Allowance is £12,570. Income Tax is charged on taxable income, which is your pay after pension contributions minus the allowance. The bands below are slices of taxable income, not of salary.",
    },
    {
      table: {
        head: ["Band (England, Wales, NI)", "Taxable income", "Rate"],
        num: [2],
        rows: [
          ["Basic rate", "£0 to £37,700", "20%"],
          ["Higher rate", "£37,701 to £125,140", "40%"],
          ["Additional rate", "Over £125,140", "45%"],
        ],
        note: "Taxable income is income after the Personal Allowance. With the full allowance, the higher rate starts on salary above £50,270.",
      },
    },
    {
      table: {
        head: ["Band (Scotland)", "Taxable income", "Rate"],
        num: [2],
        rows: [
          ["Starter rate", "£0 to £3,967", "19%"],
          ["Basic rate", "£3,968 to £16,956", "20%"],
          ["Intermediate rate", "£16,957 to £31,092", "21%"],
          ["Higher rate", "£31,093 to £62,430", "42%"],
          ["Advanced rate", "£62,431 to £125,140", "45%"],
          ["Top rate", "Over £125,140", "48%"],
        ],
        note: "Scottish rates for 2026/27, applied to income after the Personal Allowance. Source: HMRC rates and thresholds for 2026 to 2027.",
      },
    },
    {
      table: {
        head: ["Deduction", "Threshold (per year)", "Rate"],
        num: [1, 2],
        rows: [
          ["National Insurance (main rate)", "£12,570 to £50,270", "8%"],
          ["National Insurance (above upper limit)", "Over £50,270", "2%"],
          ["Student loan Plan 1", "£26,900", "9%"],
          ["Student loan Plan 2", "£29,385", "9%"],
          ["Student loan Plan 4 (Scotland)", "£33,795", "9%"],
          ["Student loan Plan 5", "£25,000", "9%"],
          ["Postgraduate Loan", "£21,000", "6%"],
        ],
        note: "Employee Class 1 National Insurance, category A. Student loan rates apply to pay above the threshold.",
      },
    },

    { h2: "How take-home pay is worked out", id: "formula" },
    {
      formula:
        "Take-home = Gross pay - Pension - Income Tax - National Insurance - Student loan<br><br>Income Tax = tax by band on (Gross - Pension - Personal Allowance)<br>NI = 8% × (pay up to £50,270 - £12,570) + 2% × (pay above £50,270)<br>Student loan = 9% × (pay - plan threshold)",
      where: [
        "Gross pay = salary before any deductions",
        "Pension = your contribution, as a percentage of gross pay",
        "Personal Allowance = £12,570, reduced by £1 for every £2 of income over £100,000",
        "For National Insurance and student loans, pay is gross pay, or gross pay minus the pension under salary sacrifice",
      ],
    },
    {
      p: "The effective rate is Income Tax plus National Insurance plus loan repayments, divided by gross pay. The pension is not counted as a tax, because the money is still yours. The marginal rate is what those deductions take from the next £1 of pay.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "Priya earns £45,000 in Manchester, pays 5% into her workplace pension through salary sacrifice, and is repaying a Plan 2 student loan.",
    },
    {
      ul: [
        "Pension: 5% of £45,000 = <strong>£2,250.00</strong>, leaving pay of £42,750",
        "Taxable income: £42,750 - £12,570 Personal Allowance = £30,180, all in the 20% basic rate band, so Income Tax is <strong>£6,036.00</strong>",
        "National Insurance: (£42,750 - £12,570) × 8% = <strong>£2,414.40</strong>",
        "Plan 2 student loan: (£42,750 - £29,385) × 9% = <strong>£1,202.85</strong>",
        "Take-home pay: <strong>£33,096.75</strong> a year, or <strong>£2,758.06</strong> a month",
      ],
    },
    {
      p: "If the same 5% went in through a net pay arrangement instead, her Income Tax would not change, but National Insurance would rise to £2,594.40 and the student loan to £1,405.35, because both would be worked out on the full £45,000. Her take-home pay would be £32,714.25, so salary sacrifice leaves her £382.50 a year better off.",
    },

    { h2: "Take-home pay at common salaries", id: "table" },
    {
      p: "No pension and no student loan, so you can compare salaries on the same basis. Add your pension and loan in the calculator for your own figure.",
    },
    {
      table: {
        head: ["Salary", "Income Tax", "National Insurance", "Take-home (year)", "Take-home (month)", "Scotland take-home (month)"],
        num: [0, 1, 2, 3, 4, 5],
        rows: [
          ["£20,000", "£1,486", "£594", "£17,920", "£1,493", "£1,497"],
          ["£25,000", "£2,486", "£994", "£21,520", "£1,793", "£1,797"],
          ["£30,000", "£3,486", "£1,394", "£25,120", "£2,093", "£2,096"],
          ["£35,000", "£4,486", "£1,794", "£28,720", "£2,393", "£2,392"],
          ["£40,000", "£5,486", "£2,194", "£32,320", "£2,693", "£2,688"],
          ["£50,000", "£7,486", "£2,994", "£39,520", "£3,293", "£3,169"],
          ["£60,000", "£11,432", "£3,211", "£45,357", "£3,780", "£3,634"],
          ["£75,000", "£17,432", "£3,511", "£54,057", "£4,505", "£4,334"],
          ["£100,000", "£27,432", "£4,011", "£68,557", "£5,713", "£5,438"],
          ["£125,140", "£42,516", "£4,513", "£78,111", "£6,509", "£6,077"],
          ["£150,000", "£53,703", "£5,011", "£91,286", "£7,607", "£7,113"],
        ],
        note: "2026/27, standard tax code, no pension or student loan. Income Tax and National Insurance columns use England, Wales and Northern Ireland rates; National Insurance is the same in Scotland. Rounded to the nearest pound.",
      },
    },
    {
      p: "On lower salaries Scottish taxpayers pay slightly less than the rest of the UK, because of the 19% starter rate. Above about £33,500 they pay more, and the gap widens once the 42% higher rate starts on salary above £43,662. At £45,000 a Scottish taxpayer pays £6,882.05 of Income Tax against £6,486.00 in England, a difference of £396.05 a year.",
    },

    { h2: "The 60% tax trap between £100,000 and £125,140", id: "taper" },
    {
      p: "Once your adjusted net income (broadly, pay after pension contributions) goes over £100,000, the Personal Allowance falls by £1 for every £2 above that, and it is gone completely at £125,140. In that band each extra £1 of pay is taxed at 40% and also removes 50p of tax-free allowance, which is then taxed at 40% too. The result is a 60% Income Tax rate, or 62% with National Insurance.",
    },
    {
      p: "A pay rise from £100,000 to £110,000 adds £6,000.00 of Income Tax, 60% of the rise, and only £3,800.00 to take-home pay. In Scotland the same band is taxed at the 45% advanced rate, so the effective rate in the taper is 67.5%.",
    },
    {
      callout:
        "<strong>Pension contributions can undo the trap.</strong> On £110,000, paying £10,000 into a pension through a net pay arrangement restores the full £12,570 allowance and saves £6,000.00 of Income Tax. The £10,000 contribution reduces take-home pay by only £4,000.00. Salary sacrifice would also save National Insurance.",
    },

    { h2: "Pensions: salary sacrifice or net pay?", id: "pension" },
    {
      p: "Both methods take your contribution from your pay before Income Tax is worked out, so both give full tax relief at your highest rate. The difference is National Insurance and student loans.",
    },
    {
      ul: [
        "<strong>Salary sacrifice</strong>: you agree to a lower salary and your employer pays the difference into your pension. National Insurance and student loan repayments are charged on the lower salary, so you save on those too. On the default £35,000 with 5%, it adds £140.00 a year to take-home pay compared with net pay.",
        "<strong>Net pay arrangement</strong>: the contribution comes out of your pay before Income Tax but after National Insurance. Student loan repayments are also worked out on pay before the pension.",
        "<strong>Relief at source</strong> (common with personal pensions and some workplace schemes) is not modelled. You pay from taxed income and the provider claims basic rate relief; to approximate it, set the pension to 0% here and subtract your net contribution.",
      ],
    },

    { h2: "Student loan plans", id: "student-loans" },
    {
      p: "Repayments are 9% of pay above your plan's threshold and stop when the loan is repaid or written off. Your plan depends on when and where you took out the loan: Plan 1 for English and Welsh courses that started before 1 September 2012 and for all Northern Ireland loans, Plan 2 for English courses that started from 1 September 2012 to 31 July 2023 and Welsh courses from 1 September 2012, Plan 4 for all Scottish loans, and Plan 5 for English courses that started on or after 1 August 2023.",
    },
    {
      table: {
        head: ["Plan", "Threshold", "Repayment at £35,000", "Repayment at £45,000"],
        num: [1, 2, 3],
        rows: [
          ["Plan 1", "£26,900", "£729.00", "£1,629.00"],
          ["Plan 2", "£29,385", "£505.35", "£1,405.35"],
          ["Plan 4", "£33,795", "£108.45", "£1,008.45"],
          ["Plan 5", "£25,000", "£900.00", "£1,800.00"],
          ["Postgraduate Loan", "£21,000", "£840.00", "£1,440.00"],
        ],
        note: "Yearly repayments in 2026/27 on gross pay with no salary sacrifice. Postgraduate Loan repayments are 6% and are paid on top of any undergraduate plan.",
      },
    },
    {
      p: "If you have loans on more than one undergraduate plan, you repay 9% of pay above the lowest of their thresholds as a single deduction, and it is shared between the loans. The calculator handles one plan plus a Postgraduate Loan.",
    },

    { h2: "Assumptions and how payroll differs", id: "assumptions" },
    {
      ul: [
        "<strong>Annual calculation.</strong> The calculator works on the whole year. Payroll works each pay period: PAYE Income Tax is cumulative through the tax year, while National Insurance and student loans are worked out on each period's pay on its own. With steady pay the totals match closely; a bonus or uneven pay can make NI and student loan deductions differ, and payroll rounds some figures to whole pounds or pence.",
        "<strong>Standard tax code.</strong> It assumes code 1257L: the full Personal Allowance, reduced only by the taper above £100,000. A different code (for benefits in kind, underpaid tax or the Marriage Allowance) changes your Income Tax.",
        "<strong>Employment income only.</strong> No savings, dividend, rental or self-employed income, and no Class 2 or Class 4 National Insurance.",
        "<strong>Employee deductions only.</strong> Employer National Insurance and employer pension contributions do not come out of your pay and are not shown.",
        "<strong>Under State Pension age.</strong> Employees over State Pension age do not pay National Insurance.",
      ],
    },
  ],
  sources: UK_TAX_SOURCES,
  faq: [
    {
      q: "How much is £35,000 after tax in the UK?",
      a: "In England, Wales or Northern Ireland, with no pension or student loan, £35,000 leaves £28,720 a year, or £2,393 a month, in 2026/27. Income Tax is £4,486 and National Insurance £1,794. With a 5% pension through a net pay arrangement, take-home pay is £27,319.60 a year.",
    },
    {
      q: "What is the Personal Allowance for 2026/27?",
      a: "£12,570, the same as in 2025/26. It falls by £1 for every £2 of adjusted net income over £100,000, so it is zero once income reaches £125,140.",
    },
    {
      q: "How much National Insurance will I pay?",
      a: "Employees pay 8% on earnings between £12,570 and £50,270 a year and 2% on earnings above £50,270. On a £35,000 salary that is £1,794.40 a year.",
    },
    {
      q: "Why is my marginal rate 60% at £110,000?",
      a: "Between £100,000 and £125,140 the Personal Allowance is withdrawn at £1 for every £2 of extra income. Each extra £1 is taxed at 40% and also makes 50p of previously tax-free income taxable at 40%, giving 60% Income Tax, plus 2% National Insurance.",
    },
    {
      q: "Do Scottish taxpayers pay more tax?",
      a: "It depends on salary. With no pension, Scottish taxpayers pay slightly less on salaries up to about £33,500 because of the 19% starter rate, and more above that. At £45,000 the difference is £396.05 a year more in Scotland. National Insurance is the same everywhere in the UK.",
    },
    {
      q: "How much will I repay on my student loan?",
      a: "9% of your pay above your plan's threshold: £26,900 for Plan 1, £29,385 for Plan 2, £33,795 for Plan 4 and £25,000 for Plan 5 in 2026/27. On £35,000 a Plan 2 borrower repays £505.35 a year. A Postgraduate Loan adds 6% of pay above £21,000.",
    },
    {
      q: "Is salary sacrifice better than a net pay pension?",
      a: "For take-home pay, usually yes. Both give Income Tax relief, but salary sacrifice also reduces National Insurance and student loan repayments. A lower contractual salary can affect things worked out from it, such as some mortgage applications and statutory pay, so check the details of your scheme.",
    },
    {
      q: "Why does my payslip differ from the calculator?",
      a: "The calculator works on the whole year with the standard tax code. Payroll calculates each pay period separately, may use a different tax code, and rounds some deductions. A bonus month, a mid-year start or benefits in kind also change what you see on a payslip.",
    },
  ],
  related: [
    "financial/salary-calculator",
    "financial/paycheck-calculator",
    "financial/stamp-duty-calculator",
    "financial/mortgage-calculator",
    "financial/retirement-calculator",
    "business/vat-calculator"
  ],
};

export default withYears(content);
