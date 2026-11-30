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
| [`docs/project/tech-stack.md`](docs/project/tech-stack.md) | Next.js static export on Cloudflare Pages; constraints and migration plan |
| [`docs/project/roadmap.md`](docs/project/roadmap.md) | Phased task list - tick items off as they are done |
| [`docs/project/decisions.md`](docs/project/decisions.md) | Decision log and open questions |

Before structural changes to the static site read
[`docs/architecture.md`](docs/architecture.md); before touching article content
read [`docs/content-system.md`](docs/content-system.md).

## Hard stops

- **The domain is locked.** `swiftfigure.com` is chosen but **not purchased**.
  Do not run `tools/set-domain.js`, put the domain in canonical URLs, or set up
  DNS/hosting for it until the owner confirms the purchase. The placeholder
  `https://calchub.example.com` stays until then.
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
| Domain | `swiftfigure.com` - locked, not purchased (backup: `handyfigure.com`) |
| Planned stack | Next.js (TypeScript, App Router, `output: 'export'`) on **Cloudflare Pages** (free); Supabase or D1 only if a feature needs a database |
| URLs | Clean, no `.html`, category-first, no trailing slash: `/financial/mortgage-calculator` |
| Current stack | Plain static HTML, one CSS file, one JS file, Node build scripts in `tools/` |
| Budget | Rs 0-5,000 total; the domain should be the only recurring cost |
| Revenue target | Rs 2-3 lakh/month from ads |
| Local folder | `D:\xampp\htdocs\swiftfigure`, served at `http://localhost/swiftfigure/` |
| Backup | `D:\xampp\htdocs\calculators` is the pre-git copy. Do not edit it |

Static export means no server features: no server actions, request-time
route handlers, middleware, ISR, `cookies()`/`headers()`, or default
`next/image` optimisation. Supabase free projects pause after about a week of
inactivity, so no page may depend on a database. Vercel was rejected because
its free Hobby plan is non-commercial. Details in `tech-stack.md`.

Open decisions (in `decisions.md`): local currency display, other languages.
Ask rather than assume. Settled 2026-11-30: India-only pages deleted, US
spelling for everyone (not by location), repo private.

## The critical rule

**Every number published in an article must match what that page's calculator
computes.** Generate table and worked-example figures with a Node script using
the same formula the page uses, then paste the output. Never type a
plausible-looking number. This caught four separate classes of error during the
initial build, all of which had been written as confident statements. In the
Next.js version, keep each formula in one shared function used by both the
component and the figure-generating script.

If a figure cannot be verified, do not publish it.

## Commands (Next.js site, branch `nextjs-migration`)

```bash
npm run dev          # local dev server
npm run check        # typecheck + parity tests + static build + validator
npm test             # parity tests only (old page vs new component)
npm run build        # static export to out/
npm run validate     # SEO/structure/link checks on out/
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

```bash
```

Porting and adding calculators: [docs/porting-calculators.md](docs/porting-calculators.md).
Each formula lives once in `src/formulas/`, used by the component and the
figure script. Article content is in `src/content/<category>/<slug>.ts`.

## Commands (old static site, kept as the parity reference)

```bash
node tools/build-content.js [pack]   # regenerate article + SEO markup
node tools/build-sitemap.js          # rebuild sitemap.xml from disk
node tools/sync-sidebar.js           # refresh sidebars outside content packs
node tools/validate-pages.js [dir]   # structural + SEO checks, exit 1 on fail
node tools/validate-tabs.js [dir]    # mode-tab wiring checks
node tools/clean-chars.js [--check] .# normalise typography to ASCII
node tools/set-domain.js https://... # domain swap - LOCKED until purchase
```

The old scripts use only the Node standard library.

## What is generated vs hand-written (static site)

`tools/build-content.js` rewrites, in every page listed in a content pack:

- `<title>`, meta description/keywords/robots, canonical, `og:*`, `twitter:*`
- all four `application/ld+json` blocks
- the whole `<div class="page-body">` block: article, FAQ, related grid, sidebar

It **never touches** the calculator markup in `.calc-layout` or the inline
`<script>` at the bottom of the page. Edit calculator behaviour in the HTML;
edit prose in the pack (`tools/content/*.js`). Editing generated regions
directly is wasted work: the next build overwrites it.

Exception: `financial/sip-calculator.html` predates the content system and is
not in any pack. Its article is edited directly in the HTML.

## Conventions

- Tool pages live exactly one directory deep. The builder and sidebar rely on
  `../` to reach the root; a deeper page breaks every relative link.
- Numeric table columns need `class="num"` on **both** `th` and `td`.
- Plain ASCII punctuation. No em dashes, en dashes, Unicode minus, curly quotes
  or prose arrows; run `clean-chars.js` after content changes. Genuine maths
  notation and functional UI icons stay.
- US spelling (analyze, optimize, color, behavior), decided 2026-11-30. The
  existing pages are still British until the conversion is done; new content
  is written in US English.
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

- **`clean-chars.js` must not run over `tools/*.js`.** Those files contain
  replacement tables and regex character classes made of the characters being
  replaced; sweeping them once silently changed behaviour. The script skips
  them now, and `build-content.js` writes those classes as `\u` escapes. Clean
  build-script comments by hand.
- **Blanket character replacement hits code as well as prose.** It once turned
  a search-result arrow icon into the word "to" and mangled a CSS
  `@keyframes to {` block. Check CSS and JS parse after any sweep.
- **The validator must ignore `<script>` bodies.** Sample markup inside a JS
  string produced false "multiple `<h1>`" and unbalanced-tag failures.
- **Deleting a page means more than deleting the file:** remove it from the
  content pack, every `related` map, any sidebar override, the homepage grid,
  and regenerate the sitemap. Then run the link check.

## Current state (2026-11-30)

- Next.js 16 static export on branch `nextjs-migration` (not committed yet):
  every tool from the old site ported with parity tests against the old
  pages, plus new browser-only tools; `out/` validates clean.
- Never state a tool count in site copy (it changes).
- Renamed for US/UK: Investment (was SIP), Loan (EMI), Mortgage (Home Loan),
  CD (FD), Savings (RD). All 10 finance articles rewritten for US/UK/EU with
  script-generated figures (`tools/figures/`). No Indian references on the site.
- Default currency guessed from the browser region; no rupee option.
- Old-page bugs found during the port are fixed (see
  [docs/migration-notes.md](docs/migration-notes.md)). No alert/confirm/prompt:
  in-page notices only (`src/components/notice.tsx`), enforced by a test.
- Not yet launched: no domain, no ads, no analytics; placeholder
  `example.com` emails; privacy policy says no ad cookies (rewrite before ads).

## Working style

- Verify claims against the code or a computation rather than asserting them.
- Prefer fixing the generator over fixing every page.
- Run the validators after changes; each one caught a real bug.
- Update `docs/project/roadmap.md` and `decisions.md` when something is done or
  decided, with the date.
- Say plainly when something could not be verified. Visual rendering has been
  checked structurally rather than by eye.
