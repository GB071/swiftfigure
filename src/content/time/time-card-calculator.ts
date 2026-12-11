// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/time-card-calculator.mts. Hourly rates in the examples
// ($20, GBP 12.50, EUR 15) are labelled as examples. The US overtime rule is
// stated in general terms and was checked against the US Department of Labor
// overtime page on 2026-12-05.
import type { ToolContent } from "@/site/types";
import { TIME_CARD_SOURCES } from "@/formulas/time-card";

const content: ToolContent = {
  h1: "Time Card Calculator",
  intro: "Add up a week of work hours from start and end times, minus unpaid breaks, with overnight shifts, decimal hours and weekly pay.",
  title: "Time Card Calculator - Weekly Hours, Breaks and Overtime",
  description:
    "Free time card calculator. Enter start and end times and breaks for each day to get weekly hours in hours and minutes or decimal hours, with overtime pay.",
  keywords:
    "time card calculator, timesheet calculator, work hours calculator, weekly hours calculator, hours worked calculator, decimal hours, overtime calculator, time clock calculator",
  features:
    "Monday to Sunday time card; start and end times with unpaid break minutes; overnight shifts past midnight; hours per day in h:mm and decimal; weekly total in hours and minutes and decimal hours; optional hourly rate with weekly pay; overtime after a set number of weekly hours at a chosen multiple; works in dollars, pounds, euros and other currencies",
  appCategory: "BusinessApplication",
  howto: [
    { name: "Enter each day", text: "Type the start and end time for each day you worked and the minutes of unpaid break. Under US federal rules, short rest breaks of up to about 20 minutes count as paid work time, so only enter longer meal breaks as unpaid. Leave a day empty for a day off." },
    { name: "Check the daily hours", text: "Each day shows its hours as h:mm and as decimal hours. A shift that ends after midnight is marked overnight." },
    { name: "Read the weekly total", text: "See the week's hours in hours and minutes and in decimal hours." },
    { name: "Add pay if you want it", text: "Open More options, enter the hourly rate and, if overtime applies, the weekly hours after which it starts and its rate." },
  ],
  body: [
    { h2: "What this time card calculator does", id: "what" },
    {
      lead: "Enter when you started and finished each day and how long your unpaid break was, and the calculator adds up the week. A standard week of <strong>9:00 to 5:00</strong> with a <strong>30 minute</strong> break, Monday to Friday, is <strong>7 h 30 min</strong> a day and <strong>37 h 30 min</strong> a week, which is <strong>37.50</strong> decimal hours.",
    },
    {
      p: "It is built for hourly workers checking a paycheck or filling in a timesheet, and for managers and small business owners adding up staff hours. Each day shows its hours in two ways, as hours and minutes (7:30) and as decimal hours (7.50), because payroll systems and pay stubs usually use decimals while clocks show minutes. Add an hourly rate in More options to see the week's pay, with overtime if it applies.",
    },
    {
      takeaways: [
        "Hours worked = end time - start time - unpaid break.",
        "A shift that ends earlier than it starts runs past midnight and is counted as overnight.",
        "Decimal hours = minutes / 60: 30 minutes is 0.50 hours, 15 minutes is 0.25, not 0.15.",
        "A day left empty counts as a day off, 0 hours.",
        "Pay is worked out from the exact minutes, so it can differ by a few cents from rounded decimal hours.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the start and end time</strong> for each day you worked. The calculator opens with Monday to Friday, 9:00 to 5:00, which you can change. Use Clear on a day to empty it.",
        "<strong>Enter the unpaid break</strong> in minutes, such as 30 for a half-hour lunch. Leave it at 0 if your breaks are paid.",
        "<strong>Leave days off empty.</strong> Saturday and Sunday start empty and count as 0 hours.",
        "<strong>Read the total.</strong> The weekly total appears in hours and minutes and in decimal hours.",
        "<strong>Optional: add pay.</strong> Under More options, enter your hourly rate. Overtime is paid after 40 hours a week at 1.5 times the rate unless you change it or untick it.",
      ],
    },

    { h2: "How the hours are calculated", id: "formula" },
    {
      formula: "Daily hours = End - Start - Break<br><br>If End is earlier than Start: Daily hours = End + 24 h - Start - Break<br><br>Weekly hours = sum of daily hours",
      where: ["End, Start = times on the clock", "Break = unpaid break in minutes", "Decimal hours = total minutes / 60"],
    },
    {
      p: "For a day from 8:30 to 5:15 with a 45 minute break: 8:30 to 5:15 is 8 h 45 min, and taking off 45 minutes leaves <strong>8:00</strong>, or <strong>8.00</strong> hours. The calculator counts in whole minutes and converts to decimal hours only for display.",
    },

    { h2: "Decimal hours and hours and minutes", id: "decimal" },
    {
      p: "Payroll and pay stubs often show hours as decimals, and the most common mistake is to read the minutes as the decimal part. 7 hours 15 minutes is <strong>7.25</strong> hours, not 7.15. Divide the minutes by 60 to get the decimal part, or multiply the decimal part by 60 to get minutes.",
    },
    {
      table: {
        head: ["Minutes", "Decimal hours", "Minutes", "Decimal hours"],
        rows: [
          ["5", "0.08", "35", "0.58"],
          ["6", "0.10", "36", "0.60"],
          ["10", "0.17", "40", "0.67"],
          ["12", "0.20", "42", "0.70"],
          ["15", "0.25", "45", "0.75"],
          ["18", "0.30", "48", "0.80"],
          ["20", "0.33", "50", "0.83"],
          ["24", "0.40", "54", "0.90"],
          ["25", "0.42", "55", "0.92"],
          ["30", "0.50", "59", "0.98"],
        ],
        num: [0, 1, 2, 3],
        note: "Rounded to two decimal places. Multiples of 6 minutes give exact tenths of an hour: 6 minutes is exactly 0.1 hours.",
      },
    },
    {
      p: "The other way round: <strong>7.2</strong> hours is 7 h 12 min, <strong>7.4</strong> hours is 7 h 24 min, <strong>7.75</strong> hours is 7 h 45 min and <strong>38.75</strong> hours is 38 h 45 min.",
    },

    { h2: "Overnight shifts", id: "overnight" },
    {
      p: "If a shift ends after midnight, enter the real clock times, for example a start of 22:00 and an end of 06:00. Because the end is earlier than the start, the calculator knows the shift finished the next day and adds 24 hours to the end time. The day is marked overnight.",
    },
    {
      ul: [
        "22:00 to 06:00 with a 30 minute break: <strong>7:30</strong> (7.50 hours).",
        "18:00 to 02:30 with no break: <strong>8:30</strong> (8.50 hours).",
        "23:00 to 07:00 with a 60 minute break: <strong>7:00</strong> (7.00 hours).",
      ],
    },
    {
      p: "Enter an overnight shift on the day it started. A Friday night shift that ends on Saturday morning goes in the Friday row, so the week's total is right. If your employer splits night shifts at midnight between two days, the weekly total is the same either way, unless the shift crosses the start of your workweek: under US overtime rules the hours after that point belong to the next week.",
    },
    {
      callout: "A start and end at exactly the same time is treated as a mistake rather than a 24 hour shift. Clear both times for a day off.",
    },

    { h2: "Unpaid breaks", id: "breaks" },
    {
      p: "Enter only breaks that are not paid. A paid break counts as working time, so leave the break at 0 in that case. Unpaid breaks add up quickly over a week: for a week of 8:00 to 5:00, Monday to Friday, the total is:",
    },
    {
      table: {
        head: ["Unpaid break each day", "Daily hours", "Weekly hours", "Weekly decimal hours"],
        rows: [
          ["None", "9:00", "45 h 0 min", "45.00"],
          ["30 minutes", "8:30", "42 h 30 min", "42.50"],
          ["60 minutes", "8:00", "40 h 0 min", "40.00"],
        ],
        num: [1, 2, 3],
      },
    },
    {
      p: "Whether a break is paid, and how long it must be, depends on your country, state and contract, so check your own terms.",
    },

    { h2: "Worked example: a real week", id: "example" },
    {
      p: "Clock times rarely fall on neat hours. Here is a week with different times each day, Saturday and Sunday off:",
    },
    {
      table: {
        head: ["Day", "Start", "End", "Break", "Hours", "Decimal"],
        rows: [
          ["Monday", "08:45", "17:15", "30 min", "8:00", "8.00"],
          ["Tuesday", "09:00", "17:30", "45 min", "7:45", "7.75"],
          ["Wednesday", "08:30", "16:50", "30 min", "7:50", "7.83"],
          ["Thursday", "09:10", "18:05", "60 min", "7:55", "7.92"],
          ["Friday", "08:00", "14:30", "30 min", "6:00", "6.00"],
          ["Week", "", "", "", "37:30", "37.50"],
        ],
        num: [4, 5],
      },
    },
    {
      p: "The week comes to <strong>37 h 30 min</strong>, or <strong>37.50</strong> hours. At an example rate of <strong>$20</strong> an hour that is <strong>$750.00</strong>, with no overtime because the week is under 40 hours.",
    },

    { h2: "Working out pay and overtime", id: "pay" },
    {
      p: "Open More options and enter the hourly rate. With overtime ticked, hours up to the weekly limit (40 by default) are paid at the normal rate and hours above it at the overtime multiple (1.5 by default, often called time and a half).",
    },
    {
      formula: "Regular pay = min(hours, limit) × rate<br><br>Overtime pay = (hours - limit) × rate × multiple, if hours are over the limit",
      where: ["limit = weekly hours before overtime starts", "multiple = overtime rate, 1.5 for time and a half"],
    },
    {
      p: "US federal law requires overtime for most hourly employees after 40 hours in a workweek at 1.5 times the regular rate. Some jobs are exempt and some states have extra rules, so check what applies to you. In other countries, whether overtime is paid at a higher rate, and from what point, depends on local law and your contract; set the limit and multiple to match, or untick overtime.",
    },
    { h3: "US example with overtime" },
    {
      p: "A worker does 8:00 to 5:30 with a 30 minute break, Monday to Friday (9 hours a day), plus 8:00 to 12:00 on Saturday. That is <strong>49 hours</strong>. At an example rate of $20 an hour, 40 regular hours pay <strong>$800.00</strong> and 9 overtime hours at $30 pay <strong>$270.00</strong>, for <strong>$1,070.00</strong>. Without overtime the same week would pay $980.00.",
    },
    { h3: "UK example" },
    {
      p: "The standard week of 37 h 30 min at an example rate of £12.50 an hour pays <strong>£468.75</strong> before tax.",
    },
    { h3: "Night shifts in euros" },
    {
      p: "Four night shifts of 22:00 to 06:00 with a 30 minute break are 7 h 30 min each, <strong>30 hours</strong> in the week. At an example rate of €15 an hour that is <strong>€450.00</strong>.",
    },
    {
      callout: "Pay is gross, before tax and other deductions. For take-home pay, use the paycheck or UK take-home pay calculator.",
    },
    {
      p: "The calculator multiplies the exact minutes by the rate. 7 h 50 min at $20 an hour is <strong>$156.67</strong>, while rounding to 7.83 hours first would give $156.60. Payroll systems may round times in their own way, so small differences from a pay stub can come from rounding.",
    },
  ],
  sources: TIME_CARD_SOURCES,
  faq: [
    {
      q: "How do I calculate hours worked in a day?",
      a: "Subtract the start time from the end time, then subtract any unpaid break. 9:00 to 5:00 is 8 hours; with a 30 minute unpaid break it is 7 h 30 min, or 7.50 hours.",
    },
    {
      q: "How do I convert minutes to decimal hours?",
      a: "Divide the minutes by 60. 15 minutes is 0.25 hours, 30 minutes is 0.50 and 45 minutes is 0.75, so 7 h 45 min is 7.75 hours. 7.15 hours would be 7 h 9 min.",
    },
    {
      q: "How do I enter a shift that goes past midnight?",
      a: "Enter the real clock times on the day the shift started, such as 22:00 to 06:00. Because the end is earlier than the start, the calculator counts it as an overnight shift: with a 30 minute break, that is 7 h 30 min.",
    },
    {
      q: "Should I include my lunch break?",
      a: "Enter unpaid breaks in the Break box so they are taken off. A paid break is working time, so leave the box at 0 for it.",
    },
    {
      q: "How is overtime worked out?",
      a: "Hours above the weekly limit are paid at the overtime multiple. With the defaults, 49 hours at $20 an hour is 40 hours at $20 ($800.00) plus 9 hours at $30 ($270.00), $1,070.00 in all. Change the limit and multiple to match your contract.",
    },
    {
      q: "Is 37.5 hours the same as 37 hours 30 minutes?",
      a: "Yes. 0.5 of an hour is 30 minutes, so 37.50 decimal hours is 37 h 30 min, the total for five days of 9:00 to 5:00 with a 30 minute break.",
    },
    {
      q: "Is the weekly pay before or after tax?",
      a: "Before tax. It is hours times the hourly rate, plus any overtime. Tax, social security or National Insurance and other deductions are not taken off.",
    },
  ],
  related: [
    "time/time-duration-calculator",
    "financial/salary-calculator",
    "financial/paycheck-calculator",
    "financial/uk-take-home-pay-calculator",
    "math/percentage-calculator",
  ],
};

export default content;
