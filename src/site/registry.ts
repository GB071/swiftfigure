import { HOME_SECTIONS } from "./home";
import { TOOLS } from "./tools";
import type { Tool } from "./types";

const BY_ID = new Map(TOOLS.map((t) => [t.id, t]));

export function getTool(id: string): Tool {
  const t = BY_ID.get(id);
  if (!t) throw new Error(`Unknown tool id: ${id}`);
  return t;
}

export const toolPath = (id: string) => "/" + id;

export function toolsInCategory(category: string): Tool[] {
  return TOOLS.filter((t) => t.category === category).sort((a, b) => a.name.localeCompare(b.name));
}

/** Homepage display order (most-used first), used wherever a category is listed. */
const HOME_ORDER = new Map(HOME_SECTIONS.flatMap((s) => s.tools).map((id, i) => [id, i]));

/** A category's tools in the same order as on the homepage. */
export function toolsInHomeOrder(category: string): Tool[] {
  return TOOLS.filter((t) => t.category === category).sort(
    (a, b) => (HOME_ORDER.get(a.id) ?? 1e6) - (HOME_ORDER.get(b.id) ?? 1e6) || a.name.localeCompare(b.name),
  );
}

export { TOOLS };
