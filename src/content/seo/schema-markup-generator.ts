import type { ToolContent } from "@/site/types";

/** Show code in a formula box: escaped, line breaks and indentation kept. */
const code = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .trimEnd()
    .split("\n")
    .map((l) => l.replace(/^ +/, (m) => "&nbsp;".repeat(m.length)))
    .join("<br>");

// Examples below are output of tools/figures/schema-markup-generator.mts.
const content: ToolContent = {
  h1: "Schema Markup Generator",
  intro: "Generate JSON-LD structured data for articles, FAQs, products, local businesses, events and more, ready to paste into your page.",
  title: "Schema Markup Generator - JSON-LD Structured Data",
  ogTitle: "Schema Markup Generator (JSON-LD)",
  description: "Free schema markup generator. Build JSON-LD for Article, FAQPage, HowTo, Product, LocalBusiness, Organization, BreadcrumbList, Event and Person.",
  keywords: "schema markup generator, JSON-LD generator, structured data generator, FAQ schema, product schema, local business schema, breadcrumb schema, schema.org",
  features: "Nine schema.org types, repeatable FAQ, step and breadcrumb items, offers with price and availability, opening hours, empty fields omitted, URL and number validation, safe script output, copy button",
  appCategory: "DeveloperApplication",
  howto: [
    { name: "Choose a schema type", text: "Pick the type that matches the main content of the page, such as Article, Product or FAQ page." },
    { name: "Fill in the fields", text: "Enter what applies. Empty fields are left out of the output, and required fields are marked with an asterisk." },
    { name: "Fix any notices", text: "Invalid URLs, numbers and opening hours are listed and left out until corrected." },
    { name: "Copy the script block", text: "Paste it into the page's HTML, then check it with a structured-data testing tool." },
  ],
  body: [
    { h2: "What schema markup is", id: "what" },
    {
      lead: "Schema markup is structured data that describes a page in a vocabulary search engines understand. It uses the types and properties defined at schema.org, a project founded by Google, Microsoft, Yahoo and Yandex, and tells a machine plainly that a page is a product costing $89.99, a business open until 6 p.m. or an event on 10 April.",
    },
    {
      p: "Search engines use it to understand pages and, for some types, to show rich results: star ratings, prices, breadcrumbs in place of the URL, event dates and similar enhancements. Structured data makes a page eligible for these features. It does not guarantee them, and it is not a direct ranking factor.",
    },
    {
      takeaways: [
        "JSON-LD is the format Google recommends: one script block, separate from your visible HTML.",
        "Mark up only what is visible on the page. Hidden or misleading structured data breaks search engine guidelines.",
        "Valid markup makes a page eligible for rich results; it never guarantees them.",
        "Empty fields are left out. A short, accurate block is better than a long one padded with guesses.",
        "Test the result before publishing, and again after any template change.",
      ],
    },
    { h2: "Why JSON-LD", id: "json-ld" },
    {
      p: "Structured data can be written three ways: JSON-LD, Microdata and RDFa. Microdata and RDFa add attributes to your existing HTML tags, which ties the data to the layout and makes both harder to maintain. JSON-LD lives in its own &lt;script type=\"application/ld+json\"&gt; block, so you can add, change or generate it without touching the visible markup. Google recommends JSON-LD, and it is what this tool produces.",
    },
    { p: "Here is the output for a FAQ page with two questions:" },
    {
      formula: code(
        '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": [\n    {\n      "@type": "Question",\n      "name": "Do you ship to the UK?",\n      "acceptedAnswer": {\n        "@type": "Answer",\n        "text": "Yes. UK orders usually arrive in 2 to 4 business days."\n      }\n    },\n    {\n      "@type": "Question",\n      "name": "Can I return an item?",\n      "acceptedAnswer": {\n        "@type": "Answer",\n        "text": "You can return unused items within 30 days."\n      }\n    }\n  ]\n}\n</script>',
      ),
    },
    { p: "The block can go in the &lt;head&gt; or the &lt;body&gt;. Search engines read it in either place." },
    { h2: "The types this tool supports", id: "types" },
    {
      table: {
        head: ["Type", "Use it for", "Key properties"],
        rows: [
          ["Article", "News stories, blog posts, guides", "headline, image, author, datePublished, dateModified"],
          ["FAQPage", "A page of questions with answers written by the site", "mainEntity: Question and acceptedAnswer pairs"],
          ["HowTo", "Step-by-step instructions", "name, step, totalTime, supply, tool"],
          ["Product", "A single product page", "name, image, brand, offers (price, priceCurrency, availability), aggregateRating"],
          ["LocalBusiness", "A business with a physical location", "name, address, telephone, geo, openingHoursSpecification"],
          ["Organization", "Your company or publisher, usually on the home or about page", "name, url, logo, sameAs"],
          ["BreadcrumbList", "The page's position in the site hierarchy", "itemListElement: position, name, item"],
          ["Event", "A concert, class, webinar or other dated event", "name, startDate, location, eventStatus, eventAttendanceMode, offers"],
          ["Person", "An author or profile page", "name, jobTitle, worksFor, url, sameAs"],
        ],
      },
    },
    {
      p: "Some types are more specific versions of others. The Article type selector offers BlogPosting and NewsArticle, and Local business offers subtypes such as Restaurant, Dentist and Store. Use the most specific type that is accurate.",
    },
    {
      callout:
        "Search engines change which types earn rich results. In 2023 Google limited FAQ rich results to well-known government and health sites and stopped showing HowTo rich results. The markup is still valid schema.org and still describes the page, but check current search engine documentation before expecting a visual change in results.",
    },
    { h2: "Worked examples", id: "examples" },
    { p: "A product with a brand and a price. The price is kept as typed, so 89.99 stays 89.99, and availability uses the full schema.org URL:" },
    {
      formula: code(
        '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "Trail Running Shoe",\n  "brand": {\n    "@type": "Brand",\n    "name": "Example Outdoors"\n  },\n  "offers": {\n    "@type": "Offer",\n    "price": "89.99",\n    "priceCurrency": "USD",\n    "availability": "https://schema.org/InStock"\n  }\n}',
      ),
    },
    {
      p: "A breadcrumb trail. The last level is the current page, so its URL may be left out, and the tool numbers the positions for you:",
    },
    {
      formula: code(
        '{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList",\n  "itemListElement": [\n    {\n      "@type": "ListItem",\n      "position": 1,\n      "name": "Home",\n      "item": "https://www.example.com/"\n    },\n    {\n      "@type": "ListItem",\n      "position": 2,\n      "name": "Guides",\n      "item": "https://www.example.com/guides/"\n    },\n    {\n      "@type": "ListItem",\n      "position": 3,\n      "name": "Wet-weather shoes"\n    }\n  ]\n}',
      ),
    },
    {
      p: "For a local business, type opening hours one line per set of days, such as Mo-Fr 07:00-18:00 and Sa,Su 08:00-16:00. The tool turns each line into an OpeningHoursSpecification with the days written out in full, Monday to Friday and Saturday and Sunday in this case.",
    },
    { h2: "How the output is kept valid", id: "valid" },
    {
      ul: [
        "<strong>Empty fields are omitted</strong>, including nested objects left with nothing in them, such as an address with no parts filled in.",
        "<strong>URLs must be absolute.</strong> A value such as example.com/logo.png is listed as an error and left out until you add https://.",
        "<strong>Numbers are checked</strong> for price, rating, review count, coordinates and duration.",
        "<strong>Pairs must be complete.</strong> A FAQ question without an answer, or a rating without a review count, is left out with a warning.",
        "<strong>The JSON is generated, never hand-assembled</strong>, so quotes, backslashes and line breaks in your text are escaped correctly.",
        "<strong>The script block cannot be broken out of.</strong> Any &lt;/ in your text is written as &lt;\\/, which means the same in JSON but cannot close the script element early. A headline of Use &lt;/script&gt; safely is output as \"Use &lt;\\/script&gt; safely\".",
      ],
    },
    {
      callout:
        "<strong>Only mark up what visitors can see.</strong> Reviews you invented, prices that differ from the page, or FAQ answers that are not on the page break search engine guidelines and can lead to a manual action that removes rich results from the whole site.",
      warn: true,
    },
    { h2: "Testing and maintaining structured data", id: "testing" },
    {
      p: "Paste the finished block into Google's Rich Results Test or the Schema Markup Validator at validator.schema.org before publishing. The first shows which Google rich results the page is eligible for; the second checks the markup against the full schema.org vocabulary. After launch, the enhancement reports in Google Search Console list errors across the site.",
    },
    {
      p: "Structured data drifts. A price changes on the page but not in the JSON-LD, an event is postponed, a business changes its hours. Where you can, generate the markup from the same data that fills the page, so the two cannot disagree. This tool is best for one-off pages and for working out what a template should produce.",
    },
    {
      callout:
        "<strong>Everything runs in your browser.</strong> The markup is built on your device; nothing you type is uploaded or stored.",
    },
  ],
  faq: [
    {
      q: "Where do I put the JSON-LD script?",
      a: "Anywhere in the page's HTML: the head or the body both work. Most sites put it in the head. If your CMS has a field for custom head code or structured data, paste the whole block there.",
    },
    {
      q: "Will schema markup improve my rankings?",
      a: "Not directly. Structured data helps search engines understand a page and can make it eligible for rich results, which may improve click-through. It is not a ranking factor in itself, and eligibility does not guarantee a rich result.",
    },
    {
      q: "Can I use more than one schema type on a page?",
      a: "Yes. A product page might have Product and BreadcrumbList blocks, and a home page Organization. Generate each type separately and paste each block into the page. Every block should describe content that is actually on that page.",
    },
    {
      q: "Why are some of my fields missing from the output?",
      a: "Empty fields are left out on purpose. Fields with invalid values, such as a URL without https:// or a price that is not a number, are also left out and listed in a notice until you fix them.",
    },
    {
      q: "Why is the price in quotes?",
      a: "The price is kept exactly as you typed it, so 89.90 does not become 89.9. Schema.org accepts the price as text or a number, and search engines read both. Use a period as the decimal separator and no currency symbol.",
    },
    {
      q: "What does &lt;\\/ in the output mean?",
      a: "It is a safe way of writing a forward slash after a less-than sign. In JSON, a backslash before a forward slash means the same as the slash alone, but a browser cannot mistake it for the end of the script element. Your text is unchanged when the JSON is read.",
    },
    {
      q: "Do FAQ and HowTo rich results still show in Google?",
      a: "In 2023 Google limited FAQ rich results to well-known government and health websites and stopped showing HowTo rich results. Other search engines and tools may still use the markup, and it remains valid schema.org, but do not expect a visual change in Google for most sites.",
    },
    {
      q: "How do I test the markup?",
      a: "Paste the code or the page URL into Google's Rich Results Test to see which rich results it qualifies for, or into the Schema Markup Validator to check it against schema.org. Fix any errors before publishing.",
    },
    {
      q: "Which format should opening hours use?",
      a: "One line per set of days with a two-letter day code and a 24-hour time range, for example Mo-Fr 09:00-17:00 or Sa,Su 10:00-14:00. Each line becomes an OpeningHoursSpecification. Lines in any other format are listed as errors.",
    },
  ],
  related: ["seo/open-graph-preview", "seo/xml-sitemap-generator", "seo/robots-txt-generator", "developer/meta-tag-generator", "developer/json-formatter", "developer/json-validator", "seo/serp-preview", "developer/html-formatter"],
};

export default content;
