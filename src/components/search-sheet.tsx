"use client";

// Full-screen search for phones and tablets, opened from the bottom bar or
// the homepage search box. Loaded on first open only (see app-shell.tsx).

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronRight, Clock, Search, X } from "lucide-react";
import { ToolIcon } from "./tool-icon";
import { useSavedTools } from "@/lib/saved";
import { rankSearch } from "@/lib/search-score";
import { CATEGORIES, POPULAR } from "@/site/config";
import { getTool, toolPath, TOOLS } from "@/site/registry";

type Item = { id: string; title: string; desc: string; cat: string; icon: string; color: string };

const ITEMS: Item[] = TOOLS.map((t) => ({ id: t.id, title: t.name, desc: t.desc, cat: CATEGORIES[t.category].label, icon: t.icon, color: t.color }));

function Row({ id, onPick }: { id: string; onPick: () => void }) {
  const t = getTool(id);
  return (
    <Link href={toolPath(id)} className="list-row" onClick={onPick}>
      <span className={"calc-card-icon list-row-icon" + (t.color ? " " + t.color : "")}>
        <ToolIcon name={t.icon} size={18} />
      </span>
      <span className="list-row-text">
        <span className="list-row-title">{t.name}</span>
        <span className="list-row-desc">{t.desc}</span>
      </span>
      <ChevronRight className="list-row-chevron" size={18} aria-hidden="true" />
    </Link>
  );
}

export default function SearchSheet({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { recent } = useSavedTools();
  const results = useMemo(() => (query.trim() ? rankSearch(ITEMS, query, 30) : []), [query]);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="search-sheet" role="dialog" aria-modal="true" aria-label="Search tools" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-sheet-bar">
        <label className="search-sheet-field">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            placeholder="Search tools"
            autoComplete="off"
            aria-label="Search tools"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="search-sheet-clear" aria-label="Clear search" onClick={() => setQuery("")}>
              <X size={16} />
            </button>
          )}
        </label>
        <button type="button" className="search-sheet-cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
      <div className="search-sheet-body">
        {query.trim() ? (
          results.length ? (
            <div className="list-group">
              {results.map((r) => (
                <Row key={r.id} id={r.id} onPick={onClose} />
              ))}
            </div>
          ) : (
            <p className="search-sheet-empty">
              No tools match &quot;{query.trim()}&quot;. Try a shorter word, like &quot;loan&quot; or &quot;json&quot;.
            </p>
          )
        ) : (
          <>
            {recent.length > 0 && (
              <>
                <h2 className="list-heading">
                  <Clock size={14} aria-hidden="true" /> Recently used
                </h2>
                <div className="list-group">
                  {recent.slice(0, 5).map((id) => (
                    <Row key={id} id={id} onPick={onClose} />
                  ))}
                </div>
              </>
            )}
            <h2 className="list-heading">Popular</h2>
            <div className="list-group">
              {POPULAR.slice(0, 8).map((id) => (
                <Row key={id} id={id} onPick={onClose} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
