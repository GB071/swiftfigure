import type { ToolContent } from "@/site/types";
import { SITEMAP_SOURCES } from "@/formulas/tool-sources";

/** Show a file in a formula box: escaped, line breaks and indentation kept. */
const code = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .trimEnd()
    .split("\n")
    .map((l) => l.replace(/^ +/, (m) => "&nbsp;".repeat(m.length)))
    .join("<br>");

// Examples below are output of tools/figures/xml-sitemap-generator.mts.
const content: ToolContent = {
  sources: SITEMAP_SOURCES,
  h1: "XML Sitemap Generator",
  intro: "Paste a list of URLs and get a valid sitemap.xml, with duplicates removed and invalid lines flagged.",
  title: "XML Sitemap Generator - Create sitemap.xml from URLs",
  ogTitle: "XML Sitemap Generator",
  description: "Free XML sitemap generator. Paste your URLs to build a valid sitemap.xml with lastmod, changefreq and priority, with duplicates removed.",
  keywords: "XML sitemap generator, sitemap.xml generator, create sitemap, sitemap from URL list, lastmod, sitemap protocol, Google sitemap",
  features: "URL list to sitemap.xml, lastmod (today, custom date or none), changefreq and priority, duplicate removal, URL validation, XML entity escaping, 50,000 URL limit warning, copy and download",
  appCategory: "DeveloperApplication",
  howto: [
    { name: "Paste your URLs", text: "One full URL per line, each starting with http:// or https://." },
    { name: "Set the options", text: "Choose a last-modified date (today, a date you pick, or none) and, if you want them, changefreq and priority." },
    { name: "Check the notices", text: "Invalid lines are listed with their line numbers and left out; duplicates are removed automatically." },
    { name: "Download sitemap.xml", text: "Upload the file to your site and submit its URL in your search engine webmaster tools or list it in robots.txt." },
  ],
  body: [
    { h2: "What an XML sitemap is for", id: "what" },
    {
      lead: "An XML sitemap is a list of the URLs you want search engines to know about, in a format defined by the sitemaps.org protocol. Google, Bing and other engines that support the protocol read it to discover pages and to learn when they last changed.",
    },
    {
      p: "A sitemap is a hint, not an instruction. Listing a URL does not guarantee it will be crawled or indexed, and leaving one out does not hide it. Sitemaps help most on large sites, new sites with few inbound links, and sites with pages that are hard to reach through internal links.",
    },
    {
      p: "Think of the file as a list of the pages you would be happy to see in search results. Product pages, articles, category pages and key landing pages belong in it. Login pages, internal search results, thank-you pages, filtered duplicates and anything you have marked noindex do not, because listing them asks search engines to spend time on pages you do not want shown.",
    },
    {
      takeaways: [
        "One sitemap file may hold at most 50,000 URLs and be at most 50 MB uncompressed.",
        "Every URL must be absolute and include the protocol: https://www.example.com/page, not /page.",
        "Special characters such as &amp; must be escaped as XML entities, which the tool does for you.",
        "Google has said it ignores changefreq and priority, and uses lastmod only when it is consistently accurate.",
        "List only canonical URLs that return a 200 status: no redirects, no error pages, no noindex pages.",
      ],
    },
    { h2: "A worked example", id: "example" },
    { p: "Here is a list pasted into the tool. It contains a duplicate and a line without a protocol:" },
    { formula: code("https://www.example.com/\nhttps://www.example.com/about\nhttps://www.example.com/shop?color=red&size=10\nhttps://www.example.com/about\nwww.example.com/contact") },
    { p: "With the last-modified date set to 2026-11-30 and changefreq and priority left out, the output is:" },
    {
      formula: code(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://www.example.com/</loc>\n    <lastmod>2026-11-30</lastmod>\n  </url>\n  <url>\n    <loc>https://www.example.com/about</loc>\n    <lastmod>2026-11-30</lastmod>\n  </url>\n  <url>\n    <loc>https://www.example.com/shop?color=red&amp;size=10</loc>\n    <lastmod>2026-11-30</lastmod>\n  </url>\n</urlset>',
      ),
    },
    {
      p: "Three URLs made it into the file, and the 414-byte result is ready to upload. The second /about was removed as a duplicate. Line 5 was left out and listed in a notice, because www.example.com/contact has no https:// and so is not an absolute URL. The &amp; in the shop URL became &amp;amp;, because a bare ampersand is not allowed in XML and would make the whole file fail to parse.",
    },
    { h2: "The tags in a sitemap", id: "tags" },
    {
      table: {
        head: ["Tag", "Required", "What it holds", "How Google treats it"],
        rows: [
          ["&lt;loc&gt;", "Yes", "The full URL of the page", "Used to discover the page"],
          ["&lt;lastmod&gt;", "No", "Date the page content last changed, in W3C date format such as 2026-11-30", "Used if it is consistently and verifiably accurate"],
          ["&lt;changefreq&gt;", "No", "always, hourly, daily, weekly, monthly, yearly or never", "Ignored"],
          ["&lt;priority&gt;", "No", "0.0 to 1.0, relative to your other pages; default 0.5", "Ignored"],
        ],
        note: "Other search engines may treat the optional tags differently. All four are part of the sitemaps.org protocol, so including them does no harm.",
      },
    },
    {
      p: "The tool offers changefreq and priority because some engines and tools still read them, but it leaves both out by default. If you set lastmod, set it honestly. Stamping today's date on every page every time you regenerate the file tells search engines nothing, and an engine that notices the dates are unreliable may stop trusting them.",
    },
    { h2: "How URLs are checked and cleaned", id: "cleaning" },
    {
      ul: [
        "<strong>Blank lines are skipped</strong> and leading and trailing spaces are trimmed.",
        "<strong>Each line must be an absolute http or https URL.</strong> Relative paths such as /about, bare domains such as example.com/page, other schemes such as ftp://, and lines containing spaces are rejected and listed with their line numbers.",
        "<strong>URLs are normalized</strong> the way browsers do it. https://Example.com becomes https://example.com/, with the host lowercased and a slash added to a bare domain, and non-ASCII characters are percent-encoded, so /caf&eacute; becomes /caf%C3%A9, as the protocol requires.",
        "<strong>Duplicates are removed after normalization</strong>, so https://Example.com and https://example.com/ count as one page.",
        "<strong>XML entities are escaped</strong>: &amp;, &lt;, &gt;, double quotes and apostrophes become &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos;.",
      ],
    },
    {
      callout:
        "The tool does not crawl your site or check that URLs work. It only formats the list you give it. Before uploading, make sure every URL returns a 200 status, is the canonical version of the page, and is not blocked by robots.txt or marked noindex. Sitemaps full of redirects and errors waste crawl attention.",
      warn: true,
    },
    { h2: "Size limits and sitemap index files", id: "limits" },
    {
      p: "The protocol caps a single sitemap at 50,000 URLs and 50 MB (52,428,800 bytes) uncompressed. The tool shows the URL count and file size as you paste, and warns if you go over either limit. A site with more pages splits them across several sitemap files and lists those files in a sitemap index, which may itself list up to 50,000 sitemaps.",
    },
    {
      p: "Splitting by section, such as one sitemap for products, one for blog posts and one for static pages, also makes reporting easier: search engine webmaster tools show indexing figures per sitemap, so a problem in one section stands out. Sitemaps can be served gzip-compressed as sitemap.xml.gz; the 50 MB limit applies to the uncompressed size.",
    },
    { h2: "Getting search engines to read it", id: "submit" },
    {
      steps: [
        "Upload the file, usually to the root of your site as /sitemap.xml. A sitemap can only list URLs in its own folder and below, so the root is the safe place.",
        "Add a Sitemap line with its full URL to your robots.txt file, so any crawler that reads robots.txt can find it.",
        "Submit the sitemap URL in Google Search Console and Bing Webmaster Tools to see processing errors and indexing reports.",
        "Regenerate the file whenever you add, remove or substantially change pages.",
      ],
    },
    {
      callout:
        "<strong>Everything runs in your browser.</strong> Your URL list is processed on your device; nothing is uploaded, fetched or stored.",
    },
  ],
  faq: [
    {
      q: "How many URLs can one sitemap contain?",
      a: "Up to 50,000 URLs, and the file must be no larger than 50 MB uncompressed. For more pages, split them across several sitemaps and list those in a sitemap index file. The tool warns you if your list goes over either limit.",
    },
    {
      q: "Does a sitemap guarantee my pages get indexed?",
      a: "No. It helps search engines discover URLs and notice changes, but each engine decides for itself what to crawl and index. Pages with thin or duplicate content may be skipped whether or not they are in a sitemap.",
    },
    {
      q: "Should I include changefreq and priority?",
      a: "They are optional. Google has said it ignores both. Other engines may read them, so they do no harm, but they will not make a page crawl faster or rank higher. The tool leaves them out unless you choose a value.",
    },
    {
      q: "What date should I use for lastmod?",
      a: "The date the page's main content last changed meaningfully. Do not update it for trivial changes such as a new copyright year, and do not set every page to today. Use the custom date option for a specific date, or leave lastmod out if you do not know.",
    },
    {
      q: "Why was one of my lines rejected?",
      a: "Each line must be a complete URL starting with http:// or https://, with no spaces. Relative paths like /about and bare domains like example.com/page are not valid in a sitemap. Rejected lines are listed with their line numbers.",
    },
    {
      q: "Why does my URL look different in the output?",
      a: "URLs are normalized the way browsers do it: the host is lowercased, a bare domain gains a trailing slash, non-ASCII characters are percent-encoded, and an ampersand is written as &amp;amp; because XML requires it. The address itself is unchanged.",
    },
    {
      q: "Where should I put sitemap.xml?",
      a: "Usually in the root of your site, at /sitemap.xml. A sitemap can only list URLs in its own folder and below. Then add a Sitemap line to robots.txt and submit the URL in Google Search Console and Bing Webmaster Tools.",
    },
    {
      q: "Can this tool crawl my site to find the URLs?",
      a: "No. It never fetches anything. You paste the URLs, for example from your CMS, an export of your pages or a crawler you run yourself, and it formats them into a valid sitemap.",
    },
    {
      q: "Should I include URLs that redirect or are set to noindex?",
      a: "No. List only the final, canonical URL of each page that returns a 200 status and that you want indexed. Redirects, error pages and noindex pages in a sitemap send search engines mixed signals.",
    },
  ],
  related: ["seo/robots-txt-generator", "seo/schema-markup-generator", "seo/open-graph-preview", "developer/xml-formatter", "text/extract-urls", "text/remove-duplicate-lines", "text/slug-generator", "seo/serp-preview"],
};

export default content;
