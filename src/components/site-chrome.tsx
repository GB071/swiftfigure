"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/site/config";
import { Menu, Search, Star } from "lucide-react";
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
const NAV: { anchor: string; label: string; sections: string[] }[] = [
  { anchor: "finance", label: "Finance", sections: ["financial", "business"] },
  { anchor: "text", label: "Text", sections: ["text"] },
  { anchor: "dev", label: "Dev", sections: ["developer"] },
  { anchor: "security", label: "Security", sections: ["security"] },
  { anchor: "calculators", label: "More", sections: ["categories", "health", "math", "seo", "time", "generators", "productivity"] },
];
const HOME_ANCHORS = NAV.map((n) => n.anchor);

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
              <h4>{title}</h4>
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
