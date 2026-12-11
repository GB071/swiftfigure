// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers 2026-11-30. Every figure comes from
// tools/figures/retirement-calculator.mts. Drawdown section added 2026-12-10;
// the facts in it come from the official pages in RETIREMENT_SOURCES.
import type { ToolContent } from "@/site/types";
import { RETIREMENT_SOURCES } from "@/formulas/savings";

const content: ToolContent = {
  h1: "Retirement Calculator",
  intro: "Estimate the savings you need at retirement, the monthly investment required to reach it, and how long the money lasts once you start drawing it.",
  title: "Retirement Calculator - How Much Do I Need to Retire?",
  ogTitle: "Retirement Calculator - How Much Do I Need to Retire?",
  description: "Free retirement calculator. Work out the savings you need, the monthly investment to get there, and how long the money lasts in retirement.",
  keywords: "retirement calculator, retirement savings calculator, how much do I need to retire, retirement planning calculator, pension calculator, retirement income calculator, inflation adjusted retirement",
  features: "Inflation-adjusted retirement savings target, existing savings, required monthly investment, separate returns before and after retirement, how long savings last in retirement, sustainable yearly withdrawal, year-by-year table and chart, multi-currency",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your ages", text: "Set your current age, the age you plan to retire and the age you want your savings to last until." },
    { name: "Enter your monthly spending", text: "Type the monthly amount, in today's money, that your savings will need to cover in retirement after any pension income." },
    { name: "Add existing savings", text: "Enter what you have already saved for retirement, if anything." },
    { name: "Set your assumptions", text: "Enter an inflation rate and the returns you want to assume before and after retirement." },
    { name: "Read your target", text: "The panel shows the savings needed at retirement and the monthly investment required to reach it." },
    { name: "Check how long it lasts", text: "Under More options, enter what you will really save each month and the yearly amount you plan to withdraw. The panel shows the age your money lasts until, and the table shows every year of saving and drawing." },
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
        "<strong>Open More options to change the assumptions:</strong> an inflation rate, a return before retirement and a return during retirement. The calculator starts at 3%, 7% and 5% as illustrative values; change them to suit your own view.",
        "<strong>Read the results:</strong> the savings needed at retirement, your monthly expenses at retirement in future money, and the monthly investment required.",
        "<strong>Test your real plan.</strong> Also under More options, enter the amount you will actually save each month and the yearly withdrawal you plan to take in retirement, in today's money. Leave them blank to use the required monthly amount and your monthly expenses × 12. The result shows the age your money lasts until.",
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
      p: "<strong>4. Find the monthly investment.</strong> The shortfall is spread over the months until retirement, with each payment made at the start of the month. The monthly rate is the one that compounds to the yearly return over 12 months, (1 + return)<sup>1/12</sup> - 1, so monthly saving and existing savings both grow at exactly the return you enter.",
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
        "Monthly investment required: <strong>$968</strong>",
      ],
    },
    {
      p: "The target looks large because it is in future money. $8,442 a month in 35 years buys roughly what $3,000 buys today if inflation averages 3%. Over 35 years, the $968 monthly payments add up to about $406,491 of your own money; the assumed returns supply the rest.",
    },
    {
      p: "If the same person already had $50,000 saved, the monthly amount would fall to $658. With $100,000 saved, it would be $347.",
    },
    { h2: "How long will the money last?", id: "drawdown" },
    {
      p: "Saving is only half of retirement planning. The calculator also follows your savings after you stop work: each year the remaining balance earns the return during retirement, then that year's withdrawal is taken out. You set the withdrawal in today's money and it rises with inflation every year, so it keeps buying the same amount. The result is the age your money lasts until, or \"past age 100\" if it is still there at 100. The year-by-year table and chart below the calculator show both phases.",
    },
    {
      p: "With the starting values the answer is age 85, because saving the required $968 a month builds exactly the $1,665,734 needed. The withdrawal starts at $36,000 a year in today's money ($3,000 × 12). Withdrawals are taken at the end of each year, so the first one, at age 66, is $104,338 in that year's prices, and the last, at age 85, is $182,957.",
    },
    {
      p: "The calculator also solves the question the other way round: the yearly withdrawal, in today's money, that your savings could pay until your life expectancy. With the starting values it is $36,000, the amount you planned to spend.",
    },
    { h3: "If you save a different amount" },
    {
      table: {
        head: ["Saved each month", "Savings at retirement", "Money lasts until", "Yearly withdrawal that lasts to 85"],
        num: [0, 1, 2, 3],
        rows: [
          ["$500", "$860,545", "Age 74", "$18,598"],
          ["$750", "$1,290,818", "Age 79", "$27,897"],
          ["$968 (required)", "$1,665,734", "Age 85", "$36,000"],
          ["$1,000", "$1,721,090", "Age 85", "$37,196"],
          ["$1,250", "$2,151,363", "Age 92", "$46,495"],
          ["$1,500", "$2,581,635", "Past age 100", "$55,795"],
        ],
        note: "Age 30, retire at 65, withdrawing $36,000 a year in today's money rising with 3% inflation, 7% return before and 5% during retirement, no existing savings. Withdrawals in the last column are in today's money.",
      },
    },
    { h3: "If you withdraw a different amount" },
    {
      p: "Keeping the required $968 a month, a smaller withdrawal stretches the money and a larger one shortens it: $30,000 a year in today's money lasts until age 90, $33,000 until 87, $40,000 until 82 and $45,000 until 80. The return during retirement matters too. Saving $968 a month and withdrawing $36,000, the money lasts until age 81 at a 3% return, 83 at 4% and 87 at 6%.",
    },
    {
      callout: "<strong>Real returns are not smooth.</strong> The calculator uses the same return every year. In practice a run of poor returns in the first years of retirement, while withdrawals continue, can empty a pot sooner than the average return suggests. Leaving a margin, by planning to a later age or withdrawing a little less, protects against this.",
    },
    { h3: "Rules of thumb, FIRE and the 4% rule" },
    {
      p: "You will often see the \"4% rule\": withdraw about 4% of your savings in the first year of retirement, then raise the amount with inflation. It comes from research on historical US market returns and is a commonly cited rule of thumb, not a guarantee; it does not know your returns, fees, taxes or how long you will live. People following FIRE (financial independence, retire early) often use it to set a savings target, but an early retirement means the money must last longer. This calculator lets you test your own withdrawal and returns instead of relying on a single percentage.",
    },
    { h3: "Accounts and pensions that affect drawdown" },
    {
      ul: [
        "<strong>Roth IRA (US).</strong> According to the IRS, you cannot deduct contributions to a Roth IRA, qualified distributions are tax-free if you satisfy the requirements, and you can leave amounts in your Roth IRA as long as you live.",
        "<strong>Personal pensions and SIPPs (UK).</strong> GOV.UK says you cannot normally take money from a personal pension before 55 (rising to 57 from 6 April 2028, per HMRC), and that you can usually take up to 25% of the pot as a tax-free lump sum, up to £268,275 unless you have a protected allowance.",
        "<strong>The UK State Pension.</strong> GOV.UK gives the full rate of the new State Pension as £241.30 a week. You need 10 qualifying years on your National Insurance record to get any new State Pension, and 35 qualifying years for the full rate if your record started after April 2016.",
      ],
    },
    {
      p: "The calculator does not apply any of these rules. Subtract pension income from the withdrawal you enter, and include any tax you expect to pay on withdrawals, as described below. Rules change, so check the official pages listed under Sources.",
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
          ["25", "40", "$1,931,042", "$777", "$372,921"],
          ["30", "35", "$1,665,734", "$968", "$406,491"],
          ["35", "30", "$1,436,877", "$1,222", "$439,836"],
          ["40", "25", "$1,239,462", "$1,574", "$472,195"],
          ["45", "20", "$1,069,171", "$2,095", "$502,739"],
          ["50", "15", "$922,276", "$2,948", "$530,614"],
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
          ["None (starting values)", "$1,665,734", "$968"],
          ["Inflation 2% instead of 3%", "$1,076,968", "$626"],
          ["Inflation 4% instead of 3%", "$2,573,492", "$1,495"],
          ["Return before retirement 5%", "$1,665,734", "$1,497"],
          ["Return before retirement 8%", "$1,665,734", "$772"],
          ["Return after retirement 3%", "$2,025,981", "$1,177"],
          ["Return after retirement 6%", "$1,519,321", "$883"],
          ["Savings last to 90", "$1,991,299", "$1,157"],
          ["Savings last to 95", "$2,287,017", "$1,329"],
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
          ["60", "25", "$1,717,712", "$1,461"],
          ["65", "20", "$1,665,734", "$968"],
          ["67", "18", "$1,619,449", "$811"],
          ["70", "15", "$1,515,529", "$610"],
        ],
        note: "Age 30 today, savings last to 85, $3,000 a month in today's money, 3% inflation, 7% return before and 5% after retirement, no existing savings.",
      },
    },
    {
      p: "Retiring at 60 instead of 65 raises the monthly amount from $968 to $1,461. Working to 70 brings it down to $610.",
    },
    { h2: "Other income reduces what you need", id: "other-income" },
    {
      p: "Most people will have some retirement income that does not come from their own savings: Social Security in the US, the State Pension in the UK, a state pension elsewhere in Europe, or a defined-benefit pension from an employer. The calculator does not ask for these separately, so subtract them from your expected spending before you enter it.",
    },
    {
      p: "For example, if you expect to spend $3,000 a month and anticipate $1,000 a month from a state or employer pension in today's money, enter $2,000. With the other starting values unchanged, the target falls from $1,665,734 to $1,110,489 and the monthly investment from $968 to $645. Check your own expected pension through the official source for your country, since entitlement rules change.",
    },
    { h2: "What the calculator does not include", id: "limits" },
    {
      ul: [
        "<strong>Tax.</strong> Contributions, growth and withdrawals may all be taxed differently depending on the account and the country. If withdrawals will be taxed, the spending you enter should include the tax you expect to pay.",
        "<strong>Employer contributions.</strong> If your employer adds to your pension or 401(k), the monthly investment shown is the total needed from everyone, not just from you.",
        "<strong>Changing spending.</strong> Many people spend differently at different stages of retirement. The calculator assumes one level, rising with inflation.",
        "<strong>Market swings.</strong> Real returns vary from year to year. A bad run of returns early in retirement can do more damage than the average suggests; the drawdown projection uses one fixed return.",
        "<strong>Rising contributions.</strong> The monthly amount is fixed. If you expect your income to rise, the <a href=\"/financial/investment-calculator\">investment calculator</a> can model a contribution that increases each year.",
      ],
    },
    {
      p: "Revisit the calculation every year or two. Your savings, income and assumptions will change, and an early correction is far cheaper than a late one. For a guaranteed-rate part of your savings, see the <a href=\"/financial/cd-calculator\">CD calculator</a>.",
    },
  ],
  sources: RETIREMENT_SOURCES,
  faq: [
    {
      q: "How long will my retirement savings last?",
      a: "Enter your plan, then open More options and type what you will save each month and the yearly amount you plan to withdraw in today's money. The panel shows the age the money lasts until. With the starting values, saving $500 a month instead of the required $968 makes the money last until age 74 instead of 85.",
    },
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
      a: "A lot. With the starting assumptions, someone who starts at 25 needs $777 a month, someone who starts at 40 needs $1,574, and someone who starts at 50 needs $2,948, all to retire at 65.",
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
    "financial/salary-calculator",
    "financial/loan-calculator",
    "financial/mortgage-calculator",
    "math/percentage-calculator"
  ],
};

export default content;
