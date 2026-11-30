# SwiftFigure brand

`original/` holds the files exactly as supplied (2026-11-30). Never edit them;
generate web assets from them instead.

- `swiftfigure-logo.png` - full logo, transparent background
- `swiftfigure-logo-original.svg` - SVG wrapper around the same PNG (an embedded bitmap, not vector paths). Kept for reference; not used on the site because it is 5x larger and no sharper. A true vector redraw is still to do if needed.
- `favicon-transparent/` - favicons with transparent corners (used)
- `favicon-first-version/` - first favicon set, opaque black corners (kept for reference)


```bash
node tools/brand/build-icons.mjs
```

That writes to `public/`: `favicon.ico` (16/32/48), `favicon-16/32/48.png`,
`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `logo.png` (header,
2x) and `og-image.png` (1200x630 share image). The Apple touch icon is made
opaque with the icon's edge violet, because iOS shows transparency as black.

## Colors sampled from the logo

| Use | Hex |
| --- | --- |
| "Figure" wordmark purple | `#5738F5` |
| "Swift" wordmark near-black | `#0E1020` |
| Icon gradient, top-left | `#8A54FA` |
| Icon gradient, bottom-right | `#3B2AEC` |
