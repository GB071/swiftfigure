import type { ToolContent } from "@/site/types";

// Examples generated with tools/figures/text-compare.mts (same function as the tool).

const content: ToolContent = {
  h1: "Text Compare",
  intro: "Compare two versions of a text and see every added, removed and changed line, with changed words highlighted.",
  title: "Text Compare - Find the Differences Between Two Texts",
  ogTitle: "Text Compare - Find the Differences Between Two Texts",
  description: "Compare two texts online and see the differences line by line, with changed words highlighted. Ignore case or whitespace. Private: nothing leaves your browser.",
  keywords: "text compare, compare text, diff checker, text diff, compare two texts, find differences between texts, online diff tool",
  features: "Line-by-line diff with line numbers, word-level highlighting, ignore case, ignore whitespace, hide unchanged lines, added and removed counts",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Paste the original", text: "Paste the older or original version into the Original text box." },
    { name: "Paste the changed version", text: "Paste the newer version into the Changed text box. The comparison updates as you type." },
    { name: "Read the differences", text: "Removed lines are marked with a minus on red, added lines with a plus on green, and changed words are highlighted inside them." },
    { name: "Adjust the options", text: "Ignore case or whitespace to hide differences that do not matter, or hide unchanged lines to focus on the changes in a long text." },
  ],
  body: [
    { h2: "What the comparison shows", id: "what" },
    {
      lead: "Paste two versions of a text and the tool lists every line, marking the ones that were removed from the original and the ones that were added in the changed version. Inside a changed line, the exact words that differ are highlighted, so a one-word edit in a long paragraph is easy to spot.",
    },
    {
      p: "This is the same kind of comparison developers use to review code changes, usually called a diff. It works just as well for contracts, essays, configuration files, product descriptions or any two drafts where you need to know exactly what changed.",
    },
    {
      takeaways: [
        "A minus on red means the line exists only in the original; a plus on green means it exists only in the changed text.",
        "A changed line appears twice: the old version removed, the new version added.",
        "Word highlighting shows which words inside a changed line are different.",
        "Ignore case and Ignore whitespace hide differences you do not care about.",
        "Both texts stay in your browser; nothing is uploaded.",
      ],
    },
    { h2: "A worked example", id: "example" },
    {
      p: "The tool opens with two versions of a short note. The original reads: <em>Dear team, / The meeting is on Monday at 10am. / Please bring the quarterly report. / Thanks, / Sam</em>. In the changed version, Monday became Tuesday, the third line gained <em>and your laptop</em>, and a new line was added. This is the real output:",
    },
    {
      table: {
        head: ["Old", "New", "Change", "Line"],
        rows: [
          ["1", "1", "", "Dear team,"],
          ["2", "", "-", "The meeting is on <del>Monday</del> at 10am."],
          ["3", "", "-", "Please bring the quarterly report."],
          ["", "2", "+", "The meeting is on <ins>Tuesday</ins> at 10am."],
          ["", "3", "+", "Please bring the quarterly report<ins> and your laptop</ins>."],
          ["", "4", "+", "Lunch will be provided."],
          ["4", "5", "", "Thanks,"],
          ["5", "6", "", "Sam"],
        ],
        num: [0, 1],
        note: "Totals: 3 lines added, 2 removed, 3 unchanged; 4 words added, 1 word removed. A slash in the text above marks a line break.",
      },
    },
    {
      p: "The two number columns give each line's position in the original and in the changed text, so you can find it in either document. Unchanged lines have both numbers; removed lines only an old number; added lines only a new one. The word counts cover changed lines that were paired with a line on the other side: <em>Tuesday</em> plus <em>and your laptop</em> make four words added, and <em>Monday</em> is the one word removed. The brand-new line counts as an added line, not as added words.",
    },
    { h2: "How the differences are found", id: "how" },
    {
      p: "The tool uses Eugene Myers' difference algorithm, published in 1986 and still the basis of the diff in Git and most other version control systems. It finds the <strong>shortest edit script</strong>: the smallest number of whole lines that must be removed from the original and added to produce the changed text. Everything else is reported as unchanged.",
    },
    {
      p: "Shortest is not always the same as most natural. If a line moves, a diff cannot say so; it reports the line as removed from its old place and added at its new one. Moving the first line of <em>a, b, c, d</em> to the end gives one removal and one addition, with <em>b, c, d</em> unchanged. When a paragraph is rewritten and reordered, expect a block of removals followed by a block of additions.",
    },
    {
      p: "Word highlighting runs the same algorithm a second time inside each changed line, treating words, spaces and punctuation marks as the units. Within a block of changes, the first removed line is paired with the first added line, the second with the second, and so on. Pairs that are genuinely related produce precise highlights; unrelated pairs simply show most of the line as changed.",
    },
    {
      callout:
        "<strong>Line breaks matter.</strong> The comparison works line by line, so re-wrapping a paragraph at a different width makes every line look changed even if no word was edited. Compare text that has the same line structure, or put each paragraph on one line first.",
    },
    { h2: "Ignoring differences that do not matter", id: "options" },
    {
      table: {
        head: ["Original", "Changed", "Default", "With option"],
        rows: [
          ["Hello World / second line", "hello world / second line", "1 added, 1 removed", "Ignore case: identical"],
          ["total = a + b / &nbsp;&nbsp;return total", "total = a &nbsp;+ &nbsp;b / return total", "2 added, 2 removed", "Ignore whitespace: identical"],
          ["one / two (Windows line breaks)", "one / two (Unix line breaks)", "identical", "-"],
        ],
        note: "A slash marks a line break. Results from the tool's own comparison function.",
      },
    },
    {
      p: "<strong>Ignore case</strong> treats capital and lowercase letters as equal. <strong>Ignore whitespace</strong> treats any run of spaces or tabs as a single space and ignores spaces at the start and end of a line, which hides indentation and alignment changes. Neither option changes what is displayed: where lines are considered equal, the changed version is shown.",
    },
    {
      p: "Windows (CRLF) and Unix (LF) line endings are always treated as the same, because they are invisible and almost never the change you are looking for. If one text ends with a line break and the other does not, the tool says so in a note rather than marking a line as changed.",
    },
    {
      p: "<strong>Hide unchanged lines</strong> collapses long unchanged stretches, keeping three lines of context on each side of every change, the same amount Git shows by default. A marker shows how many lines were hidden.",
    },
    { h2: "Where a text comparison helps", id: "uses" },
    {
      ul: [
        "<strong>Contracts and agreements</strong>: check what the other side changed in a returned draft, especially when tracked changes were not used. For anything you sign, have the final version reviewed properly; a diff shows changes, not their legal effect.",
        "<strong>Essays and articles</strong>: see what an editor altered, or compare your draft against an earlier version.",
        "<strong>Configuration and code</strong>: compare two versions of a settings file to find the line that broke something.",
        "<strong>Data exports</strong>: compare two lists or CSV exports line by line to find new and removed rows. Sorting both lists first gives a cleaner result.",
        "<strong>Copy checks</strong>: confirm that text pasted into a website or document matches the approved version exactly.",
      ],
    },
    {
      p: "The comparison is efficient: two texts of several thousand lines are compared in a fraction of a second, and the time grows with the number of differences rather than the square of the length.",
    },
    {
      callout:
        "<strong>Everything happens in your browser.</strong> Both texts are compared on your own device. Nothing is uploaded, stored or logged, so confidential contracts, code and private documents can be compared safely. Closing the tab discards them.",
    },
  ],
  faq: [
    {
      q: "How do I compare two texts for differences?",
      a: "Paste the original into the left box and the changed version into the right. The differences appear immediately below: removed lines in red with a minus, added lines in green with a plus, and changed words highlighted inside them.",
    },
    {
      q: "Why does a changed line appear twice?",
      a: "A diff describes changes as removals and additions. An edited line is the old line removed and the new line added. With word highlighting on, the exact words that differ are marked in both.",
    },
    {
      q: "Can I ignore differences in capitalization or spacing?",
      a: "Yes. Tick Ignore case to treat capital and lowercase letters as equal, and Ignore whitespace to ignore changes in spacing and indentation. Lines that differ only in those ways are then shown as unchanged.",
    },
    {
      q: "Why is every line marked as changed?",
      a: "Usually because the line breaks differ: one version was re-wrapped at a different width, or one has the whole text on a single line. The comparison is line by line, so give both texts the same line structure.",
    },
    {
      q: "Does it detect moved lines?",
      a: "No. Like Git and most diff tools, it reports a moved line as removed from its old position and added at the new one.",
    },
    {
      q: "What algorithm does the comparison use?",
      a: "The Myers difference algorithm, which finds the smallest set of line removals and additions that turns the original into the changed text. Git uses the same algorithm by default.",
    },
    {
      q: "Can I compare Word documents or PDFs?",
      a: "Not directly. Copy the text out of each document and paste it in. Formatting such as bold or font changes is not compared, only the text itself.",
    },
    {
      q: "Is there a size limit?",
      a: "There is no fixed limit. Texts of several thousand lines compare in a fraction of a second; very large or almost completely different texts take longer.",
    },
    {
      q: "Is my text uploaded anywhere?",
      a: "No. Both texts are compared entirely in your browser and nothing is sent to a server.",
    },
  ],
  related: [
    "text/find-and-replace",
    "text/remove-duplicate-lines",
    "text/text-sorter",
    "text/word-counter",
    "text/remove-extra-spaces",
    "developer/json-formatter",
    "developer/xml-formatter",
    "text/case-converter",
  ],
};

export default content;
