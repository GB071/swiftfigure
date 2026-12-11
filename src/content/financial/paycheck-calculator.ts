// Written for US readers on 2026-11-30, tax year 2026. Every figure comes from
// tools/figures/paycheck-calculator.mts; official parameters and their sources
// are in src/formulas/us-tax.ts. State income tax (stage 1: no-tax and
// flat-rate states; stage 2: California and New York brackets) added
// 2026-12-10 from src/formulas/us-state-tax.ts; stage 3 (Ohio, New Jersey,
// Virginia, Minnesota) added the same day.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { US_TAX_SOURCES } from "@/formulas/us-tax";
import { STATE_TAX_SOURCES } from "@/formulas/us-state-tax";

const content: ToolContent = {
  h1: "Paycheck Calculator",
  intro: "Estimate your US take-home pay per paycheck and per year after federal income tax, Social Security, Medicare, 401(k) and state tax.",
  title: "Paycheck Calculator {year} - US Take-Home Pay After Taxes",
  description:
    "Free {year} US paycheck calculator with state tax. Enter a salary or hourly wage to see federal and state tax, Social Security, Medicare and take-home pay.",
  keywords:
    "paycheck calculator, take home pay calculator, salary after tax calculator, net pay calculator, hourly paycheck calculator, 2026 tax brackets, biweekly paycheck calculator, FICA calculator",
  features:
    "2026 federal brackets and standard deductions, single, married filing jointly and head of household, Social Security wage base, Additional Medicare Tax, 401(k) and Section 125 pre-tax deductions, 2026 state income tax for the no-tax and flat-tax states, California, New York, Ohio, New Jersey, Virginia, Minnesota and Massachusetts, a flat estimate for other states, optional local tax, weekly to annual pay periods, effective and marginal rates",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your pay", text: "Choose Annual salary or Hourly. For hourly pay, enter your rate and the hours you work in a typical week." },
    { name: "Pick your pay frequency and filing status", text: "Choose how often you are paid and whether you file as single, married filing jointly or head of household." },
    { name: "Add your 401(k) contribution", text: "Enter the percentage of gross pay you put into a 401(k) or 403(b), and your age band so the right contribution limit applies." },
    { name: "Add other pre-tax deductions", text: "Enter health, dental or vision premiums and HSA or FSA contributions taken from each paycheck before tax." },
    {
      name: "Choose your state",
      text: "Pick the state you live in. States with no income tax, flat-rate states, California, New York, Ohio, New Jersey, Virginia, Minnesota and Massachusetts are worked out from their 2026 rules; for other states, type your estimated state tax rate. Add a city or county tax under More options.",
    },
    { name: "Read your take-home pay", text: "The result shows net pay per paycheck and a line-by-line breakdown per paycheck and per year, with your effective and marginal tax rates." },
  ],
  body: [
    { h2: "What this paycheck calculator shows", id: "what" },
    {
      lead: "Enter your salary or hourly wage and the calculator estimates what reaches your bank account after federal income tax, Social Security, Medicare, retirement contributions and state tax. With the default inputs, a single filer earning <strong>$75,000</strong> a year, paid every two weeks, putting 5% into a 401(k) and paying an estimated 4% state tax, takes home about <strong>$2,146.83</strong> per paycheck, or <strong>$55,817.50</strong> a year.",
    },
    {
      p: "The calculator uses the federal rules for the <strong>2026 tax year</strong>: the 2026 income tax brackets and standard deductions published by the IRS, the 2026 Social Security wage base of $184,500 and the Medicare rates. It is an estimate of the tax on a full year's pay, spread evenly over your paychecks. Your employer's actual withholding follows your Form W-4 and the IRS withholding tables, so individual paychecks can differ by a few dollars, and your final tax bill is settled when you file your return.",
    },
    {
      takeaways: [
        "Gross pay minus pre-tax deductions, minus the standard deduction, is your federal taxable income.",
        "Federal income tax is charged in bands: only the income inside each bracket is taxed at that bracket's rate.",
        "Social Security is 6.2% of wages up to $184,500 in 2026; Medicare is 1.45% of all wages, plus 0.9% on wages over $200,000.",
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
        "<strong>Enter your 401(k) or 403(b) percentage</strong> and your age band. Contributions above the 2026 limit for your age are capped, and a notice tells you when that happens.",
        "<strong>Enter other pre-tax deductions per paycheck.</strong> Health, dental and vision premiums and HSA or FSA contributions run through a cafeteria plan come out before tax.",
        "<strong>Choose your state.</strong> For the nine states with no tax on wages, the flat-tax states listed below, California, New York, Ohio, New Jersey, Virginia, Minnesota and Massachusetts, the calculator applies the state's own 2026 rates and deductions. For any other state, enter one flat percentage of your taxable wages as an estimate. If your city or county taxes income, add its rate under More options.",
      ],
    },

    { h2: "How take-home pay is calculated", id: "formula" },
    {
      formula:
        "Federal taxable income = Gross - 401(k) - Section 125 deductions - Standard deduction<br><br>FICA wages = Gross - Section 125 deductions<br><br>Net pay = Gross - 401(k) - Section 125 - Federal tax - Social Security - Medicare - State tax - Local tax",
      where: [
        "Federal tax = the 2026 brackets applied to federal taxable income",
        "Social Security = 6.2% x FICA wages, up to $184,500 of wages",
        "Medicare = 1.45% x FICA wages, plus 0.9% x FICA wages above $200,000",
        "State tax = the state's rate or brackets applied to (wages - the state's deduction) for the states covered, otherwise your flat rate x (Gross - 401(k) - Section 125 deductions)",
        "Local tax = your local rate x (Gross - 401(k) - Section 125 deductions)",
      ],
    },
    {
      p: "Everything is worked out on a full year and then divided by the number of paychecks. That gives a steady paycheck all year. In practice, if you earn more than the Social Security wage base, your employer stops withholding Social Security once your year-to-date pay passes $184,500, so your last paychecks of the year are larger; the calculator spreads that saving evenly instead.",
    },

    { h2: "How state income tax is handled", id: "state-tax" },
    {
      p: "Choose your state and the calculator applies that state's own 2026 rules where it has them. Nine states do not tax wages at all: <strong>Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming</strong>. Seven states with one flat rate are worked out exactly from their revenue departments' published 2026 rates and deductions: Georgia, Illinois, Iowa, Kentucky, Michigan, North Carolina and Pennsylvania.",
    },
    {
      p: "California and New York use their published 2026 tax brackets. California taxes income from 1% to 12.3% after a $5,900 standard deduction ($11,800 joint or head of household), takes off a $158 exemption credit ($316 joint) and adds 1% on taxable income over $1 million. New York State taxes from 3.9% to 10.9% after an $8,000 standard deduction ($16,050 joint, $11,200 head of household), and once income passes $107,650 it phases out the benefit of the lower brackets, so the rate on the next dollar can be higher than the bracket rate for a while. A single filer on $60,000 pays <strong>$1,573.08</strong> in California, taking home $1,877.57 per paycheck, and <strong>$2,643.40</strong> in New York, taking home $1,836.41. New York City and Yonkers tax are not included; add them as a local rate under More options.",
    },
    {
      p: "Ohio, New Jersey, Virginia and Minnesota also use their published 2026 brackets. Ohio taxes nothing on the first $26,050 of taxable income and $332 plus 2.75% of the rest above it, after a personal exemption of $1,900 to $2,400 that depends on income. New Jersey taxes from 1.4% to 10.75% after a $1,000 exemption per person and, unlike most states, taxes health premiums paid through a cafeteria plan (but not 401(k) contributions). Virginia taxes 5.75% on taxable income above $17,000 after an $8,750 standard deduction ($17,500 joint) and a $930 exemption per person. Minnesota taxes from 5.35% to 9.85% after a $15,300 standard deduction ($30,600 joint, $23,000 head of household). A single filer on $60,000 pays <strong>$1,206.50</strong> in Ohio (take-home $1,891.67 per paycheck), <strong>$1,767.25</strong> in New Jersey ($1,870.11), <strong>$2,635.90</strong> in Virginia ($1,836.70) and <strong>$2,556.61</strong> in Minnesota ($1,839.75). Ohio city and school district income taxes are not included; add them as a local rate.",
    },
    {
      p: "Massachusetts taxes wages at 5% after a personal exemption of $4,400 ($8,800 married filing jointly, $6,800 head of household) and a deduction for your own Social Security and Medicare tax of up to $2,000. Like federal tax, it does not tax 401(k) contributions or health premiums paid through a cafeteria plan. A 4% surtax applies only to taxable income over $1,107,750. A single filer on $60,000 pays <strong>$2,680.00</strong>, taking home $1,835.00 per paycheck. On a joint return each spouse can deduct up to $2,000 of their own Social Security and Medicare tax; the calculator counts only the earner whose paycheck you enter. No Tax Status and the Limited Income Tax Credit for very low incomes are not included.",
    },
    {
      p: "Every other state either has several tax brackets not added yet or has rules we have not yet checked for 2026. For those, the calculator asks for one flat rate as an estimate, applied to wages after 401(k) and Section 125 deductions. Exact tables for more bracket states are being added.",
    },
    {
      table: {
        head: ["State", "2026 rate", "Deduction (single / joint / head of household)", "State tax on $60,000", "Take-home per paycheck"],
        num: [1, 3, 4],
        rows: [
          ["Georgia", "4.99%", "$15,000 / $30,000 / $15,000 standard deduction", "$2,245.50", "$1,851.71"],
          ["Illinois", "4.95%", "$2,925 / $5,850 / $2,925 exemption", "$2,825.21", "$1,829.41"],
          ["Iowa", "3.8%", "Federal standard deduction, then a $40 / $80 / $80 credit", "$1,628.20", "$1,875.45"],
          ["Kentucky", "3.5%", "$3,360 standard deduction for every status", "$1,982.40", "$1,861.83"],
          ["Michigan", "4.25%", "$5,900 / $11,800 / $5,900 exemption", "$2,299.25", "$1,849.64"],
          ["North Carolina", "3.99%", "$12,750 / $25,500 / $19,125 standard deduction", "$1,885.27", "$1,865.57"],
          ["Pennsylvania", "3.07%", "None; 401(k) contributions are also taxed", "$1,842.00", "$1,867.23"],
          ["No tax on wages (9 states)", "0%", "-", "$0.00", "$1,938.08"],
        ],
        note: "Single filer, $60,000 salary, paid every two weeks, no 401(k) or other deductions, no local tax. Illinois allows no exemption once income passes $250,000 ($500,000 joint). Michigan city income tax, such as Detroit's, goes in the local rate. Dependent exemptions and state credits are not included.",
      },
    },
    {
      p: "With the default inputs ($75,000 a year, single, paid every two weeks, 5% to a 401(k)), take-home pay is <strong>$2,256.44</strong> per paycheck in Texas, which has no income tax. In North Carolina, state tax is 3.99% x ($71,250 - $12,750) = <strong>$2,334.15</strong> a year, leaving <strong>$2,166.67</strong> per paycheck. Pennsylvania's rate is lower at 3.07%, but it has no deduction and taxes the 401(k) contribution too, so it charges 3.07% x $75,000 = <strong>$2,302.50</strong> and take-home pay is <strong>$2,167.88</strong>, almost the same as North Carolina.",
    },
    {
      p: "Some cities and counties also tax income. Enter that rate under More options and it is applied to the same wages as federal income tax. As an example, the same $75,000 earner in Kentucky with a local rate of 2.25% pays $2,376.15 in state tax and $1,603.13 in local tax, and takes home $2,103.39 per paycheck.",
    },

    { h2: "2026 federal tax brackets and standard deductions", id: "brackets" },
    {
      p: "The 2025 tax law known as the One Big Beautiful Bill Act made the seven tax rates introduced in 2018 permanent and raised the standard deduction. The IRS figures for 2026, from Revenue Procedure 2025-32, are below. The thresholds apply to taxable income, which is income after the standard deduction.",
    },
    {
      table: {
        head: ["Rate", "Single", "Married filing jointly", "Head of household"],
        num: [0],
        rows: [
          ["10%", "$0 to $12,400", "$0 to $24,800", "$0 to $17,700"],
          ["12%", "$12,400 to $50,400", "$24,800 to $100,800", "$17,700 to $67,450"],
          ["22%", "$50,400 to $105,700", "$100,800 to $211,400", "$67,450 to $105,700"],
          ["24%", "$105,700 to $201,775", "$211,400 to $403,550", "$105,700 to $201,750"],
          ["32%", "$201,775 to $256,225", "$403,550 to $512,450", "$201,750 to $256,200"],
          ["35%", "$256,225 to $640,600", "$512,450 to $768,700", "$256,200 to $640,600"],
          ["37%", "Over $640,600", "Over $768,700", "Over $640,600"],
        ],
        note: "Standard deduction for 2026: $16,100 single, $32,200 married filing jointly, $24,150 head of household. Source: IRS Rev. Proc. 2025-32.",
      },
    },
    {
      callout:
        "<strong>Moving into a higher bracket does not reduce your take-home pay.</strong> Only the dollars above a threshold are taxed at the higher rate. A single filer with $58,900 of taxable income pays 10% on the first $12,400, 12% on the next $38,000 and 22% on the remaining $8,500: $7,670 in total, an average of about 13% of taxable income even though the top bracket is 22%.",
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
        "Federal taxable income: $60,000 - $3,600 - $2,600 - $16,100 = <strong>$37,700</strong>",
        "Federal income tax: 10% x $12,400 + 12% x $25,300 = <strong>$4,276</strong>",
        "State and local: 5% x $53,800 = <strong>$2,690</strong>",
        "Take-home pay: <strong>$42,442.90</strong> a year, or <strong>$1,632.42</strong> per paycheck",
      ],
    },
    {
      p: "Total taxes come to 18.93% of gross pay, the effective tax rate. The marginal rate on a raise would be 24.65%: the 12% federal bracket, 7.65% for Social Security and Medicare, and the 5% state rate.",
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
          ["$30,000", "$1,420.00", "$1,010.96", "$0.00", "$1,065.58"],
          ["$50,000", "$3,820.00", "$1,629.04", "$1,780.00", "$1,707.50"],
          ["$75,000", "$7,670.00", "$2,368.94", "$4,640.00", "$2,485.48"],
          ["$100,000", "$13,170.00", "$3,045.38", "$7,640.00", "$3,258.08"],
          ["$150,000", "$24,734.00", "$4,376.58", "$15,340.00", "$4,737.88"],
          ["$200,000", "$36,734.00", "$5,727.96", "$26,340.00", "$6,127.73"],
          ["$300,000", "$68,134.25", "$8,276.03", "$49,468.00", "$8,993.96"],
        ],
        note: "Tax year 2026, standard deduction, 26 paychecks a year. Federal tax is per year. Married jointly assumes one earner with this salary.",
      },
    },
    {
      p: "Filing status makes a large difference at the same salary. On $90,000 paid monthly with nothing else deducted, federal income tax is $10,970 a year for a single filer, $7,548 for a head of household and $6,440 for a married couple filing jointly, giving monthly take-home pay of $6,012.08, $6,297.25 and $6,389.58.",
    },

    { h2: "Social Security, Medicare and the Additional Medicare Tax", id: "fica" },
    {
      p: "Social Security and Medicare together are called FICA taxes. Your employer pays a matching amount of Social Security and the 1.45% Medicare tax on top of your salary (there is no employer match for the 0.9% Additional Medicare Tax), but only your share comes out of your paycheck.",
    },
    {
      table: {
        head: ["Wages", "Social Security", "Medicare", "Additional Medicare", "Total FICA"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["$184,500", "$11,439.00", "$2,675.25", "$0.00", "$14,114.25"],
          ["$200,000", "$11,439.00", "$2,900.00", "$0.00", "$14,339.00"],
          ["$250,000", "$11,439.00", "$3,625.00", "$450.00", "$15,514.00"],
          ["$400,000", "$11,439.00", "$5,800.00", "$1,800.00", "$19,039.00"],
        ],
        note: "Employee share, 2026. Social Security stops at the $184,500 wage base; the 0.9% Additional Medicare Tax applies to wages over $200,000.",
      },
    },
    {
      p: "Employers must withhold the 0.9% Additional Medicare Tax on wages over $200,000 whatever your filing status, and the calculator does the same. The tax you finally owe uses thresholds that depend on filing status: $250,000 for married couples filing jointly, $125,000 for married filing separately and $200,000 for everyone else. A married couple with one $250,000 salary has $450 withheld but owes no Additional Medicare Tax, and gets it back as a credit when they file.",
    },

    { h2: "How 401(k) and pre-tax deductions change your paycheck", id: "pretax" },
    {
      p: "A traditional 401(k) or 403(b) contribution comes out of your pay before federal income tax, so each dollar you save costs you less than a dollar of take-home pay. It does not reduce Social Security or Medicare. A single filer on $75,000 who raises their contribution from 0% to 10% saves $7,500 a year, yet take-home pay falls by only $5,850, because federal income tax drops by $1,650.",
    },
    {
      p: "Health, dental and vision premiums, HSA contributions and FSA contributions paid through an employer's cafeteria plan (Section 125) go further: they also reduce the wages that Social Security and Medicare are charged on. The same $75,000 earner paying $200 per paycheck in premiums pays $5,200 a year but loses only $3,658.20 of take-home pay, a tax saving of $1,541.80.",
    },
    {
      p: "The calculator treats all other pre-tax deductions this way. Pennsylvania taxes 401(k) contributions, and the calculator includes them in Pennsylvania wages. For states entered as a flat rate, the estimate is applied to wages after both kinds of deduction. Roth 401(k) contributions are taken after tax; leave them out of the 401(k) box and subtract them from the take-home figure yourself.",
    },

    { h2: "2026 401(k) contribution limits", id: "limits" },
    {
      table: {
        head: ["Age at the end of 2026", "Employee contribution limit"],
        num: [1],
        rows: [
          ["Under 50", "$24,500"],
          ["50 to 59, or 64 and over", "$32,500"],
          ["60 to 63", "$35,750"],
        ],
        note: "The $24,500 limit plus a catch-up of $8,000 (age 50 and over) or $11,250 (ages 60 to 63). Source: IRS, IR-2025-111.",
      },
    },
    {
      p: "If 15% of a $200,000 salary ($30,000) is entered for someone under 50, the contribution is capped at $24,500 and the calculator shows a notice. The same contribution goes through in full for someone aged 50 or over.",
    },

    { h2: "What the calculator does not include", id: "limits-of-estimate" },
    {
      ul: [
        "<strong>Tax credits</strong> such as the Child Tax Credit, which reduce the tax on your return and, if you claim them on your W-4, your withholding.",
        "<strong>Itemized deductions</strong>: the standard deduction is always used.",
        "<strong>The new temporary deductions</strong> for tips, overtime pay, car loan interest and people aged 65 and over, introduced from the 2025 tax year. They are claimed on the tax return and are not included.",
        "<strong>Graduated state brackets.</strong> Apart from California, New York, Ohio, New Jersey, Virginia and Minnesota, states with several brackets are not modeled yet; the flat rate you enter is a rough estimate. Maryland counties charge a mandatory local income tax; enter your county's rate under More options. Ohio's joint filing credit for couples who both earn, Virginia's spouse tax adjustment and Minnesota's marriage credit are not included, so a two-earner couple there may pay a little less. California's exemption credit shrinks at high incomes (above $252,203 of federal AGI for a single filer in 2025; the 2026 limit is not yet published), which is not included. State credits beyond the personal ones, dependent exemptions and state payroll taxes for disability or family leave (such as California SDI and New York paid family leave) are not included for any state.",
        "<strong>A second job or a working spouse.</strong> Married filing jointly uses the full joint brackets for this one salary. If both spouses work, combined income may fall into higher brackets.",
        "<strong>Bonuses and other income</strong>, which employers often withhold at a flat supplemental rate rather than through your regular paycheck.",
      ],
    },
  ],
  sources: {
    note: `${US_TAX_SOURCES.note} ${STATE_TAX_SOURCES.note}`,
    links: [...US_TAX_SOURCES.links, ...STATE_TAX_SOURCES.links],
    review: {
      checked: US_TAX_SOURCES.review.checked < STATE_TAX_SOURCES.review.checked ? US_TAX_SOURCES.review.checked : STATE_TAX_SOURCES.review.checked,
      by: US_TAX_SOURCES.review.by < STATE_TAX_SOURCES.review.by ? US_TAX_SOURCES.review.by : STATE_TAX_SOURCES.review.by,
      rates: "US federal and state tax rates for the 2026 tax year",
      years: ["2026"],
    },
  },
  faq: [
    {
      q: "How much is $75,000 a year after taxes?",
      a: "For a single filer in 2026 with no 401(k), no other deductions and no state tax, federal income tax is $7,670, Social Security $4,650 and Medicare $1,087.50, leaving $61,592.50 a year, or $2,368.94 per paycheck if paid every two weeks. State and local income tax would come off that.",
    },
    {
      q: "Which states have no income tax on wages?",
      a: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming. Choose one of them and the calculator charges no state income tax.",
    },
    {
      q: "What are the 2026 federal tax brackets?",
      a: "The rates are 10%, 12%, 22%, 24%, 32%, 35% and 37%. For single filers the 10% bracket covers taxable income up to $12,400 and the 37% rate starts above $640,600. For married couples filing jointly the 10% bracket goes up to $24,800 and the 37% rate starts above $768,700.",
    },
    {
      q: "What is the 2026 standard deduction?",
      a: "$16,100 for single filers, $32,200 for married couples filing jointly and $24,150 for heads of household, according to IRS Revenue Procedure 2025-32. The calculator subtracts it from your wages before applying the brackets.",
    },
    {
      q: "Does a 401(k) reduce Social Security and Medicare tax?",
      a: "No. Traditional 401(k) and 403(b) contributions reduce federal income tax and usually state income tax, but Social Security and Medicare are charged on your pay before the contribution. Health premiums paid through a Section 125 cafeteria plan reduce both.",
    },
    {
      q: "When do I stop paying Social Security tax?",
      a: "Once your wages for the year pass the wage base, which is $184,500 in 2026. The most an employee pays in Social Security tax for 2026 is $11,439. If you have two employers, each withholds up to the limit and you claim the excess back on your tax return.",
    },
    {
      q: "Why is my actual paycheck different from this estimate?",
      a: "Employers withhold using your Form W-4 and the IRS withholding tables, which can differ slightly from an even split of the year's tax. Credits or extra withholding on your W-4, state rules, post-tax deductions such as Roth 401(k) or union dues, and the Social Security cap partway through the year all change individual paychecks.",
    },
    {
      q: "What is the difference between effective and marginal tax rate?",
      a: "The effective rate is your total tax divided by your gross pay. The marginal rate is the tax on your next dollar of pay. With the default inputs the effective rate is 20.58% and the combined marginal rate is 33.65%: 22% federal, 7.65% Social Security and Medicare, and 4% state.",
    },
    {
      q: "Does the calculator include the no tax on tips or overtime deductions?",
      a: "No. Those deductions, and the extra deduction for people aged 65 and over, are claimed on your tax return and depend on rules this calculator does not model. Your real tax may be lower if you qualify.",
    },
  ],
  related: [
    "financial/salary-calculator",
    "financial/401k-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/retirement-calculator",
    "financial/savings-calculator",
    "financial/mortgage-calculator"
  ],
};

export default withYears(content);
