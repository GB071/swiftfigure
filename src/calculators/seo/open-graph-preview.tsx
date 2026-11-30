"use client";

// Share-card preview. Text is rendered as text. The preview image is a plain
// <img> of the URL the visitor typed, shown only once they have entered a
// full http(s) URL; nothing is proxied, fetched or sent anywhere else.
// Pasted HTML is read with DOMParser, whose documents are inert.

import { useState, type CSSProperties } from "react";
import { Select, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { absoluteHttpUrl, displayDomain, LIMITS, ogTags, ogWarnings, parseMetaTags, truncate, type CardKind, type OgFields } from "@/formulas/open-graph";
import { OutputBox, TEXT_INPUT } from "./output-tools";

const FIELDS: { key: keyof OgFields; label: string; area?: boolean; placeholder?: string }[] = [
  { key: "title", label: "Title (og:title)" },
  { key: "description", label: "Description (og:description)", area: true },
  { key: "image", label: "Image URL (og:image)", placeholder: "https://example.com/card.png" },
  { key: "imageAlt", label: "Image alt text (og:image:alt)" },
  { key: "siteName", label: "Site name (og:site_name)" },
  { key: "url", label: "Page URL (og:url)", placeholder: "https://example.com/page" },
];

const CARD_OPTIONS: Option[] = [
  { value: "summary_large_image", label: "Large image (summary_large_image)" },
  { value: "summary", label: "Small square image (summary)" },
];

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/* Mock card styles. Platform colors are fixed (like the SERP preview) so the
   cards look like the real thing in both site themes. */
const S: Record<string, CSSProperties> = {
  heading: { fontSize: 13, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", margin: "18px 0 8px" },
  fb: { maxWidth: 500, border: "1px solid #dadde1", borderRadius: 8, overflow: "hidden", fontFamily: FONT, background: "#fff" },
  fbBody: { background: "#f0f2f5", padding: "10px 12px", borderTop: "1px solid #dadde1" },
  fbDomain: { fontSize: 12, color: "#65676b", textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  fbTitle: { fontSize: 16, fontWeight: 600, color: "#050505", lineHeight: 1.3, margin: "3px 0 2px", wordBreak: "break-word" },
  fbDesc: { fontSize: 14, color: "#65676b", lineHeight: 1.35, wordBreak: "break-word" },
  x: { maxWidth: 500, border: "1px solid #cfd9de", borderRadius: 16, overflow: "hidden", fontFamily: FONT, background: "#fff" },
  xBody: { padding: "10px 14px", borderTop: "1px solid #cfd9de" },
  xMuted: { fontSize: 14, color: "#536471", lineHeight: 1.35, wordBreak: "break-word" },
  xTitle: { fontSize: 15, color: "#0f1419", lineHeight: 1.35, margin: "2px 0", wordBreak: "break-word" },
  xRow: { display: "flex", alignItems: "stretch" },
};

function CardImage({ src, alt, failed, onFail, square }: { src: string; alt: string; failed: boolean; onFail: () => void; square?: boolean }) {
  const box: CSSProperties = square ? { width: 128, minWidth: 128, aspectRatio: "1 / 1" } : { width: "100%", aspectRatio: "1.91 / 1" };
  if (!absoluteHttpUrl(src) || failed)
    return (
      <div style={{ ...box, background: "#e4e6eb", color: "#65676b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, textAlign: "center", padding: 8 }}>
        {failed ? "Image could not be loaded" : "No image"}
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element -- the visitor's own URL, shown as typed; next/image cannot optimize it in a static export.
  return <img src={src} alt={alt} referrerPolicy="no-referrer" onError={onFail} style={{ ...box, display: "block", objectFit: "cover", background: "#e4e6eb" }} />;
}

export default function Calculator() {
  const [f, setF] = useState<OgFields>({
    title: "Trail Running Shoes for Wet Weather: What Actually Matters",
    description: "Grip, drainage and fit tested on muddy trails over a winter of running. Here is what made a difference and what was marketing.",
    image: "",
    imageAlt: "",
    siteName: "Example Outdoors",
    url: "https://www.example.com/guides/wet-weather-trail-shoes",
  });
  const [card, setCard] = useState<CardKind>("summary_large_image");
  const [paste, setPaste] = useState("");
  const [parseMsg, setParseMsg] = useState<{ tone: "success" | "warning"; text: string } | null>(null);
  const [failed, setFailed] = useState("");

  const set = (k: keyof OgFields, v: string) => setF((o) => ({ ...o, [k]: v }));
  const warnings = ogWarnings(f);
  const tags = ogTags(f, card);
  const domain = displayDomain(f.url);
  const imgFailed = failed !== "" && failed === f.image.trim();
  const img = f.image.trim();
  const imageProps = { src: img, alt: f.imageAlt.trim(), failed: imgFailed, onFail: () => setFailed(img) };

  const readTags = () => {
    if (!paste.trim()) {
      setParseMsg({ tone: "warning", text: "Paste the page's HTML or its meta tags first." });
      return;
    }
    const r = parseMetaTags(paste, DOMParser);
    if (!r.found) {
      setParseMsg({ tone: "warning", text: "No Open Graph, Twitter or standard title/description tags were found in the pasted text." });
      return;
    }
    setF(r.fields);
    if (r.card) setCard(r.card);
    setParseMsg({ tone: "success", text: `Read ${r.found} field${r.found === 1 ? "" : "s"} from the pasted tags. Fields not found are now empty.` });
  };

  return (
    <div className="tool-grid" style={{ alignItems: "start" }}>
      <div>
        {FIELDS.map((x) => (
          <div className="form-group" key={x.key}>
            <label className="form-label" htmlFor={"og-" + x.key}>
              <span>{x.label}</span>
              {(x.key === "title" || x.key === "description") && <span className="label-hint">{f[x.key].trim().length} chars</span>}
            </label>
            {x.area ? (
              <textarea id={"og-" + x.key} className="tool-textarea" style={{ minHeight: 90 }} value={f[x.key]} onChange={(e) => set(x.key, e.target.value)} />
            ) : (
              <div className="input-wrap">
                <input type="text" id={"og-" + x.key} placeholder={x.placeholder} value={f[x.key]} onChange={(e) => set(x.key, e.target.value)} style={TEXT_INPUT} />
              </div>
            )}
          </div>
        ))}
        <div className="form-group">
          <label className="form-label" htmlFor="card">
            X (Twitter) card type
          </label>
          <Select id="card" value={card} options={CARD_OPTIONS} searchable={false} onChange={(v) => setCard(v as CardKind)} ariaLabel="X card type" />
        </div>

        <details className="mt-3">
          <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Or paste existing meta tags</summary>
          <div className="mt-2">
            <label className="form-label" htmlFor="paste">
              Page HTML or meta tags
            </label>
            <textarea id="paste" className="tool-textarea" style={{ minHeight: 120 }} spellCheck={false} placeholder={'<meta property="og:title" content="...">'} value={paste} onChange={(e) => setPaste(e.target.value)} />
            <div className="tool-actions">
              <button type="button" id="read-tags" className="tool-action-btn" onClick={readTags}>
                Read tags
              </button>
            </div>
            {parseMsg && (
              <Notice id="parseMsg" tone={parseMsg.tone} onClose={() => setParseMsg(null)}>
                {parseMsg.text}
              </Notice>
            )}
          </div>
        </details>
      </div>

      <div>
        {warnings.length > 0 && (
          <div id="ogWarnings" style={{ display: "grid", gap: 8 }}>
            {warnings.map((w) => (
              <Notice key={w.text} tone={w.tone}>
                {w.text}
              </Notice>
            ))}
          </div>
        )}

        <div style={S.heading}>Facebook / LinkedIn style large card</div>
        <div id="preview-large" style={S.fb}>
          <CardImage {...imageProps} />
          <div style={S.fbBody}>
            <div style={S.fbDomain}>{domain || f.siteName}</div>
            <div style={S.fbTitle}>{truncate(f.title, LIMITS.large.title) || domain || "Untitled"}</div>
            {f.description.trim() && <div style={S.fbDesc}>{truncate(f.description, LIMITS.large.description)}</div>}
          </div>
        </div>

        <div style={S.heading}>X (Twitter) {card === "summary" || !img ? "summary card" : "large image card"}</div>
        {card === "summary_large_image" && img ? (
          <div id="preview-x" style={S.x}>
            <CardImage {...imageProps} />
            <div style={S.xBody}>
              <div style={S.xMuted}>{domain}</div>
              <div style={S.xTitle}>{truncate(f.title, LIMITS.xLarge.title)}</div>
              {f.description.trim() && <div style={S.xMuted}>{truncate(f.description, LIMITS.xLarge.description)}</div>}
            </div>
          </div>
        ) : (
          <div id="preview-x" style={{ ...S.x, ...S.xRow }}>
            <CardImage {...imageProps} square />
            <div style={{ ...S.xBody, borderTop: "none", borderLeft: "1px solid #cfd9de", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
              <div style={S.xMuted}>{domain}</div>
              <div style={S.xTitle}>{truncate(f.title, LIMITS.xSummary.title)}</div>
              {f.description.trim() && <div style={S.xMuted}>{truncate(f.description, LIMITS.xSummary.description)}</div>}
            </div>
          </div>
        )}
        <p className="text-muted mt-2" style={{ fontSize: 12 }}>
          Approximate layouts. Each platform cuts text by pixel width and changes its card design from time to time, so check the live result with the platform&apos;s own sharing debugger.
        </p>

        <div className="mt-3">
          <OutputBox id="out" label="Meta tags" value={tags} minHeight={260} />
        </div>
      </div>
    </div>
  );
}
