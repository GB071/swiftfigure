# Migration notes (static site to Next.js, 2026-11-30)

## How parity was checked

Every tool has a test in `tests/parity/` that loads the old static page in
JSDOM with its original scripts, renders the new React component, applies the
same inputs to both and requires identical output. Random, clock-based and
visual outputs were compared on their deterministic parts (length, format,
character set) or with seeded randomness and fixed clocks. Run with
`npm test`. The tests need the old HTML files, so keep them until these bugs
are fixed and the old site is retired.

## Deliberate differences from the old pages

- US/UK labels and money defaults; renamed tools (see decisions.md).
- No Indian references: no rupee currency, no Asia/Kolkata in time zone
  lists (world clock default shows Paris), dates formatted `en-GB`
  (`15 Jan 2026`) instead of `en-IN`.
- Retirement defaults: retire at 65, 3% inflation, 7% / 5% returns.
  Mutual fund default return 7% (was 12%). Time zone converter targets London
  (New York for visitors in London).
- Mortgage page now shows its amortization schedule (the old page's script
  expected a `#schedule` table that was missing, so it never showed).
- Random number: no modulo bias, and unique draws always return the number
  asked for (the old page could silently return fewer).
- Security: JWT claims and the SERP preview render input as text, not HTML;
  HTML to Text parses in an inert document (no script or image loading).
- Time zone converter no longer crashes for visitor zones outside its list.
- Corrupt saved data (to-do, pros/cons, world clock) is ignored, not fatal.

## Old-page bugs fixed after parity (2026-11-30)

Parity first required porting these as they were; they are now fixed, and
their parity cases replaced by direct assertions of the correct behavior.

| Tool | Bug that was fixed |
| --- | --- |
| All tools | Browser `alert()` boxes replaced by in-page notices (`src/components/notice.tsx`); `tests/no-native-dialogs.test.ts` blocks new ones. Contact form opens the visitor's email app instead of pretending to send |
| Meta tag generator | Description, Open Graph and Twitter tags restored; empty fields omitted |
| Age, date, pregnancy due date, business days | Dates are calendar days (UTC-safe); results identical in every time zone; "today" is the visitor's local day |
| Countdown, Unix timestamp | Default date-times are real local times |
| Pomodoro | Tab title changes only during a session and is restored after |
| QR code | Correct UTF-8 (no stray bytes or BOM); correct capacity; clear "too much text" notice; every case round-trip decoded with jsQR in tests |
| Scientific calculator | Factorial of brackets and functions, e.g. `(2+3)!`; invalid factorials explained |
| Slug generator | "." separator works |
| Title case, keyword density, hashtags, CSV/JSON tools | Words and keys like "constructor" and "__proto__" handled correctly |
| JS minifier | Regex literals detected and preserved; license comments kept intact |
| JSON validator, Image Base64 | No stale results; image type detected from its bytes |
| Random number, string, PIN, UUID, name, lorem ipsum, hashtags | Whole-number counts with sensible limits; invalid input shows a notice and disables the button |
| Password generator | Meter and length keep updating; notice when no character type is ticked |
| Freelance rate | Tax must be 0 to below 100%, with a notice |
| Counters | Fixed en-US number grouping, so pre-rendered and live numbers match |
| Markdown, case converter, reverse text | Output always reflects the current input |
| CSV to JSON, JSON to CSV | "Converted 1 row" instead of "Converted 1 rows" (2026-12-10) |
| Password strength | Replaced on 2026-12-10 by zxcvbn-ts (pattern-aware: common passwords, words, names, dates, keyboard walks, repeats); the old entropy formula and its parity test were removed. Earlier same-day fixes (spaces, repeated chunks, crack time in words) are superseded |
| Scientific calculator | 2026-12-10: own tokenizer and parser instead of building JavaScript for `new Function`; brackets close automatically, implicit multiplication, -3^2 = -9, Ans key, Backspace removes a whole token |
| Salary | 2026-12-10: per day is the weekly pay / 5 (was hourly x 8, wrong for any week other than 40 hours) |
| BMI | 2026-12-10: under 20 the adult categories and healthy range are not shown; a notice points to the CDC BMI-for-age charts |
| SMS / X counts | 2026-12-10: SMS parts follow GSM 03.38 (GSM-7 160/153, UCS-2 70/67, extension characters count 2); X length uses twitter-text v3 weighting (links 23, emoji 2, CJK 2) |
| SERP preview, meta title/description | 2026-12-10: desktop truncation by pixel width (580 px title, 920 px description) measured with canvas; character counts kept as a fallback |
| Markdown to HTML | 2026-12-10: marked (CommonMark + GFM: tables, task lists, strikethrough with one or two tildes, autolinks); raw HTML still escaped and output still sanitized |
| JS / CSS minifiers | 2026-12-10: Terser and csso replace the whitespace-only minifiers; JS beautify uses Terser (fixes counting brackets inside strings); CSS beautify unchanged |
| Business days | 2026-12-10: US federal and UK bank holidays (three regions) and custom days off; preselected from the browser language once the locale is known |
| Car / personal loan | 2026-12-10: car loan works from the vehicle price with down payment, trade-in (and amount owed), sales tax and fees under More options; personal loan adds an origination fee and the APR (businessLoan maths) |
| Hash generator | 2026-12-10: text or file, SHA-384 added, optional HMAC key, compare field; MD5 rewritten over bytes (lone surrogates now hash as U+FFFD like the SHA rows, instead of leaving MD5 blank) |

## Known minor issues

- Scientific calculator: a factorial applied to a result displayed in
  exponent form (e.g. `1e+21`) parses wrongly.
