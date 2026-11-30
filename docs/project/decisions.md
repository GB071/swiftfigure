# Decision log

Newest first. Record the decision, the date and the reason, so later work does
not reopen settled questions.

## Decided

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-11-30 | Hosting: Cloudflare Pages (free), building from GitHub `main` | Free and allows commercial/ad-funded sites; Vercel Hobby is non-commercial and Pro exceeds the budget. Laravel/PHP hosting rejected (needs a server the site does not use) |
| 2026-11-30 | Framework: Next.js with static export; Supabase or D1 only if a feature needs a database | Owner's choice for long-term maintainability. Static export keeps hosting free and portable. See [tech-stack.md](tech-stack.md) |
| 2026-11-30 | Clean URLs without `.html`, category-first, no trailing slash | Site not live, so no rankings to protect; Cloudflare Pages redirects `.html` URLs |
| 2026-11-30 | Domain can stay registered at Hostinger with nameservers on Cloudflare | Hosting and registrar are independent |
| 2026-11-30 | Domain `swiftfigure.com`, **locked until purchased** | Available, standard .com price, easy to spell, fits calculators and tools. See [domain.md](domain.md) |
| 2026-11-30 | Buy cheap first year (Hostinger), DNS on Cloudflare, transfer to Cloudflare Registrar before renewal | Lowest total cost; Cloudflare renews at cost |
| 2026-11-30 | Free email via Cloudflare Email Routing + Gmail "Send mail as" | No paid mailbox needed |
| 2026-11-30 | Brand renamed from CalcHub (temporary) to SwiftFigure | CalcHub domain unavailable; name was a placeholder |
| 2026-11-30 | Repository `GB071/swiftfigure`, local folder `D:\xampp\htdocs\swiftfigure` | Version control before any further changes |
| 2026-11-30 | Target market US, UK and Europe only | Higher ad RPM; owner's monetisation strategy |
| 2026-11-30 | Revenue: display ads only; AdSense first | Owner's strategy; budget Rs 0-5,000, full-time |

## Open

| Question | Options | Notes |
| --- | --- | --- |
| India-only pages (GST, PPF, NPS, HRA, Income Tax India) | Delete / keep but de-emphasise / rework (GST into VAT) | Indian traffic does no harm but pays less. Deleting needs pack, related-map, sidebar, homepage and sitemap updates |
| Spelling | US English / British English | Site is British now. US is the largest, highest-RPM market |
| GitHub repo visibility | Private (recommended) / public | Public exposes all content packs and generators for copying |
