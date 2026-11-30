// Tool search ranking, ported from the static site. Shared by the homepage
// search box and the full-screen search sheet.

export type Searchable = { title: string; desc: string; cat: string };

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** 0 when the item does not match every query word; higher is better. */
export function searchScore(t: Searchable, query: string) {
  const ql = query.trim().toLowerCase();
  const words = ql.split(/\s+/).filter(Boolean);
  if (!words.length) return 0;
  const title = t.title.toLowerCase();
  const desc = t.desc.toLowerCase();
  const cat = t.cat.toLowerCase();
  const all = `${title} ${desc} ${cat}`;
  if (!words.every((w) => all.includes(w))) return 0;
  let s = 0;
  for (const w of words) {
    const wb = new RegExp("\\b" + escRe(w), "i");
    if (title.startsWith(w)) s += 100;
    else if (wb.test(title)) s += 75;
    else if (title.includes(w)) s += 40;
    if (desc.startsWith(w)) s += 25;
    else if (wb.test(desc)) s += 18;
    else if (desc.includes(w)) s += 10;
    if (cat.includes(w)) s += 6;
  }
  if (title === ql) s += 500;
  if (title.startsWith(ql)) s += 50;
  return s;
}

/** Best matches first, ties broken by shorter title; at most `limit`. */
export function rankSearch<T extends Searchable>(items: T[], query: string, limit = 15): T[] {
  return items
    .map((t) => ({ t, s: searchScore(t, query) }))
    .filter((m) => m.s > 0)
    .sort((a, b) => b.s - a.s || a.t.title.length - b.t.title.length)
    .slice(0, limit)
    .map((m) => m.t);
}
