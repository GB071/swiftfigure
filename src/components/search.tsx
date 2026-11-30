"use client";

// Homepage search with autosuggest. Scoring ported from the static site.

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** `icon` is a pre-rendered element (an inline SVG made on the server). */
export type SearchItem = { title: string; desc: string; icon: ReactNode; color: string; cat: string; href: string };

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function score(t: SearchItem, words: string[], ql: string) {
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

function Highlight({ q, text }: { q: string; text: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark style={{ background: "var(--accent-light)", color: "var(--text)", padding: 0, borderRadius: 2 }}>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function ToolSearch({ items, placeholder }: { items: SearchItem[]; placeholder: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const q = query.trim();
  const ql = q.toLowerCase();
  const words = ql.split(/\s+/).filter(Boolean);
  const matches = q
    ? items
        .map((t) => ({ t, s: score(t, words, ql) }))
        .filter((m) => m.s > 0)
        .sort((a, b) => b.s - a.s || a.t.title.length - b.t.title.length)
        .slice(0, 15)
        .map((m) => m.t)
    : [];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  useEffect(() => {
    if (active >= 0) panelRef.current?.querySelectorAll(".search-item")[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <div className="search-box" ref={boxRef}>
      <input
        type="search"
        id="calc-search"
        placeholder={placeholder}
        autoComplete="off"
        aria-label="Search tools"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => q && setOpen(true)}
        onKeyDown={(e) => {
          const n = matches.length;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            if (n) setActive((i) => (i + 1 >= n ? 0 : i + 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (n) setActive((i) => (i - 1 < 0 ? n - 1 : i - 1));
          } else if (e.key === "Enter" && n) {
            e.preventDefault();
            router.push(matches[active >= 0 ? active : 0].href);
          } else if (e.key === "Escape") {
            setOpen(false);
            (e.target as HTMLInputElement).blur();
          }
        }}
      />
      <div className={"search-results" + (open && q ? " open" : "")} role="listbox" ref={panelRef}>
        {q && !matches.length && (
          <div className="search-empty">
            No tools match <strong>&quot;{q}&quot;</strong>
          </div>
        )}
        {matches.map((t, i) => (
          <a key={t.href} className={"search-item" + (i === active ? " active" : "")} href={t.href} role="option" aria-selected={i === active}>
            <span className={"search-item-icon " + t.color}>{t.icon}</span>
            <span className="search-item-text">
              <span className="search-item-title">
                <Highlight q={q} text={t.title} />
                {t.cat && <span className="search-item-cat">{t.cat}</span>}
              </span>
              <span className="search-item-desc">
                <Highlight q={q} text={t.desc} />
              </span>
            </span>
            <span className="search-item-arrow" aria-hidden="true"></span>
          </a>
        ))}
      </div>
    </div>
  );
}
