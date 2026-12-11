// Contact form: input checks and the email the Worker sends. Pure functions,
// shared by the Worker (worker/index.ts) and the tests.

export const CONTACT_TOPICS = ["General feedback", "Bug report", "Tool request"] as const;
/**
 * Sent by the "Report a mistake" panel on tool pages (2026-12-11). Name and
 * email are optional for it, so reporting takes one box; it carries the page.
 */
export const REPORT_TOPIC = "Mistake report";
export type ContactTopic = (typeof CONTACT_TOPICS)[number] | typeof REPORT_TOPIC;

export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000, page: 500 } as const;

/** name and email are "" when a mistake report leaves them out. page is a site path such as /financial/loan-calculator, with the calculator inputs as a query when there are any. */
export type ContactInput = { name: string; email: string; topic: ContactTopic; message: string; page?: string };

/** Name shown in the email when a report gives none. */
const ANON = "A visitor";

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
  const page = str(o.page);
  const report = topic === REPORT_TOPIC;

  if (!name && !report) return { ok: false, error: "Please enter your name." };
  if (name.length > CONTACT_LIMITS.name) return { ok: false, error: `Your name can be up to ${CONTACT_LIMITS.name} characters.` };
  if (!(report && !email) && (!email || email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)))
    return { ok: false, error: "Please enter a valid email address." };
  if (!report && !(CONTACT_TOPICS as readonly string[]).includes(topic)) return { ok: false, error: "Please choose a topic." };
  // A path on this site, optionally with the calculator inputs as a query
  // (share-inputs.ts), so the report opens the same calculation. Shown as a link.
  if (page && (page.length > CONTACT_LIMITS.page || !/^\/[a-z0-9\-/]*(\?[A-Za-z0-9=&._%+~\-]*)?$/.test(page)))
    return { ok: false, error: "Invalid page." };
  if (!message) return { ok: false, error: "Please write a message." };
  if (message.length > CONTACT_LIMITS.message) return { ok: false, error: `Your message can be up to ${CONTACT_LIMITS.message} characters.` };
  return { ok: true, data: { name, email, topic: topic as ContactTopic, message, ...(page ? { page } : {}) } };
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
  /** Optional HTML version; sent alongside the text as multipart/alternative. */
  html?: string;
  date: Date;
  messageId: string;
};

const b64Lines = (s: string) => base64Utf8(s).replace(/.{76}/g, "$&\r\n");

/** The email as raw MIME, the form Cloudflare's EmailMessage takes. */
export function buildMime(m: Mail): string {
  const head = [
    `From: ${encodeHeader(m.fromName)} <${m.from}>`,
    `To: ${m.to}`,
    `Reply-To: ${m.replyTo}`,
    `Subject: ${encodeHeader(m.subject)}`,
    `Date: ${m.date.toUTCString()}`,
    `Message-ID: ${m.messageId}`,
    "MIME-Version: 1.0",
  ];
  const part = (type: string, body: string) =>
    [`Content-Type: ${type}; charset=utf-8`, "Content-Transfer-Encoding: base64", "", b64Lines(body)].join("\r\n");
  if (!m.html) return [...head, part("text/plain", m.text)].join("\r\n");
  const boundary = `=_sf_${m.messageId.replace(/[^A-Za-z0-9]/g, "").slice(0, 24)}`;
  return [
    ...head,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    part("text/plain", m.text),
    `--${boundary}`,
    part("text/html", m.html),
    `--${boundary}--`,
    "",
  ].join("\r\n");
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const TOPIC_COLORS: Record<ContactTopic, { bg: string; fg: string }> = {
  "General feedback": { bg: "#EEEBFE", fg: "#4527D9" },
  "Bug report": { bg: "#FEE2E2", fg: "#B91C1C" },
  "Tool request": { bg: "#FEF3C7", fg: "#B45309" },
  [REPORT_TOPIC]: { bg: "#FEE2E2", fg: "#B91C1C" },
};

/**
 * The HTML version: a branded card that reads well in Gmail, Outlook and
 * Apple Mail. Email clients ignore most CSS, so it uses tables and inline
 * styles only. Every visitor-supplied value is escaped.
 */
export function contactHtml(input: ContactInput, opts: { siteName: string; siteUrl: string; date: Date }): string {
  const c = TOPIC_COLORS[input.topic];
  const who = input.name || ANON;
  const pageUrl = input.page ? opts.siteUrl + input.page : "";
  const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const reply = `mailto:${encodeURIComponent(input.email).replace(/%40/g, "@")}?subject=${encodeURIComponent(`Re: ${input.topic}`)}`;
  const preheader = esc(input.message.replace(/\s+/g, " ").slice(0, 110));
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 0;width:80px;color:#71717A;font-size:13px;vertical-align:top;">${k}</td><td style="padding:6px 0;color:#18181B;font-size:14px;vertical-align:top;">${v}</td></tr>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(input.topic)} from ${esc(who)}</title>
</head>
<body style="margin:0;padding:0;background:#F4F4F5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F4F4F5;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F5;">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border:1px solid #E8E8EC;border-radius:14px;font-family:${font};">
<tr><td style="padding:22px 28px;border-bottom:1px solid #E8E8EC;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td><a href="${opts.siteUrl}" style="text-decoration:none;"><img src="${opts.siteUrl}/logo-3x.png" width="166" height="30" alt="${esc(opts.siteName)}" style="display:block;border:0;"></a></td>
<td align="right" style="color:#71717A;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;font-weight:600;">Contact form</td>
</tr></table>
</td></tr>
<tr><td style="padding:28px 28px 8px;">
<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:${c.bg};color:${c.fg};font-size:12px;font-weight:700;">${esc(input.topic)}</span>
<h1 style="margin:14px 0 4px;color:#18181B;font-size:22px;line-height:1.3;font-weight:700;">${input.topic === REPORT_TOPIC ? "Mistake reported" : "New message"} from ${esc(who)}</h1>
<p style="margin:0;color:#71717A;font-size:13px;">${esc(opts.date.toUTCString().replace("GMT", "UTC"))}</p>
</td></tr>
<tr><td style="padding:16px 28px 4px;">
<div style="background:#FAFAFB;border:1px solid #E8E8EC;border-left:4px solid #5738F5;border-radius:10px;padding:18px 20px;color:#18181B;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${esc(input.message)}</div>
</td></tr>
<tr><td style="padding:16px 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Name", esc(who))}
${row("Email", input.email ? `<a href="${esc(reply)}" style="color:#5738F5;text-decoration:none;">${esc(input.email)}</a>` : "Not given (no reply possible)")}
${row("Topic", esc(input.topic))}
${pageUrl ? row("Page", `<a href="${esc(pageUrl)}" style="color:#5738F5;text-decoration:none;">${esc(input.page!.split("?")[0])}${input.page!.includes("?") ? " (with the inputs used)" : ""}</a>`) : ""}
</table>
</td></tr>
${input.email ? `<tr><td style="padding:24px 28px 28px;">
<a href="${esc(reply)}" style="display:inline-block;background:#5738F5;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:700;padding:12px 22px;border-radius:10px;">Reply to ${esc(who)}</a>
</td></tr>` : `<tr><td style="padding:12px 0 0;"></td></tr>`}
<tr><td style="padding:16px 28px;border-top:1px solid #E8E8EC;color:#71717A;font-size:12px;line-height:1.5;">
Sent from ${input.topic === REPORT_TOPIC ? "the Report a mistake panel" : "the contact form"} on <a href="${opts.siteUrl}" style="color:#71717A;">${esc(opts.siteUrl.replace(/^https?:\/\//, ""))}</a>.${input.email ? ` Pressing Reply in your email app answers ${esc(who)} at ${esc(input.email)}.` : ""}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

/** The email you receive for one form submission. */
export function contactMail(input: ContactInput, opts: { from: string; to: string; siteName: string; siteUrl: string; date: Date; messageId: string }): Mail {
  return {
    from: opts.from,
    fromName: `${opts.siteName} contact form`,
    to: opts.to,
    // No email given (a mistake report): replies go to the owner, not to nobody.
    replyTo: input.email || opts.to,
    subject: input.page ? `[${opts.siteName}] ${input.topic} on ${input.page.split("?")[0]}` : `[${opts.siteName}] ${input.topic} from ${input.name || ANON}`,
    text: `${input.message}\n\n--\nName: ${input.name || ANON}\nEmail: ${input.email || "not given"}\nTopic: ${input.topic}\n${input.page ? `Page: ${opts.siteUrl}${input.page}\n` : ""}${input.email ? "Reply to this email to answer them.\n" : ""}`,
    html: contactHtml(input, { siteName: opts.siteName, siteUrl: opts.siteUrl, date: opts.date }),
    date: opts.date,
    messageId: opts.messageId,
  };
}
