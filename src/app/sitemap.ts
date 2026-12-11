import type { MetadataRoute } from "next";
import { absUrl } from "@/site/config";
import { toolPath, TOOLS } from "@/site/registry";

export const dynamic = "force-static";

// Priority by category, with a few high-value pages promoted individually.
const CATEGORY_PRIORITY: Record<string, number> = {
  financial: 0.85, health: 0.8, math: 0.75, business: 0.75, developer: 0.7, security: 0.7,
  text: 0.7, seo: 0.7, time: 0.65, generators: 0.65, image: 0.7, productivity: 0.6,
  energy: 0.75, everyday: 0.65, construction: 0.7, conversion: 0.6, physics: 0.6,
};
const PAGE_PRIORITY: Record<string, number> = {
  "financial/loan-calculator": 0.95,
  "financial/investment-calculator": 0.95,
  "financial/mortgage-calculator": 0.95,
  "health/bmi-calculator": 0.9,
  "math/percentage-calculator": 0.85,
};

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: it would be the build time on every page, which tells
  // search engines all pages changed on each deploy, so they learn to ignore it.
  return [
    { url: absUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...TOOLS.map((t) => ({
      url: absUrl(toolPath(t.id)),
     
      changeFrequency: "monthly" as const,
      priority: PAGE_PRIORITY[t.id] ?? CATEGORY_PRIORITY[t.category] ?? 0.5,
    })),
    { url: absUrl("/categories"), changeFrequency: "weekly" as const, priority: 0.7 },
    ...Object.keys(CATEGORY_PRIORITY).map((c) => ({ url: absUrl("/" + c), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...([["about", 0.5], ["contact", 0.4], ["privacy", 0.3], ["cookies", 0.3], ["terms", 0.3]] as const).map(([p, priority]) => ({
      url: absUrl("/" + p),
     
      changeFrequency: "yearly" as const,
      priority,
    })),
  ];
}
