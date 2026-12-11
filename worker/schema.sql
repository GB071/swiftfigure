-- SwiftFigure D1 database (binding DB in wrangler.jsonc). Created 2026-12-11
-- for helpful votes (worker/votes.ts); later features add their own tables here.
-- To apply: Cloudflare dashboard > Storage & databases > D1 SQLite Database >
-- swiftfigure > Console. The console joins pasted lines into one, so a "--"
-- comment swallows the rest: paste the one-line version at the end of this
-- file, Execute, then type /tables to check. Every statement is safe to run again.

-- Running totals per tool: one row per tool id (src/site/tools.ts).
CREATE TABLE IF NOT EXISTS votes (
  tool TEXT PRIMARY KEY,
  up INTEGER NOT NULL DEFAULT 0,
  down INTEGER NOT NULL DEFAULT 0,
  updated TEXT NOT NULL
);

-- Each browser's vote per tool for the day, so it can be switched or taken
-- back. key is a SHA-256 of the day's random salt, the browser's random voter
-- code and the tool. vote is "up", "down" or "none". Deleted the next day.
CREATE TABLE IF NOT EXISTS vote_guard (
  key TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  vote TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS vote_guard_day ON vote_guard (day);

-- New votes per connection per tool for the day (limit in worker/votes.ts).
-- key is a SHA-256 of the day's salt, the IP address and the tool; the IP
-- itself is never stored. Deleted the next day.
CREATE TABLE IF NOT EXISTS ip_guard (
  key TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  n INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS ip_guard_day ON ip_guard (day);

-- The random salt for each day, made by the Worker on the day's first vote
-- and deleted with that day's guard rows.
CREATE TABLE IF NOT EXISTS daily_salt (
  day TEXT PRIMARY KEY,
  salt TEXT NOT NULL
);

-- One line for the dashboard console (same statements, no comments):
-- CREATE TABLE IF NOT EXISTS votes (tool TEXT PRIMARY KEY, up INTEGER NOT NULL DEFAULT 0, down INTEGER NOT NULL DEFAULT 0, updated TEXT NOT NULL); CREATE TABLE IF NOT EXISTS vote_guard (key TEXT PRIMARY KEY, day TEXT NOT NULL, vote TEXT NOT NULL); CREATE INDEX IF NOT EXISTS vote_guard_day ON vote_guard (day); CREATE TABLE IF NOT EXISTS ip_guard (key TEXT PRIMARY KEY, day TEXT NOT NULL, n INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS ip_guard_day ON ip_guard (day); CREATE TABLE IF NOT EXISTS daily_salt (day TEXT PRIMARY KEY, salt TEXT NOT NULL);
