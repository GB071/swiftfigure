import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Cookie, FileText, Info, Mail, Menu, Shield } from "lucide-react";
import { MoreSettings } from "@/components/more-settings";
import { SITE } from "@/site/config";

export const metadata: Metadata = {
  title: { absolute: `More | ${SITE.name}` },
  description: "SwiftFigure settings and information: choose your default currency, clear saved and recent tools, and read about us, contact, privacy and terms.",
  alternates: { canonical: "/more" },
  // App settings page: not useful in search results.
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/about", label: "About SwiftFigure", Icon: Info },
  { href: "/contact", label: "Contact us", Icon: Mail },
  { href: "/privacy", label: "Privacy policy", Icon: Shield },
  { href: "/cookies", label: "Cookie policy", Icon: Cookie },
  { href: "/terms", label: "Terms of use", Icon: FileText },
];

export default function Page() {
  return (
    <main className="category-page saved-page more-page">
      <section className="category-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            More
          </nav>
          <div className="category-hero-body">
            <span className="calc-card-icon category-header-icon">
              <Menu size={26} strokeWidth={1.9} />
            </span>
            <div>
              <h1>More</h1>
              <p className="category-tagline">Settings and information.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="category-tools">
        <div className="container more-container">
          <MoreSettings />
          <h2 className="list-heading">About</h2>
          <div className="list-group">
            {LINKS.map(({ href, label, Icon }) => (
              <Link key={href} href={href} className="list-row">
                <span className="calc-card-icon list-row-icon">
                  <Icon size={18} />
                </span>
                <span className="list-row-text">
                  <span className="list-row-title">{label}</span>
                </span>
                <ChevronRight className="list-row-chevron" size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="settings-help settings-privacy">
            &copy; {new Date().getFullYear()} {SITE.name}. Results are estimates for information only.
          </p>
        </div>
      </section>
    </main>
  );
}
