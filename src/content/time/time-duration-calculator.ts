// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/time-duration-calculator.mts.
import type { ToolContent } from "@/site/types";
import { TIME_DURATION_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: TIME_DURATION_SOURCES,
  h1: "Time Duration Calculator",
  intro: "Work out the hours and minutes between two times, add or subtract time, and total up a timesheet.",
  title: "Time Duration Calculator - Hours Between Two Times",
  description:
    "Free time duration calculator. Find the hours and minutes between two times, including overnight shifts, add or subtract time, and total hours for a timesheet.",
  keywords:
    "time duration calculator, hours between two times, time calculator, hours calculator, add time calculator, subtract time, timesheet calculator, decimal hours, overnight shift hours",
  features:
    "Hours and minutes between two times with overnight option, decimal hours and total minutes, add or subtract hours and minutes from a time, add up several durations for a timesheet",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Choose a mode", text: "Pick Between two times, Add or subtract, or Add up times." },
    {
      name: "Enter the times",
      text: 'For a duration, enter the start and end times. Tick "Ends the next day" if the period runs past midnight.',
    },
    { name: "Enter hours and minutes to add or subtract", text: "In the second mode, set the starting time, choose Add or Subtract, and type the hours and minutes." },
    { name: "List durations to total them", text: "In the third mode, enter each duration as hours and minutes and add as many entries as you need." },
    { name: "Read the result", text: "The calculator shows hours and minutes, decimal hours and total minutes, or the resulting time of day." },
  ],
  body: [
    { h2: "What this time duration calculator does", id: "what" },
    {
      lead: "Enter a start time and an end time and the calculator gives the time between them in hours and minutes, in decimal hours and in total minutes. With the default inputs, <strong>9:00 to 17:30</strong> is <strong>8 h 30 min</strong>, which is <strong>8.50</strong> decimal hours or <strong>510</strong> minutes.",
    },
    {
      p: "It has three modes. <strong>Between two times</strong> measures a period within a day or across midnight. <strong>Add or subtract</strong> moves a time of day forward or back by a number of hours and minutes, and tells you if the answer lands on a different day. <strong>Add up times</strong> totals a list of durations, which is what you need for a weekly timesheet.",
    },
    {
      p: "Times are entered on a 24-hour clock (your browser may show the picker in 12-hour format with AM and PM; the result is the same). Results that are times of day are shown both ways, so 02:05 is also 2:05 AM.",
    },
    {
      takeaways: [
        "Duration = end time minus start time; add 24 hours if the end is on the next day.",
        "Minutes are sixtieths of an hour: 30 minutes is 0.50 hours, 45 minutes is 0.75, and 20 minutes is 0.33.",
        "7 h 30 min is 7.50 decimal hours, not 7.30. Mixing the two up underpays or overcharges.",
        "Adding time past midnight rolls over to the next day; the calculator says how many days it moved.",
        "The same start and end time is 0 hours on the same day, or exactly 24 hours if it ends the next day.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        '<strong>Pick a mode</strong> with the tabs at the top: "Between two times", "Add or subtract" or "Add up times".',
        '<strong>For a duration,</strong> enter the start and end times. If the end time is earlier than the start, such as a night shift from 22:00 to 06:00, tick "Ends the next day". Without the tick, the calculator shows a notice instead of guessing.',
        "<strong>To add or subtract,</strong> enter the starting time, choose Add or Subtract, and type the hours and minutes. Minutes above 59 are fine: 90 minutes is treated as 1 h 30 min.",
        "<strong>To total several durations,</strong> enter hours and minutes for each entry. Use \"+ Add entry\" for more rows and Remove to delete one.",
        "<strong>Read the result panel.</strong> Use decimal hours for payroll and invoices, and hours and minutes for everything else.",
      ],
    },

    { h2: "How the duration is worked out", id: "formula" },
    {
      formula: "Duration (minutes) = (end hour × 60 + end minute) - (start hour × 60 + start minute) + 1,440 if the end is on the next day",
      where: ["1,440 = minutes in a day (24 × 60)", "Hours and minutes = whole hours in the duration, plus the minutes left over", "Decimal hours = duration in minutes ÷ 60, rounded to 2 places"],
    },
    {
      p: "Converting both times to minutes after midnight is what makes the subtraction reliable. Subtracting clock times digit by digit goes wrong whenever the minutes need to borrow from the hours: 17:15 minus 8:45 is not 9:30 but <strong>8 h 30 min</strong>.",
    },
    {
      p: "For adding and subtracting, the calculator adds the duration to the start time in minutes and wraps the answer into a single day. Each full 1,440 minutes past midnight moves the result one day on; going below midnight moves it one day back.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A night shift that crosses midnight" },
    {
      p: 'A shift starts at 22:00 and finishes at 06:00 the next morning. With "Ends the next day" ticked, the calculator adds a full day to the end time and gives <strong>8 h 0 min</strong>, or 8.00 decimal hours and 480 minutes. A 19:00 to 07:00 shift is <strong>12 h 0 min</strong>.',
    },
    { h3: "Adding time past midnight" },
    {
      p: "A flight leaves at 22:15 and takes 3 hours 50 minutes. Adding 3 h 50 min to 22:15 gives <strong>02:05 (2:05 AM) the next day</strong>. Times in this mode are clock times in one place, so for a flight across time zones, convert the arrival with the <a href=\"/time/timezone-converter\">time zone converter</a> afterwards.",
    },
    { h3: "Counting back from a deadline" },
    {
      p: "If you need nine hours' notice before a 07:30 start, subtract 9 h 0 min from 07:30. The answer is <strong>22:30 (10:30 PM) the previous day</strong>. Smaller steps work the same way: 2 h 45 min before 09:15 is 06:30.",
    },
    { h3: "A weekly timesheet" },
    {
      p: "Daily hours of 8:15, 7:50, 8:30, 8:05 and 7:40 add up to <strong>40 h 20 min</strong>, which is <strong>40.33</strong> decimal hours or 2,420 minutes. Enter each day as a row in \"Add up times\" to get the total.",
    },

    { h2: "Common shift lengths", id: "table" },
    {
      table: {
        head: ["Start", "End", "Duration", "Decimal hours", "Minutes"],
        num: [3, 4],
        rows: [
          ["09:00", "17:00", "8 h 0 min", "8.00", "480"],
          ["08:30", "17:00", "8 h 30 min", "8.50", "510"],
          ["07:00", "15:30", "8 h 30 min", "8.50", "510"],
          ["13:20", "21:05", "7 h 45 min", "7.75", "465"],
          ["22:00", "06:00 next day", "8 h 0 min", "8.00", "480"],
          ["19:00", "07:00 next day", "12 h 0 min", "12.00", "720"],
          ["23:30", "07:15 next day", "7 h 45 min", "7.75", "465"],
          ["12:00", "12:00 next day", "24 h 0 min", "24.00", "1,440"],
        ],
        note: "Durations are the full time between start and end. Subtract unpaid breaks separately.",
      },
    },

    { h2: "Converting minutes to decimal hours", id: "decimal" },
    {
      p: "Payroll systems, invoicing tools and spreadsheets usually want hours as a decimal. The conversion is the minutes divided by 60. Some values are exact; others repeat and are rounded to two places.",
    },
    {
      table: {
        head: ["Minutes", "Decimal hours"],
        num: [0, 1],
        rows: [
          ["5", "0.08"],
          ["6", "0.10"],
          ["10", "0.17"],
          ["12", "0.20"],
          ["15", "0.25"],
          ["20", "0.33"],
          ["25", "0.42"],
          ["30", "0.50"],
          ["40", "0.67"],
          ["45", "0.75"],
          ["50", "0.83"],
          ["55", "0.92"],
        ],
        note: "Decimal hours = minutes ÷ 60, rounded to two decimal places.",
      },
    },
    {
      callout:
        "<strong>7:30 is not 7.30 hours.</strong> Seven and a half hours is 7.50 decimal hours. At $20 an hour, paying 7.30 instead of 7.50 hours short-changes someone by $4.00 for the day. Many employers bill or pay in 6-minute (0.10 hour) or 15-minute (0.25 hour) steps for this reason: those steps convert to tidy decimals.",
      warn: true,
    },

    { h2: "Midnight, noon and other edge cases", id: "edge-cases" },
    {
      ul: [
        "<strong>Same start and end time.</strong> On the same day this is 0 h 0 min. With \"Ends the next day\" ticked it is exactly 24 h 0 min.",
        "<strong>Midnight is 00:00.</strong> On a 12-hour clock it is usually written 12:00 AM, and noon 12:00 PM, though NIST notes these are ambiguous; 24-hour time avoids the problem. The full day from 00:00 to 23:59 is 23 h 59 min.",
        "<strong>Periods longer than a day.</strong> The duration mode covers up to 24 hours. For longer spans, add or subtract whole days with the add mode, or use the <a href=\"/time/date-calculator\">date calculator</a>.",
        "<strong>Daylight saving changes.</strong> On the night the clocks change, a shift that crosses the change is an hour longer or shorter than the clock times suggest. The calculator uses clock times and does not adjust for this.",
        "<strong>Adding many hours.</strong> 30 hours after 18:00 is 00:00 two days later, and the calculator labels it \"+2 days\".",
      ],
    },
  ],
  faq: [
    {
      q: "How do I calculate the hours between two times?",
      a: "Convert both times to minutes after midnight, subtract the start from the end, and divide by 60. If the end is on the next day, add 1,440 minutes first. From 9:00 to 17:30 is 510 minutes, which is 8 hours 30 minutes or 8.50 decimal hours.",
    },
    {
      q: "How do I calculate hours for a night shift that goes past midnight?",
      a: 'Tick "Ends the next day". The calculator then adds 24 hours to the end time before subtracting. A shift from 22:00 to 06:00 is 8 hours, and 23:30 to 07:15 is 7 hours 45 minutes.',
    },
    {
      q: "How do I convert minutes to decimal hours?",
      a: "Divide the minutes by 60. 15 minutes is 0.25 hours, 30 minutes is 0.50 and 45 minutes is 0.75. Values such as 20 minutes repeat, so they are rounded to 0.33.",
    },
    {
      q: "Why does my timesheet total look wrong in a spreadsheet?",
      a: "Usually because hours and minutes were typed as a decimal, so 7:30 became 7.30. Seven and a half hours is 7.50 decimal hours. Total the durations in hours and minutes first, then convert the total to decimal hours.",
    },
    {
      q: "What time is it 3 hours 50 minutes after 22:15?",
      a: "02:05 the next day, which is 2:05 AM. The add or subtract mode shows the resulting time on both 24-hour and 12-hour clocks and says when it moves to another day.",
    },
    {
      q: "How do I subtract hours from a time?",
      a: "Choose Add or subtract, set the operation to Subtract and enter the hours and minutes. 9 hours before 07:30 is 22:30 on the previous day.",
    },
    {
      q: "What is the duration if the start and end times are the same?",
      a: 'Zero if both are on the same day. If you tick "Ends the next day", the duration is exactly 24 hours.',
    },
    {
      q: "Does the calculator subtract lunch breaks?",
      a: "Not automatically. Work out the time between clock-in and clock-out, then use Add or subtract to take off an unpaid break, or enter shifts net of breaks in the Add up times mode.",
    },
    {
      q: "Does it account for daylight saving time?",
      a: "No. It works with clock times, so on the night the clocks go forward or back, a shift that spans the change is one hour shorter or longer in reality than the result shows.",
    },
  ],
  related: [
    "time/business-days",
    "time/timezone-converter",
    "time/date-calculator",
    "time/age-calculator",
    "time/countdown-timer",
    "financial/salary-calculator",
    "business/freelance-rate",
    "productivity/pomodoro-timer",
  ],
};

export default content;
