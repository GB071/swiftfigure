import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, LayoutGrid } from "lucide-react";
import { HomeSearch } from "@/components/home-search";
import { ToolIcon } from "@/components/tool-icon";
import { CATEGORIES } from "@/site/config";
import { getTool, toolPath } from "@/site/registry";
import type { CategoryId } from "@/site/types";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// The tools people most often come for, so a broken link still leads somewhere useful.
const POPULAR = [
  "financial/mortgage-calculator",
  "financial/loan-calculator",
  "financial/uk-take-home-pay-calculator",
  "financial/paycheck-calculator",
  "health/bmi-calculator",
  "math/percentage-calculator",
  "text/word-counter",
  "image/compress-image",
];

const CATEGORY_ORDER: CategoryId[] = ["financial", "business", "health", "math", "developer", "text", "seo", "security", "time", "generators", "image", "productivity", "energy", "everyday", "construction", "conversion", "physics"];

export default function NotFound() {
  return (
    <main>
      <section className={s.hero}>
        <div className="container">
          <span className={s.code} aria-hidden="true">
            404
          </span>
          <h1 className={s.title}>We couldn&apos;t find that page</h1>
          <p className={s.lead}>
            The link may be old or mistyped, or the page has moved. Search for the tool you need, or pick one of the popular ones below.
          </p>
          <div className={s.search}>
            <HomeSearch />
          </div>
          <div className={s.actions}>
            <Link href="/" className="btn btn-primary">
              <Home size={18} aria-hidden="true" /> Go to the homepage
            </Link>
            <Link href="/categories" className="btn btn-secondary">
              <LayoutGrid size={18} aria-hidden="true" /> All categories
            </Link>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className="container">
          <h2 className={s.heading}>Popular tools</h2>
          <div className="calc-grid">
            {POPULAR.map((id) => {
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

          <h2 className={s.heading} style={{ marginTop: 28 }}>
            Browse by category
          </h2>
          <div className="chip-row">
            {CATEGORY_ORDER.map((k) => (
              <Link key={k} href={`/${k}`} className="chip">
                <ToolIcon name={CATEGORIES[k].icon} size={15} />
                {CATEGORIES[k].label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
