import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { SavedList } from "@/components/saved-list";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `Saved Tools | ${SITE.name}` },
  description: "Your saved and recently used SwiftFigure tools. The list is stored only in this browser on this device, so nothing about you is sent anywhere.",
  alternates: { canonical: "/saved" },
  // Personal, empty for crawlers: keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main className="category-page saved-page">
      <section className="category-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            Saved
          </nav>
          <div className="category-hero-body">
            <span className="calc-card-icon category-header-icon saved-hero-icon">
              <Star size={26} strokeWidth={1.9} />
            </span>
            <div>
              <h1>Saved</h1>
              <p className="category-tagline">Your starred and recently used tools, on this device only.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="category-tools">
        <div className="container">
          <SavedList />
        </div>
      </section>
    </main>
  );
}
