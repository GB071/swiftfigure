# Style guide

## Numeric accuracy

**Every number published on a page must match what that page's calculator
computes.** This is the single most important rule on the site. A calculator
whose article contradicts its own output has destroyed the only thing it was
selling.

The process:

1. Write the formula in the calculator.
2. Verify it against a closed form or an independent implementation.
3. Generate every table and worked-example figure from that same verified
   formula with a throwaway Node script.
4. Paste the output into the content pack. Never type a plausible number.

Errors this caught during the initial build, all of which had been written as
confident statements:

- An amortisation table claiming interest was "a little over half" of an early
  EMI when it was about three-quarters.
- Step-up SIP maturity figures roughly 15% too high.
- Retirement "cost of delay" figures wrong in four of five rows.
- Several rounding drifts of a few units in compound-interest tables.

If a figure cannot be verified, do not publish it. Describe the relationship
qualitatively instead.

### Rounding and formatting

- Round currency to whole units in prose and tables.
- Use the number grouping of the context: Indian lakh/crore for rupee examples,
  thousands elsewhere. `fmtNum` handles this at runtime.
- Percentages to one decimal unless the extra digit matters.
- State assumptions under any table: rate, compounding frequency, tenure.

## Typography

The site uses **plain ASCII punctuation**. Characters that read as
machine-generated are replaced:

| Replace | With |
| --- | --- |
| Em dash | ` - ` |
| En dash | `-` |
| Unicode minus | `-` |
| Ellipsis | `...` |
| Curly quotes | `'` and `"` |
| Prose arrows | `to` |

Run `node tools/clean-chars.js .` after any content change, or
`--check` to preview.

### What is deliberately kept

Genuine notation is not an AI tell and stays: multiplication and division
signs, degree, approximately-equal, superscripts and subscripts, pi, square
root, plus-minus, currency symbols. Functional UI icons in buttons (refresh,
swap, backspace) also stay. Where an arrow was purely decorative, it is drawn
in CSS with borders rather than typed as a glyph.

### One important caveat

`clean-chars.js` skips `tools/*.js` on purpose. Those files contain the
replacement tables and regex character classes built from the very characters
being replaced, and sweeping them corrupts the code. A character class of
en dash and em dash was rewritten into a class of two ASCII hyphens once,
silently changing behaviour. Their comments are cleaned by hand, and the regex
classes in `build-content.js` are now written as Unicode escape sequences
rather than literal characters, so they cannot be matched at all.

## Writing

### Voice

Plain, specific, and willing to say when something does not matter. The reader
came for an answer, not for reassurance.

- **Lead with the answer.** "A deficit of about 500 calories a day gives roughly
  0.5 kg a week" beats three sentences of preamble.
- **Prefer concrete numbers to adjectives.** "Around 43% more units" rather
  than "significantly more".
- **Say when a thing is not worth doing.** The keyword density page states that
  density has not been a ranking factor for a decade. Honesty about the tool's
  limits is more useful than promotion of it.
- **No hype.** Nothing is revolutionary, game-changing or the ultimate guide.
- **Design tokens** live in `src/app/globals.css` `:root`; colors come from the logo (see `brand/README.md`). Font: Geist. Icons: Lucide, assigned per tool in `src/site/tools.ts` (`icon`) and rendered by `src/components/tool-icon.tsx`.
- **No browser dialogs**: use `<Notice>` / `useFlash()` from `src/components/notice.tsx`.
- **US spelling** throughout: analyze, optimize, color, behavior (decided 2026-11-30). Older pages may still have British spellings until they are converted.

### Structure

- Sentences average 15-20 words. Vary the length; uniformly short sentences
  read as condescending.
- Paragraphs of two to four sentences. Screens are tiring.
- One idea per section, with a heading that says what the idea is.
- Front-load each section so a scanner who reads only first sentences still
  gets the argument.

### Headings

Sentence case, descriptive rather than clever:

- Good: "Why average speed is not the average of speeds"
- Bad: "The speed conundrum"

A heading that states the conclusion is more useful than one that poses a
riddle.

### Callouts

Two kinds, and they should be rare enough to mean something:

- **Plain callout** for a genuine insight, a counter-intuitive consequence, or a
  practical shortcut.
- **Warning callout** (`warn: true`) for something that will actually cost the
  reader money, data or a legal problem. A warning on every page trains people
  to ignore warnings.

### FAQs

Real questions, in the words people use. Answers of two to four sentences that
stand alone, because a search engine may show one without the rest of the page.
Do not use them to restate the article; answer the thing that is genuinely
still unclear after reading it.

## Responsible content

Some categories carry real-world consequences, and the pages say so plainly:

- **Health pages** carry an explicit "general information, not medical advice"
  note pointing at a clinician.
- **Tax and financial pages** state that rules change with each budget and
  differ by country, and that the figures reflect what the calculator
  implements at the time of writing.
- **Security pages** are precise about what a tool does and does not do:
  hashing is not encryption, Base64 is not secrecy, a JWT decoder does not
  verify anything, and a standard random generator is unfit for passwords.
- **Tools processing user input** state that everything runs in the browser and
  nothing is uploaded, because that is both true and the reason to prefer them.
- **Legal caveats** where relevant: scraped email addresses, fabricated
  countdown timers, trademark clearance on business names.

These are not disclaimers bolted on to limit liability. They are the honest
answer to what a reader should do next, and they are part of why the pages are
worth reading.

## Accessibility

- One `<h1>` per page, headings in order, no skipped levels.
- Numeric table columns marked on both `th` and `td`.
- Colour is never the only signal; there is always a label or an icon.
- Body text meets WCAG AA contrast at 4.5:1.
- Decorative glyphs are `aria-hidden`, and the current sidebar page uses
  `aria-current="page"`.
- Mode tabs use `role="tablist"` with `aria-selected` and arrow-key navigation.
