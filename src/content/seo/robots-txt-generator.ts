import type { ToolContent } from "@/site/types";
import { ROBOTS_SOURCES } from "@/formulas/tool-sources";

/** Show a file in a formula box: escaped, line breaks kept. */
const code = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").trimEnd().split("\n").join("<br>");

// Examples below are output of tools/figures/robots-txt-generator.mts.
const content: ToolContent = {
  sources: ROBOTS_SOURCES,
  h1: "Robots.txt Generator",
  intro: "Build a valid robots.txt file with rules per crawler, Allow and Disallow paths, crawl-delay and sitemap links.",
  title: "Robots.txt Generator - Create a robots.txt File Free",
  ogTitle: "Robots.txt Generator",
  description: "Free robots.txt generator. Allow or block all crawlers, add rules for Googlebot, Bingbot or AI crawlers, set Allow and Disallow paths and list your sitemaps.",
  keywords: "robots.txt generator, create robots.txt, robots.txt file, disallow, user-agent, block crawlers, robots.txt sitemap, GPTBot robots.txt",
  features: "Allow-all and block-all presets, per-user-agent groups, common crawler list, Allow/Disallow paths, crawl-delay, sitemap URLs, validation, copy and download",
  appCategory: "DeveloperApplication",
  howto: [
    { name: "Start from a preset", text: "Choose Allow all or Block all, or edit the example groups." },
    { name: "Add user-agent groups", text: "Pick a crawler from the list or type a custom token, then choose allow everything, block everything or custom paths." },
    { name: "Enter paths and sitemaps", text: "Paths must start with /. Sitemap URLs must be full URLs starting with https://." },
    { name: "Copy or download", text: "Save the result as robots.txt and upload it to the root of your site, so it loads at /robots.txt." },
  ],
  body: [
    { h2: "What robots.txt does, and what it does not", id: "what" },
    {
      lead: "A robots.txt file is a plain text file at the root of a site that tells crawlers which URLs they may fetch. It is defined by the Robots Exclusion Protocol, published as RFC 9309 in 2022, and well-behaved crawlers such as Googlebot and Bingbot read it before crawling.",
    },
    {
      p: "The key word is well-behaved. robots.txt is a request, not a lock. Nothing stops a scraper from ignoring it, and because the file is public, listing a secret folder in it actually advertises the folder. Anything private needs a password or server-side access control.",
    },
    {
      takeaways: [
        "robots.txt controls crawling, not indexing. A blocked URL can still appear in search results if other pages link to it.",
        "It is advisory. Reputable crawlers obey it; bad actors do not.",
        "The file must sit at the root of the host: https://www.example.com/robots.txt. Each subdomain needs its own.",
        "Rules are grouped by User-agent. A crawler follows the most specific group that matches its name.",
        "Google ignores Crawl-delay. Some other crawlers, including Bingbot, read it.",
      ],
    },
    { h2: "The file format", id: "format" },
    {
      p: "A robots.txt file is a series of groups. Each group starts with one or more User-agent lines naming the crawlers it applies to, followed by Allow and Disallow rules. Sitemap lines stand on their own and apply to the whole file. Here is the output for a typical online shop:",
    },
    { formula: code("User-agent: *\nAllow: /account/help/\nDisallow: /cart/\nDisallow: /checkout/\nDisallow: /account/\nDisallow: /*?sort=\n\nSitemap: https://www.example.com/sitemap.xml") },
    {
      p: "This blocks the cart, checkout and account pages, which have no value in search, and blocks sorted versions of category pages, which would otherwise create many near-duplicate URLs. The Allow line carves the help section back out of the blocked account area.",
    },
    {
      table: {
        head: ["Directive", "Meaning", "Example"],
        rows: [
          ["User-agent", "Which crawler the group is for; * means any crawler without a more specific group", "User-agent: Googlebot"],
          ["Disallow", "Paths the crawler should not fetch; an empty value allows everything", "Disallow: /private/"],
          ["Allow", "Exceptions inside a disallowed path", "Allow: /private/press/"],
          ["Sitemap", "Full URL of an XML sitemap; may be repeated", "Sitemap: https://www.example.com/sitemap.xml"],
          ["Crawl-delay", "Seconds to wait between requests; not in RFC 9309 and ignored by Google", "Crawl-delay: 10"],
        ],
      },
    },
    { h2: "Allow all versus block all", id: "presets" },
    { p: "The two presets produce the two shortest useful files. Allow all:" },
    { formula: code("User-agent: *\nDisallow:") },
    { p: "Block all:" },
    { formula: code("User-agent: *\nDisallow: /") },
    {
      p: "The difference is one character. An empty Disallow allows everything; Disallow: / blocks every URL on the site. Block all is right for a staging site, but it is also a common way that a site disappears from search after launch, when the staging file is copied to production by mistake. Check the live file after every deployment.",
    },
    {
      callout:
        "<strong>Blocking a page does not remove it from search.</strong> If a blocked URL has links pointing to it, a search engine may still list it, usually without a description, because it is not allowed to read the page. To keep a page out of results, let it be crawled and add a noindex robots meta tag or X-Robots-Tag header instead. A crawler cannot see a noindex tag on a page robots.txt stops it from fetching.",
      warn: true,
    },
    { h2: "Rules for specific crawlers", id: "groups" },
    {
      p: "Add a group for each crawler that needs different rules. A crawler uses the group whose User-agent best matches its own name and ignores the rest, including the * group. That catches people out: if you give Googlebot its own group, the rules in the * group no longer apply to Googlebot, so repeat any that should.",
    },
    { p: "This example allows everyone, blocks OpenAI's GPTBot entirely and asks Bingbot to slow down:" },
    { formula: code("User-agent: *\nDisallow:\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: Bingbot\nDisallow:\nCrawl-delay: 10") },
    {
      p: "The crawler list in the tool includes the main search engines, several AI and dataset crawlers (GPTBot, ClaudeBot, CCBot, PerplexityBot), the Google-Extended control token, SEO tool crawlers and social preview bots. Crawler names change and new ones appear, so confirm a token in the operator's own documentation before relying on it. User-agent matching is case-insensitive.",
    },
    {
      callout:
        "Blocking social preview bots such as facebookexternalhit or Twitterbot stops link previews from working for your pages. Block them only if that is what you want.",
    },
    { h2: "How paths and wildcards match", id: "paths" },
    {
      ul: [
        "<strong>Every path starts with /.</strong> The tool rejects paths that do not, such as private/ or *.pdf, and leaves them out of the file until fixed.",
        "<strong>Rules match prefixes.</strong> Disallow: /blog blocks /blog, /blog/ and also /blog-archive. Add a trailing slash, Disallow: /blog/, to block only the folder.",
        "<strong>* matches any run of characters</strong> and <strong>$ marks the end of the URL</strong>. Disallow: /*.pdf$ blocks URLs ending in .pdf.",
        "<strong>Paths are case-sensitive.</strong> /Admin/ and /admin/ are different paths.",
        "<strong>The longest matching rule wins</strong> for Google and other RFC 9309 crawlers, regardless of order. If an Allow and a Disallow rule are equally long, Allow wins.",
      ],
    },
    { h2: "Crawl-delay and sitemaps", id: "extras" },
    {
      p: "Crawl-delay asks a crawler to wait a number of seconds between requests. It was never part of the standard. Google ignores it and adjusts its crawl rate automatically based on how quickly your server responds; Bingbot is among the crawlers that read it. Only use it if a specific crawler is putting real load on your server, because a long delay can stop a large site from being crawled fully.",
    },
    {
      p: "Sitemap lines tell crawlers where your XML sitemaps are. They must be full URLs, including https://, and you can list as many as you need. The tool rejects relative paths such as /sitemap.xml. Listing sitemaps here is optional if you submit them in each search engine's webmaster tools, but it costs nothing and helps crawlers that you have not registered with.",
    },
    {
      p: "After uploading, open /robots.txt in a browser to confirm it loads as plain text at the root of the right host. Google Search Console includes a robots.txt report that shows the version Google last fetched and any lines it could not parse, which is the quickest way to catch a typo before it costs you traffic.",
    },
    {
      callout:
        "<strong>Everything runs in your browser.</strong> The file is built on your device; nothing you enter is uploaded or stored.",
    },
  ],
  faq: [
    {
      q: "Where do I put robots.txt?",
      a: "In the root of your site, so it loads at https://yourdomain.com/robots.txt. Crawlers do not look for it anywhere else, and a robots.txt in a subfolder is ignored. Each subdomain and each protocol-and-host combination needs its own file.",
    },
    {
      q: "Does robots.txt stop a page appearing in Google?",
      a: "Not reliably. It stops crawling, not indexing. A blocked page can still be listed if other sites link to it. To keep a page out of search results, allow crawling and use a noindex meta tag or X-Robots-Tag header.",
    },
    {
      q: "Can robots.txt protect private content?",
      a: "No. It is a public file that polite crawlers choose to follow. Anyone can read it and anyone can ignore it. Protect private content with authentication or server-side access rules.",
    },
    {
      q: "What is the difference between Disallow: and Disallow: /?",
      a: "An empty Disallow: allows everything. Disallow: / blocks the whole site. The single slash is the difference between a fully crawlable site and one that search engines stop crawling.",
    },
    {
      q: "Does Google follow Crawl-delay?",
      a: "No. Google ignores the Crawl-delay line and sets its crawl rate automatically based on how your server responds. Some other crawlers, including Bingbot, do read it.",
    },
    {
      q: "How do I block AI crawlers?",
      a: "Add a group for each crawler's user-agent token with Disallow: /, for example GPTBot or CCBot. Each AI company publishes its own token, and some use separate tokens for training and for fetching pages on a user's request, so check their documentation. Compliance is voluntary, as with any robots.txt rule.",
    },
    {
      q: "If I add a Googlebot group, does the * group still apply to Googlebot?",
      a: "No. A crawler follows only the most specific group that matches it. Once Googlebot has its own group, it ignores the * group entirely, so copy any shared rules into the Googlebot group as well.",
    },
    {
      q: "Do I need a robots.txt file at all?",
      a: "No. If there is no robots.txt, crawlers assume they may fetch everything. A file is useful when you want to keep crawlers out of low-value areas such as carts and internal search results, or to point them to your sitemaps.",
    },
    {
      q: "Why does the tool reject my path?",
      a: "Paths in Allow and Disallow rules must start with a forward slash, such as /private/ or /*.pdf$, and cannot contain spaces. Paths that break these rules are left out of the file and listed so you can fix them.",
    },
  ],
  related: ["seo/xml-sitemap-generator", "seo/schema-markup-generator", "seo/open-graph-preview", "seo/meta-title", "seo/meta-description", "seo/serp-preview", "seo/meta-tag-generator", "developer/regex-tester"],
};

export default content;
