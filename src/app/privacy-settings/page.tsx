import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PrivacySettings } from "@/components/privacy-settings";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `Privacy Settings | ${SITE.name}` },
  description: "See what SwiftFigure stores in this browser and clear it, and manage your choices about ad and analytics cookies when the site uses them.",
  alternates: { canonical: "/privacy-settings" },
  // A control panel, not content: keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main className="category-page saved-page more-page">
      <section className="category-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            Privacy settings
          </nav>
          <div className="category-hero-body">
            <span className="calc-card-icon category-header-icon">
              <ShieldCheck size={26} strokeWidth={1.9} />
            </span>
            <div>
              <h1>Privacy settings</h1>
              <p className="category-tagline">See and clear what this site keeps on your device.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="category-tools">
        <div className="container more-container">
          <PrivacySettings />
          <p className="settings-help">
            Read the <Link href="/privacy">Privacy Policy</Link> and <Link href="/cookies">Cookie Policy</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
