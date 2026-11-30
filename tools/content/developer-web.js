/**
 * Content pack: front-end developer tools (colour, minification, assets, meta).
 */

const related = {
  color:  { href: '../developer/color-picker.html', icon: '🎨', title: 'Color Picker', color: 'purple' },
  hexrgb: { href: '../developer/hex-rgb.html', icon: '🔴', title: 'HEX to RGB', color: 'pink' },
  css:    { href: '../developer/css-minifier.html', icon: '💅', title: 'CSS Minifier', color: 'blue' },
  js:     { href: '../developer/js-minifier.html', icon: '📦', title: 'JS Minifier', color: '' },
  img64:  { href: '../developer/image-base64.html', icon: '🖼️', title: 'Image to Base64', color: 'orange' },
  meta:   { href: '../developer/meta-tag-generator.html', icon: '🏷️', title: 'Meta Tags', color: '' },
  json:   { href: '../developer/json-formatter.html', icon: '{}', title: 'JSON Formatter', color: '' },
  b64:    { href: '../security/base64.html', icon: '🔤', title: 'Base64', color: 'orange' },
  regex:  { href: '../developer/regex-tester.html', icon: '⚡', title: 'Regex Tester', color: 'purple' },
  serp:   { href: '../seo/serp-preview.html', icon: '🔍', title: 'SERP Preview', color: 'blue' },
  mtitle: { href: '../seo/meta-title.html', icon: '📐', title: 'Meta Title', color: 'purple' },
  mdesc:  { href: '../seo/meta-description.html', icon: '📋', title: 'Meta Description', color: '' },
  qr:     { href: '../generators/qr-code.html', icon: '⬛', title: 'QR Code', color: 'blue' },
};
const R = (...k) => k.map((x) => related[x]);

const LOCAL = '<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored.';

module.exports = {
  categoryId: 'developer',
  categoryName: 'Developer Tools',
  appCategory: 'DeveloperApplication',

  pages: [

    /* ================================================== COLOR PICKER ===== */
    {
      file: 'developer/color-picker.html',
      name: 'Color Picker',
      title: 'Color Picker - HEX, RGB, HSL &amp; CSS Variables | CalcHub',
      ogTitle: 'Color Picker - HEX, RGB, HSL &amp; CSS',
      description: 'Free visual colour picker with HEX, RGB, HSL and CSS variable output. Pick any colour and copy the code in the format you need.',
      keywords: 'color picker, colour picker, hex color picker, RGB picker, HSL color, CSS color, color code',
      features: 'Visual saturation and hue selection, HEX, RGB, HSL and CSS variable output',
      howto: [
        { name: 'Pick a hue', text: 'Drag the hue slider to choose the base colour.' },
        { name: 'Choose saturation and brightness', text: 'Click anywhere in the square to refine it.' },
        { name: 'Copy the code', text: 'Copy the value in HEX, RGB, HSL or CSS variable form.' },
      ],
      body: [
        { h2: 'Colour on the web', id: 'what' },
        { lead: 'Every colour on a screen is a mixture of red, green and blue light. The various notations - HEX, RGB, HSL - are just different ways of writing the same mixture, and every one of them converts losslessly into the others.' },
        { p: 'Which you use is a question of what you are doing. HEX is compact and universal. RGB maps directly onto how the screen works. HSL is the one you can reason about intuitively, which makes it far better for building a colour system.' },

        { takeaways: [
          'HEX, RGB and HSL are interchangeable notations for the same colour.',
          'HSL is the easiest to adjust by hand - change lightness to get a tint or shade.',
          'Contrast ratio, not colour choice, determines accessibility.',
          'Aim for 4.5:1 contrast for body text and 3:1 for large text.',
          'Never use colour alone to convey information.',
        ] },

        { h2: 'The notations compared', id: 'notations' },
        { table: {
          head: ['Format', 'Example', 'Strength', 'Weakness'],
          rows: [
            ['HEX', '#6366F1', 'Compact, universally supported', 'Impossible to read by eye'],
            ['RGB', 'rgb(99 102 241)', 'Maps to how screens work', 'Hard to adjust intuitively'],
            ['RGBA', 'rgb(99 102 241 / 0.5)', 'Adds transparency', 'Same'],
            ['HSL', 'hsl(239 84% 67%)', 'Intuitive to adjust', 'Perceptually uneven'],
            ['HWB', 'hwb(239 39% 5%)', 'Natural for tints and shades', 'Less familiar'],
            ['OKLCH', 'oklch(62% 0.21 275)', 'Perceptually uniform', 'Newer browser support'],
          ],
          note: 'OKLCH is worth knowing about: unlike HSL, equal changes in its lightness value look like equal changes to the eye, which makes generating a balanced palette far easier.',
        } },

        { h2: 'Understanding HSL', id: 'hsl' },
        { ul: [
          '<strong>Hue (0-360°)</strong> is the position on the colour wheel. 0 is red, 120 green, 240 blue.',
          '<strong>Saturation (0-100%)</strong> is intensity. 0% is grey; 100% is fully vivid.',
          '<strong>Lightness (0-100%)</strong> runs from black at 0% through the pure hue at 50% to white at 100%.',
        ] },
        { p: 'This structure is why HSL is so useful in practice. To create a hover state, lower the lightness by ten points. To create a muted variant, lower the saturation. To find a complementary colour, add 180 to the hue. None of those operations is remotely intuitive in HEX.' },
        { callout: '<strong>Building a palette from one colour.</strong> Take your brand hue and generate a scale by varying lightness - 95% for a faint background, 90% for a soft border, 50% for the base, 40% for hover, 25% for text on a light background. Keeping hue and saturation roughly constant produces a family that visibly belongs together.' },

        { h2: 'Colour and accessibility', id: 'accessibility' },
        { p: 'The Web Content Accessibility Guidelines define minimum contrast ratios between text and its background. These are not stylistic preferences - they are what makes text legible for people with low vision, and in bright sunlight for everyone.' },
        { table: {
          head: ['Content', 'WCAG AA', 'WCAG AAA'],
          rows: [
            ['Body text', '4.5:1', '7:1'],
            ['Large text (18pt+, or 14pt bold)', '3:1', '4.5:1'],
            ['UI components and graphics', '3:1', '-'],
            ['Decorative elements', 'No requirement', '-'],
          ],
          note: 'Contrast ratios run from 1:1 (identical) to 21:1 (black on white). Most brand colours fail AA as text on white without darkening.',
        } },
        { callout: '<strong>Light grey text is the most common accessibility failure on the web.</strong> #999999 on white gives a ratio of about 2.85:1, well below the 4.5:1 minimum. It looks elegant to a designer with good eyesight on a calibrated monitor, and it is genuinely hard to read for a substantial number of people.', warn: true },

        { h2: 'Colour blindness', id: 'colour-blindness' },
        { p: 'Around 8% of men and 0.5% of women have some form of colour vision deficiency. The most common forms affect red-green discrimination.' },
        { ul: [
          '<strong>Never use colour alone</strong> to convey meaning. Add an icon, a label, a pattern or a shape.',
          '<strong>Red and green are the worst pairing</strong> - precisely the one used for success and error states everywhere.',
          '<strong>Blue and orange</strong> is a far safer high-contrast pairing.',
          '<strong>Vary lightness as well as hue</strong> so a greyscale version remains distinguishable.',
          '<strong>Test by viewing your design in greyscale,</strong> which is a quick and surprisingly effective check.',
        ] },

        { h2: 'CSS custom properties', id: 'css-vars' },
        { p: 'Defining colours as CSS variables makes theming and maintenance far easier than scattering hex codes through a stylesheet:' },
        { formula: ':root {<br>&nbsp;&nbsp;--brand: #6366F1;<br>&nbsp;&nbsp;--brand-hover: #4F46E5;<br>&nbsp;&nbsp;--text: #1C1917;<br>}<br><br>.button { background: var(--brand); }' },
        { p: 'Because custom properties cascade, a dark theme becomes a matter of redefining the variables inside a media query or under a data attribute, rather than rewriting every rule.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is the difference between HEX, RGB and HSL?', a: 'They are three notations for the same colour. HEX is a compact six-digit form, RGB states the red, green and blue components directly, and HSL uses hue, saturation and lightness. All convert losslessly between one another.' },
        { q: 'Which colour format should I use in CSS?', a: 'HEX is fine for fixed values and is universally understood. HSL is better when you need to generate variations, because adjusting lightness or saturation is straightforward. OKLCH is worth adopting for new work, since it is perceptually uniform.' },
        { q: 'How do I create a lighter or darker version of a colour?', a: 'Convert to HSL and change the lightness value. Raising it produces a tint, lowering it a shade, and keeping hue and saturation constant means the result still visibly belongs to the same family.' },
        { q: 'What contrast ratio do I need for accessibility?', a: 'WCAG AA requires 4.5:1 for body text and 3:1 for large text or UI components. AAA requires 7:1 for body text. Most brand colours fail AA as text on white without being darkened first.' },
        { q: 'Why is light grey text a problem?', a: 'Because it usually fails contrast requirements. #999999 on white gives about 2.85:1, well below the 4.5:1 minimum. It looks refined on a designer\'s calibrated monitor and is genuinely difficult to read for many people and in bright light.' },
        { q: 'How do I make colours work for colour-blind users?', a: 'Never rely on colour alone to convey meaning - add an icon, label or pattern. Avoid red-green as the only distinction, since that is the most common deficiency. Vary lightness as well as hue, and check your design in greyscale.' },
        { q: 'What are CSS custom properties for colours?', a: 'Variables defined once, typically on :root, and referenced throughout the stylesheet with var(). They make maintenance and theming far easier, since a dark theme becomes a matter of redefining the variables rather than rewriting every rule.' },
        { q: 'What is OKLCH and should I use it?', a: 'A newer colour space that is perceptually uniform, meaning equal numeric changes look like equal visual changes. HSL does not have this property, which is why an HSL palette can look unevenly weighted. OKLCH is well supported in current browsers and makes generating balanced scales much easier.' },
      ],
      related: R('hexrgb', 'css', 'meta', 'img64', 'js', 'json', 'qr', 'regex'),
    },

    /* ================================================== HEX RGB ========== */
    {
      file: 'developer/hex-rgb.html',
      name: 'HEX to RGB Converter',
      title: 'HEX to RGB Converter - With HSL Output | CalcHub',
      ogTitle: 'HEX to RGB Converter - With HSL',
      description: 'Free HEX to RGB converter that works both ways and shows HSL too. Convert colour codes instantly with a live preview swatch.',
      keywords: 'hex to rgb, rgb to hex, color converter, hex color code, RGB values, HSL converter, color code converter',
      features: 'Two-way HEX and RGB conversion, HSL output, live preview',
      howto: [
        { name: 'Enter a colour', text: 'Type a HEX code or RGB values.' },
        { name: 'Read the conversions', text: 'The other formats update instantly, with a preview swatch.' },
        { name: 'Copy what you need', text: 'Each format can be copied directly.' },
      ],
      body: [
        { h2: 'How HEX and RGB relate', id: 'what' },
        { lead: 'A HEX colour code is simply RGB values written in hexadecimal. #FF5733 means red 255, green 87, blue 51 - the same three numbers, in base 16 instead of base 10.' },
        { formula: '#FF5733<br>&nbsp;&nbsp;FF = 255 (red)<br>&nbsp;&nbsp;57 = 87 (green)<br>&nbsp;&nbsp;33 = 51 (blue)<br><br>rgb(255, 87, 51)' },
        { p: 'Hexadecimal is used because two hex digits express exactly the range 0-255 in a fixed width, which makes a colour a tidy six characters rather than a variable-length list of numbers.' },

        { takeaways: [
          'Each pair of hex digits is one colour channel, 00 to FF (0 to 255).',
          'Three-digit shorthand doubles each digit: #F53 means #FF5533.',
          'Eight digits adds an alpha channel: #FF5733CC.',
          'Hex is case-insensitive - #ff5733 and #FF5733 are identical.',
          'HSL is derived from the same RGB values and is often easier to adjust.',
        ] },

        { h2: 'Converting by hand', id: 'manual' },
        { h3: 'HEX to RGB' },
        { ol: [
          'Split the six digits into three pairs.',
          'Convert each pair from hexadecimal to decimal.',
          'For a pair, multiply the first digit by 16 and add the second.',
        ] },
        { p: 'For FF: F is 15, so 15 × 16 + 15 = 255. For 57: 5 × 16 + 7 = 87. For 33: 3 × 16 + 3 = 51.' },
        { h3: 'RGB to HEX' },
        { ol: [
          'Divide each value by 16; the quotient is the first digit and the remainder the second.',
          'Convert values 10-15 to the letters A-F.',
          'Pad single digits with a leading zero.',
        ] },
        { table: {
          head: ['Hex digit', 'Decimal', 'Hex digit', 'Decimal'],
          num: [1, 3],
          rows: [
            ['0-9', 'Same', 'C', '12'],
            ['A', '10', 'D', '13'],
            ['B', '11', 'E', '14'],
            ['', '', 'F', '15'],
          ],
        } },

        { h2: 'Shorthand and alpha', id: 'variants' },
        { table: {
          head: ['Form', 'Example', 'Means'],
          rows: [
            ['6 digits', '#FF5733', 'Standard RGB'],
            ['3 digits', '#F53', 'Shorthand - each digit doubled, so #FF5533'],
            ['8 digits', '#FF5733CC', 'RGB plus alpha, CC being 80% opaque'],
            ['4 digits', '#F53C', 'Shorthand with alpha'],
          ],
          note: 'Three-digit shorthand can only express 4,096 colours rather than 16.7 million, since each channel is limited to 16 values. It is a convenience for round numbers like #FFF or #333, not a general shortcut.',
        } },

        { h2: 'Common colour values', id: 'common' },
        { table: {
          head: ['Colour', 'HEX', 'RGB', 'HSL'],
          rows: [
            ['White', '#FFFFFF', 'rgb(255, 255, 255)', 'hsl(0, 0%, 100%)'],
            ['Black', '#000000', 'rgb(0, 0, 0)', 'hsl(0, 0%, 0%)'],
            ['Red', '#FF0000', 'rgb(255, 0, 0)', 'hsl(0, 100%, 50%)'],
            ['Green', '#00FF00', 'rgb(0, 255, 0)', 'hsl(120, 100%, 50%)'],
            ['Blue', '#0000FF', 'rgb(0, 0, 255)', 'hsl(240, 100%, 50%)'],
            ['Yellow', '#FFFF00', 'rgb(255, 255, 0)', 'hsl(60, 100%, 50%)'],
            ['Cyan', '#00FFFF', 'rgb(0, 255, 255)', 'hsl(180, 100%, 50%)'],
            ['Magenta', '#FF00FF', 'rgb(255, 0, 255)', 'hsl(300, 100%, 50%)'],
            ['Mid grey', '#808080', 'rgb(128, 128, 128)', 'hsl(0, 0%, 50%)'],
          ],
          note: 'A colour is a shade of grey precisely when all three channels are equal, which is why every grey has 0% saturation in HSL.',
        } },

        { h2: 'Why 16.7 million colours', id: 'gamut' },
        { p: 'Each channel has 256 possible values, so the total is 256³ = 16,777,216. This is "24-bit true colour", eight bits per channel, and it comfortably exceeds the number of distinct colours the human eye can discriminate in most viewing conditions.' },
        { p: 'Modern displays increasingly support wider gamuts and deeper bit depths - 10 bits per channel gives over a billion values - which is why CSS added colour functions such as <code>color(display-p3 ...)</code> that can address colours outside the traditional sRGB range.' },

        { h2: 'Alpha and opacity', id: 'alpha' },
        { table: {
          head: ['Opacity', 'Hex alpha', 'Decimal'],
          num: [0, 2],
          rows: [
            ['100%', 'FF', '1.0'],
            ['75%', 'BF', '0.75'],
            ['50%', '80', '0.5'],
            ['25%', '40', '0.25'],
            ['10%', '1A', '0.1'],
            ['0%', '00', '0.0'],
          ],
        } },
        { callout: '<strong>Alpha is not the same as the opacity property.</strong> An alpha channel on a colour affects only that colour - a semi-transparent background with fully opaque text on top. The CSS <code>opacity</code> property applies to the whole element including its contents, so the text fades too. The distinction matters more often than people expect.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How do I convert HEX to RGB?', a: 'Split the six digits into three pairs and convert each from hexadecimal to decimal. For a pair, multiply the first digit by 16 and add the second, treating A to F as 10 to 15. So FF becomes 255 and 57 becomes 87.' },
        { q: 'What does a HEX colour code represent?', a: 'The red, green and blue channel values written in hexadecimal. #FF5733 means red 255, green 87, blue 51. Two hex digits express the full 0 to 255 range in a fixed width, which is why the format is exactly six characters.' },
        { q: 'What is three-digit HEX shorthand?', a: 'A shortened form where each digit is doubled, so #F53 means #FF5533. It can only express 4,096 colours rather than 16.7 million, so it is a convenience for round values like #FFF or #333 rather than a general shortcut.' },
        { q: 'What does an 8-digit HEX code mean?', a: 'The first six digits are the RGB colour and the last two are the alpha channel controlling opacity. FF is fully opaque, 80 is about 50 percent, and 00 is fully transparent.' },
        { q: 'Is HEX case-sensitive?', a: 'No. #FF5733 and #ff5733 are identical. Uppercase is the more common convention in design tools, lowercase in many codebases. Pick one and be consistent within a project.' },
        { q: 'Why are there 16.7 million colours?', a: 'Because each of the three channels has 256 possible values, and 256 cubed is 16,777,216. This is 24-bit true colour, which exceeds what the human eye can distinguish in most viewing conditions.' },
        { q: 'How do I know if a colour is grey?', a: 'All three channels are equal - #808080, #333333, #CCCCCC. In HSL this shows as 0 percent saturation, since there is no colour information at all, only lightness.' },
        { q: 'What is the difference between alpha and the CSS opacity property?', a: 'An alpha channel affects only the colour it belongs to, so a semi-transparent background can carry fully opaque text. The opacity property applies to the entire element including its contents, fading the text as well.' },
      ],
      related: R('color', 'css', 'img64', 'meta', 'js', 'json', 'regex', 'qr'),
    },

    /* ================================================== CSS MINIFIER ===== */
    {
      file: 'developer/css-minifier.html',
      name: 'CSS Minifier',
      title: 'CSS Minifier &amp; Beautifier - Compress Stylesheets | CalcHub',
      ogTitle: 'CSS Minifier &amp; Beautifier',
      description: 'Free CSS minifier and beautifier. Strip comments and whitespace for production, or reformat minified CSS for readability, in your browser.',
      keywords: 'CSS minifier, minify CSS, CSS compressor, CSS beautifier, format CSS, optimize CSS',
      features: 'Minification and beautification, comment stripping, size comparison',
      howto: [
        { name: 'Paste your CSS', text: 'Drop in the stylesheet you want to process.' },
        { name: 'Choose minify or beautify', text: 'Compress for production, or expand for readability.' },
        { name: 'Copy the result', text: 'The processed CSS is ready to use.' },
      ],
      body: [
        { h2: 'What minification does', id: 'what' },
        { lead: 'Minifying CSS removes everything a browser does not need: comments, indentation, line breaks, the space after a colon, the final semicolon in a block. The result is functionally identical and considerably smaller.' },
        { p: 'Typical savings are 20-40% before compression. That is worth having, though as the section on gzip below explains, the benefit is smaller than the raw numbers suggest once transport compression is in play.' },

        { takeaways: [
          'Minification removes whitespace and comments without changing behaviour.',
          'Expect 20-40% size reduction before compression.',
          'Gzip and Brotli already compress whitespace well, so the incremental gain is modest.',
          'The bigger win is usually removing unused CSS, not compressing what you ship.',
          'Always keep the readable source; minified CSS is a build output.',
        ] },

        { h2: 'What gets removed', id: 'operations' },
        { table: {
          head: ['Operation', 'Before', 'After'],
          rows: [
            ['Strip comments', '/* header styles */', '(removed)'],
            ['Remove whitespace', 'color: red;', 'color:red'],
            ['Remove the last semicolon', '{color:red;}', '{color:red}'],
            ['Collapse line breaks', 'Multiple lines', 'One line'],
            ['Shorten hex colours', '#FFFFFF', '#FFF'],
            ['Trim zero units', '0px', '0'],
            ['Drop leading zeros', '0.5em', '.5em'],
          ],
          note: 'More aggressive minifiers also merge duplicate selectors and reorder properties. This tool performs the safe transformations only.',
        } },

        { h2: 'Minification versus compression', id: 'gzip' },
        { p: 'This is the part most people misjudge. Gzip and Brotli are extremely good at compressing repetitive text, and whitespace is about as repetitive as text gets. So minification and compression overlap substantially.' },
        { table: {
          head: ['State', 'Typical size', 'Saving versus original'],
          rows: [
            ['Original CSS', '100 KB', '-'],
            ['Minified', '~70 KB', '30%'],
            ['Original + gzip', '~20 KB', '80%'],
            ['Minified + gzip', '~17 KB', '83%'],
            ['Minified + Brotli', '~15 KB', '85%'],
          ],
          note: 'Illustrative figures. Minification on top of gzip typically adds only a few percentage points - worth doing, but not the dramatic win the standalone numbers imply.',
        } },
        { callout: '<strong>The bigger opportunity is usually unused CSS.</strong> Most sites ship a great deal of CSS that no page actually uses, particularly when a large framework is included wholesale. Removing unused rules routinely cuts a stylesheet by 80-90%, which dwarfs anything minification achieves. Tools that analyse your actual markup and strip what is never matched are where the real savings are.' },

        { h2: 'Why CSS size matters for performance', id: 'performance' },
        { ul: [
          '<strong>CSS is render-blocking.</strong> The browser will not paint until it has parsed the stylesheets in the head, so every kilobyte delays first paint directly.',
          '<strong>It delays Largest Contentful Paint,</strong> which is a Core Web Vital and a ranking factor.',
          '<strong>Parse time scales with size,</strong> and matters disproportionately on low-end mobile devices.',
          '<strong>Unused CSS still costs</strong> download, parse and memory even though it never matches anything.',
        ] },

        { h2: 'A sensible CSS delivery strategy', id: 'strategy' },
        { ol: [
          '<strong>Remove unused CSS</strong> first - the largest single win by a wide margin.',
          '<strong>Minify</strong> as part of the build, never by hand.',
          '<strong>Enable Brotli</strong> on the server, falling back to gzip.',
          '<strong>Inline critical CSS</strong> for above-the-fold content and load the rest asynchronously.',
          '<strong>Split by route</strong> so a page loads only the CSS it needs.',
          '<strong>Set long cache headers</strong> with a content hash in the filename.',
          '<strong>Preload the main stylesheet</strong> so the browser discovers it immediately.',
        ] },

        { h2: 'Keep the readable source', id: 'workflow' },
        { callout: '<strong>Minified CSS is a build artefact, not source code.</strong> Never edit it by hand and never commit it as the only copy. Keep your readable stylesheet in version control and generate the minified version during the build, so diffs stay reviewable and the next developer is not confronted with a single 70-kilobyte line.', warn: true },
        { p: 'If you only have a minified file - inherited from an old project, say - beautifying it restores readable formatting. It cannot restore the comments, which are gone permanently.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What does minifying CSS do?', a: 'It removes everything the browser does not need - comments, indentation, line breaks, spaces around colons and braces, and the final semicolon in each block. The stylesheet behaves identically and is typically 20 to 40 percent smaller.' },
        { q: 'How much does minification actually save?', a: 'Around 20 to 40 percent of raw size, but only a few extra percentage points once gzip or Brotli compression is applied, because those algorithms already compress whitespace very effectively. It is worth doing, but it is not the dominant factor.' },
        { q: 'Is minified CSS slower to parse?', a: 'No, slightly faster if anything, since there is less text to read. The browser does not care about formatting - the parser treats whitespace as a separator and discards it either way.' },
        { q: 'Should I minify CSS by hand?', a: 'No. Minification belongs in your build process, run automatically on every deployment. Keep the readable source in version control so diffs stay reviewable, and treat the minified file as a generated artefact.' },
        { q: 'Can I recover the original CSS from a minified file?', a: 'You can restore the formatting by beautifying it, which makes it readable again. You cannot recover the comments - those are removed permanently, which is another reason to keep the original source.' },
        { q: 'What gives a bigger performance win than minification?', a: 'Removing unused CSS, by a wide margin. Most sites ship rules no page ever matches, especially when a full framework is included. Stripping what is genuinely unused routinely cuts a stylesheet by 80 to 90 percent.' },
        { q: 'Why does CSS size affect page speed so much?', a: 'Because CSS is render-blocking - the browser will not paint anything until it has parsed the stylesheets in the head. Every kilobyte directly delays first paint and Largest Contentful Paint, which is a Core Web Vital.' },
        { q: 'What is critical CSS?', a: 'The minimum set of rules needed to render what is visible without scrolling. Inlining it in the head lets the browser paint immediately while the full stylesheet loads asynchronously, which improves perceived speed considerably.' },
      ],
      related: R('js', 'color', 'hexrgb', 'meta', 'json', 'img64', 'regex', 'serp'),
    },

    /* ================================================== JS MINIFIER ====== */
    {
      file: 'developer/js-minifier.html',
      name: 'JavaScript Minifier',
      title: 'JavaScript Minifier &amp; Beautifier - Compress JS | CalcHub',
      ogTitle: 'JavaScript Minifier &amp; Beautifier',
      description: 'Free JavaScript minifier and beautifier. Strip comments and whitespace for production, or reformat minified JS, entirely in your browser.',
      keywords: 'JavaScript minifier, minify JS, JS compressor, JavaScript beautifier, format JavaScript, uglify',
      features: 'Minification and beautification, comment stripping, size comparison',
      howto: [
        { name: 'Paste your JavaScript', text: 'Drop in the code you want to process.' },
        { name: 'Choose minify or beautify', text: 'Compress for production, or expand minified code for reading.' },
        { name: 'Copy the result', text: 'The processed code is ready to use.' },
      ],
      body: [
        { h2: 'What JavaScript minification does', id: 'what' },
        { lead: 'Minifying JavaScript removes comments and unnecessary whitespace, and - in full-featured minifiers - renames local variables to single letters. The code behaves identically and can be dramatically smaller.' },
        { p: 'JavaScript benefits from minification more than CSS does, because identifier renaming has no CSS equivalent. A descriptive local variable name appearing fifty times becomes a single character fifty times.' },

        { takeaways: [
          'Minification strips comments and whitespace; full minifiers also rename local variables.',
          'Typical savings are 30-60% before compression.',
          'JavaScript is the most expensive asset on a page - it must be parsed and executed, not just painted.',
          'Source maps let you debug minified code as if it were the original.',
          'This tool performs safe whitespace and comment removal, not identifier renaming.',
        ] },

        { h2: 'What a minifier does', id: 'operations' },
        { table: {
          head: ['Operation', 'Before', 'After', 'Done here?'],
          rows: [
            ['Remove comments', '// explanation', '(removed)', 'Yes'],
            ['Remove whitespace', 'let x = 1;', 'let x=1', 'Yes'],
            ['Collapse line breaks', 'Multiple lines', 'Fewer lines', 'Yes'],
            ['Rename local variables', 'let userCount', 'let a', 'No'],
            ['Remove dead code', 'if (false) { ... }', '(removed)', 'No'],
            ['Inline single-use constants', 'const x = 5; use(x)', 'use(5)', 'No'],
            ['Tree shaking', 'Unused exports', '(removed)', 'No'],
          ],
          note: 'Identifier renaming and dead code elimination require full parsing and scope analysis. Use a build-time tool such as Terser or esbuild for production.',
        } },
        { callout: '<strong>This tool does the safe transformations only.</strong> Removing whitespace and comments cannot change behaviour. Renaming variables and eliminating dead code require understanding scope, and a naive implementation will break code that uses <code>eval</code>, <code>with</code>, or reflection on function names. For production builds, use a real minifier in your pipeline.' },

        { h2: 'Why JavaScript size matters more than other assets', id: 'cost' },
        { p: 'A kilobyte of JavaScript is more expensive than a kilobyte of any other resource, because it is not merely downloaded - it must be parsed, compiled and executed on the main thread.' },
        { table: {
          head: ['Asset', 'Download', 'Parse', 'Execute', 'Blocks rendering?'],
          rows: [
            ['Image', 'Yes', 'Decode', 'No', 'No'],
            ['CSS', 'Yes', 'Yes', 'No', 'Yes'],
            ['JavaScript', 'Yes', 'Yes', 'Yes', 'Yes, unless deferred'],
          ],
          note: 'On a mid-range phone, parsing and executing JavaScript can take several times longer than downloading it. This is why bundle size matters disproportionately on mobile.',
        } },

        { h2: 'Source maps', id: 'source-maps' },
        { p: 'A source map is a file linking minified code back to the original, so browser developer tools can show you readable source, correct line numbers and original variable names while you debug production code.' },
        { ul: [
          '<strong>Generate them in your build,</strong> which every modern bundler does by default.',
          '<strong>Reference them</strong> with a <code>//# sourceMappingURL=</code> comment at the end of the file.',
          '<strong>Decide deliberately whether to deploy them publicly.</strong> Public maps make debugging easy for you and also expose your original source to anyone.',
          '<strong>A common compromise</strong> is uploading maps to your error tracking service without serving them from the site.',
        ] },
        { callout: '<strong>Without a source map, a production stack trace is close to useless.</strong> "TypeError at a.js:1:4823" tells you almost nothing. Error tracking services accept uploaded source maps and translate stack traces automatically, which is worth setting up before you need it rather than after.' },

        { h2: 'Reducing bundle size properly', id: 'strategy' },
        { ol: [
          '<strong>Audit your dependencies.</strong> A single convenience library can outweigh all of your own code.',
          '<strong>Enable tree shaking</strong> and import only what you use, not whole namespaces.',
          '<strong>Code-split by route</strong> so a visitor downloads only what the current page needs.',
          '<strong>Lazy-load anything below the fold</strong> or behind an interaction.',
          '<strong>Prefer modern syntax</strong> and avoid shipping transpiled code with polyfills to browsers that do not need them.',
          '<strong>Minify and compress</strong> as the last step, not the first.',
          '<strong>Measure with a bundle analyser</strong> - the largest contributors are frequently not the ones you expect.',
        ] },

        { h2: 'Beautifying minified code', id: 'beautify' },
        { p: 'Beautifying restores formatting to minified JavaScript, which is useful for reading a third-party library or investigating something in production. It restores structure, not information:' },
        { ul: [
          '<strong>Indentation and line breaks</strong> come back.',
          '<strong>Comments do not.</strong> They were removed permanently.',
          '<strong>Original variable names do not</strong> if the code was renamed - <code>a</code>, <code>b</code>, <code>c</code> is what you get.',
          '<strong>Module structure</strong> is generally unrecoverable after bundling.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What does minifying JavaScript do?', a: 'It removes comments and unnecessary whitespace, and in full-featured minifiers renames local variables to single characters. The code behaves identically and is typically 30 to 60 percent smaller before compression.' },
        { q: 'Does this tool rename variables?', a: 'No. It performs the safe transformations - whitespace and comment removal - which cannot change behaviour. Renaming requires full scope analysis and can break code using eval or reflection. Use Terser or esbuild in your build pipeline for production.' },
        { q: 'Does minification change how my code behaves?', a: 'It should not. Whitespace and comment removal is entirely safe. More aggressive transformations such as renaming and dead code elimination are safe in almost all cases, but can break code that inspects function names or uses eval.' },
        { q: 'What is a source map?', a: 'A file linking minified code back to the original source, so browser developer tools show readable code, correct line numbers and original variable names while debugging. Without one, a production stack trace pointing to line 1 column 4823 tells you almost nothing.' },
        { q: 'Should I deploy source maps publicly?', a: 'It is a trade-off. Public maps make debugging production issues straightforward and also expose your original source to anyone who looks. A common compromise is uploading maps to your error tracking service without serving them from the site.' },
        { q: 'Why does JavaScript size matter more than image size?', a: 'Because JavaScript must be parsed, compiled and executed on the main thread, not merely downloaded and decoded. On a mid-range phone, processing can take several times longer than downloading, which is why bundle size hurts mobile performance disproportionately.' },
        { q: 'What reduces bundle size more than minification?', a: 'Auditing dependencies and code splitting. A single convenience library can outweigh all your own code, and shipping every route\'s JavaScript to every visitor is far more costly than any amount of whitespace. Use a bundle analyser - the biggest contributors are rarely the expected ones.' },
        { q: 'Can I recover the original code from minified JavaScript?', a: 'Only partially. Beautifying restores indentation and line breaks, but comments are gone permanently and renamed variables stay as single letters. Module structure is generally unrecoverable after bundling.' },
      ],
      related: R('css', 'json', 'regex', 'color', 'meta', 'img64', 'hexrgb', 'b64'),
    },

    /* ================================================== IMAGE BASE64 ===== */
    {
      file: 'developer/image-base64.html',
      name: 'Image to Base64 Converter',
      title: 'Image to Base64 Converter - Data URLs | CalcHub',
      ogTitle: 'Image to Base64 Converter - Data URLs',
      description: 'Free image to Base64 converter. Drop an image to get a data URL for CSS or HTML, or decode a data URL back to an image, in your browser.',
      keywords: 'image to base64, base64 image, data URL generator, base64 to image, embed image CSS, data URI',
      features: 'Drag-and-drop encoding, data URL output, decoding back to an image',
      howto: [
        { name: 'Drop or select an image', text: 'Any common image format works.' },
        { name: 'Copy the data URL', text: 'The Base64 data URL is generated immediately.' },
        { name: 'Paste it into your code', text: 'Use it as a CSS background or an img src.' },
      ],
      body: [
        { h2: 'What is a data URL?', id: 'what' },
        { lead: 'A data URL embeds a file directly inside a document rather than referencing it by address. Instead of pointing at <code>logo.png</code>, you include the image itself as Base64 text within the HTML or CSS.' },
        { formula: 'data:[&lt;mediatype&gt;][;base64],&lt;data&gt;<br><br>data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...' },
        { p: 'The benefit is one fewer HTTP request. The cost is a 33% size increase, no independent caching, and a larger render-blocking document. Whether that trade is worth it depends almost entirely on the size of the image.' },

        { takeaways: [
          'Base64 encoding makes a file about 33% larger.',
          'Data URLs save an HTTP request but cannot be cached separately.',
          'Only worth it for very small images - a few kilobytes at most.',
          'Inline SVG is almost always better than a Base64-encoded SVG.',
          'Never inline large images; it delays rendering of the whole document.',
        ] },

        { h2: 'When to inline and when not to', id: 'when' },
        { table: {
          head: ['Image', 'Typical size', 'Inline?', 'Why'],
          rows: [
            ['Tiny icon', 'Under 1 KB', 'Yes', 'Request overhead exceeds the file'],
            ['Small logo', '1-5 KB', 'Maybe', 'Depends how often it changes'],
            ['UI sprite', '5-20 KB', 'Rarely', 'Better cached separately'],
            ['Photograph', '50 KB+', 'No', 'Blocks rendering, cannot be cached'],
            ['Hero image', '200 KB+', 'Never', 'Seriously damages performance'],
            ['SVG icon', 'Any', 'Inline as SVG', 'Smaller than Base64 and styleable with CSS'],
          ],
        } },
        { callout: '<strong>For SVG, skip Base64 entirely.</strong> An SVG is already text, so Base64-encoding it makes it 33% larger for no benefit. Inline the SVG markup directly instead - it is smaller, and you can then style it with CSS and animate it, which a Base64 data URL makes impossible.' },

        { h2: 'The caching problem', id: 'caching' },
        { p: 'This is the argument that settles most cases. A referenced image is a separate resource with its own cache entry: downloaded once, reused across every page for as long as the cache header allows.' },
        { p: 'An inlined image has no separate identity. It is part of the stylesheet or the HTML document, so:' },
        { ul: [
          'It is re-downloaded whenever that document changes, even though the image did not.',
          'It cannot be served from a CDN edge independently.',
          'It inflates every HTML response if inlined in markup rather than CSS.',
          'Changing one inlined image invalidates the cache for the whole stylesheet.',
        ] },
        { callout: '<strong>HTTP/2 weakened the main argument for inlining.</strong> The original case rested on request overhead, which was significant when browsers opened a limited number of connections per host. HTTP/2 multiplexes many requests over one connection, making an extra request far cheaper - while the caching penalty of inlining remains exactly the same.' },

        { h2: 'Using data URLs in code', id: 'usage' },
        { h3: 'In CSS' },
        { formula: '.icon {<br>&nbsp;&nbsp;background-image: url("data:image/png;base64,iVBOR...");<br>}' },
        { h3: 'In HTML' },
        { formula: '&lt;img src="data:image/png;base64,iVBOR..." alt="Description"&gt;' },
        { p: 'Both work in every browser. Note that data URLs in CSS are affected by Content Security Policy - a strict <code>img-src</code> directive may need <code>data:</code> added explicitly.' },

        { h2: 'Image format selection', id: 'formats' },
        { table: {
          head: ['Format', 'Best for', 'Transparency', 'Notes'],
          rows: [
            ['SVG', 'Icons, logos, line art', 'Yes', 'Scales infinitely; inline it directly'],
            ['PNG', 'Screenshots, sharp edges, transparency', 'Yes', 'Lossless and often large'],
            ['JPEG', 'Photographs', 'No', 'Lossy; adjust quality to taste'],
            ['WebP', 'Almost everything', 'Yes', 'Roughly 25-35% smaller than JPEG'],
            ['AVIF', 'Photographs', 'Yes', 'Smaller still; slower to encode'],
          ],
          note: 'Optimise the image before encoding. Base64 preserves whatever you give it, so encoding an unoptimised 500 KB PNG produces 665 KB of text.',
        } },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a Base64 data URL?', a: 'A way of embedding a file directly in a document rather than linking to it. The image is encoded as Base64 text and included inline, so the browser does not need a separate request to fetch it.' },
        { q: 'How much larger does Base64 make an image?', a: 'About 33 percent, because three bytes of binary data become four text characters. A 30 KB image becomes roughly 40 KB of Base64 text.' },
        { q: 'When should I use a data URL?', a: 'Only for very small images - typically under a few kilobytes - where the overhead of a separate request outweighs the size penalty. For anything larger, a referenced file that can be cached independently is better.' },
        { q: 'Should I Base64-encode SVG files?', a: 'No. SVG is already text, so Base64 makes it 33 percent larger for no benefit. Inline the SVG markup directly instead - it is smaller and can be styled and animated with CSS, which a data URL prevents.' },
        { q: 'Why is caching a problem with data URLs?', a: 'Because an inlined image has no separate cache entry. It is part of the stylesheet or HTML, so it is re-downloaded whenever that file changes, cannot be served independently from a CDN, and changing one image invalidates the cache for the whole document.' },
        { q: 'Did HTTP/2 change the case for inlining?', a: 'Yes, substantially. The original argument rested on request overhead, which was significant when browsers limited connections per host. HTTP/2 multiplexes many requests over one connection, making an extra request much cheaper, while the caching penalty of inlining is unchanged.' },
        { q: 'Do data URLs work in every browser?', a: 'Yes, in both CSS backgrounds and img elements. One thing to watch is Content Security Policy - a strict img-src directive may need data: added explicitly for inline images to load.' },
        { q: 'Are my images uploaded when I convert them?', a: 'No. Encoding happens entirely in your browser using the FileReader API. The image never leaves your device.' },
      ],
      related: R('b64', 'css', 'color', 'hexrgb', 'js', 'meta', 'qr', 'json'),
    },

    /* ================================================== META TAGS ======== */
    {
      file: 'developer/meta-tag-generator.html',
      name: 'Meta Tag Generator',
      title: 'Meta Tag Generator - SEO, Open Graph &amp; Twitter | CalcHub',
      ogTitle: 'Meta Tag Generator - SEO &amp; Social',
      description: 'Free meta tag generator for SEO, Open Graph and Twitter Cards. Fill in your page details and copy complete, correct head markup.',
      keywords: 'meta tag generator, open graph tags, twitter card generator, SEO meta tags, og tags, social meta tags',
      features: 'SEO, Open Graph and Twitter Card tags, copy-ready head markup',
      howto: [
        { name: 'Enter your page details', text: 'Title, description, URL and image.' },
        { name: 'Review the generated tags', text: 'SEO, Open Graph and Twitter Card markup is produced together.' },
        { name: 'Paste into your head', text: 'Copy the block into the head section of your page.' },
      ],
      body: [
        { h2: 'What meta tags do', id: 'what' },
        { lead: 'Meta tags sit in the head of an HTML document and describe the page to machines rather than to visitors. Search engines use them to build result snippets; social platforms use them to build link previews; browsers use some of them to control rendering behaviour.' },
        { p: 'They do not directly determine your ranking - content and links do that - but they heavily influence whether someone clicks your result once it appears, which is the part you actually control.' },

        { takeaways: [
          'Title and description shape the search snippet and drive click-through rate.',
          'Open Graph tags control how links look on Facebook, LinkedIn, WhatsApp and Slack.',
          'Twitter Card tags fall back to Open Graph if omitted.',
          'A canonical URL is essential wherever the same content is reachable at more than one address.',
          'The meta keywords tag has been ignored by search engines for many years.',
        ] },

        { h2: 'Essential SEO tags', id: 'seo' },
        { table: {
          head: ['Tag', 'Purpose', 'Guidance'],
          rows: [
            ['title', 'The clickable headline in search results', '50-60 characters; unique per page'],
            ['meta description', 'The snippet beneath the title', '150-160 characters; write it as ad copy'],
            ['link canonical', 'Names the preferred URL for this content', 'Essential when duplicates exist'],
            ['meta robots', 'Controls indexing and following', 'Only needed to deviate from the default'],
            ['meta viewport', 'Mobile rendering', 'Required on every page'],
            ['html lang', 'Declares the language', 'Helps search engines and screen readers'],
          ],
          note: 'The meta keywords tag is obsolete. Google confirmed it ignores the tag entirely, and it has no effect on ranking anywhere that matters.',
        } },
        { callout: '<strong>The description is not a ranking factor, but it is a click factor.</strong> Google frequently rewrites descriptions to match the query, but a well-written one is used as-is more often than a poor one, and it is the only sales copy you get in the results page. Write it for a human deciding whether to click.' },

        { h2: 'Open Graph tags', id: 'open-graph' },
        { p: 'Open Graph was created by Facebook and is now the de facto standard used by LinkedIn, WhatsApp, Slack, Discord, Signal and most messaging apps.' },
        { table: {
          head: ['Property', 'Required?', 'Notes'],
          rows: [
            ['og:title', 'Yes', 'Can differ from the SEO title'],
            ['og:description', 'Yes', 'Two to four lines is usually shown'],
            ['og:image', 'Yes', 'Absolute URL; 1200×630 is the safe size'],
            ['og:url', 'Yes', 'The canonical absolute URL'],
            ['og:type', 'Yes', 'website, article, product and others'],
            ['og:site_name', 'Recommended', 'Your site or brand name'],
            ['og:locale', 'Optional', 'For example en_GB'],
            ['article:published_time', 'For articles', 'ISO 8601 format'],
          ],
        } },
        { callout: '<strong>og:image must be an absolute URL.</strong> A relative path such as /images/share.png will simply not work - crawlers fetch the image independently and have no page context to resolve it against. Always include the full scheme and domain. This is the single most common Open Graph mistake.', warn: true },

        { h2: 'Twitter Card tags', id: 'twitter' },
        { table: {
          head: ['Tag', 'Purpose'],
          rows: [
            ['twitter:card', 'summary or summary_large_image'],
            ['twitter:title', 'Falls back to og:title if omitted'],
            ['twitter:description', 'Falls back to og:description'],
            ['twitter:image', 'Falls back to og:image'],
            ['twitter:site', 'The publisher account handle'],
            ['twitter:creator', 'The author account handle'],
          ],
          note: 'Because Twitter falls back to Open Graph for title, description and image, the only tag you genuinely need to add is twitter:card to select the large image layout.',
        } },

        { h2: 'Image dimensions for social previews', id: 'images' },
        { table: {
          head: ['Platform', 'Recommended size', 'Aspect ratio'],
          rows: [
            ['Open Graph (general)', '1200 × 630', '1.91:1'],
            ['Twitter large image', '1200 × 628', '1.91:1'],
            ['Twitter summary', '600 × 600', '1:1'],
            ['LinkedIn', '1200 × 627', '1.91:1'],
            ['WhatsApp', '400 × 400 minimum', '1:1 preferred'],
          ],
          note: 'One 1200×630 image serves every platform adequately. Keep any text well inside the centre, since different platforms crop the edges differently.',
        } },

        { h2: 'Common mistakes', id: 'mistakes' },
        { ul: [
          '<strong>Relative image URLs</strong> in og:image - the most frequent failure by a wide margin.',
          '<strong>The same title and description on every page,</strong> which wastes the snippet entirely.',
          '<strong>Descriptions that are truncated</strong> because they run well past 160 characters.',
          '<strong>Missing canonical tags</strong> on sites where the same content is reachable with and without trailing slashes or query parameters.',
          '<strong>A stale cached preview.</strong> Platforms cache aggressively; use their debugging tools to force a refresh after changing tags.',
          '<strong>Leaving a noindex tag in place</strong> after a staging site goes live - an error that can remove an entire site from search.',
        ] },
        { callout: '<strong>Always validate with the platform\'s own debugger</strong> after changing tags. Facebook, LinkedIn and Twitter all provide tools that show exactly what they see and let you clear their cache. Guessing whether a preview will render correctly is a poor use of time when checking takes thirty seconds.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What meta tags do I actually need?', a: 'A unique title, a meta description, a viewport tag, a canonical link, and Open Graph tags for title, description, image, URL and type. Adding twitter:card gives you the large image layout on Twitter. Everything else is situational.' },
        { q: 'Does the meta keywords tag still matter?', a: 'No. Google confirmed years ago that it ignores the tag entirely, and no major search engine uses it for ranking. It is a relic of early search engines and can be safely omitted.' },
        { q: 'Do meta descriptions affect rankings?', a: 'Not directly. They influence click-through rate, which matters a great deal in practice. Google often rewrites descriptions to match the query, but a well-written one is used as-is more often, and it is the only sales copy you get on the results page.' },
        { q: 'What is Open Graph?', a: 'A protocol created by Facebook for controlling how a link looks when shared. It has become the de facto standard, used by LinkedIn, WhatsApp, Slack, Discord and most messaging apps, so a single set of og tags covers nearly every platform.' },
        { q: 'Why is my social preview image not showing?', a: 'Most often because og:image uses a relative path. Crawlers fetch the image independently with no page context, so it must be an absolute URL including scheme and domain. The other common cause is a cached preview from before you added the tag.' },
        { q: 'What size should my Open Graph image be?', a: '1200 by 630 pixels, a 1.91:1 ratio, which works well across Facebook, LinkedIn and Twitter. Keep any text well inside the centre, because different platforms crop the edges differently.' },
        { q: 'Do I need both Open Graph and Twitter Card tags?', a: 'Not really. Twitter falls back to Open Graph for title, description and image, so the only tag worth adding separately is twitter:card to choose the large image layout. Duplicating the rest achieves nothing.' },
        { q: 'What is a canonical tag and when do I need one?', a: 'It names the preferred URL for a piece of content, which matters whenever the same page is reachable at several addresses - with and without a trailing slash, with tracking parameters, or across http and https. Without it, search engines may split ranking signals across the duplicates.' },
        { q: 'How do I refresh a cached social preview?', a: 'Use the platform\'s own debugging tool. Facebook, LinkedIn and Twitter each provide one that shows exactly what they see and lets you force a re-scrape. Simply updating the tags is not enough, because previews are cached aggressively.' },
      ],
      related: R('mtitle', 'mdesc', 'serp', 'json', 'css', 'color', 'img64', 'js'),
    },
  ],
};
