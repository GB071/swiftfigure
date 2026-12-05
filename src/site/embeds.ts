// Calculators other sites may embed in an iframe. Each id needs a route at
// src/app/embed/<id>/page.tsx (a test checks this). Embed pages are noindex
// and are the only pages /_headers lets other sites frame.
//
// height: iframe height in px, measured on the built embed in a 375px column
// (the tallest layout); the snippet script then fits it. Re-measure after layout changes.

import { absUrl, SITE } from "./config";
import { toolPath } from "./registry";

export const EMBEDS: Record<string, { height: number }> = {
  "financial/mortgage-calculator": { height: 3250 },
  "financial/loan-calculator": { height: 1420 },
  "financial/compound-interest-calculator": { height: 1590 },
  "financial/uk-take-home-pay-calculator": { height: 2280 },
  "financial/paycheck-calculator": { height: 2790 },
  "financial/gold-value-calculator": { height: 2180 },
};

export const isEmbeddable = (id: string) => Object.prototype.hasOwnProperty.call(EMBEDS, id);

export const embedPath = (id: string) => "/embed/" + id;

/** Message an embed page sends its parent when its height changes. */
export const RESIZE_MESSAGE = "swiftfigure:height";

/**
 * The code a site owner pastes: the iframe, a visible credit link outside it
 * (a link inside an iframe is not a link from their page), and an optional
 * script that resizes the iframe to fit. The credit is a plain branded link
 * the owner may remove; the calculator works without it.
 */
export function embedSnippet(id: string, name: string): string {
  const src = absUrl(embedPath(id));
  const page = absUrl(toolPath(id));
  const origin = new URL(src).origin;
  return [
    `<iframe src="${src}" title="${name}" width="100%" height="${EMBEDS[id].height}" style="border:0;max-width:100%" loading="lazy" data-swiftfigure></iframe>`,
    `<p style="font-size:14px"><a href="${page}">${name} by ${SITE.name}</a></p>`,
    `<script>addEventListener("message",function(e){if(e.origin!=="${origin}"||!e.data||e.data.type!=="${RESIZE_MESSAGE}")return;document.querySelectorAll("iframe[data-swiftfigure]").forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.height+"px"})})</script>`,
  ].join("\n");
}
