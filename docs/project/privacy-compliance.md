# Privacy, cookies and consent

How SwiftFigure meets UK GDPR + PECR, EU GDPR + ePrivacy, and US state
privacy laws. Not legal advice; get a professional check before ads launch.

## Current state (2026-11-30)

- No cookies, no ads. Third-party scripts: Cloudflare Turnstile on the contact
  form (loads on first focus) and Cloudflare Web Analytics (cookieless,
  injected by Cloudflare's automatic setup since 2026-12-04). The policies
  switch wording with `SITE.webAnalytics`.
- Browser storage only for features the visitor uses (saved/recent tools,
  currency, to-do, pros and cons, world clock, Pomodoro). These are strictly
  necessary for a requested feature, so no consent is needed. They are listed
  in `src/lib/site-storage.ts`, which drives the Cookie Policy table and the
  Privacy settings page. `tests/site-storage.test.ts` fails if a storage key
  in `src/` is missing from that list, or if anything sets a cookie.
- Contact form is `mailto:`; no form data reaches us.
- Pages: `/privacy` (policy), `/cookies` (cookie policy), `/privacy-settings`
  (see and clear stored data; noindex). Linked in the footer Company column
  and on the phone More page, which embeds the same settings component.
- **No consent banner yet, on purpose**: there is nothing to consent to.

## Before ads or analytics go live

1. **Consent tool**: AdSense "Privacy & messaging" (free, Google-certified,
   IAB TCF v2.2). Required by Google for EEA, UK and Swiss traffic since
   January 2024. It shows only to those visitors. Needs an approved AdSense
   account, so after the domain purchase.
2. Turn on its **US state regulations** message as well ("Do not sell or share
   my personal information").
3. `src/components/privacy-settings.tsx` already shows a "Change choices"
   button when `window.googlefc` exists and calls
   `googlefc.showRevocationMessage()`. Check it once the tool is live.
4. **Analytics**: prefer Cloudflare Web Analytics (cookieless, no consent).
   GA4 would need consent and Google Consent Mode v2.
5. **Rewrite `/privacy` and `/cookies`** (update `updated` in
   `src/content/info/privacy.ts`):
   - Replace "We do not show ads" with: Google AdSense shows ads; with consent
     (UK/EU/Swiss) Google and its partners use cookies to personalise and
     measure ads; without consent, limited or non-personalised ads; links to
     Google's "How Google uses information from sites that use our services"
     and Ads Settings; legal basis consent; withdraw at any time via Privacy
     settings.
   - Cookie Policy: add a third-party cookies section pointing to Google's
     cookie list (Google sets and documents these, not us).
   - Remove "We do not sell or share personal information" if ad
     personalisation counts as "sharing" under US state law (the CMP's US
     message covers the opt-out).
6. **Controller details**: the policy names SwiftFigure and the contact email
   only. Add the operator's name and contact address, and replace the
   placeholder `example.com` email (`SITE.email`).
7. **Representative**: UK and EU law can require a non-UK/EU business to
   appoint a local representative. There is an exemption for occasional,
   low-risk processing; ad profiling may not qualify. Get advice.
8. `ads.txt` in `public/`.
