import type { ToolContent } from "@/site/types";

// Examples generated with tools/figures/find-and-replace.mts (same function as the tool).

const content: ToolContent = {
  h1: "Find and Replace",
  intro: "Find text and replace it everywhere, with match case, whole words and regular expressions with capture groups.",
  title: "Find and Replace Text Online - With Regex Support",
  ogTitle: "Find and Replace Text Online - With Regex Support",
  description: "Find and replace text online with match case, whole-word and regular expression options. Use $1 capture groups, see every match highlighted and a live count.",
  keywords: "find and replace, find and replace text, replace text online, regex replace, search and replace, replace words in text, bulk replace",
  features: "Live match count and highlighting, match case, whole words only, regular expressions with $1 capture groups, replace all or first only",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Paste your text", text: "Paste or type the text to search into the Text box." },
    { name: "Enter what to find and the replacement", text: "Type the search text in Find and the new text in Replace with. Leave Replace with empty to delete every match." },
    { name: "Set the options", text: "Tick Match case, Whole words only or Regular expression, and choose Replace all or Replace first only." },
    { name: "Check and copy", text: "Matches are highlighted below with a live count. Copy the result from the output box." },
  ],
  body: [
    { h2: "How it works", id: "how" },
    {
      lead: "Type what to find and what to put in its place, and the replaced text appears as you type. Every match is highlighted in the preview below the boxes, with a count, so you can see exactly what will change before you copy anything.",
    },
    {
      p: "By default the search is a plain, case-insensitive text match: whatever you type is found literally, including characters such as dots, dollar signs and brackets. Three options narrow or widen what counts as a match, and a fourth decides whether every match is replaced or only the first.",
    },
    { h2: "What each option changes", id: "options" },
    {
      p: "The tool opens with a two-sentence sample: <em>The cat sat on the mat. Cats are curious; the cat next door is called Tom.</em> Searching for <em>cat</em> and replacing it with <em>dog</em> gives these real results:",
    },
    {
      table: {
        head: ["Options", "Matches", "Result"],
        rows: [
          ["Default", "3", "The dog sat on the mat. dogs are curious; the dog next door is called Tom."],
          ["Match case", "2", "The dog sat on the mat. Cats are curious; the dog next door is called Tom."],
          ["Whole words only", "2", "The dog sat on the mat. Cats are curious; the dog next door is called Tom."],
          ["Replace first only", "3 (1 replaced)", "The dog sat on the mat. Cats are curious; the cat next door is called Tom."],
        ],
        num: [1],
      },
    },
    {
      p: "The default result shows the classic find-and-replace trap: <em>Cats</em> became <em>dogs</em>, with a lowercase d, because the search ignored case and the match was the first three letters of a longer word. Both <strong>Match case</strong> and <strong>Whole words only</strong> avoid it here, for different reasons. Match case skips <em>Cat</em> because of the capital; whole words skips it because it is part of <em>Cats</em>.",
    },
    {
      p: "The two options are not the same. Searching for <em>the</em> with whole words on finds three matches, including the capitalized <em>The</em> at the start; add match case and it finds two, leaving <em>The</em> alone. Whole words treats letters, digits and underscores as word characters, accented letters included, so <em>cafe</em> with an accent matches on its own but not inside <em>cafes</em>.",
    },
    {
      callout:
        "<strong>Check the count before you copy.</strong> If the number of matches is higher than you expected, a short search term is probably matching inside longer words. Turn on Whole words only, or make the search more specific.",
      warn: true,
    },
    { h2: "Regular expressions and capture groups", id: "regex" },
    {
      p: "Tick <strong>Regular expression</strong> and the Find box accepts a JavaScript regular expression, the pattern language used by most programming languages and code editors. A pattern describes a shape of text rather than fixed characters: <code>\\d</code> is any digit, <code>\\w+</code> is a run of word characters, <code>{4}</code> means exactly four of the previous item.",
    },
    {
      p: "Parentheses create <strong>capture groups</strong>, and the replacement can refer back to them with <code>$1</code>, <code>$2</code> and so on. That turns find and replace into a rearranging tool:",
    },
    {
      table: {
        head: ["Text", "Find", "Replace with", "Result"],
        rows: [
          ["Smith, John / Doe, Jane", "<code>(\\w+), (\\w+)</code>", "<code>$2 $1</code>", "John Smith / Jane Doe"],
          ["Due 2026-03-15, paid 2026-04-02.", "<code>(\\d{4})-(\\d{2})-(\\d{2})</code>", "<code>$2/$3/$1</code>", "Due 03/15/2026, paid 04/02/2026."],
          ["Due 2026-03-15, paid 2026-04-02.", "<code>(\\d{4})-(\\d{2})-(\\d{2})</code>", "<code>$3/$2/$1</code>", "Due 15/03/2026, paid 02/04/2026."],
          ["one &nbsp;two &nbsp; three", "<code> {2,}</code>", "a single space", "one two three"],
          ["Call 555-0100 or 555-0199.", "<code>\\d{3}-\\d{4}</code>", "<code>[$&amp;]</code>", "Call [555-0100] or [555-0199]."],
        ],
        note: "A slash in the Text column marks a line break. Each pattern found two matches.",
      },
    },
    {
      p: "The date rows convert ISO dates to the US month/day/year order and the UK and European day/month/year order with nothing more than a change of replacement. In the last row, <code>$&amp;</code> stands for the whole match, which is useful for wrapping matches in brackets or quotes. Use <code>$$</code> for a literal dollar sign and <code>$&lt;name&gt;</code> for a named group written as <code>(?&lt;name&gt;...)</code>.",
    },
    { h3: "Special characters when regex is off" },
    {
      p: "With Regular expression off, nothing in the search has a special meaning. Finding <em>$5.00</em> in <em>Price: $5.00 (approx.)</em> and replacing it with <em>$6.50</em> makes one replacement, and the replacement is inserted exactly as typed. Tick Regular expression and the same search finds nothing, because <code>$</code> means end of line and <code>.</code> means any character. Likewise, finding a single dot in <em>a.b.c</em> replaces two dots in plain mode but all five characters in regex mode.",
    },
    { h3: "When a pattern is invalid" },
    {
      p: "An unfinished pattern such as <code>(abc</code> or <code>[a-</code> cannot be run. Instead of guessing, the tool shows a message under the options naming the problem, for example an unterminated group, and leaves the output empty until the pattern is fixed. Your text is never changed by a broken pattern.",
    },
    { h2: "Practical recipes", id: "recipes" },
    {
      ul: [
        "<strong>Delete something everywhere</strong>: leave Replace with empty. Every match is removed.",
        "<strong>Collapse repeated spaces</strong>: regex <code> {2,}</code>, replace with one space.",
        "<strong>Remove trailing spaces</strong>: regex <code>[ \\t]+$</code> with an empty replacement. Regex mode is multiline, as in most code editors, so <code>^</code> and <code>$</code> match at the start and end of every line, not just the whole text. On <em>alpha, beta, gamma</em> with spaces after the first two lines, this makes two replacements.",
        "<strong>Turn lines into a bulleted list</strong>: regex <code>^</code>, replace with a hyphen and a space. Three lines give three matches: <em>- alpha, - beta, - gamma</em>.",
        "<strong>Rename a variable in code</strong>: plain search with Match case and Whole words only, so <em>count</em> does not change <em>counter</em> or <em>Count</em>.",
        "<strong>Swap two words</strong>: regex <code>(first) (second)</code>, replace with <code>$2 $1</code>.",
      ],
    },
    {
      p: "Regular expressions here follow JavaScript rules. Most patterns written for other languages work unchanged; inline flags such as <code>(?i)</code> are not supported, so use the Match case checkbox instead.",
    },
    { h2: "Privacy", id: "privacy" },
    {
      callout:
        "<strong>Everything happens in your browser.</strong> Your text and patterns are processed on your own device. Nothing is uploaded, stored or logged, so you can safely edit contracts, code or private notes. Closing the tab discards everything.",
    },
  ],
  faq: [
    {
      q: "How do I find and replace text online?",
      a: "Paste your text, type the word or phrase in Find and the new text in Replace with. The replaced text appears instantly on the right, with every match highlighted below and a count. Click Copy to take the result.",
    },
    {
      q: "How do I replace only whole words?",
      a: "Tick Whole words only. A match must then start and end at a word boundary, so cat matches cat but not Cats or concatenate. Letters, digits and underscores count as word characters.",
    },
    {
      q: "How do I use capture groups like $1?",
      a: "Tick Regular expression, wrap parts of the pattern in parentheses, and refer to them in the replacement as $1, $2 and so on. For example, find (\\w+), (\\w+) and replace with $2 $1 to turn Smith, John into John Smith.",
    },
    {
      q: "Why does my regular expression show an error?",
      a: "The pattern is incomplete or uses syntax JavaScript does not accept, such as an unclosed bracket or parenthesis. The message names the problem. Fix the pattern and the result appears; your text is not changed in the meantime.",
    },
    {
      q: "How do I search for a dot, dollar sign or bracket?",
      a: "Leave Regular expression off and type it normally; every character is matched literally. In regex mode, put a backslash in front of it, for example \\. for a literal dot.",
    },
    {
      q: "How do I delete every occurrence of a word?",
      a: "Type the word in Find and leave Replace with empty. Every match is removed. You may want to include the space after the word in the search so you do not leave double spaces behind.",
    },
    {
      q: "Can I replace only the first match?",
      a: "Yes. Click Replace first only. The count still shows how many matches exist in total, so you can see how many were left unchanged.",
    },
    {
      q: "Is the search case-sensitive?",
      a: "Not by default: cat also finds Cat and CAT. Tick Match case to find only the exact capitalization you typed.",
    },
    {
      q: "Is my text uploaded anywhere?",
      a: "No. The search and replacement run entirely in your browser and nothing is sent to a server.",
    },
  ],
  related: [
    "developer/regex-tester",
    "text/text-compare",
    "text/remove-duplicate-lines",
    "text/text-sorter",
    "text/remove-extra-spaces",
    "text/case-converter",
    "text/word-counter",
    "text/slug-generator",
  ],
};

export default content;
