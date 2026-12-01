"use client";

import { useFormat } from "@/lib/currency";
import { useState, useSyncExternalStore } from "react";
import { Select, type Option } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { buildSitemap, CHANGEFREQS, localDate, MAX_URLS, PRIORITIES, type LastmodMode } from "@/formulas/sitemap";
import { DISABLED, downloadText, OutputBox } from "./output-tools";

const SAMPLE = ["https://example.com/", "https://example.com/about", "https://example.com/blog/", "https://example.com/blog/first-post", "https://example.com/products?category=shoes&sort=price", "https://example.com/about"].join("\n");

const LASTMOD: Option[] = [
  { value: "none", label: "Leave out" },
  { value: "today", label: "Today" },
  { value: "custom", label: "Pick a date" },
];
const FREQ: Option[] = [{ value: "", label: "Leave out" }, ...CHANGEFREQS.map((f) => ({ value: f, label: f }))];
const PRIO: Option[] = [{ value: "", label: "Leave out" }, ...PRIORITIES.map((p) => ({ value: p, label: p }))];

const noop = () => () => {};
const size = (b: number) => (b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(2) + " MB");

export default function Calculator() {
  const { num: fmt } = useFormat();
  const [text, setText] = useState(SAMPLE);
  const [lastmod, setLastmod] = useState<LastmodMode>("today");
  const [date, setDate] = useState("");
  const [freq, setFreq] = useState("");
  const [prio, setPrio] = useState("");
  // "Today" is the visitor's date, so the output is built in the browser
  // only (a pre-rendered date would be the build date).
  const inBrowser = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const r = buildSitemap(text, { lastmod, date, changefreq: freq, priority: prio }, inBrowser ? localDate() : "");
  const xml = inBrowser ? r.xml : "";
  const blocked = r.dateError;

  return (
    <div className="tool-grid" style={{ alignItems: "start" }}>
      <div>
        <label className="form-label" htmlFor="urls">
          Page URLs (one per line)
        </label>
        <textarea id="urls" className="tool-textarea" spellCheck={false} wrap="off" placeholder={"https://example.com/\nhttps://example.com/about"} value={text} onChange={(e) => setText(e.target.value)} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginTop: 14 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="lastmod">
              Last modified
            </label>
            <Select id="lastmod" value={lastmod} options={LASTMOD} searchable={false} onChange={(v) => setLastmod(v as LastmodMode)} ariaLabel="Last modified" />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="changefreq">
              Change frequency
            </label>
            <Select id="changefreq" value={freq} options={FREQ} searchable={false} onChange={setFreq} ariaLabel="Change frequency" />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="priority">
              Priority
            </label>
            <Select id="priority" value={prio} options={PRIO} searchable={false} onChange={setPrio} ariaLabel="Priority" />
          </div>
        </div>
        {lastmod === "custom" && (
          <div className="form-group" style={{ marginTop: 12 }}>
            <label className="form-label" htmlFor="lmdate">
              Date
            </label>
            <DateInput id="lmdate" value={date} onChange={setDate} ariaLabel="Last modified date" />
          </div>
        )}
        <div className="tool-stats">
          <div className="tool-stat">
            <div className="num" id="count">
              {fmt(r.urls.length)}
            </div>
            <div className="lbl">URLs</div>
          </div>
          <div className="tool-stat">
            <div className="num" id="dupes">
              {fmt(r.duplicates)}
            </div>
            <div className="lbl">Duplicates removed</div>
          </div>
          <div className="tool-stat">
            <div className="num" id="invalidCount">
              {fmt(r.invalid.length)}
            </div>
            <div className="lbl">Invalid lines</div>
          </div>
          <div className="tool-stat">
            <div className="num" id="size">
              {size(inBrowser ? r.bytes : 0)}
            </div>
            <div className="lbl">File size</div>
          </div>
        </div>
      </div>

      <div>
        <OutputBox id="out" label="sitemap.xml" value={xml} disabled={blocked} minHeight={360} />
        <div className="tool-actions">
          <button
            type="button"
            id="download"
            className="tool-action-btn"
            disabled={blocked || !xml}
            style={blocked || !xml ? DISABLED : undefined}
            onClick={() => downloadText(xml, "application/xml;charset=utf-8", "sitemap.xml")}
          >
            Download sitemap.xml
          </button>
        </div>
        {r.dateError && (
          <div className="mt-2">
            <Notice tone="error" id="dateError">
              Pick a valid date for the last-modified value, or choose Today or Leave out.
            </Notice>
          </div>
        )}
        {r.invalid.length > 0 && (
          <div className="mt-2">
            <Notice tone="warning" id="invalid">
              <div>
                {r.invalid.length === 1 ? "This line was" : `These ${fmt(r.invalid.length)} lines were`} left out. Each entry must be a full URL starting with http:// or https://, with no spaces:
              </div>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18, wordBreak: "break-all" }}>
                {r.invalid.slice(0, 20).map((x) => (
                  <li key={x.line}>
                    Line {x.line}: {x.text}
                  </li>
                ))}
                {r.invalid.length > 20 && <li>...and {fmt(r.invalid.length - 20)} more</li>}
              </ul>
            </Notice>
          </div>
        )}
        {(r.overLimit || r.overSize) && (
          <div className="mt-2">
            <Notice tone="warning" id="limit">
              One sitemap may hold at most {fmt(MAX_URLS)} URLs and 50 MB uncompressed. Split the list into several files and list them in a sitemap index.
            </Notice>
          </div>
        )}
        {!r.urls.length && !r.invalid.length && (
          <div className="mt-2">
            <Notice id="empty">Paste your page URLs, one per line, to build the sitemap.</Notice>
          </div>
        )}
      </div>
    </div>
  );
}
