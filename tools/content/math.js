/**
 * Content pack: math, conversion and date calculators.
 */

const related = {
  pct:   { href: '../math/percentage-calculator.html', icon: '％', title: 'Percentage', color: 'pink' },
  age:   { href: '../math/age-calculator.html', icon: '🎂', title: 'Age', color: 'blue' },
  date:  { href: '../math/date-calculator.html', icon: '📅', title: 'Date', color: '' },
  area:  { href: '../math/area-calculator.html', icon: '⬛', title: 'Area', color: 'purple' },
  vol:   { href: '../math/volume-calculator.html', icon: '🧊', title: 'Volume', color: 'blue' },
  len:   { href: '../math/length-converter.html', icon: '📏', title: 'Length', color: 'orange' },
  wt:    { href: '../math/weight-converter.html', icon: '🏋️', title: 'Weight', color: 'orange' },
  temp:  { href: '../math/temperature-converter.html', icon: '🌡️', title: 'Temperature', color: 'pink' },
  sdt:   { href: '../math/speed-distance-time.html', icon: '🚀', title: 'Speed & Distance', color: '' },
  sci:   { href: '../math/scientific-calculator.html', icon: '🧪', title: 'Scientific', color: 'purple' },
  rand:  { href: '../math/random-number.html', icon: '🎲', title: 'Random Number', color: '' },
  bdays: { href: '../time/business-days.html', icon: '🗓️', title: 'Business Days', color: 'blue' },
  ci:    { href: '../financial/compound-interest-calculator.html', icon: '🔢', title: 'Compound Interest', color: 'purple' },
  gst:   { href: '../financial/gst-calculator.html', icon: '🧾', title: 'GST', color: 'orange' },
  tip:   { href: '../business/tip-calculator.html', icon: '🍽️', title: 'Tip', color: 'pink' },
  margin:{ href: '../business/profit-margin.html', icon: '📈', title: 'Profit Margin', color: '' },
  bmi:   { href: '../health/bmi-calculator.html', icon: '⚖️', title: 'BMI', color: 'blue' },
  tz:    { href: '../time/timezone-converter.html', icon: '🌍', title: 'Time Zones', color: 'blue' },
};
const R = (...k) => k.map((x) => related[x]);

module.exports = {
  categoryId: 'math',
  categoryName: 'Math Calculators',
  appCategory: 'UtilitiesApplication',

  pages: [

    /* ================================================== PERCENTAGE ======= */
    {
      file: 'math/percentage-calculator.html',
      name: 'Percentage Calculator',
      title: 'Percentage Calculator - 5 Calculations in One | CalcHub',
      ogTitle: 'Percentage Calculator - 5 Calculations in One',
      description: 'Free percentage calculator for all five common cases: X% of Y, what percent, percentage change, increase and decrease - all on one page.',
      keywords: 'percentage calculator, percent of a number, percentage change calculator, percentage increase, percentage decrease, discount calculator',
      features: 'Five percentage calculations on one page, instant results, no reload',
      howto: [
        { name: 'Find the right section', text: 'Each of the five common percentage questions has its own row on the page.' },
        { name: 'Type your numbers', text: 'Enter the two values for that calculation.' },
        { name: 'Read the answer', text: 'The result updates instantly as you type, with no button to press.' },
      ],
      body: [
        { h2: 'Five percentage questions, one page', id: 'what' },
        { lead: 'Almost every percentage problem in daily life is one of five questions. Rather than making you work out which formula applies, this page puts all five side by side so you can go straight to the one you need.' },
        { ul: [
          '<strong>What is X% of Y?</strong> - discounts, tips, tax, commission',
          '<strong>X is what percent of Y?</strong> - scores, shares, completion rates',
          '<strong>Percentage change from X to Y</strong> - growth, inflation, price moves',
          '<strong>Increase X by Y%</strong> - adding tax or a markup',
          '<strong>Decrease X by Y%</strong> - applying a discount or a cut',
        ] },

        { takeaways: [
          'Per cent literally means "per hundred", so 25% is just the fraction 25/100.',
          'To find a percentage of a number, multiply by the percentage and divide by 100.',
          'Percentage change always uses the ORIGINAL value as the denominator.',
          'A 50% rise followed by a 50% fall does not return you to where you started.',
          'Percentage points and percentages are different things and are widely confused.',
        ] },

        { h2: 'The five formulas', id: 'formulas' },
        { h3: '1. What is X% of Y?' },
        { formula: 'Result = (X ÷ 100) × Y', where: ['15% of 200 = 0.15 × 200 = 30'] },
        { h3: '2. X is what percent of Y?' },
        { formula: 'Percentage = (X ÷ Y) × 100', where: ['50 out of 200 = (50 ÷ 200) × 100 = 25%'] },
        { h3: '3. Percentage change from X to Y' },
        { formula: 'Change = ((Y - X) ÷ X) × 100', where: ['100 to 150 = ((150 - 100) ÷ 100) × 100 = +50%'] },
        { h3: '4. Increase X by Y%' },
        { formula: 'Result = X × (1 + Y ÷ 100)', where: ['500 increased by 20% = 500 × 1.20 = 600'] },
        { h3: '5. Decrease X by Y%' },
        { formula: 'Result = X × (1 - Y ÷ 100)', where: ['500 decreased by 20% = 500 × 0.80 = 400'] },

        { h2: 'Everyday percentage conversions', id: 'conversions' },
        { table: {
          head: ['Percentage', 'Fraction', 'Decimal', 'Quick mental method'],
          rows: [
            ['1%', '1/100', '0.01', 'Move the decimal point two places left'],
            ['5%', '1/20', '0.05', 'Take 10% and halve it'],
            ['10%', '1/10', '0.10', 'Move the decimal point one place left'],
            ['12.5%', '1/8', '0.125', 'Halve, halve, halve'],
            ['20%', '1/5', '0.20', 'Take 10% and double it'],
            ['25%', '1/4', '0.25', 'Divide by 4'],
            ['33.3%', '1/3', '0.333', 'Divide by 3'],
            ['50%', '1/2', '0.50', 'Halve it'],
            ['75%', '3/4', '0.75', 'Halve, then add half of that'],
          ],
        } },
        { callout: '<strong>A trick worth knowing: X% of Y equals Y% of X.</strong> That makes some awkward sums trivial. 4% of 75 looks fiddly, but 75% of 4 is obviously 3. Likewise 18% of 50 is the same as 50% of 18, which is 9.' },

        { h2: 'Percentage change: the direction matters', id: 'change' },
        { p: 'The most common percentage error is dividing by the wrong number. Percentage change is always measured against the <em>starting</em> value.' },
        { table: {
          head: ['From', 'To', 'Change', 'Percentage change'],
          num: [0, 1, 2, 3],
          rows: [
            ['100', '150', '+50', '+50%'],
            ['150', '100', '-50', '-33.3%'],
            ['80', '100', '+20', '+25%'],
            ['100', '80', '-20', '-20%'],
            ['200', '50', '-150', '-75%'],
            ['50', '200', '+150', '+300%'],
          ],
          note: 'Notice that the same absolute move gives a different percentage depending on which direction you travel - because the denominator changes.',
        } },
        { callout: '<strong>Why a 50% loss needs a 100% gain to recover.</strong> If 100 falls by 50% you have 50. To get back to 100, that 50 must double - a 100% gain. This asymmetry is why large investment losses are so damaging: a 75% fall needs a 300% gain just to break even.' },

        { h2: 'Percentage points vs percentages', id: 'points' },
        { p: 'These are routinely confused in news reporting, and the difference is large.' },
        { p: 'If an interest rate rises from 4% to 6%, that is:' },
        { ul: [
          'An increase of <strong>2 percentage points</strong> (6 - 4)',
          'An increase of <strong>50 per cent</strong> ((6 - 4) ÷ 4 × 100)',
        ] },
        { p: 'Both statements are correct and they describe the same event. When someone says "rates went up 50%", check which they mean - the difference matters enormously for a mortgage.' },

        { h2: 'Common real-world uses', id: 'uses' },
        { table: {
          head: ['Situation', 'Which calculation', 'Example'],
          rows: [
            ['A 30% off sale', 'Decrease X by Y%', '2,000 - 30% = 1,400'],
            ['Adding 18% tax', 'Increase X by Y%', '1,000 + 18% = 1,180'],
            ['Removing tax from a total', 'Divide, do not subtract', '1,180 ÷ 1.18 = 1,000'],
            ['A test score', 'X is what % of Y', '38 out of 50 = 76%'],
            ['Year-on-year growth', 'Percentage change', '4.2 L to 5.1 L = +21.4%'],
            ['A 15% tip', 'What is X% of Y', '15% of 1,240 = 186'],
          ],
        } },
        { callout: '<strong>Removing a percentage is not the same as subtracting it.</strong> To take 18% tax out of a 1,180 total, divide by 1.18 to get 1,000. Subtracting 18% from 1,180 gives 967.60, which is wrong - because the 18% was calculated on the smaller base, not the larger total. The <a href="../financial/gst-calculator.html">GST calculator</a> handles this automatically.' },

        { h2: 'Stacked percentages do not add up', id: 'stacking' },
        { p: 'Two successive 10% discounts are not a 20% discount. Applying them to 1,000:' },
        { ul: [
          'First discount: 1,000 × 0.90 = 900',
          'Second discount: 900 × 0.90 = <strong>810</strong>',
          'A single 20% discount would give 800 - so the stacked version is 10 more expensive.',
        ] },
        { p: 'The same applies to growth. Two consecutive 10% rises produce 21%, not 20%, because the second rise applies to an already-increased base. This is compounding, and it is the reason percentage effects over multiple periods have to be multiplied rather than added.' },
      ],
      faq: [
        { q: 'How do I calculate a percentage of a number?', a: 'Divide the percentage by 100 and multiply by the number. To find 15 percent of 200: 15 divided by 100 is 0.15, and 0.15 times 200 is 30. The first section of the calculator above does this for you.' },
        { q: 'How do I calculate percentage change?', a: 'Subtract the original value from the new value, divide by the original value, then multiply by 100. Going from 100 to 150 is ((150 - 100) ÷ 100) × 100 = +50 percent. Always divide by the starting value, not the ending one.' },
        { q: 'How do I calculate a discount?', a: 'Multiply the price by one minus the discount as a decimal. A 30 percent discount on 2,000 is 2,000 × 0.70 = 1,400. The "decrease X by Y%" section of the calculator does this directly.' },
        { q: 'What is the difference between percentage and percentage points?', a: 'If a rate moves from 4 percent to 6 percent, that is a rise of 2 percentage points but a rise of 50 percent. Percentage points measure the arithmetic gap between two percentages; percentages measure the relative change. News reports frequently mix them up.' },
        { q: 'Why is a 50 percent loss not cancelled by a 50 percent gain?', a: 'Because each percentage applies to a different base. A 50 percent loss on 100 leaves 50, and a 50 percent gain on 50 only brings you back to 75. To recover from a 50 percent loss you need a 100 percent gain.' },
        { q: 'Are two 10 percent discounts the same as 20 percent off?', a: 'No. Applied to 1,000, two successive 10 percent discounts give 810, whereas a single 20 percent discount gives 800. The second discount applies to the already-reduced price, so stacked percentages must be multiplied rather than added.' },
        { q: 'How do I remove a percentage from a total?', a: 'Divide rather than subtract. To remove 18 percent tax from a 1,180 total, divide by 1.18 to get 1,000. Subtracting 18 percent of 1,180 gives the wrong answer, because the tax was calculated on the smaller pre-tax figure.' },
        { q: 'How do I convert a percentage to a fraction or decimal?', a: 'For a decimal, divide by 100 - so 25 percent becomes 0.25. For a fraction, put the percentage over 100 and simplify - 25/100 reduces to 1/4. The conversion table above lists the most common ones.' },
        { q: 'Is X percent of Y the same as Y percent of X?', a: 'Yes, always, because both equal X times Y divided by 100. This makes awkward sums easy: 4 percent of 75 is hard to see, but 75 percent of 4 is obviously 3.' },
      ],
      related: R('gst', 'ci', 'margin', 'tip', 'sci', 'age', 'date', 'bmi'),
    },

    /* ================================================== AGE ============== */
    {
      file: 'math/age-calculator.html',
      name: 'Age Calculator',
      title: 'Age Calculator - Exact Age in Years, Months, Days | CalcHub',
      ogTitle: 'Age Calculator - Exact Age in Years, Months, Days',
      description: 'Free age calculator. Enter a date of birth to get your exact age in years, months and days, plus total weeks, days, hours and your next birthday.',
      keywords: 'age calculator, date of birth calculator, exact age, how old am I, age in days, birthday countdown',
      features: 'Exact age in years months and days, totals in weeks and days, next birthday countdown',
      howto: [
        { name: 'Enter the date of birth', text: 'Pick the birth date from the calendar.' },
        { name: 'Optionally change the "as of" date', text: 'Calculate age at any past or future date, not just today.' },
        { name: 'Read the result', text: 'The calculator shows exact age in years, months and days, plus totals and the next birthday.' },
      ],
      body: [
        { h2: 'How age is actually calculated', id: 'what' },
        { lead: 'Calculating an exact age sounds trivial and is surprisingly fiddly. Subtracting the birth year from the current year gives an answer that is wrong for roughly half the year, and months contain different numbers of days, so "one month later" is not a fixed quantity.' },
        { p: 'This calculator does it properly. It counts complete years first, then complete months from the last birthday, then the remaining days - which is the same convention used on official forms and in most legal contexts.' },

        { takeaways: [
          'Age is counted as complete years, then complete months, then remaining days.',
          'Simply subtracting birth year from current year is wrong before your birthday each year.',
          'Month lengths vary, so the days remainder depends on which months you crossed.',
          'A leap-year birthday on 29 February is conventionally observed on 28 February or 1 March in common years.',
          'Different countries occasionally use different age-reckoning conventions.',
        ] },

        { h2: 'How to use this age calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the date of birth</strong> using the date picker.',
          '<strong>Change the second date if you need to.</strong> It defaults to today, but you can calculate age at any date - useful for eligibility cut-offs.',
          '<strong>Read the breakdown.</strong> The main figure is years, months and days; the totals show the same span in other units.',
        ] },

        { h2: 'The calculation, step by step', id: 'method' },
        { steps: [
          '<strong>Subtract the birth year from the target year.</strong> That is your provisional age in years.',
          '<strong>Check whether the birthday has happened yet</strong> in the target year. If not, subtract one year.',
          '<strong>Count complete months</strong> from the most recent birthday to the target date.',
          '<strong>Count the remaining days</strong> after that last complete month, borrowing from the previous month\'s length where needed.',
        ] },
        { p: 'Because step four borrows from whichever month precedes the target date, two people born a day apart can show different day remainders - the arithmetic is correct, the calendar is simply irregular.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Born 15 June 1990, calculating on 14 September 2026:' },
        { ul: [
          '2026 - 1990 = 36 provisional years',
          'The birthday on 15 June 2026 has already passed, so the age stays at <strong>36 years</strong>',
          'From 15 June 2026 to 15 September 2026 is <strong>3 complete months</strong>',
          'From 15 September to 14 September is one day short, so it is 2 months and 30 days',
          'Exact age: <strong>36 years, 2 months, 30 days</strong>',
        ] },

        { h2: 'The same age in different units', id: 'units' },
        { p: 'For a person aged exactly 36:' },
        { table: {
          head: ['Unit', 'Approximate total', 'How it is derived'],
          num: [1],
          rows: [
            ['Years', '36', 'Complete years lived'],
            ['Months', '432', '36 × 12'],
            ['Weeks', '1,878', 'Total days ÷ 7'],
            ['Days', '13,149', 'Including 9 leap days'],
            ['Hours', '315,576', 'Days × 24'],
            ['Minutes', '18,934,560', 'Hours × 60'],
          ],
          note: 'Day totals depend on exactly which leap years fall inside the span, which is why the calculator counts actual calendar days rather than multiplying by 365.25.',
        } },

        { h2: 'Leap years and 29 February', id: 'leap' },
        { p: 'A leap year has 366 days. The rule is more subtle than "every four years":' },
        { ul: [
          'A year divisible by 4 is a leap year,',
          '<strong>unless</strong> it is divisible by 100,',
          '<strong>unless</strong> it is also divisible by 400.',
        ] },
        { p: 'So 1900 was not a leap year, but 2000 was. The rule keeps the calendar aligned with the solar year, which is about 365.2425 days.' },
        { callout: '<strong>Birthdays on 29 February.</strong> People born on a leap day - sometimes called leaplings - have a real birthday only once every four years. In common years the birthday is conventionally observed on 28 February or 1 March, and different jurisdictions take different views for legal purposes such as reaching the age of majority.' },

        { h2: 'What people use an age calculator for', id: 'uses' },
        { ul: [
          '<strong>Official forms</strong> that require age in years, months and days at a specific date.',
          '<strong>Eligibility checks</strong> - school admission cut-offs, retirement dates, insurance age bands, visa rules.',
          '<strong>Medical and developmental contexts,</strong> where paediatric dosing and milestones are age-specific.',
          '<strong>Legal thresholds</strong> that turn on an exact date rather than a birthday year.',
          '<strong>Work anniversaries and service length</strong> for leave entitlement or gratuity calculations.',
          '<strong>Curiosity</strong> - how many days you have been alive is a surprisingly compelling number.',
        ] },
        { p: 'For measuring an interval between two arbitrary dates rather than an age, the <a href="../math/date-calculator.html">date calculator</a> is the better tool, and the <a href="../time/business-days.html">business days calculator</a> excludes weekends.' },
      ],
      faq: [
        { q: 'How do I calculate my exact age?', a: 'Count complete years from your birth date to today, then complete months from your last birthday, then the days remaining. Simply subtracting the birth year from the current year gives an answer that is one year too high until your birthday has passed.' },
        { q: 'Why does my age in days not match 365 times my age in years?', a: 'Because leap years add an extra day roughly every four years. Someone aged 36 has lived through about nine leap days, so their day count is nine higher than a flat 365-per-year calculation would suggest. This calculator counts actual calendar days.' },
        { q: 'What is a leap year?', a: 'A year with 366 days instead of 365. A year is a leap year if it is divisible by 4, except that years divisible by 100 are not, unless they are also divisible by 400. So 1900 was not a leap year but 2000 was.' },
        { q: 'When do people born on 29 February celebrate their birthday?', a: 'Conventionally on 28 February or 1 March in common years, with practice varying by family and by country. For legal purposes such as reaching the age of majority, different jurisdictions specify different rules, so it is worth checking locally.' },
        { q: 'Can I calculate age at a past or future date?', a: 'Yes. Change the second date from today to any date you need. This is useful for eligibility questions such as school admission cut-offs, where what matters is age on a specific date rather than age now.' },
        { q: 'Why do months make age calculation complicated?', a: 'Because months are not equal in length. Moving forward one month from 31 January is ambiguous, and the days remainder in an age depends on the length of whichever month precedes the target date. Counting complete months first and days afterwards resolves this consistently.' },
        { q: 'How many days have I been alive?', a: 'Enter your date of birth and the calculator shows the exact number of days, counting actual calendar days including every leap day in the span. As a rough guide, 30 years is around 10,957 days and 50 years around 18,262.' },
        { q: 'Do all countries calculate age the same way?', a: 'Mostly, but not entirely. The convention used here - complete years since birth - is the international norm. A few traditional systems count differently, for example counting a newborn as one year old, though official use of those systems has largely been discontinued.' },
      ],
      related: R('date', 'bdays', 'pct', 'tz', 'sci', 'rand', 'len', 'temp'),
    },

    /* ================================================== DATE ============= */
    {
      file: 'math/date-calculator.html',
      name: 'Date Calculator',
      title: 'Date Calculator - Days Between Dates &amp; Add Days | CalcHub',
      ogTitle: 'Date Calculator - Days Between Dates &amp; Add Days',
      description: 'Free date calculator. Find the number of days between two dates, or add and subtract days, weeks, months and years from any date.',
      keywords: 'date calculator, days between dates, add days to date, subtract days, date difference calculator, days until date',
      features: 'Difference between two dates, add or subtract days weeks months years, weekday output',
      howto: [
        { name: 'Choose what you want to do', text: 'Find the difference between two dates, or add and subtract a duration from one date.' },
        { name: 'Enter the dates', text: 'Pick your start date and, where relevant, an end date.' },
        { name: 'Enter the duration', text: 'For add and subtract, enter the number of days, weeks, months or years.' },
        { name: 'Read the result', text: 'The calculator shows the total difference or the resulting date, including the day of the week.' },
      ],
      body: [
        { h2: 'What a date calculator does', id: 'what' },
        { lead: 'Calendar arithmetic is one of those tasks that feels like it should be easy and reliably is not. Months have different lengths, leap years appear irregularly, and "three months from 30 November" has no obvious answer. This calculator handles both of the common cases: the gap between two dates, and shifting a date forward or backward.' },

        { takeaways: [
          'Date difference counts the days between two dates, exclusive of the start date by default.',
          'Adding months is ambiguous when the target month is shorter, so a convention is needed.',
          'Leap years must be counted individually - 365-day arithmetic drifts.',
          'For working days rather than calendar days, use the business days calculator.',
          'Time zones and daylight saving can shift a date boundary by a day.',
        ] },

        { h2: 'How to use this date calculator', id: 'how-to-use' },
        { steps: [
          '<strong>To find a difference,</strong> enter both dates. The result gives the total in days along with a years, months and days breakdown.',
          '<strong>To shift a date,</strong> enter the starting date, the amount, and whether to add or subtract.',
          '<strong>Check the weekday shown</strong> with any resulting date - it is often the detail that actually matters for planning.',
        ] },

        { h2: 'How the arithmetic works', id: 'method' },
        { h3: 'Difference between two dates' },
        { p: 'Both dates are converted to a day number - a count of days from a fixed reference point - and subtracted. This sidesteps month lengths and leap years entirely, because the day numbering already accounts for them.' },
        { formula: 'Difference in days = day number of end date - day number of start date' },
        { h3: 'Adding days or weeks' },
        { p: 'Straightforward: add the number of days (weeks × 7) to the day number and convert back to a calendar date.' },
        { h3: 'Adding months or years' },
        { p: 'This is where a convention becomes necessary. Add one month to 31 January and the result would be 31 February, which does not exist. The standard approach - used here and by most software - is to clamp to the last valid day of the target month, giving 28 or 29 February.' },
        { callout: '<strong>Clamping is not reversible.</strong> Add one month to 31 January and you get 28 February. Subtract one month from 28 February and you get 28 January, not 31 January. This is a genuine property of calendar arithmetic rather than a bug, and it is worth knowing about when chaining several operations together.' },

        { h2: 'Worked examples', id: 'examples' },
        { h3: 'Days between two dates' },
        { ul: [
          'From 1 January 2026 to 14 September 2026',
          'January 30 + February 28 + March 31 + April 30 + May 31 + June 30 + July 31 + August 31 + September 14',
          'Total = <strong>256 days</strong>, which is 8 months and 13 days',
        ] },
        { h3: 'Adding a duration' },
        { ul: [
          '14 September 2026 + 90 days = <strong>13 December 2026</strong>',
          '14 September 2026 + 6 months = <strong>14 March 2027</strong>',
          '31 January 2026 + 1 month = <strong>28 February 2026</strong> (clamped)',
        ] },

        { h2: 'Days in each month', id: 'months' },
        { table: {
          head: ['Month', 'Days', 'Month', 'Days'],
          num: [1, 3],
          rows: [
            ['January', '31', 'July', '31'],
            ['February', '28 or 29', 'August', '31'],
            ['March', '31', 'September', '30'],
            ['April', '30', 'October', '31'],
            ['May', '31', 'November', '30'],
            ['June', '30', 'December', '31'],
          ],
          note: 'The old mnemonic still works: thirty days hath September, April, June and November; all the rest have thirty-one, excepting February alone.',
        } },

        { h2: 'Leap year rules', id: 'leap' },
        { p: 'A leap year adds 29 February. The Gregorian rule is:' },
        { ol: [
          'A year divisible by 4 is a leap year,',
          'unless it is divisible by 100, in which case it is not,',
          'unless it is also divisible by 400, in which case it is.',
        ] },
        { table: {
          head: ['Year', 'Divisible by 4?', 'By 100?', 'By 400?', 'Leap year?'],
          rows: [
            ['1900', 'Yes', 'Yes', 'No', 'No'],
            ['2000', 'Yes', 'Yes', 'Yes', 'Yes'],
            ['2024', 'Yes', 'No', '-', 'Yes'],
            ['2026', 'No', '-', '-', 'No'],
            ['2100', 'Yes', 'Yes', 'No', 'No'],
          ],
          note: 'This rule gives an average year of 365.2425 days, which is within half a minute of the true solar year.',
        } },

        { h2: 'Common uses', id: 'uses' },
        { ul: [
          '<strong>Contract and notice periods</strong> - when does a 90-day notice actually end?',
          '<strong>Payment terms</strong> such as net 30 or net 45 from an invoice date.',
          '<strong>Project planning</strong> and deadline tracking.',
          '<strong>Visa and travel rules,</strong> particularly rolling windows such as 90 days in any 180.',
          '<strong>Warranty and return windows.</strong>',
          '<strong>Countdowns</strong> to an event or a launch.',
        ] },
        { p: 'If weekends and holidays should be excluded, the <a href="../time/business-days.html">business days calculator</a> is the right tool. For age specifically, use the <a href="../math/age-calculator.html">age calculator</a>, which applies the years-months-days convention.' },
      ],
      faq: [
        { q: 'How do I calculate the number of days between two dates?', a: 'Enter both dates and the calculator converts each to a day number and subtracts them, which automatically accounts for varying month lengths and leap years. From 1 January 2026 to 14 September 2026, for example, is 256 days.' },
        { q: 'How do I add days to a date?', a: 'Enter the starting date and the number of days to add. The calculator returns the resulting calendar date along with its day of the week. Adding 90 days to 14 September 2026 gives 13 December 2026.' },
        { q: 'What happens when I add a month to 31 January?', a: 'The result is clamped to the last valid day of the target month, so you get 28 February in a common year or 29 February in a leap year. There is no 31 February, so some convention is required, and clamping is the standard one.' },
        { q: 'Does the calculator include both the start and end date?', a: 'The difference is counted exclusive of the start date, which is the usual convention - from 1 January to 2 January is one day. If your context counts both endpoints, such as some contractual notice periods, add one to the result.' },
        { q: 'How do I calculate working days instead of calendar days?', a: 'Use the business days calculator, which excludes Saturdays and Sundays and lets you account for public holidays. Calendar-day arithmetic on this page counts every day equally.' },
        { q: 'What is a leap year and how does it affect the result?', a: 'A leap year has 366 days, adding 29 February. Years divisible by 4 are leap years except centuries not divisible by 400, so 1900 was not but 2000 was. Any date range spanning a 29 February is one day longer than a naive calculation suggests.' },
        { q: 'Can I calculate a date in the past?', a: 'Yes. Choose subtract instead of add to shift a date backwards, or enter an earlier date as the second date to measure a difference into the past.' },
        { q: 'Why do date calculations sometimes differ by one day?', a: 'Usually because of a boundary convention - whether the start date is counted - or because of time zones, where the same instant falls on different calendar dates in different places. For contractual deadlines, always confirm which convention the contract uses.' },
      ],
      related: R('age', 'bdays', 'tz', 'pct', 'sci', 'rand', 'len', 'temp'),
    },

    /* ================================================== TEMPERATURE ====== */
    {
      file: 'math/temperature-converter.html',
      name: 'Temperature Converter',
      title: 'Temperature Converter - Celsius, Fahrenheit, Kelvin | CalcHub',
      ogTitle: 'Temperature Converter - Celsius, Fahrenheit, Kelvin',
      description: 'Free temperature converter between Celsius, Fahrenheit and Kelvin. Instant conversion with formulas, reference points and a quick comparison chart.',
      keywords: 'temperature converter, celsius to fahrenheit, fahrenheit to celsius, kelvin converter, C to F, F to C, temperature conversion',
      features: 'Celsius, Fahrenheit and Kelvin, live conversion in all directions',
      howto: [
        { name: 'Type into any field', text: 'Enter a temperature in Celsius, Fahrenheit or Kelvin.' },
        { name: 'Read the others', text: 'The remaining scales update instantly as you type.' },
      ],
      body: [
        { h2: 'Three temperature scales', id: 'what' },
        { lead: 'Celsius, Fahrenheit and Kelvin measure the same physical quantity with different zero points and different sized degrees. Converting between them is simple arithmetic, but getting the order of operations right matters - a great many wrong answers come from adding 32 before multiplying rather than after.' },
        { table: {
          head: ['Scale', 'Zero point', 'Water freezes', 'Water boils', 'Used mainly in'],
          rows: [
            ['Celsius (°C)', 'Freezing point of water', '0°', '100°', 'Most of the world'],
            ['Fahrenheit (°F)', 'A brine freezing mixture', '32°', '212°', 'United States and a few others'],
            ['Kelvin (K)', 'Absolute zero', '273.15', '373.15', 'Science and engineering'],
          ],
          note: 'Kelvin takes no degree symbol - it is written 300 K, not 300 °K.',
        } },

        { takeaways: [
          '°F = (°C × 9/5) + 32 - multiply first, then add.',
          '°C = (°F - 32) × 5/9 - subtract first, then multiply.',
          'K = °C + 273.15, and Kelvin has no degree symbol.',
          '-40 is the one temperature where Celsius and Fahrenheit agree.',
          'A quick mental estimate: double the Celsius value and add 30.',
        ] },

        { h2: 'Conversion formulas', id: 'formulas' },
        { h3: 'Celsius to Fahrenheit' },
        { formula: '°F = (°C × 9/5) + 32', where: ['Or equivalently: °F = (°C × 1.8) + 32'] },
        { h3: 'Fahrenheit to Celsius' },
        { formula: '°C = (°F - 32) × 5/9', where: ['Subtract 32 first - this is the step most often got wrong'] },
        { h3: 'Celsius and Kelvin' },
        { formula: 'K = °C + 273.15&nbsp;&nbsp;&nbsp;&nbsp;°C = K - 273.15' },
        { h3: 'Fahrenheit and Kelvin' },
        { formula: 'K = (°F - 32) × 5/9 + 273.15' },

        { h2: 'Worked examples', id: 'examples' },
        { ul: [
          '<strong>25°C to Fahrenheit:</strong> (25 × 1.8) + 32 = 45 + 32 = <strong>77°F</strong>',
          '<strong>98.6°F to Celsius:</strong> (98.6 - 32) × 5/9 = 66.6 × 0.5556 = <strong>37°C</strong>',
          '<strong>25°C to Kelvin:</strong> 25 + 273.15 = <strong>298.15 K</strong>',
        ] },
        { callout: '<strong>A mental shortcut that is close enough for weather.</strong> Double the Celsius figure and add 30. For 20°C that gives 70°F against a true 68°F; for 30°C it gives 90°F against 86°F. The error grows at higher temperatures, but for deciding what to wear it is entirely adequate.' },

        { h2: 'Quick comparison chart', id: 'chart' },
        { table: {
          head: ['Celsius', 'Fahrenheit', 'Kelvin', 'Reference point'],
          num: [0, 1, 2],
          rows: [
            ['-273.15', '-459.67', '0', 'Absolute zero'],
            ['-40', '-40', '233.15', 'The scales cross here'],
            ['-18', '0', '255.15', 'Zero Fahrenheit; typical freezer'],
            ['0', '32', '273.15', 'Water freezes'],
            ['10', '50', '283.15', 'Cool day'],
            ['20', '68', '293.15', 'Room temperature'],
            ['25', '77', '298.15', 'Warm day'],
            ['30', '86', '303.15', 'Hot day'],
            ['37', '98.6', '310.15', 'Human body temperature'],
            ['40', '104', '313.15', 'Heatwave; also a fever'],
            ['100', '212', '373.15', 'Water boils at sea level'],
            ['180', '356', '453.15', 'Common baking temperature'],
          ],
        } },

        { h2: 'Why -40 is the same in both scales', id: 'minus-forty' },
        { p: 'Setting the two scales equal and solving:' },
        { ul: [
          'x = (x × 9/5) + 32',
          'x - 1.8x = 32',
          '-0.8x = 32',
          'x = <strong>-40</strong>',
        ] },
        { p: 'Because the Fahrenheit degree is smaller but its zero sits lower, the two lines cross exactly once - at -40. It is the only temperature you can quote without specifying the scale.' },

        { h2: 'Absolute zero and the Kelvin scale', id: 'kelvin' },
        { p: 'Kelvin starts at absolute zero, the point at which particles have minimum possible thermal motion. Because it has no negative values, it is the scale used wherever temperature appears in a physical formula - gas laws, thermodynamics, blackbody radiation.' },
        { ul: [
          'A Kelvin and a Celsius degree are the same size, so temperature <em>differences</em> are numerically identical in both.',
          'Kelvin is written without a degree symbol: 300 K.',
          'Absolute zero is 0 K, -273.15°C or -459.67°F, and has never been reached.',
          'The Rankine scale does the same job for Fahrenheit degrees, but is rarely encountered outside some US engineering fields.',
        ] },

        { h2: 'Everyday reference points', id: 'reference' },
        { ul: [
          '<strong>Normal body temperature</strong> is about 37°C / 98.6°F, though healthy readings range roughly 36.1-37.2°C.',
          '<strong>Fever</strong> is generally taken as above 38°C / 100.4°F.',
          '<strong>Comfortable room temperature</strong> is around 20-22°C / 68-72°F.',
          '<strong>Refrigerators</strong> should sit at or below 4°C / 40°F, freezers at -18°C / 0°F.',
          '<strong>Baking</strong> commonly runs 180-200°C / 350-400°F.',
          '<strong>Water boils at 100°C at sea level,</strong> but lower as altitude increases - around 93°C at 2,000 m.',
        ] },
      ],
      faq: [
        { q: 'How do I convert Celsius to Fahrenheit?', a: 'Multiply the Celsius value by 9/5 (or 1.8) and then add 32. For example, 25°C becomes (25 × 1.8) + 32 = 77°F. The multiplication must come before the addition.' },
        { q: 'How do I convert Fahrenheit to Celsius?', a: 'Subtract 32 first, then multiply by 5/9. So 98.6°F becomes (98.6 - 32) × 5/9 = 37°C. Subtracting before multiplying is the step most often got wrong.' },
        { q: 'What is the quickest way to estimate Celsius to Fahrenheit in my head?', a: 'Double the Celsius value and add 30. For 20°C that gives 70°F against a true 68°F, and for 30°C it gives 90°F against 86°F. It is accurate enough for weather, though the error grows at higher temperatures.' },
        { q: 'At what temperature are Celsius and Fahrenheit the same?', a: 'At -40. Setting the two scales equal and solving gives x = -40, so -40°C is exactly -40°F. It is the only temperature that reads the same on both scales.' },
        { q: 'What is Kelvin used for?', a: 'Kelvin is the scientific temperature scale, starting at absolute zero so it never goes negative. That makes it the scale used in physical formulas such as the gas laws and thermodynamics, where a true zero point is required.' },
        { q: 'Why does Kelvin not use a degree symbol?', a: 'Because it is an absolute scale rather than a relative one. The correct form is 300 K, not 300 °K. This was formalised when the kelvin was defined as an SI base unit.' },
        { q: 'What is absolute zero?', a: 'The theoretical point of minimum thermal motion, equal to 0 K, -273.15°C or -459.67°F. It has never actually been reached, though laboratories have come within billionths of a degree of it.' },
        { q: 'Is a temperature difference the same in Celsius and Kelvin?', a: 'Yes. A Kelvin and a Celsius degree are the same size, so a rise of 5°C is also a rise of 5 K. Only the zero points differ, which is why the conversion is a simple addition of 273.15.' },
        { q: 'Why does water boil below 100°C at altitude?', a: 'Because boiling occurs when vapour pressure equals atmospheric pressure, and atmospheric pressure falls with altitude. At around 2,000 metres water boils near 93°C, which is why high-altitude cooking takes longer and recipes need adjusting.' },
      ],
      related: R('len', 'wt', 'sci', 'pct', 'area', 'vol', 'sdt', 'rand'),
    },

    /* ================================================== LENGTH =========== */
    {
      file: 'math/length-converter.html',
      name: 'Length Converter',
      title: 'Length Converter - m, cm, km, ft, in, mi, yd | CalcHub',
      ogTitle: 'Length Converter - Metric &amp; Imperial',
      description: 'Free length and distance converter between metres, centimetres, kilometres, feet, inches, yards and miles, with exact conversion factors.',
      keywords: 'length converter, distance converter, cm to inches, feet to metres, km to miles, metric to imperial, unit converter',
      features: 'Metric and imperial length units, exact conversion factors, instant results',
      howto: [
        { name: 'Enter a value', text: 'Type the length you want to convert.' },
        { name: 'Choose the source unit', text: 'Select the unit your value is currently in.' },
        { name: 'Read the conversions', text: 'The equivalent in every other supported unit appears instantly.' },
      ],
      body: [
        { h2: 'Converting length and distance', id: 'what' },
        { lead: 'Two systems dominate length measurement: the metric system, built on the metre and scaled by powers of ten, and the imperial or US customary system, built on the inch and scaled by a collection of historical factors. Converting between them is straightforward arithmetic once you know the bridge.' },
        { p: 'The bridge is exact by definition: <strong>1 inch = 2.54 centimetres</strong>. Since 1959 this has been an agreed definition rather than a measurement, which means every metric-to-imperial length conversion is exact rather than approximate.' },

        { takeaways: [
          '1 inch = 2.54 cm exactly, by international agreement.',
          'Metric units scale by powers of ten, which makes conversion within the system trivial.',
          'Imperial units use mixed factors: 12 inches to a foot, 3 feet to a yard, 1,760 yards to a mile.',
          '1 mile = 1.609344 km exactly; 1 km ≈ 0.621371 miles.',
          'A nautical mile is a different unit again - 1,852 m exactly.',
        ] },

        { h2: 'Metric units', id: 'metric' },
        { table: {
          head: ['Unit', 'Symbol', 'In metres', 'Typical use'],
          num: [2],
          rows: [
            ['Millimetre', 'mm', '0.001', 'Engineering drawings, rainfall'],
            ['Centimetre', 'cm', '0.01', 'Height, clothing, everyday measurement'],
            ['Metre', 'm', '1', 'The SI base unit'],
            ['Kilometre', 'km', '1,000', 'Road distances'],
          ],
        } },

        { h2: 'Imperial and US customary units', id: 'imperial' },
        { table: {
          head: ['Unit', 'Symbol', 'In inches', 'In metres', 'Typical use'],
          num: [2, 3],
          rows: [
            ['Inch', 'in', '1', '0.0254', 'Screen sizes, small dimensions'],
            ['Foot', 'ft', '12', '0.3048', 'Height, room dimensions'],
            ['Yard', 'yd', '36', '0.9144', 'Fabric, sports fields'],
            ['Mile', 'mi', '63,360', '1,609.344', 'Road distances'],
          ],
          note: 'All four values are exact, following from the 1959 definition of the inch as 2.54 cm.',
        } },

        { h2: 'Common conversions', id: 'common' },
        { table: {
          head: ['From', 'To', 'Multiply by', 'Example'],
          rows: [
            ['Inches', 'Centimetres', '2.54', '10 in = 25.4 cm'],
            ['Centimetres', 'Inches', '0.393701', '30 cm = 11.81 in'],
            ['Feet', 'Metres', '0.3048', '6 ft = 1.8288 m'],
            ['Metres', 'Feet', '3.28084', '2 m = 6.56 ft'],
            ['Miles', 'Kilometres', '1.609344', '10 mi = 16.09 km'],
            ['Kilometres', 'Miles', '0.621371', '10 km = 6.21 mi'],
            ['Yards', 'Metres', '0.9144', '100 yd = 91.44 m'],
            ['Metres', 'Yards', '1.09361', '100 m = 109.36 yd'],
          ],
        } },
        { callout: '<strong>Two conversions worth memorising.</strong> A metre is a bit over three feet, and 5 miles is almost exactly 8 kilometres. That second one is remarkably handy: 50 mph is about 80 km/h, and a 10 km run is a little over 6 miles.' },

        { h2: 'Height conversion reference', id: 'height' },
        { table: {
          head: ['Feet and inches', 'Total inches', 'Centimetres'],
          num: [1, 2],
          rows: [
            ['5\' 0"', '60', '152.4'],
            ['5\' 2"', '62', '157.5'],
            ['5\' 4"', '64', '162.6'],
            ['5\' 6"', '66', '167.6'],
            ['5\' 8"', '68', '172.7'],
            ['5\' 10"', '70', '177.8'],
            ['6\' 0"', '72', '182.9'],
            ['6\' 2"', '74', '188.0'],
          ],
          note: 'To convert a height yourself: multiply feet by 12, add the inches, then multiply by 2.54.',
        } },

        { h2: 'Other length units you may meet', id: 'other' },
        { ul: [
          '<strong>Nautical mile</strong> - 1,852 m exactly, used in aviation and shipping. It was originally one minute of latitude.',
          '<strong>Micron (micrometre)</strong> - one millionth of a metre, used for filtration and machining tolerances.',
          '<strong>Nanometre</strong> - one billionth of a metre, used for wavelengths and semiconductors.',
          '<strong>Light-year</strong> - the distance light travels in a year, about 9.46 trillion km.',
          '<strong>Astronomical unit</strong> - the mean Earth-Sun distance, about 149.6 million km.',
          '<strong>Hand</strong> - 4 inches, still standard for measuring horses.',
        ] },

        { h2: 'A note on the metre itself', id: 'definition' },
        { p: 'The metre was originally defined as one ten-millionth of the distance from the equator to the North Pole. It later became the length of a platinum-iridium bar kept in France, and since 1983 it has been defined by the speed of light: the distance light travels in a vacuum in 1/299,792,458 of a second.' },
        { p: 'That progression - from a geographic measurement, to a physical object, to a physical constant - is why modern conversions between metric and imperial units are exact. Both systems are now defined in terms of the same underlying standard.' },
      ],
      faq: [
        { q: 'How many centimetres are in an inch?', a: 'Exactly 2.54. This has been the international definition since 1959, so it is an exact figure rather than a rounded measurement, which makes every metric-to-imperial length conversion exact.' },
        { q: 'How do I convert feet to metres?', a: 'Multiply by 0.3048. Six feet is 6 × 0.3048 = 1.8288 metres. To go the other way, multiply metres by 3.28084.' },
        { q: 'How many kilometres are in a mile?', a: 'Exactly 1.609344 km. A useful approximation is that 5 miles is almost exactly 8 kilometres, which makes mental conversion of speeds and distances easy - 50 mph is about 80 km/h.' },
        { q: 'How do I convert my height to centimetres?', a: 'Multiply the feet by 12, add the inches to get total inches, then multiply by 2.54. Someone 5 feet 9 inches tall is (5 × 12) + 9 = 69 inches, which is 69 × 2.54 = 175.3 cm.' },
        { q: 'What is the difference between a mile and a nautical mile?', a: 'A statute mile is 1,609.344 metres; a nautical mile is 1,852 metres, about 15 percent longer. The nautical mile was defined as one minute of latitude, which is why it remains standard in aviation and shipping.' },
        { q: 'Why is the inch defined as exactly 2.54 cm?', a: 'Before 1959 the inch differed very slightly between countries. The international yard and pound agreement standardised it at exactly 2.54 cm to eliminate those discrepancies, which is why the conversion is exact rather than approximate.' },
        { q: 'Which countries do not use the metric system?', a: 'The United States is the only large economy that has not adopted metric for everyday use. Liberia and Myanmar are usually also named, though both have been moving towards metric. The UK uses a mix, with road distances in miles and most other measures metric.' },
        { q: 'How is the metre defined today?', a: 'As the distance light travels in a vacuum in 1/299,792,458 of a second. Defining it by a physical constant rather than an object means the standard can be reproduced anywhere without reference to a master artefact.' },
      ],
      related: R('wt', 'temp', 'area', 'vol', 'sdt', 'sci', 'pct', 'rand'),
    },

    /* ================================================== WEIGHT =========== */
    {
      file: 'math/weight-converter.html',
      name: 'Weight Converter',
      title: 'Weight Converter - kg, lb, g, oz, stone, ton | CalcHub',
      ogTitle: 'Weight Converter - Metric &amp; Imperial',
      description: 'Free weight and mass converter between kilograms, pounds, grams, ounces, stones and tonnes, with exact factors and a quick reference chart.',
      keywords: 'weight converter, kg to lbs, pounds to kg, grams to ounces, stone to kg, mass converter, metric imperial weight',
      features: 'Metric and imperial mass units, exact conversion factors, instant results',
      howto: [
        { name: 'Enter a value', text: 'Type the weight you want to convert.' },
        { name: 'Choose the source unit', text: 'Select the unit your value is currently in.' },
        { name: 'Read the conversions', text: 'Equivalents in the other units appear immediately.' },
      ],
      body: [
        { h2: 'Converting weight and mass', id: 'what' },
        { lead: 'As with length, weight conversion bridges a metric system scaled by powers of ten and an imperial system built on historical factors. The exact bridge here is <strong>1 pound = 0.45359237 kilograms</strong>, fixed by international agreement in 1959.' },
        { p: 'Strictly speaking these units measure <em>mass</em>, not weight - weight is a force and depends on gravity. In everyday use the two are treated as interchangeable, and since we all live under roughly the same gravity, the distinction rarely matters outside physics.' },

        { takeaways: [
          '1 lb = 0.45359237 kg exactly; 1 kg ≈ 2.20462 lb.',
          'A stone is 14 pounds, still commonly used for body weight in the UK and Ireland.',
          'A metric tonne is 1,000 kg; a US short ton is 2,000 lb; a UK long ton is 2,240 lb.',
          'Ounces for weight (28.35 g) are not the same as fluid ounces, which measure volume.',
          'Troy ounces, used for precious metals, are heavier than ordinary ounces.',
        ] },

        { h2: 'Metric units', id: 'metric' },
        { table: {
          head: ['Unit', 'Symbol', 'In grams', 'Typical use'],
          num: [2],
          rows: [
            ['Milligram', 'mg', '0.001', 'Medication doses'],
            ['Gram', 'g', '1', 'Cooking, small items'],
            ['Kilogram', 'kg', '1,000', 'Body weight, groceries - the SI base unit'],
            ['Tonne', 't', '1,000,000', 'Vehicles, freight, bulk goods'],
          ],
        } },

        { h2: 'Imperial and US customary units', id: 'imperial' },
        { table: {
          head: ['Unit', 'Symbol', 'In pounds', 'In kilograms', 'Typical use'],
          num: [2, 3],
          rows: [
            ['Ounce', 'oz', '0.0625', '0.02834952', 'Cooking, postage'],
            ['Pound', 'lb', '1', '0.45359237', 'Body weight, groceries'],
            ['Stone', 'st', '14', '6.35029318', 'Body weight in the UK and Ireland'],
            ['Short ton (US)', 'ton', '2,000', '907.18474', 'US freight'],
            ['Long ton (UK)', 'ton', '2,240', '1,016.0469', 'Historic UK shipping'],
          ],
        } },

        { h2: 'Common conversions', id: 'common' },
        { table: {
          head: ['From', 'To', 'Multiply by', 'Example'],
          rows: [
            ['Kilograms', 'Pounds', '2.20462', '70 kg = 154.3 lb'],
            ['Pounds', 'Kilograms', '0.453592', '150 lb = 68.0 kg'],
            ['Grams', 'Ounces', '0.035274', '500 g = 17.64 oz'],
            ['Ounces', 'Grams', '28.3495', '8 oz = 226.8 g'],
            ['Stones', 'Kilograms', '6.35029', '11 st = 69.9 kg'],
            ['Kilograms', 'Stones', '0.157473', '70 kg = 11.02 st'],
            ['Tonnes', 'Pounds', '2,204.62', '2 t = 4,409.2 lb'],
          ],
        } },
        { callout: '<strong>A shortcut for kg to pounds.</strong> Double the kilograms and add 10%. For 70 kg: double is 140, plus 14 gives 154 - against a true 154.3. It works because the true factor, 2.20462, is very close to 2.2.' },

        { h2: 'Body weight reference chart', id: 'body-weight' },
        { table: {
          head: ['Kilograms', 'Pounds', 'Stone and pounds'],
          num: [0, 1],
          rows: [
            ['50', '110.2', '7 st 12 lb'],
            ['60', '132.3', '9 st 6 lb'],
            ['70', '154.3', '11 st 0 lb'],
            ['80', '176.4', '12 st 8 lb'],
            ['90', '198.4', '14 st 2 lb'],
            ['100', '220.5', '15 st 10 lb'],
            ['110', '242.5', '17 st 5 lb'],
          ],
          note: 'Stone-and-pound values are rounded to the nearest pound. To convert kg to stone yourself, divide by 6.35029.',
        } },

        { h2: 'Cooking conversions', id: 'cooking' },
        { p: 'Recipe conversion causes more confusion than any other everyday weight problem, because American recipes measure by volume while most of the world measures by mass.' },
        { table: {
          head: ['Ingredient', '1 US cup weighs', 'Notes'],
          num: [1],
          rows: [
            ['Water', '236 g', 'The reference case - 1 ml ≈ 1 g'],
            ['Plain flour', '120-125 g', 'Varies a lot with how it is scooped'],
            ['Granulated sugar', '200 g', 'Fairly consistent'],
            ['Brown sugar, packed', '220 g', 'Depends on packing'],
            ['Butter', '227 g', 'Two US sticks'],
            ['Rolled oats', '90 g', 'Very light for its volume'],
          ],
          note: 'Cup weights differ by ingredient because they measure volume, not mass. This is why baking by weight is far more reliable than baking by cups.',
        } },
        { callout: '<strong>Ounces are not always ounces.</strong> An ounce of weight is 28.35 g. A US fluid ounce is a measure of volume, about 29.57 ml. A troy ounce, used for gold and silver, is 31.10 g - about 10% heavier than an ordinary ounce. Confusing them is a classic and occasionally expensive error.', warn: true },

        { h2: 'Mass versus weight', id: 'mass-weight' },
        { p: 'Mass is the amount of matter in an object and does not change with location. Weight is the force gravity exerts on that mass, so it does.' },
        { ul: [
          'A 70 kg person has a mass of 70 kg everywhere in the universe.',
          'On Earth they weigh about 686 newtons.',
          'On the Moon, at roughly one sixth of Earth\'s gravity, they would weigh about 114 newtons - but still have a mass of 70 kg.',
        ] },
        { p: 'In everyday language "weight" is used for mass, and bathroom scales are calibrated for Earth gravity, so the distinction only surfaces in physics problems and space travel.' },
      ],
      faq: [
        { q: 'How many pounds are in a kilogram?', a: 'About 2.20462 pounds. The exact relationship is defined the other way round: one pound is exactly 0.45359237 kilograms, set by the 1959 international yard and pound agreement.' },
        { q: 'How do I convert kilograms to pounds in my head?', a: 'Double the kilograms and add 10 percent. For 70 kg, double is 140 and 10 percent of that is 14, giving 154 pounds against a true 154.3. The approximation works because 2.2 is very close to the true factor of 2.20462.' },
        { q: 'How many kilograms are in a stone?', a: 'One stone is 14 pounds, which is about 6.35 kilograms. Stones remain in common use for body weight in the UK and Ireland but are rarely used elsewhere.' },
        { q: 'What is the difference between an ounce and a fluid ounce?', a: 'An ounce measures weight and equals about 28.35 grams. A fluid ounce measures volume and equals about 29.57 millilitres in the US system. They are entirely different quantities that unfortunately share a name.' },
        { q: 'What is a troy ounce?', a: 'A unit used for precious metals, equal to about 31.10 grams - roughly 10 percent heavier than an ordinary avoirdupois ounce. Gold and silver prices are always quoted per troy ounce, so mixing the two produces a significant error.' },
        { q: 'Is a ton the same as a tonne?', a: 'No. A metric tonne is 1,000 kg. A US short ton is 2,000 pounds, about 907 kg. A UK long ton is 2,240 pounds, about 1,016 kg. All three are called "ton" in speech, so context matters.' },
        { q: 'What is the difference between mass and weight?', a: 'Mass is the amount of matter in an object and never changes. Weight is the gravitational force on that mass, so it varies with location. A 70 kg person has the same mass on the Moon but weighs about a sixth as much. In everyday use the terms are treated as interchangeable.' },
        { q: 'Why do cup measurements differ by ingredient?', a: 'Because a cup measures volume, not mass, and ingredients have different densities. A cup of flour is about 120 g while a cup of sugar is about 200 g. This is exactly why baking by weight gives far more consistent results than baking by cups.' },
      ],
      related: R('len', 'temp', 'bmi', 'vol', 'area', 'sci', 'pct', 'rand'),
    },

    /* ================================================== AREA ============= */
    {
      file: 'math/area-calculator.html',
      name: 'Area Calculator',
      title: 'Area Calculator - Rectangle, Circle, Triangle | CalcHub',
      ogTitle: 'Area Calculator - Rectangle, Circle, Triangle',
      description: 'Free area calculator for rectangles, squares, circles, triangles, trapeziums and more, with every formula explained and worked examples.',
      keywords: 'area calculator, area of a circle, area of a triangle, rectangle area, trapezium area, geometry calculator, square footage',
      features: 'Multiple shapes, instant results, formulas with worked examples',
      howto: [
        { name: 'Choose a shape', text: 'Select the shape you need from the list.' },
        { name: 'Enter the dimensions', text: 'Type the measurements the formula requires.' },
        { name: 'Read the area', text: 'The result appears immediately in square units.' },
      ],
      body: [
        { h2: 'What is area?', id: 'what' },
        { lead: 'Area is the amount of two-dimensional space a shape covers, always expressed in square units - square metres, square feet, square centimetres. Every area formula ultimately reduces to the same idea: how many unit squares would fit inside the shape.' },
        { p: 'That framing makes the formulas easier to remember. A rectangle is literally rows of squares, so it is length × width. A triangle is half a rectangle with the same base and height, so it is ½ × base × height. Most other formulas are variations on those two.' },

        { takeaways: [
          'Area is always in square units - always square whichever length unit you used.',
          'A triangle is exactly half a rectangle with the same base and height.',
          'Circle area is πr², not πd² - a very common slip.',
          'All dimensions must be in the same unit before you calculate.',
          'Doubling every length multiplies area by four, not two.',
        ] },

        { h2: 'Area formulas', id: 'formulas' },
        { table: {
          head: ['Shape', 'Formula', 'What you need'],
          rows: [
            ['Square', 'A = s²', 'Side length'],
            ['Rectangle', 'A = l × w', 'Length and width'],
            ['Triangle', 'A = ½ × b × h', 'Base and perpendicular height'],
            ['Circle', 'A = π × r²', 'Radius'],
            ['Parallelogram', 'A = b × h', 'Base and perpendicular height'],
            ['Trapezium', 'A = ½ × (a + b) × h', 'Both parallel sides and the height'],
            ['Ellipse', 'A = π × a × b', 'Both semi-axes'],
            ['Regular hexagon', 'A = (3√3 / 2) × s²', 'Side length'],
          ],
        } },
        { h3: 'Triangle from three sides - Heron\'s formula' },
        { formula: 's = (a + b + c) / 2<br>A = √[s(s - a)(s - b)(s - c)]', where: [
          'Use this when you know all three side lengths but not the height.',
        ] },

        { h2: 'Worked examples', id: 'examples' },
        { ul: [
          '<strong>Rectangle</strong> 5 m × 3 m: A = 15 m²',
          '<strong>Circle</strong> radius 4 m: A = π × 16 ≈ <strong>50.27 m²</strong>',
          '<strong>Triangle</strong> base 6 m, height 4 m: A = ½ × 6 × 4 = <strong>12 m²</strong>',
          '<strong>Trapezium</strong> parallel sides 8 m and 5 m, height 4 m: A = ½ × 13 × 4 = <strong>26 m²</strong>',
          '<strong>Triangle with sides 3, 4, 5:</strong> s = 6, A = √(6 × 3 × 2 × 1) = √36 = <strong>6</strong>',
        ] },
        { callout: '<strong>Radius, not diameter.</strong> The single most common area error is putting the diameter into πr². A circle 10 m across has a radius of 5 m and an area of about 78.54 m². Using 10 as the radius gives 314.16 m² - four times too large.', warn: true },

        { h2: 'Area unit conversions', id: 'units' },
        { p: 'Because area is squared, conversion factors are the length factor squared - which catches people out regularly.' },
        { table: {
          head: ['From', 'To', 'Multiply by', 'Note'],
          rows: [
            ['m²', 'cm²', '10,000', '100² , not 100'],
            ['m²', 'ft²', '10.7639', '3.28084²'],
            ['ft²', 'm²', '0.092903', '0.3048²'],
            ['acre', 'm²', '4,046.86', 'An acre is 43,560 ft²'],
            ['hectare', 'm²', '10,000', '100 m × 100 m'],
            ['hectare', 'acre', '2.47105', ''],
            ['km²', 'm²', '1,000,000', '1,000²'],
          ],
        } },
        { callout: '<strong>Scaling is squared too.</strong> Double every dimension of a shape and its area quadruples. A 3 m × 3 m room is 9 m²; a 6 m × 6 m room is 36 m², not 18. This is why a slightly larger room feels disproportionately bigger - and why pizza pricing rewards the larger size.' },

        { h2: 'Working out irregular shapes', id: 'irregular' },
        { p: 'Real rooms and plots of land are rarely simple shapes. Two reliable techniques:' },
        { ol: [
          '<strong>Decompose.</strong> Split the shape into rectangles and triangles, calculate each, and add them together. An L-shaped room is two rectangles.',
          '<strong>Subtract.</strong> Take the smallest rectangle that encloses the whole shape, then subtract the areas of the parts that are not included.',
        ] },
        { p: 'For a plot with straight edges and known corner coordinates, the shoelace formula gives an exact answer directly from the coordinate list.' },

        { h2: 'Where area calculations come up', id: 'uses' },
        { ul: [
          '<strong>Flooring, tiling and carpet</strong> - always add 5-10% for cuts and wastage.',
          '<strong>Paint coverage</strong> - measure wall area, then subtract doors and windows.',
          '<strong>Land and property</strong> - plots quoted in square feet, square metres, acres or hectares.',
          '<strong>Gardening</strong> - fertiliser, turf and mulch are all sold by area coverage.',
          '<strong>Construction estimating</strong> for materials and labour.',
          '<strong>Solar panels,</strong> where usable roof area determines system size.',
        ] },
      ],
      faq: [
        { q: 'How do I calculate the area of a circle?', a: 'Multiply pi by the radius squared: A = πr². For a circle with a 4 metre radius, the area is π × 16, about 50.27 square metres. Make sure you use the radius, which is half the diameter.' },
        { q: 'What is the area formula for a triangle?', a: 'Half the base times the perpendicular height: A = ½ × b × h. If you know all three sides but not the height, use Heron\'s formula instead: calculate s as half the perimeter, then take the square root of s(s-a)(s-b)(s-c).' },
        { q: 'Why is the triangle formula half of base times height?', a: 'Because any triangle is exactly half of a parallelogram with the same base and height. Draw a copy of the triangle rotated 180 degrees and the two together form that parallelogram, whose area is base times height.' },
        { q: 'How do I find the area of an irregular shape?', a: 'Split it into rectangles and triangles, work out each area and add them together. Alternatively, take the smallest rectangle that encloses the whole shape and subtract the parts that fall outside it. An L-shaped room is simply two rectangles.' },
        { q: 'How do I convert square metres to square feet?', a: 'Multiply by 10.7639. The factor is the length conversion squared - 3.28084² - because area is a squared quantity. To go the other way, multiply square feet by 0.092903.' },
        { q: 'Why does doubling the size quadruple the area?', a: 'Because area depends on two dimensions. Doubling both length and width multiplies the area by two twice over, giving four times the original. A 3 m square is 9 m² while a 6 m square is 36 m².' },
        { q: 'How much paint do I need for a room?', a: 'Calculate the area of each wall as height times width, add them together, then subtract the area of doors and windows. Divide by the coverage figure on the tin, which is usually given in square metres per litre, and allow for two coats.' },
        { q: 'What is the difference between an acre and a hectare?', a: 'A hectare is 10,000 square metres - a square 100 m on each side. An acre is 4,046.86 square metres, so a hectare is about 2.47 acres. Hectares are metric and used internationally; acres are traditional and still common in the US, UK and India.' },
      ],
      related: R('vol', 'len', 'sci', 'pct', 'wt', 'temp', 'sdt', 'rand'),
    },

    /* ================================================== VOLUME =========== */
    {
      file: 'math/volume-calculator.html',
      name: 'Volume Calculator',
      title: 'Volume Calculator - Cube, Sphere, Cylinder &amp; Cone | CalcHub',
      ogTitle: 'Volume Calculator - Cube, Sphere, Cylinder',
      description: 'Free volume calculator for cubes, boxes, spheres, cylinders, cones and pyramids, with every formula explained and unit conversions.',
      keywords: 'volume calculator, volume of a cylinder, volume of a sphere, cubic metres, tank volume calculator, capacity calculator',
      features: 'Multiple 3D shapes, instant results, litre and cubic unit conversions',
      howto: [
        { name: 'Choose a shape', text: 'Select the solid you need from the list.' },
        { name: 'Enter the dimensions', text: 'Type the measurements the formula requires, all in the same unit.' },
        { name: 'Read the volume', text: 'The result appears immediately in cubic units.' },
      ],
      body: [
        { h2: 'What is volume?', id: 'what' },
        { lead: 'Volume is the amount of three-dimensional space a solid occupies, measured in cubic units. Where area asks how many unit squares fit inside a flat shape, volume asks how many unit cubes fit inside a solid one.' },
        { p: 'Most volume formulas follow a single pattern: <strong>volume = base area × height</strong>. That covers cubes, boxes, cylinders and prisms directly. Cones and pyramids are exactly one third of the prism that encloses them, and the sphere is the one genuinely distinctive case.' },

        { takeaways: [
          'Volume is in cubic units - always cube whichever length unit you used.',
          'Prisms and cylinders: volume = base area × height.',
          'Cones and pyramids are exactly one third of the equivalent prism.',
          '1 m³ = 1,000 litres, and 1 litre = 1,000 cm³.',
          'Doubling every dimension multiplies volume by eight.',
        ] },

        { h2: 'Volume formulas', id: 'formulas' },
        { table: {
          head: ['Solid', 'Formula', 'What you need'],
          rows: [
            ['Cube', 'V = s³', 'Side length'],
            ['Rectangular box', 'V = l × w × h', 'Length, width and height'],
            ['Cylinder', 'V = π × r² × h', 'Radius and height'],
            ['Sphere', 'V = (4/3) × π × r³', 'Radius'],
            ['Cone', 'V = (1/3) × π × r² × h', 'Radius and height'],
            ['Square pyramid', 'V = (1/3) × b² × h', 'Base side and height'],
            ['Triangular prism', 'V = ½ × b × h<sub>t</sub> × length', 'Triangle base, triangle height, prism length'],
            ['Capsule', 'V = πr²h + (4/3)πr³', 'Radius and cylinder length'],
          ],
        } },

        { h2: 'Worked examples', id: 'examples' },
        { ul: [
          '<strong>Box</strong> 2 m × 3 m × 1.5 m: V = <strong>9 m³</strong> = 9,000 litres',
          '<strong>Cylinder</strong> radius 0.5 m, height 2 m: V = π × 0.25 × 2 ≈ <strong>1.571 m³</strong> ≈ 1,571 litres',
          '<strong>Sphere</strong> radius 3 m: V = (4/3) × π × 27 ≈ <strong>113.10 m³</strong>',
          '<strong>Cone</strong> radius 2 m, height 6 m: V = (1/3) × π × 4 × 6 ≈ <strong>25.13 m³</strong>',
        ] },
        { callout: '<strong>Why a cone is exactly one third of a cylinder.</strong> Fill a cone with water and pour it into a cylinder of the same radius and height, and you will need exactly three cones to fill it. The same one-third relationship holds between any pyramid and the prism with the same base and height.' },

        { h2: 'Volume and capacity units', id: 'units' },
        { table: {
          head: ['Unit', 'In cubic metres', 'In litres', 'Note'],
          num: [1, 2],
          rows: [
            ['1 cm³', '0.000001', '0.001', 'Also called 1 millilitre'],
            ['1 litre', '0.001', '1', '1,000 cm³, or a 10 cm cube'],
            ['1 m³', '1', '1,000', 'Also called a kilolitre'],
            ['1 ft³', '0.0283168', '28.3168', ''],
            ['1 US gallon', '0.00378541', '3.78541', ''],
            ['1 UK gallon', '0.00454609', '4.54609', 'About 20% larger than a US gallon'],
          ],
          note: 'Cubic conversions are the length factor cubed. From metres to centimetres the factor is 100³ = 1,000,000, not 100.',
        } },
        { callout: '<strong>US and UK gallons are not the same.</strong> A UK imperial gallon is about 4.546 litres while a US gallon is about 3.785 - roughly 20% smaller. Recipes, fuel economy figures and tank capacities all suffer from this, so always check which gallon is meant.', warn: true },

        { h2: 'Volume scales as the cube', id: 'scaling' },
        { p: 'Doubling every dimension multiplies volume by eight, because all three dimensions increase.' },
        { table: {
          head: ['Cube side', 'Volume', 'Relative to the first'],
          num: [1, 2],
          rows: [
            ['1 m', '1 m³', '1×'],
            ['2 m', '8 m³', '8×'],
            ['3 m', '27 m³', '27×'],
            ['4 m', '64 m³', '64×'],
          ],
          note: 'This is why a modest increase in the dimensions of a tank, a room or a package changes its capacity far more than intuition suggests.',
        } },

        { h2: 'Practical uses', id: 'uses' },
        { ul: [
          '<strong>Water tanks and pools</strong> - capacity in litres from physical dimensions.',
          '<strong>Concrete and aggregate</strong> - ordered in cubic metres or cubic yards.',
          '<strong>Shipping and freight,</strong> where volumetric weight often decides the price rather than actual weight.',
          '<strong>Aquariums,</strong> where volume determines stocking levels and heater sizing.',
          '<strong>HVAC sizing,</strong> which depends on room volume rather than floor area.',
          '<strong>Packaging design</strong> and fill-volume calculations.',
        ] },
        { p: 'For flat measurements use the <a href="../math/area-calculator.html">area calculator</a>; for converting the resulting dimensions between systems, the <a href="../math/length-converter.html">length converter</a>.' },
      ],
      faq: [
        { q: 'How do I calculate the volume of a cylinder?', a: 'Multiply pi by the radius squared, then by the height: V = πr²h. A cylinder with a 0.5 metre radius and 2 metre height holds π × 0.25 × 2, about 1.571 cubic metres or 1,571 litres.' },
        { q: 'What is the volume formula for a sphere?', a: 'V = (4/3) × π × r³. A sphere of radius 3 metres has a volume of (4/3) × π × 27, about 113.10 cubic metres. Note the radius is cubed, so volume grows very quickly with size.' },
        { q: 'How many litres are in a cubic metre?', a: 'Exactly 1,000. A cubic metre is also called a kilolitre. Working the other way, one litre is 1,000 cubic centimetres, which is a cube 10 cm on each side.' },
        { q: 'Why is a cone one third of a cylinder?', a: 'It is a geometric fact you can verify physically: filling a cone with water and pouring it into a cylinder of the same radius and height takes exactly three cones. The same one-third relationship holds between any pyramid and its equivalent prism.' },
        { q: 'How do I work out the capacity of a water tank?', a: 'Calculate the internal volume using the formula for its shape, then convert to litres by multiplying cubic metres by 1,000. For a rectangular tank, that is length times width times depth, all in metres. Use internal dimensions, not external ones.' },
        { q: 'How do I convert cubic metres to cubic feet?', a: 'Multiply by 35.3147, which is 3.28084 cubed. Cubic conversion factors are the length factor cubed, which is why they look so much larger than the linear equivalents.' },
        { q: 'Is a US gallon the same as a UK gallon?', a: 'No. A US gallon is about 3.785 litres and a UK imperial gallon is about 4.546 litres, roughly 20 percent larger. This affects fuel economy figures, recipes and tank capacities, so always confirm which is meant.' },
        { q: 'Why does volume increase so fast when I scale a shape up?', a: 'Because all three dimensions grow at once. Doubling the side of a cube multiplies its volume by eight, and tripling it multiplies volume by twenty-seven. This is why a slightly larger container holds far more than it appears to.' },
      ],
      related: R('area', 'len', 'wt', 'sci', 'pct', 'temp', 'sdt', 'rand'),
    },

    /* ================================================== SPEED ============ */
    {
      file: 'math/speed-distance-time.html',
      name: 'Speed Distance Time Calculator',
      title: 'Speed Distance Time Calculator - Solve for Any One | CalcHub',
      ogTitle: 'Speed, Distance &amp; Time Calculator',
      description: 'Free speed, distance and time calculator. Enter any two values to find the third, with unit conversion, pace charts and worked examples.',
      keywords: 'speed distance time calculator, average speed calculator, travel time calculator, distance formula, pace calculator, journey time',
      features: 'Solve for speed distance or time, multiple units, pace conversion',
      howto: [
        { name: 'Enter any two values', text: 'Provide two of speed, distance and time.' },
        { name: 'Choose your units', text: 'Select the units for each value.' },
        { name: 'Read the third', text: 'The calculator solves for the remaining quantity instantly.' },
      ],
      body: [
        { h2: 'The speed, distance and time relationship', id: 'what' },
        { lead: 'Speed, distance and time are locked together by one relationship. Know any two and the third follows. It is the same equation rearranged three ways, and it underlies everything from journey planning to running pace.' },
        { formula: 'Speed = Distance ÷ Time<br><br>Distance = Speed × Time<br><br>Time = Distance ÷ Speed' },
        { p: 'The only real difficulty is unit consistency. If speed is in kilometres per hour, distance must be in kilometres and time in hours. Mixing minutes into an hours-based calculation is the most common source of wrong answers.' },

        { takeaways: [
          'One relationship, three rearrangements - know two values to get the third.',
          'Units must be consistent: km/h with km and hours, m/s with metres and seconds.',
          'To convert km/h to m/s, divide by 3.6.',
          'Average speed over a journey is total distance ÷ total time, not the average of the speeds.',
          'Pace is the inverse of speed - minutes per kilometre rather than kilometres per hour.',
        ] },

        { h2: 'Worked examples', id: 'examples' },
        { h3: 'Finding speed' },
        { ul: ['A car travels 240 km in 3 hours: speed = 240 ÷ 3 = <strong>80 km/h</strong>'] },
        { h3: 'Finding distance' },
        { ul: ['Cycling at 25 km/h for 90 minutes (1.5 h): distance = 25 × 1.5 = <strong>37.5 km</strong>'] },
        { h3: 'Finding time' },
        { ul: ['Driving 450 km at 90 km/h: time = 450 ÷ 90 = <strong>5 hours</strong>'] },
        { callout: '<strong>Convert minutes before you divide.</strong> Ninety minutes is 1.5 hours, not 1.30. Entering 1.30 into an hours-based calculation gives an answer that is about 13% wrong. Divide minutes by 60 to get decimal hours.', warn: true },

        { h2: 'Speed unit conversions', id: 'units' },
        { table: {
          head: ['From', 'To', 'Multiply by', 'Example'],
          rows: [
            ['km/h', 'm/s', '0.277778 (÷ 3.6)', '90 km/h = 25 m/s'],
            ['m/s', 'km/h', '3.6', '10 m/s = 36 km/h'],
            ['km/h', 'mph', '0.621371', '100 km/h = 62.1 mph'],
            ['mph', 'km/h', '1.609344', '60 mph = 96.6 km/h'],
            ['knots', 'km/h', '1.852', '20 kn = 37.0 km/h'],
            ['mph', 'm/s', '0.44704', '60 mph = 26.8 m/s'],
          ],
          note: 'A knot is one nautical mile per hour, used in aviation and shipping.',
        } },
        { callout: '<strong>The divide-by-3.6 trick.</strong> To convert km/h to m/s, divide by 3.6. It works because there are 3,600 seconds in an hour and 1,000 metres in a kilometre, and 3,600 ÷ 1,000 = 3.6. So 108 km/h is exactly 30 m/s.' },

        { h2: 'Why average speed is not the average of speeds', id: 'average' },
        { p: 'This catches almost everyone. Drive 60 km at 60 km/h, then 60 km at 120 km/h. The average speed is not 90 km/h.' },
        { ul: [
          'First leg: 60 ÷ 60 = 1 hour',
          'Second leg: 60 ÷ 120 = 0.5 hours',
          'Total: 120 km in 1.5 hours',
          'Average speed = 120 ÷ 1.5 = <strong>80 km/h</strong>',
        ] },
        { p: 'The slower leg takes longer, so it carries more weight in the average. Average speed is always total distance divided by total time - never the arithmetic mean of the individual speeds.' },

        { h2: 'Running and cycling pace', id: 'pace' },
        { p: 'Runners think in pace - minutes per kilometre or mile - which is simply the inverse of speed.' },
        { formula: 'Pace (min/km) = 60 ÷ Speed (km/h)<br><br>Speed (km/h) = 60 ÷ Pace (min/km)' },
        { table: {
          head: ['Pace (min/km)', 'Speed (km/h)', '5 km time', '10 km time', 'Marathon time'],
          rows: [
            ['4:00', '15.0', '20:00', '40:00', '2:48:47'],
            ['5:00', '12.0', '25:00', '50:00', '3:30:58'],
            ['6:00', '10.0', '30:00', '1:00:00', '4:13:10'],
            ['7:00', '8.6', '35:00', '1:10:00', '4:55:22'],
            ['8:00', '7.5', '40:00', '1:20:00', '5:37:34'],
          ],
          note: 'A marathon is 42.195 km. Times assume the pace is held exactly for the whole distance.',
        } },

        { h2: 'Practical uses', id: 'uses' },
        { ul: [
          '<strong>Journey planning</strong> - estimating arrival times from route distance.',
          '<strong>Running and cycling</strong> - converting between target pace and finish time.',
          '<strong>Aviation and sailing,</strong> where knots and nautical miles are standard.',
          '<strong>Physics problems</strong> involving uniform motion.',
          '<strong>Logistics,</strong> for delivery scheduling and driver hours.',
          '<strong>Stopping distances,</strong> where the relationship between speed and reaction distance matters.',
        ] },
        { p: 'Remember that real journeys include stops, traffic and speed limits. A calculated time is a lower bound, not a prediction - adding 15-20% for a long drive is a reasonable rule of thumb.' },
      ],
      faq: [
        { q: 'What is the formula for speed?', a: 'Speed equals distance divided by time. Rearranged, distance equals speed times time, and time equals distance divided by speed. All three are the same relationship written differently, so knowing any two values gives you the third.' },
        { q: 'How do I convert km/h to m/s?', a: 'Divide by 3.6. So 90 km/h is 25 m/s. The factor comes from there being 3,600 seconds in an hour and 1,000 metres in a kilometre. To go the other way, multiply m/s by 3.6.' },
        { q: 'How do I calculate average speed?', a: 'Divide the total distance by the total time. Do not average the individual speeds - that gives the wrong answer, because slower legs take longer and therefore count for more. Travelling 60 km at 60 km/h then 60 km at 120 km/h averages 80 km/h, not 90.' },
        { q: 'How do I convert minutes to hours for these calculations?', a: 'Divide the minutes by 60. Ninety minutes is 1.5 hours, and 45 minutes is 0.75 hours. Entering 1.30 for an hour and a half is a common error that makes the answer about 13 percent wrong.' },
        { q: 'What is pace and how does it relate to speed?', a: 'Pace is the inverse of speed, expressed as time per unit distance rather than distance per unit time. Convert between them with 60 divided by the other value: a pace of 5 minutes per kilometre is a speed of 12 km/h.' },
        { q: 'What is a knot?', a: 'One nautical mile per hour, equal to 1.852 km/h. It is the standard speed unit in aviation and shipping, because a nautical mile corresponds to one minute of latitude, which makes navigation arithmetic simpler.' },
        { q: 'How long will my journey actually take?', a: 'The calculated time assumes constant speed with no stops, so treat it as a minimum. For a long drive, adding 15 to 20 percent for traffic, junctions and breaks usually gives a realistic estimate.' },
        { q: 'How do I calculate marathon finish time from pace?', a: 'Multiply your pace in minutes per kilometre by 42.195. At 5 minutes per kilometre that is about 3 hours 31 minutes. The pace table above lists common finish times for standard race distances.' },
      ],
      related: R('len', 'temp', 'sci', 'pct', 'date', 'area', 'vol', 'rand'),
    },

    /* ================================================== SCIENTIFIC ======= */
    {
      file: 'math/scientific-calculator.html',
      name: 'Scientific Calculator',
      title: 'Scientific Calculator - Trig, Logs, Powers Online | CalcHub',
      ogTitle: 'Scientific Calculator Online',
      description: 'Free online scientific calculator with trigonometry, logarithms, powers, roots, factorials and constants. Works on desktop and mobile, no download.',
      keywords: 'scientific calculator, online calculator, trigonometry calculator, logarithm calculator, sin cos tan, square root calculator',
      features: 'Trigonometric functions, logarithms, powers and roots, factorial, constants, keyboard input',
      howto: [
        { name: 'Enter your numbers', text: 'Use the on-screen buttons or your keyboard.' },
        { name: 'Choose a function', text: 'Apply trigonometric, logarithmic, power or root operations.' },
        { name: 'Read the result', text: 'Press equals to evaluate the expression.' },
      ],
      body: [
        { h2: 'A scientific calculator in your browser', id: 'what' },
        { lead: 'This calculator handles everything a standard scientific model does - trigonometry, logarithms, exponents, roots, factorials and the common constants - without needing to be installed or bought. It runs entirely in your browser, so nothing you type is sent anywhere.' },

        { takeaways: [
          'Supports trigonometry, logarithms, powers, roots, factorials and constants.',
          'Operator precedence follows the standard order of operations.',
          'Trigonometric functions need the right angle mode - degrees or radians.',
          'log means base 10 and ln means base e; mixing them is a common error.',
          'Keyboard input works for digits and the basic operators.',
        ] },

        { h2: 'Functions available', id: 'functions' },
        { table: {
          head: ['Function', 'Notation', 'What it does', 'Example'],
          rows: [
            ['Square root', '√x', 'The number that squares to x', '√16 = 4'],
            ['Power', 'x^y', 'x raised to the power y', '2^10 = 1,024'],
            ['Square', 'x²', 'x multiplied by itself', '7² = 49'],
            ['Sine', 'sin', 'Trigonometric sine', 'sin 30° = 0.5'],
            ['Cosine', 'cos', 'Trigonometric cosine', 'cos 60° = 0.5'],
            ['Tangent', 'tan', 'Trigonometric tangent', 'tan 45° = 1'],
            ['Common log', 'log', 'Logarithm base 10', 'log 1000 = 3'],
            ['Natural log', 'ln', 'Logarithm base e', 'ln e = 1'],
            ['Factorial', 'n!', 'Product of all integers up to n', '5! = 120'],
            ['Pi', 'π', 'Circle constant', '≈ 3.14159265'],
            ['Euler\'s number', 'e', 'Base of natural logarithms', '≈ 2.71828183'],
          ],
        } },

        { h2: 'Order of operations', id: 'precedence' },
        { p: 'Expressions are evaluated in the standard order, often remembered as BODMAS or PEMDAS:' },
        { ol: [
          '<strong>Brackets</strong> - innermost first',
          '<strong>Orders</strong> - exponents and roots',
          '<strong>Division and multiplication</strong> - left to right',
          '<strong>Addition and subtraction</strong> - left to right',
        ] },
        { p: 'So 2 + 3 × 4 is 14, not 20, because multiplication is evaluated before addition. Use brackets whenever you want a different order: (2 + 3) × 4 = 20.' },
        { callout: '<strong>When in doubt, add brackets.</strong> They cost nothing and remove all ambiguity. This matters most with negative numbers and exponents: -3² is -9, because the exponent binds tighter than the minus sign, whereas (-3)² is 9.' },

        { h2: 'Degrees and radians', id: 'angles' },
        { p: 'Trigonometric functions can interpret an angle in either degrees or radians, and getting this wrong produces answers that are silently and completely wrong.' },
        { table: {
          head: ['Degrees', 'Radians', 'sin', 'cos', 'tan'],
          rows: [
            ['0°', '0', '0', '1', '0'],
            ['30°', 'π/6', '0.5', '0.866', '0.577'],
            ['45°', 'π/4', '0.707', '0.707', '1'],
            ['60°', 'π/3', '0.866', '0.5', '1.732'],
            ['90°', 'π/2', '1', '0', 'undefined'],
            ['180°', 'π', '0', '-1', '0'],
          ],
          note: 'To convert: radians = degrees × π / 180. Degrees = radians × 180 / π.',
        } },
        { callout: '<strong>Check the angle mode first.</strong> sin(30) is 0.5 in degree mode but -0.988 in radian mode. Both are valid answers to different questions, and nothing warns you that you asked the wrong one. Verify with a known value such as sin 30° = 0.5 before trusting a result.', warn: true },

        { h2: 'Logarithms in practice', id: 'logs' },
        { p: 'A logarithm answers "what power do I need?" - log₁₀(1000) = 3 because 10³ = 1,000.' },
        { ul: [
          '<strong>log</strong> means base 10, standard for scientific notation, decibels and pH.',
          '<strong>ln</strong> means base e ≈ 2.71828, which appears throughout growth and decay problems.',
          '<strong>Any base</strong> can be computed with the change-of-base rule: log<sub>b</sub>(x) = ln(x) ÷ ln(b).',
        ] },
        { p: 'The useful property is that logarithms turn multiplication into addition: log(a × b) = log(a) + log(b). Before electronic calculators this was how large multiplications were done, using printed log tables and slide rules.' },

        { h2: 'Useful identities', id: 'identities' },
        { table: {
          head: ['Identity', 'Meaning'],
          rows: [
            ['sin²θ + cos²θ = 1', 'The fundamental Pythagorean identity'],
            ['tan θ = sin θ / cos θ', 'Definition of tangent'],
            ['a^m × a^n = a^(m+n)', 'Multiplying powers adds exponents'],
            ['(a^m)^n = a^(m×n)', 'A power of a power multiplies exponents'],
            ['a^0 = 1', 'Anything to the power zero is one'],
            ['a^(-n) = 1 / a^n', 'A negative exponent means a reciprocal'],
            ['√a = a^(1/2)', 'Roots are fractional powers'],
            ['e^(ln x) = x', 'Exponential and natural log are inverses'],
          ],
        } },

        { h2: 'Things that produce an error', id: 'errors' },
        { ul: [
          '<strong>Division by zero</strong> is undefined and will not return a number.',
          '<strong>The square root of a negative number</strong> has no real value - it requires complex numbers.',
          '<strong>The logarithm of zero or a negative number</strong> is undefined in the real numbers.',
          '<strong>tan 90°</strong> is undefined, because cosine is zero there.',
          '<strong>Factorials of non-integers or negatives</strong> are not defined by the standard factorial function.',
          '<strong>Very large factorials</strong> exceed the range of floating-point arithmetic - 171! overflows to infinity.',
        ] },
        { callout: '<strong>Floating-point arithmetic is not exact.</strong> Computers store numbers in binary, and some decimal fractions have no exact binary representation. This is why 0.1 + 0.2 can display as 0.30000000000000004 in some environments. The error is around 1 part in 10¹⁶ and never matters in practical use, but it is worth knowing it is a property of the arithmetic rather than a bug.' },
      ],
      faq: [
        { q: 'Is this scientific calculator free?', a: 'Yes, entirely free with no sign-up, no download and no limit on use. It runs in your browser, so the numbers you enter stay on your own device.' },
        { q: 'What is the difference between log and ln?', a: 'log is the logarithm to base 10, so log(1000) = 3. ln is the natural logarithm to base e, approximately 2.71828, so ln(e) = 1. Using one where the other is meant is one of the most common calculator errors.' },
        { q: 'Why does sin(30) give a different answer than I expect?', a: 'Almost certainly because of the angle mode. In degree mode sin(30) is 0.5; in radian mode it is about -0.988. Check the mode before trusting a trigonometric result, and verify with a known value such as sin 30° = 0.5.' },
        { q: 'How do I convert between degrees and radians?', a: 'Multiply degrees by π/180 to get radians, or multiply radians by 180/π to get degrees. So 90 degrees is π/2 radians, approximately 1.5708.' },
        { q: 'What order does the calculator evaluate operations in?', a: 'The standard order: brackets first, then exponents and roots, then multiplication and division left to right, then addition and subtraction left to right. So 2 + 3 × 4 is 14, not 20. Use brackets whenever you want a different order.' },
        { q: 'What is a factorial?', a: 'The product of all positive integers up to a number, written with an exclamation mark. 5! is 5 × 4 × 3 × 2 × 1 = 120. Factorials grow extremely fast and are used mainly in probability and combinatorics.' },
        { q: 'Why can I not take the square root of a negative number?', a: 'Because no real number multiplied by itself gives a negative result. Square roots of negatives exist in the complex numbers, expressed using the imaginary unit i, but a standard scientific calculator works only with real numbers.' },
        { q: 'Can I use my keyboard instead of the buttons?', a: 'Yes. Digits and the basic operators work directly from the keyboard, which is considerably faster for longer expressions than clicking buttons.' },
        { q: 'Why does 0.1 + 0.2 not give exactly 0.3?', a: 'Because computers store numbers in binary and some decimal fractions cannot be represented exactly. The resulting error is around one part in ten quadrillion and never matters in practice, but it is a property of floating-point arithmetic rather than a fault in the calculator.' },
      ],
      related: R('pct', 'area', 'vol', 'len', 'temp', 'sdt', 'rand', 'ci'),
    },

    /* ================================================== RANDOM =========== */
    {
      file: 'math/random-number.html',
      name: 'Random Number Generator',
      title: 'Random Number Generator - Pick Numbers in a Range | CalcHub',
      ogTitle: 'Random Number Generator',
      description: 'Free random number generator. Pick one or many random numbers in any range, with or without duplicates, for draws, games and sampling.',
      keywords: 'random number generator, RNG, pick a random number, number picker, random draw, lottery number generator, dice roller',
      features: 'Custom range, multiple numbers at once, unique or repeating results',
      howto: [
        { name: 'Set the range', text: 'Enter the minimum and maximum values you want to pick between.' },
        { name: 'Choose how many', text: 'Generate a single number or several at once.' },
        { name: 'Decide on duplicates', text: 'Allow repeats, or require every number to be unique.' },
        { name: 'Generate', text: 'Press the button to produce a new set of numbers.' },
      ],
      body: [
        { h2: 'What this generator does', id: 'what' },
        { lead: 'This tool picks numbers at random within a range you define. Every value in the range has an equal chance of being chosen, which makes it suitable for draws, sampling, games and any situation where you want an unbiased choice.' },
        { p: 'It runs entirely in your browser using the JavaScript random number generator, so nothing is transmitted anywhere and no record of the results is kept.' },

        { takeaways: [
          'Every number in your range is equally likely to be picked.',
          'This is a pseudo-random generator - deterministic underneath, but statistically random in output.',
          'Choose unique mode for draws where the same entry must not win twice.',
          'For security purposes such as passwords or keys, use a cryptographically secure generator instead.',
          'Random sequences look clumpier than people expect - runs and repeats are normal.',
        ] },

        { h2: 'How to use it', id: 'how-to-use' },
        { steps: [
          '<strong>Set the minimum and maximum.</strong> Both ends are included in the range.',
          '<strong>Choose how many numbers</strong> you want in one go.',
          '<strong>Decide whether duplicates are allowed.</strong> A raffle needs unique picks; simulated dice rolls do not.',
          '<strong>Generate,</strong> and press again for a fresh set.',
        ] },

        { h2: 'How random number generation works', id: 'how-it-works' },
        { p: 'Computers are deterministic machines, so they cannot produce true randomness on their own. What they produce is <em>pseudo-random</em>: a sequence generated by an algorithm from an initial seed value, which passes statistical tests for randomness even though it is entirely determined by that seed.' },
        { table: {
          head: ['Type', 'How it works', 'Good for', 'Not suitable for'],
          rows: [
            ['Pseudo-random (PRNG)', 'Algorithm applied to a seed value', 'Games, simulations, draws, sampling', 'Cryptography, passwords, keys'],
            ['Cryptographically secure (CSPRNG)', 'PRNG designed to be unpredictable even given past output', 'Passwords, tokens, encryption keys', 'Nothing - just slower'],
            ['True random (TRNG)', 'Measures a physical process such as atmospheric or thermal noise', 'Lotteries, security seeding, research', 'High-volume use - it is slow'],
          ],
          note: 'This page uses a standard pseudo-random generator, which is entirely appropriate for draws, games and sampling.',
        } },
        { callout: '<strong>Do not use this for passwords or keys.</strong> A standard pseudo-random generator is predictable to anyone who can observe enough of its output, which is fine for a raffle and unacceptable for security. Use the <a href="../security/password-generator.html">password generator</a>, which uses a cryptographically secure source.', warn: true },

        { h2: 'Common uses', id: 'uses' },
        { table: {
          head: ['Use', 'Suggested settings'],
          rows: [
            ['Coin flip', 'Range 1-2'],
            ['Dice roll', 'Range 1-6, duplicates allowed'],
            ['Two dice', 'Range 1-6, generate 2, duplicates allowed'],
            ['Raffle from 250 entries', 'Range 1-250, unique results'],
            ['Random percentage', 'Range 1-100'],
            ['Pick a team of 5 from 30', 'Range 1-30, generate 5, unique'],
            ['Lottery style draw', 'Range 1-49, generate 6, unique'],
          ],
        } },

        { h2: 'What randomness actually looks like', id: 'misconceptions' },
        { p: 'People are poor judges of randomness, and a genuinely random sequence usually looks less random than an invented one.' },
        { ul: [
          '<strong>The gambler\'s fallacy.</strong> After five heads in a row, the next flip is still exactly 50/50. Coins have no memory.',
          '<strong>Clumping is normal.</strong> In 100 coin flips, a run of six or seven identical results is likely, not suspicious.',
          '<strong>Repeats happen quickly.</strong> With 23 people in a room there is a better-than-even chance two share a birthday - the birthday paradox.',
          '<strong>Every combination is equally likely.</strong> A lottery draw of 1, 2, 3, 4, 5, 6 has precisely the same probability as any other specific set.',
          '<strong>"Due" numbers do not exist.</strong> A number that has not appeared for a long time is no more likely to appear next.',
        ] },
        { callout: '<strong>A well-known demonstration.</strong> Ask a class to either flip a coin 100 times and record the results, or invent 100 plausible-looking flips. A statistician can usually tell which is which almost instantly - the invented sequences lack the long runs that real randomness produces.' },

        { h2: 'Unique versus repeating', id: 'unique' },
        { ul: [
          '<strong>With duplicates allowed,</strong> each pick is independent, like rolling a die repeatedly. The same number can come up several times.',
          '<strong>With unique results,</strong> each number is removed from the pool once drawn, like pulling names from a hat without replacement.',
        ] },
        { p: 'Requesting more unique numbers than the range contains is impossible - you cannot draw ten unique values from a range of five.' },

        { h2: 'Making a draw fair and defensible', id: 'fairness' },
        { ol: [
          '<strong>Fix the rules before generating.</strong> Decide the range, the count and the duplicate policy in advance.',
          '<strong>Number your entries clearly</strong> and keep that list.',
          '<strong>Generate once.</strong> Repeatedly re-drawing until you like the result is not a random draw.',
          '<strong>Record the outcome</strong> with a screenshot or witness.',
          '<strong>For anything with legal or monetary weight,</strong> use a certified draw service - this tool is not audited.',
        ] },
      ],
      faq: [
        { q: 'Are the numbers truly random?', a: 'They are pseudo-random, produced by an algorithm rather than a physical process. The output passes statistical tests for randomness and is entirely suitable for games, draws and sampling, but it is deterministic underneath and should not be used for security purposes.' },
        { q: 'Can I use this for passwords?', a: 'No. Standard pseudo-random generators are predictable to anyone who can observe enough output, which makes them unsuitable for anything security-related. Use the password generator instead, which draws on a cryptographically secure source.' },
        { q: 'How do I generate numbers without duplicates?', a: 'Turn on the unique option. Each number is then removed from the pool once drawn, like pulling names from a hat. Note that you cannot draw more unique numbers than the range actually contains.' },
        { q: 'Is the range inclusive of both ends?', a: 'Yes. Setting a range of 1 to 100 means both 1 and 100 can be picked, along with everything in between, and every value has an equal chance.' },
        { q: 'Why did I get the same number twice?', a: 'If duplicates are allowed, each pick is independent, so repeats are expected - they are a normal feature of randomness, not a fault. Enable the unique option if you need every result to be different.' },
        { q: 'What is the gambler\'s fallacy?', a: 'The mistaken belief that past random results influence future ones - for example that after five heads a tail is "due". Each flip is independent and remains exactly 50/50. The same fallacy underlies the idea that a lottery number is due because it has not appeared recently.' },
        { q: 'Can I use this for a giveaway or raffle?', a: 'Yes, for informal draws. Number your entries, set the range to match, enable unique results, generate once and record the outcome. For draws with legal or significant monetary consequences, use a certified and audited draw service instead.' },
        { q: 'Are my generated numbers stored anywhere?', a: 'No. Generation happens entirely in your browser and nothing is sent to a server or recorded. Refreshing the page clears everything.' },
      ],
      related: R('sci', 'pct', 'date', 'age', 'len', 'temp', 'area', 'vol'),
    },
  ],
};
