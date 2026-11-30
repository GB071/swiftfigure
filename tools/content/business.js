/**
 * Content pack: business & money calculators.
 */

const related = {
  margin: { href: '../business/profit-margin.html', icon: '📈', title: 'Profit Margin', color: '' },
  roi:    { href: '../business/roi-calculator.html', icon: '💹', title: 'ROI', color: 'purple' },
  salary: { href: '../business/salary-calculator.html', icon: '💼', title: 'Salary', color: 'orange' },
  free:   { href: '../business/freelance-rate.html', icon: '🧑‍💻', title: 'Freelance Rate', color: 'blue' },
  tip:    { href: '../business/tip-calculator.html', icon: '🍽️', title: 'Tip', color: 'pink' },
  gst:    { href: '../financial/gst-calculator.html', icon: '🧾', title: 'GST', color: 'orange' },
  tax:    { href: '../financial/income-tax-calculator.html', icon: '📋', title: 'Income Tax', color: '' },
  pct:    { href: '../math/percentage-calculator.html', icon: '％', title: 'Percentage', color: 'pink' },
  ci:     { href: '../financial/compound-interest-calculator.html', icon: '🔢', title: 'Compound Interest', color: 'purple' },
  sip:    { href: '../financial/sip-calculator.html', icon: '📈', title: 'SIP', color: '' },
  emi:    { href: '../financial/emi-calculator.html', icon: '🧮', title: 'EMI', color: 'blue' },
  hra:    { href: '../financial/hra-calculator.html', icon: '🏘️', title: 'HRA', color: 'purple' },
};
const R = (...k) => k.map((x) => related[x]);

module.exports = {
  categoryId: 'business',
  categoryName: 'Business Calculators',
  appCategory: 'BusinessApplication',

  pages: [

    /* ================================================== PROFIT MARGIN ==== */
    {
      file: 'business/profit-margin.html',
      name: 'Profit Margin Calculator',
      title: 'Profit Margin Calculator - Margin vs Markup | CalcHub',
      ogTitle: 'Profit Margin Calculator - Margin vs Markup',
      description: 'Free profit margin calculator. Enter cost and selling price to get gross profit, margin percentage and markup, with the difference clearly explained.',
      keywords: 'profit margin calculator, margin vs markup, gross margin calculator, markup calculator, selling price calculator, profit percentage',
      features: 'Gross profit, margin percentage, markup percentage, cost breakdown',
      howto: [
        { name: 'Enter your cost', text: 'Type what the item costs you to buy or produce.' },
        { name: 'Enter the selling price', text: 'Type the price you charge the customer.' },
        { name: 'Read margin and markup', text: 'The calculator shows gross profit, margin percentage and markup percentage side by side.' },
      ],
      body: [
        { h2: 'Margin and markup are not the same thing', id: 'what' },
        { lead: 'Both describe the gap between what something costs you and what you sell it for, but they divide that gap by different numbers. Margin is profit as a share of the <em>selling price</em>. Markup is profit as a share of the <em>cost</em>. Confusing the two is one of the most expensive mistakes in small business pricing.' },
        { p: 'Buy at 100 and sell at 150 and you have made 50. That is a 50% markup - because 50 is half of the cost. It is also a 33.3% margin - because 50 is a third of the selling price. Same transaction, same profit, two very different-looking percentages.' },

        { takeaways: [
          'Margin = profit ÷ selling price. Markup = profit ÷ cost.',
          'Markup is always the larger number for the same transaction.',
          'A 50% markup is a 33.3% margin; a 50% margin needs a 100% markup.',
          'Accountants and investors talk in margin; suppliers and buyers often talk in markup.',
          'Discounting eats margin far faster than most people expect.',
        ] },

        { h2: 'The formulas', id: 'formulas' },
        { formula: 'Gross profit = Selling price - Cost<br><br>Margin % = (Gross profit ÷ Selling price) × 100<br><br>Markup % = (Gross profit ÷ Cost) × 100' },
        { h3: 'Working backwards to a price' },
        { formula: 'Price from margin: Price = Cost ÷ (1 - Margin%/100)<br><br>Price from markup: Price = Cost × (1 + Markup%/100)' },
        { callout: '<strong>The classic pricing error.</strong> Wanting a 40% margin and adding 40% to cost gives you a 28.6% margin, not 40%. To get a 40% margin on a cost of 100 you must divide by 0.60, giving a price of 166.67 - not multiply by 1.40 to get 140.', warn: true },

        { h2: 'Worked example', id: 'example' },
        { p: 'Cost 100, selling price 150:' },
        { ul: [
          'Gross profit = 150 - 100 = <strong>50</strong>',
          'Margin = (50 ÷ 150) × 100 = <strong>33.33%</strong>',
          'Markup = (50 ÷ 100) × 100 = <strong>50%</strong>',
        ] },

        { h2: 'Margin and markup conversion table', id: 'conversion' },
        { table: {
          head: ['Markup', 'Equivalent margin', 'Price if cost is 100'],
          num: [2],
          rows: [
            ['10%', '9.1%', '110.00'],
            ['20%', '16.7%', '120.00'],
            ['25%', '20.0%', '125.00'],
            ['33.3%', '25.0%', '133.33'],
            ['50%', '33.3%', '150.00'],
            ['66.7%', '40.0%', '166.67'],
            ['100%', '50.0%', '200.00'],
            ['150%', '60.0%', '250.00'],
            ['300%', '75.0%', '400.00'],
          ],
          note: 'To convert markup to margin: margin = markup ÷ (1 + markup). To go the other way: markup = margin ÷ (1 - margin).',
        } },

        { h2: 'The three margins in a set of accounts', id: 'types' },
        { table: {
          head: ['Margin', 'Formula', 'What it tells you'],
          rows: [
            ['Gross margin', '(Revenue - COGS) ÷ Revenue', 'Whether the product itself is profitable'],
            ['Operating margin', 'Operating profit ÷ Revenue', 'Whether the business is profitable after running costs'],
            ['Net margin', 'Net profit ÷ Revenue', 'What is left after everything, including tax and interest'],
          ],
          note: 'This calculator computes gross margin. Operating and net margins subtract progressively more cost from the same revenue figure, so they are always lower.',
        } },

        { h2: 'What counts as a good margin?', id: 'benchmarks' },
        { table: {
          head: ['Sector', 'Typical gross margin', 'Why'],
          rows: [
            ['Grocery retail', '20-30%', 'High volume, low margin, thin net profit'],
            ['General retail', '35-50%', 'Must cover rent, staff and shrinkage'],
            ['Restaurants (food)', '60-70%', 'But labour and rent consume most of it'],
            ['Manufacturing', '25-40%', 'Depends heavily on scale and automation'],
            ['Professional services', '50-70%', 'Cost is mostly people'],
            ['Software (SaaS)', '75-90%', 'Marginal cost of another customer is near zero'],
          ],
          note: 'Broad industry ranges for orientation only. Gross margin says nothing about whether a business is profitable overall - a 70% gross margin can still lose money.',
        } },

        { h2: 'Why discounting is more dangerous than it looks', id: 'discounting' },
        { p: 'A discount comes entirely out of profit, so its effect on margin is disproportionate. On an item costing 100 and selling at 150 - a 33.3% margin:' },
        { table: {
          head: ['Discount', 'New price', 'Gross profit', 'New margin', 'Profit lost'],
          num: [1, 2, 3, 4],
          rows: [
            ['0%', '150.00', '50.00', '33.3%', '-'],
            ['5%', '142.50', '42.50', '29.8%', '15%'],
            ['10%', '135.00', '35.00', '25.9%', '30%'],
            ['20%', '120.00', '20.00', '16.7%', '60%'],
            ['30%', '105.00', '5.00', '4.8%', '90%'],
            ['33.3%', '100.00', '0.00', '0.0%', '100%'],
          ],
          note: 'A 10% discount does not cost you 10% - it costs 30% of your profit. At a 33.3% margin, a one-third discount wipes out profit entirely.',
        } },
        { callout: '<strong>How much extra volume does a discount need?</strong> To keep the same total profit after a 10% discount on a 33.3% margin, you need to sell about 43% more units. Discounts are usually a worse deal than they appear at the point of decision.' },

        { h2: 'Ways to improve margin', id: 'improving' },
        { ul: [
          '<strong>Raise prices.</strong> The most direct lever and usually the most under-used. A 5% price rise on a 33% margin lifts profit by 15%.',
          '<strong>Reduce cost of goods.</strong> Negotiate with suppliers, buy in larger quantities, or reduce waste.',
          '<strong>Change the mix.</strong> Sell more of what carries a high margin and less of what does not.',
          '<strong>Bundle rather than discount.</strong> Adding value protects the headline price in a way that cutting it does not.',
          '<strong>Cut discounting discipline problems.</strong> Unofficial discounts given by sales staff are a common silent drain.',
          '<strong>Review pricing regularly.</strong> Costs drift upward continuously; prices usually do not unless someone acts.',
        ] },
      ],
      faq: [
        { q: 'What is the difference between margin and markup?', a: 'Margin is profit as a percentage of the selling price; markup is profit as a percentage of the cost. Buying at 100 and selling at 150 is a 50 percent markup but a 33.3 percent margin. Markup is always the larger figure for the same transaction.' },
        { q: 'How do I calculate profit margin?', a: 'Subtract the cost from the selling price to get gross profit, divide that by the selling price, then multiply by 100. A 50 profit on a 150 sale is a 33.3 percent margin.' },
        { q: 'How do I price for a specific margin?', a: 'Divide the cost by one minus the margin as a decimal. For a 40 percent margin on a cost of 100, divide by 0.60 to get 166.67. Adding 40 percent to the cost gives 140, which is only a 28.6 percent margin - a very common and costly mistake.' },
        { q: 'How do I convert markup to margin?', a: 'Divide the markup by one plus the markup. A 50 percent markup becomes 0.5 ÷ 1.5 = 33.3 percent margin. To go the other way, divide the margin by one minus the margin: a 40 percent margin needs a 66.7 percent markup.' },
        { q: 'What is a good profit margin?', a: 'It varies enormously by sector. Grocery retail runs 20 to 30 percent gross margin, general retail 35 to 50 percent, professional services 50 to 70 percent and software often above 75 percent. Compare against your own industry rather than against a universal figure.' },
        { q: 'What is the difference between gross, operating and net margin?', a: 'Gross margin subtracts only the direct cost of goods. Operating margin also subtracts running costs such as rent and salaries. Net margin subtracts everything, including interest and tax. Each one is lower than the last, and net margin is what actually reaches the owner.' },
        { q: 'Why does a small discount hurt profit so much?', a: 'Because the discount comes entirely out of profit rather than out of cost. On a 33.3 percent margin, a 10 percent discount removes 30 percent of your profit, and a 33.3 percent discount removes all of it. You would need roughly 43 percent more sales to break even on a 10 percent discount.' },
        { q: 'Can margin be more than 100 percent?', a: 'No. Margin is profit divided by selling price, and profit can never exceed the selling price, so margin approaches but never reaches 100 percent. Markup, however, has no upper limit - an item costing 10 and selling for 100 has a 900 percent markup.' },
      ],
      related: R('roi', 'gst', 'pct', 'free', 'salary', 'tax', 'ci', 'tip'),
    },

    /* ================================================== ROI ============== */
    {
      file: 'business/roi-calculator.html',
      name: 'ROI Calculator',
      title: 'ROI Calculator - Return on Investment &amp; CAGR | CalcHub',
      ogTitle: 'ROI Calculator - Return on Investment &amp; CAGR',
      description: 'Free ROI calculator. Work out total return on investment, net gain, the multiplier and the annualised CAGR for any holding period.',
      keywords: 'ROI calculator, return on investment, CAGR calculator, annualised return, investment return calculator, profit percentage',
      features: 'Total ROI, net gain, multiplier and annualised CAGR',
      howto: [
        { name: 'Enter the initial investment', text: 'Type the total amount you put in.' },
        { name: 'Enter the final value', text: 'Type what the investment is now worth, or what you sold it for.' },
        { name: 'Enter the holding period', text: 'Give the number of years, which enables the annualised figure.' },
        { name: 'Read the results', text: 'The calculator shows total ROI, net gain, the multiplier and the annualised CAGR.' },
      ],
      body: [
        { h2: 'What is ROI?', id: 'what' },
        { lead: 'Return on Investment measures how much you gained relative to what you put in, expressed as a percentage. It is the most widely used measure of investment performance precisely because it is simple: one number, comparable across very different things.' },
        { p: 'Its simplicity is also its weakness. Plain ROI ignores time entirely, which means a 100% return earned over one year and a 100% return earned over twenty look identical. That is why this calculator also gives you CAGR - the annualised rate - which is the number you should actually use when comparing investments.' },

        { takeaways: [
          'ROI = (Final value - Initial investment) ÷ Initial investment × 100.',
          'Plain ROI ignores how long the money was invested.',
          'CAGR annualises the return and is the fair basis for comparison.',
          'A 100% ROI over 10 years is only 7.2% a year.',
          'ROI ignores risk, and higher returns almost always mean higher risk.',
        ] },

        { h2: 'The formulas', id: 'formulas' },
        { h3: 'Total ROI' },
        { formula: 'ROI % = ((Final value - Initial investment) ÷ Initial investment) × 100' },
        { h3: 'Annualised return (CAGR)' },
        { formula: 'CAGR % = [(Final value ÷ Initial investment)<sup>1/n</sup> - 1] × 100', where: [
          'n = number of years held',
        ] },
        { p: 'CAGR describes the constant annual rate that would take you from the starting value to the ending value over that period. Real returns never arrive that smoothly, but CAGR is the right basis for comparing investments of different durations.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'You invest 1,00,000 and it grows to 1,80,000 over 5 years:' },
        { ul: [
          'Net gain = 1,80,000 - 1,00,000 = <strong>80,000</strong>',
          'ROI = (80,000 ÷ 1,00,000) × 100 = <strong>80%</strong>',
          'Multiplier = 1.8×',
          'CAGR = [(1.8)<sup>1/5</sup> - 1] × 100 ≈ <strong>12.47% a year</strong>',
        ] },
        { p: 'The 80% figure sounds far more impressive than 12.47%, but the second number is the honest one for comparison - and it is the one you would compare against a fixed deposit or an index fund.' },

        { h2: 'Why time changes everything', id: 'time' },
        { p: 'The same 100% total return, over different holding periods:' },
        { table: {
          head: ['Holding period', 'Total ROI', 'Annualised CAGR', 'Verdict'],
          num: [1, 2],
          rows: [
            ['1 year', '100%', '100.00%', 'Exceptional'],
            ['3 years', '100%', '25.99%', 'Excellent'],
            ['5 years', '100%', '14.87%', 'Very good'],
            ['10 years', '100%', '7.18%', 'Modest'],
            ['20 years', '100%', '3.53%', 'Poor - likely below inflation'],
          ],
          note: 'Any advertised return quoted without a time period should be treated with suspicion. It is the single easiest way to make an ordinary result look remarkable.',
        } },
        { callout: '<strong>Always ask "over what period?"</strong> A brochure claiming "our clients have seen 150% returns" is meaningless without a timeframe. Over three years that is outstanding; over twenty-five it is worse than a savings account.' },

        { h2: 'What ROI leaves out', id: 'limitations' },
        { ul: [
          '<strong>Risk.</strong> A 20% return from government bonds and a 20% return from a speculative startup are not comparable achievements.',
          '<strong>Time,</strong> unless you use CAGR.',
          '<strong>Additional contributions.</strong> If you added money along the way, simple ROI overstates performance. XIRR is the correct measure for irregular cash flows.',
          '<strong>Costs.</strong> Brokerage, management fees, stamp duty and transaction charges all reduce real returns.',
          '<strong>Tax.</strong> Capital gains tax applies on realisation and can substantially reduce net return.',
          '<strong>Inflation.</strong> A 6% nominal return with 6% inflation is a zero real return.',
          '<strong>Opportunity cost.</strong> Beating zero is not the benchmark; beating the alternative you passed up is.',
        ] },

        { h2: 'Nominal versus real return', id: 'real' },
        { p: 'Inflation quietly erodes returns, and the effect over long periods is large.' },
        { formula: 'Real return ≈ [(1 + nominal) ÷ (1 + inflation)] - 1' },
        { table: {
          head: ['Nominal CAGR', 'Inflation', 'Real return', 'What it means'],
          rows: [
            ['12%', '6%', '5.66%', 'Genuine wealth creation'],
            ['8%', '6%', '1.89%', 'Barely ahead'],
            ['6%', '6%', '0.00%', 'Standing still'],
            ['4%', '6%', '-1.89%', 'Losing purchasing power'],
          ],
          note: 'The common shortcut of simply subtracting inflation from the nominal rate is close enough at low rates but drifts as rates rise.',
        } },

        { h2: 'How ROI is used in business', id: 'business' },
        { ul: [
          '<strong>Marketing ROI</strong> - revenue generated by a campaign relative to its cost.',
          '<strong>Capital expenditure</strong> - whether new equipment pays for itself, and how quickly.',
          '<strong>Training and hiring</strong> - harder to quantify but frequently modelled the same way.',
          '<strong>Property investment,</strong> where rental yield and capital appreciation combine.',
          '<strong>Project selection,</strong> ranking competing uses of a limited budget.',
        ] },
        { callout: '<strong>For business projects, ROI is a starting point rather than a decision rule.</strong> Net present value and internal rate of return handle the timing of cash flows properly, which matters a great deal when money goes out over several years before any comes back.' },
      ],
      faq: [
        { q: 'How is ROI calculated?', a: 'Subtract the initial investment from the final value, divide by the initial investment, then multiply by 100. Turning 1,00,000 into 1,80,000 is a net gain of 80,000, which is an 80 percent ROI.' },
        { q: 'What is CAGR and why does it matter?', a: 'CAGR is the Compound Annual Growth Rate - the constant yearly rate that would take you from your starting value to your ending value. It matters because plain ROI ignores time, so a 100 percent return over one year and over twenty look identical until you annualise them.' },
        { q: 'What is a good ROI?', a: 'It depends entirely on the timeframe and the risk taken. As a rough benchmark, long-run equity market returns have averaged around 10 to 12 percent a year, so a CAGR meaningfully above that involved either significant risk or considerable luck. Always compare annualised figures, not total returns.' },
        { q: 'Can ROI be negative?', a: 'Yes. If the final value is less than the initial investment, ROI is negative and represents a loss. An investment of 100,000 now worth 70,000 has an ROI of -30 percent.' },
        { q: 'How do I calculate ROI when I added money over time?', a: 'Simple ROI does not handle this correctly and will overstate your performance. Use XIRR instead, which accounts for the amount and timing of each cash flow. Most spreadsheet software has an XIRR function built in.' },
        { q: 'Does ROI account for inflation?', a: 'No, it gives the nominal return. To find the real return, divide one plus the nominal rate by one plus the inflation rate and subtract one. A 12 percent return with 6 percent inflation is a real return of about 5.66 percent.' },
        { q: 'Should I use ROI or CAGR to compare investments?', a: 'CAGR, almost always. It puts investments of different durations on the same footing. Total ROI is only meaningful when comparing two investments held for exactly the same period.' },
        { q: 'Does ROI include fees and taxes?', a: 'Not unless you build them in. Brokerage, management fees and transaction costs should be deducted from the final value or added to the initial investment, and capital gains tax applies when you sell. Gross ROI can look considerably better than what you actually keep.' },
      ],
      related: R('margin', 'ci', 'sip', 'pct', 'salary', 'free', 'tax'),
    },

    /* ================================================== SALARY =========== */
    {
      file: 'business/salary-calculator.html',
      name: 'Salary Calculator',
      title: 'Salary Calculator - Hourly, Daily, Monthly, Yearly | CalcHub',
      ogTitle: 'Salary Calculator - Convert Any Pay Period',
      description: 'Free salary calculator. Convert pay between hourly, daily, weekly, monthly and annual figures using your actual hours and working weeks.',
      keywords: 'salary calculator, hourly to annual salary, annual to hourly, pay converter, wage calculator, monthly salary calculator',
      features: 'Convert between any pay period, custom hours per week and weeks per year',
      howto: [
        { name: 'Enter your pay', text: 'Type the amount you are paid.' },
        { name: 'Select the pay period', text: 'Choose whether that figure is hourly, daily, weekly, monthly or annual.' },
        { name: 'Set your hours and weeks', text: 'Enter hours worked per week and paid weeks per year.' },
        { name: 'Read every equivalent', text: 'The calculator shows the same pay expressed in every other period.' },
      ],
      body: [
        { h2: 'Converting between pay periods', id: 'what' },
        { lead: 'Job offers arrive in inconsistent units. One role quotes an hourly rate, another a monthly figure, a third an annual package. Comparing them means converting everything to the same basis - and that requires knowing not just the money but the hours behind it.' },
        { p: 'This calculator converts in any direction, using your actual hours per week and paid weeks per year rather than assuming a standard. That matters: the same annual salary is a very different deal at 35 hours a week than at 55.' },

        { takeaways: [
          'Annual pay = hourly rate × hours per week × weeks per year.',
          'The standard full-time assumption is 40 hours × 52 weeks = 2,080 hours a year.',
          'Monthly pay is annual ÷ 12, not weekly × 4 - there are about 4.33 weeks in a month.',
          'These are gross figures; tax and deductions come out separately.',
          'Always compare offers on hourly rate, since that is the only measure that accounts for hours worked.',
        ] },

        { h2: 'The conversion formulas', id: 'formulas' },
        { formula: 'Annual = Hourly × Hours per week × Weeks per year<br><br>Hourly = Annual ÷ (Hours per week × Weeks per year)<br><br>Monthly = Annual ÷ 12<br><br>Weekly = Annual ÷ Weeks per year<br><br>Daily = Hourly × Hours per day' },
        { callout: '<strong>A month is not four weeks.</strong> There are 52 weeks in a year and 12 months, so the average month is about 4.33 weeks. Multiplying weekly pay by 4 understates monthly pay by roughly 8%, which over a year is nearly a month\'s salary.', warn: true },

        { h2: 'Worked example', id: 'example' },
        { p: 'An hourly rate of 500, working 40 hours a week for 52 weeks:' },
        { ul: [
          'Annual = 500 × 40 × 52 = <strong>10,40,000</strong>',
          'Monthly = 10,40,000 ÷ 12 ≈ <strong>86,667</strong>',
          'Weekly = 500 × 40 = <strong>20,000</strong>',
          'Daily (8 hours) = 500 × 8 = <strong>4,000</strong>',
        ] },

        { h2: 'Standard working hours reference', id: 'hours' },
        { table: {
          head: ['Pattern', 'Hours/week', 'Weeks/year', 'Total hours', 'Note'],
          num: [1, 2, 3],
          rows: [
            ['Full time', '40', '52', '2,080', 'The usual default assumption'],
            ['Full time with 4 weeks leave', '40', '48', '1,920', 'If leave is unpaid'],
            ['Standard UK week', '37.5', '52', '1,950', 'Excludes an unpaid lunch break'],
            ['Part time', '20', '52', '1,040', 'Half of full time'],
            ['Six-day week', '48', '52', '2,496', 'Common in some sectors'],
          ],
          note: 'Salaried employees are normally paid for holiday, so 52 weeks is the right figure. Contractors paid only for days worked should use 46 to 48.',
        } },
        { callout: '<strong>The quick mental conversion.</strong> To turn an hourly rate into a rough annual salary, double it and add three zeros. A rate of 25 an hour is about 50,000 a year. It works because 2,080 hours is close to 2,000.' },

        { h2: 'Gross pay is not take-home pay', id: 'gross-net' },
        { p: 'Everything on this page is gross - the figure before anything is deducted. What actually reaches your account is lower, typically by a substantial margin.' },
        { ul: [
          '<strong>Income tax,</strong> at whatever rate your total income attracts.',
          '<strong>Social security or provident fund</strong> contributions, often a fixed percentage.',
          '<strong>Professional tax</strong> in some jurisdictions.',
          '<strong>Health insurance premiums</strong> where deducted at source.',
          '<strong>Pension contributions,</strong> voluntary or mandatory.',
        ] },
        { p: 'Use the <a href="../financial/income-tax-calculator.html">income tax calculator</a> to estimate what remains, and the <a href="../financial/hra-calculator.html">HRA calculator</a> if part of your package is a housing allowance.' },

        { h2: 'CTC is not salary', id: 'ctc' },
        { p: 'Cost to Company is the total an employer spends on you, which is considerably more than what you are paid. It typically includes:' },
        { ul: [
          'Basic salary and allowances - the part you actually see',
          'The employer\'s provident fund contribution',
          'Gratuity provision, which you only receive after a qualifying period',
          'Health and life insurance premiums paid on your behalf',
          'Performance bonuses, which are usually variable and not guaranteed',
          'Occasionally, notional costs such as office space or equipment',
        ] },
        { callout: '<strong>Take-home pay is often 65-75% of CTC</strong> before income tax, and lower after. When comparing offers, always ask for the monthly in-hand figure rather than accepting the headline CTC number.' },

        { h2: 'Comparing two job offers properly', id: 'comparing' },
        { ol: [
          '<strong>Convert both to an hourly rate</strong> using the real hours each job expects, not the contractual ones.',
          '<strong>Count paid leave</strong> - 30 days of holiday is worth roughly 12% more than 15 days at the same salary.',
          '<strong>Value the benefits</strong> that would otherwise cost you money: health insurance, pension matching, transport, meals.',
          '<strong>Separate guaranteed from variable pay.</strong> A bonus that depends on company performance is not salary.',
          '<strong>Adjust for cost of living</strong> if the roles are in different cities.',
          '<strong>Include commuting time and cost,</strong> which is unpaid but very real.',
        ] },
        { p: 'A higher headline salary at 55 hours a week is frequently a lower hourly rate than a modest one at 38. The hourly figure is what makes that visible.' },
      ],
      faq: [
        { q: 'How do I convert an hourly wage to an annual salary?', a: 'Multiply the hourly rate by hours worked per week, then by paid weeks per year. At 500 an hour for 40 hours a week over 52 weeks, that is 500 × 40 × 52 = 10,40,000 a year.' },
        { q: 'How many working hours are in a year?', a: 'The standard full-time assumption is 2,080 hours, which is 40 hours a week for 52 weeks. If your leave is unpaid, use 48 weeks for 1,920 hours. A 37.5 hour week over 52 weeks gives 1,950.' },
        { q: 'How do I convert weekly pay to monthly?', a: 'Multiply weekly pay by 52 and divide by 12, or equivalently multiply by 4.333. Do not simply multiply by 4 - that understates monthly pay by about 8 percent, which adds up to nearly a month of salary over a year.' },
        { q: 'Is this calculator showing gross or net pay?', a: 'Gross - the figure before income tax, social security, provident fund and any other deductions. Net take-home pay is meaningfully lower. Use the income tax calculator to estimate what actually reaches your account.' },
        { q: 'What is the difference between CTC and salary?', a: 'CTC, or Cost to Company, is everything the employer spends on you, including their provident fund contribution, gratuity provision, insurance premiums and variable bonuses. Your actual salary is the portion paid to you, and take-home pay is typically 65 to 75 percent of CTC before income tax.' },
        { q: 'How do I compare two job offers with different hours?', a: 'Convert both to an hourly rate using the hours each job realistically expects rather than the contractual figure. A higher salary at 55 hours a week is often a lower hourly rate than a modest one at 38, and the hourly comparison is what makes that visible.' },
        { q: 'Should I use 48 or 52 weeks per year?', a: 'Use 52 if you are a salaried employee whose holiday is paid, since you are paid for all 52 weeks. Use 46 to 48 if you are a contractor or freelancer paid only for days actually worked, because unpaid leave reduces your billable weeks.' },
        { q: 'Is a quick way to estimate annual salary from an hourly rate?', a: 'Double the hourly rate and add three zeros. A rate of 25 an hour is roughly 50,000 a year. The shortcut works because full-time hours of 2,080 are close to 2,000.' },
      ],
      related: R('free', 'tax', 'hra', 'roi', 'margin', 'pct', 'emi', 'sip'),
    },

    /* ================================================== FREELANCE ======== */
    {
      file: 'business/freelance-rate.html',
      name: 'Freelance Rate Calculator',
      title: 'Freelance Rate Calculator - Set Your Hourly Rate | CalcHub',
      ogTitle: 'Freelance Rate Calculator - Set Your Hourly Rate',
      description: 'Free freelance hourly rate calculator. Work backwards from your target take-home pay, expenses, tax and billable hours to the rate you must charge.',
      keywords: 'freelance rate calculator, hourly rate calculator, contractor rate, day rate calculator, what should I charge, freelance pricing',
      features: 'Works backwards from target income, accounts for expenses tax and non-billable time',
      howto: [
        { name: 'Set your target take-home', text: 'Enter what you want to earn after tax and expenses.' },
        { name: 'Add your business expenses', text: 'Include software, equipment, insurance, accounting and workspace costs.' },
        { name: 'Enter your tax rate', text: 'Use your expected effective rate, including self-employment contributions.' },
        { name: 'Set working weeks and billable hours', text: 'Be realistic - billable hours are far fewer than working hours.' },
        { name: 'Read your rate', text: 'The calculator shows the hourly, daily and project rate you need to charge.' },
      ],
      body: [
        { h2: 'Why freelancers under-price', id: 'what' },
        { lead: 'The most common mistake in freelance pricing is taking a former salary, dividing by 2,080 hours, and quoting that as an hourly rate. It produces a number that is roughly half of what is actually needed - and it is the single biggest reason capable freelancers struggle financially.' },
        { p: 'Three things break that calculation. You pay your own business expenses. You pay tax that an employer previously handled, often at a higher effective rate. And crucially, you cannot bill for anywhere near every hour you work - sales, admin, invoicing, learning and unpaid proposals all consume time that no client pays for.' },
        { p: 'This calculator works backwards from what you need, through all three of those layers, to the rate you must actually charge.' },

        { takeaways: [
          'Rate = (target take-home + expenses) ÷ (1 - tax rate) ÷ billable hours.',
          'Billable hours are typically 50-60% of working hours, not 100%.',
          'A former salary divided by 2,080 hours is roughly half the rate you need.',
          'Every unbilled hour must be paid for by the hours you do bill.',
          'Raising your rate is almost always easier than finding more hours.',
        ] },

        { h2: 'The calculation', id: 'formula' },
        { formula: 'Gross needed = (Target take-home + Annual expenses) ÷ (1 - Tax rate)<br><br>Billable hours = Working weeks × Billable hours per week<br><br>Hourly rate = Gross needed ÷ Billable hours' },
        { p: 'Note the order. Expenses are added before tax is applied, because you must earn enough to cover both. Dividing by (1 - tax rate) grosses the figure up so that what remains after tax is what you actually wanted.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Target take-home 12,00,000, business expenses 2,00,000, effective tax rate 25%, 46 working weeks, 25 billable hours a week:' },
        { ul: [
          'Gross needed = (12,00,000 + 2,00,000) ÷ 0.75 = <strong>18,66,667</strong>',
          'Billable hours = 46 × 25 = <strong>1,150 hours</strong>',
          'Hourly rate = 18,66,667 ÷ 1,150 ≈ <strong>1,623 per hour</strong>',
          'Day rate (8 hours) ≈ <strong>12,986</strong>',
        ] },
        { p: 'Compare that with the naive calculation: 12,00,000 ÷ 2,080 = 577 an hour. The correct rate is nearly three times higher - and the naive figure would leave this freelancer badly short.' },

        { h2: 'The billable hours problem', id: 'billable' },
        { p: 'This is the input people get most wrong. A 40-hour working week does not contain 40 billable hours.' },
        { table: {
          head: ['Activity', 'Typical hours per week', 'Billable?'],
          num: [1],
          rows: [
            ['Client work', '25', 'Yes'],
            ['Sales, proposals and calls', '5', 'No'],
            ['Admin, invoicing and chasing payment', '3', 'No'],
            ['Marketing and content', '3', 'No'],
            ['Learning and professional development', '2', 'No'],
            ['Accounts and compliance', '2', 'No'],
          ],
          note: 'That is 40 hours worked and 25 billed - a 62.5% utilisation rate, which is a healthy figure for an established freelancer. New freelancers are often below 50%.',
        } },
        { callout: '<strong>Every unbilled hour is paid for by a billed one.</strong> At 62.5% utilisation, each billable hour has to carry 0.6 hours of unbillable work. That is not overhead you can eliminate - it is the actual cost of running a business rather than having a job.' },

        { h2: 'Expenses freelancers forget', id: 'expenses' },
        { ul: [
          '<strong>Software subscriptions</strong> - design tools, hosting, cloud storage, project management.',
          '<strong>Hardware,</strong> amortised over its replacement cycle rather than treated as a one-off.',
          '<strong>Professional indemnity and liability insurance.</strong>',
          '<strong>Accounting and legal fees,</strong> including tax filing.',
          '<strong>Workspace</strong> - a coworking desk, or a fair share of home costs.',
          '<strong>Internet, phone and utilities</strong> attributable to work.',
          '<strong>Training, courses and conferences.</strong>',
          '<strong>Marketing</strong> - website, portfolio hosting, advertising.',
          '<strong>Payment processing fees,</strong> which quietly take 2-3% of everything.',
          '<strong>Bad debt</strong> - assume some invoices will be paid late or never.',
        ] },

        { h2: 'What employment gave you for free', id: 'benefits' },
        { p: 'A salary is not just the money. Going freelance means self-funding everything that came bundled with it, and your rate has to cover all of it.' },
        { table: {
          head: ['Benefit', 'Typical value', 'Now your responsibility'],
          rows: [
            ['Paid holiday', '4-6 weeks', 'Unpaid time off - build it into working weeks'],
            ['Sick leave', 'Variable', 'No income when you cannot work'],
            ['Employer pension contribution', '5-12% of salary', 'Fund your own retirement'],
            ['Health insurance', 'Substantial', 'Buy your own policy'],
            ['Equipment and software', 'Provided', 'Buy and replace it yourself'],
            ['Steady income', 'Guaranteed monthly', 'Feast and famine, plus late payers'],
          ],
        } },

        { h2: 'Hourly, day rate or fixed price?', id: 'pricing-models' },
        { table: {
          head: ['Model', 'Advantages', 'Drawbacks', 'Best for'],
          rows: [
            ['Hourly', 'Simple, fair on scope changes', 'Penalises efficiency; caps your income', 'Open-ended or unclear work'],
            ['Day rate', 'Fewer arguments about hours', 'Awkward for short tasks', 'On-site or block-booked work'],
            ['Fixed project price', 'Rewards speed; clients prefer certainty', 'Scope creep is a serious risk', 'Well-defined deliverables'],
            ['Monthly retainer', 'Predictable income both ways', 'Can become an unbounded commitment', 'Ongoing relationships'],
            ['Value-based', 'Highest earning potential', 'Requires demonstrable business impact', 'Work with measurable outcomes'],
          ],
        } },
        { callout: '<strong>Hourly billing punishes competence.</strong> The better you get, the faster you finish, and the less you earn for the same result. Moving toward fixed-price or value-based pricing as you gain experience is how freelancers escape that trap - but it requires tightly defined scope and a written change process.' },

        { h2: 'Raising your rate', id: 'raising' },
        { ol: [
          '<strong>Start with new clients.</strong> Quote the new rate to everyone who has not worked with you before, and see what happens.',
          '<strong>Give existing clients notice.</strong> Thirty to sixty days is fair and rarely contested.',
          '<strong>Raise annually as a matter of routine,</strong> even modestly. Costs rise every year; rates should too.',
          '<strong>Justify with outcomes, not effort.</strong> Clients pay for results, not for how hard the work was.',
          '<strong>Accept that some clients will leave.</strong> If none do, your rate was almost certainly too low.',
          '<strong>Re-run this calculator each year,</strong> because your target income and expenses both change.',
        ] },
      ],
      faq: [
        { q: 'How do I calculate my freelance hourly rate?', a: 'Add your target take-home pay to your annual business expenses, divide by one minus your tax rate to gross it up, then divide by your realistic annual billable hours. The billable hours figure is the one people get wrong most often.' },
        { q: 'Why can I not just divide my old salary by 2,080?', a: 'Because that ignores three things: business expenses you now pay yourself, higher self-employment tax, and the fact that you cannot bill every hour you work. The correct rate is typically two to three times the naive figure.' },
        { q: 'How many hours a week can I actually bill?', a: 'Most established freelancers bill 25 to 30 hours out of a 40-hour week, a utilisation rate of about 60 to 75 percent. New freelancers are frequently below 50 percent because sales and marketing consume more time. Sales, admin, invoicing and learning are all unbillable but unavoidable.' },
        { q: 'How many weeks a year should I plan to work?', a: 'Around 46 to 48. That allows for holiday, public holidays, illness and quiet periods between contracts. Using 52 assumes you never take a day off and never have a gap between clients, which is not realistic.' },
        { q: 'Should I charge hourly or a fixed project price?', a: 'Hourly is safer for open-ended work but caps your income and penalises efficiency. Fixed pricing rewards speed and gives clients certainty, but requires tightly defined scope and a written change process. Most freelancers move towards fixed pricing as they gain experience.' },
        { q: 'What is a day rate and how does it relate to hourly?', a: 'A day rate is usually your hourly rate times seven or eight hours, sometimes with a small discount for a guaranteed full day. It suits on-site or block-booked work where counting individual hours would be impractical.' },
        { q: 'How much should I set aside for tax?', a: 'It depends on your jurisdiction and income, but 25 to 35 percent of gross is a common working assumption for self-employed people once income tax and social contributions are included. Set it aside in a separate account as invoices are paid rather than finding it at year end.' },
        { q: 'How often should I raise my rate?', a: 'At least annually. Your costs rise every year and your skills improve, so a static rate is a real-terms pay cut. Apply the new rate to new clients immediately and give existing clients 30 to 60 days notice. If no client ever objects, your rate was too low.' },
      ],
      related: R('salary', 'margin', 'tax', 'roi', 'pct', 'gst', 'ci', 'sip'),
    },

    /* ================================================== TIP ============== */
    {
      file: 'business/tip-calculator.html',
      name: 'Tip Calculator',
      title: 'Tip Calculator - Split the Bill &amp; Work Out Gratuity | CalcHub',
      ogTitle: 'Tip Calculator - Split the Bill',
      description: 'Free tip calculator. Work out the gratuity on any bill, see the total and split it evenly between any number of people, instantly.',
      keywords: 'tip calculator, gratuity calculator, split the bill, restaurant tip, how much to tip, bill splitter',
      features: 'Any tip percentage, bill splitting between any number of people, instant totals',
      howto: [
        { name: 'Enter the bill amount', text: 'Type the total before tip.' },
        { name: 'Choose a tip percentage', text: 'Set the gratuity rate you want to leave.' },
        { name: 'Enter the number of people', text: 'Set how many ways the bill should be split.' },
        { name: 'Read the result', text: 'The calculator shows the tip, the total and the amount per person.' },
      ],
      body: [
        { h2: 'Working out a tip', id: 'what' },
        { lead: 'Tipping arithmetic is simple in principle and awkward in practice, particularly across a table of people who have all had different things. This calculator handles the percentage and the split at the same time.' },
        { formula: 'Tip = Bill × (Tip % ÷ 100)<br><br>Total = Bill + Tip<br><br>Per person = Total ÷ Number of people' },

        { takeaways: [
          'Tip = bill × percentage ÷ 100; the total is bill plus tip.',
          'To find 15% mentally: take 10%, halve it, and add the two together.',
          'Tipping norms vary enormously between countries - 20% in the US, often nothing in Japan.',
          'Check whether service charge is already included before adding a tip.',
          'Tip on the pre-tax amount if you want to be precise; on the total if you want to be generous.',
        ] },

        { h2: 'Worked example', id: 'example' },
        { p: 'A bill of 2,400 with an 18% tip, split between 4 people:' },
        { ul: [
          'Tip = 2,400 × 0.18 = <strong>432</strong>',
          'Total = 2,400 + 432 = <strong>2,832</strong>',
          'Per person = 2,832 ÷ 4 = <strong>708</strong>',
        ] },

        { h2: 'Quick tip reference', id: 'reference' },
        { table: {
          head: ['Bill', '10%', '15%', '18%', '20%'],
          num: [0, 1, 2, 3, 4],
          rows: [
            ['500', '50', '75', '90', '100'],
            ['1,000', '100', '150', '180', '200'],
            ['1,500', '150', '225', '270', '300'],
            ['2,000', '200', '300', '360', '400'],
            ['2,500', '250', '375', '450', '500'],
            ['5,000', '500', '750', '900', '1,000'],
          ],
        } },
        { callout: '<strong>Mental arithmetic for tips.</strong> Move the decimal one place left to get 10%. Halve that for 5%. Add them for 15%; double the 10% for 20%. On a 2,400 bill: 10% is 240, 5% is 120, so 15% is 360 and 20% is 480.' },

        { h2: 'Tipping customs around the world', id: 'customs' },
        { table: {
          head: ['Country / region', 'Restaurant norm', 'Notes'],
          rows: [
            ['United States', '18-22%', 'Effectively obligatory; servers rely on tips for income'],
            ['Canada', '15-20%', 'Similar to the US'],
            ['United Kingdom', '10-15%', 'Often a discretionary service charge on the bill already'],
            ['Most of Europe', '5-10%', 'Service usually included; rounding up is common'],
            ['Japan', 'None', 'Tipping can cause genuine offence'],
            ['China', 'None to minimal', 'Not customary outside international hotels'],
            ['Australia / NZ', '0-10%', 'Not expected; staff receive a full wage'],
            ['India', '5-10%', 'Common in restaurants; check for an included service charge'],
            ['Middle East', '10-15%', 'Service charge is common but often does not reach staff'],
          ],
          note: 'Customs change and vary by establishment and city. When travelling, a quick check for current local practice is worthwhile - over-tipping in Japan is as awkward as under-tipping in New York.',
        } },

        { h2: 'Splitting the bill fairly', id: 'splitting' },
        { ul: [
          '<strong>Even split.</strong> Simplest and works well when everyone ordered similarly. What this calculator does by default.',
          '<strong>Itemised split.</strong> Each person pays for what they ordered, plus a proportional share of tip and tax. Fairer when orders differ a lot.',
          '<strong>Split by pairs or couples,</strong> which is often the practical middle ground.',
          '<strong>Rotating payment,</strong> where one person pays each time in a regular group - it evens out and avoids the arithmetic entirely.',
        ] },
        { callout: '<strong>The awkward-remainder problem.</strong> When the per-person amount does not divide neatly, round up rather than down. Rounding 707.65 to 710 each adds a small amount to the tip and avoids everyone hunting for coins.' },

        { h2: 'Service charge, tax and what you tip on', id: 'service-charge' },
        { ul: [
          '<strong>Check for an included service charge</strong> before tipping. Many restaurants add 10% automatically, and tipping again on top is optional rather than expected.',
          '<strong>Tipping on the pre-tax amount</strong> is technically correct, since tax is not part of the service.',
          '<strong>Tipping on the total including tax</strong> is simpler and slightly more generous. Either is perfectly acceptable.',
          '<strong>Large groups</strong> frequently have a mandatory gratuity applied - usually stated on the menu.',
          '<strong>A service charge does not always reach staff.</strong> If you want to be sure, leave cash directly.',
        ] },

        { h2: 'Tipping outside restaurants', id: 'other' },
        { table: {
          head: ['Service', 'Common in tipping cultures', 'Note'],
          rows: [
            ['Taxi or ride-share', '10-15%, or round up', 'Rounding up is widely acceptable'],
            ['Food delivery', '10-15% or a flat amount', 'Weather and distance justify more'],
            ['Hotel housekeeping', 'A small amount per night', 'Leave daily rather than at the end'],
            ['Hotel porter', 'Per bag', 'A small fixed amount each'],
            ['Hairdresser or barber', '10-20%', 'Common where tipping is customary'],
            ['Bartender', 'Per drink or 15-20% of the tab', 'Per drink is usual for simple orders'],
            ['Tour guide', '10-20%', 'Often shared with a driver'],
          ],
          note: 'These conventions apply in tipping cultures such as the US. In Japan, Australia and much of Asia none of them apply.',
        } },
      ],
      faq: [
        { q: 'How do I calculate a tip?', a: 'Multiply the bill by the tip percentage divided by 100. An 18 percent tip on a 2,400 bill is 2,400 × 0.18 = 432, making the total 2,832.' },
        { q: 'How much should I tip at a restaurant?', a: 'It depends entirely on the country. In the United States 18 to 22 percent is standard and effectively expected. In the UK 10 to 15 percent is normal, in most of Europe 5 to 10 percent or simply rounding up, and in Japan tipping is not practised at all.' },
        { q: 'How do I work out 15 percent in my head?', a: 'Move the decimal point one place left to get 10 percent, halve that to get 5 percent, and add them together. On a 2,400 bill, 10 percent is 240 and 5 percent is 120, so 15 percent is 360.' },
        { q: 'Should I tip on the pre-tax or post-tax amount?', a: 'Tipping on the pre-tax amount is technically correct, since tax is not part of the service you received. Tipping on the total is simpler and slightly more generous. Both are perfectly acceptable and the difference is usually small.' },
        { q: 'Do I still tip if a service charge is included?', a: 'Usually not, or only a small additional amount for exceptional service. Many restaurants add 10 percent automatically, so check the bill before adding more. Be aware that a service charge does not always reach the staff - leaving cash directly is more reliable if that matters to you.' },
        { q: 'How do I split a bill when people ordered different amounts?', a: 'Either split evenly for simplicity, which works when orders were broadly similar, or itemise so each person pays for what they ordered plus a proportional share of tip and tax. Splitting by couples is often the practical compromise.' },
        { q: 'Is it rude not to tip?', a: 'In the United States, yes - servers are frequently paid a reduced base wage on the assumption that tips make up the difference. In Japan, offering a tip can cause genuine offence. In most of Europe and Australia it is appreciated but entirely optional.' },
        { q: 'What should I do about an awkward remainder when splitting?', a: 'Round up rather than down. If the split comes to 707.65 each, having everyone pay 710 adds a little to the tip and avoids the group hunting for small change.' },
      ],
      related: R('pct', 'gst', 'salary', 'margin', 'roi', 'free', 'tax', 'ci'),
    },
  ],
};
