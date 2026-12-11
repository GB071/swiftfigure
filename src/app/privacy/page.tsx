import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta } from "@/site/seo";
import { description, title, updated } from "@/content/info/privacy";
import { SITE } from "@/site/config";
import { SideDeco } from "@/components/site-deco";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy - How ${SITE.name} Handles Your Data` },
  description,
  alternates: { canonical: "/privacy" },
  ...socialMeta({ title: `Privacy Policy - How ${SITE.name} Handles Your Data`, description: description, path: "/privacy" }),
};

export default function Page() {
  return (
    <main>
      <section className="info-hero">
        <SideDeco />
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>What happens to your data when you use {SITE.name}.</p>
        </div>
      </section>
      <div className="container">
        <div className="info-body">
          <p className="text-muted" style={{ marginBottom: 24 }}>
            <strong>Last updated:</strong> {updated}
          </p>

          <h2>The short version</h2>
          <ul>
            <li>Unless a tool&apos;s page says otherwise, it runs in your browser and what you type into it is not sent to us, unless you choose to send it in a mistake report.</li>
            {SITE.webAnalytics ? (
              <li>We do not set cookies or show ads. We count page views with a cookieless analytics service from our hosting provider, which does not identify you.</li>
            ) : (
              <li>We do not set cookies, show ads or use analytics.</li>
            )}
            <li>A few features remember things on your own device, such as your saved tools. You can see and clear them on the <Link href="/privacy-settings">Privacy settings</Link> page.</li>
          </ul>

          <h2>Who we are</h2>
          <p>
            {SITE.name} (&quot;we&quot;, &quot;us&quot;) runs this website of free online calculators and tools. For anything about
            this policy or your data, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>

          <h2>What you type into the tools</h2>
          <p>
            Calculations, conversions, formatting and generators all work inside your browser. The numbers, text, files
            and images you enter are processed on your device and are not uploaded to us or to anyone else. The only
            exception is a mistake report you choose to send, which includes the numbers on the page (see below).
          </p>

          <h2>What is stored on your device</h2>
          <p>
            Some features save information in your browser&apos;s local storage so it is there next time: your saved and
            recently used tools, your currency, and the contents of the to-do list, pros and cons list, world clock and
            Pomodoro timer. This stays on your device; the only item ever sent to us is the random voter code that goes with a helpful vote (see below). It is needed for features you choose to
            use, so it does not require consent. The full list is in our <Link href="/cookies">Cookie Policy</Link>, and
            you can clear any of it on the <Link href="/privacy-settings">Privacy settings</Link> page or in your browser
            settings.
          </p>

          <h2>Hosting</h2>
          <p>
            The site is delivered by our hosting provider, which also runs the contact form, mistake reports and
            helpful votes described below. Like any web host, it processes technical details such as your IP address
            and browser type in order to deliver pages and protect the site against attacks. We do not use this to
            identify you. Our legal basis is our legitimate interest in running a secure, working website.
          </p>

          <h2>If you email us</h2>
          {SITE.turnstileSiteKey ? (
            <p>
              When you send the contact form, your name, email address, topic and message go through our hosting
              provider and are delivered to our inbox as an email. Before sending, an anti-spam check from our hosting
              provider confirms that the form is not being sent by a bot; it processes technical details such as your
              IP address and browser for that check only. The same applies if you email us directly. We use what you send only to reply, and delete it when it is
              no longer needed for that. Our legal basis is our legitimate interest in answering you.
            </p>
          ) : (
            <p>
              The contact form opens your own email app; nothing is sent until you send the email yourself. When you write
              to us we receive your email address and your message. We use them only to reply, and delete them when they
              are no longer needed for that. Our legal basis is our legitimate interest in answering you.
            </p>
          )}

          <h2>Reporting a mistake</h2>
          <p>
            The Report a mistake button under each tool sends your message to our inbox in the same way as the contact
            form{SITE.turnstileSiteKey ? ", with the same anti-spam check" : ""}. It also sends the address of
            the page, including the numbers you entered in the calculator, so we can check the same calculation. Your
            email address is optional; give it only if you would like a reply. We use a report only to check and fix the
            tool and, if you gave an email address, to reply, and delete it when it is no longer needed for that. Our
            legal basis is our legitimate interest in keeping the tools accurate.
          </p>

          <h2>Helpful votes</h2>
          <p>
            When you press thumbs up or thumbs down on a tool, we add one to that tool&apos;s count in a database
            run by our hosting provider. We store only the tool, the count and the time of the last vote. Your browser makes
            a random voter code that is sent with your votes, so each person counts once and can change or take
            back their vote that day. For that day we also store your vote under a one-way code made from the voter
            code, and a count of new votes under a one-way code made from your IP address, so one network cannot
            flood a tool with votes. Both codes are made with a random value that changes every day, cannot be
            turned back into the voter code or your IP address, and are deleted the next day. We show only the
            number of people who found a tool helpful. Your browser remembers which tools you voted on (see the{" "}
            <Link href="/cookies">Cookie Policy</Link>), so you are not asked again. Our legal basis is our
            legitimate interest in knowing which tools work for people.
          </p>

          <h2>Sharing a page</h2>
          <p>
            The Share button uses your device&apos;s share menu or opens the service you pick (for example WhatsApp,
            X, Facebook, LinkedIn or email). From then on that service&apos;s own privacy policy applies.
          </p>

          <h2>Ads and analytics</h2>
          {SITE.webAnalytics ? (
            <p>
              We use a cookieless analytics service from our hosting provider to see which pages are visited and roughly where from (country), which browsers and devices are used and
              how fast pages load. It sets no cookies, stores nothing on your device, does not use fingerprinting and
              does not track you across sites. We only see totals, not individual visitors. Our legitimate interest is
              understanding which tools are used so we can improve them.
            </p>
          ) : (
            <p>We do not use analytics at the moment.</p>
          )}
          <p>
            We do not show ads at the moment. If we add ads, or any analytics that uses cookies, we will update this
            policy first and, for visitors in the UK, the EU and Switzerland, ask for your consent before those cookies
            are used. You will be able to change that choice at any time on the Privacy settings page.
          </p>

          <h2>International transfers</h2>
          <p>
            Our hosting provider may process data outside the UK and the European Economic Area, including in the
            United States. Those transfers are covered by the EU-US Data Privacy Framework and its UK extension, under
            which our provider is certified, and otherwise by the standard contractual clauses approved for the EU and
            the UK.
          </p>

          <h2>Your rights</h2>
          <p>
            If you are in the UK or the EU, you have the right to ask for a copy of the personal data we hold about you,
            to have it corrected or deleted, to restrict or object to how we use it, and to withdraw consent at any time.
            Because the tools do not send us what you type, in practice the only personal data we may hold is a message
            or mistake report you sent us; votes are kept without anything that identifies you. To use any of these
            rights, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
          <p>
            You can also complain to a data protection authority: in the UK the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" rel="noopener" target="_blank">
              Information Commissioner&apos;s Office
            </a>
            , and in the EU the{" "}
            <a href="https://www.edpb.europa.eu/about-edpb/our-members_en" rel="noopener" target="_blank">
              authority in your country
            </a>
            .
          </p>
          <p>We do not sell or share personal information, as those terms are used in US state privacy laws.</p>

          <h2>Children</h2>
          <p>The site is not aimed at children under 13, and we do not knowingly collect personal data from them.</p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle data, we will update this page and the date at the top before the change takes
            effect.
          </p>
        </div>
      </div>
    </main>
  );
}
