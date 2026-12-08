# Protecting the site from copying and scraping

Written 2026-12-08. Status: **saved for later, nothing done yet.**

A public static site cannot be made uncopyable: anything a browser shows can
be saved, and Google must be able to crawl it. The aim is to make copying
harder, make copies rank below the original, and get copies removed.

## To do (all free)

1. **Cloudflare bot settings** (owner's dashboard: Security > Bots).
   - Bot Fight Mode: challenges known scraper tools; Google and Bing are let
     through.
   - Block AI bots: stops AI training crawlers taking the articles.
   - AI Labyrinth: sends bots that ignore the rules into decoy pages.
   - Check afterwards that Search Console and Bing Webmaster Tools still crawl
     normally.
2. **robots.txt rules for AI crawlers** (code change, `src/app/robots.ts` or
   equivalent).
   - Block training crawlers: GPTBot, CCBot, Google-Extended, ClaudeBot.
     Costs no traffic.
   - Keep AI *search* crawlers allowed: OAI-SearchBot, PerplexityBot. Blocking
     them removes the site from ChatGPT and Perplexity answers, which can send
     visitors. Recommended: allow.
   - Owner to confirm the split before it is built.
3. **Copies point back to us** (already in place).
   - Every page has an absolute canonical to swiftfigure.com; lazy scrapers
     copy it and credit us.
   - Search Console and Bing have the pages first, which helps Google treat
     ours as the original.
4. **Find and remove copies.**
   - Now and then, search Google for an exact sentence from an article in
     quotes.
   - File a DMCA takedown with Google (removes the copy from search) and with
     the copier's host. The footer copyright notice supports this.

## Not worth doing

- Blocking right-click or text selection: annoys visitors, stops no one.
- Hiding or scrambling the calculator code: browsers have to download it to
  run it, and it is already minified.
- Login walls or heavy rate limits: they would also block Google and hurt ad
  revenue.

## The real protection

What is hard to copy: dated official tax rates kept up to date,
script-verified figures, and the domain's growing reputation. A scraped copy
goes stale the next tax year.
