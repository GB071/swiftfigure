# SwiftFigure

Free online calculators and tools site, aimed at **US, UK and
European** search traffic and funded by **display ads** (AdSense first).
Formerly the working name "CalcHub"; that name is still in the code until the
rebrand.

Full documentation is in [`docs/`](docs/README.md). Read the project docs
first - they hold decisions the code does not show:

| Doc | Covers |
| --- | --- |
| [`docs/project/overview.md`](docs/project/overview.md) | Goals, market, revenue model, current state |
| [`docs/project/domain.md`](docs/project/domain.md) | Domain status, purchase plan, email |
| [`docs/project/tech-stack.md`](docs/project/tech-stack.md) | Next.js static export on Cloudflare (Worker static assets); constraints and migration plan |
| [`docs/project/roadmap.md`](docs/project/roadmap.md) | Phased task list - tick items off as they are done |
| [`docs/project/decisions.md`](docs/project/decisions.md) | Decision log and open questions |
| [`docs/project/search-status.md`](docs/project/search-status.md) | Google/Bing indexing requests, Search Console findings, next steps |

Before adding or porting a calculator read
[`docs/porting-calculators.md`](docs/porting-calculators.md). How the old
static site worked is in [`docs/legacy/`](docs/legacy/) (historical).

## Hard stops

- **The domain is `swiftfigure.com`**, locked into the code by the owner on
  2026-12-01 (`SITE.url` in `src/site/config.ts`; canonicals, sitemap and
  schema follow it). **Purchased 2026-12-04** at Hostinger, registered to the
  owner's company (Ecreate Infotech), expires 2027-12-04. DNS, email routing
  and Cloudflare setup are done by the owner in their accounts, step by step.
- **Do not commit or push without being asked.** Remote is
  `https://github.com/GB071/swiftfigure.git`, branch `main`. Commits use the
  owner's git identity (Ghanshyam Bhingradiya).
- **No AI references in commit messages or PR descriptions.** No
  `Co-Authored-By` AI lines, no "generated with" footers, no mention of AI.
  Plain messages describing the change.
- **Do not publish an unverified number** (see the critical rule below).

## Project facts

| | |
| --- | --- |
| Domain | `swiftfigure.com` - set in code 2026-12-01, purchased 2026-12-04 (Hostinger, registrant: the company) |
| Stack | Next.js (TypeScript, App Router, `output: 'export'`) on **Cloudflare Workers static assets** (free; was planned as Pages), live at swiftfigure.com since 2026-12-04 and rebuilt from GitHub `main` on every push. `wrangler.jsonc` holds the config; the only server code is `worker/` (`/api/contact`). Supabase or D1 only if a feature needs a database |
| URLs | Clean, no `.html`, category-first, no trailing slash: `/financial/mortgage-calculator` |
| Budget | Rs 0-5,000 total; the domain should be the only recurring cost |
| Revenue target | Rs 2-3 lakh/month from ads |
| Local folder | `D:\xampp\htdocs\swiftfigure`; run with `npm run dev`, or build and `node tools/dev/serve-out.mjs 4000` |
| Backup | `D:\xampp\htdocs\calculators` is the pre-git copy. Do not edit it |

Static export means no server features: no server actions, request-time
route handlers, middleware, ISR, `cookies()`/`headers()`, or default
`next/image` optimisation. Supabase free projects pause after about a week of
inactivity, so no page may depend on a database. Vercel was rejected because
its free Hobby plan is non-commercial. Details in `tech-stack.md`.

Open decision (in `decisions.md`): analytics (Cloudflare Web Analytics
recommended). Deferred on purpose: other languages and the server-based SEO
tools. Ask rather than assume. Settled: India-only pages deleted, US spelling
for everyone, repo private, number format by browser locale. New
calculators are paused until launch, then added steadily from keyword data
(2026-12-02; see decisions.md).

## The critical rule

**Every number published in an article must match what that page's calculator
computes.** Generate table and worked-example figures with a Node script using
the same formula the page uses, then paste the output. Never type a
plausible-looking number. This caught four separate classes of error during the
initial build, all of which had been written as confident statements. In the
Next.js version, keep each formula in one shared function used by both the
component and the figure-generating script.

If a figure cannot be verified, do not publish it.

## Commands

```bash
npm run dev          # local dev server
npm run check        # typecheck + parity tests + static build + validator + SEO audit
npm test             # tests, incl. parity (old page vs new component)
npm run build        # static export to out/
npm run validate     # SEO/structure/link checks on out/
npm run seo          # SEO audit of out/: OG/Twitter tags, alt text, heading order,
                     # schema fields, duplicates, sitemap/robots, orphan pages
node tools/figures/<slug>.mts   # print the figures used in that article
node tools/brand/build-icons.mjs # favicons, logo, share image from brand/original/
node tools/dev/serve-out.mjs 4000  # serve out/ with clean URLs, like Cloudflare
node tools/dev/screens.mjs <dir> / /financial/loan-calculator   # device screenshots (local Chrome)
node tools/dev/app-flow.mjs <dir>  # phone smoke test: star, search, Saved
```

Check layouts by eye with `tools/dev/screens.mjs` (SCREENS_DEVICES=phone,small,tablet,desktop;
SCREENS_BASE=http://localhost:4000 for the built site). Below 1024px the site is an
app shell (`src/components/app-shell.tsx`); test phone and iPad after UI changes.
On Git Bash prefix with `MSYS_NO_PATHCONV=1` so "/" arguments are not rewritten.


Porting and adding calculators: [docs/porting-calculators.md](docs/porting-calculators.md).
Each formula lives once in `src/formulas/`, used by the component and the
figure script. Article content is in `src/content/<category>/<slug>.ts`.

## The old static site

Removed 2026-11-30. Its pages and `assets/js/main.js` live on only as
parity-test fixtures in `tests/legacy-site/` (not served, not built). Do not
edit them except to fix a test fixture; edit the Next.js code instead.

```bash
node tools/clean-chars.js [--check] <path>  # normalise typography to ASCII
```

## Conventions

- Numeric table columns need `class="num"` on **both** `th` and `td`.
- Plain ASCII punctuation. No em dashes, en dashes, Unicode minus, curly quotes
  or prose arrows; run `clean-chars.js` after content changes. Genuine maths
  notation and functional UI icons stay.
- US spelling (analyze, optimize, color, behavior) everywhere, decided
  2026-11-30 and applied to every article. Two anchor ids stay British
  (`colour-blindness`, `flavours`) so existing links keep working.
- Titles max 65 characters, meta descriptions 110-165. The validator enforces
  both.
- Escape `<` and `>` in prose or they parse as markup.
- New content targets US/UK/EU readers: dollar/pound/euro examples, no lakh or
  crore, no India-specific schemes unless the page is explicitly about one.

## Gotchas that have already bitten

- **Next.js 16 static export on Windows** writes prefetch files as folders
  (`__next.financial/loan-calculator/__PAGE__.txt`) instead of the dotted names
  the browser requests. Linux builds (Cloudflare) are fine; `serve-out.mjs`
  maps the names for local testing.
- **Headless Chrome `--window-size` is not a phone**: it ignores the viewport
  meta and has a ~500px minimum. Use `tools/dev/screens.mjs` (real emulation).

- **Production builds use webpack** (`npm run build` = `next build --webpack`).
  Turbopack's production build hangs silently at "Creating an optimized
  production build" on the WebAssembly encoders used by the image tools.
  Also: never name a component prop `process`; it shadows Node's global and
  breaks prerendering.
- **pdf.js files are static copies** in `public/pdfjs/<version>/` (worker,
  fonts, cMaps). Re-run `node tools/dev/copy-pdfjs-assets.mjs` after
  upgrading `pdfjs-dist`.

- **`clean-chars.js` must not run over `tools/*.js`.** Those files contain
  replacement tables and regex character classes made of the characters being
  replaced; sweeping them once silently changed behaviour. The script skips
  them now. Clean their comments by hand.
- **Blanket character replacement hits code as well as prose.** It once turned
  a search-result arrow icon into the word "to" and mangled a CSS
  `@keyframes to {` block. Check CSS and JS parse after any sweep.
- **The validator must ignore `<script>` bodies.** Sample markup inside a JS
  string produced false "multiple `<h1>`" and unbalanced-tag failures.
- **Deleting a tool means more than deleting the route:** remove it from
  `src/site/tools.ts`, `src/site/home.ts`, every `related` list in
  `src/content/`, and its parity test. Then run `npm run check`.
- **Set Open Graph tags only through `socialMeta()`** (`src/site/seo.ts`). Next.js
  replaces a parent's `openGraph` when a page sets its own, which silently
  dropped the share image from every tool page until 2026-12-01.
- **"Runs in your browser" is a promise.** About 230 places say a tool works on the device or that nothing is uploaded. If a tool ever sends what the visitor enters to a server, set `usesServer: true` on it in `src/site/tools.ts`; `tests/browser-claims.test.ts` then fails until its card, article and category text stop making that promise. Update the privacy policy in the same change. Report a mistake and votes are the only things that send data today, and only when the visitor chooses (2026-12-11).
- **Moving a tool to another category changes its URL.** Add the old and new id to `src/site/moved-tools.json` and a 301 line to `public/_redirects`; `tests/moved-tools.test.ts` checks both (one hop, no chains), and saved, recent and vote storage read old ids as new (`src/site/moved.ts`). Move its D1 votes row too (`UPDATE votes SET tool = ...`). 17 tools moved 2026-12-11. Five categories (construction, conversion, physics, energy, everyday) have pages but are left out of `HOME_CATEGORIES` until they have about 4-5 tools; new tools of those kinds go straight into them.
- **Category pages follow the homepage order** (`src/site/home.ts`), not
  alphabetical; reorder there.

## Current state (2026-12-01)

- Next.js 16 static export on `main`, the only branch (`nextjs-migration`
  merged and deleted 2026-11-30): every tool from the old site ported with parity tests against
  the old pages, plus new browser-only tools; `out/` validates clean. Old
  static site removed from the root 2026-11-30.
- Never state a tool count in site copy (it changes).
- Renamed for US/UK: Investment (was SIP), Loan (EMI), Mortgage (Home Loan),
  CD (FD), Savings (RD). All 10 finance articles rewritten for US/UK/EU with
  script-generated figures (`tools/figures/`). No Indian references on the site.
- Default currency guessed from the browser region; no rupee option. Numbers
  display in the browser locale (`1.234 €` in de-DE): components use
  `useFormat()` / `<Money>` from `src/lib/currency.tsx`, never `fmtNum`.
  Article text and figure scripts keep `fmtNum` (fixed US format).
- Dates and times follow the browser locale too (2026-12-10). Components pass
  `useFormat().dateLocale` to the date formatters; it is undefined until the
  locale is known, so pre-rendered HTML and parity tests keep the old fixed
  formats. Full dates in article text ("6 April 2026") are marked by
  `markDates` (`src/lib/article-dates.ts`) and rewritten in the browser by
  `<LocalDates>`. Write them out in full so they get marked. Machine formats (ISO
  dates, sitemap and schema output) stay fixed.
- Pop-up panels (Select dropdown, date picker) render into `document.body`
  and are placed by `usePopover` (`src/components/popover.ts`), so no card
  can clip them on phones. Keep any new pop-up on the same hook.
- Titles with a tax year use the `{year}` slot, filled from `sources.review.years` (`src/site/years.ts`); never type the year. The URL never has a year in it.
- Tax and rate tools hold dated official rates with source URLs in
  `src/formulas/`, each `*_SOURCES` with `review: { checked, by, rates }`.
  The test fails after `by`; `node tools/dev/rates-due.mjs` lists what is due.
  Calendar and refresh steps: [docs/project/rate-calendar.md](docs/project/rate-calendar.md).
  All articles are in US spelling.
- Image & PDF category (`/image`) runs entirely in the browser with WASM
  encoders; its benchmark is `tools/dev/image-bench.mts`, with private
  reference samples in the gitignored `.bench/`. Results must match
  TinyPNG/iLovePDF quality or the tool is not kept.
- Before adding a tool, check whether Google answers it in the results page
  (unit converters, timer, coin flip, color picker...). If it does, skip it.
  Such existing tools sit last in their homepage section.
- Old-page bugs found during the port are fixed (see
  [docs/migration-notes.md](docs/migration-notes.md)). No alert/confirm/prompt:
  in-page notices only (`src/components/notice.tsx`), enforced by a test.
- Live at swiftfigure.com since 2026-12-04; no ads; cookieless Cloudflare Web Analytics on (described generically in the policies). Report a mistake, Cite and helpful votes on every tool (2026-12-11); votes live in Cloudflare D1 (`worker/votes.ts`, tables in `worker/schema.sql`). `hello@swiftfigure.com` forwards to the owner (Cloudflare Email Routing);
  the contact form emails the owner via `worker/` (Turnstile-protected). Privacy/Cookie policies describe a cookie-free site;
  update them before ads (see `docs/project/privacy-compliance.md`). Any new
  localStorage key goes in `src/lib/site-storage.ts` (a test enforces it).

## Working style

- **Project state lives in the repo, not in Claude memory.** The owner often
  starts fresh sessions. Plans, status, pending steps and decisions go in
  `docs/` (roadmap.md, decisions.md, search-status.md or a new .md linked from
  `docs/README.md`), never only in auto-memory and never as a Claude Doc or
  artifact. Pending work (e.g. the finance batch in roadmap 3d) starts only
  when the owner says go.
- Verify claims against the code or a computation rather than asserting them.
- Prefer fixing shared code (formula, registry, component) over fixing every page.
- Run the validators after changes; each one caught a real bug.
- Update `docs/project/roadmap.md` and `decisions.md` when something is done or
  decided, with the date.
- Say plainly when something could not be verified. Visual rendering has been
  checked structurally rather than by eye.
