# Porting a calculator to Next.js

How each static tool page becomes a React client component in the Next.js
app. The two finished examples to copy are
`src/calculators/financial/loan-calculator.tsx` and
`src/calculators/financial/investment-calculator.tsx`, with their tests in
`tests/parity/financial.test.tsx`.

## What already exists

| Path | What |
| --- | --- |
| `src/app/<id>/page.tsx` | Route file, generated. Do not edit |
| `src/content/<id>.ts` | Article, FAQ, metadata, `h1`, `intro`. Converted from the packs |
| `src/calculators/<id>.tsx` | The calculator. Starts as a `// PLACEHOLDER` file |
| `src/site/tools.ts` | Registry: name, short title, card description, icon |
| `tools/migrate/legacy-map.json` | Old file -> new id, e.g. `financial/emi-calculator.html` -> `financial/loan-calculator` |
| `src/components/controls.tsx` | `SliderField`, `Select`, `ModeTabs`, `CurrencyPicker`, `CurrencySymbol`, `Money`, `CopyButton`, `copyText` |
| `src/components/date-input.tsx` | `DateInput` (date and date-time picker) |
| `src/components/charts.tsx` | `Donut`, `Gauge` |
| `src/lib/format.ts` | `fmtNum`, `fmtMoney(n, symbol)`, `fmtCompact(n, symbol)`, `num(v)` |
| `src/lib/currency.tsx` | `useCurrency()` gives `{ code, symbol }` |
| `src/formulas/` | Shared maths (loan, investment). Add a file per topic |
| `tests/parity/harness.tsx` | `expectParity()` |

## The steps

1. Read the old page in `tests/legacy-site/`: the markup inside
   `<div class="calc-layout">` and the inline `<script>` at the bottom. Read
   any helpers it calls in `tests/legacy-site/assets/js/main.js`. (New tools
   with no old page skip this and the parity test.)
2. Put the maths in `src/formulas/<topic>.ts` as plain functions with no DOM
   or React. Port it exactly, including odd edge cases, `|| 0` fallbacks and
   rounding. The article-figure rule (CLAUDE.md) depends on the component and
   the figure scripts sharing these functions. Text and string tools can keep
   small pure helpers in `src/formulas/` too, or in the component file if
   they are trivial.
3. Replace the placeholder in `src/calculators/<id>.tsx` with a
   `"use client"` component, default export, no props. Keep the same markup
   structure and class names so `globals.css` applies, and **keep every
   input and output element id** so the parity test can address both pages
   with the same selectors.
4. Hold input values as strings in state (`useState("10")`) and convert with
   `num()`; compute during render. No `useEffect` for derived values. Use
   effects only for timers, clipboard, `localStorage` and other browser APIs,
   and guard anything that touches `window` so pre-rendering works.
5. Write the parity test in `tests/parity/<group>.test.tsx` (see below).
6. Check: `npx tsc --noEmit --incremental false` and
   `npx vitest run tests/parity/<group>.test.tsx`.

## Shareable links and embeds (optional)

- **Shareable result link:** call `useShareInputs({ name: { value, set } })`
  from `src/lib/share-inputs.ts` after the `useState` lines. Choices take
  `options`; booleans use `flag(value, set)`. Use raw setters for linked
  fields so a link does not trigger recalculation (see the mortgage).
- **Embed:** add the id and a measured height to `src/site/embeds.ts` and a
  route at `src/app/embed/<id>/page.tsx` (copy an existing one). Mark long
  extras that should stay on the full page with the `embed-hide` class.

## Parity tests

```ts
expectParity({
  legacy: "financial/emi-calculator.html",   // the old file
  Component: LoanCalculator,
  outputs: ["emi-value", "total-value"],      // ids or CSS selectors
  cases: [{ steps: [{ set: "amount", value: "25000" }, { click: '[data-mode="lumpsum"]' }] }],
});
```

- `set` writes a value and fires input/change on both sides; it works for
  number and text inputs, textareas, the hidden `<select>` inside `Select`
  and the hidden input inside `DateInput`.
- `click` takes `react: "<selector>"` when the new side uses a different
  selector (renamed mode tabs).
- Cover a grid of realistic values plus edge cases: empty fields, zero,
  very large, decimals, every mode and every select option that changes the
  maths.
- **Every case sets every input it depends on.** Defaults may differ between
  old and new (US/UK-scale money defaults), so never rely on them.
- The old page runs in its own JSDOM with `main.js`, so currency is USD and
  the symbol is `$` on both sides.

Tools whose output is random (password, PIN, UUID, random name, quotes),
time-dependent (clocks, timers, "today") or visual (QR code, colour picker
preview) cannot be compared value for value. Test what is deterministic
(length, character set, format, a fixed input's conversion), use
`vi.useFakeTimers()` / `vi.setSystemTime()` where the old script reads the
clock, and say in your report which outputs were not compared and why.

## US/UK wording

The site targets US, UK and European readers and uses US spelling. While
porting, change Indian or dated terms in **labels and UI text** only:

| Old | New |
| --- | --- |
| EMI | Monthly payment |
| Tenure | Loan term |
| Lumpsum | Lump sum |
| SIP | Monthly investment / monthly contribution |
| Corpus | Savings / pot |
| FD / RD | CD / savings |
| lakh, crore | not used |

British spellings in UI text (colour, optimise) become US (color, optimize).
Money defaults may change to US/UK scale (for example a car loan of $25,000
rather than 800,000); formulas and non-money defaults do not change.
Update the tool's `h1` and `intro` in its `src/content/<id>.ts` if they use
an old term. Leave the article body alone; it is rewritten separately.

## Do not

- Promise "runs in your browser", "never uploaded" or "nothing is sent"
  for a tool that sends the visitor's input to a server. Mark such a tool
  `usesServer: true` in `src/site/tools.ts`; `tests/browser-claims.test.ts`
  lists every promise to reword, including its category text. Update the
  privacy policy before it goes live.
- Use `alert()`, `confirm()` or `prompt()`, ever. Show messages in the page
  with `<Notice>` or `useFlash()` from `src/components/notice.tsx`; for
  invalid input, show a notice and disable the action button (see
  `src/calculators/generators/random-number.tsx`). `tests/no-native-dialogs.test.ts`
  fails the build if a dialog call appears.
- Change behaviour or fix a maths bug silently. If the old script is wrong,
  port it as is and report it.
- Edit shared files: `src/components/*`, `src/lib/*`, `src/site/*`,
  `src/app/globals.css`, `tests/parity/harness.tsx`, `tests/setup.ts`,
  route files, or another group's files. If you need a shared change (a new
  CSS class, a control prop, a registry wording change), describe it in
  your report instead.
- Run `next build` (several ports run in parallel and share `.next/`).
- Use `dangerouslySetInnerHTML` on user input, except where the tool's job
  is rendering HTML (Markdown preview); say so in the report.
- Commit.
