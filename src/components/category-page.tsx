import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { ArrowRight } from "lucide-react";
import { SideDeco } from "./site-deco";
import { ToolIcon } from "./tool-icon";
import { absUrl, CATEGORIES, SITE } from "@/site/config";
import { toolPath, toolsInHomeOrder } from "@/site/registry";
import type { CategoryId } from "@/site/types";

export function categoryMetadata(id: CategoryId): Metadata {
  const c = CATEGORIES[id];
  return {
    title: { absolute: `${c.title} - Free Online | ${SITE.name}` },
    description: c.description,
    alternates: { canonical: `/${id}` },
    ...socialMeta({ title: c.title, description: c.description, path: `/${id}` }),
  };
}

/**
 * A category's landing page. Desktop: a header band and the same tool cards
 * as the homepage. Phones: the cards become a list (see globals.css).
 */
export function CategoryPage({ id }: { id: CategoryId }) {
  const c = CATEGORIES[id];
  const tools = toolsInHomeOrder(id);
  const others = (Object.keys(CATEGORIES) as CategoryId[]).filter((k) => k !== id);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: c.title, item: absUrl(`/${id}`) },
    ],
  };
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.title,
    itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absUrl(toolPath(t.id)) })),
  };
  return (
    <main className="category-page">
      <section className="category-hero">
        <SideDeco />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            {c.label}
          </nav>
          <div className="category-hero-body">
            <span className="calc-card-icon category-header-icon">
              <ToolIcon name={c.icon} size={26} />
            </span>
            <div>
              <h1>{c.title}</h1>
              <p className="category-tagline">{c.tagline}</p>
              <p className="category-about">{c.description}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="category-tools">
        <div className="container">
          <div className="calc-grid">
            {tools.map((t) => (
              <Link key={t.id} className="calc-card tool-card" href={toolPath(t.id)}>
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
            ))}
          </div>
          <h2 className="list-heading">More categories</h2>
          <div className="chip-row">
            {others.map((k) => (
              <Link key={k} href={`/${k}`} className="chip">
                <ToolIcon name={CATEGORIES[k].icon} size={15} />
                {CATEGORIES[k].label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
    </main>
  );
}
