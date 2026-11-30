import type { ToolContent } from "@/site/types";

// Examples generated with tools/figures/remove-duplicate-lines.mts (same function as the tool).

const content: ToolContent = {
  h1: "Remove Duplicate Lines",
  intro: "Delete repeated lines from a list while keeping the original order, with options for case, spaces and blank lines.",
  title: "Remove Duplicate Lines - Free Online Dedupe Tool",
  ogTitle: "Remove Duplicate Lines - Free Online Dedupe Tool",
  description: "Remove duplicate lines from any list instantly. Ignore case, trim spaces, keep the first or last copy and see how many lines were removed. Runs in your browser.",
  keywords: "remove duplicate lines, delete duplicate lines, dedupe list, remove duplicates from list, unique lines, duplicate line remover",
  features: "Keeps original order, ignore case, trim spaces before comparing, keep first or last occurrence, keep blank lines, line counts",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Paste your list", text: "Paste text with one item per line into the Input box, or type it directly." },
    { name: "Choose how lines are compared", text: "Tick Ignore case or Trim spaces if lines that differ only in capitals or stray spaces should count as the same." },
    { name: "Pick which copy to keep", text: "Keep the first occurrence to preserve the earliest position, or the last to keep the most recent entry." },
    { name: "Copy the result", text: "The unique lines appear instantly on the right, with counts of lines before, after and removed. Click Copy to take them." },
  ],
  body: [
    { h2: "What this tool does", id: "what" },
    {
      lead: "Paste a list and every line that already appeared earlier is dropped, while the remaining lines stay in their original order. Nothing is sorted, so the output reads the same way as the input, just without the repeats.",
    },
    {
      p: "That order-preserving behavior is the main difference from the usual spreadsheet or command-line routes. Sorting a column and removing adjacent duplicates works, but it shuffles your list. Here the first copy of each line stays where it was, which matters for ranked lists, log files, playlists and anything else where position carries meaning.",
    },
    {
      takeaways: [
        "Order is preserved: only the later repeats are removed.",
        "Ignore case treats Apple and apple as the same line.",
        "Trim spaces ignores invisible leading and trailing spaces, a common cause of missed duplicates.",
        "Keep last occurrence keeps the final copy of each line instead of the first.",
        "Everything runs in your browser; your list is never uploaded.",
      ],
    },
    { h2: "A worked example", id: "example" },
    {
      p: "The tool opens with this seven-line list: <em>apple, banana, Apple, cherry, banana, &nbsp;&nbsp;cherry, date</em>, where the second <em>cherry</em> starts with two spaces. Each row of the table below is the real output for a different combination of options.",
    },
    {
      table: {
        head: ["Options", "Output", "Lines after", "Removed"],
        rows: [
          ["Default (trim on, case-sensitive, keep first)", "apple, banana, Apple, cherry, date", "5", "2"],
          ["Ignore case", "apple, banana, cherry, date", "4", "3"],
          ["Trim off", "apple, banana, Apple, cherry, &nbsp;&nbsp;cherry, date", "6", "1"],
          ["Ignore case, keep last", "Apple, banana, &nbsp;&nbsp;cherry, date", "4", "3"],
        ],
        num: [2, 3],
        note: "Input: 7 lines. With trimming off, the indented cherry no longer matches the plain one, so only the repeated banana is removed.",
      },
    },
    {
      p: "Notice what <strong>keep last</strong> does. With case ignored, apple appears twice; keeping the last copy means the surviving line is <em>Apple</em> in the third position, not <em>apple</em> in the first. The same rule picks the indented cherry over the plain one. Output order still follows the input: each kept line sits where its surviving copy was.",
    },
    { h2: "Choosing the right options", id: "options" },
    { h3: "Ignore case" },
    {
      p: "Email addresses are the classic case. The part after the @ is never case-sensitive and, in practice, the part before it almost never is either, so <em>ANA@example.com</em> and <em>ana@example.com</em> reach the same inbox. In a six-address test list containing one capitalized copy of an address, the default setting kept four lines; ignoring case kept three. Leave this option off for codes, passwords, file names on Linux and anything else where capitals are meaningful.",
    },
    { h3: "Trim spaces before comparing" },
    {
      p: "This is on by default because trailing spaces are invisible and almost always accidental. Text pasted from spreadsheets, PDFs and web pages often carries a space at the end of some lines but not others, and a strict comparison then treats two visibly identical lines as different. Trimming only affects the comparison: the line that is kept is written out exactly as it was, spaces included.",
    },
    { h3: "Keep all blank lines" },
    {
      p: "By default a blank line is treated like any other line, so only the first one survives. That is right for a list, but it collapses paragraph spacing in prose. Tick this option to leave every blank line in place and only de-duplicate lines that contain text. With the input <em>Intro, blank, Point A, blank, Point A, blank, End</em>, the default keeps four lines and this option keeps six, removing only the repeated <em>Point A</em>.",
    },
    { h3: "Keep first or last occurrence" },
    {
      p: "Keep first suits ranked or chronological lists where the earliest entry is the one that matters, such as the first time an error appears in a log. Keep last suits lists that are appended to over time, where the latest copy reflects the current state, such as a list of settings in which later lines override earlier ones.",
    },
    { h2: "What counts as a duplicate", id: "rules" },
    {
      p: "Two lines are duplicates when they match exactly after the options you chose are applied. A few details are worth knowing:",
    },
    {
      ul: [
        "<strong>Accented letters</strong> are compared in a normalized form, so an <em>e</em> with an accent typed as one character matches the same letter built from a plain <em>e</em> plus a combining accent. They look identical on screen and are treated as identical here.",
        "<strong>Spaces inside a line</strong> are never ignored. <em>New York</em> and <em>New &nbsp;York</em> with two spaces are different lines; run the text through a whitespace cleaner first if that matters.",
        "<strong>Windows and Unix line endings</strong> are both understood. If your text uses Windows (CRLF) line breaks, the output keeps them.",
        "<strong>A final line break</strong> at the end of the input is preserved, so the output can be pasted back into a file without changing how it ends.",
        "<strong>Partial matches</strong> do not count. <em>08:01 ping</em> and <em>08:02 ping</em> are different lines even though they share a word.",
      ],
    },
    {
      callout:
        "<strong>Duplicate lines are not the same as duplicate records.</strong> If each line is a row of comma-separated values, two rows with the same email address but a different name are different lines and both stay. For column-based de-duplication, use a spreadsheet or convert the data first.",
    },
    { h2: "Common uses", id: "uses" },
    {
      ul: [
        "<strong>Mailing lists</strong>: merge exports from several sources and remove the overlap before importing. Ignore case for email addresses.",
        "<strong>Keyword lists</strong>: combine research from different tools without counting the same phrase twice.",
        "<strong>Log files</strong>: strip repeated messages to see the distinct events, keeping the first time each one occurred.",
        "<strong>Code and config</strong>: find repeated import lines, CSS selectors or entries in a .gitignore file.",
        "<strong>Inventories and tags</strong>: clean up product codes, hashtags or category lists that were typed by several people.",
      ],
    },
    {
      p: "The four counters under the tool show lines before, lines after, duplicates removed and repeated lines. <em>Repeated lines</em> is the number of distinct lines that appeared more than once; if one line appears five times, it counts once there but contributes four to <em>duplicates removed</em>.",
    },
    {
      callout:
        "<strong>Everything happens in your browser.</strong> Your list is processed on your own device with JavaScript. Nothing is uploaded, stored or logged, so you can safely paste customer emails, internal data or private notes. Closing the tab discards it.",
    },
  ],
  faq: [
    {
      q: "Does removing duplicates change the order of my lines?",
      a: "No. Lines stay in their original order and only the repeats are removed. With keep first, each line stays where it first appeared; with keep last, it stays where it last appeared.",
    },
    {
      q: "How do I remove duplicates regardless of capital letters?",
      a: "Tick Ignore case. Lines that differ only in capitalization, such as Apple and apple, are then treated as the same line and only one copy is kept, written exactly as it appeared in your text.",
    },
    {
      q: "Why are two identical-looking lines both kept?",
      a: "Usually because one has an invisible difference: a trailing space, a tab, a non-breaking space or a different number of spaces between words. Trim spaces handles the ends of lines; spaces in the middle still count, so clean those with a whitespace tool first.",
    },
    {
      q: "What is the difference between keep first and keep last?",
      a: "Both keep one copy of each line. Keep first keeps the earliest copy, which suits ranked lists and logs. Keep last keeps the latest copy, which suits lists where later entries replace earlier ones.",
    },
    {
      q: "Are blank lines removed?",
      a: "By default blank lines are de-duplicated like any other line, so one remains. Tick Keep all blank lines to leave every blank line in place, which preserves paragraph spacing in prose.",
    },
    {
      q: "Is there a limit on how many lines I can paste?",
      a: "There is no fixed limit. The tool uses a hash set, so it handles tens of thousands of lines almost instantly. Very large inputs are limited only by your browser's memory.",
    },
    {
      q: "Can I remove duplicates and sort at the same time?",
      a: "This tool deliberately keeps the original order. To sort and de-duplicate together, use the Text Sorter, which has a Remove duplicates option alongside A to Z, natural and length sorting.",
    },
    {
      q: "How do I remove duplicates in Excel or Google Sheets instead?",
      a: "Excel has Data, Remove Duplicates, and Google Sheets has the UNIQUE function or Data cleanup, Remove duplicates. Both work on columns. For a quick plain-text list, pasting here is faster and keeps line order.",
    },
    {
      q: "Is my text uploaded anywhere?",
      a: "No. All processing happens in your browser and nothing is sent to a server. You can paste private lists safely; closing the tab discards them.",
    },
  ],
  related: [
    "text/text-sorter",
    "text/text-compare",
    "text/find-and-replace",
    "text/remove-extra-spaces",
    "text/extract-emails",
    "text/word-counter",
    "text/case-converter",
    "developer/csv-to-json",
  ],
};

export default content;
