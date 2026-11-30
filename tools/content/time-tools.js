/**
 * Content pack: time, generator and productivity tools.
 */

const related = {
  bdays:  { href: '../time/business-days.html', icon: '🗓️', title: 'Business Days', color: 'blue' },
  count:  { href: '../time/countdown-timer.html', icon: '⏳', title: 'Countdown Timer', color: 'orange' },
  tz:     { href: '../time/timezone-converter.html', icon: '🌍', title: 'Time Zones', color: '' },
  unix:   { href: '../time/unix-timestamp.html', icon: '⏱️', title: 'Unix Timestamp', color: 'purple' },
  clock:  { href: '../time/world-clock.html', icon: '🕐', title: 'World Clock', color: 'pink' },
  date:   { href: '../math/date-calculator.html', icon: '📅', title: 'Date Calculator', color: '' },
  age:    { href: '../math/age-calculator.html', icon: '🎂', title: 'Age Calculator', color: 'blue' },
  pomo:   { href: '../productivity/pomodoro-timer.html', icon: '🍅', title: 'Pomodoro Timer', color: 'pink' },
  todo:   { href: '../productivity/todo-list.html', icon: '✅', title: 'To-Do List', color: '' },
  pros:   { href: '../productivity/pros-cons.html', icon: '⚖️', title: 'Pros & Cons', color: 'purple' },
  qr:     { href: '../generators/qr-code.html', icon: '⬛', title: 'QR Code', color: 'blue' },
  bizname:{ href: '../generators/business-name.html', icon: '💡', title: 'Business Name', color: 'orange' },
  decide: { href: '../generators/decision-maker.html', icon: '🎯', title: 'Decision Maker', color: 'purple' },
  quote:  { href: '../generators/quote-generator.html', icon: '💬', title: 'Quote Generator', color: '' },
  name:   { href: '../generators/random-name.html', icon: '👤', title: 'Random Name', color: 'pink' },
  rand:   { href: '../math/random-number.html', icon: '🎲', title: 'Random Number', color: '' },
  slug:   { href: '../text/slug-generator.html', icon: '🔗', title: 'Slug Generator', color: 'blue' },
  lorem:  { href: '../text/lorem-ipsum.html', icon: '📄', title: 'Lorem Ipsum', color: 'orange' },
  utm:    { href: '../seo/utm-builder.html', icon: '🔗', title: 'UTM Builder', color: 'pink' },
};
const R = (...k) => k.map((x) => related[x]);

const LOCAL = '<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server.';

module.exports = {
  categoryId: 'time',
  categoryName: 'Time Tools',
  appCategory: 'UtilitiesApplication',

  pages: [

    /* ================================================== BUSINESS DAYS ==== */
    {
      file: 'time/business-days.html',
      name: 'Business Days Calculator',
      title: 'Business Days Calculator - Working Days Between Dates | CalcHub',
      ogTitle: 'Business Days Calculator - Working Days',
      description: 'Free business days calculator. Count working days between two dates or add working days to a date, skipping weekends and holidays.',
      keywords: 'business days calculator, working days between dates, add business days, weekday calculator, net working days',
      features: 'Count working days, add or subtract business days, weekend exclusion',
      howto: [
        { name: 'Choose what to calculate', text: 'Count the working days between two dates, or add working days to one date.' },
        { name: 'Enter the dates', text: 'Pick the start date and either an end date or a number of days.' },
        { name: 'Read the result', text: 'Weekends are excluded from the count automatically.' },
      ],
      body: [
        { h2: 'Why business days differ from calendar days', id: 'what' },
        { lead: 'A great many real-world deadlines are expressed in working days rather than calendar days - payment terms, notice periods, delivery estimates, statutory response times. Counting them by hand is error-prone, because the answer depends on which day of the week you start.' },
        { p: 'Ten business days from a Monday is a fortnight later. Ten business days from a Friday is sixteen calendar days later. Neither is obvious without counting.' },

        { takeaways: [
          'Business days exclude Saturdays and Sundays.',
          'Five business days is one calendar week; ten is two.',
          'The calendar span depends on which weekday you start from.',
          'Public holidays vary by country and region and must be handled separately.',
          'Contracts should always state whether days are business or calendar days.',
        ] },

        { h2: 'How the count works', id: 'method' },
        { p: 'Counting between two dates:' },
        { ol: [
          'Take the total number of calendar days.',
          'Count the complete weeks and multiply by five.',
          'Add the remaining weekdays, skipping any Saturday or Sunday.',
        ] },
        { p: 'Adding business days works the other way: step forward one day at a time, counting only weekdays, until the required number is reached.' },
        { table: {
          head: ['Start day', 'Add 5 business days', 'Calendar days elapsed'],
          num: [2],
          rows: [
            ['Monday', 'Following Monday', '7'],
            ['Tuesday', 'Following Tuesday', '7'],
            ['Wednesday', 'Following Wednesday', '7'],
            ['Thursday', 'Following Thursday', '7'],
            ['Friday', 'Following Friday', '7'],
          ],
          note: 'Five business days is always exactly one calendar week. The picture changes once the count is not a multiple of five.',
        } },
        { table: {
          head: ['Start day', 'Add 3 business days', 'Calendar days elapsed'],
          num: [2],
          rows: [
            ['Monday', 'Thursday', '3'],
            ['Wednesday', 'Monday', '5'],
            ['Thursday', 'Tuesday', '5'],
            ['Friday', 'Wednesday', '5'],
          ],
          note: 'The same three business days span either three or five calendar days depending on where the weekend falls.',
        } },

        { h2: 'Public holidays', id: 'holidays' },
        { p: 'This calculator excludes weekends. Public holidays vary so much by country, region and even by industry that no default set would be correct for most users.' },
        { ul: [
          '<strong>Holidays differ by country</strong> and often by state or province within one.',
          '<strong>Some move each year.</strong> Easter is the obvious case, and many countries observe holidays on the following Monday when they fall at a weekend.',
          '<strong>Religious holidays follow different calendars,</strong> so their Gregorian dates shift annually.',
          '<strong>Industries differ.</strong> Banking holidays are not the same as retail closures, and international shipping observes yet another set.',
        ] },
        { callout: '<strong>For contractual deadlines, always check the specific holiday calendar that applies.</strong> A payment due in "10 business days" from a UK bank means something different around Christmas than it does in June, and something different again if the counterparty is in a country with a separate holiday schedule.' },

        { h2: 'Where business day counting matters', id: 'uses' },
        { table: {
          head: ['Context', 'Typical term', 'Note'],
          rows: [
            ['Invoice payment terms', 'Net 30 - usually calendar days', 'Check which is meant; it is often ambiguous'],
            ['Bank transfers', '1-3 business days', 'Weekends genuinely halt processing'],
            ['Notice periods', 'Often calendar days', 'Employment contracts vary'],
            ['Delivery estimates', 'Business days', 'Couriers rarely deliver at weekends'],
            ['Statutory response times', 'Usually business days', 'Defined in the relevant legislation'],
            ['Cooling-off periods', 'Usually calendar days', 'Consumer protection rules commonly use calendar days'],
          ],
          note: 'The single most useful habit is to ask which definition applies rather than assuming. The difference on a 30-day term is roughly two weeks.',
        } },

        { h2: 'Working weeks that are not Monday to Friday', id: 'variations' },
        { ul: [
          '<strong>Some Middle Eastern countries</strong> observe Friday-Saturday or Friday-only weekends.',
          '<strong>Retail and hospitality</strong> operate seven days, with rest days rotating.',
          '<strong>Some organisations use a four-day week,</strong> compressing hours into fewer days.',
          '<strong>Shift patterns</strong> in manufacturing and healthcare may run continuously.',
        ] },
        { p: 'This calculator uses the Monday-to-Friday convention, which is the standard assumption in most commercial contexts internationally.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a business day?', a: 'A day when normal commercial operations take place - conventionally Monday to Friday, excluding weekends and public holidays. It is also called a working day, and it is the basis for most commercial deadlines.' },
        { q: 'How many business days are in a week?', a: 'Five, under the standard Monday to Friday convention. That means five business days always span exactly one calendar week, regardless of which weekday you start from.' },
        { q: 'Why does adding three business days give different results?', a: 'Because it depends where the weekend falls. Three business days from a Monday is Thursday, three calendar days later. Three business days from a Wednesday is the following Monday, five calendar days later.' },
        { q: 'Does this calculator exclude public holidays?', a: 'It excludes weekends only. Public holidays vary so much by country, region and industry that no default set would be correct for most users. Subtract any applicable holidays from the result yourself.' },
        { q: 'Does "net 30" mean 30 business days?', a: 'Usually calendar days, but it is genuinely ambiguous and worth confirming. The difference is substantial - 30 business days is about six weeks, while 30 calendar days is just over four.' },
        { q: 'How do I count business days across countries?', a: 'Weekends are straightforward, but holiday calendars differ entirely and some countries do not observe a Saturday-Sunday weekend at all. For cross-border deadlines, agree explicitly which calendar governs.' },
        { q: 'Is the start date included in the count?', a: 'Conventionally no - counting starts from the next business day. If your contract says "within 5 business days of receipt", day one is normally the first working day after receipt, but the wording should be checked.' },
        { q: 'What about countries with different weekends?', a: 'Several Middle Eastern countries observe Friday-Saturday weekends rather than Saturday-Sunday. This calculator uses the Monday to Friday convention, which is standard in most international commercial contexts.' },
      ],
      related: R('date', 'age', 'count', 'tz', 'unix', 'clock', 'todo', 'pomo'),
    },

    /* ================================================== COUNTDOWN ======== */
    {
      file: 'time/countdown-timer.html',
      name: 'Countdown Timer',
      title: 'Countdown Timer - Live Countdown to Any Date | CalcHub',
      ogTitle: 'Countdown Timer - Live Countdown',
      description: 'Free live countdown timer to any future date and time. Shows days, hours, minutes and seconds remaining, updating every second in your browser.',
      keywords: 'countdown timer, countdown to date, days until, event countdown, live countdown clock',
      features: 'Live per-second countdown, any target date and time, browser-based',
      howto: [
        { name: 'Pick a target date and time', text: 'Choose the moment you are counting down to.' },
        { name: 'Start the countdown', text: 'The display updates every second.' },
        { name: 'Leave the tab open', text: 'The countdown continues as long as the page is open.' },
      ],
      body: [
        { h2: 'What a countdown does', id: 'what' },
        { lead: 'A countdown timer shows the time remaining until a specific moment, broken into days, hours, minutes and seconds and updating live. It turns an abstract future date into something concrete and immediate.' },
        { p: 'That psychological effect is genuine and well documented. A deadline expressed as a live counter feels considerably more pressing than the same deadline written as a date, which is precisely why they appear on checkout pages and event registrations.' },

        { takeaways: [
          'The countdown is calculated from your device\'s clock and time zone.',
          'It updates every second while the tab is open.',
          'Background tabs are throttled by browsers, but the elapsed time remains correct.',
          'Daylight saving transitions can make a countdown appear to jump an hour.',
          'For an event with attendees across time zones, always state the zone explicitly.',
        ] },

        { h2: 'How it is calculated', id: 'method' },
        { formula: 'Remaining = target timestamp - current timestamp<br><br>Days = ⌊remaining ÷ 86,400,000⌋<br>Hours = ⌊(remaining mod 86,400,000) ÷ 3,600,000⌋<br>Minutes = ⌊(remaining mod 3,600,000) ÷ 60,000⌋<br>Seconds = ⌊(remaining mod 60,000) ÷ 1,000⌋' },
        { p: 'Both timestamps are milliseconds since the Unix epoch, so the arithmetic is a simple subtraction. The breakdown into days, hours and minutes is division and remainder.' },

        { h2: 'Time zones and countdowns', id: 'timezones' },
        { p: 'This is where countdowns most often go wrong. The timer runs on the viewer\'s device clock, in the viewer\'s local zone.' },
        { ul: [
          '<strong>A target of "9pm" means 9pm where the viewer is,</strong> unless you specify a zone.',
          '<strong>For a global event,</strong> set the target as an absolute moment and state the zone in the label - "8pm GMT" leaves no ambiguity.',
          '<strong>Daylight saving shifts</strong> can make a countdown appear to gain or lose an hour when the transition occurs between now and the target.',
          '<strong>An incorrect device clock</strong> produces an incorrect countdown, and there is nothing the page can do about it.',
        ] },
        { callout: '<strong>The classic countdown failure.</strong> A product launch advertised as "midnight" counts down to midnight in each viewer\'s own zone, so people in different countries see it end at completely different moments. Anchoring to a single absolute instant, and labelling the zone, is the only reliable approach. The <a href="../time/timezone-converter.html">time zone converter</a> helps work out what that instant is locally for each audience.' },

        { h2: 'Common uses', id: 'uses' },
        { ul: [
          '<strong>Product launches and releases.</strong>',
          '<strong>Event and webinar start times.</strong>',
          '<strong>Sale or offer expiry,</strong> where the urgency is the point.',
          '<strong>Project deadlines</strong> on a dashboard or wall display.',
          '<strong>Personal milestones</strong> - holidays, birthdays, anniversaries.',
          '<strong>Maintenance windows</strong> and scheduled downtime notices.',
        ] },

        { h2: 'Urgency, used honestly', id: 'psychology' },
        { p: 'Countdowns work because deadlines change behaviour. Scarcity and time pressure demonstrably increase conversion, which is why they are used so heavily in e-commerce.' },
        { callout: '<strong>A fake countdown is a dark pattern, and increasingly an illegal one.</strong> A timer that resets on refresh, or restarts for every visitor, misrepresents a deadline that does not exist. Consumer protection regulators in the EU, UK and US have taken enforcement action over exactly this. If the deadline is real, a countdown is legitimate and effective. If it is not, do not fabricate one.', warn: true },

        { h2: 'Browser behaviour worth knowing', id: 'technical' },
        { ul: [
          '<strong>Background tabs are throttled.</strong> Browsers slow timers in inactive tabs to save battery, so the display may not update every second - but the elapsed time is recalculated from the clock, so it stays correct.',
          '<strong>Sleeping the device pauses updates,</strong> and the countdown corrects itself on wake.',
          '<strong>The page must stay open.</strong> Closing the tab ends the countdown; it is not a scheduled reminder.',
          '<strong>Accuracy depends on the device clock,</strong> which is usually synchronised automatically but can drift if it is not.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How does the countdown timer work?', a: 'It subtracts the current time from your target time and breaks the difference into days, hours, minutes and seconds, recalculating every second from your device\'s clock.' },
        { q: 'Does the countdown keep running if I close the tab?', a: 'No. It runs in the page, so closing the tab stops it. It is a live display rather than a scheduled reminder - reopening the page resumes the countdown correctly from the current time.' },
        { q: 'Why does the countdown seem to pause in a background tab?', a: 'Browsers throttle timers in inactive tabs to save battery, so the display updates less often. The remaining time is recalculated from the clock rather than counted down internally, so it is still correct when you return to the tab.' },
        { q: 'Which time zone does the countdown use?', a: 'Your device\'s local time zone. This means a target of "9pm" counts down to 9pm wherever the viewer is. For an event with an international audience, anchor to a single absolute moment and state the zone in the label.' },
        { q: 'What happens during a daylight saving change?', a: 'If the transition falls between now and the target, the countdown may appear to gain or lose an hour, because the number of actual hours between the two moments changes. This is correct behaviour, though it can look surprising.' },
        { q: 'Can I count down to a past date?', a: 'The timer is designed for future dates. For measuring elapsed time since a past date, the date calculator or age calculator gives the interval directly in days, months and years.' },
        { q: 'Are countdown timers on shopping sites genuine?', a: 'Often not. A timer that resets when you refresh, or restarts for every visitor, is manufacturing urgency for a deadline that does not exist. Regulators in the EU, UK and US have taken enforcement action over this practice.' },
        { q: 'Why is my countdown showing the wrong time?', a: 'Almost always because the device clock is wrong or set to the wrong time zone. The page can only calculate from what the operating system reports. Enabling automatic time synchronisation resolves it.' },
      ],
      related: R('tz', 'clock', 'date', 'unix', 'bdays', 'pomo', 'age', 'todo'),
    },

    /* ================================================== TIMEZONE ========= */
    {
      file: 'time/timezone-converter.html',
      name: 'Time Zone Converter',
      title: 'Time Zone Converter - Compare Times Across Zones | CalcHub',
      ogTitle: 'Time Zone Converter',
      description: 'Free time zone converter for scheduling across regions. Convert any time between zones with daylight saving handled automatically.',
      keywords: 'time zone converter, timezone calculator, convert time zones, meeting planner, UTC converter, world time',
      features: 'Any-to-any zone conversion, automatic daylight saving handling',
      howto: [
        { name: 'Pick the source zone and time', text: 'Set the time you already know.' },
        { name: 'Pick the target zone', text: 'Choose where you want to convert it to.' },
        { name: 'Read the converted time', text: 'Daylight saving is applied automatically for both zones.' },
      ],
      body: [
        { h2: 'Why time zones are harder than they look', id: 'what' },
        { lead: 'Converting a time between two places sounds like adding or subtracting hours. In practice it involves daylight saving rules that differ by country, offsets that are not whole hours, and political changes that alter the map without much notice.' },
        { p: 'This converter uses the IANA time zone database through your browser, which means daylight saving transitions and historical rule changes are handled correctly rather than by naive arithmetic.' },

        { takeaways: [
          'A time zone is a set of rules over time, not a fixed offset.',
          'Some offsets are 30 or 45 minutes, not whole hours.',
          'Daylight saving dates differ by country and hemisphere.',
          'Always name the zone, never just the offset, when scheduling.',
          'UTC is the fixed reference that everything else is defined against.',
        ] },

        { h2: 'Offset versus zone', id: 'offset-zone' },
        { p: 'This distinction resolves most time zone confusion.' },
        { ul: [
          '<strong>An offset</strong> is a fixed difference from UTC, such as +05:30. It is a number.',
          '<strong>A time zone</strong> is a geographic region with rules that determine which offset applies at any given moment - such as Europe/London, which is +00:00 in winter and +01:00 in summer.',
        ] },
        { p: 'Storing a meeting as "3pm +01:00" breaks the moment daylight saving ends. Storing it as "3pm Europe/London" remains correct, because the rules resolve the offset for that date.' },
        { callout: '<strong>Store times in UTC, display them in local zones.</strong> This is the standard rule in software and it avoids almost every time zone bug. Convert at the boundary where a human sees the value, never in the database.' },

        { h2: 'Offsets that are not whole hours', id: 'odd-offsets' },
        { table: {
          head: ['Offset', 'Where', 'Note'],
          rows: [
            ['UTC+05:30', 'India, Sri Lanka', 'One zone for the whole of India'],
            ['UTC+05:45', 'Nepal', 'A 45-minute offset'],
            ['UTC+08:45', 'Eucla, Australia', 'Unofficial but widely observed'],
            ['UTC+09:30', 'Central Australia', 'Adelaide and Darwin'],
            ['UTC+12:45', 'Chatham Islands', 'New Zealand territory'],
            ['UTC-03:30', 'Newfoundland', 'Canada'],
          ],
          note: 'Any code that assumes offsets are whole hours will produce wrong answers for a substantial number of people.',
        } },

        { h2: 'Daylight saving is not universal', id: 'dst' },
        { table: {
          head: ['Region', 'Observes DST?', 'Typical dates'],
          rows: [
            ['European Union', 'Yes', 'Last Sunday in March to last Sunday in October'],
            ['United States', 'Yes, mostly', 'Second Sunday in March to first Sunday in November'],
            ['India, China, Japan', 'No', '-'],
            ['Most of Africa', 'No', '-'],
            ['Australia', 'Some states only', 'October to April - southern hemisphere'],
            ['Brazil', 'Discontinued in 2019', '-'],
          ],
          note: 'The EU and US change on different dates, so for a few weeks each spring and autumn the difference between London and New York is four hours rather than the usual five.',
        } },
        { callout: '<strong>The three-week window that catches everyone out.</strong> The US moves to daylight saving in early March; the EU in late March. During that gap the London-to-New York difference is four hours instead of five, and recurring calendar invites created before the change land an hour out. Naming the zone rather than the offset is what prevents this.', warn: true },

        { h2: 'Scheduling across zones', id: 'scheduling' },
        { ol: [
          '<strong>Always state the zone.</strong> "3pm" is meaningless in an international thread; "3pm GMT" is not.',
          '<strong>Prefer a zone name over an abbreviation.</strong> CST means Central Standard Time in the US, China Standard Time, and Cuba Standard Time.',
          '<strong>Use a calendar invitation</strong> rather than a written time, so each attendee\'s software converts it.',
          '<strong>Check for daylight saving transitions</strong> between now and the meeting date for recurring events.',
          '<strong>Watch for date changes.</strong> A Monday afternoon in London can be Tuesday morning in Sydney.',
          '<strong>Be considerate of the spread.</strong> Between Los Angeles, London and Singapore there is no hour that is convenient for everyone.',
        ] },

        { h2: 'Ambiguous abbreviations', id: 'abbreviations' },
        { table: {
          head: ['Abbreviation', 'Could mean', 'And also'],
          rows: [
            ['CST', 'US Central Standard (UTC-6)', 'China Standard (UTC+8)'],
            ['IST', 'India Standard (UTC+5:30)', 'Israel or Irish Standard'],
            ['BST', 'British Summer (UTC+1)', 'Bangladesh Standard (UTC+6)'],
            ['AMT', 'Amazon Time', 'Armenia Time'],
            ['ECT', 'Ecuador Time', 'European Central Time'],
          ],
          note: 'Abbreviations are not standardised and are genuinely ambiguous. Use IANA zone names such as America/Chicago, or an explicit UTC offset.',
        } },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is the difference between a time zone and an offset?', a: 'An offset is a fixed difference from UTC, such as +05:30. A time zone is a region with rules determining which offset applies at any given date - Europe/London is +00:00 in winter and +01:00 in summer. Storing a zone rather than an offset survives daylight saving changes.' },
        { q: 'Why are some time zones offset by 30 or 45 minutes?', a: 'Because zones follow political and geographic boundaries rather than neat hourly divisions. India uses UTC+05:30 as a single zone for the whole country, Nepal uses +05:45, and Newfoundland uses -03:30.' },
        { q: 'Does the converter handle daylight saving?', a: 'Yes. It uses the IANA time zone database through your browser, so daylight saving transitions are applied correctly for both the source and target zones based on the actual date, rather than assuming a fixed offset.' },
        { q: 'Why does the difference between London and New York change?', a: 'Because the US and EU switch to daylight saving on different dates. The US changes in early March and the EU in late March, so for roughly three weeks each spring the difference is four hours instead of the usual five.' },
        { q: 'Should I use time zone abbreviations?', a: 'No, they are genuinely ambiguous. CST means US Central Standard, China Standard and Cuba Standard depending on context, and IST means India, Israel or Ireland. Use IANA zone names such as America/Chicago, or an explicit UTC offset.' },
        { q: 'How should I store times in a database?', a: 'In UTC, converting to local zones only when displaying to a user. This is the standard practice and avoids almost every time zone bug. Store the user\'s zone separately if you need to reconstruct their local time.' },
        { q: 'What is UTC?', a: 'Coordinated Universal Time, the reference against which all other zones are defined. It does not observe daylight saving, which is what makes it a stable baseline. It is essentially equivalent to GMT for everyday purposes.' },
        { q: 'How do I schedule a meeting across many time zones?', a: 'Send a calendar invitation rather than a written time, so each attendee\'s software converts it automatically. If you must write it, name the zone explicitly and check whether a daylight saving transition falls before the meeting date.' },
      ],
      related: R('clock', 'unix', 'count', 'bdays', 'date', 'age', 'todo', 'pomo'),
    },

    /* ================================================== UNIX ============= */
    {
      file: 'time/unix-timestamp.html',
      name: 'Unix Timestamp Converter',
      title: 'Unix Timestamp Converter - Epoch to Date &amp; Back | CalcHub',
      ogTitle: 'Unix Timestamp Converter - Epoch to Date',
      description: 'Free Unix timestamp converter. Convert epoch seconds or milliseconds to a readable date and back, with UTC and local time shown.',
      keywords: 'unix timestamp converter, epoch converter, timestamp to date, epoch time, unix time, milliseconds to date',
      features: 'Seconds and milliseconds, UTC and local output, two-way conversion',
      howto: [
        { name: 'Enter a timestamp or a date', text: 'Paste an epoch value, or pick a date and time.' },
        { name: 'Check the unit', text: 'Seconds and milliseconds are both supported and auto-detected.' },
        { name: 'Read both forms', text: 'The converted value is shown in UTC and in your local time.' },
      ],
      body: [
        { h2: 'What is a Unix timestamp?', id: 'what' },
        { lead: 'A Unix timestamp is the number of seconds that have elapsed since 00:00:00 UTC on 1 January 1970 - a moment known as the Unix epoch. It is the standard way computers represent a point in time, because it is a single number with no time zone, no formatting and no ambiguity.' },
        { p: 'That simplicity is the whole point. Comparing two timestamps is comparing two integers. Adding a day is adding 86,400. None of the complications of calendars, zones or locales apply until you convert to a human-readable form.' },

        { takeaways: [
          'A timestamp counts seconds since 1 January 1970 UTC.',
          'JavaScript uses milliseconds; most other systems use seconds.',
          'A timestamp has no time zone - it is an absolute instant.',
          'Leap seconds are ignored by convention.',
          '32-bit signed timestamps overflow in January 2038.',
        ] },

        { h2: 'Seconds or milliseconds?', id: 'units' },
        { p: 'This is the most common source of confusion, and the symptom is unmistakable: a date in 1970, or one about fifty thousand years in the future.' },
        { table: {
          head: ['Digits', 'Unit', 'Example', 'Represents'],
          num: [0],
          rows: [
            ['10', 'Seconds', '1789000000', 'A date in 2026'],
            ['13', 'Milliseconds', '1789000000000', 'The same moment'],
            ['16', 'Microseconds', '1789000000000000', 'Used by some databases'],
            ['19', 'Nanoseconds', '1789000000000000000', 'Go and some time-series systems'],
          ],
          note: 'A quick check: a current timestamp in seconds is 10 digits, and in milliseconds 13. If you get 1970, you passed milliseconds to something expecting seconds.',
        } },
        { callout: '<strong>JavaScript is the odd one out.</strong> <code>Date.now()</code> returns milliseconds, while Unix tooling, most databases and most APIs use seconds. Passing a JavaScript timestamp to an API expecting seconds produces a date around the year 58,000; passing seconds where milliseconds are expected gives 1970. Both are instantly recognisable once you know to look.' },

        { h2: 'Useful reference values', id: 'reference' },
        { table: {
          head: ['Timestamp', 'Date (UTC)', 'Significance'],
          rows: [
            ['0', '1 Jan 1970 00:00:00', 'The Unix epoch'],
            ['1000000000', '9 Sep 2001', 'One billion seconds'],
            ['1234567890', '13 Feb 2009', 'A sequential curiosity'],
            ['1500000000', '14 Jul 2017', ''],
            ['2000000000', '18 May 2033', 'Two billion seconds'],
            ['2147483647', '19 Jan 2038', 'The 32-bit signed limit'],
          ],
        } },

        { h2: 'The year 2038 problem', id: 'y2038' },
        { callout: '<strong>A 32-bit signed integer overflows at 03:14:07 UTC on 19 January 2038.</strong> Systems still storing timestamps that way will wrap round to December 1901. It is the same class of problem as Y2K, and while most modern systems use 64-bit values, embedded devices, older databases and legacy file formats remain genuinely at risk. A 64-bit timestamp is good for about 292 billion years.', warn: true },

        { h2: 'Timestamps and time zones', id: 'timezones' },
        { p: 'A timestamp is an absolute instant with no zone attached. The same value converts to different wall-clock times in different places, but it refers to one moment.' },
        { table: {
          head: ['Timestamp 1789000000', 'Local time'],
          rows: [
            ['UTC', '2026-09-09 12:26:40'],
            ['London (BST)', '2026-09-09 13:26:40'],
            ['New York (EDT)', '2026-09-09 08:26:40'],
            ['India (IST)', '2026-09-09 17:56:40'],
            ['Tokyo (JST)', '2026-09-09 21:26:40'],
          ],
          note: 'One instant, five ways of writing it. This is exactly why storing timestamps rather than formatted date strings avoids so many bugs.',
        } },

        { h2: 'Leap seconds', id: 'leap-seconds' },
        { p: 'Occasionally a leap second is added to UTC to keep it aligned with the Earth\'s rotation, which is gradually slowing. Unix time ignores them by definition - every day is exactly 86,400 seconds.' },
        { ul: [
          'This means Unix time is not strictly a count of elapsed SI seconds since the epoch.',
          'During a leap second, the same timestamp value is used twice or a value is skipped, depending on the implementation.',
          'Most systems handle this by "smearing" the extra second across a longer period.',
          'For almost all applications this is entirely irrelevant; for high-precision timing it is not.',
        ] },

        { h2: 'Converting in code', id: 'code' },
        { table: {
          head: ['Language', 'Current timestamp', 'Unit'],
          rows: [
            ['JavaScript', 'Date.now()', 'Milliseconds'],
            ['JavaScript (seconds)', 'Math.floor(Date.now() / 1000)', 'Seconds'],
            ['Python', 'int(time.time())', 'Seconds'],
            ['PHP', 'time()', 'Seconds'],
            ['Java', 'Instant.now().getEpochSecond()', 'Seconds'],
            ['Go', 'time.Now().Unix()', 'Seconds'],
            ['SQL (Postgres)', 'EXTRACT(EPOCH FROM NOW())', 'Seconds'],
            ['Shell', 'date +%s', 'Seconds'],
          ],
        } },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a Unix timestamp?', a: 'The number of seconds elapsed since 00:00:00 UTC on 1 January 1970, known as the Unix epoch. It represents an absolute instant as a single number, with no time zone or formatting attached.' },
        { q: 'Why does my timestamp convert to 1970?', a: 'Because you passed a value in seconds to something expecting milliseconds, or the value is genuinely near zero. A current timestamp is 10 digits in seconds and 13 in milliseconds - checking the digit count identifies the problem immediately.' },
        { q: 'What is the difference between seconds and milliseconds?', a: 'A factor of 1,000. JavaScript\'s Date.now() returns milliseconds, while Unix tools, most databases and most APIs use seconds. Mixing them gives either 1970 or a date tens of thousands of years away.' },
        { q: 'Does a Unix timestamp have a time zone?', a: 'No. It is an absolute instant, always measured from UTC. The same timestamp displays as different local times around the world, but it refers to one moment. This is precisely why storing timestamps avoids so many time zone bugs.' },
        { q: 'What is the year 2038 problem?', a: 'A 32-bit signed integer can hold timestamps only up to 03:14:07 UTC on 19 January 2038, after which it overflows and wraps to December 1901. Most modern systems use 64-bit values, but embedded devices and legacy formats remain at risk.' },
        { q: 'Does Unix time account for leap seconds?', a: 'No. By definition every day is exactly 86,400 seconds, so Unix time is not strictly a count of elapsed SI seconds. Most systems smear leap seconds across a longer period. This is irrelevant for almost all applications.' },
        { q: 'How do I get the current timestamp in code?', a: 'Date.now() in JavaScript for milliseconds, or divide by 1000 for seconds. time.time() in Python, time() in PHP, time.Now().Unix() in Go, and date +%s in a shell - all of which return seconds.' },
        { q: 'Why use timestamps instead of formatted dates?', a: 'Because a timestamp is unambiguous, sorts correctly as a number, requires no parsing, and carries no time zone or locale assumptions. Formatted date strings introduce all of those problems and are a frequent source of bugs.' },
      ],
      related: R('tz', 'clock', 'date', 'count', 'bdays', 'age', 'todo', 'pomo'),
    },

    /* ================================================== WORLD CLOCK ====== */
    {
      file: 'time/world-clock.html',
      name: 'World Clock',
      title: 'World Clock - Live Time in Cities Worldwide | CalcHub',
      ogTitle: 'World Clock - Live Time Worldwide',
      description: 'Free world clock showing live local time in major cities. Add the cities you care about and see them all at a glance.',
      keywords: 'world clock, current time in cities, international time, global clock, what time is it, time around the world',
      features: 'Live time for multiple cities, add and remove your own selection',
      howto: [
        { name: 'View the default cities', text: 'Major world cities are shown with their current local time.' },
        { name: 'Add the cities you need', text: 'Build a list matching your team or family.' },
        { name: 'Leave it open', text: 'All clocks update live while the page is open.' },
      ],
      body: [
        { h2: 'Seeing several time zones at once', id: 'what' },
        { lead: 'A world clock answers the question anyone working across regions asks several times a day: is it a reasonable hour to contact this person? Seeing the times side by side is considerably faster than converting each one individually.' },

        { takeaways: [
          'Times are calculated from your device clock and the IANA time zone database.',
          'Daylight saving is applied automatically per city.',
          'Cities in the same country can be in different zones - or not.',
          'The date can differ between cities, not just the time.',
          'There is rarely a good meeting hour across three widely separated regions.',
        ] },

        { h2: 'Reference offsets', id: 'offsets' },
        { table: {
          head: ['City', 'Standard offset', 'Observes DST?'],
          rows: [
            ['London', 'UTC+0', 'Yes, +1 in summer'],
            ['New York', 'UTC-5', 'Yes, -4 in summer'],
            ['Los Angeles', 'UTC-8', 'Yes, -7 in summer'],
            ['São Paulo', 'UTC-3', 'No, discontinued 2019'],
            ['Berlin / Paris', 'UTC+1', 'Yes, +2 in summer'],
            ['Dubai', 'UTC+4', 'No'],
            ['Mumbai / Delhi', 'UTC+5:30', 'No'],
            ['Singapore', 'UTC+8', 'No'],
            ['Beijing', 'UTC+8', 'No'],
            ['Tokyo', 'UTC+9', 'No'],
            ['Sydney', 'UTC+10', 'Yes, +11 in southern summer'],
            ['Auckland', 'UTC+12', 'Yes, +13 in southern summer'],
          ],
          note: 'Because the northern and southern hemispheres shift daylight saving at opposite times of year, the gap between London and Sydney varies between nine and eleven hours across the year.',
        } },

        { h2: 'Countries with one zone and countries with many', id: 'country-zones' },
        { table: {
          head: ['Country', 'Zones', 'Note'],
          rows: [
            ['China', '1', 'Spans five geographic zones but uses Beijing time throughout'],
            ['India', '1', 'A single UTC+5:30 zone for the whole country'],
            ['United States', '6', 'Including Alaska and Hawaii'],
            ['Russia', '11', 'The most of any country'],
            ['Australia', '3', 'Plus varying daylight saving by state'],
            ['France', '12', 'The most in total, counting overseas territories'],
          ],
          note: 'China is the striking case. Western Xinjiang is geographically about two hours behind Beijing but officially uses the same clock, so the sun can rise there at 10am.',
        } },

        { h2: 'Finding a workable meeting time', id: 'meetings' },
        { p: 'The uncomfortable arithmetic of distributed teams:' },
        { table: {
          head: ['Regions involved', 'Overlap in normal hours', 'Practical approach'],
          rows: [
            ['Europe + US East', '3-4 hours', 'Early afternoon UK, morning US'],
            ['Europe + India', '4-5 hours', 'Comfortable for both'],
            ['US West + Europe', '1-2 hours', 'Early morning US, late afternoon Europe'],
            ['US West + India', 'Almost none', 'Someone works outside normal hours'],
            ['Europe + Australia', 'Almost none', 'Early morning or late evening for one side'],
            ['All three of US, Europe, Asia', 'None', 'Rotate the inconvenience'],
          ],
        } },
        { callout: '<strong>When there is no good hour, rotate the bad one.</strong> Teams spanning three regions cannot find a time that suits everyone, and always choosing the hour that suits headquarters quietly penalises the same people every week. Rotating which region takes the awkward slot is fairer, and recording the meeting for anyone who cannot attend is better still.' },

        { h2: 'Practical notes', id: 'notes' },
        { ul: [
          '<strong>The date can differ,</strong> not just the time. Friday evening in Los Angeles is Saturday afternoon in Sydney.',
          '<strong>Daylight saving transitions</strong> shift the gap between regions for a few weeks each year.',
          '<strong>Public holidays differ</strong> and are easy to forget when scheduling internationally.',
          '<strong>Working hours differ by culture,</strong> as do lunch times and the acceptability of evening contact.',
          '<strong>Some countries have a different working week,</strong> with Friday-Saturday weekends.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How does the world clock work?', a: 'It reads your device\'s clock and converts that instant into each selected city\'s local time using the IANA time zone database, which your browser provides. Daylight saving is applied automatically per city.' },
        { q: 'Why do cities in the same country show different times?', a: 'Because large countries span multiple time zones - the United States has six and Russia eleven. Others take the opposite approach: China spans five geographic zones but uses a single official time throughout.' },
        { q: 'Why does the difference between two cities change during the year?', a: 'Because daylight saving starts and ends on different dates in different countries, and the northern and southern hemispheres shift at opposite times of year. The London to Sydney gap varies between nine and eleven hours.' },
        { q: 'Which countries do not observe daylight saving?', a: 'Most of Asia, including India, China, Japan and Singapore, along with most of Africa and the Middle East. Brazil discontinued it in 2019. Broadly, countries near the equator gain little from it because day length varies less.' },
        { q: 'How do I find a meeting time across several regions?', a: 'Look for overlap in normal working hours. Europe and India overlap comfortably; US West and India barely overlap at all. Where three widely separated regions are involved there is no good hour, so rotating which region takes the awkward slot is the fairest approach.' },
        { q: 'Why is it a different day in some cities?', a: 'Because the world spans more than 24 hours of offsets once daylight saving is included. Friday evening in Los Angeles is already Saturday afternoon in Sydney, which is a common source of scheduling confusion.' },
        { q: 'Is the time accurate?', a: 'It is as accurate as your device clock, which is normally synchronised automatically with a network time server. If a clock looks wrong, the device time or time zone setting is almost always the cause.' },
        { q: 'What is UTC and how does it relate to GMT?', a: 'UTC is the modern reference standard against which all zones are defined, maintained by atomic clocks. GMT is a time zone that happens to align with UTC in winter. For everyday purposes they are interchangeable, but UTC is the correct technical term.' },
      ],
      related: R('tz', 'unix', 'count', 'bdays', 'date', 'age', 'pomo', 'todo'),
    },

    /* ================================================== QR CODE ========== */
    {
      file: 'generators/qr-code.html',
      name: 'QR Code Generator',
      title: 'QR Code Generator - URLs, WiFi, vCards, Free | CalcHub',
      ogTitle: 'QR Code Generator - URLs, WiFi, vCards',
      description: 'Free QR code generator for links, text, WiFi credentials and contact cards. Download as PNG, unlimited and with no tracking or expiry.',
      keywords: 'QR code generator, free QR code, WiFi QR code, vCard QR code, QR code maker, create QR code',
      features: 'URL, text, WiFi and vCard formats, PNG download, no expiry or tracking',
      howto: [
        { name: 'Choose the content type', text: 'A link, plain text, WiFi credentials or a contact card.' },
        { name: 'Enter the details', text: 'Fill in the fields for that type.' },
        { name: 'Download the code', text: 'Save the QR code as a PNG image.' },
      ],
      body: [
        { h2: 'How QR codes work', id: 'what' },
        { lead: 'A QR code is a two-dimensional barcode that stores data as a grid of black and white squares. Unlike a traditional barcode, which only encodes along one axis, a QR code holds information in both directions - which is why it can carry thousands of characters in a small square.' },
        { p: 'The three large squares in the corners are position markers, letting a scanner find and orient the code from any angle. That is why a QR code works upside down or at a slant.' },

        { takeaways: [
          'QR codes are static images - the data is in the pattern itself.',
          'Error correction lets a code work even when partly damaged or obscured.',
          'A shorter URL produces a simpler, more reliable code.',
          'Codes generated here contain no tracking and never expire.',
          'Always test a code with a real phone before printing it.',
        ] },

        { h2: 'What you can encode', id: 'types' },
        { table: {
          head: ['Type', 'Format', 'What happens on scan'],
          rows: [
            ['URL', 'https://example.com', 'Opens the link'],
            ['Plain text', 'Any text', 'Displays the text'],
            ['WiFi', 'WIFI:S:name;T:WPA;P:password;;', 'Offers to join the network'],
            ['Contact', 'vCard or MECARD format', 'Offers to save the contact'],
            ['Email', 'mailto:someone@example.com', 'Opens a new email'],
            ['Phone', 'tel:+441234567890', 'Starts a call'],
            ['SMS', 'sms:+441234567890', 'Opens a message'],
            ['Location', 'geo:51.5074,-0.1278', 'Opens a map'],
          ],
        } },
        { callout: '<strong>The WiFi QR code is the most underused of these.</strong> Encoding your guest network credentials means visitors join by pointing a camera at a card on the wall, with no password to read out or mistype. Both iOS and Android support it natively with no app required.' },

        { h2: 'Error correction', id: 'error-correction' },
        { p: 'QR codes include redundant data so they still scan when partially damaged, dirty or covered. There are four levels, and the trade-off is between resilience and capacity.' },
        { table: {
          head: ['Level', 'Recoverable damage', 'Capacity cost', 'Use for'],
          rows: [
            ['L (Low)', '~7%', 'Smallest code', 'Clean digital display'],
            ['M (Medium)', '~15%', 'Slightly larger', 'The general-purpose default'],
            ['Q (Quartile)', '~25%', 'Larger', 'Industrial or outdoor use'],
            ['H (High)', '~30%', 'Largest', 'Codes with a logo overlaid'],
          ],
          note: 'High error correction is what makes it possible to place a logo in the centre of a QR code - the covered modules fall within the recoverable margin.',
        } },

        { h2: 'Capacity', id: 'capacity' },
        { table: {
          head: ['Data type', 'Maximum characters'],
          num: [1],
          rows: [
            ['Numeric only', '7,089'],
            ['Alphanumeric', '4,296'],
            ['Binary / UTF-8', '2,953 bytes'],
            ['Kanji', '1,817'],
          ],
          note: 'These are theoretical maximums at the lowest error correction. In practice, keep the payload short - more data means a denser grid, which is harder to scan.',
        } },
        { callout: '<strong>Shorter data makes a better code.</strong> A long URL produces a dense pattern of tiny modules that needs a steady hand, good light and a decent camera. Shortening the URL first produces a visibly simpler code that scans instantly from further away. This matters enormously for print.' },

        { h2: 'Printing QR codes', id: 'printing' },
        { ol: [
          '<strong>Minimum 2 × 2 cm</strong> for close scanning; larger for anything read at a distance.',
          '<strong>A useful rule:</strong> the code should be at least one tenth of the scanning distance. A code read from 2 metres should be at least 20 cm across.',
          '<strong>Keep the quiet zone.</strong> A clear margin of at least four modules around the code is part of the specification, not decoration.',
          '<strong>Maintain contrast.</strong> Dark on light. Inverted codes fail on many scanners.',
          '<strong>Never stretch it.</strong> A QR code must stay square.',
          '<strong>Avoid glossy or curved surfaces</strong> where reflections and distortion interfere.',
          '<strong>Test the actual printed piece</strong> with several phones before the full run.',
        ] },
        { callout: '<strong>Always test before printing at volume.</strong> A QR code that fails on ten thousand printed flyers is an expensive and entirely avoidable mistake. Print one, scan it with an old phone in poor light, and only then approve the run.', warn: true },

        { h2: 'Static versus dynamic codes', id: 'static-dynamic' },
        { table: {
          head: ['', 'Static (this tool)', 'Dynamic (paid services)'],
          rows: [
            ['Data location', 'Encoded in the image', 'Points at a redirect service'],
            ['Can change the destination?', 'No', 'Yes'],
            ['Scan analytics', 'No', 'Yes'],
            ['Expires?', 'Never', 'If the subscription lapses'],
            ['Third-party dependency', 'None', 'Yes'],
            ['Cost', 'Free', 'Usually a subscription'],
          ],
          note: 'A static code works forever with no dependency on anyone. A dynamic code stops working entirely if the provider shuts down or you stop paying - which has caught out organisations with codes already printed on physical products.',
        } },
        { p: 'If you want to change the destination later without a subscription, encode a URL on a domain you control and set up your own redirect. You keep both the flexibility and the independence.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'Are these QR codes free to use commercially?', a: 'Yes. The codes are generated in your browser, contain no tracking, never expire and carry no usage restrictions. QR code technology itself is patent-free for standard use.' },
        { q: 'Do the QR codes expire?', a: 'No. These are static codes - the data is encoded directly in the image pattern, with no dependency on any service. The code will work for as long as the destination it points to exists.' },
        { q: 'What is the difference between static and dynamic QR codes?', a: 'A static code contains the data itself and works forever with no dependency. A dynamic code points at a redirect service, which allows the destination to be changed and scans to be tracked, but stops working entirely if that service ends or the subscription lapses.' },
        { q: 'How much data can a QR code hold?', a: 'Up to about 4,296 alphanumeric characters or 7,089 digits at maximum capacity. In practice you should keep the payload much shorter, because more data means a denser pattern that is harder to scan.' },
        { q: 'What is error correction in a QR code?', a: 'Redundant data allowing the code to be read even when partly damaged or covered. Four levels exist, recovering roughly 7 to 30 percent. High correction is what allows a logo to be placed in the centre of a code.' },
        { q: 'How large should a printed QR code be?', a: 'At least 2 by 2 centimetres for close scanning. A useful rule is that the code should be about one tenth of the intended scanning distance, so a poster read from 2 metres needs a code around 20 centimetres across.' },
        { q: 'Why is my QR code not scanning?', a: 'Common causes are insufficient size, missing quiet zone margin, poor contrast, a stretched non-square image, a glossy or curved surface, or too much data creating an overly dense pattern. Test on a real device before printing.' },
        { q: 'Can I put my logo in the middle of a QR code?', a: 'Yes, if you use high error correction. The covered modules then fall within the recoverable margin. Keep the logo to roughly 20 to 30 percent of the code area and always test the result before using it.' },
        { q: 'How do WiFi QR codes work?', a: 'They encode the network name, security type and password in a standard format. Both iOS and Android recognise it natively and offer to join the network, so guests connect without typing a password. No app is required.' },
      ],
      related: R('bizname', 'name', 'decide', 'quote', 'utm', 'slug', 'rand', 'lorem'),
    },

    /* ================================================== BUSINESS NAME ==== */
    {
      file: 'generators/business-name.html',
      name: 'Business Name Generator',
      title: 'Business Name Generator - Brandable Name Ideas | CalcHub',
      ogTitle: 'Business Name Generator - Name Ideas',
      description: 'Free business name generator. Combine your keyword with industry patterns to produce brandable name ideas, plus a checklist before you commit.',
      keywords: 'business name generator, company name ideas, brand name generator, startup name, business naming',
      features: 'Keyword-based generation, industry patterns, naming checklist',
      howto: [
        { name: 'Enter a keyword', text: 'Something central to what your business does.' },
        { name: 'Pick your industry', text: 'This shapes the patterns used.' },
        { name: 'Generate ideas', text: 'Use the output as a starting point, then check availability.' },
      ],
      body: [
        { h2: 'Using a name generator well', id: 'what' },
        { lead: 'A generator will not hand you the perfect name. What it does is break you out of the loop of circling the same three ideas, by producing combinations you would not have thought of. Treat the output as raw material.' },
        { p: 'The value is in volume and surprise. Generate a hundred, discard ninety-five without hesitation, and see whether any of the remainder suggests a direction worth developing.' },

        { takeaways: [
          'Generators produce starting points, not finished names.',
          'Check trademark and domain availability before committing to anything.',
          'Say it aloud - a name lives in conversation as much as in writing.',
          'Avoid names that constrain you to your first product or first city.',
          'A mediocre name executed well beats a brilliant name that is taken.',
        ] },

        { h2: 'Naming approaches', id: 'approaches' },
        { table: {
          head: ['Type', 'Examples', 'Strength', 'Weakness'],
          rows: [
            ['Descriptive', 'General Motors, Pizza Hut', 'Instantly clear', 'Hard to trademark; limits expansion'],
            ['Suggestive', 'Netflix, Salesforce', 'Hints at the benefit', 'Requires some explanation'],
            ['Abstract', 'Kodak, Xerox', 'Highly protectable and distinctive', 'Meaningless until you build meaning'],
            ['Founder', 'Ford, Disney', 'Personal and authentic', 'Ties the brand to a person'],
            ['Compound', 'Facebook, YouTube', 'Memorable and often available', 'Can sound dated'],
            ['Metaphor', 'Amazon, Oracle', 'Rich associations', 'May not obviously connect'],
            ['Invented', 'Google, Spotify', 'Completely ownable', 'Zero initial recognition'],
          ],
          note: 'Descriptive names are easiest to understand and hardest to own. Abstract names are the reverse. Most successful modern brands sit somewhere in between.',
        } },

        { h2: 'What makes a name work', id: 'criteria' },
        { ol: [
          '<strong>Say it out loud.</strong> If you have to spell it every time you say it on the phone, that friction never goes away.',
          '<strong>Keep it short.</strong> One or two syllables is ideal; three is workable.',
          '<strong>Make it spellable from hearing it.</strong> Deliberate misspellings were fashionable and are now mostly a liability.',
          '<strong>Check it does not limit you.</strong> A city or product in the name becomes a problem the moment you expand.',
          '<strong>Check other languages.</strong> Plenty of brands have discovered an unfortunate meaning elsewhere after launch.',
          '<strong>Make sure it is distinctive in your category.</strong> If it blends in with three competitors, it is doing no work.',
        ] },
        { callout: '<strong>The radio test.</strong> Say the name to someone over the phone and ask them to type it into a browser. If they get it right first time, the name passes. If they need it spelled out, every customer for the life of the business will need it spelled out too.' },

        { h2: 'Before you commit', id: 'checklist' },
        { table: {
          head: ['Check', 'Where', 'Why it matters'],
          rows: [
            ['Trademark search', 'National IP office database', 'An existing mark can force a rebrand'],
            ['Company register', 'Companies House or equivalent', 'You may not be able to register the name'],
            ['Domain availability', 'Any registrar', 'The .com is worth real money'],
            ['Social handles', 'Each platform', 'Consistency across channels matters'],
            ['Search results', 'Google', 'Check what else already ranks for it'],
            ['Other languages', 'Native speakers', 'Avoid an unfortunate meaning'],
            ['Slang and urban usage', 'Informal dictionaries', 'Worth thirty seconds of checking'],
          ],
        } },
        { callout: '<strong>Trademark clearance is the check people skip and later regret.</strong> Registering a company name and buying a domain does not give you the right to use a name someone else has trademarked in your class. Discovering this after building brand recognition is expensive - it means a rebrand, new signage, lost search authority and often a legal bill. A basic search costs nothing; a professional clearance search costs far less than a forced rebrand.', warn: true },

        { h2: 'Domain names in practice', id: 'domains' },
        { ul: [
          '<strong>The .com is still the default assumption</strong> for most people typing a name from memory.',
          '<strong>Alternative extensions are genuinely accepted now</strong> - .io, .co, .app and country domains all work well in the right context.',
          '<strong>Avoid hyphens and numbers.</strong> They cause endless "is that with a dash?" conversations.',
          '<strong>Shorter is better,</strong> both for memory and for typing on a phone.',
          '<strong>Consider a modifier</strong> - getname.com or nameapp.com - if the exact match is taken and unaffordable.',
          '<strong>Buy the obvious misspellings</strong> if they are cheap and redirect them.',
        ] },

        { h2: 'Names that age badly', id: 'pitfalls' },
        { ul: [
          '<strong>Deliberate misspellings.</strong> They date quickly and create permanent spelling friction.',
          '<strong>Trend suffixes.</strong> Whatever is fashionable now will sound like a specific year forever.',
          '<strong>Geographic constraints.</strong> A city name becomes a limitation the moment you expand.',
          '<strong>Product constraints.</strong> Naming after your first product is awkward when it is no longer your main one.',
          '<strong>Technology references</strong> tied to a platform that may not last.',
          '<strong>Names too close to a competitor,</strong> which invites both legal trouble and confusion.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How do I choose a business name?', a: 'Generate a large number of candidates, shortlist the ones that pass the radio test, then check trademark, company register, domain and social availability before committing. The availability checks matter more than most people expect.' },
        { q: 'Should my business name describe what I do?', a: 'It is a trade-off. Descriptive names are instantly clear but hard to trademark and constraining if you expand. Abstract names are fully ownable but mean nothing until you build the association. Most modern brands sit somewhere between the two.' },
        { q: 'Do I need the .com domain?', a: 'It is still the default assumption when people type a name from memory, so it carries real value. Alternative extensions such as .io, .co and .app are genuinely accepted now, particularly in technology. A modifier like get- or -app is a common compromise.' },
        { q: 'How do I check whether a name is available?', a: 'Search your national trademark database, the company register, domain registrars and each social platform, and run a plain search engine query to see what already ranks. The trademark check is the one people skip and later regret.' },
        { q: 'Can I use a name someone else has trademarked?', a: 'Not in the same class of goods or services. Registering a company name or buying a domain gives you no protection against an existing trademark holder. Discovering the conflict after building recognition means a forced rebrand and often a legal bill.' },
        { q: 'What is the radio test?', a: 'Say the name to someone over the phone and ask them to type it into a browser. If they get it right first time, the name passes. If they need it spelled out, so will every customer for the life of the business.' },
        { q: 'Should I use a made-up word?', a: 'It gives you complete ownership and easy trademark and domain availability, at the cost of meaning nothing at first. It works when you can afford to build the association, which is a genuine marketing cost rather than a free choice.' },
        { q: 'How long should a business name be?', a: 'One or two syllables is ideal and three is workable. Short names are easier to remember, type, fit into a logo and say aloud. Very few long names survive without being shortened by customers anyway.' },
      ],
      related: R('name', 'qr', 'decide', 'quote', 'slug', 'lorem', 'rand', 'utm'),
    },

    /* ================================================== RANDOM NAME ====== */
    {
      file: 'generators/random-name.html',
      name: 'Random Name Generator',
      title: 'Random Name Generator - Test Data &amp; Characters | CalcHub',
      ogTitle: 'Random Name Generator - Test Data &amp; Characters',
      description: 'Free random name generator for test data, characters and placeholder content. Generate first and last names in bulk, filtered by gender.',
      keywords: 'random name generator, fake name generator, test data names, character name generator, placeholder names',
      features: 'First and last names, gender filtering, bulk generation',
      howto: [
        { name: 'Choose a filter', text: 'Select gender if you need one.' },
        { name: 'Set how many', text: 'Generate one name or a batch.' },
        { name: 'Copy the results', text: 'Use them as test data or character names.' },
      ],
      body: [
        { h2: 'What random names are for', id: 'what' },
        { lead: 'Realistic placeholder names are surprisingly useful. Testing with "Test User 1" through "Test User 50" hides problems that only appear with real-looking data - names that are too long for a column, names with apostrophes that break a query, names that sort unexpectedly.' },

        { takeaways: [
          'Realistic test data reveals layout and encoding bugs that placeholder strings hide.',
          'Never use real customer names in test or demo environments.',
          'Deliberately test awkward names - long, hyphenated, single-word, non-Latin.',
          'Most assumptions programmers make about names are wrong.',
          'Generated names may coincidentally match real people, so use them carefully.',
        ] },

        { h2: 'Where they are useful', id: 'uses' },
        { ul: [
          '<strong>Populating a test database</strong> with something that looks like production.',
          '<strong>UI mockups and design reviews,</strong> where "Lorem Ipsum" in a name field looks obviously fake.',
          '<strong>Demo environments</strong> shown to prospective customers.',
          '<strong>Character names</strong> for fiction, games and tabletop campaigns.',
          '<strong>Anonymising a dataset</strong> by replacing real names consistently.',
          '<strong>QA test cases</strong> for validation, sorting and display.',
        ] },
        { callout: '<strong>Never populate a staging environment with real customer data.</strong> It is a data protection breach in most jurisdictions regardless of intent, staging systems are almost always less well secured than production, and the data tends to end up in developer laptops, screenshots and logs. Generated names cost nothing and remove the entire problem.', warn: true },

        { h2: 'Things programmers believe about names that are wrong', id: 'falsehoods' },
        { p: 'This is a well-known list in software engineering, and almost every entry has caused a real production bug somewhere.' },
        { table: {
          head: ['Assumption', 'Reality'],
          rows: [
            ['People have a first and last name', 'Many cultures use one name, or three, or more'],
            ['Names use Latin characters', 'Most of the world does not'],
            ['Names have no punctuation', "O'Brien, Jean-Luc, D'Angelo"],
            ['Names fit in 50 characters', 'Some are considerably longer'],
            ['Names do not change', 'Marriage, transition, legal change'],
            ['Given name comes first', 'In much of East Asia the family name does'],
            ['Names have consistent capitalisation', 'van der Berg, de la Cruz, McDonald'],
            ['Two people cannot share a name', 'Extremely common'],
          ],
          note: 'The practical conclusion: store a single flexible name field where you can, allow generous length, accept Unicode, and never validate names against a restrictive pattern.',
        } },

        { h2: 'Test cases worth including', id: 'testing' },
        { table: {
          head: ['Test case', 'Example', 'What it checks'],
          rows: [
            ['Very long name', 'A 60-character full name', 'Column widths and truncation'],
            ['Single name', 'Prince', 'Required-field assumptions'],
            ['Apostrophe', "O'Brien", 'SQL escaping and encoding'],
            ['Hyphen', 'Jean-Luc Picard', 'Word splitting logic'],
            ['Accented characters', 'Zoë Müller', 'UTF-8 handling'],
            ['Non-Latin script', '李伟, محمد', 'Encoding, fonts and text direction'],
            ['Lowercase particle', 'Ludwig van Beethoven', 'Capitalisation and sorting'],
            ['Very short name', 'Li', 'Minimum length validation'],
          ],
          note: 'A test suite containing only ASCII names of ordinary length gives false confidence. These cases catch real bugs.',
        } },

        { h2: 'Validating names in software', id: 'validation' },
        { ul: [
          '<strong>Do not require both a first and last name.</strong> Plenty of people have one.',
          '<strong>Do not restrict to letters only.</strong> Apostrophes, hyphens and spaces are all legitimate.',
          '<strong>Allow generous length</strong> - 100 characters or more per field.',
          '<strong>Accept Unicode</strong> and store as UTF-8 throughout.',
          '<strong>Do not auto-capitalise.</strong> It mangles van der Berg and McDonald.',
          '<strong>Consider one field</strong> rather than separate given and family fields, unless you genuinely need them apart.',
          '<strong>Ask for a preferred display name</strong> separately from a legal name where the distinction matters.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What are random names useful for?', a: 'Populating test databases, filling UI mockups, building demo environments, naming fictional characters and anonymising datasets. Realistic names reveal layout and encoding bugs that placeholder strings like "Test User 1" hide entirely.' },
        { q: 'Are these real people?', a: 'The names are assembled from common first and last name lists, so a generated combination may coincidentally match a real person. Treat them as placeholder data rather than as guaranteed-fictional identities, and avoid using them in a context that could imply something about a real individual.' },
        { q: 'Can I use these for test data?', a: 'Yes, and you should. Using generated names rather than real customer data in test and staging environments avoids a data protection breach, and realistic-looking names catch bugs that sequential placeholders do not.' },
        { q: 'Why should I not use real customer data in testing?', a: 'Because it is a data protection breach in most jurisdictions regardless of intent. Staging systems are typically less well secured than production, and copied data spreads into developer laptops, screenshots and logs where it should never be.' },
        { q: 'What name test cases should I include?', a: 'A very long name, a single-word name, one with an apostrophe, one with a hyphen, one with accented characters, one in a non-Latin script, and one with a lowercase particle such as "van der". Each catches a distinct class of bug.' },
        { q: 'How should I validate names in a form?', a: 'As little as possible. Do not require both given and family names, do not restrict to letters, allow at least 100 characters, accept Unicode, and never auto-capitalise. Almost every restrictive name validation rule excludes somebody legitimate.' },
        { q: 'Should I use separate first and last name fields?', a: 'Only if you genuinely need them apart, for example to address someone by given name. A single full-name field accommodates the enormous variety of naming conventions worldwide far better, and asking for a preferred display name separately handles most remaining cases.' },
        { q: 'Are the generated names stored anywhere?', a: 'No. Generation happens entirely in your browser and nothing is recorded. Refreshing the page discards everything.' },
      ],
      related: R('bizname', 'rand', 'lorem', 'qr', 'decide', 'quote', 'slug', 'todo'),
    },

    /* ================================================== DECISION ========= */
    {
      file: 'generators/decision-maker.html',
      name: 'Decision Maker',
      title: 'Decision Maker - Pick Randomly Between Options | CalcHub',
      ogTitle: 'Decision Maker - Pick Randomly',
      description: 'Free random decision maker. Enter your options and let it choose fairly - useful for genuinely equivalent choices and for revealing what you want.',
      keywords: 'decision maker, random picker, choice generator, decide for me, random chooser, wheel of decision',
      features: 'Any number of options, fair random selection, instant result',
      howto: [
        { name: 'Enter your options', text: 'List everything you are choosing between.' },
        { name: 'Pick one', text: 'The tool selects at random, with every option equally likely.' },
        { name: 'Notice your reaction', text: 'How you feel about the result is often more informative than the result.' },
      ],
      body: [
        { h2: 'When randomness is the right tool', id: 'what' },
        { lead: 'A random choice is genuinely appropriate more often than people assume. When options are close to equivalent, the time spent deliberating costs more than any difference between them, and picking at random is the efficient answer.' },
        { p: 'It is also useful in a second, less obvious way: your reaction to the result tells you what you actually wanted. Feeling a flicker of disappointment when the coin lands is more informative than another hour of weighing pros and cons.' },

        { takeaways: [
          'Random choice suits genuinely equivalent options.',
          'Your reaction to the result reveals your actual preference.',
          'Decision fatigue is real - deliberating over small choices costs mental energy.',
          'Never randomise decisions that are significant, irreversible or affect others.',
          'For weighted decisions, use a structured method rather than chance.',
        ] },

        { h2: 'Good and bad uses', id: 'when' },
        { table: {
          head: ['Suitable for random choice', 'Not suitable'],
          rows: [
            ['Where to eat tonight', 'Which job offer to accept'],
            ['Which film to watch', 'Whether to move city'],
            ['Which task to start first', 'Medical decisions'],
            ['Which of three good names to use', 'Financial commitments'],
            ['Who goes first in a game', 'Anything affecting other people'],
            ['Breaking a genuine deadlock', 'Anything you cannot undo'],
          ],
          note: 'The dividing line is reversibility and stakes. If the choice is cheap to undo and the options are close, randomise. If it is neither, do the work.',
        } },
        { callout: '<strong>The coin flip trick.</strong> Assign your two options to heads and tails, flip, and pay attention to your immediate reaction before you look at what you are supposed to do. Relief means you wanted that one. Disappointment means you wanted the other. The coin has not decided anything - it has surfaced a preference you already held.' },

        { h2: 'Decision fatigue', id: 'fatigue' },
        { p: 'The capacity to make good decisions appears to degrade over the course of a day. The more choices you make, the worse the later ones tend to be - which is the reasoning behind people who wear the same thing every day, or eat the same breakfast.' },
        { ul: [
          '<strong>Automate small recurring decisions</strong> so they stop consuming attention.',
          '<strong>Make important decisions early,</strong> before the day has drained you.',
          '<strong>Set a time limit</strong> proportional to what is at stake.',
          '<strong>Randomise genuine ties</strong> rather than continuing to deliberate.',
          '<strong>Reduce the option set</strong> before choosing - more options make choosing harder, not better.',
        ] },
        { callout: '<strong>More choice makes people less satisfied.</strong> Research on the paradox of choice consistently finds that a larger option set increases the time taken to decide, lowers confidence in the decision made, and raises the chance of regret afterwards. Narrowing to three or four candidates before choosing is a genuine improvement, not a compromise.' },

        { h2: 'Methods for decisions that matter', id: 'better-methods' },
        { table: {
          head: ['Method', 'How it works', 'Best for'],
          rows: [
            ['Weighted pros and cons', 'Score each factor by importance', 'Comparing two clear options'],
            ['Decision matrix', 'Score every option against every criterion', 'Several options, several factors'],
            ['10/10/10', 'How will I feel in 10 minutes, months, years?', 'Cutting through short-term emotion'],
            ['Regret minimisation', 'Which choice would I regret not taking?', 'Life-changing decisions'],
            ['Reversibility test', 'Is this a one-way door or a two-way door?', 'Deciding how much analysis is warranted'],
            ['Set a deadline', 'Decide by a fixed date with the information available', 'Escaping analysis paralysis'],
          ],
        } },
        { p: 'The reversibility test deserves particular attention. Decisions you can undo cheaply deserve speed; decisions you cannot deserve care. Most people invert this - agonising over reversible choices and rushing irreversible ones. The <a href="../productivity/pros-cons.html">pros and cons tool</a> handles the weighted comparison case.' },

        { h2: 'Is this actually random?', id: 'randomness' },
        { p: 'Yes. Every option has an equal probability of being selected, using the browser\'s random number generator. There is no weighting, no history and no memory between selections.' },
        { ul: [
          '<strong>Repeats are normal.</strong> With three options, the same one appearing twice in a row happens about a third of the time.',
          '<strong>There is no "due" option.</strong> Each selection is independent of every previous one.',
          '<strong>Re-rolling until you like the answer</strong> is not using a random tool - though noticing that you want to re-roll is itself useful information.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'When should I use a random decision maker?', a: 'When the options are genuinely close in value and the choice is cheap to reverse - where to eat, which film to watch, which task to start. In those cases the time spent deliberating costs more than any difference between the options.' },
        { q: 'Is it a bad idea to make decisions randomly?', a: 'For significant, irreversible decisions or anything affecting other people, yes. For small reversible ones, it is efficient and preserves mental energy for choices that actually matter. The dividing line is stakes and reversibility.' },
        { q: 'What is the coin flip trick?', a: 'Assign your options to heads and tails, flip, and notice your immediate reaction before acting. Relief means you wanted that outcome; disappointment means you wanted the other. The coin surfaces a preference you already held rather than deciding anything.' },
        { q: 'Is the selection genuinely random?', a: 'Yes. Every option has an equal chance, using the browser\'s random number generator, with no weighting and no memory between selections. Repeats are normal - with three options the same one appears twice in a row about a third of the time.' },
        { q: 'What is decision fatigue?', a: 'The observed decline in decision quality over the course of a day as the number of choices accumulates. It is why some people deliberately eliminate small recurring choices, and why important decisions are better made early.' },
        { q: 'Does having more options help?', a: 'Usually not. Research on the paradox of choice finds that larger option sets increase deliberation time, reduce confidence in the decision and raise the chance of regret. Narrowing to three or four candidates before choosing genuinely improves the outcome.' },
        { q: 'What should I use instead for important decisions?', a: 'A weighted pros and cons list or a decision matrix for comparing options against several criteria, the 10/10/10 method to cut through short-term emotion, and the reversibility test to judge how much analysis is warranted in the first place.' },
        { q: 'Can I re-roll if I do not like the result?', a: 'You can, but then you are not really using a random tool. That said, noticing that you want to re-roll is genuinely useful - it tells you that you have a preference after all, which is the answer you were looking for.' },
      ],
      related: R('pros', 'rand', 'quote', 'todo', 'qr', 'bizname', 'name', 'pomo'),
    },

    /* ================================================== QUOTE ============ */
    {
      file: 'generators/quote-generator.html',
      name: 'Random Quote Generator',
      title: 'Random Quote Generator - Inspiration &amp; Wisdom | CalcHub',
      ogTitle: 'Random Quote Generator',
      description: 'Free random quote generator with inspirational, motivational and famous quotes. Filter by category and copy any quote instantly.',
      keywords: 'random quote generator, inspirational quotes, motivational quotes, famous quotes, quote of the day',
      features: 'Category filtering, instant copying, no repetition within a session',
      howto: [
        { name: 'Choose a category', text: 'Filter by theme if you want something specific.' },
        { name: 'Generate a quote', text: 'A quote and its attribution appear.' },
        { name: 'Copy it', text: 'Copy the quote with attribution in one click.' },
      ],
      body: [
        { h2: 'Why quotations endure', id: 'what' },
        { lead: 'A good quotation compresses an idea into a form you can carry around. It is not an argument and it is not evidence - it is a well-made handle for a thought, which is a genuinely useful thing to have.' },
        { p: 'They are used for a wide range of purposes: opening a presentation, framing an essay, setting a tone in a newsletter, or simply as a prompt for reflection.' },

        { takeaways: [
          'Verify attribution before publishing - misattribution is extremely widespread.',
          'A quotation supports a point; it does not prove one.',
          'One well-chosen quotation beats several.',
          'Quote accurately, including any ellipses where you have cut text.',
          'Very short quotations are generally fine to use; long extracts may need permission.',
        ] },

        { h2: 'The misattribution problem', id: 'misattribution' },
        { p: 'A very large proportion of quotations circulating online are misattributed, altered, or entirely invented. A few names attract quotations they never said, because attaching a famous name lends authority.' },
        { table: {
          head: ['Commonly attributed to', 'Reality'],
          rows: [
            ['Einstein', 'Attracts vast numbers of invented quotations, especially about creativity and insanity'],
            ['Mark Twain', 'Similarly a magnet for unattributed witticisms'],
            ['Gandhi', '"Be the change" is a paraphrase, not a direct quotation'],
            ['Churchill', 'Credited with many remarks that predate him or belong to others'],
            ['Marilyn Monroe', 'Attributed a great deal she never said'],
            ['Buddha, Confucius, Aristotle', 'Frequently used as generic labels for anonymous aphorisms'],
          ],
          note: 'There is a recognised pattern here - a witty or profound line drifts towards the most famous plausible speaker over time.',
        } },
        { callout: '<strong>Check before you publish.</strong> Misattributing a quotation in a presentation or article is a small credibility cost that is entirely avoidable. Quote Investigator and Wikiquote both trace origins carefully, and thirty seconds of checking is usually enough. If you cannot verify it, either drop it or write "attributed to".', warn: true },

        { h2: 'Using quotations well', id: 'usage' },
        { ol: [
          '<strong>Use them sparingly.</strong> A talk built on quotations says more about other people\'s thinking than your own.',
          '<strong>Explain why it matters.</strong> A quotation dropped in without comment does no work.',
          '<strong>Choose relevance over fame.</strong> An apt line from someone unknown beats a famous one that nearly fits.',
          '<strong>Quote exactly,</strong> marking any omission with an ellipsis.',
          '<strong>Attribute properly,</strong> including the source where you can.',
          '<strong>Consider the speaker\'s full record.</strong> A quotation carries its author with it.',
        ] },

        { h2: 'Copyright, briefly', id: 'copyright' },
        { ul: [
          '<strong>Short quotations with attribution</strong> generally fall under fair use or fair dealing for commentary, criticism, teaching and reporting.',
          '<strong>Long extracts,</strong> particularly of song lyrics or poetry, frequently require permission - lyrics are policed unusually strictly.',
          '<strong>Commercial use raises the bar.</strong> Putting a quotation on merchandise is a different matter from citing it in an essay.',
          '<strong>Public domain works</strong> can be quoted freely, though the term varies by country.',
          '<strong>Attribution is not a substitute for permission</strong> where permission is required.',
        ] },
        { p: 'This is general information rather than legal advice. For commercial use of substantial extracts, take proper advice.' },

        { h2: 'Where quotations work', id: 'uses' },
        { ul: [
          '<strong>Opening a presentation,</strong> to set a frame before your own argument.',
          '<strong>Section epigraphs</strong> in longer written work.',
          '<strong>Newsletters and internal communications,</strong> where a line can set a tone.',
          '<strong>Teaching,</strong> as a prompt for discussion.',
          '<strong>Personal reflection</strong> - a journal prompt or a note on a wall.',
          '<strong>Social media,</strong> though the format is saturated and a genuinely apt choice stands out more than a familiar one.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'Are these quotes verified?', a: 'Attributions are drawn from commonly cited sources, but misattribution is widespread across every quotation collection. If you are publishing a quotation, verify it independently - Quote Investigator and Wikiquote both trace origins carefully.' },
        { q: 'Why are so many quotes misattributed?', a: 'Because a witty or profound line tends to drift towards the most famous plausible speaker over time. Einstein, Mark Twain and Churchill attract enormous numbers of remarks they never made, precisely because their names lend the line authority.' },
        { q: 'Can I use these quotes commercially?', a: 'Short quotations with attribution generally fall under fair use or fair dealing, but commercial use raises the bar, and lyrics and poetry are policed unusually strictly. For merchandise or substantial extracts, take proper legal advice.' },
        { q: 'How should I attribute a quotation?', a: 'Name the speaker or author and, where you can, the source work and date. If the attribution is uncertain, write "attributed to" rather than stating it as fact. Mark any text you have omitted with an ellipsis.' },
        { q: 'How many quotations should I use in a presentation?', a: 'One or two at most. A talk built on quotations demonstrates other people\'s thinking rather than your own, and each additional quotation dilutes the impact of the others. Choose one that genuinely earns its place.' },
        { q: 'What if I cannot verify a quotation?', a: 'Either drop it or present it as attributed rather than confirmed. Publishing a misattributed quotation is a small but entirely avoidable credibility cost, and the check usually takes under a minute.' },
        { q: 'Do quotations prove anything?', a: 'No. A quotation is a well-expressed opinion, not evidence. It can illustrate or frame a point memorably, but treating a famous person\'s assertion as proof is an appeal to authority rather than an argument.' },
        { q: 'Can I use quotations in the public domain freely?', a: 'Generally yes, though the term of copyright varies by country - commonly the author\'s life plus 70 years, but not universally. Older works are usually safe, but verify for the jurisdiction you are publishing in.' },
      ],
      related: R('decide', 'name', 'bizname', 'lorem', 'todo', 'pros', 'qr', 'rand'),
    },

    /* ================================================== POMODORO ========= */
    {
      file: 'productivity/pomodoro-timer.html',
      name: 'Pomodoro Timer',
      title: 'Pomodoro Timer - 25 Minute Focus Sessions | CalcHub',
      ogTitle: 'Pomodoro Timer - 25 Minute Focus Sessions',
      description: 'Free online Pomodoro timer with 25-minute focus sessions and 5-minute breaks. Browser notifications, no signup, works in any tab.',
      keywords: 'pomodoro timer, focus timer, 25 minute timer, productivity timer, work timer, study timer',
      features: '25-minute sessions, short and long breaks, browser notifications',
      howto: [
        { name: 'Pick one task', text: 'Decide what you will work on for this session.' },
        { name: 'Start the timer', text: 'Work on that task only until it rings.' },
        { name: 'Take the break', text: 'Step away for five minutes - the break is part of the method.' },
        { name: 'Repeat', text: 'After four sessions, take a longer break of 15 to 30 minutes.' },
      ],
      body: [
        { h2: 'What the Pomodoro Technique is', id: 'what' },
        { lead: 'The Pomodoro Technique is a time management method developed by Francesco Cirillo in the late 1980s. You work in focused 25-minute intervals separated by short breaks, taking a longer break after every fourth interval. It is named after the tomato-shaped kitchen timer Cirillo used as a student.' },
        { p: 'The method is deliberately simple, and its effectiveness comes from constraints rather than complexity. A 25-minute commitment is short enough that starting feels easy, and the fixed end point makes it much easier to resist interruption.' },

        { takeaways: [
          'Work 25 minutes, break 5; after four rounds, break 15-30.',
          'One pomodoro is indivisible - if it is interrupted, it does not count.',
          'The break is part of the method, not an optional extra.',
          'Adjust the intervals to suit your work; 25 minutes is a starting point.',
          'Its main benefit for many people is making it easy to start.',
        ] },

        { h2: 'The cycle', id: 'cycle' },
        { table: {
          head: ['Phase', 'Duration', 'What to do'],
          rows: [
            ['Focus', '25 minutes', 'One task, no interruptions'],
            ['Short break', '5 minutes', 'Stand up, look away from the screen'],
            ['Focus', '25 minutes', 'Continue or start the next task'],
            ['Short break', '5 minutes', ''],
            ['(Repeat to four focus blocks)', '', ''],
            ['Long break', '15-30 minutes', 'Step away properly'],
          ],
          note: 'Four pomodoros plus breaks is roughly two hours. Most people manage between six and twelve genuinely focused pomodoros in a working day, which is a more honest measure of capacity than hours at a desk.',
        } },

        { h2: 'Why it works', id: 'why' },
        { ul: [
          '<strong>It lowers the barrier to starting.</strong> Committing to 25 minutes is far easier than committing to a task of unknown length, and starting is usually the hard part.',
          '<strong>It creates a defensible boundary.</strong> "I am in a focus block until 3:20" is a concrete thing to tell yourself and others.',
          '<strong>It makes time visible.</strong> Estimating in pomodoros forces a realistic view of how long work actually takes.',
          '<strong>It builds in recovery.</strong> Sustained attention degrades without breaks, and most people do not take them without prompting.',
          '<strong>It interrupts rumination.</strong> A fixed stopping point stops you circling the same paragraph for an hour.',
        ] },
        { callout: '<strong>The rule that makes it work: a pomodoro is indivisible.</strong> If you break focus to check a message, the pomodoro is void - you stop the timer and start again. This sounds harsh and is the entire point. It converts "I will just quickly check this" from a free action into one with a visible cost.' },

        { h2: 'Handling interruptions', id: 'interruptions' },
        { p: 'Cirillo distinguishes two kinds, and handles both the same way:' },
        { ul: [
          '<strong>Internal interruptions</strong> - a thought about something else. Write it on a list and return to the task. The list is dealt with later.',
          '<strong>External interruptions</strong> - a colleague, a call, a notification. Acknowledge, defer, and return. Where deferral is impossible, the pomodoro is void.',
        ] },
        { p: 'Keeping a written capture list beside you is what makes this practical. Most intrusive thoughts persist because you are afraid of forgetting them; writing them down releases the loop.' },

        { h2: 'Adjusting the intervals', id: 'variations' },
        { table: {
          head: ['Pattern', 'Suits'],
          rows: [
            ['25 / 5', 'The standard; good for varied or administrative work'],
            ['50 / 10', 'Deep work such as writing or programming'],
            ['90 / 20', 'Matching natural ultradian rhythms'],
            ['15 / 5', 'When focus is difficult, or for restarting a stalled task'],
            ['52 / 17', 'Popularised by a productivity study of high performers'],
          ],
          note: 'There is nothing sacred about 25 minutes. Cirillo chose it because it suited him. The right interval is the longest one you can sustain without your attention degrading.',
        } },
        { callout: '<strong>For deep work, 25 minutes can be too short.</strong> Tasks requiring you to load a lot of context - debugging, writing, complex analysis - have a warm-up cost, and a break at 25 minutes can discard it. Longer blocks of 50 or 90 minutes often work better for that kind of work, while shorter ones suit fragmented or administrative tasks.' },

        { h2: 'Common mistakes', id: 'mistakes' },
        { ul: [
          '<strong>Skipping breaks</strong> because you are in flow. Occasionally justified; habitually it defeats the method entirely.',
          '<strong>Spending the break on a screen.</strong> Scrolling is not recovery. Stand up and look at something more than six metres away.',
          '<strong>Starting without deciding what you will do.</strong> A pomodoro spent working out what to work on is a wasted pomodoro.',
          '<strong>Multitasking within a block,</strong> which discards the entire benefit.',
          '<strong>Treating the count as a target.</strong> The number of pomodoros is a measurement, not a score.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is the Pomodoro Technique?', a: 'A time management method developed by Francesco Cirillo in the late 1980s. You work in focused 25-minute intervals separated by 5-minute breaks, with a longer 15 to 30 minute break after every fourth interval.' },
        { q: 'Why 25 minutes?', a: 'There is nothing special about the number - Cirillo chose it because it suited him as a student. It is long enough to make real progress and short enough that starting feels easy. Adjust it to whatever length you can sustain without your attention degrading.' },
        { q: 'What if I am interrupted during a pomodoro?', a: 'Strictly, the pomodoro is void and you start again. That rule sounds harsh and is the point - it gives "I will just quickly check this" a visible cost. For unavoidable interruptions, note where you were and restart the timer.' },
        { q: 'Should I skip the break if I am in flow?', a: 'Occasionally yes; habitually no. Breaking a genuine flow state can be counterproductive, but skipping breaks as a matter of routine removes the recovery that makes the method sustainable, and attention degrades measurably without it.' },
        { q: 'What should I do during the break?', a: 'Stand up, move, and look at something far away to rest your eyes. Avoid screens - scrolling social media is not recovery, and it makes returning to focus harder rather than easier.' },
        { q: 'Is 25 minutes too short for deep work?', a: 'Often, yes. Tasks with a high context-loading cost such as debugging or writing benefit from longer blocks of 50 or 90 minutes, because a break at 25 minutes can discard the warm-up. Shorter blocks suit fragmented and administrative work better.' },
        { q: 'How many pomodoros should I do in a day?', a: 'Most people manage six to twelve genuinely focused sessions. That may sound low against an eight-hour day, and it is a far more honest measure of capacity than hours at a desk. Treat it as a measurement, not a target to inflate.' },
        { q: 'Does the timer keep running if I switch tabs?', a: 'Yes. Timing is calculated from the clock rather than counted down internally, so the elapsed time stays correct even when browsers throttle background tabs. Enabling notifications means you will be alerted even when the tab is not visible.' },
      ],
      related: R('todo', 'pros', 'count', 'decide', 'bdays', 'tz', 'quote', 'clock'),
    },

    /* ================================================== TODO ============= */
    {
      file: 'productivity/todo-list.html',
      name: 'To-Do List',
      title: 'To-Do List - Simple Task List, Saved Locally | CalcHub',
      ogTitle: 'To-Do List - Simple, Saved Locally',
      description: 'Free simple to-do list that saves in your browser. No signup, no sync, no account - just a clean task list that persists between visits.',
      keywords: 'to-do list, task list, online todo, simple task manager, checklist, free todo list',
      features: 'Local browser storage, no signup, persists between visits',
      howto: [
        { name: 'Add a task', text: 'Type it and press enter.' },
        { name: 'Tick it off', text: 'Click the checkbox when it is done.' },
        { name: 'Come back later', text: 'Your list is saved in this browser and will still be here.' },
      ],
      body: [
        { h2: 'A deliberately simple task list', id: 'what' },
        { lead: 'This is a to-do list with no account, no sync and no features beyond adding, completing and deleting tasks. It saves to your browser\'s local storage, so it is still there when you come back.' },
        { p: 'The simplicity is intentional. Most task management applications accumulate projects, tags, priorities, due dates and sub-tasks until maintaining the system becomes a task in itself. For a day\'s work, a plain list is frequently better.' },

        { takeaways: [
          'Tasks are stored in this browser only - not synced, not on a server.',
          'Clearing browser data will delete the list.',
          'Write tasks as concrete next actions, not vague topics.',
          'A short list gets done; a list of forty items gets ignored.',
          'For anything shared or critical, use a proper task manager with backups.',
        ] },

        { h2: 'Where your data lives', id: 'storage' },
        { table: {
          head: ['', 'This tool', 'A cloud task app'],
          rows: [
            ['Storage location', 'Your browser only', 'A remote server'],
            ['Account required', 'No', 'Yes'],
            ['Syncs across devices', 'No', 'Yes'],
            ['Works offline', 'Yes', 'Usually'],
            ['Survives clearing browser data', 'No', 'Yes'],
            ['Anyone else can see it', 'No', 'Depends on the provider'],
          ],
        } },
        { callout: '<strong>Clearing your browser data will delete this list.</strong> It is stored in local storage, which browsers clear along with cookies and cache - and private browsing windows discard it when closed. For anything you cannot afford to lose, keep a copy elsewhere or use a task manager with server-side storage.', warn: true },

        { h2: 'Writing tasks that get done', id: 'writing' },
        { ol: [
          '<strong>Start with a verb.</strong> "Email Priya about the Q3 figures" is actionable; "Q3 figures" is not.',
          '<strong>Make it the next physical action.</strong> If you cannot picture yourself doing it, it is a project rather than a task.',
          '<strong>Break large items down.</strong> "Write the report" stalls; "Draft the report outline" starts.',
          '<strong>Keep it to one thing.</strong> A task containing "and" is two tasks.',
          '<strong>Add just enough context</strong> to act on it without thinking again.',
          '<strong>Be realistic about the day.</strong> Three to five meaningful items is a full day for most people.',
        ] },
        { callout: '<strong>The most common failure is a list of projects disguised as tasks.</strong> "Sort out the website" is not something you can sit down and do, so it sits on the list for weeks generating guilt. "List the three pages that need rewriting" is a fifteen-minute task you can actually start, and it produces the next actions for free.' },

        { h2: 'Keeping a list useful', id: 'maintenance' },
        { ul: [
          '<strong>Review it daily,</strong> ideally at the start or end of the day.',
          '<strong>Delete things you are never going to do.</strong> A task carried for two months is a decision you have already made.',
          '<strong>Separate today from someday.</strong> Mixing them makes the list feel unmanageable.',
          '<strong>Do the two-minute tasks immediately</strong> rather than writing them down.',
          '<strong>Limit the active list</strong> to what genuinely fits in the day.',
          '<strong>Keep completed items visible for a while.</strong> Seeing what you finished is more motivating than seeing only what remains.',
        ] },

        { h2: 'When to use something more capable', id: 'when-more' },
        { table: {
          head: ['Need', 'Use'],
          rows: [
            ['A day\'s tasks on one device', 'A simple list like this'],
            ['Sync across phone and laptop', 'A cloud task manager'],
            ['Shared with a team', 'A project management tool'],
            ['Deadlines and reminders', 'A calendar, or a task app with notifications'],
            ['Recurring tasks', 'A task app with repeat scheduling'],
            ['Anything with real consequences if lost', 'Anything with server-side backup'],
          ],
          note: 'Match the tool to the job. A simple list is not a lesser version of a project manager; for daily work it is frequently the better fit.',
        } },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'Where is my to-do list stored?', a: 'In your browser\'s local storage on this device only. It is not sent to any server, not synced across devices, and not visible to anyone else. It persists between visits as long as you use the same browser.' },
        { q: 'Will my list still be there tomorrow?', a: 'Yes, provided you use the same browser on the same device and do not clear your browsing data. Private browsing windows are the exception - they discard local storage when closed.' },
        { q: 'What happens if I clear my browser data?', a: 'The list is deleted. Local storage is cleared along with cookies and cache. For anything you cannot afford to lose, keep a copy elsewhere or use a task manager with server-side storage.' },
        { q: 'Can I access my list on another device?', a: 'No. Local storage is specific to one browser on one device, which is what allows the tool to work without an account. For cross-device access you need a task manager that syncs through a server.' },
        { q: 'Is my task list private?', a: 'Yes. Nothing is transmitted or stored on a server, so no one else can see it. The trade-off is that there is no backup - the privacy and the fragility come from the same design decision.' },
        { q: 'How should I write a good task?', a: 'Start with a verb and describe the next physical action. "Email Priya about the Q3 figures" is actionable; "Q3 figures" is not. If you cannot picture yourself doing it, it is a project that needs breaking down.' },
        { q: 'How many tasks should be on my list?', a: 'For a single day, three to five meaningful items is realistic for most people. A list of forty items stops being a plan and becomes a source of guilt, and it gets ignored rather than worked through.' },
        { q: 'Why do some tasks never get done?', a: 'Usually because they are projects rather than tasks. "Sort out the website" cannot be started, so it sits there for weeks. Rewriting it as a concrete fifteen-minute action such as "list the three pages that need rewriting" is what unsticks it.' },
      ],
      related: R('pomo', 'pros', 'decide', 'bdays', 'count', 'date', 'quote', 'tz'),
    },

    /* ================================================== PROS CONS ======== */
    {
      file: 'productivity/pros-cons.html',
      name: 'Pros and Cons Calculator',
      title: 'Pros and Cons List - Weighted Decision Tool | CalcHub',
      ogTitle: 'Pros and Cons List - Weighted Decision Tool',
      description: 'Free weighted pros and cons tool. Score each point by importance to see which side genuinely wins, rather than just counting items.',
      keywords: 'pros and cons list, decision matrix, weighted decision, pros cons calculator, decision making tool',
      features: 'Importance weighting, running totals, clear verdict',
      howto: [
        { name: 'List the pros', text: 'Add each argument in favour.' },
        { name: 'List the cons', text: 'Add each argument against.' },
        { name: 'Score each by importance', text: 'Weight matters more than count.' },
        { name: 'Read the totals', text: 'The weighted totals show which side actually carries more.' },
      ],
      body: [
        { h2: 'Why weighting matters', id: 'what' },
        { lead: 'A plain pros and cons list has an obvious flaw: it treats every point as equal. Five minor advantages outvote one serious drawback, even when the drawback is decisive. Weighting each point by importance fixes that, and it is the difference between a list that informs a decision and one that merely looks like it does.' },
        { p: 'The method goes back at least to Benjamin Franklin, who described in a 1772 letter writing arguments in two columns and then striking out items of roughly equal weight from each side until only one side remained. Weighted scoring is the same idea with arithmetic.' },

        { takeaways: [
          'Score each point 1-10 by importance rather than counting items.',
          'One point scoring 10 can legitimately outweigh five scoring 2.',
          'Writing the list is often more valuable than the total it produces.',
          'Watch for scoring adjusted to reach the answer you already wanted.',
          'A deal-breaker should end the analysis, not be scored.',
        ] },

        { h2: 'How to use it properly', id: 'method' },
        { ol: [
          '<strong>State the decision precisely.</strong> "Should I take the job at X, starting in March, at the offered salary" - not "career stuff".',
          '<strong>List everything first,</strong> without scoring. Scoring while listing biases what you think of.',
          '<strong>Score each item 1 to 10</strong> for how much it actually matters to you, not how important it sounds.',
          '<strong>Be honest about weights.</strong> This is where self-deception happens.',
          '<strong>Look for deal-breakers.</strong> Some cons should end the analysis regardless of the total.',
          '<strong>Sleep on it</strong> and re-score the next day. Scores that move substantially reveal something.',
        ] },
        { callout: '<strong>The most useful signal is your reaction to the answer.</strong> If the totals favour one option and you find yourself looking for reasons to re-score, you already have a preference. That is worth knowing, and it is arguably the most valuable output of the exercise - more so than the arithmetic.' },

        { h2: 'A worked example', id: 'example' },
        { p: 'Considering a job offer:' },
        { table: {
          head: ['Side', 'Point', 'Weight'],
          num: [2],
          rows: [
            ['Pro', 'Higher salary', '7'],
            ['Pro', 'Better technology and tooling', '5'],
            ['Pro', 'Larger team to learn from', '6'],
            ['Pro', 'Shorter commute', '3'],
            ['Con', 'Less autonomy over my work', '8'],
            ['Con', 'Leaving colleagues I like', '6'],
            ['Con', 'Company is less stable financially', '7'],
          ],
          note: 'Pros total 21; cons total 21. A dead heat by score - which itself is informative, because it tells you the decision is genuinely close and either choice is defensible.',
        } },
        { p: 'A tie is not a failure of the method. It means the options really are comparable, and the sensible response is either to gather more information on the largest uncertainty or, as the <a href="../generators/decision-maker.html">decision maker</a> suggests, to notice which outcome you are hoping for.' },

        { h2: 'Where the method falls down', id: 'limitations' },
        { ul: [
          '<strong>Motivated scoring.</strong> It is very easy to adjust weights until the total matches your existing preference.',
          '<strong>Ignoring uncertainty.</strong> A pro that might not materialise is not equal to one that is guaranteed.',
          '<strong>Missing options.</strong> A two-column list frames the decision as binary when a third option may exist.',
          '<strong>False precision.</strong> A 21-to-19 result is a tie, not a victory.',
          '<strong>Deal-breakers averaged away.</strong> Some cons are disqualifying regardless of what sits opposite them.',
          '<strong>Sunk costs</strong> creeping in as pros for continuing.',
        ] },
        { callout: '<strong>Handle deal-breakers separately.</strong> If a job requires relocating and you genuinely will not relocate, that is not a con scoring 9 - it is a disqualification. Scoring it lets it be outweighed by things that cannot actually compensate for it. Identify absolute constraints before you start scoring anything.', warn: true },

        { h2: 'Other decision methods', id: 'alternatives' },
        { table: {
          head: ['Method', 'How it works', 'Best for'],
          rows: [
            ['Weighted pros and cons', 'Score each point by importance', 'Two clear options'],
            ['Decision matrix', 'Score every option against shared criteria', 'Three or more options'],
            ['10/10/10', 'How will I feel in 10 minutes, months, years?', 'Cutting through immediate emotion'],
            ['Regret minimisation', 'Which would I regret not doing at 80?', 'Life-changing choices'],
            ['Pre-mortem', 'Imagine it failed - why?', 'Surfacing hidden risks'],
            ['Reversibility test', 'One-way door or two-way door?', 'Deciding how much analysis is warranted'],
          ],
        } },
        { p: 'The pre-mortem is particularly underused. Assuming failure and working backwards to the cause surfaces risks that a pros and cons list, framed around a decision you are inclined towards, tends to miss entirely.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How does a weighted pros and cons list work?', a: 'You list arguments on each side, score each one from 1 to 10 for how much it genuinely matters, and compare the totals. Weighting is what distinguishes it from a plain list, where five trivial points can outvote one decisive one.' },
        { q: 'How should I assign weights?', a: 'Score how much each point actually matters to you, not how important it sounds or how important you think it ought to be. Being honest here is the whole exercise - motivated scoring is the main way the method fails.' },
        { q: 'What if the totals come out roughly equal?', a: 'That is a genuine result, not a failure. It means the options really are comparable and either is defensible. Gather more information on the largest uncertainty, or notice which outcome you find yourself hoping for.' },
        { q: 'What is a deal-breaker and how do I handle it?', a: 'A condition you will not accept regardless of what sits opposite it. Do not score it - scoring lets it be outweighed by things that cannot actually compensate. Identify absolute constraints before you start scoring anything else.' },
        { q: 'Who invented the pros and cons list?', a: 'Benjamin Franklin described the approach in a 1772 letter, writing arguments in two columns and striking out items of roughly equal weight from each side until one side remained. Weighted scoring is the same idea expressed arithmetically.' },
        { q: 'Why do pros and cons lists sometimes give the wrong answer?', a: 'Usually because of motivated scoring, ignoring uncertainty about whether a point will materialise, framing the decision as binary when other options exist, or averaging away a genuine deal-breaker. The method is only as honest as the scoring.' },
        { q: 'What should I use for more than two options?', a: 'A decision matrix, which scores every option against the same set of criteria rather than comparing two columns. It handles three or more alternatives cleanly and makes the trade-offs between them explicit.' },
        { q: 'What is a pre-mortem?', a: 'Imagining that the decision has already failed and working backwards to explain why. It surfaces risks that a pros and cons list tends to miss, because the list is framed around a decision you are already inclined towards.' },
      ],
      related: R('decide', 'todo', 'pomo', 'quote', 'rand', 'bdays', 'date', 'count'),
    },
  ],
};
