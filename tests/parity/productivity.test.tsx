import { describe, expect, it } from "vitest";
import { expectParityX, react, run, type Case, type Step } from "./legacy-tools";
import PomodoroTimer from "@/calculators/productivity/pomodoro-timer";
import ProsCons from "@/calculators/productivity/pros-cons";
import TodoList from "@/calculators/productivity/todo-list";

// Friday 6 March 2026, 15:04:05.678 UTC.
const NOW = Date.UTC(2026, 2, 6, 15, 4, 5, 678);

describe("productivity parity", () => {
  it("pomodoro timer matches pomodoro-timer.html", () => {
    const dayKey = "pomo_done_" + new Date(NOW).toDateString();
    // The tab title is not compared: the old page replaced it from page load (see the next test).
    const outputs = ["disp", "modeLbl", "startBtn", "done", "streak", "classes:.pomo-mode-btn", "storage:" + dayKey, "storage:pomo_streak"];
    const START = { click: "startBtn" };
    const cases: Case[] = [
      { name: "initial", steps: [] },
      { name: "runs 3 s", steps: [START, { advance: 3000 }] },
      { name: "runs 61 s", steps: [START, { advance: 61000 }] },
      { name: "pause holds", steps: [START, { advance: 5000 }, START, { advance: 5000 }] },
      { name: "pause and resume", steps: [START, { advance: 5000 }, START, { advance: 4000 }, START, { advance: 2000 }] },
      { name: "reset", steps: [START, { advance: 7000 }, { click: "resetBtn" }, { advance: 2000 }] },
      { name: "short break", steps: [{ click: '[data-mode="short"]' }] },
      { name: "long break runs", steps: [{ click: '[data-mode="long"]' }, START, { advance: 90000 }] },
      { name: "mode switch stops timer", steps: [START, { advance: 3000 }, { click: '[data-mode="short"]' }, { advance: 3000 }] },
      { name: "short break completes (no session counted)", steps: [{ click: '[data-mode="short"]' }, START, { advance: 301000 }] },
      { name: "focus completes", steps: [START, { advance: 1500000 }, { advance: 2000 }] },
      {
        name: "focus completes with saved counts",
        storage: { [dayKey]: "3", pomo_streak: "7" },
        steps: [START, { advance: 1500000 }],
      },
      { name: "saved counts shown", storage: { [dayKey]: "12", pomo_streak: "40" }, steps: [] },
      { name: "junk saved count", storage: { [dayKey]: "abc" }, steps: [] },
      { name: "reset after completion", steps: [{ click: '[data-mode="short"]' }, START, { advance: 300000 }, { click: "resetBtn" }] },
    ];
    expectParityX({ legacy: "productivity/pomodoro-timer.html", Component: PomodoroTimer, outputs, cases, options: { now: NOW } });
  }, 300000);

  it("pomodoro timer only shows the countdown in the tab title during a session", () => {
    const PAGE = "Pomodoro Timer | SwiftFigure";
    const START: Step = { click: "startBtn" };
    const title = (steps: Step[]) => {
      document.title = PAGE;
      const d = react(PomodoroTimer, { now: NOW });
      run(d, steps, "react");
      const t = d.read("doctitle");
      d.close();
      expect(document.title, "restored on unmount").toBe(PAGE);
      return t;
    };
    expect(title([])).toBe(PAGE);
    expect(title([START, { advance: 3000 }])).toBe("24:57 - Pomodoro");
    expect(title([START, { advance: 5000 }, START, { advance: 5000 }])).toBe("24:55 - Pomodoro"); // paused mid-session
    expect(title([START, { advance: 7000 }, { click: "resetBtn" }])).toBe(PAGE);
    expect(title([START, { advance: 3000 }, { click: '[data-mode="short"]' }])).toBe(PAGE);
    expect(title([{ click: '[data-mode="long"]' }, START, { advance: 90000 }])).toBe("13:30 - Pomodoro");
    expect(title([{ click: '[data-mode="short"]' }, START, { advance: 300000 }])).toBe(PAGE); // finished
    expect(title([START, { advance: 1500000 }])).toBe(PAGE);
    document.title = "";
  }, 120000);

  it("pros and cons matches pros-cons.html", () => {
    const outputs = [
      "verdict",
      "proTotal",
      "conTotal",
      "diff",
      "proList",
      "conList",
      "value:title",
      "value:newPro",
      "value:newCon",
      "storage:proscons_v1",
    ];
    const pro = (t: string) => [{ set: "newPro", value: t }, { click: '[data-add="pro"]' }];
    const con = (t: string) => [{ set: "newCon", value: t }, { click: '[data-add="con"]' }];
    const w = (side: string, i: number, v: string) => ({ set: `[data-act="weight"][data-t="${side}"][data-i="${i}"]`, value: v });
    const rm = (side: string, i: number) => ({ click: `[data-act="rm"][data-t="${side}"][data-i="${i}"]` });
    const weights = 'values:[data-act="weight"]';
    const cases: Case[] = [
      { name: "empty", steps: [] },
      { steps: [...pro("Higher salary")] },
      { steps: [...con("Longer commute")] },
      { steps: [...pro("Salary"), ...con("Commute")] },
      { name: "blank item ignored", steps: [...pro("   ")] },
      { name: "trimmed", steps: [...pro("  padded  ")] },
      { steps: [...pro("A"), ...pro("B"), ...con("C"), w("pro", 0, "9"), w("con", 0, "2")] },
      { name: "weight clamps", steps: [...pro("A"), ...con("B"), w("pro", 0, "15"), w("con", 0, "0")] },
      { name: "weight junk", steps: [...pro("A"), w("pro", 0, ""), w("pro", 0, "-4")] },
      // "weight decimals" (2.5) is left out: weights are now whole numbers 1-10
      // and the field shows the counted value (tests/verify/time-generators).
      { name: "remove", steps: [...pro("A"), ...pro("B"), ...con("C"), rm("pro", 0)] },
      { name: "remove all", steps: [...pro("A"), ...con("B"), w("con", 0, "8"), rm("pro", 0), rm("con", 0)] },
      { name: "remove resets typed weights", steps: [...pro("A"), ...pro("B"), w("pro", 0, "15"), rm("pro", 1)] },
      { name: "Enter adds", steps: [{ set: "newCon", value: "Risky" }, { key: "Enter", on: "newCon" }, { set: "newPro", value: "Fun" }, { key: "Enter", on: "newPro" }] },
      { name: "title saved", steps: [{ set: "title", value: "Move to Leeds?" }] },
      { name: "html-like text", steps: [...pro("<b>bold</b> & more")] },
      {
        name: "saved data loads",
        storage: { proscons_v1: JSON.stringify({ title: "Buy a car?", data: { pro: [{ text: "Freedom", weight: 7 }], con: [{ text: "Cost", weight: 9 }, { text: "Parking", weight: "3" }] } }) },
        steps: [],
      },
      {
        name: "saved data, then edit",
        storage: { proscons_v1: JSON.stringify({ title: "Buy a car?", data: { pro: [{ text: "Freedom", weight: 7 }], con: [{ text: "Cost", weight: 9 }] } }) },
        steps: [w("pro", 0, "10"), ...pro("Road trips"), rm("con", 0)],
      },
      { name: "saved title only", storage: { proscons_v1: JSON.stringify({ title: "Only a title" }) }, steps: [] },
      { name: "corrupt storage", storage: { proscons_v1: "{not json" }, steps: [...pro("x")] },
    ];
    expectParityX({ legacy: "productivity/pros-cons.html", Component: ProsCons, outputs: [...outputs, weights], cases });
  }, 120000);

  it("to-do list matches todo-list.html", () => {
    // Task words only: the old remove button is a "×" character, the new one an icon.
    const outputs = ["counts", "texts:#list .todo-text", "classes:#list .todo-item", "checked:#list input[type=checkbox]", "value:newTask", "storage:todo_v1"];
    const add = (t: string) => [{ set: "newTask", value: t }, { click: "add" }];
    const toggle = (i: number) => ({ click: `[data-act="toggle"][data-i="${i}"]` });
    const rm = (i: number) => ({ click: `[data-act="rm"][data-i="${i}"]` });
    const cases: Case[] = [
      { name: "empty", steps: [] },
      { steps: [...add("Buy milk")] },
      { steps: [...add("One"), ...add("Two")] },
      { name: "blank ignored", steps: [...add("   ")] },
      { name: "trimmed", steps: [...add("  padded  ")] },
      { name: "toggle", steps: [...add("A"), ...add("B"), toggle(1)] },
      { name: "toggle twice", steps: [...add("A"), toggle(0), toggle(0)] },
      { name: "remove", steps: [...add("A"), ...add("B"), ...add("C"), rm(1)] },
      { name: "clear completed", steps: [...add("A"), ...add("B"), ...add("C"), toggle(0), toggle(2), { click: "clearDone" }] },
      { name: "clear with none done", steps: [...add("A"), { click: "clearDone" }] },
      { name: "Enter adds", steps: [{ set: "newTask", value: "Typed" }, { key: "Enter", on: "newTask" }] },
      { name: "html-like text", steps: [...add("<i>x</i> & y")] },
      {
        name: "saved tasks load",
        storage: { todo_v1: JSON.stringify([{ text: "Saved one", done: false }, { text: "Saved two", done: true }]) },
        steps: [],
      },
      {
        name: "saved tasks, then edit",
        storage: { todo_v1: JSON.stringify([{ text: "Saved one", done: false }, { text: "Saved two", done: true }]) },
        steps: [toggle(0), ...add("New"), rm(1)],
      },
    ];
    expectParityX({ legacy: "productivity/todo-list.html", Component: TodoList, outputs, cases });
  }, 120000);
});
