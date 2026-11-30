/**
 * Content pack: investment & savings calculators.
 * All illustrative figures were produced with tools/verify-figures.js and match
 * the maths used by each calculator's own script.
 */

const related = {
  sip:      { href: '../financial/sip-calculator.html', icon: '📈', title: 'SIP', color: '' },
  mf:       { href: '../financial/mutual-fund-calculator.html', icon: '📊', title: 'Mutual Fund', color: '' },
  ppf:      { href: '../financial/ppf-calculator.html', icon: '🛡️', title: 'PPF', color: '' },
  fd:       { href: '../financial/fd-calculator.html', icon: '🏦', title: 'Fixed Deposit', color: 'blue' },
  rd:       { href: '../financial/rd-calculator.html', icon: '🔁', title: 'Recurring Deposit', color: 'pink' },
  nps:      { href: '../financial/nps-calculator.html', icon: '🏛️', title: 'NPS', color: 'orange' },
  ret:      { href: '../financial/retirement-calculator.html', icon: '🌴', title: 'Retirement', color: 'purple' },
  ci:       { href: '../financial/compound-interest-calculator.html', icon: '🔢', title: 'Compound Interest', color: 'purple' },
  emi:      { href: '../financial/emi-calculator.html', icon: '🏠', title: 'EMI', color: 'blue' },
};
const R = (...keys) => keys.map((k) => related[k]);

module.exports = {
  categoryId: 'financial',
  categoryName: 'Financial Calculators',
  appCategory: 'FinanceApplication',

  pages: [

    /* ================================================== MUTUAL FUND ====== */
    {
      file: 'financial/mutual-fund-calculator.html',
      name: 'Mutual Fund Calculator',
      title: 'Mutual Fund Calculator - SIP &amp; Lumpsum Returns | CalcHub',
      ogTitle: 'Mutual Fund Calculator - SIP &amp; Lumpsum Returns',
      description: 'Free mutual fund calculator for SIP and lumpsum investments. Estimate maturity value, total returns and wealth gained over any time period.',
      keywords: 'mutual fund calculator, mutual fund return calculator, SIP calculator, lumpsum calculator, MF returns, mutual fund maturity calculator',
      features: 'SIP mode, Lumpsum mode, SIP plus Lumpsum mode, multi-currency, returns breakdown',
      howto: [
        { name: 'Choose the investment mode', text: 'Pick the SIP tab for monthly investing or the Lumpsum tab for a one-time investment.' },
        { name: 'Enter the amount', text: 'Type the monthly instalment or the one-time amount, depending on the tab you selected.' },
        { name: 'Set the expected return and tenure', text: 'Enter the annual return you expect from the fund and the number of years you will stay invested.' },
        { name: 'Review the projection', text: 'Read the maturity value, invested amount and estimated returns in the results panel.' },
      ],
      body: [
        { h2: 'What is a mutual fund calculator?', id: 'what' },
        { lead: 'A mutual fund calculator projects what your investment in a mutual fund could grow to. It works for both ways of investing - a monthly SIP and a one-time lumpsum - and separates the maturity value into the money you contributed and the money compounding produced.' },
        { p: 'A mutual fund pools money from many investors and hands it to a professional manager who buys a portfolio of stocks, bonds or both. You own units of that pool, and their value moves with the value of the underlying holdings. Because returns are market-linked rather than fixed, no calculator can promise a number - what it can do is turn your assumption about the return rate into a concrete projection you can plan against.' },

        { takeaways: [
          'Use the SIP tab for regular monthly investing and the Lumpsum tab for a one-time amount - both are on this page.',
          'Switching tabs recalculates instantly, so you can compare the two approaches for the same money.',
          'Equity funds are usually modelled at 10-12%, hybrid at 8-10%, debt at 6-7%.',
          'Returns shown are gross - expense ratio is normally already inside quoted fund returns, but tax is not.',
          'Longer tenures change the outcome far more than larger instalments.',
        ] },

        { h2: 'How to use this mutual fund calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Pick your mode.</strong> The SIP tab models a monthly instalment; the Lumpsum tab models a single one-time investment.',
          '<strong>Enter the amount.</strong> Use the number box for precision or the slider to explore.',
          '<strong>Set the expected annual return</strong> based on the fund category you are considering.',
          '<strong>Set the tenure in years</strong> - ideally the actual date you need the money, not a round number.',
          '<strong>Compare scenarios.</strong> Run the same goal at 8%, 10% and 12% so you know your range rather than a single point estimate.',
        ] },

        { h2: 'The formulas behind the projection', id: 'formula' },
        { h3: 'For a monthly SIP' },
        { formula: 'FV = P × [((1 + r)<sup>n</sup> - 1) / r] × (1 + r)', where: [
          'P = Monthly instalment',
          'r = Monthly rate = Annual return ÷ 12 ÷ 100',
          'n = Number of instalments = Years × 12',
        ] },
        { h3: 'For a lumpsum' },
        { formula: 'FV = P × (1 + r)<sup>n</sup>', where: [
          'P = One-time amount invested',
          'r = Annual return ÷ 100',
          'n = Number of years',
        ] },
        { p: 'Both formulas are the same idea applied differently. A lumpsum has one cash flow compounding for the full tenure; a SIP has many cash flows, each compounding only for the months remaining after it is paid. That difference in average holding time is the whole reason the two produce different results for the same total contribution.' },

        { h2: 'Types of mutual funds and realistic return assumptions', id: 'types' },
        { table: {
          head: ['Fund type', 'What it holds', 'Typical horizon', 'Common planning return'],
          rows: [
            ['Liquid / overnight', 'Very short-term debt', 'Days to months', '5-6%'],
            ['Short-duration debt', 'Bonds maturing in 1-3 years', '1-3 years', '6-7%'],
            ['Conservative hybrid', 'Mostly debt, some equity', '3+ years', '7-9%'],
            ['Balanced / aggressive hybrid', 'Roughly 65% equity', '5+ years', '9-11%'],
            ['Large-cap equity', 'Big, established companies', '5-7+ years', '10-12%'],
            ['Flexi-cap / multi-cap', 'Companies of all sizes', '7+ years', '11-13%'],
            ['Mid & small-cap equity', 'Smaller, faster-growing firms', '10+ years', '12-15%, far more volatile'],
            ['Index fund / ETF', 'Tracks an index passively', '7+ years', 'Index return minus a small fee'],
          ],
          note: 'These are conventional planning assumptions, not forecasts or guarantees. Higher expected return always comes with wider swings.',
        } },

        { h2: 'Worked example: SIP vs lumpsum for the same total', id: 'example' },
        { p: 'Suppose you can commit 12,00,000 over ten years, at an expected 12% annual return, and you want to know whether to invest it monthly or all at once.' },
        { ul: [
          '<strong>As a SIP</strong> of 10,000 a month for 120 months: maturity ≈ <strong>23,23,391</strong>',
          '<strong>As a lumpsum</strong> of 12,00,000 on day one: maturity ≈ <strong>37,27,018</strong>',
        ] },
        { p: 'The lumpsum is far ahead - but only because the model assumes a perfectly constant 12% every single year. The comparison is not really SIP versus lumpsum; it is "money invested for ten years" versus "money invested for an average of five years". If you do not actually have 12,00,000 today, the SIP number is the only one that is real for you.' },

        { h2: 'What affects your actual mutual fund returns', id: 'factors' },
        { ul: [
          '<strong>Asset allocation.</strong> The split between equity and debt explains most of the difference in outcomes between two portfolios.',
          '<strong>Expense ratio.</strong> A 1% difference in annual charges compounds into a very large gap over twenty years. Direct plans cost less than regular plans.',
          '<strong>Time in the market.</strong> Staying invested through downturns matters more than picking the best fund.',
          '<strong>Exit load and tax.</strong> Frequent switching quietly erodes returns.',
          '<strong>Fund selection.</strong> Real, but usually less important than the three points above.',
        ] },
        { callout: '<strong>Expense ratio, in numbers.</strong> A 10,000 monthly SIP over 20 years at 12% gross grows to about 99.9 lakh. At 11% - a single percentage point lower, roughly the gap between a regular and a direct plan - it grows to about 87.4 lakh. That single percentage point costs more than 12.5 lakh.' },

        { h2: 'How mutual fund returns are taxed', id: 'tax' },
        { p: 'Tax rules depend on the fund type and your holding period, and they change from time to time, so treat this as orientation rather than advice:' },
        { ul: [
          '<strong>Equity funds</strong> (65%+ in equities) are taxed at a lower long-term rate once held beyond a year, and at a higher short-term rate before that.',
          '<strong>Debt funds</strong> are generally taxed at your income slab rate.',
          '<strong>ELSS funds</strong> offer a tax deduction on investment but lock the money in for three years.',
          '<strong>SIPs are taxed instalment by instalment</strong> - each monthly purchase has its own holding period.',
        ] },
        { callout: '<strong>Note.</strong> Rates and thresholds vary by country and change with each budget. Confirm the current rules for your jurisdiction, or speak to a tax professional, before relying on a net-of-tax figure.' },
      ],
      faq: [
        { q: 'What is a mutual fund calculator?', a: 'A mutual fund calculator estimates the future value of money invested in a mutual fund, either as a monthly SIP or as a one-time lumpsum. You supply the amount, the expected annual return and the tenure, and it shows the projected maturity value split into your contribution and the estimated returns.' },
        { q: 'How are mutual fund returns calculated?', a: 'For a lumpsum, FV = P × (1 + r)^n. For a SIP, FV = P × (((1 + r)^n - 1) / r) × (1 + r), where r is the monthly rate and n is the number of instalments. Both assume a constant rate of return across the whole tenure.' },
        { q: 'Can I calculate both SIP and lumpsum here?', a: 'Yes. Use the SIP and Lumpsum tabs above the inputs - both modes are on this same page. SIP models a fixed monthly instalment and Lumpsum models a single one-time investment, and switching between them recalculates immediately.' },
        { q: 'What is a realistic return to assume for a mutual fund?', a: 'Conventional planning figures are 10 to 12 percent for diversified equity funds, 9 to 11 percent for aggressive hybrids, 7 to 9 percent for conservative hybrids and 6 to 7 percent for debt funds. These are assumptions for planning, not predictions.' },
        { q: 'Are mutual fund returns guaranteed?', a: 'No. Mutual funds are market-linked, so the value of your units can fall as well as rise. Only products such as fixed deposits and government small-savings schemes offer a contractually fixed return.' },
        { q: 'Does the calculator deduct the expense ratio?', a: 'Not separately. Fund returns are normally quoted after the expense ratio has been charged, so if you enter a realistic net return the charge is already reflected. If you enter a gross return, subtract the expense ratio yourself before calculating.' },
        { q: 'What is XIRR and why is it different from this number?', a: 'XIRR is the annualised return on a series of investments made at different dates, which is what your real SIP looks like. This calculator works the other way round - it takes a single assumed annual rate and projects forward. Once you have actual transactions, XIRR is the right measure of what you earned.' },
        { q: 'How long should I stay invested in a mutual fund?', a: 'Match the horizon to the fund type: liquid and short-duration debt funds for under three years, hybrid funds for three to five, and equity funds only for five years or more. Equity over short periods is closer to a coin toss than to compounding.' },
        { q: 'Can I stop or change my mutual fund investment?', a: 'Yes. Open-ended funds can be redeemed at any time, and SIPs can be paused, increased, reduced or cancelled. The exceptions are ELSS funds, which lock each instalment for three years, and any fund charging an exit load for early redemption.' },
      ],
      related: R('sip', 'ppf', 'nps', 'ret', 'fd', 'ci', 'rd'),
    },

    /* ================================================== FD =============== */
    {
      file: 'financial/fd-calculator.html',
      name: 'FD Calculator',
      title: 'FD Calculator - Fixed Deposit Maturity &amp; Interest | CalcHub',
      ogTitle: 'FD Calculator - Fixed Deposit Maturity &amp; Interest',
      description: 'Free fixed deposit calculator. Find your FD maturity amount and interest earned for any deposit, rate, tenure and compounding frequency.',
      keywords: 'FD calculator, fixed deposit calculator, FD maturity calculator, FD interest calculator, bank FD returns, fixed deposit interest',
      features: 'Quarterly, monthly, half-yearly and yearly compounding, maturity and interest breakdown, multi-currency',
      howto: [
        { name: 'Enter the deposit amount', text: 'Type the principal you want to place in the fixed deposit.' },
        { name: 'Enter the interest rate', text: 'Use the annual rate quoted by your bank for the tenure you have chosen.' },
        { name: 'Set the tenure', text: 'Choose the number of years the deposit will run.' },
        { name: 'Choose the compounding frequency', text: 'Most banks compound quarterly, but monthly, half-yearly and yearly are also offered.' },
        { name: 'Read the maturity amount', text: 'The calculator shows the maturity value and the interest earned over the term.' },
      ],
      body: [
        { h2: 'What is a fixed deposit?', id: 'what' },
        { lead: 'A fixed deposit (FD) is an agreement with a bank: you hand over a sum of money for an agreed term, and the bank pays an agreed rate of interest on it. Unlike a mutual fund, the return is contractual - you know the maturity amount on the day you open the deposit.' },
        { p: 'That certainty is the entire point of the product. An FD will not outrun inflation by much, and over long periods it will almost certainly lag equity. What it will do is give back exactly what it promised, on the date it promised, which makes it the right home for an emergency fund, a house deposit you need in eighteen months, or any money whose loss you cannot absorb.' },

        { takeaways: [
          'An FD pays a contractually fixed rate, so the maturity value is known in advance.',
          'Most banks compound interest quarterly - the frequency changes the result slightly.',
          'The effective yield is always a little higher than the quoted rate when compounding is more frequent than yearly.',
          'Breaking an FD early normally costs a penalty of around 0.5% to 1% on the rate.',
          'Interest is taxable in the year it accrues, not only when the deposit matures.',
        ] },

        { h2: 'How to use this FD calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the deposit amount.</strong> This is the principal you are placing with the bank.',
          '<strong>Enter the annual interest rate</strong> exactly as quoted for your chosen tenure - rates differ by term, and senior citizens usually get a small premium.',
          '<strong>Set the tenure in years.</strong> Half-year steps are supported for shorter deposits.',
          '<strong>Pick the compounding frequency.</strong> Quarterly is the default at most banks; check your deposit receipt if unsure.',
          '<strong>Read the maturity amount</strong> and the interest earned in the results panel.',
        ] },

        { h2: 'Fixed deposit formula', id: 'formula' },
        { formula: 'A = P × (1 + r/n)<sup>n×t</sup>', where: [
          'A = Maturity amount',
          'P = Principal deposited',
          'r = Annual interest rate ÷ 100',
          'n = Number of times interest is compounded per year',
          't = Tenure in years',
        ] },
        { p: 'Interest earned is simply A - P. For a cumulative FD the interest is added back into the deposit at each compounding date and itself earns interest. For a non-cumulative FD the interest is paid out monthly or quarterly instead, so the principal never grows and the total interest received is lower.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A deposit of 1,00,000 at 7% per year, compounded quarterly, for 5 years:' },
        { ul: [
          'r/n = 0.07 ÷ 4 = 0.0175 per quarter',
          'n × t = 4 × 5 = 20 quarters',
          'A = 1,00,000 × (1.0175)<sup>20</sup> ≈ <strong>1,41,478</strong>',
          'Interest earned = <strong>41,478</strong>',
        ] },

        { h2: 'How a 1,00,000 FD grows at 7% (quarterly compounding)', id: 'growth' },
        { table: {
          head: ['Tenure', 'Principal', 'Interest earned', 'Maturity amount'],
          num: [1, 2, 3],
          rows: [
            ['1 year', '1,00,000', '7,186', '1,07,186'],
            ['2 years', '1,00,000', '14,888', '1,14,888'],
            ['3 years', '1,00,000', '23,144', '1,23,144'],
            ['5 years', '1,00,000', '41,478', '1,41,478'],
            ['10 years', '1,00,000', '1,00,160', '2,00,160'],
          ],
          note: 'A 7% FD compounded quarterly roughly doubles in ten years.',
        } },

        { h2: 'Why compounding frequency matters', id: 'frequency' },
        { p: 'The more often interest is added to the principal, the more of it earns interest itself. The difference is small but free - always prefer more frequent compounding at the same quoted rate.' },
        { table: {
          head: ['Compounding', 'Maturity on 1,00,000 at 7% for 5 years'],
          num: [1],
          rows: [
            ['Yearly', '1,40,255'],
            ['Half-yearly', '1,41,060'],
            ['Quarterly', '1,41,478'],
            ['Monthly', '1,41,763'],
          ],
          note: 'Same rate, same tenure, same deposit - only the compounding frequency differs.',
        } },

        { h2: 'Cumulative vs non-cumulative FDs', id: 'types' },
        { table: {
          head: ['', 'Cumulative FD', 'Non-cumulative FD'],
          rows: [
            ['Interest paid', 'At maturity, in one payment', 'Monthly, quarterly or yearly'],
            ['Does interest compound?', 'Yes', 'No - it is paid out'],
            ['Total return', 'Higher', 'Lower'],
            ['Suits', 'Growing a lump sum', 'Living off the interest'],
            ['Typical user', 'Someone saving for a future goal', 'A retiree needing regular income'],
          ],
        } },
        { p: 'This calculator models the cumulative case, which is what the standard "FD maturity amount" refers to.' },

        { h2: 'Things to check before opening an FD', id: 'checklist' },
        { ul: [
          '<strong>Compare tenures, not just banks.</strong> Rates are rarely a smooth curve - a 400-day special can pay more than a 3-year deposit.',
          '<strong>Check the premature withdrawal penalty.</strong> Typically 0.5%-1% off the applicable rate, and some special-rate deposits do not allow early exit at all.',
          '<strong>Consider laddering.</strong> Splitting one large deposit into several with staggered maturities keeps money accessible without breaking everything at once.',
          '<strong>Check deposit insurance limits.</strong> Bank deposits are insured only up to a statutory cap per bank, per depositor.',
          '<strong>Know the tax treatment.</strong> FD interest is taxable as it accrues, and banks may deduct tax at source above a threshold.',
          '<strong>Look at small finance banks carefully.</strong> They often pay more, but the higher rate is compensation for higher risk.',
        ] },
        { callout: '<strong>FD or debt fund?</strong> An FD gives certainty and simplicity; a debt fund gives potentially better post-tax returns and easier partial withdrawals, but its value can dip when interest rates rise. For money you need on a specific date, the FD is usually the cleaner instrument.' },
      ],
      faq: [
        { q: 'What is an FD calculator?', a: 'An FD calculator works out the maturity amount and total interest on a fixed deposit. You enter the principal, the annual interest rate, the tenure and the compounding frequency, and it applies the compound interest formula to show exactly what the bank will pay you at maturity.' },
        { q: 'How is FD interest calculated?', a: 'With the formula A = P × (1 + r/n)^(n×t), where P is the principal, r is the annual rate divided by 100, n is the number of compounding periods per year and t is the tenure in years. Interest earned is the maturity amount minus the principal.' },
        { q: 'How often do banks compound FD interest?', a: 'Quarterly is the most common convention for cumulative fixed deposits, though monthly, half-yearly and yearly options exist. More frequent compounding produces a slightly higher maturity value at the same quoted rate.' },
        { q: 'Is FD interest taxable?', a: 'Yes. Interest on a fixed deposit is treated as income and taxed at your slab rate. It is taxable as it accrues each year, not only in the year the deposit matures, and banks commonly deduct tax at source once annual interest crosses a threshold.' },
        { q: 'What happens if I break my FD early?', a: 'Most banks pay interest at the rate applicable to the period the deposit actually ran, then subtract a penalty of roughly 0.5 to 1 percentage point. You get your principal back plus reduced interest. Some special-rate and tax-saving deposits cannot be broken at all.' },
        { q: 'Which is better, FD or mutual fund?', a: 'They solve different problems. An FD gives a guaranteed return with no market risk, which is right for short horizons and money you cannot afford to lose. A mutual fund carries market risk but has historically delivered higher returns over long periods, which is right for goals five or more years away.' },
        { q: 'What is the difference between cumulative and non-cumulative FD?', a: 'In a cumulative FD, interest is added back to the deposit and compounds until maturity, giving a larger final amount. In a non-cumulative FD, interest is paid out monthly or quarterly as income, so nothing compounds and the total return is lower. This calculator models the cumulative type.' },
        { q: 'Do senior citizens get a higher FD rate?', a: 'Most banks offer senior citizens a premium of roughly 0.25 to 0.75 percentage points over the standard rate. Enter that higher rate in the calculator to see the difference it makes.' },
        { q: 'Can I take a loan against my fixed deposit?', a: 'Usually yes. Banks commonly lend up to 90 percent of the deposit value at a rate one to two percentage points above the FD rate. It is often cheaper than breaking the deposit, since the FD keeps earning its original rate.' },
      ],
      related: R('rd', 'ci', 'ppf', 'sip', 'mf', 'nps', 'ret'),
    },

    /* ================================================== RD =============== */
    {
      file: 'financial/rd-calculator.html',
      name: 'RD Calculator',
      title: 'RD Calculator - Recurring Deposit Maturity Amount | CalcHub',
      ogTitle: 'RD Calculator - Recurring Deposit Maturity Amount',
      description: 'Free recurring deposit calculator. Find the maturity value and interest earned on your monthly RD for any deposit amount, rate and tenure.',
      keywords: 'RD calculator, recurring deposit calculator, RD maturity calculator, RD interest calculator, monthly deposit calculator',
      features: 'Monthly deposit modelling, quarterly-equivalent compounding, interest breakdown, multi-currency',
      howto: [
        { name: 'Enter the monthly deposit', text: 'Type the fixed amount you will deposit every month.' },
        { name: 'Enter the interest rate', text: 'Use the annual rate your bank quotes for the RD tenure you want.' },
        { name: 'Set the tenure', text: 'Choose how many years the recurring deposit will run.' },
        { name: 'Read the maturity value', text: 'The calculator shows the total deposited, the interest earned and the final maturity amount.' },
      ],
      body: [
        { h2: 'What is a recurring deposit?', id: 'what' },
        { lead: 'A recurring deposit (RD) is a savings product where you deposit a fixed amount every month for a fixed term, and the bank pays a fixed rate of interest on the growing balance. Think of it as a fixed deposit you build up one instalment at a time.' },
        { p: 'It is the safest way to turn a monthly saving habit into a lump sum. Because the rate is contractual, the maturity amount is known from day one - there is no market risk at all. The trade-off, as with any guaranteed product, is that the return is modest and may barely stay ahead of inflation after tax.' },
        { p: 'An RD is the guaranteed-return counterpart to a SIP. Same rhythm, same discipline, completely different risk profile: an RD cannot lose money and cannot beat inflation by much, while a <a href="../financial/sip-calculator.html">SIP</a> can do both.' },

        { takeaways: [
          'You deposit a fixed amount monthly; the bank pays a fixed, contractual rate.',
          'Each instalment earns interest only for the months remaining until maturity.',
          'Total interest is much lower than an FD of the same total value, because the average money is invested for about half the term.',
          'Missing an instalment usually triggers a small penalty.',
          'RD interest is fully taxable at your income slab rate.',
        ] },

        { h2: 'How to use this RD calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the monthly deposit amount.</strong> This stays the same for the whole tenure in a standard RD.',
          '<strong>Enter the annual interest rate</strong> quoted by your bank for that tenure.',
          '<strong>Set the tenure in years.</strong> Most banks offer RDs from six months to ten years.',
          '<strong>Read the results.</strong> The panel separates what you deposited from the interest the bank added.',
        ] },

        { h2: 'Recurring deposit formula', id: 'formula' },
        { p: 'An RD is a series of deposits, each compounding for a different length of time. The first instalment earns interest for the whole term; the last earns it for barely a month. Summed up:' },
        { formula: 'M = Σ R × (1 + i)<sup>(n - k + 1)</sup>&nbsp;&nbsp;for k = 1 ... n', where: [
          'M = Maturity amount',
          'R = Fixed monthly deposit',
          'i = Monthly interest rate = Annual rate ÷ 12 ÷ 100',
          'n = Total number of monthly deposits = Years × 12',
          'k = The instalment number',
        ] },
        { p: 'This is why an RD earns visibly less than an FD of the same total value. If you deposit 5,000 a month for five years, you have contributed 3,00,000 - but the average unit of money has only been with the bank for about two and a half years, not five.' },
        { callout: '<strong>A note on bank conventions.</strong> Many banks apply quarterly rather than monthly compounding to RDs, and some round each instalment\'s interest separately. Those conventions can move the final figure by a small amount, so treat the maturity value here as a close estimate rather than a to-the-penny match with your passbook.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 5,000 monthly RD at 7% for 5 years:' },
        { ul: [
          'Monthly rate <em>i</em> = 7 ÷ 12 ÷ 100 ≈ 0.005833',
          'Number of deposits <em>n</em> = 60',
          'Total deposited = 5,000 × 60 = <strong>3,00,000</strong>',
          'Maturity amount ≈ <strong>3,60,053</strong>',
          'Interest earned ≈ <strong>60,053</strong>',
        ] },

        { h2: 'How a 5,000 monthly RD grows at 7%', id: 'growth' },
        { table: {
          head: ['Tenure', 'Total deposited', 'Interest earned', 'Maturity amount'],
          num: [1, 2, 3],
          rows: [
            ['1 year', '60,000', '2,324', '62,324'],
            ['2 years', '1,20,000', '9,154', '1,29,154'],
            ['3 years', '1,80,000', '20,815', '2,00,815'],
            ['5 years', '3,00,000', '60,053', '3,60,053'],
            ['10 years', '6,00,000', '2,70,472', '8,70,472'],
          ],
          note: 'Notice how the interest share accelerates: it is under 4% of deposits at one year, but over 45% at ten.',
        } },

        { h2: 'RD vs FD vs SIP', id: 'compare' },
        { table: {
          head: ['', 'Recurring Deposit', 'Fixed Deposit', 'SIP in a mutual fund'],
          rows: [
            ['How you pay', 'Fixed amount monthly', 'One lump sum', 'Fixed amount monthly'],
            ['Return', 'Guaranteed, fixed', 'Guaranteed, fixed', 'Market-linked, not guaranteed'],
            ['Risk of losing money', 'None', 'None', 'Yes, in the short term'],
            ['Typical return', '6-7.5%', '6-7.5%', 'Historically higher over long periods'],
            ['Best horizon', '6 months - 5 years', 'Any fixed term', '5+ years'],
            ['Good for', 'Building a safe lump sum from salary', 'Parking money you already have', 'Long-term wealth creation'],
          ],
        } },
        { p: 'A practical way to use all three: keep your emergency fund in an FD, save for a specific near-term purchase with an RD, and build long-term wealth with a SIP.' },

        { h2: 'Points worth knowing before you open an RD', id: 'notes' },
        { ul: [
          '<strong>Missed instalments cost you.</strong> Banks typically charge a small penalty per missed month, and repeated defaults can lead to the account being closed early.',
          '<strong>Premature closure is allowed but penalised.</strong> You will usually get interest at the rate applicable to the period actually completed, minus a penalty.',
          '<strong>Interest is taxable.</strong> RD interest is added to your income and taxed at your slab rate; tax may be deducted at source above a threshold.',
          '<strong>The amount is usually fixed.</strong> Unlike a SIP, most banks do not let you vary the monthly instalment once the RD is open - you would open a second RD instead.',
          '<strong>Senior citizens generally get a better rate,</strong> often 0.25-0.5 percentage points above standard.',
          '<strong>Post office RDs</strong> are an alternative in some countries, with sovereign backing and their own rate schedule.',
        ] },
      ],
      faq: [
        { q: 'What is an RD calculator?', a: 'An RD calculator estimates the maturity value of a recurring deposit. You enter the fixed monthly deposit, the annual interest rate and the tenure, and it compounds each instalment for the months remaining until maturity to show the total deposited, the interest earned and the final amount.' },
        { q: 'How is RD maturity calculated?', a: 'Each monthly instalment is compounded separately for the number of months it stays with the bank, and the results are added together. The first deposit earns interest for the full term and the last for about a month, so the total interest is far less than on a fixed deposit of the same total value.' },
        { q: 'Is an RD better than an FD?', a: 'Neither is better in the abstract. An RD suits you if you are saving out of monthly income and do not yet have a lump sum. An FD suits you if you already hold the money, and it will always earn more interest than an RD of the same total value because every unit of money is deposited for the full term.' },
        { q: 'What happens if I miss an RD instalment?', a: 'Most banks charge a small penalty for each missed month and may extend the maturity date. If several instalments are missed in a row, the bank can close the account early and pay interest at a reduced rate.' },
        { q: 'Can I withdraw an RD before maturity?', a: 'Yes, but it is treated as premature closure. You typically receive interest at the rate applicable to the period actually completed, less a penalty of around 0.5 to 1 percentage point. Some banks also allow a loan against the RD instead, which avoids breaking it.' },
        { q: 'Is RD interest taxable?', a: 'Yes. Interest on a recurring deposit is added to your income and taxed at your slab rate, and it is taxable as it accrues rather than only at maturity. Banks may deduct tax at source once the interest crosses a threshold.' },
        { q: 'Can I change my monthly RD amount?', a: 'Generally no. A standard recurring deposit fixes the instalment for the whole tenure. If you want to save more, most people simply open an additional RD alongside the existing one.' },
        { q: 'What is the difference between an RD and a SIP?', a: 'Both invest a fixed amount every month, but an RD pays a guaranteed bank interest rate with no risk to your capital, while a SIP buys mutual fund units whose value moves with the market. An RD is the safer choice for short horizons; a SIP has historically produced more over long ones.' },
        { q: 'What is the minimum and maximum RD tenure?', a: 'Most banks offer recurring deposits from six months up to ten years, usually in multiples of three months. Rates vary by tenure, so it is worth comparing several before choosing.' },
      ],
      related: R('fd', 'sip', 'ci', 'ppf', 'mf', 'ret', 'nps'),
    },

    /* ================================================== PPF ============== */
    {
      file: 'financial/ppf-calculator.html',
      name: 'PPF Calculator',
      title: 'PPF Calculator - Public Provident Fund Maturity | CalcHub',
      ogTitle: 'PPF Calculator - Public Provident Fund Maturity',
      description: 'Free PPF calculator to find your Public Provident Fund maturity amount, total interest and year-wise balance for a 15-year or extended term.',
      keywords: 'PPF calculator, public provident fund calculator, PPF maturity calculator, PPF interest calculator, PPF 15 years, PPF returns',
      features: 'Yearly contribution modelling, 15-year and extended tenures, interest and maturity breakdown',
      howto: [
        { name: 'Enter your yearly investment', text: 'Type the amount you plan to deposit into the PPF account each year, up to the statutory annual limit.' },
        { name: 'Enter the interest rate', text: 'Use the current PPF rate notified by the government.' },
        { name: 'Set the tenure', text: 'A PPF account runs for 15 years and can be extended in blocks of 5 years.' },
        { name: 'Read the maturity amount', text: 'The calculator shows total invested, interest earned and the maturity value.' },
      ],
      body: [
        { h2: 'What is the Public Provident Fund?', id: 'what' },
        { lead: 'The Public Provident Fund (PPF) is a long-term, government-backed savings scheme in India. It runs for fifteen years, pays a rate notified by the government each quarter, and is one of very few instruments where the contribution, the interest and the maturity amount all receive favourable tax treatment.' },
        { p: 'That combination - sovereign backing plus a tax-friendly structure - is why PPF remains a fixture of Indian financial planning despite a modest headline rate. A 7.1% tax-free return is worth considerably more than a 7.1% taxable one: for someone in a 30% tax bracket, matching it with a taxable deposit would need a rate above 10%.' },
        { p: 'The trade-off is liquidity. PPF is deliberately difficult to exit. Partial withdrawals only begin from the seventh year, and loans only from the third. It is designed for money you genuinely will not need until retirement or a child\'s education.' },

        { takeaways: [
          'PPF has a 15-year term, extendable indefinitely in 5-year blocks.',
          'Interest is compounded annually at a rate the government revises quarterly.',
          'Contributions, interest and maturity proceeds all enjoy tax benefits in India (the EEE structure).',
          'There is a statutory minimum and maximum you can deposit each financial year.',
          'Deposit early in the year - interest is calculated on the lowest balance between the 5th and the last day of each month.',
        ] },

        { h2: 'How to use this PPF calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your yearly investment.</strong> Use the full annual limit if you can - PPF is one of the few places where the tax-free compounding justifies locking money up.',
          '<strong>Enter the current PPF interest rate.</strong> The government notifies this each quarter; the field defaults to a recent rate.',
          '<strong>Set the tenure.</strong> Start at 15 years, then try 20, 25 and 30 to see the effect of extending the account.',
          '<strong>Compare the invested and interest figures.</strong> Beyond about year twenty, interest starts contributing more than your own deposits.',
        ] },

        { h2: 'How PPF interest is calculated', id: 'formula' },
        { p: 'PPF interest compounds annually on the accumulated balance. If you deposit the same amount P at the start of every year:' },
        { formula: 'M<sub>k</sub> = (M<sub>k-1</sub> + P) × (1 + r)', where: [
          'M<sub>k</sub> = Balance at the end of year k',
          'M<sub>0</sub> = 0 at the start',
          'P = Yearly deposit',
          'r = Annual interest rate ÷ 100',
        ] },
        { p: 'Applied repeatedly for the full tenure, this is the future value of an annuity-due - the same structure as a SIP, but compounded yearly instead of monthly and at a guaranteed rate instead of an assumed one.' },
        { callout: '<strong>Timing matters more than most people realise.</strong> Monthly interest is credited on the <em>lowest</em> balance in the account between the 5th and the last day of the month. A deposit made on the 6th earns nothing for that month. Depositing the full year\'s amount before the 5th of April, rather than in March of the following year, can add a meaningful amount over fifteen years.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Depositing 1,50,000 a year at 7.1% for the full 15-year term:' },
        { ul: [
          'Total invested = 1,50,000 × 15 = <strong>22,50,000</strong>',
          'Maturity amount ≈ <strong>40,68,209</strong>',
          'Interest earned ≈ <strong>18,18,209</strong>, entirely tax-free',
        ] },
        { p: 'Extending the same account by a further fifteen years, still contributing, takes it past 1.5 crore - and the extra contributions account for less than half of that increase.' },

        { h2: 'PPF maturity at 7.1% with a 1,50,000 yearly deposit', id: 'growth' },
        { table: {
          head: ['Tenure', 'Total invested', 'Interest earned', 'Maturity amount'],
          num: [1, 2, 3],
          rows: [
            ['15 years', '22,50,000', '18,18,209', '40,68,209'],
            ['20 years', '30,00,000', '36,58,288', '66,58,288'],
            ['25 years', '37,50,000', '65,58,015', '1,03,08,015'],
            ['30 years', '45,00,000', '1,09,50,911', '1,54,50,911'],
          ],
          note: 'Assumes a constant 7.1% rate and a deposit at the start of every year. The actual rate is revised quarterly.',
        } },

        { h2: 'Rules you should know', id: 'rules' },
        { ul: [
          '<strong>Tenure.</strong> Fifteen financial years from the end of the year the account is opened, extendable in five-year blocks, with or without further contributions.',
          '<strong>Deposit limits.</strong> There is a small statutory minimum each year to keep the account active, and an annual maximum. Exceeding the maximum earns no interest on the excess.',
          '<strong>Deposit frequency.</strong> You can pay in one instalment or several across the year, within the annual cap.',
          '<strong>Loans.</strong> Available from the third year to the sixth, against the balance, at a small spread over the PPF rate.',
          '<strong>Partial withdrawal.</strong> Permitted from the seventh year, subject to a limit based on the earlier balance.',
          '<strong>Premature closure.</strong> Only in specific circumstances such as serious illness or higher education, and with an interest penalty.',
          '<strong>Dormant accounts.</strong> If you miss the annual minimum, the account is deactivated and needs a small fee per missed year to revive.',
          '<strong>One account per person.</strong> You may also open one on behalf of a minor, but the combined limit still applies.',
        ] },
        { callout: '<strong>Rules and rates change.</strong> Deposit limits, the interest rate and withdrawal conditions are set by government notification and are revised periodically. Confirm current figures with your bank, the post office, or the official scheme notification before making a decision.' },

        { h2: 'PPF compared with other long-term options', id: 'compare' },
        { table: {
          head: ['', 'PPF', 'Equity SIP', 'Bank FD'],
          rows: [
            ['Return', 'Fixed, government-notified', 'Market-linked, not guaranteed', 'Fixed, contractual'],
            ['Risk to capital', 'None (sovereign backing)', 'Yes, in the short term', 'Very low'],
            ['Tax on interest / gains', 'Exempt', 'Capital gains tax applies', 'Taxed at slab rate'],
            ['Lock-in', '15 years, limited early access', 'None (except ELSS)', 'Chosen tenure'],
            ['Best used for', 'The safe core of a long-term plan', 'Long-term growth', 'Short-term certainty'],
          ],
        } },
        { p: 'Most planners treat PPF as the debt anchor of a long-term portfolio rather than the whole of it: predictable, tax-efficient, and a useful counterweight to the volatility of an equity SIP.' },
      ],
      faq: [
        { q: 'What is a PPF calculator?', a: 'A PPF calculator estimates the maturity value of a Public Provident Fund account. You enter your yearly deposit, the current interest rate and the tenure, and it compounds the balance annually to show your total investment, the interest earned and the final maturity amount.' },
        { q: 'How is PPF interest calculated?', a: 'Interest compounds annually on the accumulated balance. Each year the previous balance plus the new deposit is multiplied by one plus the annual rate. Within each month, however, interest is computed on the lowest balance held between the 5th and the last day of that month.' },
        { q: 'What is the PPF tenure?', a: 'A PPF account matures after 15 financial years, counted from the end of the year in which it was opened. After that it can be extended indefinitely in blocks of five years, either with fresh contributions or with the balance simply left to compound.' },
        { q: 'Is PPF interest tax-free?', a: 'In India, PPF follows an exempt-exempt-exempt structure: the contribution qualifies for a deduction, the interest accrues tax-free, and the maturity amount is not taxed. This is what makes its headline rate more valuable than an equivalent taxable deposit rate.' },
        { q: 'When is the best time to deposit into PPF?', a: 'As early in the financial year as possible, and before the 5th of the month in any case. Monthly interest is calculated on the lowest balance between the 5th and the end of the month, so a deposit made on the 4th of April earns a full year of interest while one made in March earns almost none.' },
        { q: 'Can I withdraw money from PPF before 15 years?', a: 'Partial withdrawals are allowed from the seventh year, subject to a cap based on your earlier balance. Loans against the balance are available from the third to the sixth year. Full premature closure is permitted only in specific circumstances such as serious illness or higher education, and carries an interest penalty.' },
        { q: 'What happens if I do not deposit in a year?', a: 'The account becomes dormant. You cannot take a loan or make a partial withdrawal from a dormant account, and reviving it requires paying a small penalty plus the minimum subscription for each missed year.' },
        { q: 'Can I have more than one PPF account?', a: 'No. An individual may hold only one PPF account in their own name. You can additionally open one on behalf of a minor child, but the annual deposit limit applies across all accounts taken together.' },
        { q: 'Is PPF better than a fixed deposit?', a: 'For long-horizon money, usually yes on a post-tax basis, because PPF interest is exempt while FD interest is taxed at your slab rate. The trade-off is liquidity: an FD can be broken with a modest penalty, whereas PPF is genuinely locked for years.' },
        { q: 'What return does PPF give?', a: 'The rate is notified by the government and revised quarterly. It has historically sat in the 7 to 8 percent range in recent years. Because that return is tax-free, its effective value for a higher-rate taxpayer is considerably above the headline number.' },
      ],
      related: R('sip', 'nps', 'fd', 'ret', 'ci', 'mf', 'rd'),
    },

    /* ================================================== COMPOUND ========= */
    {
      file: 'financial/compound-interest-calculator.html',
      name: 'Compound Interest Calculator',
      title: 'Compound Interest Calculator - Daily to Yearly | CalcHub',
      ogTitle: 'Compound Interest Calculator - Daily to Yearly',
      description: 'Free compound interest calculator with daily, monthly, quarterly and yearly compounding. See total interest, final balance and how compounding grows money.',
      keywords: 'compound interest calculator, compound interest formula, daily compound interest, monthly compounding calculator, CI calculator, interest calculator',
      features: 'Daily, monthly, quarterly, half-yearly and yearly compounding, interest and balance breakdown, multi-currency',
      howto: [
        { name: 'Choose the deposit type', text: 'Pick Lumpsum only for a single deposit, or Lumpsum plus monthly to add a regular monthly contribution.' },
        { name: 'Enter the principal', text: 'Type the starting amount you are investing or depositing.' },
        { name: 'Enter the annual interest rate', text: 'Use the nominal annual rate quoted for the product.' },
        { name: 'Set the time period', text: 'Enter the number of years the money will stay invested.' },
        { name: 'Choose the compounding frequency', text: 'Select how often interest is added to the balance.' },
        { name: 'Read the result', text: 'The calculator shows the final amount and the total interest earned.' },
      ],
      body: [
        { h2: 'What is compound interest?', id: 'what' },
        { lead: 'Compound interest is interest calculated on the original principal <em>and</em> on all the interest already added to it. Simple interest pays you the same amount every period; compound interest pays you a little more each period, because the base it is calculated on keeps growing.' },
        { p: 'The difference is trivial over a year and enormous over a lifetime. 1,00,000 at 10% simple interest becomes 3,00,000 after twenty years. The same amount at 10% compounded annually becomes about 6,72,750. Nothing changed except where the interest went.' },
        { p: 'This is the single mechanism behind almost every long-term financial calculation on this site - SIPs, fixed deposits, retirement corpora and loan schedules are all compound interest wearing different clothes.' },

        { takeaways: [
          'Compound interest earns interest on interest; simple interest does not.',
          'The formula is A = P × (1 + r/n)<sup>n×t</sup>.',
          'More frequent compounding gives a slightly higher result at the same nominal rate.',
          'Time affects the outcome far more than the rate - the final years contribute the most growth.',
          'The rule of 72 gives a quick estimate of doubling time: 72 ÷ rate ≈ years.',
        ] },

        { h2: 'How to use this compound interest calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Pick the deposit type.</strong> <em>Lumpsum only</em> compounds a single amount. <em>Lumpsum + monthly</em> also adds a fixed contribution every month, which is how most real savings accounts and investment plans actually behave.',
          '<strong>Enter the principal</strong> - the amount you start with. Set it to zero if you are only making monthly contributions.',
          '<strong>Enter the annual interest rate</strong> as a percentage. Use the nominal annual rate, not the effective one; the calculator derives the effective yield for you.',
          '<strong>Set the number of years.</strong> Fractional years are fine.',
          '<strong>Choose how often interest compounds.</strong> Savings accounts often compound daily, bank FDs quarterly, and bonds half-yearly.',
          '<strong>Read the final amount and the interest earned.</strong> Change one input at a time to see which lever matters most for your situation.',
        ] },

        { h2: 'Compound interest formula', id: 'formula' },
        { formula: 'A = P × (1 + r/n)<sup>n×t</sup>', where: [
          'A = Final amount (principal + interest)',
          'P = Principal, the starting amount',
          'r = Annual nominal interest rate ÷ 100',
          'n = Number of compounding periods per year',
          't = Time in years',
        ] },
        { p: 'Total interest earned is A - P. Setting n = 1 gives annual compounding; n = 4 quarterly; n = 12 monthly; n = 365 daily. As n grows very large the result approaches the continuous compounding limit, A = P × e<sup>rt</sup>, which is the theoretical maximum for a given nominal rate.' },

        { h2: 'Compound vs simple interest', id: 'vs-simple' },
        { formula: 'Simple interest: A = P × (1 + r × t)', where: [
          'Interest is calculated only on the original principal, never on accumulated interest.',
        ] },
        { p: 'On 1,00,000 at 10% per year:' },
        { table: {
          head: ['Years', 'Simple interest total', 'Compound interest total (yearly)', 'Difference'],
          num: [1, 2, 3],
          rows: [
            ['5', '1,50,000', '1,61,051', '11,051'],
            ['10', '2,00,000', '2,59,374', '59,374'],
            ['20', '3,00,000', '6,72,750', '3,72,750'],
            ['30', '4,00,000', '17,44,940', '13,44,940'],
          ],
          note: 'The gap does not grow steadily - it accelerates. By year 30 compounding has produced more than three times what simple interest did.',
        } },

        { h2: 'Worked example', id: 'example' },
        { p: '1,00,000 at 8% for 10 years, compounded quarterly:' },
        { ul: [
          'r/n = 0.08 ÷ 4 = 0.02 per quarter',
          'n × t = 4 × 10 = 40 quarters',
          'A = 1,00,000 × (1.02)<sup>40</sup> ≈ <strong>2,20,804</strong>',
          'Interest earned ≈ <strong>1,20,804</strong>',
        ] },
        { p: 'Compounded annually instead, the same deposit reaches about 2,15,892 - the extra 4,912 comes purely from interest being credited four times a year rather than once.' },

        { h2: 'How compounding frequency changes the result', id: 'frequency' },
        { p: '1,00,000 at 8% for 10 years:' },
        { table: {
          head: ['Compounding', 'Periods per year', 'Final amount', 'Effective annual yield'],
          num: [1, 2, 3],
          rows: [
            ['Yearly', '1', '2,15,892', '8.000%'],
            ['Half-yearly', '2', '2,19,112', '8.160%'],
            ['Quarterly', '4', '2,20,804', '8.243%'],
            ['Monthly', '12', '2,21,964', '8.300%'],
            ['Daily', '365', '2,22,535', '8.328%'],
          ],
          note: 'The gains from more frequent compounding shrink quickly - the jump from yearly to quarterly is far larger than from monthly to daily.',
        } },

        { h2: 'The rule of 72', id: 'rule-72' },
        { p: 'To estimate how long money takes to double, divide 72 by the annual return rate. It is a mental shortcut, accurate to within a few months for rates under about 20%.' },
        { table: {
          head: ['Annual return', 'Rule of 72 estimate', 'Actual doubling time'],
          num: [1, 2],
          rows: [
            ['4%', '18.0 years', '17.7 years'],
            ['6%', '12.0 years', '11.9 years'],
            ['8%', '9.0 years', '9.0 years'],
            ['10%', '7.2 years', '7.3 years'],
            ['12%', '6.0 years', '6.1 years'],
            ['15%', '4.8 years', '5.0 years'],
          ],
        } },

        { h2: 'Where compound interest works for and against you', id: 'both-ways' },
        { p: 'Compounding is neutral about which direction it runs in. The same mechanism that builds a retirement corpus also builds a credit card balance.' },
        { ul: [
          '<strong>For you:</strong> savings accounts, fixed and recurring deposits, mutual funds, retirement accounts, dividend reinvestment, bonds held to maturity.',
          '<strong>Against you:</strong> credit card balances (often compounded daily at very high rates), unpaid loan interest, payday loans, and any borrowing where interest is capitalised into the principal.',
        ] },
        { callout: '<strong>The credit card asymmetry.</strong> A 36% annual rate compounded daily works out to an effective yield above 43%. There is no realistic investment that outruns that, which is why clearing high-interest debt almost always beats investing the same money.' },
      ],
      faq: [
        { q: 'What is compound interest?', a: 'Compound interest is interest calculated on the original principal plus all the interest that has already been added. Because the base grows every period, each period earns slightly more than the last, which is what makes long-term growth accelerate.' },
        { q: 'What is the compound interest formula?', a: 'A = P × (1 + r/n)^(n×t), where A is the final amount, P is the principal, r is the annual rate divided by 100, n is the number of compounding periods per year and t is the number of years. Interest earned is A minus P.' },
        { q: 'What is the difference between simple and compound interest?', a: 'Simple interest is calculated only on the original principal, so you earn the same amount every year. Compound interest is calculated on the principal plus accumulated interest, so each year earns more than the last. Over 20 years at 10 percent, compounding produces more than twice what simple interest does.' },
        { q: 'Does compounding frequency really matter?', a: 'Yes, but less than people expect. Moving from yearly to quarterly compounding on 1,00,000 at 8 percent over 10 years adds about 4,900. Moving from monthly to daily adds only about 570. The rate and the number of years matter far more.' },
        { q: 'What is the rule of 72?', a: 'A shortcut for estimating doubling time: divide 72 by the annual return rate. At 8 percent, money doubles in roughly 9 years; at 12 percent, in about 6. It is accurate to within a few months for rates below about 20 percent.' },
        { q: 'What is continuous compounding?', a: 'The theoretical limit reached when interest is compounded infinitely often. The formula becomes A = P × e^(rt). It gives the highest possible result for a given nominal rate, though the difference from daily compounding is very small in practice.' },
        { q: 'How do I calculate compound interest with regular monthly contributions?', a: 'Switch to the Lumpsum + monthly tab above and enter a monthly contribution alongside the starting principal. Each contribution is compounded for the months remaining until the end of the term, so the total is higher than the lumpsum alone. For market-linked monthly investing use the SIP calculator instead.' },
        { q: 'Is compound interest good or bad?', a: 'It depends on which side of it you are on. Compounding builds savings and investments, and it also builds debt. A credit card at 36 percent compounded daily has an effective rate above 43 percent, which is why paying off high-interest debt usually beats investing the same money.' },
        { q: 'What is the effective annual rate?', a: 'The effective annual rate is what a nominal rate actually works out to once compounding is taken into account. Eight percent compounded quarterly has an effective annual yield of about 8.24 percent. It is the number to use when comparing products with different compounding frequencies.' },
      ],
      related: R('fd', 'sip', 'rd', 'ppf', 'emi', 'mf', 'ret'),
    },
  ],
};
