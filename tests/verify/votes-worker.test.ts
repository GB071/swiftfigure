// Helpful votes: worker/votes.ts against a real SQLite database built from
// worker/schema.sql (D1 is SQLite), through a small D1-shaped adapter.
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import { type D1Like, type D1Statement, IP_DAILY_LIMIT, type Vote, helpfulCount, recordVote, validateVote } from "../../worker/votes";

function d1(): { db: D1Like; raw: DatabaseSync } {
  const raw = new DatabaseSync(":memory:");
  raw.exec(readFileSync("worker/schema.sql", "utf8"));
  const stmt = (sql: string, args: unknown[] = []): D1Statement => ({
    bind: (...values) => stmt(sql, values),
    first: async <T>() => (raw.prepare(sql).get(...(args as never[])) as T) ?? null,
    run: async () => ({ meta: { changes: Number(raw.prepare(sql).run(...(args as never[])).changes) } }),
  });
  return { raw, db: { prepare: (sql) => stmt(sql), batch: async (list) => Promise.all(list.map((s) => s.run())) } };
}

const day1 = new Date(Date.UTC(2026, 11, 11, 9, 0, 0));
const day2 = new Date(Date.UTC(2026, 11, 12, 9, 0, 0));
const tool = "financial/loan-calculator";
const HOME = "203.0.113.5"; // one internet connection
const OTHER = "198.51.100.7";
// Browsers' random voter codes.
const v = (n: number) => n.toString(16).padStart(32, "0");
const [W1, W2] = [v(1), v(2)];
const counts = (raw: DatabaseSync) => raw.prepare("SELECT up, down FROM votes WHERE tool = ?").get(tool);
const vote = (db: D1Like, voter: string, choice: Vote, ip = HOME, when = day1, t = tool) => recordVote(db, { tool: t, vote: choice, voter }, ip, when);

describe("validateVote", () => {
  it("accepts only real tools, up/down/none and a 32-character voter code", () => {
    expect(validateVote({ tool, vote: "up", voter: W1 })).toEqual({ ok: true, data: { tool, vote: "up", voter: W1 } });
    expect(validateVote({ tool, vote: "none", voter: W1 })).toMatchObject({ ok: true });
    expect(validateVote({ tool: "financial/made-up", vote: "up", voter: W1 })).toMatchObject({ ok: false, error: "Unknown tool." });
    expect(validateVote({ tool, vote: "meh", voter: W1 })).toMatchObject({ ok: false, error: "Invalid vote." });
    for (const voter of [undefined, "", "abc", "X".repeat(32), W1 + "0"]) expect(validateVote({ tool, vote: "up", voter })).toMatchObject({ ok: false, error: "Invalid voter." });
  });
});

describe("recordVote", () => {
  it("counts each browser once; repeating a vote changes nothing", async () => {
    const { db, raw } = d1();
    expect(await vote(db, W1, "up")).toEqual({ helpful: 1, counted: true });
    expect(await vote(db, W1, "up")).toEqual({ helpful: 1, counted: true });
    expect(counts(raw)).toEqual({ up: 1, down: 0 });
    // Neither the voter code nor the IP address is stored.
    const stored = ["vote_guard", "ip_guard", "votes"].map((t) => JSON.stringify(raw.prepare(`SELECT * FROM ${t}`).all())).join("");
    expect(stored).not.toContain(HOME);
    expect(stored).not.toContain(W1);
  });

  it("keeps two browsers on one connection separate: a thumbs down never removes someone else's thumbs up", async () => {
    const { db, raw } = d1();
    expect(await vote(db, W1, "up")).toEqual({ helpful: 1, counted: true });
    expect(await vote(db, W2, "down")).toEqual({ helpful: 1, counted: true });
    expect(counts(raw)).toEqual({ up: 1, down: 1 });
  });

  it("lets a browser switch or take back its own vote", async () => {
    const { db, raw } = d1();
    await vote(db, W1, "up");
    await vote(db, W2, "up");
    expect(await vote(db, W1, "down")).toEqual({ helpful: 1, counted: true });
    expect(counts(raw)).toEqual({ up: 1, down: 1 });
    expect(await vote(db, W1, "none")).toEqual({ helpful: 1, counted: true });
    expect(counts(raw)).toEqual({ up: 1, down: 0 });
    expect(await vote(db, W1, "up")).toEqual({ helpful: 2, counted: true });
    // Taking back a vote that was never cast changes nothing; counts never go below zero.
    expect(await vote(db, v(99), "none")).toEqual({ helpful: 2, counted: true });
    expect(counts(raw)).toEqual({ up: 2, down: 0 });
  });

  it(`limits one connection to ${IP_DAILY_LIMIT} new votes per tool per day; changes still work`, async () => {
    const { db, raw } = d1();
    for (let i = 1; i <= IP_DAILY_LIMIT; i++) expect((await vote(db, v(i), "up")).counted).toBe(true);
    expect(await vote(db, v(500), "up")).toEqual({ helpful: IP_DAILY_LIMIT, counted: false });
    // Another tool, or another connection, is not affected.
    expect((await vote(db, v(500), "up", HOME, day1, "health/bmi-calculator")).counted).toBe(true);
    expect((await vote(db, v(501), "up", OTHER)).counted).toBe(true);
    // A browser that already voted can still change its vote.
    expect(await vote(db, v(1), "down")).toEqual({ helpful: IP_DAILY_LIMIT, counted: true });
    expect(counts(raw)).toEqual({ up: IP_DAILY_LIMIT, down: 1 });
  });

  it("starts each day fresh and clears the previous day's rows", async () => {
    const { db, raw } = d1();
    await vote(db, W1, "up");
    expect(await vote(db, W1, "up", HOME, day2)).toEqual({ helpful: 2, counted: true });
    for (const t of ["vote_guard", "ip_guard", "daily_salt"]) expect(raw.prepare(`SELECT DISTINCT day FROM ${t}`).all()).toEqual([{ day: "2026-12-12" }]);
  });

  it("reports only thumbs-up votes as the helpful count", async () => {
    const { db } = d1();
    expect(await helpfulCount(db, tool)).toBe(0);
    await vote(db, W1, "down");
    expect(await helpfulCount(db, tool)).toBe(0);
    await vote(db, W2, "up");
    expect(await helpfulCount(db, tool)).toBe(1);
  });
});
