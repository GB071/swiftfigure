// Contact form: input checks and the email the Worker sends. Pure functions,
// shared by the Worker (worker/index.ts) and the tests.

export const CONTACT_TOPICS = ["General feedback", "Bug report", "Tool request"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000 } as const;

export type ContactInput = { name: string; email: string; topic: ContactTopic; message: string };

// A plain address: no spaces, angle brackets, commas or line breaks, so it is
// safe in a Reply-To header.
const EMAIL_RE = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]{2,}$/;

/** Checks the posted form. Returns the cleaned fields or the first problem. */
export function validateContact(raw: unknown): { ok: true; data: ContactInput } | { ok: false; error: string } {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(o.name).replace(/[\r\n\t]+/g, " ");
  const email = str(o.email);
  const message = str(o.message).replace(/\r\n?/g, "\n");
  const topic = str(o.topic);

  if (!name) return { ok: false, error: "Please enter your name." };
  if (name.length > CONTACT_LIMITS.name) return { ok: false, error: `Your name can be up to ${CONTACT_LIMITS.name} characters.` };
  if (!email || email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (!(CONTACT_TOPICS as readonly string[]).includes(topic)) return { ok: false, error: "Please choose a topic." };
  if (!message) return { ok: false, error: "Please write a message." };
  if (message.length > CONTACT_LIMITS.message) return { ok: false, error: `Your message can be up to ${CONTACT_LIMITS.message} characters.` };
  return { ok: true, data: { name, email, topic: topic as ContactTopic, message } };
}

function base64Utf8(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/** RFC 2047 encoded-word, so names and subjects in any language survive. */
export function encodeHeader(s: string): string {
  return /^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${base64Utf8(s)}?=`;
}

export type Mail = {
  from: string;
  fromName: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  date: Date;
  messageId: string;
};

/** A plain-text email as raw MIME, the form Cloudflare's EmailMessage takes. */
export function buildMime(m: Mail): string {
  const body = base64Utf8(m.text).replace(/.{76}/g, "$&\r\n");
  return [
    `From: ${encodeHeader(m.fromName)} <${m.from}>`,
    `To: ${m.to}`,
    `Reply-To: ${m.replyTo}`,
    `Subject: ${encodeHeader(m.subject)}`,
    `Date: ${m.date.toUTCString()}`,
    `Message-ID: ${m.messageId}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    body,
  ].join("\r\n");
}

/** The email you receive for one form submission. */
export function contactMail(input: ContactInput, opts: { from: string; to: string; siteName: string; date: Date; messageId: string }): Mail {
  return {
    from: opts.from,
    fromName: `${opts.siteName} contact form`,
    to: opts.to,
    replyTo: input.email,
    subject: `[${opts.siteName}] ${input.topic} from ${input.name}`,
    text: `${input.message}\n\n--\nName: ${input.name}\nEmail: ${input.email}\nTopic: ${input.topic}\nSent from the contact form. Reply to this email to answer them.\n`,
    date: opts.date,
    messageId: opts.messageId,
  };
}
