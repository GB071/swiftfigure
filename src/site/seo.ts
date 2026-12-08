// Open Graph and Twitter tags for every page. Next.js replaces (does not
// merge) a parent's openGraph/twitter objects when a page sets its own, so a
// page that sets a title here would otherwise lose the share image. Build them
// all through this helper so each page gets the full set.
import type { Metadata } from "next";
import { SITE } from "./config";

export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: SITE.name };

export function socialMeta({ title, description, path }: { title: string; description: string; path: string }): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", url: path, title, description, siteName: SITE.name, locale: "en_US", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", site: SITE.xHandle, title, description, images: [OG_IMAGE.url] },
  };
}
