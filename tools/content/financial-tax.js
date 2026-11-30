/**
 * Content pack: tax, salary-linked and retirement-planning calculators.
 * Slab tables mirror the rates hard-coded in each page's own script, so the
 * article and the tool can never drift apart silently.
 */

const related = {
  salary:   { href: '../business/salary-calculator.html', icon: '💼', title: 'Salary', color: 'orange' },
  ret:      { href: '../financial/retirement-calculator.html', icon: '🌴', title: 'Retirement', color: 'purple' },
  sip:      { href: '../financial/sip-calculator.html', icon: '📈', title: 'SIP', color: '' },
  emi:      { href: '../financial/emi-calculator.html', icon: '🧮', title: 'EMI', color: 'blue' },
  home:     { href: '../financial/home-loan-calculator.html', icon: '🏡', title: 'Home Loan', color: 'blue' },
  fd:       { href: '../financial/fd-calculator.html', icon: '🏦', title: 'Fixed Deposit', color: 'blue' },
  pct:      { href: '../math/percentage-calculator.html', icon: '％', title: 'Percentage', color: 'pink' },
};
const R = (...k) => k.map((x) => related[x]);

const RULES_CAVEAT = '<strong>Tax rules change.</strong> Slabs, deduction limits and rebate thresholds are revised in most budgets, and they differ by country. The figures here reflect the rates built into this calculator at the time of writing. Always confirm the current provisions, or speak to a qualified tax professional, before filing or making a decision based on them.';

module.exports = {
  categoryId: 'financial',
  categoryName: 'Financial Calculators',
  appCategory: 'FinanceApplication',

  pages: [

    /* ================================================== RETIREMENT ======= */
    {
      file: 'financial/retirement-calculator.html',
      name: 'Retirement Calculator',
      title: 'Retirement Calculator - Corpus &amp; Monthly SIP Needed | CalcHub',
      ogTitle: 'Retirement Calculator - Corpus &amp; Monthly SIP Needed',
      description: 'Free retirement calculator. Find the corpus you need, adjusted for inflation, and the monthly SIP required to reach it from your current savings.',
      keywords: 'retirement calculator, retirement corpus calculator, retirement planning calculator, how much to retire, retirement SIP calculator, inflation adjusted retirement',
      features: 'Inflation-adjusted corpus, existing savings lumpsum, required monthly SIP, separate pre and post retirement returns',
      howto: [
        { name: 'Enter your current and retirement age', text: 'These set how many years you have left to invest.' },
        { name: 'Enter your life expectancy', text: 'This determines how many years the corpus has to last.' },
        { name: 'Enter your current monthly expense', text: 'Use what you spend today; the calculator inflates it to your retirement date.' },
        { name: 'Add your existing savings', text: 'Enter any retirement savings you already hold as a lumpsum, so only the shortfall has to come from new investing.' },
        { name: 'Set inflation and return assumptions', text: 'Enter expected inflation, your pre-retirement return and the lower return you expect after retiring.' },
        { name: 'Read the required SIP', text: 'The panel shows the corpus you need and the monthly investment required to build it.' },
      ],
      body: [
        { h2: 'How much do you actually need to retire?', id: 'what' },
        { lead: 'Retirement planning comes down to one question: how large a pot of money do you need on your last working day so that it can pay your bills, rising with inflation, for the rest of your life? This calculator answers that, then works backwards to the monthly investment required to build it.' },
        { p: 'Two forces make the answer larger than most people expect. The first is inflation before retirement, which raises the cost of the lifestyle you are planning for. The second is inflation <em>during</em> retirement, which keeps raising it for another twenty or thirty years while you are no longer earning. A corpus that looks generous in today\'s money can be uncomfortably small by the time you actually need it.' },

        { takeaways: [
          'Your expenses at retirement will be far higher than today\'s in nominal terms - inflation compounds for decades.',
          'The corpus must survive inflation throughout retirement, not just up to it.',
          'Returns should be assumed lower after retiring, because the portfolio shifts towards safety.',
          'Existing savings reduce the required SIP substantially - enter them as a lumpsum.',
          'Every year you delay starting raises the required monthly investment sharply.',
        ] },

        { h2: 'How to use this retirement calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your current age and intended retirement age.</strong> The gap is your remaining accumulation period.',
          '<strong>Enter a life expectancy.</strong> Plan long rather than short - running out of money at 88 is a far worse error than leaving a surplus.',
          '<strong>Enter your current monthly expense</strong> in today\'s money. Exclude costs that will stop, such as a home loan EMI that will have ended, and include ones that will rise, such as healthcare.',
          '<strong>Enter your existing retirement savings</strong> as a lumpsum. This is compounded at your pre-retirement return, and only the shortfall has to be funded by new monthly investing.',
          '<strong>Set inflation</strong> to a realistic long-run figure for your country.',
          '<strong>Set two different return rates</strong> - a higher one while working and a lower one after retiring, when the portfolio becomes more conservative.',
        ] },

        { h2: 'How the calculation works', id: 'formula' },
        { h3: 'Step 1 - your expense at retirement' },
        { formula: 'Future expense = Current expense × (1 + inflation)<sup>years to retirement</sup>' },
        { h3: 'Step 2 - the corpus that funds it' },
        { p: 'The corpus must pay an inflating income for the whole of retirement, so it is valued using the <em>real</em> rate of return - the amount by which your post-retirement return exceeds inflation:' },
        { formula: 'Real rate = (1 + post-retirement return) / (1 + inflation) - 1<br><br>Corpus = Annual expense at retirement × [1 - (1 + real rate)<sup>-retirement years</sup>] / real rate' },
        { h3: 'Step 3 - the monthly SIP required' },
        { p: 'Any lumpsum you already hold is grown to retirement first, and only the shortfall needs new investment:' },
        { formula: 'Shortfall = Corpus - Existing savings × (1 + pre-retirement return)<sup>years</sup><br><br>SIP = Shortfall × r / [((1 + r)<sup>n</sup> - 1) × (1 + r)]' },
        { callout: '<strong>Why the real rate matters so much.</strong> If your portfolio earns 7% after retiring while inflation runs at 6%, your real return is only about 0.94% - almost nothing. The corpus has to be large enough to fund the withdrawals almost entirely from capital. Small changes to either assumption move the required corpus dramatically, which is why it is worth running several scenarios.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Age 30, retiring at 60, life expectancy 85, current monthly expense 50,000, inflation 6%, 12% return while working and 7% after:' },
        { ul: [
          'Monthly expense at 60 = 50,000 × (1.06)<sup>30</sup> ≈ <strong>2,87,175</strong>',
          'Real post-retirement rate ≈ 0.94%',
          'Corpus needed at 60 ≈ <strong>7,64,27,465</strong>',
          'Required monthly SIP from zero ≈ <strong>21,651</strong>',
        ] },
        { p: 'Now suppose you already have 10,00,000 saved. That lumpsum compounds to about 2,99,59,922 by 60 on its own, leaving a much smaller shortfall - and the required SIP falls to roughly <strong>13,164</strong> a month. Existing savings do a great deal of the work, which is exactly why the field is there.' },

        { h2: 'The cost of starting late', id: 'delay' },
        { p: 'For the same target corpus at 60, with no existing savings and a 12% return:' },
        { table: {
          head: ['Start age', 'Years to invest', 'Required monthly SIP'],
          num: [1, 2],
          rows: [
            ['25', '35', '11,767'],
            ['30', '30', '21,651'],
            ['35', '25', '40,275'],
            ['40', '20', '76,493'],
            ['45', '15', '1,51,469'],
          ],
          note: 'Every five years of delay roughly doubles the monthly amount required. Starting at 45 costs nearly thirteen times as much per month as starting at 25.',
        } },

        { h2: 'Choosing sensible assumptions', id: 'assumptions' },
        { ul: [
          '<strong>Inflation.</strong> Use a long-run figure rather than the current headline rate. Personal inflation - especially healthcare and education - often runs above the published index.',
          '<strong>Pre-retirement return.</strong> With a long horizon and a mostly-equity portfolio, 10-12% is a conventional assumption.',
          '<strong>Post-retirement return.</strong> Assume less, typically 6-8%, because the portfolio shifts towards debt to protect against sequence-of-returns risk.',
          '<strong>Life expectancy.</strong> Plan to at least 85, and to 90 if there is longevity in your family. The cost of over-planning is a surplus; the cost of under-planning is destitution at 87.',
          '<strong>Expenses.</strong> Some fall in retirement (commuting, the mortgage, supporting children) while others rise sharply (healthcare, insurance premiums, help around the house).',
        ] },
        { callout: '<strong>Sequence-of-returns risk.</strong> A bad market in the first few years of retirement is far more damaging than the same fall later, because you are selling assets to live on while prices are low. This is why most plans move towards a more conservative mix as retirement approaches, and why keeping two to three years of expenses in cash or short-term debt at retirement is a common precaution.' },

        { h2: 'What the calculator does not model', id: 'limits' },
        { ul: [
          '<strong>Pension or social security income,</strong> which would reduce the corpus you need. Subtract any guaranteed income from your expense figure before entering it.',
          '<strong>Tax on withdrawals,</strong> which reduces the spendable value of the corpus.',
          '<strong>Lump-sum future expenses</strong> such as a child\'s wedding or a house purchase.',
          '<strong>Market volatility.</strong> Real returns arrive unevenly; a constant-rate model always looks smoother than reality.',
          '<strong>Any inheritance you intend to leave,</strong> which requires the corpus to outlive you rather than run to zero.',
        ] },
      ],
      faq: [
        { q: 'How much money do I need to retire?', a: 'Enough to fund your inflation-adjusted expenses for the whole of retirement. For someone aged 30 spending 50,000 a month today, retiring at 60 with 6 percent inflation and a 7 percent post-retirement return, the corpus works out to roughly 7.64 crore - because that 50,000 becomes about 2,87,175 a month by the time they retire.' },
        { q: 'How does this retirement calculator work?', a: 'It inflates your current monthly expense to your retirement date, values the stream of inflation-adjusted withdrawals over your retirement years using the real rate of return, then works backwards to the monthly SIP needed to reach that corpus - after first growing any savings you already have.' },
        { q: 'Can I include my existing savings?', a: 'Yes. Enter them in the retirement savings field. The calculator compounds that lumpsum at your pre-retirement return and subtracts it from the corpus needed, so only the shortfall has to come from new monthly investing. In the worked example, 10 lakh of existing savings cuts the required SIP from about 21,651 to about 13,164.' },
        { q: 'What inflation rate should I use?', a: 'Use a long-run average rather than the current headline figure - commonly 5 to 7 percent in India. Bear in mind that personal inflation, particularly for healthcare and education, often runs above the published index, so erring slightly high is the safer error.' },
        { q: 'Why are the pre and post retirement return rates different?', a: 'Before retiring you have decades to ride out volatility, so a mostly-equity portfolio and a higher assumed return are reasonable. After retiring you are drawing money out and cannot afford a deep drawdown, so the portfolio shifts towards debt and the expected return falls accordingly.' },
        { q: 'What is the 4 percent rule and does it apply here?', a: 'The 4 percent rule is an American guideline suggesting you can withdraw 4 percent of your corpus in the first year and adjust for inflation thereafter. It assumes historical US returns and a 30-year retirement. This calculator does something more direct and more transportable: it values your actual expenses at your actual assumptions.' },
        { q: 'What happens if I start planning late?', a: 'The required monthly investment rises steeply, roughly doubling with every five years of delay. Reaching the same corpus costs about 11,767 a month if you start at 25, but about 1,51,469 a month if you start at 45. If you are starting late, the realistic levers are working longer, saving far more aggressively, or planning for lower expenses.' },
        { q: 'Should I include my pension or provident fund?', a: 'Any guaranteed pension income reduces the corpus you need, so subtract it from your monthly expense figure before entering it. Provident fund balances and existing NPS holdings are better entered in the retirement savings field, where they are compounded to your retirement date.' },
        { q: 'How long should I assume I will live?', a: 'Plan to at least 85, and to 90 if there is longevity in your family. Under-planning is far more costly than over-planning: a surplus becomes an inheritance, while a shortfall means running out of money at an age when returning to work is not an option.' },
        { q: 'Does the calculator account for tax on withdrawals?', a: 'No. It projects the gross corpus and gross withdrawals. Depending on where the money sits, withdrawals may attract capital gains tax or be taxed as income, which reduces what you can actually spend. Building in a margin above the calculated corpus is prudent.' },
      ],
      related: R('sip', 'fd', 'salary', 'emi', 'home', 'pct'),
    },
  ],
};
