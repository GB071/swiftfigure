// Everything SwiftFigure keeps in the visitor's browser. The cookie policy
// table and the Privacy settings page are both built from this list, so add
// any new localStorage key here (a test checks that every key in src/ is
// listed).
//
// All of these are "strictly necessary" for a feature the visitor chose to
// use, so they need no consent under UK PECR / the EU ePrivacy rules. None is
// a cookie and none is ever sent to a server.

export type StoredItem = {
  /** Exact key, or a prefix when `prefix` is true. */
  key: string;
  prefix?: boolean;
  /** Older keys for the same data, cleared with it. */
  legacy?: string[];
  label: string;
  usedBy: string;
  purpose: string;
  kept: string;
};

export const STORED_ITEMS: StoredItem[] = [
  { key: "sf_saved", label: "Saved tools", usedBy: "Star button on every tool", purpose: "The tools you starred, so they appear under Saved.", kept: "Until you clear it" },
  { key: "sf_votes", label: "Helpful votes", usedBy: "Was this helpful? buttons on every tool", purpose: "Which way you voted on each tool, so your choice stays highlighted.", kept: "Until you clear it" },
  { key: "sf_voter", label: "Voter code", usedBy: "Was this helpful? buttons on every tool", purpose: "A random code sent with your votes so you can change them and each person counts once. It says nothing about you; the server keeps it only in a scrambled form for one day.", kept: "Until you clear it" },
  { key: "sf_recent", label: "Recently used tools", usedBy: "Every tool page", purpose: "The last tools you opened, shown on the phone home screen.", kept: "Until you clear it" },
  { key: "sf_currency", legacy: ["calchub_currency"], label: "Currency", usedBy: "Money calculators", purpose: "The currency you picked, so amounts show in it next time.", kept: "Until you clear it" },
  { key: "todo_v1", label: "To-do list", usedBy: "To-do list", purpose: "The tasks you added and which are done.", kept: "Until you clear it" },
  { key: "proscons_v1", label: "Pros and cons", usedBy: "Pros and cons list", purpose: "The pros, cons and weights you entered.", kept: "Until you clear it" },
  { key: "worldclock", label: "World clock cities", usedBy: "World clock", purpose: "The cities you added to the clock.", kept: "Until you clear it" },
  { key: "sf_wheel_sound", label: "Wheel sound", usedBy: "Spin the Wheel", purpose: "Whether you turned the wheel's sound on or off.", kept: "Until you clear it" },
  { key: "pomo_streak", label: "Focus streak", usedBy: "Pomodoro timer", purpose: "How many focus sessions you have completed in a row.", kept: "Until you clear it" },
  { key: "pomo_done_", prefix: true, label: "Sessions per day", usedBy: "Pomodoro timer", purpose: "How many sessions you completed on each day.", kept: "Until you clear it" },
];

/** The localStorage keys on this device that belong to an item. */
export function keysFor(item: StoredItem, storage: Storage): string[] {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (!k) continue;
    if (item.prefix ? k.startsWith(item.key) : k === item.key || item.legacy?.includes(k)) keys.push(k);
  }
  return keys;
}
