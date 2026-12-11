import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { ToolIcon } from "@/components/tool-icon";
import { CATEGORIES, SITE } from "@/site/config";
import type { CategoryId } from "@/site/types";

export const metadata: Metadata = {
  title: { absolute: `All Categories - Free Calculators and Online Tools | ${SITE.name}` },
  description:
    "Browse every SwiftFigure category: financial, business, health and math calculators, developer, security, text, SEO and time tools, generators and more.",
  alternates: { canonical: "/categories" },
  ...socialMeta({ title: `All Categories - Free Calculators and Online Tools | ${SITE.name}`, description: "Browse every SwiftFigure category: financial, business, health and math calculators, developer, security, text, SEO and time tools, generators and more.", path: "/categories" }),
};

const ORDER: CategoryId[] = ["financial", "business", "health", "math", "developer", "text", "seo", "security", "time", "generators", "image", "productivity", "energy", "everyday", "construction", "conversion", "physics"];

export default function Page() {
  return (
    <main className="category-page">
      <section className="category-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            All categories
          </nav>
          <div className="category-hero-body">
            <span className="calc-card-icon category-header-icon">
              <LayoutGrid size={26} strokeWidth={1.9} />
            </span>
            <div>
              <h1>All categories</h1>
              <p className="category-tagline">Pick a category to see its tools.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="category-tools">
        <div className="container">
          <div className="calc-grid">
            {ORDER.map((id) => {
              const c = CATEGORIES[id];
              return (
                <Link key={id} href={`/${id}`} className="calc-card tool-card">
                  <div className="calc-card-icon">
                    <ToolIcon name={c.icon} size={20} />
                  </div>
                  <div className="calc-card-text">
                    <div className="calc-card-title">{c.title}</div>
                    <div className="calc-card-desc">{c.tagline}</div>
                  </div>
                  <span className="tool-card-cta" aria-hidden="true">
                    Browse <ArrowRight size={14} strokeWidth={2.2} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
