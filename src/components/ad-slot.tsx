// Ad placement. Renders nothing while ads are off (SITE.adsEnabled), so the
// layout is unchanged until AdSense is live. When on, it reserves its height
// so the page does not jump as the ad loads.
//
// Placement rules (docs/project/roadmap.md, Phase 4): between the hero and
// the first category, between long category sections, and on tool pages
// below the calculator or in the sidebar. Never beside calculator inputs,
// upload buttons or primary actions.

import { SITE } from "@/site/config";

export type AdPlacement = "home-top" | "home-mid" | "tool-below-calculator" | "tool-in-article" | "tool-sidebar";

const HEIGHT: Record<AdPlacement, number> = {
  "home-top": 100,
  "home-mid": 250,
  "tool-below-calculator": 250,
  "tool-in-article": 250,
  "tool-sidebar": 600,
};

export function AdSlot({ placement }: { placement: AdPlacement }) {
  if (!SITE.adsEnabled) return null;
  return (
    <aside className="ad-slot" data-placement={placement} style={{ minHeight: HEIGHT[placement] }} aria-label="Advertisement">
      <span className="ad-slot-label">Advertisement</span>
    </aside>
  );
}
