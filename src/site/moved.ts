// Tools that moved to another category keep working for returning visitors:
// old ids in saved, recent and vote storage are read as the new ids. The
// public/_redirects file sends the old addresses to the new ones (301);
// tests/moved-tools.test.ts checks the two lists match.
import MOVED from "./moved-tools.json";

export const MOVED_TOOLS: Readonly<Record<string, string>> = MOVED;

/** The current id for a tool id that may be from before a move. */
export const currentToolId = (id: string): string => MOVED_TOOLS[id] ?? id;

/** Old ids of a tool, for reading storage written before it moved. */
export const formerToolIds = (id: string): string[] => Object.keys(MOVED_TOOLS).filter((k) => MOVED_TOOLS[k] === id);
