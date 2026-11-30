"use client";

// Table of contents with the current section highlighted while reading.

import { useEffect, useState } from "react";

export type TocHead = { id: string; label: string };

export function Toc({ heads }: { heads: TocHead[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = [...heads.map((h) => document.getElementById(h.id)), document.getElementById("faq")].filter(
      (e): e is HTMLElement => !!e,
    );
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    // A heading becomes active once it passes the top fifth of the viewport.
    const obs = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.2;
        let current: string | null = null;
        for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
        setActive(current);
      },
      { rootMargin: "0px 0px -80% 0px", threshold: [0, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [heads]);

  return (
    <nav className="toc" aria-label="On this page">
      <h2>On this page</h2>
      <ul>
        {heads.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className={active === h.id ? "active" : undefined} aria-current={active === h.id ? "location" : undefined} dangerouslySetInnerHTML={{ __html: h.label }} />
          </li>
        ))}
        <li>
          <a href="#faq" className={active === "faq" ? "active" : undefined} aria-current={active === "faq" ? "location" : undefined}>
            Frequently asked questions
          </a>
        </li>
      </ul>
    </nav>
  );
}
