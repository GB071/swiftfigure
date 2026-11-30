# tools/

Node scripts for the Next.js site.

| Path | Purpose |
| --- | --- |
| `validate-out.mjs` | SEO, structure and link checks on the built `out/` (`npm run validate`) |
| `figures/*.mts` | Print each article's tables and worked examples from the shared formulas |
| `brand/build-icons.mjs` | Favicons, header logo and share image from `brand/original/` |
| `dev/serve-out.mjs` | Serve `out/` with clean URLs, like Cloudflare Pages |
| `dev/screens.mjs` | Device screenshots with real phone/tablet emulation |
| `dev/app-flow.mjs` | Phone smoke test: star, search, Saved |
| `migrate/` | Route generator and old-file to new-id map used during the port |
| `clean-chars.js` | Replaces fancy typography with plain ASCII |

```bash
npm run validate
node tools/figures/<slug>.mts
node tools/brand/build-icons.mjs
node tools/dev/serve-out.mjs 4000
node tools/clean-chars.js [--check] <path>
```

The old static site's build scripts (`build-content`, `build-sitemap`,
`sync-sidebar`, `validate-pages`, `validate-tabs`, `set-domain`) and content
packs were removed on 2026-11-30. The site's sitemap and robots come from
`src/app/sitemap.ts` and `src/app/robots.ts`.

**Note:** `clean-chars.js` deliberately skips `tools/*.js`. Its replacement
tables are built from the very characters it rewrites, and sweeping it
corrupts the code. Clean its comments by hand.
