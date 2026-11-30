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

export { TOOLS };
