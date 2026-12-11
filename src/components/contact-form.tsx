"use client";

// Contact form. With a Turnstile site key set (SITE.turnstileSiteKey) it posts
// to /api/contact (worker/index.ts), which emails the message to the owner.
// Without one it falls back to opening the visitor's email app with the
// message filled in. Messages show in the page; no alert().

import { useState, type FormEvent } from "react";
import { CONTACT_LIMITS, CONTACT_TOPICS } from "../../worker/contact";
import { Select } from "./controls";
import { Notice } from "./notice";
import { useTurnstile } from "./turnstile";

const TOPICS = CONTACT_TOPICS.map((t) => ({ value: t, label: t }));

type Status = { tone: "success" | "error"; text: string } | null;

export function ContactForm({ to }: { to: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0].value);
  const [msg, setMsg] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [opened, setOpened] = useState(false); // mailto fallback used
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);
  const [wantCheck, setWantCheck] = useState(false);
  const { siteKey, token, failed, boxRef, reset: resetCheck } = useTurnstile(wantCheck);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!siteKey) {
      const subject = `${topic} from ${name}`;
      const body = `${msg}\n\n${name}\n${email}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setOpened(true);
      return;
    }
    if (!token) {
      setWantCheck(true);
      setStatus({ tone: "error", text: "Please wait a moment for the anti-spam check below to finish, then press Send again." });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message: msg, website, token }),
      });
      const data = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (r.ok && data.ok) {
        setStatus({ tone: "success", text: `Thanks, ${name.trim()}. Your message has been sent and we will reply to ${email.trim()}.` });
        // Clear the form so it is ready for another message.
        setName("");
        setEmail("");
        setTopic(TOPICS[0].value);
        setMsg("");
      } else {
        setStatus({ tone: "error", text: data.error || "Your message could not be sent." });
      }
    } catch {
      setStatus({ tone: "error", text: "Your message could not be sent. Check your connection and try again." });
    } finally {
      setSending(false);
      resetCheck();
    }
  };

  return (
    <form onSubmit={submit} onFocus={() => setWantCheck(true)}>
      <div className="form-group">
        <label className="form-label" htmlFor="name">
          Your name
        </label>
        <div className="input-wrap">
          <input type="text" id="name" required maxLength={CONTACT_LIMITS.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <div className="input-wrap">
          <input type="email" id="email" required maxLength={CONTACT_LIMITS.email} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="topic">
          Topic
        </label>
        <Select id="topic" value={topic} onChange={setTopic} options={TOPICS} searchable={false} ariaLabel="Topic" />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="msg">
          Message
        </label>
        <textarea id="msg" rows={6} required maxLength={CONTACT_LIMITS.message} placeholder="Tell us what's on your mind..." value={msg} onChange={(e) => setMsg(e.target.value)} />
      </div>
      {/* Hidden from people; bots that fill every field are ignored. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {siteKey && <div ref={boxRef} className="contact-check" style={{ minHeight: 65, marginBottom: 16 }} />}
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={sending}>
        {sending ? "Sending..." : "Send message"}
      </button>
      {failed && !status && (
        <div style={{ marginTop: 16 }}>
          <Notice tone="error">The anti-spam check could not load.</Notice>
        </div>
      )}
      {status && (
        <div style={{ marginTop: 16 }}>
          <Notice tone={status.tone} onClose={() => setStatus(null)} id="contactStatus">
            {status.text}
            {status.tone === "error" && (
              <>
                {" "}
                You can also email us at <a href={`mailto:${to}`}>{to}</a>.
              </>
            )}
          </Notice>
        </div>
      )}
      {opened && (
        <Notice tone="success" onClose={() => setOpened(false)}>
          Your email app should now be open with this message ready to send. If nothing opened, email us at{" "}
          <a href={`mailto:${to}`}>{to}</a>.
        </Notice>
      )}
    </form>
  );
}
