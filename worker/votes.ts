// Helpful votes (2026-12-11). Totals per tool live in Cloudflare D1 (binding
// DB; tables in worker/schema.sql). Each browser has a random voter code
// (localStorage sf_voter) and one vote per tool per day, which it can switch
// or take back that day. Nothing personal is stored: guard rows are keyed by
// a SHA-256 of a random daily salt with the voter code or IP address, and are
// deleted the next day. A connection (IP address) can add at most
// IP_DAILY_LIMIT new votes per tool per day, so opening many private windows
// does not stuff the count, while people sharing a network (offices, mobile
// carriers) still vote separately.
//
// POST /api/vote  {"tool":"financial/loan-calculator","vote":"up"|"down"|"none","voter":"<32 hex>"}
// GET  /api/votes?tool=financial/loan-calculator
// Both answer with { helpful }: the number of thumbs-up votes. Thumbs-down
// counts are never published; they are for the owner (D1 dashboard).

import { TOOLS } from "../src/site/tools";

export const IP_DAILY_LIMIT = 10;

/** The parts of the D1 API this file uses (also met by the test adapter). */
export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ meta: { changes: number } }>;
}
export interface D1Like {
  prepare(sql: string): D1Statement;
  batch(statements: D1Statement[]): Promise<unknown[]>;
}

const TOOL_IDS = new Set(TOOLS.map((t) => t.id));

export type Vote = "up" | "down" | "none";
export type VoteInput = { tool: string; vote: Vote; voter: string };

/** Checks a posted vote. Only real tool ids and a well-formed voter code are accepted. */
export function validateVote(raw: unknown): { ok: true; data: VoteInput } | { ok: false; error: string } {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const tool = typeof o.tool === "string" ? o.tool : "";
  if (!TOOL_IDS.has(tool)) return { ok: false, error: "Unknown tool." };
  if (o.vote !== "up" && o.vote !== "down" && o.vote !== "none") return { ok: false, error: "Invalid vote." };
  const voter = typeof o.voter === "string" ? o.voter : "";
  if (!/^[0-9a-f]{32}$/.test(voter)) return { ok: false, error: "Invalid voter." };
  return { ok: true, data: { tool, vote: o.vote, voter } };
}

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(text: string): Promise<string> {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}

/** The UTC day, as the guard rows and salts are kept per UTC day. */
export const utcDay = (d: Date) => d.toISOString().slice(0, 10);

/** Number of thumbs-up votes for a tool. */
export async function helpfulCount(db: D1Like, tool: string): Promise<number> {
  const row = await db.prepare("SELECT up FROM votes WHERE tool = ?").bind(tool).first<{ up: number }>();
  return row?.up ?? 0;
}

/**
 * Sets this voter's vote on a tool for today: a new vote, a switch, or "none"
 * to take it back. Counts change only by the difference, so repeating the
 * same vote changes nothing. A new vote is refused (counted: false) once the
 * connection has added IP_DAILY_LIMIT votes to this tool today. Returns the
 * tool's helpful count afterwards.
 */
export async function recordVote(db: D1Like, input: VoteInput, ip: string, now: Date): Promise<{ helpful: number; counted: boolean }> {
  const day = utcDay(now);
  const fresh = hex(crypto.getRandomValues(new Uint8Array(16)).buffer as ArrayBuffer);
  await db.prepare("INSERT OR IGNORE INTO daily_salt (day, salt) VALUES (?, ?)").bind(day, fresh).run();
  const salt = (await db.prepare("SELECT salt FROM daily_salt WHERE day = ?").bind(day).first<{ salt: string }>())?.salt ?? fresh;
  const key = await sha256(`${salt}|voter|${input.voter}|${input.tool}`);

  const before = await db.prepare("SELECT vote FROM vote_guard WHERE key = ?").bind(key).first<{ vote: Vote }>();
  const prev: Vote = before?.vote ?? "none";
  if (prev === input.vote) return { helpful: await helpfulCount(db, input.tool), counted: true };

  const extra: D1Statement[] = [];
  if (!before && input.vote !== "none") {
    // A new voter on this tool today: check and count the connection.
    const ipKey = await sha256(`${salt}|ip|${ip}|${input.tool}`);
    const used = await db.prepare("SELECT n FROM ip_guard WHERE key = ?").bind(ipKey).first<{ n: number }>();
    if ((used?.n ?? 0) >= IP_DAILY_LIMIT) return { helpful: await helpfulCount(db, input.tool), counted: false };
    extra.push(
      db.prepare("INSERT INTO ip_guard (key, day, n) VALUES (?, ?, 1) ON CONFLICT (key) DO UPDATE SET n = n + 1").bind(ipKey, day),
    );
  }

  const dUp = (input.vote === "up" ? 1 : 0) - (prev === "up" ? 1 : 0);
  const dDown = (input.vote === "down" ? 1 : 0) - (prev === "down" ? 1 : 0);
  await db.batch([
    ...extra,
    db
      .prepare("INSERT INTO vote_guard (key, day, vote) VALUES (?, ?, ?) ON CONFLICT (key) DO UPDATE SET vote = excluded.vote")
      .bind(key, day, input.vote),
    db
      .prepare(
        "INSERT INTO votes (tool, up, down, updated) VALUES (?1, MAX(0, ?2), MAX(0, ?3), ?4) " +
          "ON CONFLICT (tool) DO UPDATE SET up = MAX(0, up + ?2), down = MAX(0, down + ?3), updated = ?4",
      )
      .bind(input.tool, dUp, dDown, now.toISOString()),
    // Earlier days' guard rows and salts are no longer needed.
    db.prepare("DELETE FROM vote_guard WHERE day < ?").bind(day),
    db.prepare("DELETE FROM ip_guard WHERE day < ?").bind(day),
    db.prepare("DELETE FROM daily_salt WHERE day < ?").bind(day),
  ]);
  return { helpful: await helpfulCount(db, input.tool), counted: true };
}

export const isToolId = (id: string) => TOOL_IDS.has(id);
