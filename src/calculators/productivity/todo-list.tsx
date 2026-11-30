"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

type Task = { text: string; done: boolean; [k: string]: unknown };

// Same key and shape as the old page, so saved lists still load.
const KEY = "todo_v1";

function save(tasks: Task[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    /* storage unavailable */
  }
}

export default function Calculator() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- saved tasks are only readable after mount
      if (Array.isArray(saved)) setTasks(saved);
    } catch {
      /* unreadable: start empty (the old page stopped with an error here) */
    }
  }, []);

  const update = (next: Task[]) => {
    setTasks(next);
    save(next);
  };
  const add = () => {
    const v = draft.trim();
    if (!v) return;
    update([...tasks, { text: v, done: false }]);
    setDraft("");
  };

  const done = tasks.filter((t) => t.done).length;
  const counts = tasks.length + " task" + (tasks.length === 1 ? "" : "s") + (done ? " | " + done + " done" : "");

  return (
    <>
      <div style={{ display: "flex", gap: 8, maxWidth: 720, margin: "0 auto" }}>
        <div className="input-wrap" style={{ flex: 1 }}>
          <input
            type="text"
            id="newTask"
            placeholder="Add a task..."
            aria-label="New task"
            autoComplete="off"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") add();
            }}
            style={{ textAlign: "left", padding: 14, fontSize: 16 }}
          />
        </div>
        <button type="button" className="btn btn-primary" id="add" onClick={add}>
          + Add
        </button>
      </div>
      <div style={{ maxWidth: 720, margin: "24px auto 0" }}>
        <div id="stats" className="mb-3 text-muted" style={{ fontSize: 14, display: "flex", justifyContent: "space-between" }}>
          <span id="counts">{counts}</span>
          <button type="button" className="tool-action-btn" id="clearDone" onClick={() => update(tasks.filter((t) => !t.done))}>
            Clear completed
          </button>
        </div>
        <div id="list">
          {tasks.map((t, i) => (
            <div key={i + ":" + t.text} className={"todo-item" + (t.done ? " done" : "")}>
              {/* The label wraps box and text, so clicking the words ticks the task. */}
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={!!t.done}
                  data-i={i}
                  data-act="toggle"
                  onChange={(e) => update(tasks.map((x, j) => (j === i ? { ...x, done: e.target.checked } : x)))}
                />
                <span className="todo-text">{t.text}</span>
              </label>
              <button type="button" className="todo-rm" data-i={i} data-act="rm" aria-label="Remove task" onClick={() => update(tasks.filter((_, j) => j !== i))}>
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
