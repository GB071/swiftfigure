"use client";

// "Report a mistake" and "Cite this page" under each tool (2026-12-11).
// Report opens an in-page panel that posts to /api/contact (worker/), with
// the page and the inputs used, so a reported figure can be reproduced.
// Cite gives ready-to-copy APA, MLA and Chicago references and an HTML link.

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Check, Copy, Flag, Quote, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { CONTACT_LIMITS, REPORT_TOPIC } from "../../worker/contact";
import { copyText } from "./controls";
import { Notice } from "./notice";
import { useTurnstile } from "./turnstile";
import { shareUrl } from "@/lib/share-inputs";
import { SITE } from "@/site/config";
import { formerToolIds } from "@/site/moved";

/** In-page panel; Escape, the backdrop or the X closes it. */
function Sheet({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="share-backdrop" onClick={onClose}>
      <div className="share-sheet" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        <div className="share-head">
          <span className="share-title">{label}</span>
          <button type="button" className="share-close" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** The page path with the calculator inputs, as the worker accepts it. */
function reportPage(): string {
  const u = new URL(shareUrl());
  return u.pathname + u.search;
}

function ReportSheet({ name, onClose, better = false }: { name: string; onClose: () => void; better?: boolean }) {
  const label = better ? "What could be better?" : "Report a mistake";
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // The panel only opens on purpose, so the check can start right away.
  const { siteKey, token, failed, boxRef, reset } = useTurnstile(true);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const page = reportPage();
    if (!siteKey) {
      // No Turnstile key (local builds): hand the report to the email app.
      const body = `${msg}\n\nPage: ${SITE.url}${page}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${REPORT_TOPIC}: ${name}`)}&body=${encodeURIComponent(body)}`;
      setSent(true);
      return;
    }
    if (!token) {
      setError("Please wait a moment for the anti-spam check to finish, then press Send again.");
      return;
    }
    setSending(true);
    setError(null);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: REPORT_TOPIC, name: "", email, message: msg, page, website, token }),
      });
      const data = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (r.ok && data.ok) setSent(true);
      else setError(data.error || "Your report could not be sent.");
    } catch {
      setError("Your report could not be sent. Check your connection and try again.");
    } finally {
      setSending(false);
      reset();
    }
  };

  if (sent)
    return (
      <Sheet label={label} onClose={onClose}>
        <div id="report-sent">
          <Notice tone="success">
            Thank you. Your report has been sent{email.trim() ? ` and we will reply to ${email.trim()}` : ""}. We check every report against the
            official source and fix confirmed mistakes.
          </Notice>
        </div>
        <button type="button" className="btn btn-primary" style={{ width: "100%", marginTop: 14 }} onClick={onClose}>
          Close
        </button>
      </Sheet>
    );

  return (
    <Sheet label={label} onClose={onClose}>
      <p className="share-page">{name}</p>
      <form className="report-form" onSubmit={submit}>
        <div className="form-group">
          <label className="form-label" htmlFor="report-msg">
            {better ? "Tell us what was missing, confusing or wrong" : "What looks wrong?"}
          </label>
          <textarea
            id="report-msg"
            rows={4}
            required
            autoFocus
            maxLength={CONTACT_LIMITS.message}
            placeholder="For example: the result for these numbers should be..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <p className="share-note" style={{ margin: "6px 0 0" }}>
            The numbers you entered are sent with your report, so we can check the same calculation.
          </p>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="report-email">
            Your email <span className="label-hint">optional, if you would like a reply</span>
          </label>
          <div className="input-wrap">
            <input type="email" id="report-email" maxLength={CONTACT_LIMITS.email} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        {/* Hidden from people; bots that fill every field are ignored. */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label htmlFor="report-website">Website</label>
          <input type="text" id="report-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        {siteKey && <div ref={boxRef} style={{ minHeight: 65, marginBottom: 12 }} />}
        {(error || failed) && (
          <div style={{ marginBottom: 12 }}>
            <Notice tone="error" id="report-error">
              {error || "The anti-spam check could not load."} You can also email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </Notice>
          </div>
        )}
        <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={sending}>
          {sending ? "Sending..." : "Send report"}
        </button>
      </form>
    </Sheet>
  );
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MLA_MONTHS = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];

/** References for a tool page, accessed on `d`. Styles: APA 7, MLA 9, Chicago (notes-bibliography). */
export function citations(name: string, url: string, d: Date) {
  const day = d.getDate();
  const month = d.getMonth();
  const year = d.getFullYear();
  const bare = url.replace(/^https?:\/\//, "");
  return [
    { id: "apa", label: "APA", text: `${SITE.name}. (n.d.). ${name}. Retrieved ${MONTHS[month]} ${day}, ${year}, from ${url}` },
    { id: "mla", label: "MLA", text: `"${name}." ${SITE.name}, ${bare}. Accessed ${day} ${MLA_MONTHS[month]} ${year}.` },
    { id: "chicago", label: "Chicago", text: `"${name}." ${SITE.name}. Accessed ${MONTHS[month]} ${day}, ${year}. ${url}.` },
    { id: "html", label: "HTML link", text: `<a href="${url}">${name}</a> by ${SITE.name}` },
  ];
}

function CiteSheet({ name, path, onClose }: { name: string; path: string; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  const list = citations(name, SITE.url + path, new Date());
  return (
    <Sheet label="Cite this page" onClose={onClose}>
      <p className="share-page">{name}</p>
      <div style={{ display: "grid", gap: 12 }}>
        {list.map((c) => (
          <div key={c.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span className="form-label" style={{ margin: 0 }}>
                {c.label}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                data-cite={c.id}
                onClick={async () => {
                  if (await copyText(c.text)) setCopied(c.id);
                }}
              >
                {copied === c.id ? <Check size={14} /> : <Copy size={14} />}
                {copied === c.id ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="cite-text" id={"cite-" + c.id}>
              {c.text}
            </p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

const VOTES_KEY = "sf_votes";
type Vote = "up" | "down";

const VOTER_KEY = "sf_voter";
let pageVoter = "";

/**
 * This browser's random voter code (32 hex characters), so each browser
 * counts once and can change its own vote (worker/votes.ts). Without
 * localStorage (some private modes) it lasts for the page only.
 */
function voterCode(): string {
  const make = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
  try {
    let v = localStorage.getItem(VOTER_KEY) || "";
    if (!/^[0-9a-f]{32}$/.test(v)) {
      v = make();
      localStorage.setItem(VOTER_KEY, v);
    }
    return v;
  } catch {
    return (pageVoter ||= make());
  }
}

function storedVote(id: string): Vote | null {
  try {
    const all = JSON.parse(localStorage.getItem(VOTES_KEY) || "{}") as Record<string, string>;
    // A vote made before the tool moved category is stored under its old id.
    const v = all[id] ?? formerToolIds(id).map((old) => all[old]).find(Boolean);
    return v === "up" || v === "down" ? v : null;
  } catch {
    return null;
  }
}

function storeVote(id: string, v: Vote | null) {
  try {
    const all = JSON.parse(localStorage.getItem(VOTES_KEY) || "{}") as Record<string, string>;
    for (const old of formerToolIds(id)) delete all[old];
    if (v) all[id] = v;
    else delete all[id];
    if (Object.keys(all).length) localStorage.setItem(VOTES_KEY, JSON.stringify(all));
    else localStorage.removeItem(VOTES_KEY);
  } catch {
    /* private mode: the vote still counts, it is just not remembered */
  }
}

/** "1 person found this helpful", "12 people found this helpful". */
export function helpfulText(n: number): string {
  return n === 1 ? "1 person found this helpful" : `${n.toLocaleString("en-US")} people found this helpful`;
}

/**
 * "Helpful?" thumbs up / down (worker/votes.ts). The chosen thumb stays
 * highlighted: tap the other to switch, the same one again to take the vote
 * back. Only the number of thumbs-up votes is shown, never down votes. A
 * thumbs down offers the feedback panel.
 */
export function HelpfulVote({ id, onBetter }: { id: string; onBetter: () => void }) {
  const [voted, setVoted] = useState<Vote | null>(null);
  const [helpful, setHelpful] = useState(0);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  useEffect(() => {
    setVoted(storedVote(id));
    let live = true;
    fetch("/api/votes?tool=" + encodeURIComponent(id))
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { helpful?: number } | null) => {
        if (live && typeof d?.helpful === "number") setHelpful(d.helpful);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [id]);

  const cast = async (v: Vote) => {
    if (busy) return;
    const next = voted === v ? null : v;
    setBusy(true);
    setProblem(null);
    try {
      const r = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: id, vote: next ?? "none", voter: voterCode() }),
      });
      const d = (await r.json().catch(() => ({}))) as { ok?: boolean; helpful?: number; counted?: boolean };
      if (!r.ok || !d.ok) throw new Error("vote");
      if (typeof d.helpful === "number") setHelpful(d.helpful);
      if (d.counted === false) {
        setProblem("Too many votes from your network today");
        return;
      }
      storeVote(id, next);
      setVoted(next);
    } catch {
      setProblem("Could not save your vote");
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="vote" role="group" aria-label="Was this tool helpful?">
      <span className="vote-q">{voted ? "Thanks!" : "Helpful?"}</span>
      <button
        type="button"
        className={"vote-btn" + (voted === "up" ? " is-on" : "")}
        id="vote-up"
        aria-label="Yes, this tool was helpful"
        aria-pressed={voted === "up"}
        title={voted === "up" ? "Take back your vote" : undefined}
        onClick={() => cast("up")}
      >
        <ThumbsUp size={15} />
      </button>
      <button
        type="button"
        className={"vote-btn" + (voted === "down" ? " is-on" : "")}
        id="vote-down"
        aria-label="No, this tool was not helpful"
        aria-pressed={voted === "down"}
        title={voted === "down" ? "Take back your vote" : undefined}
        onClick={() => cast("down")}
      >
        <ThumbsDown size={15} />
      </button>
      {problem ? (
        <span className="vote-share" role="status">
          {problem}
        </span>
      ) : voted === "down" ? (
        <button type="button" className="vote-better" onClick={onBetter}>
          Tell us what to fix
        </button>
      ) : (
        helpful > 0 && (
          <span className="vote-share" id="vote-count">
            {helpfulText(helpful)}
          </span>
        )
      )}
    </span>
  );
}

/**
 * Report a mistake and Cite this page. "header": two buttons in the desktop
 * action bar beside Save, Share and Embed (share.tsx ToolActions). "chips":
 * small buttons beside the sources badge under the intro, shown below 1024px
 * where that bar is hidden (tool-page.tsx).
 */
export function ToolExtras({ id, name, path, variant = "chips" }: { id?: string; name: string; path: string; variant?: "header" | "chips" }) {
  const [open, setOpen] = useState<"report" | "better" | "cite" | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const header = variant === "header";
  const btn = header ? "btn btn-secondary btn-sm" : "tool-chip";
  const buttons = (
    <>
      <button type="button" className={btn} id={header ? undefined : "report-open"} aria-label="Report a mistake" onClick={() => setOpen("report")}>
        <Flag size={15} />
        Report
      </button>
      <button type="button" className={btn} id={header ? undefined : "cite-open"} aria-label="Cite this page" onClick={() => setOpen("cite")}>
        <Quote size={15} />
        Cite
      </button>
      {id && !header && <HelpfulVote id={id} onBetter={() => setOpen("better")} />}
      {open === "report" && <ReportSheet name={name} onClose={close} />}
      {open === "better" && <ReportSheet name={name} onClose={close} better />}
      {open === "cite" && <CiteSheet name={name} path={path} onClose={close} />}
    </>
  );
  return buttons;
}
