// Embedded calculator pages (/embed/...): only the calculator, a short
// estimates notice and a credit link that opens the full page in a new tab.
// No site header, footer or app bar (see HideOnEmbed in embed-client.tsx).

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DISCLAIMERS } from "./tool-page";
import { EmbedResizer } from "./embed-client";
import { absUrl, decode, SITE } from "@/site/config";
import { getTool, toolPath } from "@/site/registry";
import type { ToolContent } from "@/site/types";

/** Kept out of search: the full tool page is the one to rank. */
export function embedMetadata(id: string, c: ToolContent): Metadata {
  return {
    title: { absolute: `${getTool(id).name} (embedded) | ${SITE.name}` },
    description: decode(c.description),
    robots: { index: false, follow: true },
  };
}

export function EmbedPage({ id, children }: { id: string; children: ReactNode }) {
  const tool = getTool(id);
  const disclaimer = DISCLAIMERS[tool.category];
  return (
    <main className="embed-page">
      <h1 className="embed-title">{tool.name}</h1>
      {children}
      <p className="embed-foot">
        {disclaimer && (
          <>
            {disclaimer}{" "}
            <a href={absUrl("/terms")} target="_blank" rel="noopener">
              Terms of use
            </a>
            <br />
          </>
        )}
        <a className="embed-credit" href={absUrl(toolPath(id))} target="_blank" rel="noopener">
          {tool.name} by {SITE.name}
        </a>
      </p>
      <EmbedResizer />
    </main>
  );
}
