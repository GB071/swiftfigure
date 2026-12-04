import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { BadgeCheck, Calculator, Globe, Lock, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { description, title } from "@/content/info/about";
import { SITE } from "@/site/config";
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

export default function Page() {
  return (
    <main>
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
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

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
