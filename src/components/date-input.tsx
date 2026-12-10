"use client";

// Calendar date picker (the static site's "chdate"), for consistent rendering
// across browsers. A hidden native date input carries the id and value, so
// labels and tests work as before. Values use the native formats:
// "YYYY-MM-DD", or "YYYY-MM-DDTHH:mm" with `withTime`.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePopover } from "./popover";
import { useFormat } from "@/lib/currency";

// Month and weekday names, the week's first day and the date and time shown
// on the button follow the visitor's locale (useFormat), so a German visitor
// sees "Do., 10. Dez. 2026 | 15:45" and a calendar starting on Monday.

/** Month names in `locale` ("January", "Januar"). */
function monthNames(locale: string): string[] {
  return Array.from({ length: 12 }, (_, i) => new Date(2026, i, 1).toLocaleDateString(locale, { month: "long" }));
}

/** First day of the week in `locale`: 0 Sunday, 1 Monday (Sunday where the browser cannot tell). */
function weekStart(locale: string): number {
  try {
    const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
    const first = (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay;
    if (first) return first % 7;
  } catch {
    /* old browser or odd tag */
  }
  return 0;
}

/** Short weekday names in `locale`, starting from `start` (4 January 2026 was a Sunday). */
function dayNames(locale: string, start: number): string[] {
  return Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + ((start + i) % 7)).toLocaleDateString(locale, { weekday: "short" }));
}
const pad = (n: number) => (n < 10 ? "0" + n : String(n));

function parse(value: string, withTime: boolean): Date | null {
  if (!value) return null;
  let d: Date;
  if (withTime) d = new Date(value);
  else {
    const p = value.split("-");
    d = new Date(+p[0], +p[1] - 1, +p[2]);
  }
  return isNaN(d.getTime()) ? null : d;
}

function toValue(d: Date, withTime: boolean) {
  const ymd = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  return withTime ? `${ymd}T${pad(d.getHours())}:${pad(d.getMinutes())}` : ymd;
}

function display(d: Date | null, withTime: boolean, locale: string) {
  if (!d) return withTime ? "Pick date & time" : "Pick date";
  const date = d.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  if (!withTime) return date;
  return `${date} | ${d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}`;
}

export function DateInput({
  id,
  value,
  onChange,
  withTime = false,
  ariaLabel,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  withTime?: boolean;
  ariaLabel?: string;
}) {
  // Until the browser locale is known (pre-rendering, tests) the old fixed US format.
  const locale = useFormat().dateLocale ?? "en-US";
  const selected = parse(value, withTime);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => selected ?? new Date());
  // Pending pick while the panel is open (time mode commits on Done).
  const [draft, setDraft] = useState<Date | null>(selected);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Rendered into document.body and placed by usePopover, so the calendar is
  // never clipped and stays on screen on phones.
  usePopover(open, btnRef, panelRef, { minWidth: 300 });

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(t) && !panelRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openPanel = () => {
    const d = parse(value, withTime);
    setDraft(d);
    setView(d ? new Date(d) : new Date());
    setOpen(true);
  };
  const commit = (d: Date | null) => {
    if (d) onChange(toValue(d, withTime));
    setOpen(false);
  };

  const year = view.getFullYear();
  const month = view.getMonth();
  const start = weekStart(locale);
  // Blank days before the 1st, counted from the locale's first weekday.
  const startWeekday = (new Date(year, month, 1).getDay() - start + 7) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  const trailing = (7 - ((startWeekday + daysInMonth) % 7)) % 7;
  const today = new Date();
  const hh = draft ? draft.getHours() : 0;
  const mm = draft ? draft.getMinutes() : 0;
  const shiftMonth = (delta: number) => setView(new Date(year, month + delta, 1));
  const setTime = (h: number, m: number) => {
    const base = draft ?? new Date(year, month, 1);
    const d = new Date(base);
    d.setHours(Math.max(0, Math.min(23, h)), Math.max(0, Math.min(59, m)));
    setDraft(d);
  };

  return (
    <div className="chdate-wrap" ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className={"chdate-btn" + (selected ? "" : " empty")}
        aria-haspopup="dialog"
        aria-expanded={open}
        // The name must contain the visible date (WCAG 2.5.3, label in name).
        aria-label={ariaLabel ? `${ariaLabel}: ${display(selected, withTime, locale)}` : undefined}
        onClick={(e) => {
          e.stopPropagation();
          if (open) setOpen(false);
          else openPanel();
        }}
      >
        <span className="chdate-text">{display(selected, withTime, locale)}</span>
      </button>
      {open &&
        createPortal(
          <div ref={panelRef} className="chdate-panel open" role="dialog" aria-label={ariaLabel ?? "Choose a date"}>
            <div className="chdate-head">
              <button type="button" className="chdate-nav" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <div style={{ display: "flex", gap: 6, flex: 1, justifyContent: "center" }}>
                <select className="chdate-month" aria-label="Month" value={month} onChange={(e) => setView(new Date(year, +e.target.value, 1))}>
                  {monthNames(locale).map((m, i) => (
                    <option key={m} value={i}>
                      {m}
                    </option>
                  ))}
                </select>
                <select className="chdate-year" aria-label="Year" value={year} onChange={(e) => setView(new Date(+e.target.value, month, 1))}>
                  {Array.from({ length: 91 }, (_, i) => year - 60 + i).map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" className="chdate-nav" aria-label="Next month" onClick={() => shiftMonth(1)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="chdate-grid">
              {dayNames(locale, start).map((d) => (
                <div key={d} className="chdate-dn">
                  {d}
                </div>
              ))}
              {Array.from({ length: startWeekday }, (_, i) => (
                <button key={"p" + i} type="button" className="chdate-day other" disabled>
                  {prevDays - startWeekday + 1 + i}
                </button>
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const d = i + 1;
                const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                const isSel = !!draft && d === draft.getDate() && month === draft.getMonth() && year === draft.getFullYear();
                return (
                  <button
                    key={d}
                    type="button"
                    className={"chdate-day" + (isToday ? " today" : "") + (isSel ? " selected" : "")}
                    onClick={() => {
                      const dt = new Date(year, month, d, withTime ? hh : 0, withTime ? mm : 0);
                      if (withTime) setDraft(dt);
                      else commit(dt);
                    }}
                  >
                    {d}
                  </button>
                );
              })}
              {Array.from({ length: trailing }, (_, i) => (
                <button key={"n" + i} type="button" className="chdate-day other" disabled>
                  {i + 1}
                </button>
              ))}
            </div>
            {withTime && (
              <div className="chdate-time">
                <span className="chdate-time-label">Time</span>
                <input
                  type="number"
                  className="chdate-hh"
                  min={0}
                  max={23}
                  aria-label="Hour"
                  value={pad(hh)}
                  onChange={(e) => setTime(+e.target.value || 0, mm)}
                />
                <span>:</span>
                <input
                  type="number"
                  className="chdate-mm"
                  min={0}
                  max={59}
                  aria-label="Minute"
                  value={pad(mm)}
                  onChange={(e) => setTime(hh, +e.target.value || 0)}
                />
              </div>
            )}
            <div className="chdate-actions">
              <button type="button" onClick={() => commit(new Date())}>
                Today
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
              >
                Clear
              </button>
              <button type="button" className="primary" onClick={() => commit(draft)}>
                Done
              </button>
            </div>
          </div>,
          document.body,
        )}
      <input
        type={withTime ? "datetime-local" : "date"}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ display: "none" }}
        aria-hidden
        tabIndex={-1}
      />
    </div>
  );
}
