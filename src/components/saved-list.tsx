"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, Star } from "lucide-react";
import { ToolIcon } from "./tool-icon";
import { useSavedTools } from "@/lib/saved";
import { getTool, toolPath, TOOLS } from "@/site/registry";

const known = new Set(TOOLS.map((t) => t.id));

/** Phones: compact list rows. */
function Rows({ ids, onUnsave }: { ids: string[]; onUnsave?: (id: string) => void }) {
  return (
    <div className="list-group saved-mobile">
      {ids.map((id) => {
        const t = getTool(id);
        return (
          <div key={id} className="list-row-wrap">
            <Link href={toolPath(id)} className="list-row">
              <span className={"calc-card-icon list-row-icon" + (t.color ? " " + t.color : "")}>
                <ToolIcon name={t.icon} size={18} />
              </span>
              <span className="list-row-text">
                <span className="list-row-title">{t.name}</span>
                <span className="list-row-desc">{t.desc}</span>
              </span>
              {!onUnsave && <ChevronRight className="list-row-chevron" size={18} aria-hidden="true" />}
            </Link>
            {onUnsave && (
              <button type="button" className="list-row-action" aria-label={`Remove ${t.name} from saved`} onClick={() => onUnsave(id)}>
                <Star size={18} fill="currentColor" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Desktop and tablets: the homepage tool cards. */
function Cards({ ids, onUnsave }: { ids: string[]; onUnsave?: (id: string) => void }) {
  return (
    <div className="saved-cards">
      {ids.map((id) => {
        const t = getTool(id);
        return (
          <div key={id} className="saved-card">
            <Link className="calc-card tool-card" href={toolPath(id)}>
              <div className={"calc-card-icon" + (t.color ? " " + t.color : "")}>
                <ToolIcon name={t.icon} size={20} />
              </div>
              <div className="calc-card-text">
                <div className="calc-card-title">{t.name}</div>
                <div className="calc-card-desc">{t.desc}</div>
              </div>
              <span className="tool-card-cta" aria-hidden="true">
                Open tool <ArrowRight size={14} strokeWidth={2.2} />
              </span>
            </Link>
            {onUnsave && (
              <button type="button" className="saved-card-unsave" aria-label={`Remove ${t.name} from saved`} title="Remove from saved" onClick={() => onUnsave(id)}>
                <Star size={16} fill="currentColor" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Saved and recently used tools (stored on this device only). */
export function SavedList() {
  const { saved, recent, ready, toggleSaved, clearRecent } = useSavedTools();
  const s = saved.filter((id) => known.has(id));
  const r = recent.filter((id) => known.has(id));
  if (!ready) return <div className="saved-loading" aria-hidden="true" />;
  return (
    <>
      <h2 className="list-heading">
        <Star size={14} aria-hidden="true" /> Saved tools
      </h2>
      {s.length ? (
        <>
          <Rows ids={s} onUnsave={toggleSaved} />
          <Cards ids={s} onUnsave={toggleSaved} />
        </>
      ) : (
        <div className="empty-state">
          <Star size={28} aria-hidden="true" />
          <p>
            Tap the star on any tool to keep it here.
            <br />
            Saved tools stay on this device.
          </p>
        </div>
      )}
      <h2 className="list-heading list-heading-row">
        <span>
          <Clock size={14} aria-hidden="true" /> Recently used
        </span>
        {r.length > 0 && (
          <button type="button" className="text-btn" onClick={clearRecent}>
            Clear
          </button>
        )}
      </h2>
      {r.length ? (
        <>
          <Rows ids={r} />
          <Cards ids={r} />
        </>
      ) : (
        <p className="empty-note">Tools you open will appear here.</p>
      )}
    </>
  );
}
