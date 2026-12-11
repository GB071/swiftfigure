// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { COUNTDOWN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: COUNTDOWN_SOURCES,
  "h1": "Countdown Timer",
  "intro": "Set a target date and time, watch a live countdown.",
  "title": "Countdown Timer - Live Countdown to Any Date",
  "ogTitle": "Countdown Timer - Live Countdown",
  "description": "Free live countdown timer to any future date and time. Shows days, hours, minutes and seconds remaining, updating every second in your browser.",
  "keywords": "countdown timer, countdown to date, days until, event countdown, live countdown clock",
  "features": "Live per-second countdown, any target date and time, browser-based",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Pick a target date and time",
      "text": "Choose the moment you are counting down to."
    },
    {
      "name": "Start the countdown",
      "text": "The display updates every second."
    },
    {
      "name": "Leave the tab open",
      "text": "The countdown continues as long as the page is open."
    }
  ],
  "body": [
    {
      "h2": "What a countdown does",
      "id": "what"
    },
    {
      "lead": "A countdown timer shows the time remaining until a specific moment, broken into days, hours, minutes and seconds and updating live. It turns an abstract future date into something concrete and immediate."
    },
    {
      "p": "That psychological effect is genuine and well documented. A deadline expressed as a live counter feels considerably more pressing than the same deadline written as a date, which is precisely why they appear on checkout pages and event registrations."
    },
    {
      "takeaways": [
        "The countdown is calculated from your device's clock and time zone.",
        "It updates every second while the tab is open.",
        "Background tabs are throttled by browsers, but the elapsed time remains correct.",
        "Across a daylight saving change, the time left differs by an hour from the gap on the wall clock.",
        "For an event with attendees across time zones, always state the zone explicitly."
      ]
    },
    {
      "h2": "How it is calculated",
      "id": "method"
    },
    {
      "formula": "Remaining = target timestamp - current timestamp<br><br>Days = ⌊remaining ÷ 86,400,000⌋<br>Hours = ⌊(remaining mod 86,400,000) ÷ 3,600,000⌋<br>Minutes = ⌊(remaining mod 3,600,000) ÷ 60,000⌋<br>Seconds = ⌊(remaining mod 60,000) ÷ 1,000⌋"
    },
    {
      "p": "Both timestamps are milliseconds since the Unix epoch, so the arithmetic is a simple subtraction. The breakdown into days, hours and minutes is division and remainder."
    },
    {
      "h2": "Time zones and countdowns",
      "id": "timezones"
    },
    {
      "p": "This is where countdowns most often go wrong. The timer runs on the viewer's device clock, in the viewer's local zone."
    },
    {
      "ul": [
        "<strong>A target of \"9pm\" means 9pm where the viewer is,</strong> unless you specify a zone.",
        "<strong>For a global event,</strong> set the target as an absolute moment and state the zone in the label - \"8pm GMT\" leaves no ambiguity.",
        "<strong>Daylight saving shifts</strong> between now and the target make the time left an hour more or less than the wall-clock difference suggests. The countdown itself runs smoothly.",
        "<strong>An incorrect device clock</strong> produces an incorrect countdown, and there is nothing the page can do about it."
      ]
    },
    {
      "callout": "<strong>The classic countdown failure.</strong> A product launch advertised as \"midnight\" counts down to midnight in each viewer's own zone, so people in different countries see it end at completely different moments. Anchoring to a single absolute instant, and labeling the zone, is the only reliable approach. The <a href=\"/time/timezone-converter\">time zone converter</a> helps work out what that instant is locally for each audience."
    },
    {
      "h2": "Common uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Product launches and releases.</strong>",
        "<strong>Event and webinar start times.</strong>",
        "<strong>Sale or offer expiry,</strong> where the urgency is the point.",
        "<strong>Project deadlines</strong> on a dashboard or wall display.",
        "<strong>Personal milestones</strong> - holidays, birthdays, anniversaries.",
        "<strong>Maintenance windows</strong> and scheduled downtime notices."
      ]
    },
    {
      "h2": "Urgency, used honestly",
      "id": "psychology"
    },
    {
      "p": "Countdowns work because deadlines change behavior. Scarcity and time pressure demonstrably increase conversion, which is why they are used so heavily in e-commerce."
    },
    {
      "callout": "<strong>A fake countdown is a dark pattern, and increasingly an illegal one.</strong> A timer that resets on refresh, or restarts for every visitor, misrepresents a deadline that does not exist. Regulators have acted on exactly this: the Netherlands consumer authority (ACM) told dozens of online stores in 2023 to stop using misleading countdown timers, and in the UK the CMA took Emma Sleep to court, which admitted in 2026 that its countdown timers broke consumer law. The US FTC lists fake countdown timers as a deceptive dark pattern. If the deadline is real, a countdown is legitimate and effective. If it is not, do not fabricate one.",
      "warn": true
    },
    {
      "h2": "Browser behavior worth knowing",
      "id": "technical"
    },
    {
      "ul": [
        "<strong>Background tabs are throttled.</strong> Browsers slow timers in inactive tabs to save battery, so the display may not update every second - but the elapsed time is recalculated from the clock, so it stays correct.",
        "<strong>Sleeping the device pauses updates,</strong> and the countdown corrects itself on wake.",
        "<strong>The page must stay open.</strong> Closing the tab ends the countdown; it is not a scheduled reminder.",
        "<strong>Accuracy depends on the device clock,</strong> which is usually synchronized automatically but can drift if it is not."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "How does the countdown timer work?",
      "a": "It subtracts the current time from your target time and breaks the difference into days, hours, minutes and seconds, recalculating every second from your device's clock."
    },
    {
      "q": "Does the countdown keep running if I close the tab?",
      "a": "No. It runs in the page, so closing the tab stops it. It is a live display rather than a scheduled reminder - reopening the page resumes the countdown correctly from the current time."
    },
    {
      "q": "Why does the countdown seem to pause in a background tab?",
      "a": "Browsers throttle timers in inactive tabs to save battery, so the display updates less often. The remaining time is recalculated from the clock rather than counted down internally, so it is still correct when you return to the tab."
    },
    {
      "q": "Which time zone does the countdown use?",
      "a": "Your device's local time zone. This means a target of \"9pm\" counts down to 9pm wherever the viewer is. For an event with an international audience, anchor to a single absolute moment and state the zone in the label."
    },
    {
      "q": "What happens during a daylight saving change?",
      "a": "If the transition falls between now and the target, the countdown shows one hour more or less than the clock-time difference suggests, because the clocks move but real time does not. This is correct behavior, though it can look surprising."
    },
    {
      "q": "Can I count down to a past date?",
      "a": "The timer is designed for future dates. For measuring elapsed time since a past date, the date calculator or age calculator gives the interval directly in days, months and years."
    },
    {
      "q": "Are countdown timers on shopping sites genuine?",
      "a": "Often not. A timer that resets when you refresh, or restarts for every visitor, is manufacturing urgency for a deadline that does not exist. Regulators in the Netherlands and the UK have taken enforcement action over this practice, and the US FTC lists it as a deceptive dark pattern."
    },
    {
      "q": "Why is my countdown showing the wrong time?",
      "a": "Almost always because the device clock is wrong or set to the wrong time zone. The page can only calculate from what the operating system reports. Enabling automatic time synchronization resolves it."
    }
  ],
  "related": [
    "time/timezone-converter",
    "time/world-clock",
    "time/date-calculator",
    "time/unix-timestamp",
    "time/business-days",
    "productivity/pomodoro-timer",
    "time/age-calculator",
    "productivity/todo-list"
  ]
};

export default content;
