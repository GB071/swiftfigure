// Homepage (design adopted 2026-12-03): compact hero with search, category
// tiles, a trust strip, tabbed popular tools, the yearly-updated tax tools and
// a short introduction. Tool order on category pages comes from site/home.ts.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, Gift, MonitorSmartphone } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { HomeSearch } from "@/components/home-search";
import { PopularTabs } from "@/components/popular-tabs";
import { RecentRow } from "@/components/recent-row";
import { BarsMark, SideDeco } from "@/components/site-deco";
import { ToolIcon } from "@/components/tool-icon";
import { absUrl, CATEGORIES, SITE } from "@/site/config";
import { HOME_CATEGORIES, UPDATED_TOOLS, UPDATED_YEAR } from "@/site/home-page";
import { getTool, toolPath } from "@/site/registry";
import { socialMeta } from "@/site/seo";
import s from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} - Free Online Calculators and Tools` },
  description: "Free online calculators and tools for loans, mortgages, investments, health, math, text, developer and SEO tasks. Fast, private and no signup needed.",
  alternates: { canonical: "/" },
  ...socialMeta({ title: `${SITE.name} - Free Online Calculators and Tools`, description: "Free online calculators and tools with instant results, for money, health, math, text and code.", path: "/" }),
};

/** Trust points. Each must stay true: the tax tools cite primary sources in src/formulas/. */
const WHY = [
  { Icon: BadgeCheck, title: "Checked against official sources", text: "Formulas and tax rates are verified against government sources and standard references, and tested before they go live." },
  { Icon: Gift, title: "Free, no signup", text: "Every tool is free to use. No account, no email, no paywall." },
  { Icon: MonitorSmartphone, title: "Works on any device", text: "Designed for phones, tablets and desktops, with results that update as you type." },
];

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
    // How figures are produced, sourced, tested and corrected.
    publishingPrinciples: absUrl("/about#how-we-check"),
    sameAs: SITE.social,
  };
  return (
    <main className={s.page}>
      <div className={s.stage}>
        <SideDeco />
        <section className={`container ${s.hero}`}>
          <h1 className={s.h1}>
            <span className={s.h1Row}>
              Free online <BarsMark size={36} />
            </span>
            <span>
              <span className={s.accent}>calculators</span> and tools
            </span>
          </h1>
          <HomeSearch />
        </section>

        <section className="container" aria-label="Categories">
          <div className={s.grid}>
            {HOME_CATEGORIES.map(({ id, label }) => (
              <Link key={id} href={`/${id}`} className={s.cat}>
                <span className={s.catIcon}>
                  <ToolIcon name={CATEGORIES[id].icon} size={26} />
                </span>
                <span className={s.catName}>{label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Phones: the tools this visitor opened last (stored only in their browser). */}
      <RecentRow />

      <section className={`container ${s.why}`} aria-label="Why SwiftFigure">
        <div className={s.whyInner}>
          {WHY.map(({ Icon, title, text }) => (
            <div key={title} className={s.whyItem}>
              <span className={s.whyIcon}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h2 className={s.whyTitle}>{title}</h2>
                <p className={s.whyText}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AdSlot placement="home-top" />

      <section className={`container ${s.block}`} aria-label="Popular tools">
        <h2 className={s.h2}>Popular tools</h2>
        <PopularTabs />
      </section>

      <div className={s.updBand}>
      <section className="container" aria-label={`Updated for ${UPDATED_YEAR}`}>
        <div className={s.updHead}>
          <span className={s.updIcon}>
            <CalendarCheck size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 className={s.h2Plain}>Updated for {UPDATED_YEAR}</h2>
            <p className={s.updSub}>Tax and limit rules for the current tax year.</p>
          </div>
        </div>
        <div className={s.updGrid}>
          {UPDATED_TOOLS.map(({ id, note }) => (
            <Link key={id} href={toolPath(id)} className={s.updCard}>
              <span className={s.updName}>{getTool(id).name}</span>
              <span className={s.updNote}>{note}</span>
              <ArrowRight size={16} aria-hidden="true" className={s.updArrow} />
            </Link>
          ))}
        </div>
      </section>
      </div>

      <AdSlot placement="home-mid" />

      <section className={`container ${s.intro}`}>
        <h2 className={s.h2}>About SwiftFigure</h2>
        <p>
          SwiftFigure brings together free calculators and tools for everyday questions: what a mortgage will really cost each month, how much of a salary
          you take home after tax, how to shrink an image before you email it, or how many words are in an essay. Every tool gives an instant answer, and
          most pages explain the formula behind it with worked examples, so you can see how the number was reached.
        </p>
        <p>
          The tools are written for readers in the US, the UK and Europe, with dollar, pound and euro examples and tax tools that follow each country&apos;s
          own rules. Results are estimates to help you plan; for decisions that matter, check them with a qualified professional.
        </p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </main>
  );
}
