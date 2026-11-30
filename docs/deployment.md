# Deployment

The site is static: HTML, CSS, JS and an SVG. It needs no server runtime, no
database and no build step on the host. Upload the directory and it works.

Local development uses XAMPP at `http://localhost/swiftfigure/`, but any static
server will do.

> This page describes deploying the current static site. Planned hosting is
> Cloudflare Pages (free) serving a Next.js static export; see
> [project/tech-stack.md](project/tech-stack.md). The chosen domain is
> `swiftfigure.com`, **locked until purchased**; see
> [project/domain.md](project/domain.md).

## The blocker: the domain

**Every absolute URL on the site currently points at the placeholder
`https://calchub.example.com`.** Canonical tags, `og:url`, all JSON-LD `url`
fields, the sitemap and `robots.txt` all use it.

A canonical tag pointing at a domain you do not own tells search engines the
real page is somewhere else, so **no page can rank until this is changed.** It
is the first launch task, not the last.

### Swapping it

```bash
node tools/set-domain.js https://yourdomain.com
node tools/build-sitemap.js
```

The script rewrites every occurrence across HTML, XML, TXT and the build
scripts, so future regenerations use the new domain too. It validates the input
looks like a real https domain and normalises a trailing slash.

The placeholder is kept byte-identical everywhere precisely so this is a single
safe operation. If you ever hand-edit a URL, keep the exact string.

Verify afterwards:

```bash
grep -rc 'calchub.example.com' --include=*.html . | grep -v ':0' || echo "clean"
```

## Pre-launch checklist

### Content and structure

```bash
node tools/build-content.js        # everything regenerated from packs
node tools/sync-sidebar.js         # pages outside a pack kept in step
node tools/validate-pages.js       # 86 pages, must report 0 failed
node tools/validate-tabs.js        # mode-tab wiring
node tools/clean-chars.js --check . # typography, must report 0
node tools/build-sitemap.js        # regenerate after any page change
```

Then the link check from
[adding-a-calculator.md](adding-a-calculator.md#8-build-and-validate) - it must
report zero broken links.

### Before going live

- [ ] Real domain swapped in and sitemap regenerated
- [ ] `robots.txt` points at the real sitemap URL
- [ ] HTTPS with a valid certificate; HTTP redirects to HTTPS
- [ ] One canonical host: pick `www` or bare and redirect the other
- [ ] A real 404 page
- [ ] Favicon loads
- [ ] `about`, `contact`, `privacy` and `terms` reviewed for real details
- [ ] Search for `lorem` and `ipsum` across the repository, in case placeholder
      text ever reaches production
- [ ] Spot-check pages on a phone, not just a narrow desktop window

### After going live

- [ ] Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Request indexing for the highest-value pages
- [ ] Run a few pages through the Rich Results Test to confirm FAQ and
      breadcrumb markup is read correctly
- [ ] Check Core Web Vitals; the site should score well, having no framework,
      but confirm rather than assume
- [ ] Watch Search Console for crawl errors in the first fortnight

## Hosting

Any static host works. Things worth configuring:

| Setting | Why |
| --- | --- |
| Gzip or Brotli compression | The CSS and JS are the only sizeable assets |
| Long cache headers on `assets/` | They change rarely |
| Short cache on HTML | So content updates appear promptly |
| HTTP/2 or HTTP/3 | Many small requests, no bundling |
| Trailing-slash consistency | Avoids duplicate URLs |

If you add cache-busting later, note that asset URLs are referenced by a plain
relative path in every page, so a filename hash would need a site-wide rewrite.
A query string or a version directory is simpler.

## Rollback

There is no build artefact, so rollback is whatever your version control or
host provides. The generated regions can always be reproduced from the content
packs by running the builder, so packs plus calculator markup are the things
genuinely worth protecting.

**Note:** this project is not currently a git repository. Initialising one
before launch is strongly advisable, since the builder rewrites 86 files in
place and there is otherwise no way to see or undo what changed.
