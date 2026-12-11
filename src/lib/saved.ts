"use client";

// Saved (starred) and recently used tools, kept in localStorage on the
// visitor's device only. Components re-render when either list changes,
// including from another tab.

import { useCallback, useEffect, useState } from "react";
import { currentToolId } from "@/site/moved";

const SAVED_KEY = "sf_saved";
const RECENT_KEY = "sf_recent";
const MAX_RECENT = 12;
const EVENT = "sf-saved-change";

function read(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(v)) return [];
    // Ids from before a tool moved category read as its new id.
    return [...new Set(v.filter((x): x is string => typeof x === "string").map(currentToolId))];
  } catch {
    return [];
  }
}

function write(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* storage blocked: lists simply do not persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Record a visit to a tool (most recent first, no duplicates). */
export function recordRecent(id: string) {
  write(RECENT_KEY, [id, ...read(RECENT_KEY).filter((x) => x !== id)].slice(0, MAX_RECENT));
}

export function useSavedTools() {
  // Empty until mounted, so pre-rendered HTML and the first client render match.
  const [saved, setSaved] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSaved(read(SAVED_KEY));
      setRecent(read(RECENT_KEY));
      setReady(true);
    };
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleSaved = useCallback((id: string) => {
    const cur = read(SAVED_KEY);
    write(SAVED_KEY, cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]);
  }, []);

  const clearRecent = useCallback(() => write(RECENT_KEY, []), []);
  const clearSaved = useCallback(() => write(SAVED_KEY, []), []);

  return { saved, recent, ready, isSaved: (id: string) => saved.includes(id), toggleSaved, clearRecent, clearSaved };
}
