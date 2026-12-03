"use client";

// Homepage "Popular tools": one panel, tabs switch the category.
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "@/components/tool-icon";
import { getTool, toolPath } from "@/site/registry";
import { POPULAR_TABS } from "@/site/home-page";
import s from "./popular-tabs.module.css";

export function PopularTabs() {
  const [tab, setTab] = useState(0);
  const r = POPULAR_TABS[tab];
  return (
    <div className={s.panel}>
      <div className={s.tabs} role="tablist" aria-label="Popular tools by category">
        {POPULAR_TABS.map((row, i) => (
          <button
            key={row.title}
            type="button"
            role="tab"
            id={`pop-tab-${i}`}
            aria-selected={i === tab}
            aria-controls="pop-panel"
            className={`${s.tab} ${i === tab ? s.tabOn : ""}`}
            onClick={() => setTab(i)}
          >
            {row.title}
          </button>
        ))}
      </div>
      <div className={s.grid} role="tabpanel" id="pop-panel" aria-labelledby={`pop-tab-${tab}`}>
        {r.tools.map((id) => {
          const t = getTool(id);
          return (
            <Link key={id} href={toolPath(id)} className={s.tile}>
              <span className={`calc-card-icon ${t.color || ""}`}>
                <ToolIcon name={t.icon} size={18} />
              </span>
              <span>
                <span className={s.name}>{t.name}</span>
                <span className={s.desc}>{t.desc}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <Link href={r.href} className={s.more}>
        {r.more} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}
