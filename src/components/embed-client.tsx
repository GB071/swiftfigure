"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { RESIZE_MESSAGE } from "@/site/embeds";

export const isEmbedPath = (p: string | null) => !!p && (p === "/embed" || p.startsWith("/embed/"));

/** Site chrome (header, footer, app bar) is left out of embedded pages. */
export function HideOnEmbed({ children }: { children: ReactNode }) {
  return isEmbedPath(usePathname()) ? null : <>{children}</>;
}

/** Tells the page that embeds us how tall we are, so it can fit the iframe. */
export function EmbedResizer() {
  useEffect(() => {
    const page = document.querySelector(".embed-page");
    if (window.parent === window || !page) return;
    let last = 0;
    // Measured from the content, not the document: the document is at least
    // as tall as the iframe, so it could never shrink.
    const send = () => {
      const height = Math.ceil(page.getBoundingClientRect().bottom + window.scrollY);
      if (height === last) return;
      last = height;
      window.parent.postMessage({ type: RESIZE_MESSAGE, height }, "*");
    };
    send();
    const ro = new ResizeObserver(send);
    ro.observe(page);
    return () => ro.disconnect();
  }, []);
  return null;
}
