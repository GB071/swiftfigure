// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "To-Do List",
  "intro": "A simple, private to-do list. Tasks save automatically in your browser - no signup, no cloud.",
  "title": "To-Do List - Simple Task List, Saved Locally",
  "ogTitle": "To-Do List - Simple, Saved Locally",
  "description": "Free simple to-do list that saves in your browser. No signup, no sync, no account - just a clean task list that persists between visits.",
  "keywords": "to-do list, task list, online todo, simple task manager, checklist, free todo list",
  "features": "Local browser storage, no signup, persists between visits",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Add a task",
      "text": "Type it and press enter."
    },
    {
      "name": "Tick it off",
      "text": "Click the checkbox when it is done."
    },
    {
      "name": "Come back later",
      "text": "Your list is saved in this browser and will still be here."
    }
  ],
  "body": [
    {
      "h2": "A deliberately simple task list",
      "id": "what"
    },
    {
      "lead": "This is a to-do list with no account, no sync and no features beyond adding, completing and deleting tasks. It saves to your browser's local storage, so it is still there when you come back."
    },
    {
      "p": "The simplicity is intentional. Most task management applications accumulate projects, tags, priorities, due dates and sub-tasks until maintaining the system becomes a task in itself. For a day's work, a plain list is frequently better."
    },
    {
      "takeaways": [
        "Tasks are stored in this browser only - not synced, not on a server.",
        "Clearing browser data will delete the list.",
        "Write tasks as concrete next actions, not vague topics.",
        "A short list gets done; a list of forty items gets ignored.",
        "For anything shared or critical, use a proper task manager with backups."
      ]
    },
    {
      "h2": "Where your data lives",
      "id": "storage"
    },
    {
      "table": {
        "head": [
          "",
          "This tool",
          "A cloud task app"
        ],
        "rows": [
          [
            "Storage location",
            "Your browser only",
            "A remote server"
          ],
          [
            "Account required",
            "No",
            "Yes"
          ],
          [
            "Syncs across devices",
            "No",
            "Yes"
          ],
          [
            "Works offline",
            "Yes",
            "Usually"
          ],
          [
            "Survives clearing browser data",
            "No",
            "Yes"
          ],
          [
            "Anyone else can see it",
            "No",
            "Depends on the provider"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Clearing your browser data will delete this list.</strong> It is stored in local storage, which browsers clear along with cookies and cache - and private browsing windows discard it when closed. For anything you cannot afford to lose, keep a copy elsewhere or use a task manager with server-side storage.",
      "warn": true
    },
    {
      "h2": "Writing tasks that get done",
      "id": "writing"
    },
    {
      "ol": [
        "<strong>Start with a verb.</strong> \"Email Sarah about the Q3 figures\" is actionable; \"Q3 figures\" is not.",
        "<strong>Make it the next physical action.</strong> If you cannot picture yourself doing it, it is a project rather than a task.",
        "<strong>Break large items down.</strong> \"Write the report\" stalls; \"Draft the report outline\" starts.",
        "<strong>Keep it to one thing.</strong> A task containing \"and\" is two tasks.",
        "<strong>Add just enough context</strong> to act on it without thinking again.",
        "<strong>Be realistic about the day.</strong> Three to five meaningful items is a full day for most people."
      ]
    },
    {
      "callout": "<strong>The most common failure is a list of projects disguised as tasks.</strong> \"Sort out the website\" is not something you can sit down and do, so it sits on the list for weeks generating guilt. \"List the three pages that need rewriting\" is a fifteen-minute task you can actually start, and it produces the next actions for free."
    },
    {
      "h2": "Keeping a list useful",
      "id": "maintenance"
    },
    {
      "ul": [
        "<strong>Review it daily,</strong> ideally at the start or end of the day.",
        "<strong>Delete things you are never going to do.</strong> A task carried for two months is a decision you have already made.",
        "<strong>Separate today from someday.</strong> Mixing them makes the list feel unmanageable.",
        "<strong>Do the two-minute tasks immediately</strong> rather than writing them down.",
        "<strong>Limit the active list</strong> to what genuinely fits in the day.",
        "<strong>Keep completed items visible for a while.</strong> Seeing what you finished is more motivating than seeing only what remains."
      ]
    },
    {
      "h2": "When to use something more capable",
      "id": "when-more"
    },
    {
      "table": {
        "head": [
          "Need",
          "Use"
        ],
        "rows": [
          [
            "A day's tasks on one device",
            "A simple list like this"
          ],
          [
            "Sync across phone and laptop",
            "A cloud task manager"
          ],
          [
            "Shared with a team",
            "A project management tool"
          ],
          [
            "Deadlines and reminders",
            "A calendar, or a task app with notifications"
          ],
          [
            "Recurring tasks",
            "A task app with repeat scheduling"
          ],
          [
            "Anything with real consequences if lost",
            "Anything with server-side backup"
          ]
        ],
        "note": "Match the tool to the job. A simple list is not a lesser version of a project manager; for daily work it is frequently the better fit."
      }
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Nothing you enter is uploaded, logged or stored on a server."
    }
  ],
  "faq": [
    {
      "q": "Where is my to-do list stored?",
      "a": "In your browser's local storage on this device only. It is not sent to any server, not synced across devices, and not visible to anyone else. It persists between visits as long as you use the same browser."
    },
    {
      "q": "Will my list still be there tomorrow?",
      "a": "Yes, provided you use the same browser on the same device and do not clear your browsing data. Private browsing windows are the exception - they discard local storage when closed."
    },
    {
      "q": "What happens if I clear my browser data?",
      "a": "The list is deleted. Local storage is cleared along with cookies and cache. For anything you cannot afford to lose, keep a copy elsewhere or use a task manager with server-side storage."
    },
    {
      "q": "Can I access my list on another device?",
      "a": "No. Local storage is specific to one browser on one device, which is what allows the tool to work without an account. For cross-device access you need a task manager that syncs through a server."
    },
    {
      "q": "Is my task list private?",
      "a": "Yes. Nothing is transmitted or stored on a server, so no one else can see it. The trade-off is that there is no backup - the privacy and the fragility come from the same design decision."
    },
    {
      "q": "How should I write a good task?",
      "a": "Start with a verb and describe the next physical action. \"Email Sarah about the Q3 figures\" is actionable; \"Q3 figures\" is not. If you cannot picture yourself doing it, it is a project that needs breaking down."
    },
    {
      "q": "How many tasks should be on my list?",
      "a": "For a single day, three to five meaningful items is realistic for most people. A list of forty items stops being a plan and becomes a source of guilt, and it gets ignored rather than worked through."
    },
    {
      "q": "Why do some tasks never get done?",
      "a": "Usually because they are projects rather than tasks. \"Sort out the website\" cannot be started, so it sits there for weeks. Rewriting it as a concrete fifteen-minute action such as \"list the three pages that need rewriting\" is what unsticks it."
    }
  ],
  "related": [
    "productivity/pomodoro-timer",
    "productivity/pros-cons",
    "generators/spin-the-wheel",
    "time/business-days",
    "time/countdown-timer",
    "math/date-calculator",
    "generators/quote-generator",
    "time/timezone-converter"
  ]
};

export default content;
