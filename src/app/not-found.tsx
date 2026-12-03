import type { Metadata } from "next";
import Link from "next/link";
import { SideDeco } from "@/components/site-deco";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main>
      <section className="info-hero">
        <SideDeco />
        <div className="container">
          <h1>Page not found</h1>
          <p>The page you were looking for does not exist or has moved.</p>
        </div>
      </section>
      <div className="container">
        <div className="info-body">
          <p>
            Try the search on the <Link href="/">homepage</Link>, or browse the categories there.
          </p>
        </div>
      </div>
    </main>
  );
}
