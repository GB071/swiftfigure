import type { Metadata } from "next";
import { Fragment } from "react";
import { socialMeta } from "@/site/seo";
import { ArrowRight, BadgeCheck, ChevronRight, LayoutGrid, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { RecentRow } from "@/components/recent-row";
import { ToolIcon } from "@/components/tool-icon";
import { absUrl, CATEGORIES, POPULAR, SITE } from "@/site/config";
import { HOME_SECTIONS } from "@/site/home";
import { getTool, toolPath } from "@/site/registry";
import type { CategoryId } from "@/site/types";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} - Free Online Calculators and Tools` },
  description: "Free online calculators and tools for loans, mortgages, investments, health, math, text, developer and SEO tasks. Fast, private and no signup needed.",
  keywords: "online calculators, free calculators, loan calculator, mortgage calculator, text tools, developer tools, free online tools",
  alternates: { canonical: "/" },
  ...socialMeta({ title: `${SITE.name} - Free Online Calculators and Tools`, description: "Free online calculators and tools with instant results. Everything runs in your browser.", path: "/" }),
};

const CHIPS: [string, string][] = [
  ["/financial", "Finance"],
  ["/business", "Business"],
  ["/health", "Health"],
  ["/math", "Math"],
  ["/developer", "Developer"],
  ["/text", "Text"],
  ["/seo", "SEO"],
  ["/time", "Time & Date"],
  ["/image", "Image & PDF"],
];

/** Phone category grid: seven categories plus "All". */
const APP_CATEGORIES: [CategoryId, string][] = [
  ["financial", "Finance"],
  ["business", "Business"],
  ["health", "Health"],
  ["math", "Math"],
  ["developer", "Developer"],
  ["text", "Text"],
  ["seo", "SEO"],
];

/** Where each homepage section's "See all" goes. */
const SEE_ALL: Record<string, string> = {
  finance: "/financial",
  text: "/text",
  dev: "/developer",
  security: "/security",
  calculators: "/math",
  time: "/time",
  seo: "/seo",
  generators: "/generators",
  image: "/image",
  productivity: "/productivity",
};

export default function Home() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: absUrl("/"),
    description: "Free online calculators and tools.",
    publisher: { "@id": absUrl("/#organization") },
  };
  // Lets Google tie the brand name and logo to the site.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absUrl("/#organization"),
    name: SITE.name,
    url: absUrl("/"),
    logo: { "@type": "ImageObject", url: absUrl("/icon-512.png"), width: 512, height: 512 },
  };
  return (
    <main>
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <span className="hero-badge">No signup. Nothing uploaded.</span>
          <h1>
            Free online calculators
            <br />
            <span className="accent">and tools, all in one place.</span>
          </h1>
          <p>Calculators, developer utilities, text tools and SEO tools. Fast, free and private: everything runs in your browser, and nothing you type is sent anywhere.</p>
          <nav className="hero-chips" aria-label="Browse categories">
            {CHIPS.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <ul className="hero-trust" aria-label="Why SwiftFigure">
            <li>
              <BadgeCheck size={16} aria-hidden="true" /> Free, no sign-up
            </li>
            <li>
              <ShieldCheck size={16} aria-hidden="true" /> Private: runs in your browser
            </li>
            <li>
              <Zap size={16} aria-hidden="true" /> Instant results
            </li>
          </ul>
        </div>
      </section>

      {/* Phones and tablets: app-style home (categories grid, popular list). */}
      <section className="app-home" aria-label="Browse">
        <div className="container">
          <h2 className="list-heading">Categories</h2>
          <nav className="app-cat-grid" aria-label="Categories">
            {APP_CATEGORIES.map(([id, label]) => (
              <Link key={id} href={`/${id}`} className="app-cat">
                <span className="app-cat-icon">
                  <ToolIcon name={CATEGORIES[id].icon} size={22} />
                </span>
                <span className="app-cat-label">{label}</span>
              </Link>
            ))}
            <Link href="/categories" className="app-cat">
              <span className="app-cat-icon app-cat-all">
                <LayoutGrid size={22} strokeWidth={1.9} />
              </span>
              <span className="app-cat-label">All</span>
            </Link>
          </nav>
        </div>
      </section>
      <RecentRow />
      <section className="app-home app-popular" aria-label="Popular tools">
        <div className="container">
          <h2 className="list-heading">Popular</h2>
          <div className="list-group">
            {POPULAR.slice(0, 5).map((id) => {
              const t = getTool(id);
              return (
                <Link key={id} href={toolPath(id)} className="list-row list-row-compact">
                  <span className={"calc-card-icon list-row-icon" + (t.color ? " " + t.color : "")}>
                    <ToolIcon name={t.icon} size={18} />
                  </span>
                  <span className="list-row-text">
                    <span className="list-row-title">{t.name}</span>
                  </span>
                  <ChevronRight className="list-row-chevron" size={18} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <AdSlot placement="home-top" />

      {HOME_SECTIONS.map((s, i) => (
        <Fragment key={s.id}>
          {i === 4 && <AdSlot placement="home-mid" />}
          <section id={s.id} data-section className="home-section" style={i % 2 ? { background: "var(--bg-soft)" } : undefined}>
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="cat-pill">{s.pill}</span>
                  <h2 className="section-title">{s.title}</h2>
                  <p className="section-subtitle">{s.subtitle}</p>
                </div>
                <Link href={SEE_ALL[s.id] ?? "/categories"} className="see-all">
                  See all
                </Link>
              </div>
              <div className="calc-grid">
                {s.tools.map((id) => {
                  const t = getTool(id);
                  return (
                    <Link key={id} className="calc-card tool-card" href={toolPath(id)}>
                      <div className={"calc-card-icon" + (t.color ? " " + t.color : "")}>
                        <ToolIcon name={t.icon} size={20} />
                      </div>
                      <div className="calc-card-text">
                        <div className="calc-card-title">{t.name}</div>
                        <div className="calc-card-short" aria-hidden="true">
                          {t.short}
                        </div>
                        <div className="calc-card-desc">{t.desc}</div>
                      </div>
                      <span className="tool-card-cta" aria-hidden="true">
                        Open tool <ArrowRight size={14} strokeWidth={2.2} />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </main>
  );
}
