"use client";

// Placement for pop-up panels (the Select dropdown and the date picker).
// The panel is rendered into document.body with position: fixed and placed
// from its button, so no card, scroll box or collapsible section can clip or
// offset it. Added 2026-12-10 after the More page clipped the currency list
// and the date picker ran off the bottom of phone screens.

import { useLayoutEffect, type RefObject } from "react";

const GAP = 6;
const EDGE = 12;

/**
 * Keep `panelRef` attached to `anchorRef` while `open`.
 * - `shrink`: the panel scrolls inside (a list), so cap its height to the room
 *   on the side it opens towards.
 * - otherwise (a calendar) keep its natural height: below if it fits, else
 *   above, else slid up so the whole panel stays on screen.
 * `minWidth` is the narrowest the panel may be; it is never narrower than the
 * button or wider than the screen.
 */
export function usePopover(
  open: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  { shrink = false, minWidth = 0, maxHeight = 320, deps = [] as unknown[] } = {},
) {
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const anchor = anchorRef.current;
      const panel = panelRef.current;
      if (!anchor || !panel) return;
      const r = anchor.getBoundingClientRect();
      const vv = window.visualViewport;
      const vw = vv?.width ?? window.innerWidth;
      const vh = vv?.height ?? window.innerHeight;
      const below = vh - r.bottom - EDGE - GAP;
      const above = r.top - EDGE - GAP;

      panel.style.minWidth = Math.min(Math.max(r.width, minWidth), vw - 2 * EDGE) + "px";
      panel.style.maxWidth = vw - 2 * EDGE + "px";

      let top: number | null = null;
      let bottom: number | null = null;
      if (shrink) {
        const up = below < 220 && above > below;
        panel.style.maxHeight = Math.max(140, Math.min(maxHeight, up ? above : below)) + "px";
        if (up) bottom = vh - r.top + GAP;
        else top = r.bottom + GAP;
      } else {
        panel.style.maxHeight = vh - 2 * EDGE + "px";
        const h = panel.offsetHeight;
        if (h <= below) top = r.bottom + GAP;
        else if (h <= above) bottom = vh - r.top + GAP;
        else top = Math.max(EDGE, vh - EDGE - h);
      }
      panel.style.top = top === null ? "auto" : top + "px";
      panel.style.bottom = bottom === null ? "auto" : bottom + "px";
      panel.style.transformOrigin = bottom !== null ? "bottom center" : "top center";
      panel.style.left = Math.max(EDGE, Math.min(r.left, vw - EDGE - panel.offsetWidth)) + "px";
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    window.visualViewport?.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("resize", place);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, shrink, minWidth, maxHeight, ...deps]);
}
