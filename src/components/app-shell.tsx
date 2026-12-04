"use client";

// App-style shell for phones and tablets (below 1024px): a compact top bar,
// a bottom tab bar, a full-screen search sheet and a floating result bar on
// calculators. Desktop keeps the website header (CSS decides what shows).

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, House, LayoutGrid, Menu, Search, Share2, Star } from "lucide-react";
import { recordRecent, useSavedTools } from "@/lib/saved";
import { sharePage } from "./share";
import { CATEGORIES, SITE } from "@/site/config";
import { TOOLS } from "@/site/registry";

const SearchSheet = dynamic(() => import("./search-sheet"), { ssr: false });

const OPEN_SEARCH = "sf-open-search";
/** Open the full-screen search from anywhere. */
export function openSearch() {
  window.dispatchEvent(new Event(OPEN_SEARCH));
}

const toolByPath = (path: string) => TOOLS.find((t) => "/" + t.id === path);

/* ------------------------------------------------------------- top bar */

/**
 * Phone and tablet top bar, fixed on every page: back (on inner pages), the
 * logo, then save/share on tool pages and search on every page.
 */
export function AppTopBar() {
  const path = usePathname();
  const router = useRouter();
  const tool = toolByPath(path);
  const { isSaved, toggleSaved } = useSavedTools();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const back = () => {
    const sameSite = document.referrer.startsWith(window.location.origin);
    if (sameSite && window.history.length > 1) router.back();
    else router.push(tool ? "/" + tool.category : "/");
  };

  // Home and the tab roots (like a native app's tabs) have no back button.
  const showBack = !["/", "/categories", "/saved", "/more"].includes(path);

  return (
    <div className="app-bar">
      {showBack && (
        <button type="button" className="app-bar-btn app-bar-back" aria-label="Back" onClick={back}>
          <ChevronLeft size={24} />
        </button>
      )}
      <Link href="/" className={"app-bar-logo" + (showBack ? " with-back" : "")} aria-label={`${SITE.name} home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" srcSet="/logo.png 2x, /logo-3x.png 3x" alt={SITE.name} width={155} height={28} />
      </Link>
      <span className="app-bar-actions">
        {tool && (
          <>
            <button
              type="button"
              className={"app-bar-btn" + (isSaved(tool.id) ? " is-on" : "")}
              aria-label={isSaved(tool.id) ? "Remove from saved" : "Save this tool"}
              aria-pressed={isSaved(tool.id)}
              onClick={() => {
                toggleSaved(tool.id);
                setToast(isSaved(tool.id) ? "Removed from Saved" : "Saved");
              }}
            >
              <Star size={20} fill={isSaved(tool.id) ? "currentColor" : "none"} />
            </button>
            <button type="button" className="app-bar-btn" aria-label="Share" onClick={() => sharePage(tool.name)}>
              <Share2 size={20} />
            </button>
          </>
        )}
        <button type="button" className="app-bar-btn" aria-label="Search" onClick={openSearch}>
          <Search size={21} />
        </button>
      </span>
      {toast && (
        <div className="app-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------- bottom bar */

export function BottomNav() {
  const path = usePathname();
  const tool = toolByPath(path);
  const inCategories = path === "/categories" || !!CATEGORIES[path.slice(1) as keyof typeof CATEGORIES] || !!tool;
  const tabs = [
    { href: "/", label: "Home", Icon: House, active: path === "/" },
    { href: "/categories", label: "Categories", Icon: LayoutGrid, active: inCategories },
    { href: "/saved", label: "Saved", Icon: Star, active: path === "/saved" },
    { href: "/more", label: "Menu", aria: "Menu: settings and information", Icon: Menu, active: ["/more", "/about", "/contact", "/privacy", "/terms"].includes(path) },
  ];
  return (
    <nav className="bottom-nav" aria-label="App">
      {tabs.map(({ href, label, aria, Icon, active }) => (
        <Link key={label} href={href} className={"bottom-nav-item" + (active ? " active" : "")} aria-current={active ? "page" : undefined} aria-label={aria}>
          <Icon size={22} strokeWidth={active ? 2.3 : 1.9} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}

/* ---------------------------------------------------------- search host */

export function SearchHost() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener(OPEN_SEARCH, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return open ? <SearchSheet onClose={close} /> : null;
}

/* ------------------------------------------------------- recent tracker */

export function RecentTracker({ id }: { id: string }) {
  useEffect(() => {
    recordRecent(id);
  }, [id]);
  return null;
}

/* ------------------------------------------------------------ result bar */

/**
 * On phones, a calculator's answer is often below the fold while the
 * visitor edits inputs. While the inputs are on screen but the result
 * summary is not, show the live result in a bar above the tab bar.
 * Works for any calculator with a .result-summary (label + value).
 */
export function ResultBar() {
  const [state, setState] = useState<{ label: string; value: string } | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const summary = document.querySelector<HTMLElement>(".calc-result .result-summary, .result-summary");
    const form = document.querySelector<HTMLElement>(".calc-form");
    if (!summary || !form) return;
    const read = () => {
      const label = summary.querySelector(".label")?.textContent?.trim() ?? "";
      const value = summary.querySelector(".value")?.textContent?.trim() ?? "";
      setState(value ? { label, value } : null);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(summary, { subtree: true, childList: true, characterData: true });
    let formOn = false;
    let summaryOn = false;
    const update = () => setVisible(formOn && !summaryOn);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === form) formOn = e.isIntersecting;
          if (e.target === summary) summaryOn = e.isIntersecting;
        }
        update();
      },
      { threshold: 0 },
    );
    io.observe(form);
    io.observe(summary);
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  if (!state) return null;
  return (
    <button
      type="button"
      className={"result-bar" + (visible ? " show" : "")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => document.querySelector(".result-summary")?.scrollIntoView({ behavior: "smooth", block: "center" })}
    >
      <span className="result-bar-label">{state.label}</span>
      <span className="result-bar-value">{state.value}</span>
    </button>
  );
}
