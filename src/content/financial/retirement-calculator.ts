// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30. Every figure comes from
// tools/figures/retirement-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Retirement Calculator",
  intro: "Estimate the savings you need at retirement and the monthly investment required to reach it.",
  title: "Retirement Calculator - How Much Do I Need to Retire?",
  ogTitle: "Retirement Calculator - How Much Do I Need to Retire?",
  description: "Free retirement calculator. Estimate the savings you need at retirement, adjusted for inflation, and the monthly investment required to get there.",
  keywords: "retirement calculator, retirement savings calculator, how much do I need to retire, retirement planning calculator, pension calculator, retirement income calculator, inflation adjusted retirement",
  features: "Inflation-adjusted retirement savings target, existing savings, required monthly investment, separate returns before and after retirement, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your ages", text: "Set your current age, the age you plan to retire and the age you want your savings to last until." },
    { name: "Enter your monthly spending", text: "Type the monthly amount, in today's money, that your savings will need to cover in retirement after any pension income." },
    { name: "Add existing savings", text: "Enter what you have already saved for retirement, if anything." },
    { name: "Set your assumptions", text: "Enter an inflation rate and the returns you want to assume before and after retirement." },
    { name: "Read your target", text: "The panel shows the savings needed at retirement and the monthly investment required to reach it." },
  ],
  body: [
    { h2: "What this retirement calculator tells you", id: "what" },
    {
      lead: "This calculator answers two questions: how large a pot of savings you need on the day you retire, and how much you would need to invest each month from now until then to build it. It adjusts for inflation and lets you set different returns before and after retirement.",
    },
    {
      p: "It works in any currency and for any kind of retirement saving: a 401(k) or IRA in the US, a workplace or personal pension or an ISA in the UK, or an ordinary investment account. It does not model the tax rules, contribution limits or employer contributions of any particular account, because those differ by country and change over time.",
    },
    {
      takeaways: [
        "Your spending is inflated from today's money to the year you retire.",
        "The savings target is the amount that can fund that spending, rising with inflation, for every year of retirement.",
        "Existing savings grow at the pre-retirement return and reduce what you still need to invest.",
        "Starting earlier cuts the monthly amount sharply, even though the target itself is larger.",
        "Every result depends on assumptions about returns and inflation that nobody can know in advance.",
      ],
    },
    {
      callout: "<strong>This is a planning estimate, not advice.</strong> Returns are not guaranteed, inflation varies, and lifespans are uncertain. Tax rules and pension rules differ by country and change over time; none are modeled here. For decisions with large consequences, speak to a qualified, regulated financial adviser.",
      warn: true,
    },
    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Set your current age, retirement age and life expectancy.</strong> Life expectancy is the age your money needs to last until. Choosing a later age than average is the cautious option, because running out early is the bigger risk.",
        "<strong>Enter your monthly expenses in today's money.</strong> Think about what you expect to spend in retirement, then subtract any income you expect from other sources, such as Social Security, the UK State Pension or a defined-benefit pension. What is left is what your savings must cover.",
        "<strong>Enter retirement savings so far</strong>, if any.",
        "<strong>Enter your assumptions:</strong> an inflation rate, a return before retirement and a return after retirement. The calculator starts at 3%, 7% and 5% as illustrative values; change them to suit your own view.",
        "<strong>Read the results:</strong> the savings needed at retirement, your monthly expenses at retirement in future money, and the monthly investment required.",
      ],
    },
    { h2: "How the calculation works", id: "formula" },
    {
      p: "The calculator works in four steps.",
    },
    {
      p: "<strong>1. Inflate your expenses.</strong> Today's monthly spending is grown at the inflation rate until the year you retire:",
    },
    {
      formula: "E<sub>ret</sub> = E × (1 + inflation)<sup>years to retirement</sup>",
    },
    {
      p: "<strong>2. Find the savings needed.</strong> Your spending keeps rising with inflation during retirement, while the remaining savings earn the post-retirement return. The calculator combines the two into a real (after-inflation) rate and works out the lump sum that can pay for every year of retirement:",
    },
    {
      formula: "Needed = E<sub>ret</sub> × 12 × [1 - (1 + g)<sup>-Y</sup>] ÷ g",
      where: [
        "g = Real return = (1 + post-retirement return) ÷ (1 + inflation) - 1",
        "Y = Years in retirement = life expectancy - retirement age",
      ],
    },
    {
      p: "<strong>3. Grow your existing savings</strong> at the pre-retirement return until retirement, and subtract them from the target to find the shortfall.",
    },
    {
      p: "<strong>4. Find the monthly investment.</strong> The shortfall is spread over the months until retirement, with each payment made at the start of the month and compounding monthly at the pre-retirement return.",
    },
    { h2: "Worked example using the calculator's starting values", id: "example" },
    {
      p: "A 30-year-old plans to retire at 65 and wants savings to last to 85. They expect to need $3,000 a month in today's money from savings, have nothing saved yet, and assume 3% inflation, a 7% return before retirement and 5% after.",
    },
    {
      ul: [
        "Years to retire: <strong>35</strong>; years in retirement: <strong>20</strong>",
        "Monthly expenses at retirement: $3,000 grown at 3% for 35 years = <strong>$8,442</strong>, or $101,299 in the first year",
        "Real return in retirement: 1.05 ÷ 1.03 - 1 ≈ 1.94%",
        "Savings needed at retirement: <strong>$1,665,734</strong>",
        "Monthly investment required: <strong>$920</strong>",
      ],
    },
    {
      p: "The target looks large because it is in future money. $8,442 a month in 35 years buys roughly what $3,000 buys today if inflation averages 3%. Over 35 years, the $920 monthly payments add up to about $386,191 of your own money; the assumed returns supply the rest.",
    },
    {
      p: "If the same person already had $50,000 saved, the monthly amount would fall to $625. With $100,000 saved, it would be $330.",
    },
    { h2: "The cost of waiting", id: "delay" },
    {
      p: "The single biggest factor you control is when you start. Here are the same assumptions with different starting ages, all retiring at 65 with nothing saved:",
    },
    {
      table: {
        head: ["Start age", "Years to retire", "Savings needed", "Monthly investment", "Total you pay in"],
        num: [1, 2, 3, 4],
        rows: [
          ["25", "40", "$1,931,042", "$731", "$351,082"],
          ["30", "35", "$1,665,734", "$920", "$386,191"],
          ["35", "30", "$1,436,877", "$1,171", "$421,547"],
          ["40", "25", "$1,239,462", "$1,521", "$456,357"],
          ["45", "20", "$1,069,171", "$2,041", "$489,729"],
          ["50", "15", "$922,276", "$2,893", "$520,715"],
        ],
        note: "$3,000 a month in today's money, retire at 65, savings last to 85, 3% inflation, 7% return before and 5% after retirement, no existing savings.",
      },
    },
    {
      p: "The target falls for later starters only because there are fewer years of inflation between now and retirement, so the same $3,000 grows less in future money. Despite the smaller target, the monthly amount nearly quadruples between starting at 25 and starting at 50, and the total paid in rises too, because there is less time for returns to do the work.",
    },
    { h2: "How the assumptions change the answer", id: "assumptions" },
    {
      p: "Small changes in any assumption move the target a long way over a 35-year horizon. Each row changes one input from the starting values and leaves the rest alone:",
    },
    {
      table: {
        head: ["Change from starting values", "Savings needed", "Monthly investment"],
        num: [1, 2],
        rows: [
          ["None (starting values)", "$1,665,734", "$920"],
          ["Inflation 2% instead of 3%", "$1,076,968", "$594"],
          ["Inflation 4% instead of 3%", "$2,573,492", "$1,421"],
          ["Return before retirement 5%", "$1,665,734", "$1,460"],
          ["Return before retirement 8%", "$1,665,734", "$721"],
          ["Return after retirement 3%", "$2,025,981", "$1,118"],
          ["Return after retirement 6%", "$1,519,321", "$839"],
          ["Savings last to 90", "$1,991,299", "$1,099"],
          ["Savings last to 95", "$2,287,017", "$1,262"],
        ],
        note: "Starting values: age 30, retire at 65, savings last to 85, $3,000 a month in today's money, no existing savings, 3% inflation, 7% return before and 5% after retirement.",
      },
    },
    {
      p: "Inflation has the largest effect on the target, because it acts twice: it raises your spending before retirement and keeps raising it during retirement. The pre-retirement return does not change the target at all, only how hard it is to reach. Planning for a longer life costs more each month, but running out of money at 85 is a far worse outcome than having some left.",
    },
    { h2: "Retiring earlier or later", id: "retirement-age" },
    {
      p: "Moving the retirement age changes three things at once: how long you save, how long the money must last, and how much inflation builds up before you stop working.",
    },
    {
      table: {
        head: ["Retirement age", "Years in retirement", "Savings needed", "Monthly investment"],
        num: [1, 2, 3],
        rows: [
          ["60", "25", "$1,717,712", "$1,400"],
          ["65", "20", "$1,665,734", "$920"],
          ["67", "18", "$1,619,449", "$768"],
          ["70", "15", "$1,515,529", "$574"],
        ],
        note: "Age 30 today, savings last to 85, $3,000 a month in today's money, 3% inflation, 7% return before and 5% after retirement, no existing savings.",
      },
    },
    {
      p: "Retiring at 60 instead of 65 raises the monthly amount from $920 to $1,400. Working to 70 brings it down to $574.",
    },
    { h2: "Other income reduces what you need", id: "other-income" },
    {
      p: "Most people will have some retirement income that does not come from their own savings: Social Security in the US, the State Pension in the UK, a state pension elsewhere in Europe, or a defined-benefit pension from an employer. The calculator does not ask for these separately, so subtract them from your expected spending before you enter it.",
    },
    {
      p: "For example, if you expect to spend $3,000 a month and anticipate $1,000 a month from a state or employer pension in today's money, enter $2,000. With the other starting values unchanged, the target falls from $1,665,734 to $1,110,489 and the monthly investment from $920 to $613. Check your own expected pension through the official source for your country, since entitlement rules change.",
    },
    { h2: "What the calculator does not include", id: "limits" },
    {
      ul: [
        "<strong>Tax.</strong> Contributions, growth and withdrawals may all be taxed differently depending on the account and the country. If withdrawals will be taxed, the spending you enter should include the tax you expect to pay.",
        "<strong>Employer contributions.</strong> If your employer adds to your pension or 401(k), the monthly investment shown is the total needed from everyone, not just from you.",
        "<strong>Changing spending.</strong> Many people spend differently at different stages of retirement. The calculator assumes one level, rising with inflation.",
        "<strong>Market swings.</strong> Real returns vary from year to year. A bad run of returns early in retirement can do more damage than the average suggests.",
        "<strong>Rising contributions.</strong> The monthly amount is fixed. If you expect your income to rise, the <a href=\"/financial/investment-calculator\">investment calculator</a> can model a contribution that increases each year.",
      ],
    },
    {
      p: "Revisit the calculation every year or two. Your savings, income and assumptions will change, and an early correction is far cheaper than a late one. For a guaranteed-rate part of your savings, see the <a href=\"/financial/cd-calculator\">CD calculator</a>.",
    },
  ],
  faq: [
    {
      q: "How much do I need to retire?",
      a: "It depends on your spending, how long retirement lasts, inflation and returns. Using this calculator's starting values, a 30-year-old needing $3,000 a month in today's money from savings, retiring at 65 and planning to 85, needs about $1,665,734 at retirement. Changing any input changes the answer, so enter your own figures.",
    },
    {
      q: "Why is the savings target so large?",
      a: "Because it is in future money. At 3% inflation, $3,000 a month today becomes $8,442 a month after 35 years, and the savings must pay that, rising each year, for the whole of retirement. Comparing it with today's prices makes it look larger than it is in real terms.",
    },
    {
      q: "What inflation rate and returns should I use?",
      a: "There is no correct answer, because future inflation and returns are unknown. The calculator starts at 3% inflation, 7% before retirement and 5% after as illustrative values. Try more cautious figures, such as a lower return or higher inflation, to see how much margin you would want.",
    },
    {
      q: "Should I include Social Security or the State Pension?",
      a: "Yes, by subtracting it from the spending you enter. The calculator only works out what your own savings must cover, so enter your expected monthly spending minus any pension income you expect, in today's money.",
    },
    {
      q: "Does this work for a 401(k), IRA, ISA or pension?",
      a: "Yes, as a target for your total retirement savings across all accounts. It does not apply any account's tax treatment, contribution limits or withdrawal rules, which differ by country and change over time.",
    },
    {
      q: "How much does starting later cost?",
      a: "A lot. With the starting assumptions, someone who starts at 25 needs $731 a month, someone who starts at 40 needs $1,521, and someone who starts at 50 needs $2,893, all to retire at 65.",
    },
    {
      q: "Why are there separate returns before and after retirement?",
      a: "Many people move to lower-risk investments as they approach and enter retirement, which usually means lower expected returns. The pre-retirement return drives how fast your savings grow; the post-retirement return affects how large the target needs to be.",
    },
    {
      q: "What life expectancy should I enter?",
      a: "Enter the age your money needs to last until, not your average life expectancy. Because running out of money is the bigger risk, a later age is the cautious choice. With the starting values, planning to 95 instead of 85 raises the target from $1,665,734 to $2,287,017.",
    },
    {
      q: "Does the monthly investment include employer contributions?",
      a: "It is the total monthly amount needed, from whatever source. If your employer contributes to your pension or 401(k), your own share can be lower by that amount.",
    },
    {
      q: "Is this financial advice?",
      a: "No. It is a planning estimate based on fixed assumptions you choose. Returns are not guaranteed and rules on tax and pensions change, so treat the result as a starting point and consider speaking to a qualified, regulated adviser.",
    },
  ],
  related: [
    "financial/401k-calculator",
    "financial/inflation-calculator",
    "financial/investment-calculator",
    "financial/cd-calculator",
    "business/salary-calculator",
    "financial/loan-calculator",
    "financial/mortgage-calculator",
    "math/percentage-calculator"
  ],
};

export default content;
