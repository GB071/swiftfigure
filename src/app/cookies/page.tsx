import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { updated } from "@/content/info/privacy";
import { STORED_ITEMS } from "@/lib/site-storage";
import { SITE } from "@/site/config";
import { SideDeco } from "@/components/site-deco";

export const metadata: Metadata = {
  title: { absolute: `Cookie Policy - Cookies and Browser Storage on ${SITE.name}` },
  description: "SwiftFigure cookie policy: we set no cookies, show no ads and use no tracking. See exactly what a few features store in your browser and how to clear it.",
  alternates: { canonical: "/cookies" },
  ...socialMeta({ title: `Cookie Policy - Cookies and Browser Storage on ${SITE.name}`, description: "SwiftFigure cookie policy: we set no cookies, show no ads and use no tracking. See exactly what a few features store in your browser and how to clear it.", path: "/cookies" }),
};

export default function Page() {
  return (
    <main>
      <section className="info-hero">
        <SideDeco />
        <div className="container">
          <h1>Cookie Policy</h1>
          <p>What {SITE.name} stores in your browser, and why.</p>
        </div>
      </section>
      <div className="container">
        <div className="info-body">
          <p className="text-muted" style={{ marginBottom: 24 }}>
            <strong>Last updated:</strong> {updated}
          </p>

          <h2>Cookies</h2>
          <p>
            {SITE.name} does not set any cookies. There are no advertising, analytics or tracking cookies.
            {SITE.webAnalytics
              ? " We count page views with a cookieless analytics service from our hosting provider, which stores nothing on your device."
              : ""}{" "}
            The contact form and the Report a mistake panel use an anti-spam check from our hosting provider; it loads
            only when you start filling in the form or open the panel.
          </p>

          <h2>What we store in your browser</h2>
          <p>
            Some features use your browser&apos;s local storage, which works like a cookie but is not sent to a server
            automatically. The only item we ever receive is the random voter code, sent with a helpful vote you choose
            to make.
            Each item is only created when you use the feature, stays on your device, and is needed for that feature to
            work, so it does not require consent.
          </p>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Used by</th>
                  <th>Purpose</th>
                  <th>Kept</th>
                </tr>
              </thead>
              <tbody>
                {STORED_ITEMS.map((i) => (
                  <tr key={i.key}>
                    <td>
                      <code>{i.prefix ? i.key + "<date>" : i.key}</code>
                    </td>
                    <td>{i.usedBy}</td>
                    <td>{i.purpose}</td>
                    <td>{i.kept}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Clearing it</h2>
          <p>
            You can see what is stored on this device and clear any of it on the{" "}
            <Link href="/privacy-settings">Privacy settings</Link> page. Clearing your browser&apos;s site data for{" "}
            {SITE.name} removes all of it as well.
          </p>

          <h2>If this changes</h2>
          <p>
            If we add ads, or analytics that uses cookies, they may set cookies. Before that happens we will update this page, and visitors
            in the UK, the EU and Switzerland will be asked for consent before any of those cookies are used. You will be
            able to change your choice at any time on the Privacy settings page.
          </p>
          <p>
            More about how we handle data is in our <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
