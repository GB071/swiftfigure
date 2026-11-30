import type { Metadata } from "next";
import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { ToolIcon } from "@/components/tool-icon";
import { ToolSearch, type SearchItem } from "@/components/search";
import { absUrl, SITE } from "@/site/config";
import { HOME_SECTIONS } from "@/site/home";
import { getTool, toolPath } from "@/site/registry";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} - Free Online Calculators and Tools` },
  description: "Free online calculators and tools for loans, mortgages, investments, health, math, text, developer and SEO tasks. Fast, private and no signup needed.",
  keywords: "online calculators, free calculators, loan calculator, mortgage calculator, text tools, developer tools, free online tools",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: `${SITE.name} - Free Online Calculators and Tools`, description: "Free online calculators and tools with instant results.", siteName: SITE.name },
};

const CHIPS: [string, string][] = [
  ["#finance", "Finance"],
  ["#calculators", "Calculators"],
  ["#dev", "Developer"],
  ["#text", "Text"],
  ["#seo", "SEO"],
  ["#time", "Time & Date"],
];

export default function Home() {
  const items: SearchItem[] = HOME_SECTIONS.flatMap((s) =>
    s.tools.map((id) => {
      const t = getTool(id);
      return { title: t.name, desc: t.desc, icon: <ToolIcon name={t.icon} size={18} />, color: t.color, cat: s.pill, href: toolPath(id) };
    }),
  );
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: absUrl("/"),
    description: "Free online calculators and tools.",
  };
  return (
    <main>
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <span className="hero-badge">Free online tools</span>
          <h1>
            Everything you need.
            <br />
            <span className="accent">All in one place.</span>
          </h1>
          <p>Calculators, developer utilities, text tools and SEO tools. Fast, free and private: everything runs in your browser, and nothing you type is sent anywhere.</p>
          <ToolSearch items={items} placeholder="Search tools (try 'loan', 'JSON', 'password')" />
          <nav className="hero-chips" aria-label="Browse categories">
            {CHIPS.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <AdSlot placement="home-top" />

      {HOME_SECTIONS.map((s, i) => (
        <Fragment key={s.id}>
        {i === 4 && <AdSlot placement="home-mid" />}
        <section id={s.id} data-section style={i % 2 ? { background: "var(--bg-soft)" } : undefined}>
          <div className="container">
            <div className="section-head">
              <div>
                <span className="cat-pill">{s.pill}</span>
                <h2 className="section-title">{s.title}</h2>
                <p className="section-subtitle">{s.subtitle}</p>
              </div>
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
    </main>
  );
}
