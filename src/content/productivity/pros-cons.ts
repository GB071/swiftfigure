// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Pros & Cons",
  "intro": "List the pros and cons of a decision. Score each by importance (1-10). See which side weighs more.",
  "title": "Pros and Cons List - Weighted Decision Tool",
  "ogTitle": "Pros and Cons List - Weighted Decision Tool",
  "description": "Free weighted pros and cons tool. Score each point by importance to see which side genuinely wins, rather than just counting items.",
  "keywords": "pros and cons list, decision matrix, weighted decision, pros cons calculator, decision making tool",
  "features": "Importance weighting, running totals, clear verdict",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "List the pros",
      "text": "Add each argument in favor."
    },
    {
      "name": "List the cons",
      "text": "Add each argument against."
    },
    {
      "name": "Score each by importance",
      "text": "Weight matters more than count."
    },
    {
      "name": "Read the totals",
      "text": "The weighted totals show which side actually carries more."
    }
  ],
  "body": [
    {
      "h2": "Why weighting matters",
      "id": "what"
    },
    {
      "lead": "A plain pros and cons list has an obvious flaw: it treats every point as equal. Five minor advantages outvote one serious drawback, even when the drawback is decisive. Weighting each point by importance fixes that, and it is the difference between a list that informs a decision and one that merely looks like it does."
    },
    {
      "p": "The method goes back at least to Benjamin Franklin, who described in a 1772 letter writing arguments in two columns and then striking out items of roughly equal weight from each side until only one side remained. Weighted scoring is the same idea with arithmetic."
    },
    {
      "takeaways": [
        "Score each point 1-10 by importance rather than counting items.",
        "One point scoring 10 can legitimately outweigh five scoring 2.",
        "Writing the list is often more valuable than the total it produces.",
        "Watch for scoring adjusted to reach the answer you already wanted.",
        "A deal-breaker should end the analysis, not be scored."
      ]
    },
    {
      "h2": "How to use it properly",
      "id": "method"
    },
    {
      "ol": [
        "<strong>State the decision precisely.</strong> \"Should I take the job at X, starting in March, at the offered salary\" - not \"career stuff\".",
        "<strong>List everything first,</strong> without scoring. Scoring while listing biases what you think of.",
        "<strong>Score each item 1 to 10</strong> for how much it actually matters to you, not how important it sounds.",
        "<strong>Be honest about weights.</strong> This is where self-deception happens.",
        "<strong>Look for deal-breakers.</strong> Some cons should end the analysis regardless of the total.",
        "<strong>Sleep on it</strong> and re-score the next day. Scores that move substantially reveal something."
      ]
    },
    {
      "callout": "<strong>The most useful signal is your reaction to the answer.</strong> If the totals favor one option and you find yourself looking for reasons to re-score, you already have a preference. That is worth knowing, and it is arguably the most valuable output of the exercise - more so than the arithmetic."
    },
    {
      "h2": "A worked example",
      "id": "example"
    },
    {
      "p": "Considering a job offer:"
    },
    {
      "table": {
        "head": [
          "Side",
          "Point",
          "Weight"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Pro",
            "Higher salary",
            "7"
          ],
          [
            "Pro",
            "Better technology and tooling",
            "5"
          ],
          [
            "Pro",
            "Larger team to learn from",
            "6"
          ],
          [
            "Pro",
            "Shorter commute",
            "3"
          ],
          [
            "Con",
            "Less autonomy over my work",
            "8"
          ],
          [
            "Con",
            "Leaving colleagues I like",
            "6"
          ],
          [
            "Con",
            "Company is less stable financially",
            "7"
          ]
        ],
        "note": "Pros total 21; cons total 21. A dead heat by score - which itself is informative, because it tells you the decision is genuinely close and either choice is defensible."
      }
    },
    {
      "p": "A tie is not a failure of the method. It means the options really are comparable, and the sensible response is either to gather more information on the largest uncertainty or, as a <a href=\"/generators/spin-the-wheel\">spin of the wheel</a> often shows, to notice which outcome you are hoping for."
    },
    {
      "h2": "Where the method falls down",
      "id": "limitations"
    },
    {
      "ul": [
        "<strong>Motivated scoring.</strong> It is very easy to adjust weights until the total matches your existing preference.",
        "<strong>Ignoring uncertainty.</strong> A pro that might not materialize is not equal to one that is guaranteed.",
        "<strong>Missing options.</strong> A two-column list frames the decision as binary when a third option may exist.",
        "<strong>False precision.</strong> A 21-to-19 result is a tie, not a victory.",
        "<strong>Deal-breakers averaged away.</strong> Some cons are disqualifying regardless of what sits opposite them.",
        "<strong>Sunk costs</strong> creeping in as pros for continuing."
      ]
    },
    {
      "callout": "<strong>Handle deal-breakers separately.</strong> If a job requires relocating and you genuinely will not relocate, that is not a con scoring 9 - it is a disqualification. Scoring it lets it be outweighed by things that cannot actually compensate for it. Identify absolute constraints before you start scoring anything.",
      "warn": true
    },
    {
      "h2": "Other decision methods",
      "id": "alternatives"
    },
    {
      "table": {
        "head": [
          "Method",
          "How it works",
          "Best for"
        ],
        "rows": [
          [
            "Weighted pros and cons",
            "Score each point by importance",
            "Two clear options"
          ],
          [
            "Decision matrix",
            "Score every option against shared criteria",
            "Three or more options"
          ],
          [
            "10/10/10",
            "How will I feel in 10 minutes, months, years?",
            "Cutting through immediate emotion"
          ],
          [
            "Regret minimization",
            "Which would I regret not doing at 80?",
            "Life-changing choices"
          ],
          [
            "Pre-mortem",
            "Imagine it failed - why?",
            "Surfacing hidden risks"
          ],
          [
            "Reversibility test",
            "One-way door or two-way door?",
            "Deciding how much analysis is warranted"
          ]
        ]
      }
    },
    {
      "p": "The pre-mortem is particularly underused. Assuming failure and working backwards to the cause surfaces risks that a pros and cons list, framed around a decision you are inclined towards, tends to miss entirely."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "How does a weighted pros and cons list work?",
      "a": "You list arguments on each side, score each one from 1 to 10 for how much it genuinely matters, and compare the totals. Weighting is what distinguishes it from a plain list, where five trivial points can outvote one decisive one."
    },
    {
      "q": "How should I assign weights?",
      "a": "Score how much each point actually matters to you, not how important it sounds or how important you think it ought to be. Being honest here is the whole exercise - motivated scoring is the main way the method fails."
    },
    {
      "q": "What if the totals come out roughly equal?",
      "a": "That is a genuine result, not a failure. It means the options really are comparable and either is defensible. Gather more information on the largest uncertainty, or notice which outcome you find yourself hoping for."
    },
    {
      "q": "What is a deal-breaker and how do I handle it?",
      "a": "A condition you will not accept regardless of what sits opposite it. Do not score it - scoring lets it be outweighed by things that cannot actually compensate. Identify absolute constraints before you start scoring anything else."
    },
    {
      "q": "Who invented the pros and cons list?",
      "a": "Benjamin Franklin described the approach in a 1772 letter, writing arguments in two columns and striking out items of roughly equal weight from each side until one side remained. Weighted scoring is the same idea expressed arithmetically."
    },
    {
      "q": "Why do pros and cons lists sometimes give the wrong answer?",
      "a": "Usually because of motivated scoring, ignoring uncertainty about whether a point will materialize, framing the decision as binary when other options exist, or averaging away a genuine deal-breaker. The method is only as honest as the scoring."
    },
    {
      "q": "What should I use for more than two options?",
      "a": "A decision matrix, which scores every option against the same set of criteria rather than comparing two columns. It handles three or more alternatives cleanly and makes the trade-offs between them explicit."
    },
    {
      "q": "What is a pre-mortem?",
      "a": "Imagining that the decision has already failed and working backwards to explain why. It surfaces risks that a pros and cons list tends to miss, because the list is framed around a decision you are already inclined towards."
    }
  ],
  "related": [
    "generators/spin-the-wheel",
    "productivity/todo-list",
    "productivity/pomodoro-timer",
    "generators/quote-generator",
    "generators/random-number",
    "time/business-days",
    "time/date-calculator",
    "time/countdown-timer"
  ]
};

export default content;
