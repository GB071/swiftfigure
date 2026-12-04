# Technology stack

## Decision (2026-11-30)

| Layer | Choice | Status |
| --- | --- | --- |
| Framework | **Next.js** (App Router, React), **static export** (`output: 'export'`) | Decided, not started |
| Hosting | **Cloudflare Workers static assets** (free plan); Cloudflare now steers new sites here instead of Pages. Config in `wrangler.jsonc` | Live 2026-12-04 |
| DNS / email | Cloudflare (free plan): DNS, Email Routing | Planned; see [domain.md](domain.md) |
| Database | Supabase or Cloudflare D1, **only if** a feature genuinely needs one | Not needed by any current tool |
| Source control | GitHub `GB071/swiftfigure`; Cloudflare Workers Builds runs `npm run build` + `npx wrangler deploy` on every push to `main` | Live |

The site is now the Next.js version. The old plain static HTML site (see
[../legacy/architecture.md](../legacy/architecture.md)) was removed on
2026-11-30; its pages remain only as parity-test fixtures in `tests/legacy-site/`.

### Why this combination

- **Budget.** Rs 0-5,000 in total; the domain should be the only recurring
  cost. Cloudflare Pages is free and, unlike Vercel's Hobby plan, allows
  commercial (ad-funded) sites.
- **Nothing needs a server.** Every calculator runs in the browser. A static
  export gives pre-built HTML that is fast worldwide and survives traffic
  spikes.
- **One dashboard.** Domain DNS, email forwarding and hosting all live in
  Cloudflare; the domain itself can stay registered at Hostinger.

### Alternatives rejected

| Option | Why not |
| --- | --- |
| Vercel Hobby | Vercel's fair-use guidelines limit Hobby to personal, non-commercial use. Ads very likely count as commercial |
| Vercel Pro | About US$20/month; exceeds the budget on its own |
| Laravel / PHP hosting | Adds a server the site does not need; free PHP hosts are unreliable and some inject ads or forbid AdSense; slower than a CDN |
| Staying on plain static HTML | Recommended for speed to launch, but the owner chose Next.js for long-term maintainability |
| Netlify free | Workable backup host for the same static export |

Because the output is a static export, the host can still be changed in an
afternoon.

## Constraints from static export

`output: 'export'` produces plain files with no server. Do not use:

- server actions, route handlers that run at request time, middleware
- `next/image` default optimisation (use `unoptimized: true` or pre-sized images)
- ISR / `revalidate`, `cookies()`, `headers()`, dynamic routes without
  `generateStaticParams`

If a future feature truly needs a server, solve it with a separate small
service (for example a Cloudflare Worker or Supabase) rather than giving up
static export.

### Supabase caveat

Supabase pauses a free-plan project after about a week of low database
activity; paid plans start at about US$25/month. So never make page rendering
depend on it. Use it only for optional extras (saved results, feedback,
counters) and only when such a feature is actually wanted.

## What the migration must keep

- **Speed.** Pages statically pre-rendered so search engines see the full
  article without running JS. Calculators hydrate client-side. No heavy UI
  libraries for simple forms; watch bundle size per page.
- **Privacy.** No tool sends user input anywhere. It is stated on the
  security, developer and text pages and must stay true.
- **The numeric-accuracy rule.** Every number in an article must equal what
  that page's calculator computes. Each formula lives in one plain TypeScript
  function, imported by the calculator component **and** by the script that
  generates article figures.
- **SEO markup.** Titles <= 65 chars, descriptions 110-165, canonical, Open
  Graph, Twitter, four JSON-LD types per tool page (WebApplication,
  BreadcrumbList, HowTo, FAQPage), breadcrumbs, FAQ.
- **Validators.** `tools/validate-out.mjs` runs the old site's checks against
  the built output in `out/`.
- **Writing rules.** Plain ASCII punctuation, title/description limits,
  `num` class on numeric table columns (see [../style-guide.md](../style-guide.md)).

## URLs

Not live yet, so there are no rankings to protect: set the final scheme now
and never change it after launch.

- Clean URLs without `.html`: `/financial/mortgage-calculator`. Cloudflare
  Pages serves `page.html` at `/page` and redirects the `.html` form, so
  canonicals, the sitemap and internal links must use the clean form.
- Keep the category-first structure (`/financial/...`, `/health/...`).
- No trailing slash (`trailingSlash: false`); pick one form and keep it.

## Migration plan

1. Scaffold Next.js (TypeScript, App Router, static export) in the repo
   alongside the static site.
2. Shared layout: header, footer, sidebar, search, currency picker, theme.
3. Port the stylesheet and design tokens from `assets/css/main.css`.
4. Content-pack loader: turn `tools/content/*.js` into typed data that drives
   article, FAQ, related grid, metadata and JSON-LD.
5. Extract each calculator's formula from its page's inline `<script>` into a
   shared function; build the calculator as a client component.
6. Port all 86 tools. **Scripted parity check**: for each tool, run the same
   inputs through the old and new formula and require identical results.
7. `sitemap.ts`, `robots.ts`, `not-found.tsx` (404).
8. Port validators; run on `out/`.
9. Connect Cloudflare Pages to GitHub; preview deployments on every push.
10. When at parity, delete the static HTML, `assets/` and the old `tools/`
    build scripts in one reviewed commit. **Done 2026-11-30**: the old pages
    and `main.js` are kept only as parity fixtures in `tests/legacy-site/`.

Add new tools (mortgage, pay calculators, etc.) only after step 5 exists, so
nothing is built twice.

Sources consulted 2026-11-30: Vercel fair-use guidelines
(vercel.com/docs/limits/fair-use-guidelines), Supabase project pausing
(supabase.com/docs/guides/platform/free-project-pausing), Supabase pricing.
Cloudflare Pages `.html` redirect behaviour is from memory: confirm in the
Cloudflare Pages docs ("Serving Pages") during setup. Plans change; re-check
before acting.
