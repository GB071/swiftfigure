"use client";

import Link from "next/link";
import { ToolIcon } from "./tool-icon";
import { useSavedTools } from "@/lib/saved";
import { getTool, toolPath, TOOLS } from "@/site/registry";

const known = new Set(TOOLS.map((t) => t.id));

/** Horizontal row of recently used tools; renders nothing until there are some. */
export function RecentRow() {
  const { recent } = useSavedTools();
  const ids = recent.filter((id) => known.has(id)).slice(0, 8);
  if (!ids.length) return null;
  return (
    <section className="recent-row" aria-label="Recently used">
      <div className="container">
        <h2 className="list-heading">Recently used</h2>
        <div className="recent-scroller">
          {ids.map((id) => {
            const t = getTool(id);
            return (
              <Link key={id} href={toolPath(id)} className="recent-card">
                <span className={"calc-card-icon" + (t.color ? " " + t.color : "")}>
                  <ToolIcon name={t.icon} size={20} />
                </span>
                <span className="recent-card-title">{t.short}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
