"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/site/config";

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

const NAV = [
  ["/#finance", "Finance"],
  ["/#text", "Text"],
  ["/#dev", "Dev"],
  ["/#security", "Security"],
  ["/#calculators", "More"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${SITE.name} home`}>
          <Logo priority />
        </Link>
        <nav className={"nav" + (open ? " open" : "")} aria-label="Primary">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {"☰"}
        </button>
      </div>
    </header>
  );
}

const FOOTER_COLS: [string, [string, string][]][] = [
  ["Finance", [["/financial/loan-calculator", "Loan"], ["/financial/investment-calculator", "Investment"], ["/financial/cd-calculator", "CD"], ["/financial/mortgage-calculator", "Mortgage"]]],
  ["Developer", [["/developer/json-formatter", "JSON"], ["/developer/regex-tester", "Regex"], ["/developer/color-picker", "Color"], ["/security/password-generator", "Password"]]],
  ["Company", [["/about", "About"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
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
