# SwiftFigure brand

`original/` holds the source files the site icons are built from. Never edit
them in place; replace them and rerun:

```bash
node tools/brand/build-icons.mjs
```

- `swiftfigure-logo.png` - full logo, transparent background (as supplied)
- `swiftfigure-logo-original.svg` - SVG wrapper around the same PNG (an embedded bitmap, not vector paths); kept for reference, not used
- `favicon-transparent/` - the favicon set used by the site (16, 32, 48, 180, 192, 512 px and favicon.ico)

The current favicon set (2026-11-30) was derived from the supplied
favicons: the glossy highlight bands were removed and the background
repainted with the logo icon's own gradient, so favicon and logo match.
The white artwork (S, bars, speed lines) is the supplied artwork.

`archive/` keeps earlier files unchanged:

- `favicon-transparent-supplied/` - the favicon set as supplied (glossy, slightly more magenta)
- `favicon-first-version/` - the first supplied set, with opaque black corners
- `compare-original-logo-matched.png` - supplied favicon, logo icon and current favicon side by side

The build writes to `public/`: `favicon.ico` (16/32/48), `favicon-16/32/48.png`,
`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `logo.png` and
`logo@3x.png` (header, 2x and 3x) and `og-image.png` (1200x630 share image).
The Apple touch icon is made opaque with the logo icon's edge violet,
because iOS shows transparency as black.

## Colors sampled from the logo

| Use | Hex |
| --- | --- |
| "Figure" wordmark purple | `#5738F5` |
| "Swift" wordmark near-black | `#0E1020` |
| Icon gradient, top-left | `#8A54FA` |
| Icon gradient, bottom-right | `#3B2AEC` |
