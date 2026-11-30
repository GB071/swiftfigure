/**
 * Content pack: loan calculators.
 * Every illustrative EMI figure below was produced with the standard EMI
 * formula and matches what each calculator on the page computes.
 */

const related = {
  emi:      { href: '../financial/emi-calculator.html', icon: '🧮', title: 'EMI', color: '' },
  home:     { href: '../financial/home-loan-calculator.html', icon: '🏡', title: 'Home Loan', color: 'blue' },
  car:      { href: '../financial/car-loan-calculator.html', icon: '🚗', title: 'Car Loan', color: 'orange' },
  personal: { href: '../financial/personal-loan-calculator.html', icon: '💳', title: 'Personal Loan', color: 'pink' },
  ci:       { href: '../financial/compound-interest-calculator.html', icon: '🔢', title: 'Compound Interest', color: 'purple' },
  sip:      { href: '../financial/sip-calculator.html', icon: '📈', title: 'SIP', color: '' },
  fd:       { href: '../financial/fd-calculator.html', icon: '🏦', title: 'Fixed Deposit', color: 'blue' },
  tax:      { href: '../financial/income-tax-calculator.html', icon: '📋', title: 'Income Tax', color: '' },
  hra:      { href: '../financial/hra-calculator.html', icon: '🏘️', title: 'HRA', color: 'purple' },
  salary:   { href: '../business/salary-calculator.html', icon: '💼', title: 'Salary', color: 'orange' },
};
const R = (...k) => k.map((x) => related[x]);

/* Blocks reused across all four loan pages, worded per page. */
const emiFormula = {
  formula: 'EMI = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)',
  where: [
    'EMI = Equated Monthly Instalment',
    'P = Principal (the amount borrowed)',
    'r = Monthly interest rate = Annual rate ÷ 12 ÷ 100',
    'n = Tenure in months = Years × 12',
  ],
};

module.exports = {
  categoryId: 'financial',
  categoryName: 'Financial Calculators',
  appCategory: 'FinanceApplication',

  pages: [

    /* ================================================== EMI ============== */
    {
      file: 'financial/emi-calculator.html',
      name: 'EMI Calculator',
      title: 'EMI Calculator - Loan EMI, Interest &amp; Schedule | CalcHub',
      ogTitle: 'EMI Calculator - Loan EMI, Interest &amp; Schedule',
      description: 'Free EMI calculator for home, car and personal loans. Find your monthly EMI, total interest payable and the full amortisation breakdown instantly.',
      keywords: 'EMI calculator, loan EMI calculator, home loan EMI, car loan EMI, personal loan EMI, monthly instalment calculator, amortisation',
      features: 'EMI, total interest and total payable, amortisation breakdown, multi-currency',
      howto: [
        { name: 'Enter the loan amount', text: 'Type the principal you want to borrow, or drag the slider.' },
        { name: 'Enter the interest rate', text: 'Use the annual rate the lender has quoted you.' },
        { name: 'Set the tenure', text: 'Choose the repayment period in years.' },
        { name: 'Read the EMI', text: 'The calculator shows your monthly instalment, the total interest and the total amount payable.' },
      ],
      body: [
        { h2: 'What is EMI?', id: 'what' },
        { lead: 'EMI stands for Equated Monthly Instalment - the fixed amount you pay your lender every month until a loan is fully repaid. Every EMI contains two parts: interest on the balance you still owe, and a repayment of some of the principal itself.' },
        { p: 'The instalment stays the same each month, but its composition changes constantly. In the first year most of what you pay is interest, because the outstanding balance is at its largest. By the final year the balance is small, so almost the entire payment goes to clearing principal. This is why paying a loan off early saves so much: you are removing the expensive, interest-heavy years from the schedule.' },
        { p: 'This calculator applies the standard EMI formula used by every bank, so the figure it produces should match a lender\'s quote to within rounding.' },

        { takeaways: [
          'EMI is fixed; the split between interest and principal inside it is not.',
          'A longer tenure lowers the EMI but raises total interest, often dramatically.',
          'Even a 0.5 percentage point difference in rate is worth lakhs over a long loan.',
          'Prepaying early saves far more than prepaying late.',
          'The EMI shown here excludes processing fees, insurance and other charges.',
        ] },

        { h2: 'How to use this EMI calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the loan amount.</strong> Use the amount you actually need to borrow, after your down payment.',
          '<strong>Enter the annual interest rate</strong> quoted by the lender. If you have been given a range, use the higher end to be safe.',
          '<strong>Set the tenure in years.</strong> Try several - the difference between 20 and 25 years is much larger than it looks.',
          '<strong>Read the three numbers:</strong> the monthly EMI, the total interest you will pay, and the total amount repaid over the loan.',
          '<strong>Sanity-check affordability.</strong> Lenders generally want all your EMIs together to stay under about 40-50% of net monthly income.',
        ] },

        { h2: 'EMI formula', id: 'formula' },
        emiFormula,
        { p: 'Total amount payable is EMI × n, and total interest is that figure minus the principal. The formula is derived from the present value of an annuity - it finds the single fixed payment that exactly clears the loan, with interest, over n months.' },
        { callout: '<strong>Why the exponent matters.</strong> Because (1 + r)<sup>n</sup> appears in both the numerator and the denominator, EMI does not fall in a straight line as you extend the tenure. Going from 10 to 20 years cuts the EMI by about 30%, but going from 20 to 30 years only cuts it by another 11% - while adding enormously to total interest.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A loan of 25,00,000 at 9% annual interest over 20 years:' },
        { ul: [
          'Monthly rate <em>r</em> = 9 ÷ 12 ÷ 100 = 0.0075',
          'Months <em>n</em> = 20 × 12 = 240',
          'EMI ≈ <strong>22,493</strong>',
          'Total payable = 22,493 × 240 ≈ <strong>53,98,356</strong>',
          'Total interest ≈ <strong>28,98,356</strong> - more than the original loan',
        ] },
        { p: 'That last line is the point most borrowers miss. Over a long tenure at a normal rate, the interest can easily exceed the amount you borrowed.' },

        { h2: 'How tenure changes your EMI and total interest', id: 'tenure' },
        { p: 'For a 50,00,000 loan at 8.5%:' },
        { table: {
          head: ['Tenure', 'Monthly EMI', 'Total interest', 'Total payable'],
          num: [1, 2, 3],
          rows: [
            ['10 years', '61,993', '24,39,141', '74,39,141'],
            ['15 years', '49,237', '38,62,656', '88,62,656'],
            ['20 years', '43,391', '54,13,879', '1,04,13,879'],
            ['25 years', '40,261', '70,78,406', '1,20,78,406'],
            ['30 years', '38,446', '88,40,443', '1,38,40,443'],
          ],
          note: 'Stretching from 20 to 30 years saves about 4,945 a month but costs an extra 34,26,564 in interest.',
        } },

        { h2: 'How the interest rate changes your EMI', id: 'rate' },
        { p: 'For a 50,00,000 loan over 20 years:' },
        { table: {
          head: ['Interest rate', 'Monthly EMI', 'Total interest'],
          num: [1, 2],
          rows: [
            ['7.5%', '40,280', '46,67,118'],
            ['8.0%', '41,822', '50,37,281'],
            ['8.5%', '43,391', '54,13,879'],
            ['9.0%', '44,986', '57,96,711'],
            ['9.5%', '46,607', '61,85,574'],
            ['10.0%', '48,251', '65,80,260'],
          ],
          note: 'Half a percentage point on this loan is worth roughly 3.7 lakh. Negotiating the rate is usually the highest-value hour you will spend on a loan.',
        } },

        { h2: 'What is amortisation?', id: 'amortisation' },
        { p: 'Amortisation is the schedule showing how each EMI is divided between interest and principal across the life of the loan. On the 25,00,000 / 9% / 20-year loan above:' },
        { table: {
          head: ['Period', 'Roughly how much of each EMI is interest', 'What that means'],
          rows: [
            ['Month 1', 'About 18,750 of the 22,493', 'Only around 3,743 reduces your debt'],
            ['Year 5', 'About three-quarters', 'The balance has barely moved'],
            ['Year 12', 'About half', 'Principal repayment overtakes interest just after month 149'],
            ['Final year', 'Almost nothing', 'Nearly the whole EMI clears principal'],
          ],
          note: 'This front-loading is why prepayments made in the first third of a loan are worth several times the same amount paid near the end.',
        } },

        { h2: 'How to reduce your EMI or your total interest', id: 'reduce' },
        { ul: [
          '<strong>Make a bigger down payment.</strong> Less principal means both a lower EMI and less interest, with no downside.',
          '<strong>Negotiate the rate.</strong> A strong credit score, an existing relationship with the bank, or a competing written offer are all real leverage.',
          '<strong>Prepay early and often.</strong> Floating-rate home loans usually allow part-prepayment without penalty. Choose to shorten the tenure rather than reduce the EMI - it saves far more.',
          '<strong>Pay one extra EMI a year.</strong> Thirteen payments a year instead of twelve can cut several years off a long loan.',
          '<strong>Refinance if rates fall.</strong> A balance transfer to a cheaper lender can be worth it if the remaining tenure is long and the transfer costs are modest.',
          '<strong>Shorten the tenure when your income rises.</strong> Keeping the EMI at the same share of a growing salary quietly clears the loan years earlier.',
        ] },
        { callout: '<strong>Prepay to shorten, not to shrink.</strong> When you prepay, lenders normally offer a choice: keep the tenure and reduce the EMI, or keep the EMI and shorten the tenure. The second saves substantially more interest, because you are cutting off the tail of the loan entirely.' },

        { h2: 'Fixed vs floating rate', id: 'fixed-floating' },
        { table: {
          head: ['', 'Fixed rate', 'Floating rate'],
          rows: [
            ['EMI over time', 'Unchanged for the fixed period', 'Changes when benchmark rates move'],
            ['Starting rate', 'Usually higher', 'Usually lower'],
            ['Prepayment penalty', 'Often charged', 'Usually none on personal-use loans'],
            ['Best when', 'You value certainty, or rates look set to rise', 'Rates look set to fall, or you plan to prepay'],
          ],
        } },
        { p: 'Note that when a floating rate rises, many lenders keep the EMI unchanged and quietly extend the tenure instead. It is worth checking which lever your lender pulls.' },

        { h2: 'What the EMI figure does not include', id: 'excluded' },
        { ul: [
          '<strong>Processing fee</strong> - typically a percentage of the loan, charged upfront.',
          '<strong>Loan insurance</strong> premiums, which some lenders bundle into the disbursed amount.',
          '<strong>Documentation, legal and valuation charges</strong> on secured loans.',
          '<strong>Prepayment or foreclosure charges,</strong> where they apply.',
          '<strong>Late payment penalties</strong> and the credit-score damage a missed EMI causes.',
        ] },
      ],
      faq: [
        { q: 'What is EMI?', a: 'EMI stands for Equated Monthly Instalment - the fixed amount paid to a lender each month until a loan is repaid. Each instalment covers interest on the outstanding balance plus a portion of the principal. The amount stays constant, but the split between interest and principal shifts towards principal over time.' },
        { q: 'How is EMI calculated?', a: 'With the formula EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the loan amount, r is the monthly interest rate (annual rate divided by 12 and by 100) and n is the tenure in months. Total interest is the EMI multiplied by n, minus the principal.' },
        { q: 'Does EMI change over the loan tenure?', a: 'For a fixed-rate loan the EMI stays the same throughout. For a floating-rate loan it can change whenever the lender revises rates, although many lenders keep the EMI constant and adjust the tenure instead.' },
        { q: 'Should I choose a longer or shorter tenure?', a: 'A longer tenure gives a smaller, more affordable EMI but a much larger total interest bill. On a 50 lakh loan at 8.5 percent, extending from 20 to 30 years saves about 4,945 a month but costs an extra 34 lakh in interest. Pick the shortest tenure whose EMI you can comfortably sustain.' },
        { q: 'Can I prepay my loan to reduce EMI?', a: 'Yes. Prepayment reduces the outstanding principal, and lenders normally let you choose between a lower EMI over the same tenure or the same EMI over a shorter tenure. Shortening the tenure saves considerably more interest.' },
        { q: 'What is amortisation?', a: 'Amortisation is the schedule showing how each EMI is divided between interest and principal over the life of the loan. Early instalments are mostly interest because the outstanding balance is large; later ones are mostly principal. This front-loading is why early prepayments are so effective.' },
        { q: 'How much EMI can I afford?', a: 'A common guideline is that all your EMIs together should stay under 40 to 50 percent of net monthly income, and a home loan EMI alone under about 30 to 40 percent. Lenders apply their own version of this test when assessing eligibility.' },
        { q: 'What happens if I miss an EMI?', a: 'You will be charged a late payment penalty and the missed payment is reported to credit bureaus, which lowers your credit score and makes future borrowing more expensive. Repeated defaults can lead to the loan being classified as non-performing and, on a secured loan, to recovery action against the asset.' },
        { q: 'Does this calculator include processing fees?', a: 'No. It computes the pure EMI from the loan amount, rate and tenure. Processing fees, insurance premiums, documentation charges and any prepayment penalties are separate and vary by lender, so add them yourself when comparing offers.' },
        { q: 'Is a fixed or floating interest rate better?', a: 'Fixed rates give certainty and usually start higher; floating rates start lower but move with the market. Floating generally suits borrowers who expect rates to fall or who plan to prepay, since floating-rate loans for personal use typically carry no prepayment penalty.' },
      ],
      related: R('home', 'car', 'personal', 'ci', 'fd', 'sip', 'tax', 'salary'),
    },

    /* ================================================== HOME LOAN ======== */
    {
      file: 'financial/home-loan-calculator.html',
      name: 'Home Loan Calculator',
      title: 'Home Loan EMI Calculator - Interest &amp; Eligibility | CalcHub',
      ogTitle: 'Home Loan EMI Calculator - Interest &amp; Eligibility',
      description: 'Free home loan EMI calculator. Work out your monthly instalment, total interest and total cost for any loan amount, interest rate and tenure.',
      keywords: 'home loan calculator, home loan EMI calculator, housing loan EMI, mortgage calculator, home loan interest calculator, home loan eligibility',
      features: 'Home loan EMI, total interest, total payable, tenure comparison, multi-currency',
      howto: [
        { name: 'Enter the loan amount', text: 'Type the amount you need to borrow after your down payment.' },
        { name: 'Enter the interest rate', text: 'Use the annual rate offered by your bank or housing finance company.' },
        { name: 'Set the tenure', text: 'Home loans commonly run from 10 to 30 years.' },
        { name: 'Review the result', text: 'Check the EMI, the total interest over the loan and the total amount repayable.' },
      ],
      body: [
        { h2: 'What is a home loan EMI calculator?', id: 'what' },
        { lead: 'A home loan EMI calculator tells you the fixed monthly payment required to repay a housing loan over a chosen term, along with the total interest that repayment will cost you. For most people a home loan is the largest financial commitment of their life, so it is worth understanding these numbers before signing anything.' },
        { p: 'A home loan is a secured loan: the property itself is the collateral. That security is why housing loans carry the lowest interest rates of any large consumer borrowing, and why tenures stretch to twenty or thirty years. It is also why the total interest can end up rivalling or exceeding the price of the house.' },

        { takeaways: [
          'Home loan EMI uses the same formula as any other loan; only the scale and tenure differ.',
          'Over a 20-30 year term the interest often exceeds the amount borrowed.',
          'Lenders typically fund 75-90% of the property value, so plan for a substantial down payment.',
          'Total cost includes stamp duty, registration and legal fees - none of which the loan usually covers.',
          'Prepaying in the first ten years saves far more than prepaying later.',
        ] },

        { h2: 'How to use this home loan calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Work out the loan amount.</strong> Property price minus your down payment. Remember the lender will fund a percentage of the property value, not of the total cost including duties.',
          '<strong>Enter the interest rate.</strong> Use the actual offered rate, not the advertised headline, which is usually reserved for the strongest credit profiles.',
          '<strong>Set the tenure.</strong> Compare 15, 20 and 25 years before deciding - the total-interest column moves far more than the EMI column.',
          '<strong>Check affordability</strong> against the 30-40% of net income guideline for a housing EMI.',
          '<strong>Re-run with a larger down payment</strong> to see how much interest each extra unit of upfront money saves.',
        ] },

        { h2: 'Home loan EMI formula', id: 'formula' },
        emiFormula,
        { p: 'The interest portion of each instalment is calculated on the balance outstanding at that moment, and whatever is left of the EMI reduces the principal. Because the balance falls very slowly at first, early instalments are overwhelmingly interest.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 50,00,000 home loan at 8.5% over 20 years:' },
        { ul: [
          'Monthly rate = 8.5 ÷ 12 ÷ 100 ≈ 0.007083',
          'Months = 240',
          'EMI ≈ <strong>43,391</strong>',
          'Total payable ≈ <strong>1,04,13,879</strong>',
          'Total interest ≈ <strong>54,13,879</strong> - more than the loan itself',
        ] },

        { h2: 'The tenure trade-off', id: 'tenure' },
        { p: 'The same 50,00,000 loan at 8.5%, at different tenures:' },
        { table: {
          head: ['Tenure', 'Monthly EMI', 'Total interest', 'Total repaid'],
          num: [1, 2, 3],
          rows: [
            ['10 years', '61,993', '24,39,141', '74,39,141'],
            ['15 years', '49,237', '38,62,656', '88,62,656'],
            ['20 years', '43,391', '54,13,879', '1,04,13,879'],
            ['25 years', '40,261', '70,78,406', '1,20,78,406'],
            ['30 years', '38,446', '88,40,443', '1,38,40,443'],
          ],
          note: 'The EMI barely moves after 20 years, but the interest keeps climbing steeply. Long tenures buy very little affordability at a very high price.',
        } },
        { callout: '<strong>A useful way to read that table.</strong> Going from 30 years to 20 costs 4,945 more per month - but saves 34,26,564. That is a return no investment will match. If you can afford the shorter tenure, take it.' },

        { h2: 'Rate matters as much as tenure', id: 'rate' },
        { p: 'For 50,00,000 over 20 years:' },
        { table: {
          head: ['Interest rate', 'Monthly EMI', 'Total interest'],
          num: [1, 2],
          rows: [
            ['7.5%', '40,280', '46,67,118'],
            ['8.0%', '41,822', '50,37,281'],
            ['8.5%', '43,391', '54,13,879'],
            ['9.0%', '44,986', '57,96,711'],
            ['9.5%', '46,607', '61,85,574'],
            ['10.0%', '48,251', '65,80,260'],
          ],
          note: 'From 7.5% to 10% is 19,13,142 in extra interest on the same loan.',
        } },

        { h2: 'Costs a home loan does not cover', id: 'costs' },
        { p: 'Lenders fund a percentage of the <em>property value</em>. Everything else is yours to find in cash:' },
        { ul: [
          '<strong>Down payment</strong> - usually 10-25% of the property value.',
          '<strong>Stamp duty and registration</strong> - a significant percentage of the property value in most jurisdictions.',
          '<strong>Processing fee</strong> - typically a fraction of a percent of the loan, sometimes capped.',
          '<strong>Legal and technical valuation charges.</strong>',
          '<strong>Home insurance,</strong> often required by the lender.',
          '<strong>Society transfer charges, brokerage, interiors and moving costs.</strong>',
        ] },
        { callout: '<strong>Budget for roughly 10-15% of the property price in cash on top of the down payment.</strong> Running out of liquidity at registration is one of the most common and most avoidable problems in a home purchase.' },

        { h2: 'How lenders assess eligibility', id: 'eligibility' },
        { ul: [
          '<strong>Income and stability.</strong> Salaried applicants are assessed on net monthly income; self-employed applicants on two to three years of filed returns.',
          '<strong>Existing obligations.</strong> Every other EMI you pay reduces what you can borrow.',
          '<strong>Credit score.</strong> A high score unlocks both approval and the best rate tier.',
          '<strong>Age and remaining working life.</strong> The tenure generally cannot run past retirement age.',
          '<strong>Property value and legal title.</strong> The lender values the property independently and will not lend against unclear title.',
          '<strong>Co-applicant income.</strong> Adding an earning spouse usually increases eligibility substantially.',
        ] },

        { h2: 'Strategies that save real money', id: 'strategies' },
        { ul: [
          '<strong>Prepay in the first third of the loan,</strong> when the balance - and therefore the interest - is at its largest.',
          '<strong>Choose tenure reduction over EMI reduction</strong> whenever you prepay.',
          '<strong>Pay one extra EMI a year.</strong> On a 20-year loan this alone can cut roughly three to four years off the term.',
          '<strong>Compare a balance transfer</strong> if your rate is well above current market rates and a long tenure remains.',
          '<strong>Consider a shorter tenure with a co-applicant</strong> rather than a longer one alone.',
          '<strong>Use tax benefits where available,</strong> but never let a deduction justify keeping expensive debt alive longer than necessary.',
        ] },
      ],
      faq: [
        { q: 'How is home loan EMI calculated?', a: 'With the standard EMI formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the loan amount, r is the monthly interest rate and n is the tenure in months. The calculator applies exactly this, so the result should match your lender to within rounding.' },
        { q: 'How much home loan can I get?', a: 'Lenders typically fund 75 to 90 percent of the property value, subject to your income supporting the EMI. A common internal test is that the total of all your EMIs stays under 40 to 50 percent of net monthly income. Adding an earning co-applicant usually raises the amount significantly.' },
        { q: 'What tenure should I choose for a home loan?', a: 'The shortest one whose EMI you can comfortably sustain. On a 50 lakh loan at 8.5 percent, a 20-year term costs about 4,945 more per month than 30 years but saves more than 34 lakh in interest. Long tenures buy very little affordability for a very high price.' },
        { q: 'Should I prepay my home loan?', a: 'Usually yes, especially in the first ten years while the outstanding balance is large. Floating-rate home loans for personal use generally carry no prepayment penalty. When you prepay, choose to shorten the tenure rather than reduce the EMI - it saves considerably more interest.' },
        { q: 'What is the difference between fixed and floating home loan rates?', a: 'A fixed rate keeps the EMI unchanged for the fixed period and usually starts higher. A floating rate moves with a benchmark, starts lower, and typically allows penalty-free prepayment. Most long-tenure home loans are taken on floating rates for that flexibility.' },
        { q: 'What costs are not covered by a home loan?', a: 'The down payment, stamp duty and registration, processing fees, legal and valuation charges, home insurance, brokerage and interiors. Lenders fund a percentage of the property value only, so budget roughly 10 to 15 percent of the price in cash on top of the down payment.' },
        { q: 'Does a home loan give tax benefits?', a: 'In many countries, including India, both the principal repaid and the interest paid on a home loan qualify for deductions, subject to limits and conditions that differ for self-occupied and let-out property. Rules change with each budget, so confirm current provisions before relying on them.' },
        { q: 'Can I transfer my home loan to another bank?', a: 'Yes. A balance transfer moves the outstanding loan to a lender offering a lower rate. It is usually worth doing when the rate difference is meaningful and a long tenure remains, since the saving has time to outweigh the processing and legal costs of the switch.' },
        { q: 'What credit score do I need for a home loan?', a: 'Most lenders look for a score above 750 for the best rates, and will often still approve above 700 at a slightly higher rate. Below that, approval becomes harder and pricing worsens noticeably, so it is worth improving the score before applying.' },
        { q: 'Is it better to buy with a bigger down payment?', a: 'A larger down payment lowers both the EMI and the total interest, and can move you into a better rate tier. The counter-argument is liquidity: never empty your emergency fund to increase a down payment, because a home loan is much cheaper than the emergency borrowing you would otherwise need.' },
      ],
      related: R('emi', 'car', 'personal', 'ci', 'hra', 'tax', 'sip', 'fd'),
    },

    /* ================================================== CAR LOAN ========= */
    {
      file: 'financial/car-loan-calculator.html',
      name: 'Car Loan Calculator',
      title: 'Car Loan EMI Calculator - Monthly Payment | CalcHub',
      ogTitle: 'Car Loan EMI Calculator - Monthly Payment &amp; Interest',
      description: 'Free car loan EMI calculator. Find your monthly car payment, total interest and total cost for any loan amount, rate and tenure before you buy.',
      keywords: 'car loan calculator, car loan EMI calculator, auto loan calculator, vehicle loan EMI, car finance calculator, monthly car payment',
      features: 'Car loan EMI, total interest, total cost, tenure comparison, multi-currency',
      howto: [
        { name: 'Enter the loan amount', text: 'Type the on-road price minus your down payment and any trade-in value.' },
        { name: 'Enter the interest rate', text: 'Use the annual rate quoted by the bank or the dealership finance desk.' },
        { name: 'Set the tenure', text: 'Car loans usually run from three to seven years.' },
        { name: 'Read the monthly payment', text: 'The calculator shows the EMI, the total interest and the total amount you will repay.' },
      ],
      body: [
        { h2: 'What is a car loan EMI calculator?', id: 'what' },
        { lead: 'A car loan calculator works out the fixed monthly payment on a vehicle loan, plus the total interest that financing will add to the price of the car. It turns a showroom conversation about "how much per month" into a number you can actually compare across lenders.' },
        { p: 'A car loan is secured against the vehicle, so rates sit between a home loan and a personal loan. The important difference is the asset: a car loses value from the moment you drive it away, while the loan balance falls on its own schedule. Finance the wrong way and you can spend years owing more than the car is worth.' },

        { takeaways: [
          'Car loan EMI uses the same formula as every other loan.',
          'Lenders typically fund 80-90% of the on-road price; the rest is your down payment.',
          'Tenures beyond five years lower the EMI but risk negative equity as the car depreciates.',
          'The real cost of ownership includes insurance, fuel, servicing and depreciation - often more than the EMI.',
          'Dealer finance is convenient but not always the cheapest; always compare a direct bank quote.',
        ] },

        { h2: 'How to use this car loan calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Start from the on-road price,</strong> not the ex-showroom price. Registration, insurance and accessories all add to what you actually need to fund.',
          '<strong>Subtract your down payment</strong> and any trade-in value to get the loan amount.',
          '<strong>Enter the offered interest rate.</strong> Get quotes from at least one bank as well as the dealership.',
          '<strong>Set the tenure.</strong> Compare three, five and seven years and look at the total interest, not only the EMI.',
          '<strong>Add the running costs</strong> separately before deciding what you can afford.',
        ] },

        { h2: 'Car loan EMI formula', id: 'formula' },
        emiFormula,
        { p: 'Total interest is EMI × n - P. Car loans are almost always on a reducing-balance basis, which is what this formula assumes. Be alert to any quote based on a "flat rate" - see the warning below.' },
        { callout: '<strong>Flat rate versus reducing balance.</strong> A flat rate charges interest on the full original amount for the whole tenure, even though your balance is falling. A 6% flat rate is roughly equivalent to an 11-12% reducing-balance rate. Always ask which basis a quote uses, and compare only reducing-balance numbers.', warn: true },

        { h2: 'Worked example', id: 'example' },
        { p: 'An 8,00,000 car loan at 9.5% over 5 years:' },
        { ul: [
          'Monthly rate ≈ 0.007917, months = 60',
          'EMI ≈ <strong>16,801</strong>',
          'Total payable ≈ <strong>10,08,089</strong>',
          'Total interest ≈ <strong>2,08,089</strong>',
        ] },
        { p: 'Financing adds roughly 26% to the cost of the car - before insurance, fuel or servicing.' },

        { h2: 'How tenure changes the numbers', id: 'tenure' },
        { p: 'An 8,00,000 loan at 9.5%:' },
        { table: {
          head: ['Tenure', 'Monthly EMI', 'Total interest', 'Total paid'],
          num: [1, 2, 3],
          rows: [
            ['3 years', '25,626', '1,22,549', '9,22,549'],
            ['5 years', '16,801', '2,08,089', '10,08,089'],
            ['7 years', '13,075', '2,98,316', '10,98,316'],
          ],
          note: 'Stretching from three to seven years cuts the EMI by about half but multiplies the interest by roughly two and a half.',
        } },

        { h2: 'Depreciation: the cost nobody quotes you', id: 'depreciation' },
        { p: 'A new car typically loses a large slice of its value in the first year and continues falling steadily afterwards. Meanwhile your loan balance reduces slowly, because early EMIs are mostly interest. On a long tenure with a small down payment, the two curves can cross the wrong way.' },
        { table: {
          head: ['After', 'Typical share of value retained', 'What it means for a 7-year loan'],
          rows: [
            ['1 year', 'Roughly 80%', 'Balance may already exceed value with a small down payment'],
            ['3 years', 'Roughly 55-60%', 'Still likely underwater on a long tenure'],
            ['5 years', 'Roughly 40-45%', 'Balance and value converge around here'],
            ['7 years', 'Roughly 30%', 'Loan finally clears'],
          ],
          note: 'Depreciation rates vary widely by brand, model and market. These are broad illustrative ranges, not a valuation.',
        } },
        { callout: '<strong>Being "underwater" matters in practice.</strong> If the car is written off in an accident, insurance pays its market value - not your outstanding loan. A large down payment and a shorter tenure are the simplest protection against having to repay a loan on a car you no longer own.' },

        { h2: 'New car or used car finance?', id: 'new-used' },
        { table: {
          head: ['', 'New car loan', 'Used car loan'],
          rows: [
            ['Interest rate', 'Lower', 'Typically 2-4 points higher'],
            ['Funding available', 'Up to about 90% of on-road price', 'Usually a lower percentage of valuation'],
            ['Maximum tenure', 'Up to 7 years', 'Often capped, and limited by vehicle age'],
            ['Depreciation you absorb', 'The steepest first-year drop', 'Much less - the first owner took it'],
            ['Total cost of ownership', 'Higher', 'Usually lower, if the car is sound'],
          ],
        } },

        { h2: 'The full cost of running a car', id: 'ownership' },
        { p: 'The EMI is only part of what a car costs each month. Before committing, add:' },
        { ul: [
          '<strong>Insurance,</strong> which is highest in the early years and mandatory while the vehicle is financed.',
          '<strong>Fuel or charging,</strong> the largest recurring variable cost for most owners.',
          '<strong>Servicing and consumables</strong> - tyres, brakes, batteries and scheduled maintenance.',
          '<strong>Parking, tolls and taxes,</strong> which vary enormously by city.',
          '<strong>Depreciation,</strong> invisible month to month but the single biggest cost of new-car ownership.',
        ] },
        { p: 'A widely used guideline is to keep the car EMI under about 15% of net monthly income, and total transport costs under about 20%.' },
      ],
      faq: [
        { q: 'How is car loan EMI calculated?', a: 'Using the standard reducing-balance formula EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the loan amount, r is the monthly interest rate and n is the tenure in months. Total interest is the EMI times the number of months, minus the amount borrowed.' },
        { q: 'How much down payment should I make on a car?', a: 'Lenders usually require at least 10 to 20 percent of the on-road price, but 20 to 30 percent is a better target. A larger down payment lowers the EMI and the total interest, and protects you from owing more than the car is worth while it depreciates.' },
        { q: 'What is the best tenure for a car loan?', a: 'Three to five years for most buyers. Seven-year loans look attractive because the EMI is low, but they nearly triple the interest compared with a three-year term and keep you in negative equity for years. A useful rule is to keep the tenure shorter than how long you intend to own the car.' },
        { q: 'What is the difference between a flat rate and a reducing-balance rate?', a: 'A flat rate charges interest on the original loan amount for the entire tenure, ignoring the fact that your balance is falling. A reducing-balance rate charges interest only on what you still owe. A 6 percent flat rate is roughly equivalent to 11 to 12 percent reducing balance, so always confirm which basis a quote uses.' },
        { q: 'Is dealer finance cheaper than a bank loan?', a: 'Not necessarily. Dealer finance is convenient and sometimes carries genuine manufacturer subvention, but it can also be priced higher or bundled with add-ons. Always get an independent quote from at least one bank and compare the total interest, not just the monthly payment.' },
        { q: 'Can I prepay or foreclose a car loan?', a: 'Usually yes, though many car loans carry a foreclosure charge of a few percent of the outstanding balance, sometimes with a lock-in for the first six to twelve months. Check the penalty before assuming early repayment will save you money.' },
        { q: 'Should I buy a new or a used car on finance?', a: 'Used car loans carry higher rates and shorter tenures, but the car itself has already taken the steepest depreciation. On total cost of ownership a sound used car is usually the cheaper decision, provided you have it independently inspected.' },
        { q: 'What happens if my car is written off while the loan is outstanding?', a: 'Insurance pays the market value of the vehicle, which on a long-tenure loan with a small down payment can be less than your outstanding balance. You remain liable for the shortfall. Some insurers offer gap or return-to-invoice cover specifically for this situation.' },
        { q: 'How much car can I afford?', a: 'A common guideline is to keep the car EMI under about 15 percent of net monthly income and all transport costs, including fuel, insurance and servicing, under about 20 percent. Remember that the EMI is only part of what the car will cost you each month.' },
      ],
      related: R('emi', 'home', 'personal', 'ci', 'salary', 'fd', 'sip', 'tax'),
    },

    /* ================================================== PERSONAL LOAN ==== */
    {
      file: 'financial/personal-loan-calculator.html',
      name: 'Personal Loan Calculator',
      title: 'Personal Loan EMI Calculator - Interest &amp; Cost | CalcHub',
      ogTitle: 'Personal Loan EMI Calculator - Interest &amp; Cost',
      description: 'Free personal loan EMI calculator. Work out your monthly instalment, total interest and true cost of borrowing before you accept a loan offer.',
      keywords: 'personal loan calculator, personal loan EMI calculator, unsecured loan calculator, personal loan interest, instant loan EMI',
      features: 'Personal loan EMI, total interest, cost comparison across rates, multi-currency',
      howto: [
        { name: 'Enter the loan amount', text: 'Type the amount you intend to borrow.' },
        { name: 'Enter the interest rate', text: 'Use the rate actually offered to you, which depends heavily on your credit score.' },
        { name: 'Set the tenure', text: 'Personal loans usually run from one to five years.' },
        { name: 'Check the total cost', text: 'Look at the total interest, not just the EMI, before accepting the offer.' },
      ],
      body: [
        { h2: 'What is a personal loan?', id: 'what' },
        { lead: 'A personal loan is unsecured borrowing - no collateral, no restriction on how you spend it, and approval based purely on your income and credit history. That flexibility is why rates are far higher than on a home or car loan.' },
        { p: 'Because the lender has no asset to fall back on, the interest rate carries all the risk. Personal loan rates commonly run from around 11% for the strongest credit profiles to well over 20% for weaker ones, and short tenures mean the EMI is large relative to the amount borrowed. Used deliberately for a genuine short-term need, a personal loan is a reasonable tool. Used casually, it is one of the more expensive ways to fund a lifestyle.' },

        { takeaways: [
          'Personal loans are unsecured, so rates are high and depend heavily on your credit score.',
          'Tenures are short - usually one to five years - which keeps the EMI large.',
          'Processing fees of 1-3% mean you receive less than you borrow, raising the effective cost.',
          'Consolidating credit card debt into a personal loan is often a genuine saving; funding discretionary spending rarely is.',
          'Compare offers on total interest plus fees, never on the advertised rate alone.',
        ] },

        { h2: 'How to use this personal loan calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the amount you actually need,</strong> not the maximum you have been offered. Lenders routinely pre-approve more than is sensible to borrow.',
          '<strong>Enter the rate you have been quoted.</strong> Advertised "starting from" rates apply only to the best credit profiles.',
          '<strong>Set the tenure.</strong> A longer term lowers the EMI but adds meaningfully to interest at these rates.',
          '<strong>Read the total interest.</strong> On a personal loan this is the number that should drive the decision.',
          '<strong>Add the processing fee</strong> to the total interest to see the real cost of the loan.',
        ] },

        { h2: 'Personal loan EMI formula', id: 'formula' },
        emiFormula,
        { p: 'The formula is identical to any other loan - only the inputs are harsher. High rates combined with short tenures produce EMIs that are a large fraction of the amount borrowed each year, which is why affordability should be checked carefully before signing.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 5,00,000 personal loan at 14% over 3 years:' },
        { ul: [
          'Monthly rate ≈ 0.011667, months = 36',
          'EMI ≈ <strong>17,089</strong>',
          'Total payable ≈ <strong>6,15,197</strong>',
          'Total interest ≈ <strong>1,15,197</strong> - about 23% of the amount borrowed',
        ] },
        { p: 'Add a 2% processing fee of 10,000 and the real cost of borrowing 5,00,000 for three years is around 1,25,000.' },

        { h2: 'How tenure changes the cost', id: 'tenure' },
        { p: 'A 5,00,000 loan at 14%:' },
        { table: {
          head: ['Tenure', 'Monthly EMI', 'Total interest', 'Total repaid'],
          num: [1, 2, 3],
          rows: [
            ['1 year', '44,894', '38,723', '5,38,723'],
            ['2 years', '24,006', '76,155', '5,76,155'],
            ['3 years', '17,089', '1,15,197', '6,15,197'],
            ['5 years', '11,634', '1,98,048', '6,98,048'],
          ],
          note: 'Extending from three to five years drops the EMI by 5,455 a month but adds 82,851 in interest.',
        } },

        { h2: 'Why your credit score is worth so much here', id: 'credit-score' },
        { p: 'On an unsecured loan the rate is almost entirely a function of perceived risk. For a 5,00,000 loan over 3 years:' },
        { table: {
          head: ['Rate offered', 'Typical credit profile', 'Monthly EMI', 'Total interest'],
          num: [2, 3],
          rows: [
            ['11%', 'Excellent (usually 800+)', '16,369', '89,297'],
            ['14%', 'Good (roughly 750-800)', '17,089', '1,15,197'],
            ['18%', 'Fair (roughly 680-750)', '18,076', '1,50,743'],
            ['24%', 'Poor or thin file', '19,616', '2,06,191'],
          ],
          note: 'The gap between an excellent and a poor credit profile on this single loan is 1,16,894 - which is why it is worth delaying a loan by a few months to repair a score.',
        } },

        { h2: 'When a personal loan makes sense - and when it does not', id: 'when' },
        { h3: 'Reasonable uses' },
        { ul: [
          '<strong>Consolidating credit card debt.</strong> Moving a 36% card balance to a 14% loan is a genuine and often large saving.',
          '<strong>A real medical or family emergency</strong> where no cheaper option is available in time.',
          '<strong>Essential home or vehicle repairs</strong> that cannot wait for savings to accumulate.',
          '<strong>A bridging need</strong> with a clear, certain repayment source.',
        ] },
        { h3: 'Expensive uses' },
        { ul: [
          '<strong>Weddings, holidays and festivals.</strong> Discretionary spending funded at 14-20% is a very costly decision.',
          '<strong>Investing or trading.</strong> Borrowing at 14% to chase a hoped-for 12% return is a guaranteed loss on average.',
          '<strong>Consumer electronics and gadgets</strong>, which lose value far faster than the loan is repaid.',
          '<strong>Repaying another personal loan,</strong> unless the rate is genuinely lower - otherwise it is a debt spiral.',
        ] },
        { callout: '<strong>The credit card comparison.</strong> If you are carrying a revolving credit card balance, a personal loan is almost always the cheaper instrument. Cards commonly charge upwards of 36% annually with daily compounding; a personal loan at 14% with a fixed end date is a very different proposition.' },

        { h2: 'Charges beyond the interest rate', id: 'charges' },
        { ul: [
          '<strong>Processing fee</strong> - commonly 1-3% of the loan, deducted before disbursal, so you receive less than you borrow.',
          '<strong>Prepayment or foreclosure charges</strong> - often 2-5% of the outstanding amount, sometimes with a lock-in period.',
          '<strong>Late payment penalty</strong> plus the credit-score damage of a missed instalment.',
          '<strong>Insurance premiums,</strong> sometimes added to the loan without being made prominent.',
          '<strong>Documentation and stamp charges</strong> that vary by lender and jurisdiction.',
        ] },
        { p: 'When comparing two offers, add the processing fee to the total interest from this calculator. A loan with a lower rate and a high fee can easily be the more expensive one over a short tenure.' },
      ],
      faq: [
        { q: 'How is personal loan EMI calculated?', a: 'With the same reducing-balance formula used for every loan: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the amount borrowed, r is the monthly interest rate and n is the tenure in months.' },
        { q: 'Why are personal loan interest rates so high?', a: 'Because the loan is unsecured. There is no property or vehicle the lender can recover if you default, so the entire risk is priced into the interest rate. Rates commonly range from around 11 percent for the strongest credit profiles to over 20 percent for weaker ones.' },
        { q: 'What credit score do I need for a personal loan?', a: 'Most lenders look for 750 or above for their best rates, and will often approve above 700 at a higher rate. Below about 680 approval becomes difficult and pricing worsens sharply. On a 5 lakh three-year loan, the difference between an excellent and a poor score can exceed 1.1 lakh in interest.' },
        { q: 'Can I prepay a personal loan?', a: 'Usually yes, but most lenders charge a foreclosure fee of around 2 to 5 percent of the outstanding balance, and some impose a lock-in for the first six to twelve months. Work out whether the interest saved exceeds the penalty before prepaying.' },
        { q: 'What is a processing fee and does it matter?', a: 'A processing fee is a one-time charge, typically 1 to 3 percent of the loan, deducted before the money reaches you. It matters because it raises the effective cost: borrowing 5 lakh with a 2 percent fee means receiving 4.9 lakh while repaying interest on the full 5 lakh.' },
        { q: 'Is a personal loan better than a credit card?', a: 'For anything you cannot repay within the interest-free period, almost always yes. Credit cards commonly charge upwards of 36 percent annually with daily compounding, while a personal loan has a fixed rate around 11 to 20 percent and a definite end date. Consolidating card debt into a personal loan is one of its best uses.' },
        { q: 'How much personal loan can I get?', a: 'Lenders typically cap the amount so that all your EMIs together stay under 40 to 50 percent of net monthly income, and many also limit the loan to a multiple of monthly salary. Your credit score, employer profile and existing obligations all affect the final figure.' },
        { q: 'Should I take a personal loan to invest?', a: 'No. Borrowing at 14 percent to pursue an uncertain return of perhaps 12 percent is a losing proposition on average, and it converts market volatility into a fixed monthly obligation. The loan interest is certain; the investment return is not.' },
        { q: 'What happens if I default on a personal loan?', a: 'Late fees are charged immediately and the default is reported to credit bureaus, which damages your score for years. Because the loan is unsecured there is no asset to seize, but lenders can pursue recovery through collection agents and legal proceedings, and future borrowing becomes very difficult and expensive.' },
      ],
      related: R('emi', 'home', 'car', 'ci', 'salary', 'tax', 'fd', 'sip'),
    },
  ],
};
