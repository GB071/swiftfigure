"use client";

import { useState } from "react";
import { Select, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { buildRobots, COMMON_BOTS, type RobotsGroup, type RobotsPolicy } from "@/formulas/robots";
import { DISABLED, downloadText, OutputBox, TEXT_INPUT } from "./output-tools";

type G = RobotsGroup & { key: number; choice: string };

const AGENT_OPTIONS: Option[] = [
  { value: "*", label: "* (all crawlers)" },
  ...COMMON_BOTS.map((b) => ({ value: b.token, label: `${b.token} - ${b.who}` })),
  { value: "custom", label: "Custom user-agent..." },
];

const POLICY_OPTIONS: Option[] = [
  { value: "allow", label: "Allow everything" },
  { value: "disallow", label: "Block everything" },
  { value: "custom", label: "Custom Allow / Disallow paths" },
];

let nextKey = 1;
const group = (agent: string, policy: RobotsPolicy, disallow = "", allow = ""): G => ({ key: nextKey++, choice: agent, agent, policy, allow, disallow, crawlDelay: "" });

const CARD = { background: "var(--bg-soft)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 18, marginBottom: 14 } as const;
const TWO = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 } as const;

export default function Calculator() {
  const [groups, setGroups] = useState<G[]>(() => [group("*", "custom", "/admin/\n/cart/\n/search", "/admin/public/"), group("GPTBot", "disallow")]);
  const [sitemaps, setSitemaps] = useState("https://example.com/sitemap.xml");
  const r = buildRobots({ groups, sitemaps });
  const blocked = r.errors.length > 0;

  const update = (key: number, patch: Partial<G>) => setGroups((gs) => gs.map((g) => (g.key === key ? { ...g, ...patch } : g)));

  return (
    <div className="tool-grid" style={{ alignItems: "start" }}>
      <div>
        <div className="tool-actions" style={{ marginTop: 0, marginBottom: 14 }}>
          <span className="text-muted" style={{ fontSize: 13 }}>
            Start from:
          </span>
          <button type="button" id="preset-allow" className="tool-action-btn" onClick={() => setGroups([group("*", "allow")])}>
            Allow all
          </button>
          <button type="button" id="preset-block" className="tool-action-btn" onClick={() => setGroups([group("*", "disallow")])}>
            Block all
          </button>
        </div>

        {groups.map((g, i) => (
          <fieldset key={g.key} style={{ ...CARD, margin: "0 0 14px" }} data-group={i}>
            <legend className="form-label" style={{ padding: "0 6px", margin: 0 }}>
              Group {i + 1}
            </legend>
            <div style={TWO}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor={`agent-${i}`}>
                  User-agent
                </label>
                <Select
                  id={`agent-${i}`}
                  value={g.choice}
                  options={AGENT_OPTIONS}
                  ariaLabel={`Group ${i + 1} user-agent`}
                  onChange={(v) => update(g.key, { choice: v, agent: v === "custom" ? "" : v })}
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor={`policy-${i}`}>
                  Rules
                </label>
                <Select id={`policy-${i}`} value={g.policy} options={POLICY_OPTIONS} searchable={false} ariaLabel={`Group ${i + 1} rules`} onChange={(v) => update(g.key, { policy: v as RobotsPolicy })} />
              </div>
            </div>
            {g.choice === "custom" && (
              <div className="form-group" style={{ margin: "12px 0 0" }}>
                <label className="form-label" htmlFor={`custom-agent-${i}`}>
                  Custom user-agent token
                </label>
                <div className="input-wrap">
                  <input type="text" id={`custom-agent-${i}`} value={g.agent} placeholder="e.g. MyCrawler" onChange={(e) => update(g.key, { agent: e.target.value })} style={TEXT_INPUT} />
                </div>
              </div>
            )}
            {g.policy === "custom" && (
              <div style={{ ...TWO, marginTop: 12 }}>
                <div>
                  <label className="form-label" htmlFor={`disallow-${i}`}>
                    Disallow paths
                  </label>
                  <textarea id={`disallow-${i}`} className="tool-textarea" style={{ minHeight: 110 }} spellCheck={false} placeholder={"/private/\n/*.pdf$"} value={g.disallow} onChange={(e) => update(g.key, { disallow: e.target.value })} />
                </div>
                <div>
                  <label className="form-label" htmlFor={`allow-${i}`}>
                    Allow paths
                  </label>
                  <textarea id={`allow-${i}`} className="tool-textarea" style={{ minHeight: 110 }} spellCheck={false} placeholder="/private/press-kit/" value={g.allow} onChange={(e) => update(g.key, { allow: e.target.value })} />
                </div>
              </div>
            )}
            <div style={{ ...TWO, marginTop: 12, alignItems: "end" }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor={`delay-${i}`}>
                  Crawl-delay (seconds, optional)
                </label>
                <div className="input-wrap">
                  <input type="text" inputMode="decimal" id={`delay-${i}`} value={g.crawlDelay} placeholder="none" onChange={(e) => update(g.key, { crawlDelay: e.target.value })} style={TEXT_INPUT} />
                </div>
              </div>
              <div>
                <button type="button" className="tool-action-btn" data-remove={i} onClick={() => setGroups((gs) => gs.filter((x) => x.key !== g.key))}>
                  Remove group
                </button>
              </div>
            </div>
          </fieldset>
        ))}

        <button type="button" id="add-group" className="tool-action-btn" onClick={() => setGroups((gs) => [...gs, group("Googlebot", "custom")])}>
          + Add user-agent group
        </button>

        <div className="form-group mt-3">
          <label className="form-label" htmlFor="sitemaps">
            Sitemap URLs (one per line)
          </label>
          <textarea id="sitemaps" className="tool-textarea" style={{ minHeight: 90 }} spellCheck={false} placeholder="https://example.com/sitemap.xml" value={sitemaps} onChange={(e) => setSitemaps(e.target.value)} />
        </div>
      </div>

      <div>
        <OutputBox id="out" label="robots.txt" value={r.text} disabled={blocked} minHeight={360} />
        <div className="tool-actions">
          <button
            type="button"
            id="download"
            className="tool-action-btn"
            disabled={blocked || !r.text}
            style={blocked || !r.text ? DISABLED : undefined}
            onClick={() => downloadText(r.text, "text/plain;charset=utf-8", "robots.txt")}
          >
            Download robots.txt
          </button>
        </div>
        {blocked && (
          <div className="mt-2">
            <Notice tone="error" id="robotsErrors">
              <div>Fix these before copying; the lines are left out of the file until then:</div>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
                {r.errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </Notice>
          </div>
        )}
        {r.notes.map((n) => (
          <div className="mt-2" key={n}>
            <Notice>{n}</Notice>
          </div>
        ))}
        <p className="text-muted mt-2" style={{ fontSize: 13 }}>
          Upload the file to the root of your site, so it is served at /robots.txt. It is a request to well-behaved crawlers, not access control.
        </p>
      </div>
    </div>
  );
}
