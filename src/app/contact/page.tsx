import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { socialMeta } from "@/site/seo";
import { description, title } from "@/content/info/contact";
import { SITE } from "@/site/config";
import { Bug, Lightbulb, Mail } from "lucide-react";
import { SideDeco } from "@/components/site-deco";

export const metadata: Metadata = {
  title: { absolute: `Contact ${SITE.name} - Feedback, Bugs and Tool Requests` },
  description,
  alternates: { canonical: "/contact" },
  ...socialMeta({ title: `Contact ${SITE.name} - Feedback, Bugs and Tool Requests`, description: description, path: "/contact" }),
};

export default function Page() {
  return (
    <main>
      <section className="info-hero">
        <SideDeco />
        <div className="container">
          <h1>Get in touch</h1>
          <p>Found a bug, missing a tool, or got an idea? We&apos;re listening.</p>
        </div>
      </section>
      <div className="container">
        <div className="contact-layout">
          <div className="contact-form-wrap">
            <ContactForm to={SITE.email} />
          </div>
          <aside className="contact-aside">
            <h2>Other ways to reach us</h2>
            <a className="contact-link" href={`mailto:${SITE.email}`}>
              <div className="icon">
                <Mail size={18} aria-hidden="true" />
              </div>
              <div className="text">
                <div className="label">Email</div>
                <div className="value">{SITE.email}</div>
              </div>
            </a>
            <a className="contact-link" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Tool request")}`}>
              <div className="icon">
                <Lightbulb size={18} aria-hidden="true" />
              </div>
              <div className="text">
                <div className="label">Suggest a tool</div>
                <div className="value">What&apos;s missing?</div>
              </div>
            </a>
            <a className="contact-link" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Bug report")}`}>
              <div className="icon">
                <Bug size={18} aria-hidden="true" />
              </div>
              <div className="text">
                <div className="label">Report a bug</div>
                <div className="value">Found something off?</div>
              </div>
            </a>
          </aside>
        </div>
      </div>
    </main>
  );
}
