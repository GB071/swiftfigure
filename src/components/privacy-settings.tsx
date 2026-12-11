"use client";

// Privacy settings: what this site keeps in the browser, with a Clear button
// for each, plus the ad-consent control once Google's consent tool is on the
// page. Clearing asks for a second tap in the page itself (no browser dialogs).

import { useEffect, useState, useSyncExternalStore } from "react";
import { Database, ShieldCheck, Trash2 } from "lucide-react";
import { Notice } from "./notice";
import { keysFor, STORED_ITEMS } from "@/lib/site-storage";

type GoogleFC = { callbackQueue?: unknown[]; showRevocationMessage?: () => void };

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

// Saved/recent lists listen for this (src/lib/saved.ts); this page does too.
const CHANGE_EVENTS = ["storage", "sf-saved-change"];
function subscribe(cb: () => void) {
  for (const e of CHANGE_EVENTS) window.addEventListener(e, cb);
  return () => {
    for (const e of CHANGE_EVENTS) window.removeEventListener(e, cb);
  };
}
/** How many keys each item has on this device, as a string so React can compare snapshots. */
function snapshot() {
  const s = storage();
  return STORED_ITEMS.map((i) => (s ? keysFor(i, s).length : 0)).join(",");
}
const noSubscribe = () => () => {};
const hasConsentTool = () => typeof (window as unknown as { googlefc?: GoogleFC }).googlefc === "object";

/** Ask the next tap to confirm; the request lapses after 4 seconds. */
function useTwoTap() {
  const [armed, setArmed] = useState<string | null>(null);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(null), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return [armed, setArmed] as const;
}

export function PrivacySettings() {
  // Empty on the server, so pre-rendered HTML and the first client render match.
  const counts = useSyncExternalStore(subscribe, snapshot, () => "");
  // Google's consent tool (AdSense Privacy & messaging) defines window.googlefc.
  const consentTool = useSyncExternalStore(noSubscribe, hasConsentTool, () => false);
  const [armed, setArmed] = useTwoTap();
  const [done, setDone] = useState<string | null>(null);
  const present = counts === "" ? null : Object.fromEntries(counts.split(",").map((n, i) => [STORED_ITEMS[i].key, +n]));

  const clear = (keys: string[], message: string) => {
    const s = storage();
    if (s) for (const item of STORED_ITEMS) if (keys.includes(item.key)) for (const k of keysFor(item, s)) s.removeItem(k);
    setArmed(null);
    setDone(message);
    window.dispatchEvent(new Event("sf-saved-change"));
  };

  const stored = STORED_ITEMS.filter((i) => present?.[i.key]);
  const openConsent = () => {
    const fc = (window as unknown as { googlefc?: GoogleFC }).googlefc;
    if (!fc) return;
    fc.callbackQueue = fc.callbackQueue || [];
    fc.callbackQueue.push(() => fc.showRevocationMessage?.());
  };

  return (
    <div className="privacy-settings">
      <h2 className="list-heading">Ads and cookies</h2>
      <div className="list-group">
        <div className="list-row settings-row">
          <span className="calc-card-icon list-row-icon">
            <ShieldCheck size={18} />
          </span>
          <span className="list-row-text">
            <span className="list-row-title">Advertising and analytics</span>
            <span className="list-row-desc">
              {consentTool
                ? "Change the choice you made about ad and analytics cookies."
                : "This site sets no cookies and shows no ads, so there is nothing to choose yet."}
            </span>
          </span>
          {consentTool && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={openConsent}>
              Change choices
            </button>
          )}
        </div>
      </div>

      <h2 className="list-heading">Stored on this device</h2>
      <div className="list-group">
        {present === null ? null : stored.length === 0 ? (
          <div className="list-row settings-row">
            <span className="calc-card-icon list-row-icon">
              <Database size={18} />
            </span>
            <span className="list-row-text">
              <span className="list-row-title">Nothing stored</span>
              <span className="list-row-desc">This site has saved nothing in this browser.</span>
            </span>
          </div>
        ) : (
          stored.map((item) => (
            <div key={item.key} className="list-row settings-row">
              <span className="calc-card-icon list-row-icon">
                <Database size={18} />
              </span>
              <span className="list-row-text">
                <span className="list-row-title">{item.label}</span>
                <span className="list-row-desc">{item.purpose}</span>
              </span>
              {armed === item.key ? (
                <button type="button" className="btn btn-sm settings-danger" onClick={() => clear([item.key], `${item.label} cleared.`)}>
                  <Trash2 size={15} /> Confirm
                </button>
              ) : (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setArmed(item.key)}>
                  Clear
                </button>
              )}
            </div>
          ))
        )}
      </div>
      {stored.length > 1 && (
        <div style={{ marginTop: 12 }}>
          {armed === "*" ? (
            <button type="button" className="btn btn-sm settings-danger" onClick={() => clear(stored.map((i) => i.key), "Everything this site stored on this device has been cleared.")}>
              <Trash2 size={15} /> Confirm: clear everything
            </button>
          ) : (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setArmed("*")}>
              Clear everything
            </button>
          )}
        </div>
      )}
      {done && (
        <div style={{ marginTop: 12 }}>
          <Notice tone="success" onClose={() => setDone(null)}>
            {done} Reload any open tool pages to see the change.
          </Notice>
        </div>
      )}
      <p className="settings-help settings-privacy">
        These items live only in this browser. The only one ever sent to us is the voter code, with a helpful vote you make. What you type into the tools is not stored
        unless the tool says so.
      </p>
    </div>
  );
}
