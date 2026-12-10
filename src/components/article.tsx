// Renders a tool page's article, FAQ and related grid from content data.
// Output markup matches what the old static site's content builder produced.

import Link from "next/link";
import { Fragment } from "react";
import type { Block, ToolContent } from "@/site/types";
import { getTool, toolPath } from "@/site/registry";
import { ToolIcon } from "./tool-icon";
import { Toc } from "./toc";
import { AdSlot } from "./ad-slot";
import { markDates } from "@/lib/article-dates";

// Full dates are marked so LocalDates can show them in the visitor's locale.
const html = (s: string) => ({ __html: markDates(s) });
const escText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function BlockView({ b }: { b: Block }) {
  if (typeof b === "string") return <p dangerouslySetInnerHTML={html(b)} />;
  if ("p" in b) return <p dangerouslySetInnerHTML={html(b.p)} />;
  if ("lead" in b) return <p className="lead" dangerouslySetInnerHTML={html(b.lead)} />;
  if ("h2" in b) return <h2 id={b.id} dangerouslySetInnerHTML={html(b.h2)} />;
  if ("h3" in b) return <h3 dangerouslySetInnerHTML={html(b.h3)} />;
  if ("takeaways" in b)
    return (
      <div className="takeaways">
        <h3 dangerouslySetInnerHTML={html(b.title || "Key takeaways")} />
        <ul>
          {b.takeaways.map((t, i) => (
            <li key={i} dangerouslySetInnerHTML={html(t)} />
          ))}
        </ul>
      </div>
    );
  if ("callout" in b) return <div className={"callout" + (b.warn ? " warn" : "")} dangerouslySetInnerHTML={html(b.callout)} />;
  if ("formula" in b)
    return (
      <div
        className="formula-box"
        dangerouslySetInnerHTML={html(`<strong>${b.formula}</strong>` + (b.where ? "<br><br>" + b.where.join("<br>") : ""))}
      />
    );
  if ("ul" in b)
    return (
      <ul>
        {b.ul.map((t, i) => (
          <li key={i} dangerouslySetInnerHTML={html(t)} />
        ))}
      </ul>
    );
  if ("ol" in b)
    return (
      <ol>
        {b.ol.map((t, i) => (
          <li key={i} dangerouslySetInnerHTML={html(t)} />
        ))}
      </ol>
    );
  if ("steps" in b)
    return (
      <ol className="step-list">
        {b.steps.map((t, i) => (
          <li key={i} dangerouslySetInnerHTML={html(t)} />
        ))}
      </ol>
    );
  if ("table" in b) {
    const t = b.table;
    const num = new Set(t.num || []);
    return (
      <>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                {t.head.map((h, i) => (
                  <th key={i} className={num.has(i) ? "num" : undefined} dangerouslySetInnerHTML={html(h)} />
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, i) => (
                    <td key={i} className={num.has(i) ? "num" : undefined} dangerouslySetInnerHTML={html(c)} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {t.note && <p className="updated-note" dangerouslySetInnerHTML={html(t.note)} />}
      </>
    );
  }
  if ("html" in b) return <div dangerouslySetInnerHTML={html(b.html)} />;
  return null;
}

function TocFor({ body }: { body: Block[] }) {
  const heads = body.filter((b): b is { h2: string; id: string; toc?: string } => typeof b === "object" && "h2" in b && !!b.id);
  if (heads.length < 4) return null;
  return <Toc heads={heads.map((h) => ({ id: h.id, label: h.toc || h.h2 }))} />;
}

export function RelatedGrid({ ids }: { ids: string[] }) {
  if (!ids.length) return null;
  return (
    <>
      <h2 className="mt-3">Related Calculators</h2>
      <div className="related-grid mt-2">
        {ids.map((id) => {
          const t = getTool(id);
          return (
            <Link key={id} className="calc-card" href={toolPath(id)}>
              <div className={"calc-card-icon" + (t.color ? " " + t.color : "")}>
                <ToolIcon name={t.icon} size={18} />
              </div>
              <div className="calc-card-text">
                <div className="calc-card-title">{t.short}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function Article({ content }: { content: ToolContent }) {
  // On long articles, one ad before the third section heading.
  const h2At = content.body.flatMap((b, i) => (typeof b === "object" && "h2" in b ? [i] : []));
  const midAd = h2At.length >= 5 ? h2At[2] : -1;
  return (
    <div className="content-section">
      <TocFor body={content.body} />
      {content.body.map((b, i) => (
        <Fragment key={i}>
          {i === midAd && <AdSlot placement="tool-in-article" />}
          <BlockView b={b} />
        </Fragment>
      ))}
      {content.sources && (
        <>
          <h2 id="sources">Sources</h2>
          <p dangerouslySetInnerHTML={html(escText(content.sources.note))} />
          <ul className="sources-list">
            {content.sources.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>{" "}
                <span className="text-muted">({l.publisher})</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <h2 id="faq">Frequently Asked Questions</h2>
      <div className="faq">
        {content.faq.map((f, i) => (
          <details key={i}>
            <summary dangerouslySetInnerHTML={html(f.q)} />
            <p dangerouslySetInnerHTML={html(f.a)} />
          </details>
        ))}
      </div>
      <RelatedGrid ids={content.related} />
    </div>
  );
}
