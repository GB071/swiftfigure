# Domain

> **PURCHASED 2026-12-04.** Registered at Hostinger (the owner's personal
> Hostinger account, company billing). The registrant is the owner's company,
> Ecreate Infotech, with the owner as contact; privacy protection on. Expires
> 2027-12-04. **Auto-renew is off by the owner's choice (2026-12-04)**: transfer to
> Cloudflare Registrar any time after 2027-02-02 (the 60-day lock), and in any
> case well before 2027-12-04, or renew by hand. Next: nameservers to Cloudflare, Pages custom domain, email
> routing (checklist below).

## Chosen domain

| | |
| --- | --- |
| Domain | `swiftfigure.com` |
| Status | Purchased 2026-12-04 at Hostinger; expires 2027-12-04; set in code 2026-12-01 |
| Availability | Confirmed unregistered on 2026-11-30 and again on 2026-12-04 via the Verisign .com RDAP registry. Availability can change at any time |
| Meaning | "Swift" = quick; "figure" = a number / to work something out. Reads as "quick answers" |
| Backup | None. `handyfigure.com` was unregistered on 2026-11-30 but **registered by someone else by 2026-12-04** |
| Why `.com` | Neutral for US/UK/EU. A country TLD such as `.in` would signal India to Google |

Before buying: check the price and **renewal** price at checkout, and run a
quick trademark search at the USPTO (US) and UKIPO (UK).

## Purchase plan (lowest total cost)

Budget constraint: Rs 0-5,000 in total, so the domain should be the only
recurring cost.

1. **Buy for one year** at the cheapest first-year price. The owner found
   Hostinger cheapest. Hostinger's low price is typically a first-year promo;
   check the renewal price. Buy no add-ons (hosting, email, SEO tools, extra
   TLDs). Make sure WHOIS privacy is on and free.
2. **Point the nameservers at Cloudflare** (free plan) straight away. This
   gives free DNS and free email forwarding, and is required to use the bare
   `swiftfigure.com` as a Cloudflare Pages custom domain. The domain can stay
   registered at Hostinger; only the nameservers change.
3. **Transfer to Cloudflare Registrar** 1-2 months before the first renewal
   (registrars lock new domains for 60 days). Cloudflare sells at cost with
   no renewal markup; the transfer charges one year and adds it to the term.
4. Turn on auto-renew. Never let it lapse.

### Price reference (third-party sources, November 2026)

| Registrar | .com per year (approx.) |
| --- | --- |
| Cloudflare | US$10.5-11, same on renewal (at cost; Verisign wholesale reported rising from $10.26 to $10.97 on 2026-11-01) |
| Porkbun | ~US$11 |
| Namecheap | cheap first year, ~US$18.50 renewal |
| Hostinger | cheap first year; renewal not checked |

Roughly Rs 950-1,000 a year at Cloudflare. Confirm at checkout.

## Email (free, any registrar)

No paid mailbox is needed.

- **Receive:** Cloudflare Email Routing forwards `hello@swiftfigure.com` (and
  `privacy@swiftfigure.com`) to the owner's Gmail. Requires nameservers on
  Cloudflare.
- **Send:** Gmail > Settings > Accounts > "Send mail as", add the domain
  address, using Gmail's SMTP with an app password.

Planned addresses: `hello@swiftfigure.com` (contact page),
`privacy@swiftfigure.com` (privacy policy). These replace the current
`hello@example.com` / `privacy@example.com` placeholders.

## Once purchased - checklist

Live since 2026-12-04: Cloudflare Worker `swiftfigure` (static assets from
`out/`, config in `wrangler.jsonc`), built from GitHub `main` on every push.
Custom domains `swiftfigure.com` and `www.swiftfigure.com`; the workers.dev
URLs are switched off so there is no duplicate copy.


- [x] Set `url: "https://swiftfigure.com"` in `src/site/config.ts` and rebuild (2026-12-01)
- [x] Rebrand CalcHub to SwiftFigure (logo, titles, JSON-LD, about page)
- [x] Nameservers to Cloudflare (2026-12-04: augustus.ns.cloudflare.com, walk.ns.cloudflare.com; zone active, Free plan)
- [x] Email routing on (2026-12-04): `hello@swiftfigure.com` forwards to the owner's personal inbox (the only address the site uses; `privacy@` not needed). Hostinger's no-email lock records removed; DMARC set to `p=none` until sending is set up. Test email pending
- [x] Canonical host is bare `swiftfigure.com`; `www` 301-redirects to it (Cloudflare Single Redirect, 2026-12-04)
- [x] HTTPS on, HTTP 301-redirects to HTTPS (Always Use HTTPS), minimum TLS 1.2 (2026-12-04)
- [x] `robots.txt` points at `https://swiftfigure.com/sitemap.xml` (checked live 2026-12-04)
- [x] Contact and privacy pages show the real address (`hello@swiftfigure.com`)
- [ ] Contact form live: Turnstile widget created, Worker secrets `CONTACT_TO` and `TURNSTILE_SECRET` set, site key in `SITE.turnstileSiteKey`
- [x] Google Search Console: Domain property verified, sitemap submitted 2026-12-04 (Success, 128 pages discovered)
- [x] Bing Webmaster Tools: added separately (not imported), verified by CNAME (DNS only, keep the record), sitemap and main URLs submitted 2026-12-04
- [ ] Diary note: transfer to Cloudflare Registrar before the first renewal

## Names considered and rejected

All registered as of 2026-11-30 (checked against the registry): calchub,
toolhub, toolshub, calcly, everycalc, calcnest, toolnest, toolora, swiftkit,
tooliva, quickora, handykit, toolpilot, usemint, utilitydeck, toolsphere,
toolstack, digitalkit, smartutility, webtoolkit, toolforge, utilityflow,
zentro, qwixo, toolsy, utlio, zivora, kivora, and about 100 others.

Available but rejected: `neattoolshub.com` (generic, awkward to say),
`toolsorchard.com` (meaning does not fit), `swifigo.com` (misspellable),
`calcinch.com` / `calcheron.com` (hard to say aloud).

Why a "figure" name over "calc": about 30% of the tools are not calculators
(text, developer, security, SEO). Keywords in the domain give no ranking
benefit; page titles do that work.
