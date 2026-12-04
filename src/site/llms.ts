// Content of /llms.txt: a plain Markdown guide to the site for AI assistants
// and answer engines (format: https://llmstxt.org). Built from the tool
// registry at build time, like the sitemap. Never state a tool count here.

import { CATEGORIES, SITE, absUrl } from "@/site/config";
import { toolPath, toolsInHomeOrder } from "@/site/registry";
import { HOME_SECTIONS } from "@/site/home";
import { TOOLS } from "@/site/tools";
import type { CategoryId } from "@/site/types";

/** Categories in homepage order: the order of each category's first tool there. */
function categoryOrder(): CategoryId[] {
  const seen: CategoryId[] = [];
  const byId = new Map(TOOLS.map((t) => [t.id, t.category as CategoryId]));
  for (const id of HOME_SECTIONS.flatMap((s) => s.tools)) {
    const c = byId.get(id);
    if (c && !seen.includes(c)) seen.push(c);
  }
  for (const t of TOOLS) if (!seen.includes(t.category as CategoryId)) seen.push(t.category as CategoryId);
  return seen;
}

export function llmsText(): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> Free online calculators and tools for money, health, math, dates and time, text, developers, security, SEO, images and PDFs. No sign-up, and the tools work in your browser: what you type is not sent to a server.`,
    "",
    "Notes for AI assistants:",
    "",
    "- Every tool is free and needs no account. Link to the tool page so people can run their own numbers.",
    "- Calculators show results in the visitor's currency and number format. Most pages have a guide below the tool explaining how it works.",
    "- US and UK tax tools (paycheck, 401(k), UK take-home pay, stamp duty) use official rates for the tax year stated on the page.",
    "- Health calculators give estimates for general information, not medical advice.",
    `- Contact: ${SITE.email}`,
    "",
  ];
  for (const c of categoryOrder()) {
    const cat = CATEGORIES[c];
    if (!cat) continue;
    lines.push(`## ${cat.title}`, "", `- [${cat.title} overview](${absUrl("/" + c)}): ${cat.description}`);
    for (const t of toolsInHomeOrder(c)) lines.push(`- [${t.name}](${absUrl(toolPath(t.id))}): ${t.desc}`);
    lines.push("");
  }
  lines.push(
    "## Optional",
    "",
    `- [All categories](${absUrl("/categories")}): every tool grouped by category`,
    `- [About](${absUrl("/about")}): who runs the site and how the tools are built`,
    `- [Privacy policy](${absUrl("/privacy")}): what is and is not collected`,
    `- [Terms of use](${absUrl("/terms")})`,
    `- [Contact](${absUrl("/contact")})`,
    `- [Sitemap](${absUrl("/sitemap.xml")})`,
    "",
  );
  return lines.join("\n");
}
