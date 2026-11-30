# JavaScript API

> **Historical.** This describes the old static site, removed 2026-11-30.
> Its pages and `main.js` survive only as parity-test fixtures in
> `tests/legacy-site/`; the build scripts and content packs it mentions are
> gone. For the current site see [../porting-calculators.md](../porting-calculators.md)
> and [../project/tech-stack.md](../project/tech-stack.md).

`assets/js/main.js` is loaded by every page and exposes a small set of globals.
Per-page calculator scripts use these and should not need anything else.

Load order matters: `main.js` is included before the inline script, so the
globals exist by the time the page script runs.

## Currency

The chosen currency persists in `localStorage` and applies across the whole
site.

```js
calchubGetCurrency()        // 'USD', 'INR', ...
calchubSetCurrency('INR')   // sets, persists, fires 'currencychange'
calchubCurrencies           // { USD: { symbol: '$', name: 'US Dollar' }, ... }
```

Supported: USD, EUR, GBP, INR, JPY, AUD, CAD, CHF, CNY, SGD, AED, BRL, ZAR,
MXN, KRW. The initial value is guessed from `navigator.language`.

Changing currency fires a `currencychange` event on `window`. Any page showing
money must listen and recalculate:

```js
window.addEventListener('currencychange', calc);
```

### Currency markup

```html
<!-- Renders the currency picker -->
<div class="currency-picker-wrap">
  <span class="currency-label">Currency</span>
  <div data-currency-picker></div>
</div>

<!-- Any element with this attribute has its text replaced by the symbol -->
<span data-currency-symbol>$</span>
```

## Number formatting

```js
fmtNum(1234567.891, 2)   // '1,234,567.89'  grouped per the active currency locale
fmtMoney(1234567)        // '$1,234,567'    symbol + grouped number
fmtCompact(1234567)      // '$1.23M'        short form for axis labels
fmtRupee(1234567)        // '₹12,34,567'    always rupees, Indian grouping
```

`fmtNum` and `fmtMoney` take an optional decimal count, defaulting to 0.
Indian currency uses lakh/crore grouping; everything else uses thousands.

## Copy to clipboard

```js
calchubCopy(text, buttonElement)
```

Copies the text and briefly flashes the button label to confirm. Falls back to
a hidden textarea and `execCommand` where the async clipboard API is
unavailable.

## Charts

Both draw to a `<canvas>`, handle high-DPI scaling and size themselves to the
parent element. Call them again on `resize`.

### Donut

```js
drawDonut(canvas, [
  { value: invested, color: '#5367ff' },
  { value: returns,  color: '#00b386' },
], { centerLabel: 'optional' });
```

Used for the invested-versus-returns split on every investment calculator.
Wrap the canvas in `<div class="chart-wrap">`.

### Gauge

```js
drawGauge(canvas, bmi, [
  { from: 10,   to: 18.5, label: 'Under',  color: '#93C5FD' },
  { from: 18.5, to: 25,   label: 'Normal', color: '#10B981' },
  { from: 25,   to: 30,   label: 'Over',   color: '#F59E0B' },
  { from: 30,   to: 40,   label: 'Obese',  color: '#EF4444' },
], { valueLabel: bmi.toFixed(1) });
```

A banded horizontal scale with a marker at the current value, used for BMI and
body fat. Wrap the canvas in `<div class="gauge-wrap">`.

Each band needs both `from` and `to`; the axis runs from the first band's
`from` to the last band's `to`. A final `to` of `Infinity` or `null` is allowed
and the axis is extended by a sensible amount instead. Options: `valueLabel`
sets the text under the marker, `maxWidth` caps the drawing width (default 360).

## Mode tabs

The segmented control used for SIP / Lumpsum and similar either-or modes.

```html
<div class="mode-tabs" role="tablist" aria-label="Investment mode"
     data-mode-tabs="sip" id="modeTabs">
  <button class="mode-tab" role="tab" data-mode="sip">SIP</button>
  <button class="mode-tab" role="tab" data-mode="lumpsum">Lumpsum</button>
</div>

<!-- Shown only in the listed modes; space-separated -->
<div class="form-group" data-show-for="sip">...</div>
<div class="form-group" data-show-for="lumpsum">...</div>

<!-- Text swapped per mode -->
<span data-label-for='{"sip":"Monthly amount","lumpsum":"Total amount"}'>Monthly amount</span>
```

```js
calchubModeTabs(document.getElementById('modeTabs'), function (mode) {
  currentMode = mode;
  calc();
});
```

`data-mode-tabs` names the default. The callback fires immediately on setup and
again on every change. Arrow keys move between tabs. Show/hide and label
swapping are applied automatically within the enclosing `.calc-layout`.

Run `node tools/validate-tabs.js` after changing any of this; it catches the
common failure where the markup and the script disagree about mode names.

## Sliders paired with inputs

```html
<div class="input-wrap"><input type="number" id="amount" value="10000"></div>
<div class="slider-wrap">
  <input type="range" class="slider" min="500" max="500000" step="500"
         value="10000" data-sync="amount">
</div>
<div class="slider-bounds"><span>500</span><span>500K</span></div>
```

`data-sync` holds the id of the number input. Moving either updates the other
and fires an `input` event on the number field, so a single listener on that
field is enough. The slider's filled track is painted automatically.

## Enhanced form controls

Applied automatically on DOM ready:

- **`<select>`** becomes a searchable custom dropdown. Opt out with
  `data-no-enhance`.
- **`<input type="date">` and `datetime-local`** become a custom calendar
  picker, for consistent rendering across browsers. Opt out the same way.

Because these replace the native control, read values from the original
element as normal; the enhancement keeps it in sync.

## Other shared behaviour

- `[data-year]` is filled with the current year, used in the footer.
- Mobile navigation toggle.
- Active-page highlighting in the header and footer.
- Homepage search with autosuggest, built by indexing the `.calc-card` elements
  on the page; it needs no manual index.

## A complete page script

```js
<script src="../assets/js/main.js"></script>
<script>
(function () {
  var $a = document.getElementById('amount'),
      $r = document.getElementById('rate'),
      $y = document.getElementById('years');
  var $fv = document.getElementById('fv'),
      $chart = document.getElementById('chart');

  function calc() {
    var P = +$a.value || 0, annual = +$r.value || 0, years = +$y.value || 0;
    var fv = P * Math.pow(1 + annual / 100, years);

    $fv.textContent = fmtMoney(Math.round(fv));
    drawDonut($chart, [
      { value: P, color: '#5367ff' },
      { value: Math.max(fv - P, 0), color: '#00b386' },
    ]);
  }

  [$a, $r, $y].forEach(function (e) { e.addEventListener('input', calc); });
  window.addEventListener('resize', calc);
  window.addEventListener('currencychange', calc);
  calc();
})();
</script>
```

Conventions in that script worth copying: wrap in an IIFE to avoid globals, use
`+value || 0` so an empty field is zero rather than `NaN`, call `calc()` once at
the end so the page is never blank, and always listen for `resize` and
`currencychange`.
