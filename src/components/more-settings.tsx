"use client";

// Settings on the "More" page: default currency and the on-device lists.
// Clearing asks for a second tap in the page itself (no browser dialogs).

import { useEffect, useState } from "react";
import { Clock, Star, Trash2 } from "lucide-react";
import { CurrencyPicker } from "./controls";
import { Notice } from "./notice";
import { useSavedTools } from "@/lib/saved";

function ClearRow({ icon, label, count, onClear }: { icon: React.ReactNode; label: string; count: number; onClear: () => void }) {
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    if (!confirm) return;
    const t = setTimeout(() => setConfirm(false), 4000);
    return () => clearTimeout(t);
  }, [confirm]);
  return (
    <div className="list-row settings-row">
      <span className="calc-card-icon list-row-icon">{icon}</span>
      <span className="list-row-text">
        <span className="list-row-title">{label}</span>
        <span className="list-row-desc">{count ? `${count} on this device` : "Nothing stored"}</span>
      </span>
      {count > 0 &&
        (confirm ? (
          <button
            type="button"
            className="btn btn-sm settings-danger"
            onClick={() => {
              onClear();
              setConfirm(false);
            }}
          >
            <Trash2 size={15} /> Confirm
          </button>
        ) : (
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirm(true)}>
            Clear
          </button>
        ))}
    </div>
  );
}

export function MoreSettings() {
  const { saved, recent, ready, clearRecent, clearSaved } = useSavedTools();
  const [done, setDone] = useState<string | null>(null);
  return (
    <>
      <h2 className="list-heading">Currency</h2>
      <div className="list-group settings-card">
        <div className="settings-currency">
          <CurrencyPicker />
          <p className="settings-help">Used by every money calculator. It starts from your device&apos;s region and is remembered on this device.</p>
        </div>
      </div>

      <h2 className="list-heading">Your data</h2>
      <div className="list-group">
        <ClearRow
          icon={<Clock size={18} />}
          label="Recently used tools"
          count={ready ? recent.length : 0}
          onClear={() => {
            clearRecent();
            setDone("Recently used tools cleared.");
          }}
        />
        <ClearRow
          icon={<Star size={18} />}
          label="Saved tools"
          count={ready ? saved.length : 0}
          onClear={() => {
            clearSaved();
            setDone("Saved tools removed.");
          }}
        />
      </div>
      {done && (
        <Notice tone="success" onClose={() => setDone(null)}>
          {done}
        </Notice>
      )}
      <p className="settings-help settings-privacy">These lists live only in this browser. Nothing you enter in any tool is sent to us.</p>
    </>
  );
}
