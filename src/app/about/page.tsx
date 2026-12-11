import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { BadgeCheck, Calculator, Globe, Lock, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { description, title } from "@/content/info/about";
import { SITE, absUrl } from "@/site/config";
import { SideDeco } from "@/components/site-deco";

export const metadata: Metadata = {
  title: { absolute: `About ${SITE.name} - Free Online Calculators and Tools` },
  description,
  alternates: { canonical: "/about" },
  ...socialMeta({ title: `About ${SITE.name} - Free Online Calculators and Tools`, description: description, path: "/about" }),
};

const POINTS: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Lock, title: "Private by design", text: "Our tools work on your device wherever they can, so what you type stays with you. If a tool ever needs a server, its page will say so before you use it." },
  { Icon: Zap, title: "Results as you type", text: "No submit button and no page reloads. Change a number and the answer updates." },
  { Icon: Calculator, title: "Formulas explained", text: "Each calculator page explains the formula it uses, so you can check the answer." },
  { Icon: Smartphone, title: "Made for phones", text: "Every tool works on a phone first, and on tablets and desktops too." },
  { Icon: Globe, title: "Your currency", text: "Money tools show dollars, pounds, euros and other currencies. The BMI calculator takes metric or imperial units." },
  { Icon: BadgeCheck, title: "Free", text: "No sign-up, no paywall and no premium version." },
];

const CHECKS: { title: string; text: string }[] = [
  {
    title: "One formula, used everywhere",
    text: "Each calculator's formula is written once and used both by the calculator and to produce the worked examples and tables in its guide, so the figures in the article match what the tool works out.",
  },
  {
    title: "Official sources, with dates",
    text: "Tax and rate tools are built from official publications, such as tax authority and government pages. Each lists its sources and when they were last checked, and our automated checks flag it when the next check is due.",
  },
  {
    title: "Tested before changes go live",
    text: "Automated tests check the calculators' results before we publish a change to the site.",
  },
  {
    title: "Tell us when we are wrong",
    text: "Every tool has a Report a mistake button. We check each report against the official source and fix confirmed mistakes.",
  },
];

export default function Page() {
  const aboutPage = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.name}`,
    url: absUrl("/about"),
    description,
    about: { "@type": "Organization", "@id": absUrl("/#organization"), name: SITE.name, url: absUrl("/") },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPage) }} />
      <section className="info-hero">
        <SideDeco />
        <div className="container">
          <h1>About {SITE.name}</h1>
          <p>Free calculators and tools for money, health, math, text and code.</p>
        </div>
      </section>
      <div className="container">
        <div className="info-body">
          <h2>What we do</h2>
          <p>
            {SITE.name} is a set of simple online tools: loan and mortgage calculators, BMI, unit converters, JSON
            formatters, password generators and more. Open a tool, enter your numbers and read the answer. There is
            nothing to install and no account to create.
          </p>

          <h2>How the tools work</h2>
          <div className="value-grid">
            {POINTS.map(({ Icon, title, text }) => (
              <div key={title} className="value-card">
                <div className="icon">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 id="how-we-check">How we check our numbers</h2>
          <ol className="check-steps">
            {CHECKS.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>

          <h2>Disclaimer</h2>
          <p>
            Results are estimates for information only. Tax rules, interest rates and regulations change, so check
            important figures with a qualified professional before making financial or medical decisions.
          </p>

          <h2>Get in touch</h2>
          <p>
            Found a mistake, or want a tool we do not have? <Link href="/contact">Contact us</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
