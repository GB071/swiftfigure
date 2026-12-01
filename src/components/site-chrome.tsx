"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/site/config";
import { ChevronDown, Menu, Search, Star } from "lucide-react";
import { AppTopBar, openSearch } from "./app-shell";

/** Brand logo: 2x PNG with a 3x source for the sharpest screens. */
function Logo({ priority }: { priority?: boolean }) {
  return (
    // A plain <img> so srcset can offer the 3x file; images are pre-sized, not optimized.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      srcSet="/logo.png 2x, /logo@3x.png 3x"
      alt={SITE.name}
      width={199}
      height={36}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Header menu: each item links to its section and stays selected on every page in it. */
/**
 * Header menu: every item jumps to a section of the homepage (never another
 * page). It is selected while that homepage section is on screen, and on
 * pages that belong to it (e.g. Text on the word counter).
 */
type NavItem = { anchor: string; label: string; sections: string[] };
const NAV: NavItem[] = [
  { anchor: "finance", label: "Finance", sections: ["financial", "business"] },
  { anchor: "calculators", label: "Calculators", sections: ["health", "math"] },
  { anchor: "text", label: "Text", sections: ["text"] },
  { anchor: "dev", label: "Dev", sections: ["developer"] },
  { anchor: "image", label: "Image", sections: ["image"] },
  { anchor: "security", label: "Security", sections: ["security"] },
];
/** The remaining categories, under "More". Same behavior: jump to the homepage section. */
const MORE: NavItem[] = [
  { anchor: "seo", label: "SEO & Marketing", sections: ["seo"] },
  { anchor: "time", label: "Time & Date", sections: ["time"] },
  { anchor: "generators", label: "Generators", sections: ["generators"] },
  { anchor: "productivity", label: "Productivity", sections: ["productivity"] },
];
const HOME_ANCHORS = [...NAV, ...MORE].map((n) => n.anchor);

/** "More" dropdown: opens on click (and hover with a mouse), closes on outside click, Escape or a choice. */
function MoreMenu({ active, items, onHome, homeSection, section, onPick }: {
  active: boolean;
  items: NavItem[];
  onHome: boolean;
  homeSection: string | null;
  section: string;
  onPick: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // A mouse opens the menu on hover; the click that usually follows must not close it again.
  const hoverOpened = useRef(false);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const pick = () => {
    setOpen(false);
    onPick();
  };
  return (
    <div className={"nav-more" + (open ? " open" : "")} ref={ref} onMouseLeave={() => {
      hoverOpened.current = false;
      setOpen(false);
    }}>
      <button
        type="button"
        className={"nav-more-btn" + (active ? " active" : "")}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          if (hoverOpened.current) hoverOpened.current = false;
          else setOpen((o) => !o);
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse" && !open) {
            hoverOpened.current = true;
            setOpen(true);
          }
        }}
      >
        More <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div className="nav-more-menu">
        {items.map(({ anchor, label, sections }) => {
          const on = onHome ? homeSection === anchor : sections.includes(section);
          return (
            <Link
              key={anchor}
              href={onHome ? `#${anchor}` : `/#${anchor}`}
              className={on ? "active" : undefined}
              aria-current={on ? "location" : undefined}
              onClick={pick}
            >
              {label}
            </Link>
          );
        })}
        <Link
          href="/categories"
          className={"nav-more-all" + (section === "categories" ? " active" : "")}
          aria-current={section === "categories" ? "page" : undefined}
          onClick={pick}
        >
          All categories
        </Link>
      </div>
    </div>
  );
}

/**
 * Homepage only: which menu section is on screen. The last homepage section
 * whose top has passed a line just below the header wins; sections without a
 * menu item (e.g. General Calculators) clear the highlight.
 */
function useHomeSection(enabled: boolean) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = 120;
      let id: string | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("main section[data-section]")) {
        if (el.getBoundingClientRect().top <= line) id = el.id;
      }
      setCurrent(id && HOME_ANCHORS.includes(id) ? id : null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return enabled ? current : null;
}

/** First path segment: "/financial/loan-calculator" -> "financial". */
const sectionOf = (path: string) => path.split("/")[1] ?? "";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const section = sectionOf(usePathname());
  const onHome = section === "";
  const homeSection = useHomeSection(onHome);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${SITE.name} home`}>
          <Logo priority />
        </Link>
        <nav className={"nav" + (open ? " open" : "")} aria-label="Primary">
          {NAV.map(({ anchor, label, sections }) => {
            const active = onHome ? homeSection === anchor : sections.includes(section);
            return (
              <Link
                key={anchor}
                href={onHome ? `#${anchor}` : `/#${anchor}`}
                className={active ? "active" : undefined}
                aria-current={active ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <MoreMenu
            items={MORE}
            active={onHome ? MORE.some((m) => m.anchor === homeSection) : section === "categories" || MORE.some((m) => m.sections.includes(section))}
            onHome={onHome}
            homeSection={homeSection}
            section={section}
            onPick={() => setOpen(false)}
          />
          <Link
            href="/saved"
            className={"nav-saved" + (section === "saved" ? " active" : "")}
            aria-current={section === "saved" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            <Star size={16} aria-hidden="true" /> Saved
          </Link>
          <button
            type="button"
            className="nav-search"
            aria-label="Search tools"
            title="Search tools (Ctrl+K)"
            onClick={() => {
              setOpen(false);
              openSearch();
            }}
          >
            <Search size={18} aria-hidden="true" />
            <kbd>Ctrl K</kbd>
          </button>
        </nav>
        <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
      <AppTopBar />
    </header>
  );
}

const FOOTER_COLS: [string, [string, string][]][] = [
  ["Finance", [["/financial/loan-calculator", "Loan"], ["/financial/investment-calculator", "Investment"], ["/financial/cd-calculator", "CD"], ["/financial/mortgage-calculator", "Mortgage"], ["/financial/savings-calculator", "Savings"], ["/financial/retirement-calculator", "Retirement"]]],
  ["Developer", [["/developer/json-formatter", "JSON"], ["/developer/regex-tester", "Regex"], ["/developer/color-picker", "Color"], ["/security/password-generator", "Password"], ["/developer/csv-to-json", "CSV to JSON"], ["/security/base64", "Base64"]]],
  ["Company", [["/about", "About"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/cookies", "Cookies"], ["/terms", "Terms"], ["/privacy-settings", "Privacy settings"]]],
];

export function SiteFooter({ year }: { year: number }) {
  const path = usePathname();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <Link href="/" className="logo" aria-label={`${SITE.name} home`}>
              <Logo />
            </Link>
            <p>Free online calculators and tools. Everything runs in your browser.</p>
          </div>
          {FOOTER_COLS.map(([title, links]) => (
            <div key={title} className="footer-col">
              <p className="footer-title">{title}</p>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={path === href ? "active" : undefined}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          &copy; {year} {SITE.name}. All tools are for informational purposes only.
        </div>
      </div>
    </footer>
  );
}
