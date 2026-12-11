import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { SideDeco } from "./site-deco";
import { socialMeta } from "@/site/seo";
import type { ReactNode } from "react";
import { AdSlot } from "./ad-slot";
import { RecentTracker, ResultBar } from "./app-shell";
import { ToolActions } from "./share";
import { Article } from "./article";
import { LocalDates } from "./local-dates";
import { ToolExtras } from "./tool-extras";
import { ToolIcon } from "./tool-icon";
import { absUrl, CATEGORIES, fullTitle, plain, POPULAR, SITE, decode } from "@/site/config";
import { getTool, toolPath, toolsInCategory } from "@/site/registry";
import type { CategoryId, SidebarBox, ToolContent } from "@/site/types";

/** Page metadata for a tool page. */
export function toolMetadata(id: string, c: ToolContent): Metadata {
  const url = toolPath(id);
  const social = decode(c.ogTitle || c.title);
  return {
    title: { absolute: decode(fullTitle(c.title)) },
    description: decode(c.description),
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    ...socialMeta({ title: social, description: decode(c.description), path: url }),
  };
}

function jsonLd(id: string, c: ToolContent) {
  const tool = getTool(id);
  const url = absUrl(toolPath(id));
  const cat = CATEGORIES[tool.category];
  const blocks: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name,
      url,
      applicationCategory: c.appCategory || "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url },
      description: plain(c.schemaDescription || c.description),
      ...(c.features ? { featureList: c.features } : {}),
      publisher: { "@type": "Organization", "@id": absUrl("/#organization"), name: SITE.name, url: absUrl("/") },
      // The official publications the figures come from (the Sources list on the page).
      ...(c.sources?.links.length
        ? {
            citation: c.sources.links.map((l) => ({
              "@type": "CreativeWork",
              name: l.label,
              url: l.url,
              publisher: { "@type": "Organization", name: l.publisher },
            })),
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
        { "@type": "ListItem", position: 2, name: cat.breadcrumb, item: absUrl(`/${tool.category}`) },
        { "@type": "ListItem", position: 3, name: tool.name, item: url },
      ],
    },
  ];
  if (c.howto?.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to use the ${tool.name}`,
      totalTime: "PT1M",
      step: c.howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: plain(s.name), text: plain(s.text) })),
    });
  }
  blocks.push({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  });
  return blocks;
}

function defaultSidebar(id: string): SidebarBox[] {
  const tool = getTool(id);
  const siblings = toolsInCategory(tool.category).map((t) => t.id);
  const rail = siblings.length >= 2 ? { title: CATEGORIES[tool.category].rail, links: siblings } : null;
  const popular = { title: "Popular Calculators", links: POPULAR.filter((p) => !rail?.links.includes(p)) };
  return [rail, popular].filter((b): b is SidebarBox => !!b && b.links.length > 0);
}

function Sidebar({ id, boxes }: { id: string; boxes: SidebarBox[] }) {
  return (
    <aside className="calc-sidebar">
      {boxes.map((box) => (
        <nav key={box.title} className="side-box" aria-label={box.title}>
          <h2>{box.title}</h2>
          <ul>
            {box.links.map((l) => (
              <li key={l}>
                {l === id ? (
                  <a href={toolPath(l)} aria-current="page">
                    <ToolIcon name={getTool(l).icon} size={16} />
                    {getTool(l).name}
                  </a>
                ) : (
                  <Link href={toolPath(l)}>
                    <ToolIcon name={getTool(l).icon} size={16} />
                    {getTool(l).name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <AdSlot placement="tool-sidebar" />
    </aside>
  );
}

// Under the calculator on money and health tools: the result is an estimate,
// not advice. Other categories rely on the footer and the Terms page.
export const DISCLAIMERS: Partial<Record<CategoryId, string>> = {
  financial: "Results are estimates for information only, not financial or tax advice. Check important decisions with a qualified professional.",
  business: "Results are estimates for information only, not financial or tax advice. Check important decisions with a qualified professional.",
  health: "Results are estimates for information only, not medical advice. Talk to a doctor or other qualified professional about your health.",
};

/** The full tool page: breadcrumb, header, calculator, article and sidebar. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-10" as "10 December 2026", the same in every browser. */
function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function ToolPage({ id, content, children }: { id: string; content: ToolContent; children: ReactNode }) {
  const tool = getTool(id);
  const cat = CATEGORIES[tool.category];
  return (
    <main className="calc-page" style={{ position: "relative" }}>
      {/* Tool pages have no colored band, so the art sits in the top 320px. */}
      <SideDeco height={320} />
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <Link href={`/${tool.category}`}>{cat.label}</Link>
          <span className="sep">/</span>
          {tool.name}
        </nav>
        <header className="calc-header">
          <div className="calc-header-row">
            <h1 dangerouslySetInnerHTML={{ __html: content.h1 }} />
            <ToolActions id={id} name={tool.name} path={toolPath(id)} />
          </div>
          <p dangerouslySetInnerHTML={{ __html: content.intro }} />
          <div className="tool-meta">
            {content.sources && content.sources.links.length > 0 && (
              <a className="source-badge" href="#sources" id="source-badge">
                <BookOpen size={15} aria-hidden="true" />
                <span>
                  <span className="sb-long">Based on </span>
                  <strong>
                    {content.sources.links.length}
                    {content.sources.official !== false && <span className="sb-long"> official</span>} {content.sources.links.length === 1 ? "source" : "sources"}
                  </strong>
                  {content.sources.review.checked && (
                    <span className="source-badge-date">
                      , checked{" "}
                      <time dateTime={content.sources.review.checked} data-d="long">
                        {longDate(content.sources.review.checked)}
                      </time>
                    </span>
                  )}
                </span>
              </a>
            )}
            <ToolExtras id={id} name={tool.name} path={toolPath(id)} />
          </div>
        </header>
        {children}
        <div className="tool-fineprint">
          {content.sources?.review.rates && (
            <p className="tool-disclaimer rates-note">
              Uses {content.sources.review.rates}. Checked{" "}
              <time dateTime={content.sources.review.checked} data-d="long">
                {longDate(content.sources.review.checked)}
              </time>{" "}
              against{" "}
              <a href="#sources">
                {content.sources.links.length} {content.sources.official === false ? "" : "official "}
                {content.sources.links.length === 1 ? "source" : "sources"}
              </a>
              .
            </p>
          )}
          {DISCLAIMERS[tool.category] && (
            <p className="tool-disclaimer">
              {DISCLAIMERS[tool.category]} <Link href="/terms">Terms of use</Link>
            </p>
          )}
        </div>
        <ResultBar />
        <LocalDates />
        <RecentTracker id={id} />
        <AdSlot placement="tool-below-calculator" />
        <div className="page-body">
          <Article content={content} />
          <Sidebar id={id} boxes={content.sidebar || defaultSidebar(id)} />
        </div>
      </div>
      {jsonLd(id, content).map((b, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(b).replace(/</g, "\\u003c") }} />
      ))}
    </main>
  );
}
