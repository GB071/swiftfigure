// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/overtime-calculator.mts. Hourly rates in the examples are
// examples. Legal statements checked on 2026-12-05 against:
//   https://www.dol.gov/agencies/whd/overtime
//   https://www.dol.gov/general/topic/workhours/overtime
//   https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay
//   https://www.gov.uk/overtime-your-rights
import type { ToolContent } from "@/site/types";
import { OVERTIME_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: OVERTIME_SOURCES,
  h1: "Overtime Calculator",
  intro: "Work out your overtime rate and your total pay for the week from your hourly pay, regular hours and overtime hours.",
  title: "Overtime Calculator - Time and a Half and Double Time Pay",
  description:
    "Free overtime calculator. Enter your hourly pay, regular and overtime hours to see your overtime rate, overtime pay and total weekly pay at 1.5× or 2×.",
  keywords:
    "overtime calculator, overtime pay calculator, time and a half calculator, double time calculator, how to calculate overtime, overtime rate, weekly pay calculator, overtime calculator uk",
  features:
    "Overtime hourly rate, regular pay, overtime pay and total weekly pay; time and a half, double time or any multiplier; optional double-time hours on top of overtime; average pay per hour; overtime pay table for 1 to 20 hours; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your hourly pay", text: "Type your normal hourly rate in your currency." },
    { name: "Enter your hours", text: "Enter the regular hours and the overtime hours you worked this week." },
    { name: "Choose the overtime rate", text: "Pick time and a half, double time, or Other to enter the multiplier your employer uses." },
    { name: "Read your pay", text: "See your overtime rate, regular pay, overtime pay, total pay for the week and average pay per hour." },
  ],
  body: [
    { h2: "What this overtime calculator shows", id: "what" },
    {
      lead: "Overtime is usually paid at a higher hourly rate than regular hours. At <strong>$20</strong> an hour, time and a half is <strong>$30</strong> an hour. Work <strong>40</strong> regular hours and <strong>5</strong> overtime hours and you earn <strong>$800</strong> of regular pay plus <strong>$150</strong> of overtime pay, <strong>$950</strong> for the week.",
    },
    {
      p: "The calculator shows your overtime hourly rate, your regular pay, your overtime pay and the total before tax. It also shows your average pay per hour across all the hours you worked: $21.11 in the example above, because the 5 overtime hours lift the average above $20. If some hours are paid at double time on top of your overtime, add them under More options.",
    },
    {
      callout: "The results are gross pay, before tax and other deductions. To see what you take home, use the <a href=\"/financial/paycheck-calculator\">paycheck calculator</a> (US) or the <a href=\"/financial/uk-take-home-pay-calculator\">take-home pay calculator</a> (UK).",
    },
    {
      takeaways: [
        "Overtime rate = hourly pay × overtime multiplier.",
        "Time and a half is 1.5× your hourly pay; double time is 2×.",
        "Total pay = regular hours × hourly pay + overtime hours × overtime rate.",
        "In the US, federal law requires at least time and a half for hours over 40 in a workweek for most non-exempt employees.",
        "In the UK and Europe, your employment contract usually sets the overtime rate.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your hourly pay.</strong> Use your normal rate before tax.",
        "<strong>Enter your regular hours.</strong> These are the hours paid at your normal rate, often 40 a week in the US or the hours in your contract in the UK and Europe.",
        "<strong>Enter your overtime hours.</strong> The hours paid at the overtime rate. The calculator does not decide which hours count as overtime; your employer's rules and the law where you work do that.",
        "<strong>Choose the overtime rate.</strong> Time and a half and double time are listed. Choose Other for anything else, such as 1.25× or straight time (1×).",
        "<strong>Add double-time hours if you have them.</strong> Open More options if some hours are paid at 2× in addition to the overtime hours above.",
      ],
    },

    { h2: "The overtime pay formula", id: "formula" },
    {
      formula: "Overtime rate = R × M<br><br>Total pay = (R × H<sub>r</sub>) + (R × M × H<sub>o</sub>) + (R × 2 × H<sub>d</sub>)",
      where: [
        "R = your regular hourly pay",
        "M = overtime multiplier: 1.5 for time and a half, 2 for double time",
        "H<sub>r</sub> = regular hours",
        "H<sub>o</sub> = overtime hours",
        "H<sub>d</sub> = double-time hours (zero unless you add them)",
      ],
    },
    {
      p: "Average pay per hour is the total pay divided by all the hours worked. In the default example, $20 × 1.5 = <strong>$30.00</strong> an hour for overtime. 40 × $20 = <strong>$800.00</strong> regular pay, 5 × $30 = <strong>$150.00</strong> overtime pay, so the week pays <strong>$950.00</strong>. Spread over 45 hours, that is <strong>$21.11</strong> an hour. Compared with 45 hours at the regular rate, the overtime premium adds <strong>$50.00</strong>.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "Time and a half in the US" },
    {
      p: "At $20 an hour with 40 regular hours and 5 overtime hours at time and a half, the overtime rate is $30.00, overtime pay is $150.00 and the week pays <strong>$950.00</strong>.",
    },
    { h3: "Overtime plus double-time hours" },
    {
      p: "At $18.50 an hour, a worker has 40 regular hours, 8 overtime hours at time and a half ($27.75 an hour) and 4 more hours at double time ($37.00 an hour). Regular pay is $740.00, overtime pay $222.00 and double-time pay $148.00, a total of <strong>$1,110.00</strong> for 52 hours, an average of $21.35 an hour.",
    },
    { h3: "A UK contract with time and a half" },
    {
      p: "At an example rate of £14 an hour with 37.5 contracted hours and 6 overtime hours, time and a half is £21.00 an hour. Regular pay is £525.00, overtime pay £126.00 and the week pays <strong>£651.00</strong>. If the contract pays overtime at the normal rate instead (choose Other and enter 1), the 6 hours earn £84.00 and the week pays <strong>£609.00</strong>.",
    },
    { h3: "A euro example at 1.25×" },
    {
      p: "At €22 an hour with 38 regular hours and 4 overtime hours paid at 1.25×, the overtime rate is €27.50 an hour. Regular pay is €836.00, overtime pay €110.00 and the week pays <strong>€946.00</strong>.",
    },

    { h2: "Overtime pay table", id: "table" },
    {
      p: "Overtime pay alone, at time and a half, for different hourly rates and numbers of overtime hours. Add your regular pay to get the week's total.",
    },
    {
      table: {
        head: ["Overtime hours", "$15/hour", "$20/hour", "$25/hour", "$30/hour"],
        rows: [
          ["Overtime rate (1.5×)", "$22.50", "$30.00", "$37.50", "$45.00"],
          ["1", "$22.50", "$30.00", "$37.50", "$45.00"],
          ["5", "$112.50", "$150.00", "$187.50", "$225.00"],
          ["10", "$225.00", "$300.00", "$375.00", "$450.00"],
          ["15", "$337.50", "$450.00", "$562.50", "$675.00"],
          ["20", "$450.00", "$600.00", "$750.00", "$900.00"],
        ],
        num: [1, 2, 3, 4],
        note: "Example hourly rates. The same figures apply in pounds or euros: £20 an hour is £30.00 an hour at time and a half.",
      },
    },

    { h2: "Time and a half vs double time", id: "half-vs-double" },
    {
      p: "Double time pays 2× your hourly pay instead of 1.5×, so each overtime hour earns an extra half of your hourly rate. At $20 an hour, time and a half is $30.00 an hour and double time is $40.00. With 40 regular hours:",
    },
    {
      table: {
        head: ["Overtime hours", "Overtime pay at 1.5×", "Week total at 1.5×", "Overtime pay at 2×", "Week total at 2×", "Difference"],
        rows: [
          ["5", "$150.00", "$950.00", "$200.00", "$1,000.00", "$50.00"],
          ["10", "$300.00", "$1,100.00", "$400.00", "$1,200.00", "$100.00"],
          ["20", "$600.00", "$1,400.00", "$800.00", "$1,600.00", "$200.00"],
        ],
        num: [0, 1, 2, 3, 4, 5],
        note: "Example rate of $20 an hour with 40 regular hours.",
      },
    },
    {
      p: "US federal law sets time and a half as the minimum for overtime hours; double time, where it is paid, comes from an employer's policy, an employment or union contract, or state law. Check your contract or handbook for the rate that applies to you.",
    },

    { h2: "Overtime rules in the US, UK and Europe", id: "rules" },
    {
      p: "<strong>United States.</strong> Under the Fair Labor Standards Act (FLSA), employees who are covered and not exempt must be paid at least one and one-half times their regular rate for hours worked over 40 in a workweek, according to the US Department of Labor. A workweek is a fixed, regularly recurring period of 168 hours (seven consecutive 24-hour periods), and hours cannot be averaged over two or more weeks. The FLSA does not require overtime pay for working on Saturdays, Sundays or holidays as such. Source: <a href=\"https://www.dol.gov/agencies/whd/overtime\" rel=\"noopener\">US Department of Labor, Overtime Pay</a>. The FLSA does not override a state law that sets a stricter standard (29 U.S.C. 218(a)), so where a state requires more, the state rule applies. The FLSA multiplier applies to the <em>regular rate</em>, which includes nondiscretionary bonuses and commissions as well as hourly pay, so if you earn those your overtime rate can be higher than 1.5 times your base hourly pay.",
    },
    {
      p: "<strong>United Kingdom.</strong> GOV.UK says employers do not have to pay workers for overtime, and that the employment contract will usually include details of any overtime pay rates and how they are worked out. Your average pay for the total hours you work must not fall below the National Minimum Wage. Source: <a href=\"https://www.gov.uk/overtime-your-rights\" rel=\"noopener\">GOV.UK, Overtime: your rights</a>.",
    },
    {
      p: "<strong>Europe.</strong> Overtime pay rates differ from country to country and often depend on the employment contract or a collective agreement. Check your contract, or ask your employer or a local advice service, for the rate that applies to you.",
    },
  ],
  faq: [
    {
      q: "How do I calculate overtime pay?",
      a: "Multiply your hourly pay by the overtime multiplier to get the overtime rate, then multiply by your overtime hours. At $20 an hour, time and a half is $30.00 an hour, so 5 overtime hours pay $150.00.",
    },
    {
      q: "What is time and a half?",
      a: "Overtime paid at 1.5 times your normal hourly pay. At $20 an hour, time and a half is $30.00 an hour; at £14 an hour it is £21.00.",
    },
    {
      q: "What is double time?",
      a: "Overtime paid at 2 times your normal hourly pay. At $20 an hour, double time is $40.00 an hour. It is not required by US federal law, but some employers, contracts and states provide it.",
    },
    {
      q: "Is overtime required by law in the US?",
      a: "For most covered, non-exempt employees, yes: the FLSA requires at least time and a half for hours worked over 40 in a workweek. Where a state law sets a stricter standard, the FLSA does not override it.",
    },
    {
      q: "Do UK employers have to pay overtime?",
      a: "Not at a set rate. GOV.UK says employers do not have to pay for overtime and that the contract usually sets any overtime rate, but your average pay for all hours worked must not fall below the National Minimum Wage.",
    },
    {
      q: "Is the result before or after tax?",
      a: "Before tax. The calculator shows gross pay. Use the paycheck calculator (US) or the take-home pay calculator (UK) to estimate pay after tax.",
    },
    {
      q: "What does average pay per hour mean?",
      a: "Your total pay for the week divided by all the hours you worked. At $20 an hour with 40 regular and 5 overtime hours at time and a half, it is $950.00 / 45 = $21.11 an hour.",
    },
  ],
  related: [
    "financial/salary-calculator",
    "financial/paycheck-calculator",
    "financial/uk-take-home-pay-calculator",
    "business/freelance-rate",
    "math/percentage-calculator",
    "time/time-duration-calculator",
  ],
};

export default content;
