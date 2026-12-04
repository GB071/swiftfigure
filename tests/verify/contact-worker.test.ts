// Contact form Worker: input checks and the raw email it sends.
import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS, buildMime, contactMail, encodeHeader, validateContact } from "../../worker/contact";

const good = { name: "Ada Lovelace", email: "ada@example.com", topic: "Bug report", message: "The loan chart is upside down." };

describe("validateContact", () => {
  it("accepts a normal message and trims it", () => {
    const r = validateContact({ ...good, name: "  Ada Lovelace ", message: "Hi\r\nthere  " });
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
    expect(validateContact({ ...good, email: "a@b.com\r\nBcc: victim@example.com" })).toMatchObject({ ok: false });
    expect(validateContact({ ...good, email: "Ada <a@b.com>" })).toMatchObject({ ok: false });
    const r = validateContact({ ...good, name: "Ada\r\nBcc: victim@example.com" });
    expect(r.ok && r.data.name).toBe("Ada Bcc: victim@example.com");
  });
});

describe("email", () => {
  const mail = contactMail(
    { ...good, topic: "Bug report", name: "Zoë" },
    { from: "form@swiftfigure.com", to: "owner@example.com", siteName: "SwiftFigure", date: new Date(Date.UTC(2026, 11, 4, 10, 0, 0)), messageId: "<id@swiftfigure.com>" },
  );
  const raw = buildMime(mail);
  const [head, body] = raw.split("\r\n\r\n");

  it("has the headers Cloudflare requires, with Reply-To set to the visitor", () => {
    expect(head).toContain("From: SwiftFigure contact form <form@swiftfigure.com>");
    expect(head).toContain("To: owner@example.com");
    expect(head).toContain("Reply-To: ada@example.com");
    expect(head).toContain("Message-ID: <id@swiftfigure.com>");
    expect(head).toContain("Date: Fri, 04 Dec 2026 10:00:00 GMT");
    expect(head).toContain(`Subject: ${encodeHeader("[SwiftFigure] Bug report from Zoë")}`);
    expect(head.split("\r\n").every((l) => /^[\x20-\x7e]+$/.test(l))).toBe(true);
  });

  it("encodes non-ASCII text and decodes back to the message", () => {
    expect(encodeHeader("plain")).toBe("plain");
    expect(encodeHeader("Zoë")).toMatch(/^=\?UTF-8\?B\?.+\?=$/);
    const lines = body.split("\r\n");
    expect(lines.every((l) => l.length <= 76)).toBe(true);
    const text = new TextDecoder().decode(Uint8Array.from(atob(lines.join("")), (c) => c.charCodeAt(0)));
    expect(text).toContain("The loan chart is upside down.");
    expect(text).toContain("Name: Zoë");
    expect(text).toContain("Email: ada@example.com");
  });
});
