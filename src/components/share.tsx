"use client";

// Sharing a page. Phones use the system share sheet when the browser offers
// it (it needs HTTPS); everywhere else, including desktop and plain-HTTP
// previews, our own share sheet opens with common services and Copy link.

import { useCallback, useEffect, useState } from "react";
import { Check, CodeXml, Copy, Link2, Mail, Share2, Star, X } from "lucide-react";
import { copyText } from "./controls";
import { useSavedTools } from "@/lib/saved";
import { shareUrl } from "@/lib/share-inputs";
import { embedPath, embedSnippet, isEmbeddable } from "@/site/embeds";
import { ToolExtras } from "./tool-extras";

const OPEN_SHARE = "sf-open-share";
type ShareDetail = { title: string; url: string };

/**
 * Share a page: system sheet on touch devices when available, else our sheet.
 * On a calculator the link includes the numbers entered (share-inputs.ts).
 */
export async function sharePage(title: string, url = shareUrl()) {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && typeof navigator.share === "function" && window.isSecureContext) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (e) {
      // User closed the sheet: done. Anything else: fall back to our sheet.
      if ((e as Error).name === "AbortError") return;
    }
  }
  window.dispatchEvent(new CustomEvent<ShareDetail>(OPEN_SHARE, { detail: { title, url } }));
}

const enc = encodeURIComponent;
const TARGETS = [
  { name: "WhatsApp", color: "#25D366", href: (t: string, u: string) => `https://wa.me/?text=${enc(`${t} ${u}`)}` },
  { name: "X", color: "#000000", href: (t: string, u: string) => `https://twitter.com/intent/tweet?text=${enc(t)}&url=${enc(u)}` },
  { name: "Facebook", color: "#1877F2", href: (_t: string, u: string) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}` },
  { name: "LinkedIn", color: "#0A66C2", href: (_t: string, u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}` },
];

/** Mounted once in the layout; opens when sharePage() falls back. */
export function ShareHost() {
  const [detail, setDetail] = useState<ShareDetail | null>(null);
  const [copied, setCopied] = useState(false);
  const close = useCallback(() => {
    setDetail(null);
    setCopied(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => setDetail((e as CustomEvent<ShareDetail>).detail);
    window.addEventListener(OPEN_SHARE, onOpen);
    return () => window.removeEventListener(OPEN_SHARE, onOpen);
  }, []);

  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [detail, close]);

  if (!detail) return null;
  return (
    <div className="share-backdrop" onClick={close}>
      <div className="share-sheet" role="dialog" aria-modal="true" aria-label="Share" onClick={(e) => e.stopPropagation()}>
        <div className="share-head">
          <span className="share-title">Share</span>
          <button type="button" className="share-close" aria-label="Close" onClick={close}>
            <X size={18} />
          </button>
        </div>
        <p className="share-page">{detail.title}</p>
        {detail.url.includes("?") && <p className="share-note">The link opens the calculator with the numbers you entered.</p>}
        <div className="share-targets">
          {TARGETS.map((t) => (
            <a key={t.name} className="share-target" href={t.href(detail.title, detail.url)} target="_blank" rel="noopener noreferrer" onClick={close}>
              <span className="share-target-icon" style={{ background: t.color }}>
                {t.name[0]}
              </span>
              {t.name}
            </a>
          ))}
          <a className="share-target" href={`mailto:?subject=${enc(detail.title)}&body=${enc(detail.url)}`} onClick={close}>
            <span className="share-target-icon" style={{ background: "var(--text-muted)" }}>
              <Mail size={18} />
            </span>
            Email
          </a>
        </div>
        <div className="share-copy">
          <input readOnly value={detail.url} aria-label="Page link" onFocus={(e) => e.currentTarget.select()} />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={async () => {
              if (await copyText(detail.url)) setCopied(true);
            }}
          >
            {copied ? <Check size={16} /> : <Link2 size={16} />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      </div>
    </div>
  );
}

/** "Embed this calculator": the code for another site, in an in-page sheet. */
function EmbedSheet({ id, name, onClose }: { id: string; name: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const code = embedSnippet(id, name);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="share-backdrop" onClick={onClose}>
      <div className="share-sheet embed-sheet" role="dialog" aria-modal="true" aria-label="Embed this calculator" onClick={(e) => e.stopPropagation()}>
        <div className="share-head">
          <span className="share-title">Embed this calculator</span>
          <button type="button" className="share-close" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <p className="share-note">
          Add the {name} to your website or blog for free. Paste this code into your page's HTML. The calculator
          updates by itself when rates or rules change.
        </p>
        <textarea className="embed-code" readOnly value={code} rows={6} aria-label="Embed code" onFocus={(e) => e.currentTarget.select()} />
        <div className="embed-actions">
          <a className="btn btn-secondary btn-sm" href={embedPath(id)} target="_blank" rel="noopener">
            Preview
          </a>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={async () => {
              if (await copyText(code)) setCopied(true);
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy code"}
          </button>
        </div>
        <p className="share-note embed-small">
          The last line resizes the calculator to fit; leave it out if your site does not allow scripts.
        </p>
      </div>
    </div>
  );
}

/** Save, Share, Embed, Report and Cite beside a tool's title (desktop; phones use the app bar and the row under the tool). */
export function ToolActions({ id, name, path }: { id: string; name: string; path: string }) {
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(id);
  const [embedOpen, setEmbedOpen] = useState(false);
  const closeEmbed = useCallback(() => setEmbedOpen(false), []);
  return (
    <div className="tool-actions-bar">
      <button type="button" className={"btn btn-secondary btn-sm" + (saved ? " is-saved" : "")} aria-pressed={saved} onClick={() => toggleSaved(id)}>
        <Star size={16} fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved" : "Save"}
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => sharePage(name)}>
        <Share2 size={16} />
        Share
      </button>
      {isEmbeddable(id) && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEmbedOpen(true)}>
          <CodeXml size={16} />
          Embed
        </button>
      )}
      <ToolExtras name={name} path={path} variant="header" />
      {embedOpen && <EmbedSheet id={id} name={name} onClose={closeEmbed} />}
    </div>
  );
}
