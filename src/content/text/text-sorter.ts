import type { ToolContent } from "@/site/types";

// Examples generated with tools/figures/text-sorter.mts (same function as the tool).

const content: ToolContent = {
  h1: "Text Sorter",
  intro: "Sort lines alphabetically, in natural number order, by length, in reverse or at random.",
  title: "Text Sorter - Sort Lines A-Z, Naturally or by Length",
  ogTitle: "Text Sorter - Sort Lines A-Z, Naturally or by Length",
  description: "Sort lines of text A to Z, Z to A, in natural order (2 before 10), by length, in reverse or shuffled. Remove duplicates and empty lines too. Free and private.",
  keywords: "sort lines, text sorter, alphabetize list, sort alphabetically, natural sort, sort by length, shuffle lines, reverse lines",
  features: "A-Z and Z-A, natural number order, shortest or longest first, reverse, secure shuffle, case-sensitive option, remove duplicates and empty lines",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Paste your lines", text: "Put one item per line in the Input box." },
    { name: "Choose a sort order", text: "Click A to Z, Z to A, Natural, Shortest first, Longest first, Reverse order or Shuffle. The result updates as you type." },
    { name: "Set the options", text: "Tick Case-sensitive, Remove duplicates or Remove empty lines if you need them." },
    { name: "Copy the sorted list", text: "Click Copy on the output box. Click Shuffle again for a new random order." },
  ],
  body: [
    { h2: "Seven ways to order a list", id: "modes" },
    {
      lead: "Paste a list, pick an order and the sorted version appears immediately. The choice of order matters more than it looks: plain alphabetical order puts <em>item 10</em> before <em>item 2</em>, which is correct by the rules of the alphabet and wrong by the rules of common sense.",
    },
    {
      p: "The table shows every mode applied to the tool's sample list of six lines: <em>item 10, Banana, item 2, apple, Cherry, item 1</em>.",
    },
    {
      table: {
        head: ["Mode", "Result"],
        rows: [
          ["A to Z", "apple, Banana, Cherry, item 1, item 10, item 2"],
          ["Z to A", "item 2, item 10, item 1, Cherry, Banana, apple"],
          ["Natural", "apple, Banana, Cherry, item 1, item 2, item 10"],
          ["Shortest first", "apple, Banana, item 2, Cherry, item 1, item 10"],
          ["Longest first", "item 10, Banana, item 2, Cherry, item 1, apple"],
          ["Reverse order", "item 1, Cherry, apple, item 2, Banana, item 10"],
          ["A to Z, case-sensitive", "Banana, Cherry, apple, item 1, item 10, item 2"],
        ],
        note: "Case-sensitive is off unless stated. Shuffle is random, so it has no fixed result.",
      },
    },
    {
      p: "<strong>Shortest first</strong> and <strong>longest first</strong> count characters, with an emoji or accented letter counting as one. Lines of equal length keep the order they had in the input, which is why <em>Banana</em> stays ahead of <em>item 2</em> and <em>Cherry</em>, all six characters long. <strong>Reverse order</strong> does not sort at all: it flips the list upside down, which is handy for turning a newest-last log into a newest-first one.",
    },
    { h2: "Natural sort: why 2 should come before 10", id: "natural" },
    {
      p: "Alphabetical sorting compares text one character at a time. In <em>file10</em> and <em>file2</em>, the first difference is <em>1</em> against <em>2</em>, and 1 comes first, so <em>file10</em> wins. A natural sort reads each run of digits as a whole number instead, so 2 is compared with 10 and the result matches what a person expects.",
    },
    {
      table: {
        head: ["Input", "A to Z", "Natural"],
        rows: [
          ["file10.txt, file2.txt, File1.txt, file1.txt, file20.txt", "File1.txt, file1.txt, file10.txt, file2.txt, file20.txt", "File1.txt, file1.txt, file2.txt, file10.txt, file20.txt"],
          ["v1.10.0, v1.2.0, v1.9.3, v2.0.0, v1.2.10", "v1.10.0, v1.2.0, v1.2.10, v1.9.3, v2.0.0", "v1.2.0, v1.2.10, v1.9.3, v1.10.0, v2.0.0"],
        ],
      },
    },
    {
      p: "The second row shows a useful side effect: natural order sorts simple version numbers correctly, because each dotted part is a separate number. It is not a full semantic-versioning sort, though. Pre-release tags such as <em>-beta</em> are compared as text, so check those by hand.",
    },
    {
      callout:
        "<strong>Leading zeros are the old workaround.</strong> Naming files file01, file02 ... file10 makes plain alphabetical order come out right, which is why so many systems pad numbers. Natural sort makes the padding unnecessary, and treats 07 and 7 as the same value.",
    },
    { h2: "Case-sensitive or not", id: "case" },
    {
      p: "With Case-sensitive off (the default), capitals are ignored for ordering: <em>apple</em>, <em>Banana</em> and <em>Cherry</em> come out in dictionary order. Accented letters sort next to their plain forms, so <em>eclair</em> and <em>Eclair</em> with an accent sit together, and <em>Apfel</em> with an umlaut lands beside <em>apple</em> rather than after <em>zebra</em>.",
    },
    {
      p: "With Case-sensitive on, lines are ordered by their raw character codes. All capitals come before all lowercase letters, and accented letters come after <em>z</em>. That gives <em>Banana, Cherry, apple</em>, which looks odd but is exactly how many programming languages and command-line tools sort by default. Use it when you need output that matches such a system.",
    },
    {
      p: "Where two lines are equal apart from case, such as <em>File1.txt</em> and <em>file1.txt</em>, the capitalized one is placed first so the result is the same every time.",
    },
    { h2: "Removing duplicates and empty lines", id: "clean" },
    {
      p: "Two options clean the list before it is sorted. <strong>Remove empty lines</strong> drops blank and whitespace-only lines, which otherwise collect at the top of an A to Z sort. <strong>Remove duplicates</strong> keeps one copy of each line, following the same case rule as the sort.",
    },
    {
      p: "For example, the seven lines <em>pear, blank, Pear, fig, pear, blank, kiwi</em> with both options on give <em>fig, kiwi, pear</em>: three lines, four removed. Turn on Case-sensitive and <em>Pear</em> counts as different from <em>pear</em>, giving <em>Pear, fig, kiwi, pear</em>: four lines, three removed. The line count above the output shows how many lines were removed.",
    },
    { h2: "Shuffling fairly", id: "shuffle" },
    {
      p: "Shuffle uses the Fisher-Yates algorithm with random numbers from your browser's cryptographic generator (<em>crypto.getRandomValues</em>), the same source used for passwords and keys. Every possible order is equally likely, which is not true of the common shortcut of sorting by a random comparison, a method known to favor some orders over others.",
    },
    {
      p: "That makes it suitable for picking a running order for presentations, randomizing quiz questions or drawing names for a small raffle. For anything with legal or financial stakes, such as a regulated prize draw, follow the rules that apply to you and keep a record of how the draw was made.",
    },
    { h2: "Good to know", id: "notes" },
    {
      ul: [
        "<strong>Line endings</strong>: Windows (CRLF) and Unix (LF) line breaks are both understood, and the output keeps the style of the input.",
        "<strong>Stable sorting</strong>: lines that compare as equal keep their original relative order.",
        "<strong>Numbers with decimals or signs</strong>: natural sort treats digit runs as whole numbers, so 1.5 is read as 1, then 5. For a list of decimal or negative numbers, a spreadsheet's numeric sort is more reliable.",
        "<strong>Large lists</strong>: tens of thousands of lines sort in a fraction of a second.",
        "<strong>Same result everywhere</strong>: alphabetical order follows English collation rules on every device, so a list sorted here comes out the same for a colleague in another country. Languages with their own alphabet order, such as Swedish placing accented letters after z, may differ from a local dictionary.",
        "<strong>Leading spaces</strong> count as characters. An indented line sorts before unindented ones in A to Z order; tidy the list with the Remove Extra Spaces tool first if that is not what you want.",
      ],
    },
    {
      callout:
        "<strong>Everything happens in your browser.</strong> Your list is sorted on your own device. Nothing is uploaded, stored or logged, and closing the tab discards it.",
    },
  ],
  faq: [
    {
      q: "How do I sort a list alphabetically?",
      a: "Paste the list with one item per line and click A to Z. Capitals are ignored by default, so apple, Banana and Cherry come out in dictionary order. Click Copy to take the result.",
    },
    {
      q: "Why does 10 come before 2 when I sort?",
      a: "Alphabetical sorting compares character by character, and the character 1 comes before 2. Choose Natural instead, which reads each run of digits as a whole number so item 2 comes before item 10.",
    },
    {
      q: "What is natural sort order?",
      a: "An ordering that treats numbers inside text as numbers rather than characters. It gives file1, file2, file10 instead of file1, file10, file2, which is how most people expect a list to read.",
    },
    {
      q: "What does case-sensitive sorting do?",
      a: "It orders lines by raw character codes, so every capitalized line comes before every lowercase one: Banana and Cherry before apple. Leave it off for normal dictionary order.",
    },
    {
      q: "Can I sort lines by length?",
      a: "Yes. Shortest first and Longest first order lines by their number of characters. Lines with the same length keep their original order.",
    },
    {
      q: "How do I reverse the order of lines?",
      a: "Click Reverse order. It flips the list without sorting it, so the last line becomes the first. Click A to Z then Z to A if you want reverse alphabetical order instead.",
    },
    {
      q: "Is the shuffle truly random?",
      a: "It uses the Fisher-Yates shuffle with your browser's cryptographic random number generator, so every order is equally likely. Click Shuffle again for a new order.",
    },
    {
      q: "Can I remove duplicates while sorting?",
      a: "Yes. Tick Remove duplicates to keep one copy of each line. It follows the case setting, so Pear and pear count as the same line unless Case-sensitive is on.",
    },
    {
      q: "Is my text uploaded anywhere?",
      a: "No. Sorting happens entirely in your browser and nothing is sent to a server.",
    },
  ],
  related: [
    "text/remove-duplicate-lines",
    "text/text-compare",
    "text/find-and-replace",
    "text/remove-extra-spaces",
    "text/case-converter",
    "text/reverse-text",
    "generators/random-number",
    "generators/spin-the-wheel",
  ],
};

export default content;
