import type { ToolContent } from "@/site/types";

/** Show code in a formula box: escaped, line breaks kept. */
const code = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").trimEnd().split("\n").join("<br>");

// Examples below are output of tools/figures/open-graph-preview.mts.
const content: ToolContent = {
  h1: "Open Graph Preview",
  intro: "See how a link will look when shared on Facebook, LinkedIn and X, catch missing images and long titles, and copy the meta tags.",
  title: "Open Graph Preview - Check Social Share Cards",
  ogTitle: "Open Graph Preview and Meta Tag Checker",
  description: "Free Open Graph preview tool. See mock Facebook, LinkedIn and X (Twitter) share cards, get warnings for missing images or long titles, and copy the OG tags.",
  keywords: "open graph preview, og tags checker, social share preview, twitter card preview, facebook link preview, og:image, open graph meta tags",
  features: "Large-card and X card previews, summary and summary_large_image, truncation at typical lengths, warnings, paste-and-parse existing tags, generated OG and Twitter tags with copy",
  appCategory: "DeveloperApplication",
  howto: [
    { name: "Enter the details", text: "Type the title, description, image URL, site name and page URL, or paste existing meta tags and click Read tags." },
    { name: "Check the previews", text: "Compare the large card and the X card, and see where long text gets cut." },
    { name: "Fix the warnings", text: "Add a missing image, shorten a long title, or switch a relative image path to a full URL." },
    { name: "Copy the meta tags", text: "Paste the generated tags into the page's head section." },
  ],
  body: [
    { h2: "What Open Graph tags do", id: "what" },
    {
      lead: "When someone shares a link, the platform fetches the page and looks for Open Graph tags in its head to build the preview card: a title, a short description, an image and the site name. Open Graph is a protocol Facebook introduced in 2010, and it is now read by LinkedIn, Slack, Discord, WhatsApp, iMessage and many other apps.",
    },
    {
      p: "X (formerly Twitter) reads its own twitter: tags first and falls back to Open Graph for most of them. Without any of these tags, platforms guess: they may pull the page's title tag, the first paragraph and a random image, or show only the bare URL. The tags are the difference between a card that invites a click and one that looks broken.",
    },
    {
      takeaways: [
        "og:title, og:description, og:image and og:url cover almost every platform.",
        "og:image must be a full URL starting with https://. Relative paths are not fetched.",
        "Put the point of the title in the first 60 characters or so; longer titles are often cut short.",
        "Add twitter:card to choose between a large image and a small square thumbnail on X.",
        "Platforms cache previews. After changing tags, use the platform's own debugger to refresh them.",
      ],
    },
    { h2: "The tags this tool generates", id: "tags" },
    { p: "For a guide page with an image, the tool outputs:" },
    {
      formula: code(
        '<!-- Open Graph -->\n<meta property="og:type" content="website">\n<meta property="og:title" content="Wet-Weather Trail Shoes: What Matters">\n<meta property="og:description" content="Grip, drainage and fit tested over a winter of muddy runs.">\n<meta property="og:url" content="https://www.example.com/guides/wet-weather-trail-shoes">\n<meta property="og:site_name" content="Example Outdoors">\n<meta property="og:image" content="https://www.example.com/img/trail-shoes.jpg">\n<meta property="og:image:alt" content="Muddy trail shoes on a rock">\n\n<!-- X (Twitter) card -->\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="Wet-Weather Trail Shoes: What Matters">\n<meta name="twitter:description" content="Grip, drainage and fit tested over a winter of muddy runs.">\n<meta name="twitter:image" content="https://www.example.com/img/trail-shoes.jpg">\n<meta name="twitter:image:alt" content="Muddy trail shoes on a rock">',
      ),
    },
    {
      p: "Open Graph tags use the property attribute; X card tags use name. Empty fields are left out, and quotes, ampersands and angle brackets in your text are escaped so they cannot break the tag. The twitter:title, description and image lines duplicate the Open Graph values. X would fall back to the og: tags without them, but including them makes the card independent of that fallback.",
    },
    {
      table: {
        head: ["Tag", "What it sets", "Notes"],
        rows: [
          ["og:title", "Card headline", "Can differ from the page's title tag; write it for people scrolling a feed"],
          ["og:description", "One or two lines under the title", "Many cards show little or none of it, so lead with the point"],
          ["og:image", "The picture", "Full https:// URL; a wide image around 1.91:1, such as 1200 x 630 pixels, suits large cards"],
          ["og:image:alt", "Alt text for the image", "Read by screen readers on platforms that support it"],
          ["og:url", "The canonical address", "Shares of variant URLs are credited to this one"],
          ["og:site_name", "Brand shown with the card", "Your site or publication name"],
          ["twitter:card", "X card layout", "summary_large_image for a wide image, summary for a small square thumbnail"],
        ],
      },
    },
    { h2: "Where text gets cut", id: "truncation" },
    {
      p: "Cards have limited room, so platforms cut long titles and descriptions with an ellipsis. They cut by pixel width rather than by character count, and they change their designs, so no fixed number is exact. The previews use typical character limits to show roughly where text will break: about 88 characters for a large card title, 70 for an X large-image card and 55 for an X summary card.",
    },
    { p: "Here is an 81-character title run through each preview:" },
    {
      table: {
        head: ["Card", "Approximate limit", "Shown as"],
        rows: [
          ["Facebook / LinkedIn style large card", "88", "Trail Running Shoes for Wet Weather: What Actually Matters on Muddy Winter Trails"],
          ["X large image card", "70", "Trail Running Shoes for Wet Weather: What Actually Matters on Muddy..."],
          ["X summary card", "55", "Trail Running Shoes for Wet Weather: What Actually M..."],
        ],
        num: [1],
        note: "The same title also triggers the long-title warning, which appears above about 60 characters.",
      },
    },
    {
      p: "The lesson is the same as for search result titles: put the words that matter first. A title that front-loads its subject still makes sense when the last third is cut off.",
    },
    { h2: "The image matters most", id: "image" },
    {
      p: "The image takes up most of a large card, so it does most of the work. Without og:image, most platforms show a small card or no picture at all, and the tool warns you. It also warns when the image is a relative path such as /img/card.png, because the platform's crawler fetches the image on its own and needs the full address.",
    },
    {
      ul: [
        "<strong>Use a wide image</strong> for large cards. A ratio around 1.91:1 avoids heavy cropping; keep important content away from the edges.",
        "<strong>Serve it over https</strong> and make sure it is publicly reachable, not behind a login or blocked by robots.txt.",
        "<strong>Keep text in the image large</strong>, or leave it out. Cards are often seen at thumbnail size on phones.",
        "<strong>Add alt text</strong> with og:image:alt, so the card is useful to people using screen readers.",
        "<strong>Think about the summary card.</strong> It shows the image as a small square, so choose a picture that still works cropped to its center.",
      ],
    },
    {
      callout:
        "The preview shows your image with a plain image element pointing at the URL you typed, so your browser loads it straight from that address. Nothing is proxied or uploaded, and no image loads until you enter a full URL. If the preview says the image could not be loaded, check the URL in a new tab: if your browser cannot load it, neither can a social platform.",
    },
    { h2: "Checking an existing page", id: "parse" },
    {
      p: "Open the page, view its source, copy the head section and paste it into the Or paste existing meta tags box. Click Read tags and the tool fills the fields. Open Graph tags take priority, then twitter: tags, then the plain title tag, meta description and canonical link, which is roughly the order platforms fall back through.",
    },
    {
      p: "The pasted markup is read with the browser's DOMParser into a detached document. Its scripts do not run and its images do not load; the tool only reads the meta, title and link elements. It does not fetch the live page, so it shows exactly what you pasted. To see what a platform actually cached, use that platform's own sharing debugger, which also forces a fresh fetch after you change your tags.",
    },
    {
      callout:
        "<strong>Everything runs in your browser.</strong> Your text and pasted HTML stay on your device. The only network request is your browser loading the image URL you choose to enter.",
    },
  ],
  faq: [
    {
      q: "What are Open Graph tags?",
      a: "Meta tags in a page's head that tell social platforms and messaging apps what title, description, image and site name to show when the page is shared. The protocol was introduced by Facebook and is now read by LinkedIn, Slack, WhatsApp, X and many others.",
    },
    {
      q: "Do I need both Open Graph and Twitter tags?",
      a: "Open Graph tags cover most platforms, and X falls back to them for title, description and image. You need twitter:card to choose the X card layout. Adding twitter:title, twitter:description and twitter:image as well makes the X card independent of the fallback.",
    },
    {
      q: "What size should my og:image be?",
      a: "A wide image with a ratio around 1.91:1, such as 1200 x 630 pixels, is the common choice for large cards. Keep important content near the center, because some placements crop the edges or show a square thumbnail.",
    },
    {
      q: "Why does my shared link still show the old image?",
      a: "Platforms cache link previews. After changing your tags, run the URL through the platform's own sharing debugger or post inspector, which fetches the page again and refreshes the cached card.",
    },
    {
      q: "How long should an Open Graph title be?",
      a: "There is no fixed limit, but cards cut long titles by pixel width. Around 60 characters or fewer is a safe target, with the most important words first. The tool warns above 60 and shows where each card style is likely to cut.",
    },
    {
      q: "Are the previews exactly what Facebook, LinkedIn and X show?",
      a: "No. They are close approximations of typical layouts. Each platform measures text in pixels, adapts to the device and changes its designs over time. Use the previews to catch problems, then confirm with the platform's own debugger.",
    },
    {
      q: "What is the difference between summary and summary_large_image?",
      a: "summary shows a small square thumbnail beside the title. summary_large_image shows a wide image above or behind the title and takes up much more of the feed. Use the large card when you have a good wide image.",
    },
    {
      q: "Does this tool fetch my page?",
      a: "No. It works only from what you type or paste. Pasted HTML is read in an inert document where scripts never run. The only request it makes is your browser loading the image URL you enter, so you can see it in the preview.",
    },
    {
      q: "Can og:image be a relative path?",
      a: "No. Use a full URL starting with https://. The platform's crawler fetches the image separately and does not resolve paths like /img/card.png against your page, so a relative path usually means no image.",
    },
  ],
  related: ["developer/meta-tag-generator", "seo/serp-preview", "seo/meta-title", "seo/meta-description", "seo/schema-markup-generator", "seo/utm-builder", "seo/hashtag-generator", "developer/image-base64"],
};

export default content;
