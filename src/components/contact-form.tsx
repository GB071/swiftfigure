"use client";

// The site has no backend, so the form opens the visitor's email app with
// the message filled in, and says so in the page. No alert().

import { useState, type FormEvent } from "react";
import { Select } from "./controls";
import { Notice } from "./notice";

const TOPICS = ["General feedback", "Bug report", "Tool request"].map((t) => ({ value: t, label: t }));

export function ContactForm({ to }: { to: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${topic} from ${name}`;
    const body = `${msg}\n\n${name}\n${email}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={submit}>
      <div className="form-group">
        <label className="form-label" htmlFor="name">
          Your name
        </label>
        <div className="input-wrap">
          <input type="text" id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <div className="input-wrap">
          <input type="email" id="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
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
        <textarea id="msg" rows={6} required placeholder="Tell us what's on your mind..." value={msg} onChange={(e) => setMsg(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
        Send message
      </button>
      {sent && (
        <Notice tone="success" onClose={() => setSent(false)}>
          Your email app should now be open with this message ready to send. If nothing opened, email us at{" "}
          <a href={`mailto:${to}`}>{to}</a>.
        </Notice>
      )}
    </form>
  );
}
