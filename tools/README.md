# tools/

Build and validation scripts. All use only the Node standard library.

| Script | Purpose |
| --- | --- |
| `build-content.js` | Rewrites head SEO, article and sidebar from a content pack |
| `build-sitemap.js` | Regenerates `sitemap.xml` from the files on disk |
| `sync-sidebar.js` | Refreshes the sidebar on pages not owned by a pack |
| `validate-pages.js` | Structural and SEO checks; exits non-zero on failure |
| `validate-tabs.js` | Verifies mode-tab markup matches the page script |
| `clean-chars.js` | Replaces AI-looking typography with plain ASCII |
| `set-domain.js` | One-time swap of the placeholder domain |
| `content/*.js` | Article content, one pack per subject area |

```bash
node tools/build-content.js [pack]
node tools/build-sitemap.js
node tools/sync-sidebar.js
node tools/validate-pages.js [dir|file]
node tools/validate-tabs.js [dir|file]
node tools/clean-chars.js [--check] <path>
node tools/set-domain.js https://yourdomain.com
```

Documentation lives in [`../docs/`](../docs/README.md):

- [content-system.md](../docs/content-system.md) for packs, blocks and the builder
- [adding-a-calculator.md](../docs/adding-a-calculator.md) for the full recipe
- [architecture.md](../docs/architecture.md) for how the site fits together

**Note:** `clean-chars.js` deliberately skips `tools/*.js`. Those files contain
replacement tables and regex character classes built from the very characters
it rewrites, and sweeping them corrupts the code. Clean their comments by hand.
