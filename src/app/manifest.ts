import type { MetadataRoute } from "next";
import { SITE } from "@/site/config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} - Free Online Calculators and Tools`,
    short_name: SITE.name,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#5738F5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
