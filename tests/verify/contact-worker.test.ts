// Contact form Worker: input checks and the raw email it sends.
import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS, REPORT_TOPIC, buildMime, contactHtml, contactMail, encodeHeader, validateContact } from "../../worker/contact";

const good = { name: "Ada Lovelace", email: "ada@example.com", topic: "Bug report", message: "The loan chart is upside down." };
const CRLF = "\r\n";

describe("validateContact", () => {
  it("accepts a normal message and trims it", () => {
    const r = validateContact({ ...good, name: "  Ada Lovelace ", message: "Hi" + CRLF + "there  " });
    expect(r).toEqual({ ok: true, data: { ...good, message: "Hi\nthere" } });
  });

  it("rejects missing or bad fields with a readable reason", () => {
    expect(validateContact(null)).toMatchObject({ ok: false, error: "Please enter your name." });
    expect(validateContact({ ...good, email: "not-an-email" })).toMatchObject({ ok: false });
    expect(validateContact({ ...good, topic: "Free money" })).toMatchObject({ ok: false, error: "Please choose a topic." });
    expect(validateContact({ ...good, message: "   " })).toMatchObject({ ok: false, error: "Please write a message." });
    expect(validateContact({ ...good, message: "x".repeat(CONTACT_LIMITS.message + 1) })).toMatchObject({ ok: false });
    expect(validateContact({ ...good, name: "x".repeat(CONTACT_LIMITS.name + 1) })).toMatchObject({ ok: false });
  });

  it("blocks header injection through the email and name", () => {
    expect(validateContact({ ...good, email: "a@b.com" + CRLF + "Bcc: victim@example.com" })).toMatchObject({ ok: false });
    expect(validateContact({ ...good, email: "Ada <a@b.com>" })).toMatchObject({ ok: false });
    const r = validateContact({ ...good, name: "Ada" + CRLF + "Bcc: victim@example.com" });
    expect(r.ok && r.data.name).toBe("Ada Bcc: victim@example.com");
  });
});

// Decodes one base64 MIME part's body back to text.
function decodePart(raw: string, type: string): string {
  const start = raw.indexOf("Content-Type: " + type);
  const body = raw.slice(raw.indexOf(CRLF + CRLF, start) + 4).split(CRLF + "--")[0];
  const bin = atob(body.split(CRLF).join(""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

describe("email", () => {
  const opts = {
    from: "form@swiftfigure.com",
    to: "owner@example.com",
    siteName: "SwiftFigure",
    siteUrl: "https://swiftfigure.com",
    date: new Date(Date.UTC(2026, 11, 4, 10, 0, 0)),
    messageId: "<id@swiftfigure.com>",
  };
  const raw = buildMime(contactMail({ ...good, topic: "Bug report", name: "Zoë" }, opts));
  const head = raw.slice(0, raw.indexOf(CRLF + CRLF));

  it("has the headers Cloudflare requires, with Reply-To set to the visitor", () => {
    expect(head).toContain("From: SwiftFigure contact form <form@swiftfigure.com>");
    expect(head).toContain("To: owner@example.com");
    expect(head).toContain("Reply-To: ada@example.com");
    expect(head).toContain("Message-ID: <id@swiftfigure.com>");
    expect(head).toContain("Date: Fri, 04 Dec 2026 10:00:00 GMT");
    expect(head).toContain("Subject: " + encodeHeader("[SwiftFigure] Bug report from Zoë"));
    expect(head).toContain('Content-Type: multipart/alternative; boundary="=_sf_');
    // Plain ASCII lines within the 998-character limit.
    expect(raw.split(CRLF).every((l) => l.length <= 998 && [...l].every((ch) => ch >= " " && ch <= "~"))).toBe(true);
  });

  it("carries a plain-text and an HTML version of the same message", () => {
    expect(encodeHeader("plain")).toBe("plain");
    expect(encodeHeader("Zoë").startsWith("=?UTF-8?B?")).toBe(true);
    const text = decodePart(raw, "text/plain");
    expect(text).toContain("The loan chart is upside down.");
    expect(text).toContain("Name: Zoë");
    const html = decodePart(raw, "text/html");
    expect(html).toContain("New message from Zoë");
    expect(html).toContain("The loan chart is upside down.");
    expect(html).toContain('href="mailto:ada@example.com?subject=Re%3A%20Bug%20report"');
    expect(html).toContain("https://swiftfigure.com/logo-3x.png");
  });

  it("escapes everything the visitor typed in the HTML", () => {
    const html = contactHtml(
      { name: '<img src=x onerror="alert(1)">', email: "a@b.com", topic: "Tool request", message: "<script>alert(1)</script> & 'quotes'" },
      { siteName: "SwiftFigure", siteUrl: "https://swiftfigure.com", date: opts.date },
    );
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img src=x");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt; &amp; &#39;quotes&#39;");
  });
});

// Added 2026-12-11: the Report a mistake panel on tool pages.
describe("mistake reports", () => {
  const report = { topic: REPORT_TOPIC, name: "", email: "", message: "The 2026 rate looks wrong.", page: "/financial/loan-calculator?amount=25000&rate=7" };
  const opts = {
    from: "form@swiftfigure.com",
    to: "owner@example.com",
    siteName: "SwiftFigure",
    siteUrl: "https://swiftfigure.com",
    date: new Date(Date.UTC(2026, 11, 11, 10, 0, 0)),
    messageId: "<id2@swiftfigure.com>",
  };

  it("need only a message; name and email are optional, the page is kept", () => {
    expect(validateContact(report)).toEqual({ ok: true, data: { ...report } });
    expect(validateContact({ ...report, email: "ada@example.com" })).toMatchObject({ ok: true });
    expect(validateContact({ ...report, email: "not-an-email" })).toMatchObject({ ok: false, error: "Please enter a valid email address." });
    expect(validateContact({ ...report, message: " " })).toMatchObject({ ok: false, error: "Please write a message." });
    // The contact form still needs a name and an email.
    expect(validateContact({ ...good, name: "" })).toMatchObject({ ok: false, error: "Please enter your name." });
    expect(validateContact({ ...good, email: "" })).toMatchObject({ ok: false });
  });

  it("accept only a path on this site as the page", () => {
    for (const page of ["https://evil.example/x", "//evil.example", "/a b", '/x"><script>', "/x?a=<b>", "/x\nBcc: v@e.com", "/" + "a".repeat(CONTACT_LIMITS.page)])
      expect(validateContact({ ...report, page }), page).toMatchObject({ ok: false, error: "Invalid page." });
    expect(validateContact({ ...report, page: "/time/business-days" })).toMatchObject({ ok: true });
  });

  it("email: subject names the page, replies go to the owner when no email is given, the link opens the same inputs", () => {
    const raw = buildMime(contactMail(report as never, opts));
    const head = raw.slice(0, raw.indexOf(CRLF + CRLF));
    expect(head).toContain("Subject: [SwiftFigure] Mistake report on /financial/loan-calculator");
    expect(head).toContain("Reply-To: owner@example.com");
    const text = decodePart(raw, "text/plain");
    expect(text).toContain("Email: not given");
    expect(text).toContain("Page: https://swiftfigure.com/financial/loan-calculator?amount=25000&rate=7");
    const html = decodePart(raw, "text/html");
    expect(html).toContain("Mistake reported from A visitor");
    expect(html).toContain('href="https://swiftfigure.com/financial/loan-calculator?amount=25000&amp;rate=7"');
    expect(html).toContain("Not given (no reply possible)");
    expect(html).not.toContain("Reply to A visitor");
  });
});
