"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, SITE } from "@/site/config";
import { HOME_CATEGORIES } from "@/site/home-page";
import { SpeedLines } from "./site-deco";
import { ToolIcon } from "./tool-icon";
import f from "./site-footer.module.css";
import { ChevronDown, Menu, Search, Star } from "lucide-react";
import { AppTopBar, openSearch } from "./app-shell";

/** Brand logo: 2x PNG with a 3x source for the sharpest screens. */
function Logo({ priority }: { priority?: boolean }) {
  return (
    // A plain <img> so srcset can offer the 3x file; images are pre-sized, not optimized.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      srcSet="/logo.png 2x, /logo-3x.png 3x"
      alt={SITE.name}
      width={199}
      height={36}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/**
 * Header menu: every item opens its category page, and stays selected on
 * every page in that category (e.g. Text on the word counter).
 */
type NavItem = { href: string; label: string; sections: string[] };
const NAV: NavItem[] = [
  { href: "/financial", label: "Finance", sections: ["financial", "business", "energy", "everyday"] },
  { href: "/math", label: "Calculators", sections: ["health", "math", "conversion", "physics", "construction"] },
  { href: "/text", label: "Text", sections: ["text"] },
  { href: "/developer", label: "Dev", sections: ["developer"] },
  { href: "/image", label: "Image", sections: ["image"] },
  { href: "/security", label: "Security", sections: ["security"] },
];
/** The remaining categories, under "More". */
const MORE: NavItem[] = [
  { href: "/seo", label: "SEO & Marketing", sections: ["seo"] },
  { href: "/time", label: "Time & Date", sections: ["time"] },
  { href: "/generators", label: "Generators", sections: ["generators"] },
  { href: "/productivity", label: "Productivity", sections: ["productivity"] },
];

/** "More" dropdown: opens on click (and hover with a mouse), closes on outside click, Escape or a choice. */
function MoreMenu({ active, items, section, onPick }: {
  active: boolean;
  items: NavItem[];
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
        {items.map(({ href, label, sections }) => {
          const on = sections.includes(section);
          return (
            <Link
              key={href}
              href={href}
              className={on ? "active" : undefined}
              aria-current={on ? "page" : undefined}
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

/** First path segment: "/financial/loan-calculator" -> "financial". */
const sectionOf = (path: string) => path.split("/")[1] ?? "";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const section = sectionOf(usePathname());
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${SITE.name} home`}>
          <Logo priority />
        </Link>
        <nav className={"nav" + (open ? " open" : "")} aria-label="Primary">
          {NAV.map(({ href, label, sections }) => {
            const active = sections.includes(section);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <MoreMenu
            items={MORE}
            active={section === "categories" || MORE.some((m) => m.sections.includes(section))}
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
            title="Search tools (Ctrl+K)"
            onClick={() => {
              setOpen(false);
              openSearch();
            }}
          >
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search tools</span>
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

const COMPANY: [string, string][] = [
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
  ["/cookies", "Cookies"],
  ["/terms", "Terms"],
];

/**
 * Site footer (design adopted 2026-12-03): logo and company links, the
 * categories as chips, a slim bottom bar, speed lines in the wide-screen gutter.
 */
export function SiteFooter({ year }: { year: number }) {
  const path = usePathname();
  return (
    <footer className={`site-footer ${f.footer}`}>
      <SpeedLines className={f.deco} />
      <div className={`container ${f.inner}`}>
        <div className={f.top}>
          <Link href="/" className={f.logo} aria-label={`${SITE.name} home`}>
            <Logo />
          </Link>
          <nav aria-label="Company" className={f.company}>
            {COMPANY.map(([href, label]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <nav aria-label="Categories" className={f.chips}>
          {HOME_CATEGORIES.map(({ id, label }) => (
            <Link key={id} href={`/${id}`} className={f.chip} aria-current={path === `/${id}` ? "page" : undefined}>
              <ToolIcon name={CATEGORIES[id].icon} size={15} />
              {label}
            </Link>
          ))}
        </nav>
        <div className={f.bottom}>
          <span>
            &copy; {year} {SITE.name}. Free online calculators and tools, for information only.
          </span>
          <Link href="/privacy-settings">Privacy settings</Link>
        </div>
      </div>
    </footer>
  );
}
