/**
 * Content pack: text tools.
 * All of these run entirely in the browser, which is a genuine selling point
 * worth stating on every page - nothing typed here is transmitted anywhere.
 */

const related = {
  word:   { href: '../text/word-counter.html', icon: '🔤', title: 'Word Counter', color: '' },
  char:   { href: '../text/character-counter.html', icon: '🔡', title: 'Character Counter', color: 'blue' },
  sent:   { href: '../text/sentence-counter.html', icon: '📝', title: 'Sentence Counter', color: 'purple' },
  case:   { href: '../text/case-converter.html', icon: 'Aa', title: 'Case Converter', color: 'orange' },
  title:  { href: '../text/title-case.html', icon: 'Tt', title: 'Title Case', color: 'pink' },
  slug:   { href: '../text/slug-generator.html', icon: '🔗', title: 'Slug Generator', color: '' },
  rev:    { href: '../text/reverse-text.html', icon: '🔄', title: 'Reverse Text', color: 'purple' },
  spaces: { href: '../text/remove-extra-spaces.html', icon: '␣', title: 'Remove Spaces', color: 'blue' },
  lorem:  { href: '../text/lorem-ipsum.html', icon: '📄', title: 'Lorem Ipsum', color: 'orange' },
  emails: { href: '../text/extract-emails.html', icon: '📧', title: 'Extract Emails', color: 'pink' },
  urls:   { href: '../text/extract-urls.html', icon: '🌐', title: 'Extract URLs', color: 'blue' },
  html:   { href: '../text/html-text.html', icon: '⟨⟩', title: 'HTML to Text', color: '' },
  md:     { href: '../text/markdown-html.html', icon: '⬇️', title: 'Markdown to HTML', color: 'purple' },
  kd:     { href: '../seo/keyword-density.html', icon: '🔍', title: 'Keyword Density', color: 'orange' },
  meta:   { href: '../seo/meta-description.html', icon: '📋', title: 'Meta Description', color: '' },
  regex:  { href: '../developer/regex-tester.html', icon: '⚡', title: 'Regex Tester', color: 'purple' },
};
const R = (...k) => k.map((x) => related[x]);

const PRIVACY = '<strong>Everything happens in your browser.</strong> Your text is processed entirely on your own device using JavaScript. Nothing is uploaded, stored or logged, which means you can safely paste confidential drafts, client work or personal notes. Closing the tab discards everything.';

module.exports = {
  categoryId: 'text',
  categoryName: 'Text Tools',
  appCategory: 'UtilitiesApplication',

  pages: [

    /* ================================================== WORD COUNTER ===== */
    {
      file: 'text/word-counter.html',
      name: 'Word Counter',
      title: 'Word Counter - Words, Characters &amp; Reading Time | CalcHub',
      ogTitle: 'Word Counter - Words, Characters &amp; Reading Time',
      description: 'Free online word counter. Count words, characters, sentences and paragraphs, with estimated reading and speaking time, entirely in your browser.',
      keywords: 'word counter, count words, word count tool, character count, reading time calculator, essay word counter',
      features: 'Live word and character count, sentences, paragraphs, reading and speaking time',
      howto: [
        { name: 'Paste or type your text', text: 'Enter text into the box; counting begins immediately.' },
        { name: 'Read the statistics', text: 'Words, characters, sentences, paragraphs and reading time all update as you type.' },
      ],
      body: [
        { h2: 'What this word counter does', id: 'what' },
        { lead: 'Paste any text and this tool counts words, characters, sentences and paragraphs live as you type, and estimates how long the piece takes to read aloud or silently. There is no button to press and no limit on length.' },
        { p: 'Word count matters more than writers would like. Essays have limits, articles have targets, meta descriptions get truncated, and speeches have to fit a slot. Knowing the number as you write is considerably more useful than discovering it afterwards.' },

        { takeaways: [
          'A word is counted as any sequence of characters separated by whitespace.',
          'Average silent reading speed is around 200-250 words per minute.',
          'Speaking pace is much slower - roughly 130-150 words per minute.',
          'Different tools can disagree slightly on hyphenated and numeric tokens.',
          'Nothing you paste leaves your browser.',
        ] },

        { h2: 'How words are counted', id: 'method' },
        { p: 'The text is trimmed and split on any run of whitespace - spaces, tabs and line breaks. Each resulting non-empty token counts as one word. This is the same convention used by most word processors, so the result should closely match Word or Google Docs.' },
        { p: 'Small differences between tools are normal, and they come down to edge cases:' },
        { table: {
          head: ['Text', 'Counted here as', 'Why'],
          num: [1],
          rows: [
            ['well-known', '1 word', 'No whitespace inside the hyphen'],
            ['New York', '2 words', 'Separated by a space'],
            ['don\'t', '1 word', 'The apostrophe does not split it'],
            ['1,250', '1 word', 'Numbers count as words'],
            ['-', '1 word', 'A standalone symbol is a token'],
            ['a  b (double space)', '2 words', 'Runs of whitespace collapse'],
          ],
        } },

        { h2: 'Reading and speaking time', id: 'timing' },
        { p: 'Reading time is an estimate based on average pace. Actual speed varies enormously with the difficulty of the material and the reader.' },
        { table: {
          head: ['Word count', 'Silent reading (~225 wpm)', 'Speaking aloud (~140 wpm)', 'Typical use'],
          num: [0],
          rows: [
            ['100', '~26 seconds', '~43 seconds', 'A short paragraph'],
            ['300', '~1.3 minutes', '~2.1 minutes', 'A blog intro or news brief'],
            ['500', '~2.2 minutes', '~3.6 minutes', 'A short article'],
            ['1,000', '~4.4 minutes', '~7.1 minutes', 'A standard blog post'],
            ['2,000', '~8.9 minutes', '~14.3 minutes', 'A long-form article'],
            ['5,000', '~22 minutes', '~36 minutes', 'A short paper'],
            ['10,000', '~44 minutes', '~71 minutes', 'A dissertation chapter'],
          ],
          note: 'Technical or unfamiliar material can halve reading speed. Presentation pace is usually slower still, since you pause, breathe and respond to the room.',
        } },
        { callout: '<strong>Rehearsing a talk?</strong> Plan on roughly 130 words per minute, not 140 or more. A 10-minute slot is about 1,300 words of script - and almost everyone writes too much the first time.' },

        { h2: 'Common word count targets', id: 'targets' },
        { table: {
          head: ['Format', 'Typical length', 'Note'],
          rows: [
            ['Tweet / X post', '280 characters', 'Counted in characters, not words'],
            ['Meta description', '150-160 characters', 'Google truncates beyond roughly this'],
            ['LinkedIn post', '1,300 characters', 'Truncated with a "see more" link earlier'],
            ['Blog post', '800-2,000 words', 'Longer pieces tend to rank better'],
            ['News article', '400-800 words', ''],
            ['University essay', '1,500-5,000 words', 'Usually with a strict limit'],
            ['Cover letter', '250-400 words', 'One page maximum'],
            ['Conference talk', '130 words per minute', 'Script length for a given slot'],
          ],
        } },

        { h2: 'Writing to a word limit', id: 'limits' },
        { ul: [
          '<strong>Check whether references count.</strong> Many academic limits exclude the bibliography, and some exclude footnotes and appendices too.',
          '<strong>Most limits allow a 10% margin either way,</strong> but confirm rather than assume - some are enforced strictly.',
          '<strong>Cut adverbs and qualifiers first.</strong> "Very", "quite", "really" and "in order to" are almost always removable.',
          '<strong>Combine sentences</strong> that share a subject rather than deleting whole points.',
          '<strong>Write long, then cut.</strong> Editing down almost always produces better prose than padding up.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How does this tool count words?', a: 'It trims the text and splits it on any run of whitespace - spaces, tabs or line breaks - then counts the non-empty tokens. This matches the convention used by most word processors, so results should closely track Word or Google Docs.' },
        { q: 'Is a hyphenated word counted as one word or two?', a: 'One. "Well-known" contains no whitespace, so it counts as a single word. Most word processors do the same, though a few tools split on hyphens, which is why counts occasionally differ slightly between applications.' },
        { q: 'How is reading time calculated?', a: 'By dividing the word count by an average silent reading speed of about 225 words per minute. Speaking time uses a slower rate of around 140 words per minute. Both are estimates - technical material reads considerably more slowly.' },
        { q: 'How many words should I write for a talk?', a: 'Roughly 130 words per minute of speaking time, so a 10-minute slot is about 1,300 words of script. Most people write far too much the first time, then have to rush or cut on stage.' },
        { q: 'Is there a limit on how much text I can paste?', a: 'No practical limit. The tool runs in your browser, so the only constraint is your device\'s memory. Very large documents of hundreds of thousands of words may feel slightly slow to update as you type.' },
        { q: 'Is my text stored or uploaded anywhere?', a: 'No. All processing happens locally in your browser using JavaScript. Nothing is sent to a server, logged or saved, so it is safe for confidential drafts and client work. Closing the tab discards everything.' },
        { q: 'Why does my word count differ from Microsoft Word?', a: 'Usually because of edge cases such as hyphenated compounds, numbers, standalone symbols or text in headers, footnotes and text boxes. Differences are normally a fraction of a percent and rarely matter for a word limit.' },
        { q: 'Do word limits usually include references?', a: 'It varies. Many academic institutions exclude the bibliography, and some also exclude footnotes, tables and appendices. Always check the specific guidance rather than assuming, since the difference can be several hundred words.' },
      ],
      related: R('char', 'sent', 'case', 'kd', 'spaces', 'title', 'lorem', 'meta'),
    },

    /* ================================================== CHARACTER ======== */
    {
      file: 'text/character-counter.html',
      name: 'Character Counter',
      title: 'Character Counter - With &amp; Without Spaces | CalcHub',
      ogTitle: 'Character Counter - With &amp; Without Spaces',
      description: 'Free character counter with live limits for tweets, SMS, meta titles and descriptions. Counts with and without spaces, right in your browser.',
      keywords: 'character counter, count characters, character limit checker, tweet counter, SMS character count, letter counter',
      features: 'Characters with and without spaces, live platform limit indicators',
      howto: [
        { name: 'Paste or type your text', text: 'The count updates instantly as you type.' },
        { name: 'Check the limits', text: 'Indicators show how you stand against common platform character limits.' },
      ],
      body: [
        { h2: 'Why character counts matter', id: 'what' },
        { lead: 'Character limits are everywhere, and unlike word counts they are usually enforced absolutely. A meta description one character too long gets truncated in search results; an SMS one character over silently becomes two messages and costs twice as much.' },
        { p: 'This counter shows characters both with and without spaces, and flags the common platform limits as you type.' },

        { takeaways: [
          'Spaces are characters and count towards nearly every limit.',
          'SMS uses 160 characters, dropping to 70 if any non-GSM character is present.',
          'A single emoji can consume two or more characters of a limit.',
          'Google truncates search snippets by pixel width, not strictly by character count.',
          'URLs are often shortened to a fixed length regardless of their actual length.',
        ] },

        { h2: 'Common character limits', id: 'limits' },
        { table: {
          head: ['Where', 'Limit', 'What happens if you exceed it'],
          num: [1],
          rows: [
            ['SMS (single message)', '160', 'Splits into multiple billed messages'],
            ['SMS with any Unicode', '70', 'Any emoji or accent drops the whole message to 70'],
            ['Tweet / X post', '280', 'Cannot post'],
            ['Meta title', '~60', 'Truncated with an ellipsis in search results'],
            ['Meta description', '~155-160', 'Truncated in search results'],
            ['LinkedIn post', '3,000', 'Collapsed behind "see more" after about 210'],
            ['Instagram caption', '2,200', 'Truncated in the feed after about 125'],
            ['YouTube title', '100', 'Cannot save'],
            ['YouTube description', '5,000', 'Only the first ~157 show before "show more"'],
            ['Google Ads headline', '30', 'Rejected'],
          ],
        } },
        { callout: '<strong>The SMS trap.</strong> A plain GSM-alphabet message fits 160 characters. Include a single emoji, curly quote or accented letter and the whole message switches to Unicode encoding, cutting the limit to 70. A 100-character message with one emoji becomes two billed messages.', warn: true },

        { h2: 'Characters, bytes and code points', id: 'encoding' },
        { p: 'What counts as "one character" is less obvious than it looks, and different systems measure differently.' },
        { table: {
          head: ['Text', 'Visible characters', 'UTF-16 units', 'UTF-8 bytes'],
          num: [1, 2, 3],
          rows: [
            ['abc', '3', '3', '3'],
            ['café', '4', '4', '5'],
            ['日本語', '3', '3', '9'],
            ['😀', '1', '2', '4'],
            ['👨‍👩‍👧', '1 (visually)', '8', '18'],
          ],
          note: 'This counter reports what most platforms use for their limits. A database column limited by bytes will fill up faster than the visible character count suggests.',
        } },

        { h2: 'Writing to a character limit', id: 'writing' },
        { ul: [
          '<strong>Front-load the important words.</strong> If truncation happens, it takes the end - so put the key message first.',
          '<strong>Cut filler before content.</strong> "In order to" becomes "to"; "at this point in time" becomes "now".',
          '<strong>Use digits, not words.</strong> "5" saves three characters over "five".',
          '<strong>Use an ampersand</strong> where the style allows - "&" saves two characters over "and".',
          '<strong>Drop the trailing full stop</strong> in a title if you are one character over.',
          '<strong>Beware invisible characters.</strong> Pasted text often carries non-breaking spaces or zero-width characters that count but do not show.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'Do spaces count as characters?', a: 'Yes, for almost every platform limit. Twitter, SMS and meta tags all count spaces. This tool shows both figures, with and without spaces, because some academic and publishing contexts specify the without-spaces count.' },
        { q: 'How many characters are in an SMS?', a: '160 for a standard message using the GSM alphabet. If the message contains any character outside that set - an emoji, a curly quote, an accented letter - the whole message switches to Unicode encoding and the limit drops to 70.' },
        { q: 'How many characters can a tweet be?', a: '280 characters for a standard post. Links are counted as a fixed length regardless of their actual length, and images and quoted posts do not consume characters.' },
        { q: 'What is the ideal meta description length?', a: 'Around 150 to 160 characters. Google truncates by pixel width rather than a strict character count, so the exact cut-off varies with the letters used, but 155 is a safe target. Put the important words first in case it is cut.' },
        { q: 'Why do emojis count as more than one character?', a: 'Because most systems count UTF-16 code units rather than visible glyphs. A common emoji uses two, and composed emojis such as family groupings can use eight or more. This is why an emoji-heavy message hits a limit sooner than it appears to.' },
        { q: 'What is the difference between characters and bytes?', a: 'A character is what you see; a byte is how it is stored. In UTF-8, plain English letters use one byte each, accented letters two, most CJK characters three and emojis four. A database column limited by bytes fills up faster than the character count suggests.' },
        { q: 'Why does my pasted text have more characters than I expect?', a: 'Pasted content frequently carries invisible characters - non-breaking spaces, zero-width joiners, or trailing line breaks - that count towards the total but are not visible. Retyping the text or pasting as plain text usually removes them.' },
        { q: 'Is my text sent anywhere?', a: 'No. Counting happens entirely in your browser and nothing is transmitted or stored. You can safely paste confidential content, and closing the tab discards it.' },
      ],
      related: R('word', 'sent', 'meta', 'case', 'spaces', 'slug', 'title', 'kd'),
    },

    /* ================================================== CASE ============= */
    {
      file: 'text/case-converter.html',
      name: 'Case Converter',
      title: 'Case Converter - Upper, Lower, Title, camelCase | CalcHub',
      ogTitle: 'Case Converter - Upper, Lower, Title, camelCase',
      description: 'Free text case converter. Switch between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case instantly.',
      keywords: 'case converter, uppercase to lowercase, title case converter, camelCase converter, snake case, kebab case, text case',
      features: 'Seven case styles including programming conventions, instant conversion',
      howto: [
        { name: 'Paste your text', text: 'Enter or paste the text you want to convert.' },
        { name: 'Pick a case style', text: 'Choose from upper, lower, title, sentence, camel, snake or kebab case.' },
        { name: 'Copy the result', text: 'The converted text appears immediately, ready to copy.' },
      ],
      body: [
        { h2: 'Converting text case', id: 'what' },
        { lead: 'Changing the capitalisation of text by hand is tedious and error-prone, particularly for anything longer than a line. This converter applies seven common case styles instantly, including the naming conventions used in programming.' },

        { takeaways: [
          'Sentence case capitalises only the first letter; Title Case capitalises most words.',
          'camelCase and PascalCase differ only in whether the first letter is capitalised.',
          'snake_case uses underscores, kebab-case uses hyphens.',
          'URL slugs conventionally use kebab-case in lowercase.',
          'Converting to uppercase and back does not restore the original capitalisation.',
        ] },

        { h2: 'The case styles', id: 'styles' },
        { table: {
          head: ['Style', 'Example', 'Where it is used'],
          rows: [
            ['UPPERCASE', 'THE QUICK BROWN FOX', 'Headings, acronyms, emphasis, constants'],
            ['lowercase', 'the quick brown fox', 'Casual writing, tags, email addresses'],
            ['Sentence case', 'The quick brown fox', 'Body text, UI labels, most modern headlines'],
            ['Title Case', 'The Quick Brown Fox', 'Headlines, book and article titles'],
            ['camelCase', 'theQuickBrownFox', 'Variables in JavaScript, Java, C#'],
            ['PascalCase', 'TheQuickBrownFox', 'Class names, React components, types'],
            ['snake_case', 'the_quick_brown_fox', 'Python variables, database columns'],
            ['kebab-case', 'the-quick-brown-fox', 'URL slugs, CSS classes, HTML attributes'],
            ['SCREAMING_SNAKE', 'THE_QUICK_BROWN_FOX', 'Constants and environment variables'],
          ],
        } },

        { h2: 'Sentence case versus Title Case', id: 'sentence-title' },
        { p: 'These two are confused constantly, and the distinction matters for anything published.' },
        { ul: [
          '<strong>Sentence case</strong> capitalises only the first word and any proper nouns: "How to write a better headline in 2026".',
          '<strong>Title Case</strong> capitalises most words but not short articles, conjunctions and prepositions: "How to Write a Better Headline in 2026".',
        ] },
        { p: 'Sentence case has become the dominant convention in digital publishing and user interfaces, because it reads faster and feels less shouty. Title Case remains standard for book titles, academic references and many news publications. If you need proper style-guide handling, the <a href="../text/title-case.html">title case converter</a> implements APA, MLA, Chicago and AP rules.' },

        { h2: 'Programming naming conventions', id: 'programming' },
        { table: {
          head: ['Language / context', 'Variables', 'Functions', 'Classes', 'Constants'],
          rows: [
            ['JavaScript', 'camelCase', 'camelCase', 'PascalCase', 'SCREAMING_SNAKE'],
            ['Python', 'snake_case', 'snake_case', 'PascalCase', 'SCREAMING_SNAKE'],
            ['Java / C#', 'camelCase', 'camelCase / PascalCase', 'PascalCase', 'SCREAMING_SNAKE'],
            ['Go', 'camelCase / PascalCase', 'PascalCase exports', 'PascalCase', 'PascalCase'],
            ['Ruby', 'snake_case', 'snake_case', 'PascalCase', 'SCREAMING_SNAKE'],
            ['CSS', 'kebab-case', '-', '-', '--kebab-case'],
            ['SQL', 'snake_case', '-', '-', '-'],
          ],
          note: 'Conventions are enforced by community style guides and linters rather than by the languages themselves, but following them is expected in almost every codebase.',
        } },

        { h2: 'Things to watch out for', id: 'gotchas' },
        { ul: [
          '<strong>Case conversion is lossy.</strong> Once you uppercase "iPhone" to "IPHONE", nothing can tell it should return to "iPhone" rather than "Iphone".',
          '<strong>Acronyms suffer in Title Case.</strong> "NASA" can become "Nasa" depending on the implementation.',
          '<strong>Some languages have no case at all</strong> - Chinese, Japanese, Arabic and Hebrew are unaffected by these operations.',
          '<strong>Turkish dotted and dotless i</strong> is a classic source of bugs, because uppercasing "i" gives "İ" in Turkish locales rather than "I".',
          '<strong>The German ß</strong> traditionally uppercases to "SS", changing the string length.',
        ] },
        { callout: '<strong>Keep an original copy.</strong> Because case conversion cannot be reliably reversed, paste into the converter rather than replacing your only copy - especially with text containing brand names, acronyms or proper nouns.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is the difference between Title Case and Sentence case?', a: 'Sentence case capitalises only the first word and proper nouns, like an ordinary sentence. Title Case capitalises most words but usually leaves short articles, conjunctions and prepositions lowercase. Sentence case dominates digital publishing; Title Case remains standard for book titles and academic references.' },
        { q: 'What is camelCase?', a: 'A naming convention where words are joined with no spaces and each word after the first starts with a capital, as in theQuickBrownFox. It is the standard for variables in JavaScript, Java and C#. PascalCase is identical except the first letter is also capitalised.' },
        { q: 'What is the difference between snake_case and kebab-case?', a: 'Only the separator. snake_case joins words with underscores and is standard in Python and database column names. kebab-case uses hyphens and is standard for URL slugs, CSS class names and HTML attributes.' },
        { q: 'Can I convert text back to its original case?', a: 'No. Case conversion is lossy - once "iPhone" becomes "IPHONE", there is no way to know it should return to "iPhone" rather than "Iphone". Always keep the original text rather than converting your only copy.' },
        { q: 'Which case should I use for URLs?', a: 'Lowercase kebab-case, such as my-blog-post-title. Hyphens are treated as word separators by search engines while underscores are not, and lowercase avoids problems on case-sensitive servers.' },
        { q: 'How are acronyms handled in Title Case?', a: 'Imperfectly. A simple algorithm cannot tell that "NASA" should stay fully capitalised while "nasa" as an ordinary word should not, so acronyms sometimes come out as "Nasa". Check any text containing acronyms or brand names after converting.' },
        { q: 'Does case conversion work for non-English text?', a: 'For most Latin, Greek and Cyrillic scripts, yes. Scripts without letter case - Chinese, Japanese, Arabic, Hebrew, Devanagari - are unaffected. A few locale-specific rules, such as the Turkish dotless i and the German ß, need special handling.' },
        { q: 'Is my text uploaded anywhere?', a: 'No. Conversion happens entirely in your browser using JavaScript, so nothing is transmitted or stored. Closing the tab discards everything.' },
      ],
      related: R('title', 'slug', 'word', 'char', 'spaces', 'rev', 'html', 'md'),
    },

    /* ================================================== TITLE CASE ======= */
    {
      file: 'text/title-case.html',
      name: 'Title Case Converter',
      title: 'Title Case Converter - APA, MLA, Chicago &amp; AP | CalcHub',
      ogTitle: 'Title Case Converter - APA, MLA, Chicago, AP',
      description: 'Free title case converter following APA, MLA, Chicago and AP style rules. Capitalise headlines correctly, with the differences explained.',
      keywords: 'title case converter, APA title case, MLA capitalization, Chicago style title, AP style headline, headline capitalization',
      features: 'APA, MLA, Chicago and AP style rules, instant conversion',
      howto: [
        { name: 'Paste your title', text: 'Enter the headline or title you want to capitalise.' },
        { name: 'Choose a style guide', text: 'Select APA, MLA, Chicago or AP depending on your publication.' },
        { name: 'Copy the result', text: 'The correctly capitalised title appears immediately.' },
      ],
      body: [
        { h2: 'Why title case is harder than it looks', id: 'what' },
        { lead: 'Title case seems simple - capitalise the important words - until you have to decide what counts as important. Is "with" capitalised? What about "is"? Does a four-letter preposition behave differently from a three-letter one? The answer depends entirely on which style guide you follow, and the major guides genuinely disagree.' },
        { p: 'This converter implements the rules for the four most widely used guides, so you can produce a correctly capitalised title without memorising any of them.' },

        { takeaways: [
          'All major guides capitalise the first and last word regardless of what it is.',
          'All guides capitalise nouns, pronouns, verbs, adjectives and adverbs.',
          'They differ on prepositions: APA and Chicago use length, AP capitalises those of four letters or more.',
          '"Is", "Are", "Be" and "Was" are verbs and are always capitalised, however short.',
          'Subtitles after a colon start with a capital in every guide.',
        ] },

        { h2: 'How the four guides differ', id: 'guides' },
        { table: {
          head: ['Rule', 'APA 7', 'MLA 9', 'Chicago', 'AP'],
          rows: [
            ['First and last word', 'Capital', 'Capital', 'Capital', 'Capital'],
            ['Nouns, verbs, adjectives, adverbs', 'Capital', 'Capital', 'Capital', 'Capital'],
            ['Short prepositions (in, on, of)', 'lowercase', 'lowercase', 'lowercase', 'lowercase'],
            ['Longer prepositions (between, through)', 'Capital if 4+ letters', 'lowercase', 'lowercase', 'Capital if 4+ letters'],
            ['Articles (a, an, the)', 'lowercase', 'lowercase', 'lowercase', 'lowercase'],
            ['Coordinating conjunctions (and, but, or)', 'lowercase', 'lowercase', 'lowercase', 'lowercase'],
            ['"To" in an infinitive', 'lowercase', 'lowercase', 'lowercase', 'lowercase'],
            ['Word after a colon', 'Capital', 'Capital', 'Capital', 'Capital'],
            ['Hyphenated compounds', 'Both parts', 'Both parts', 'Varies', 'Both parts'],
          ],
          note: 'The practical upshot: APA and AP capitalise longer prepositions, while MLA and Chicago leave prepositions lowercase regardless of length.',
        } },

        { h2: 'The same title in each style', id: 'example' },
        { p: 'Source: "a study of the effects between groups and their outcomes"' },
        { table: {
          head: ['Style', 'Result'],
          rows: [
            ['APA 7', 'A Study of the Effects Between Groups and Their Outcomes'],
            ['MLA 9', 'A Study of the Effects between Groups and Their Outcomes'],
            ['Chicago', 'A Study of the Effects between Groups and Their Outcomes'],
            ['AP', 'A Study of the Effects Between Groups and Their Outcomes'],
          ],
          note: 'The only difference is "Between" - a seven-letter preposition, capitalised by APA and AP because it exceeds four letters, left lowercase by MLA and Chicago because it is a preposition.',
        } },

        { h2: 'Words that stay lowercase', id: 'lowercase' },
        { ul: [
          '<strong>Articles:</strong> a, an, the',
          '<strong>Coordinating conjunctions:</strong> and, but, or, nor, for, so, yet',
          '<strong>Short prepositions:</strong> at, by, for, in, of, off, on, out, to, up, via',
          '<strong>"To" in infinitives:</strong> "How to Write" - but "How To" would be wrong',
        ] },
        { p: 'Every one of these is capitalised anyway if it is the first or last word of the title. "The Sun Also Rises" keeps its capital T; "What Are You Waiting For" keeps its capital F.' },
        { callout: '<strong>The most common title case error.</strong> Lowercasing "is", "are", "be" and "was" because they are short. They are verbs, and every style guide capitalises verbs regardless of length. "What Is Title Case" is correct; "What is Title Case" is not.', warn: true },

        { h2: 'Which style should you use?', id: 'which' },
        { table: {
          head: ['Context', 'Usual style'],
          rows: [
            ['Psychology, education, social sciences', 'APA'],
            ['Literature, humanities', 'MLA'],
            ['History, publishing, book titles', 'Chicago'],
            ['Journalism, news, press releases', 'AP'],
            ['Web content and marketing', 'Any consistently, or sentence case'],
            ['Technical documentation', 'Increasingly sentence case'],
          ],
          note: 'For web content there is no obligation to follow any of them. Consistency across your site matters far more than which guide you pick.',
        } },
        { p: 'Note that much of the technology industry has moved to sentence case for headings and interface text, on the grounds that it reads faster and feels less formal. If you are writing product copy rather than academic work, sentence case is a defensible and increasingly common choice.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is title case?', a: 'A capitalisation style for titles and headlines in which the significant words are capitalised while articles, short prepositions and coordinating conjunctions remain lowercase. The first and last words are always capitalised regardless of what they are.' },
        { q: 'Which words are not capitalised in title case?', a: 'Articles (a, an, the), coordinating conjunctions (and, but, or, nor, for, so, yet), short prepositions (at, by, in, of, on, to, up) and the "to" in an infinitive. All of these are still capitalised if they fall first or last in the title.' },
        { q: 'Should "is" be capitalised in a title?', a: 'Yes, always. "Is" is a verb, and every major style guide capitalises verbs regardless of length. Lowercasing it because it is short is the single most common title case error. "What Is Title Case" is correct.' },
        { q: 'What is the difference between APA and MLA title case?', a: 'Chiefly how they treat longer prepositions. APA capitalises prepositions of four or more letters, so it produces "Between". MLA leaves prepositions lowercase regardless of length, producing "between". Both lowercase short prepositions and articles.' },
        { q: 'How does AP style differ for headlines?', a: 'AP capitalises prepositions of four letters or more, matching APA on that point, and is the standard in journalism and press releases. Some publications also apply their own house variations on top of AP.' },
        { q: 'Should I use title case or sentence case for web content?', a: 'Either, as long as you are consistent. Sentence case has become the dominant convention in technology and product writing because it reads faster and feels less formal. Title case remains standard in journalism and academic publishing.' },
        { q: 'How is a hyphenated word capitalised in a title?', a: 'Most guides capitalise both parts, giving "Well-Known" and "Self-Esteem". Chicago has more nuanced rules that leave the second part lowercase in certain compounds, so check the specific guidance if you are writing to Chicago style.' },
        { q: 'What happens to the word after a colon?', a: 'It is capitalised in every major style guide, because a subtitle is treated as beginning a new title. "A Study of Outcomes: Evidence From Three Schools" is correct.' },
      ],
      related: R('case', 'word', 'char', 'slug', 'meta', 'spaces', 'sent', 'lorem'),
    },

    /* ================================================== SLUG ============= */
    {
      file: 'text/slug-generator.html',
      name: 'Slug Generator',
      title: 'Slug Generator - SEO-Friendly URL Slugs | CalcHub',
      ogTitle: 'Slug Generator - SEO-Friendly URL Slugs',
      description: 'Free URL slug generator. Turn any title into a clean, lowercase, SEO-friendly slug with hyphens, accents removed and stop words optional.',
      keywords: 'slug generator, URL slug, SEO friendly URL, permalink generator, title to slug, url slugify',
      features: 'Lowercase hyphenated output, accent removal, custom separator',
      howto: [
        { name: 'Enter your title', text: 'Paste the page or post title you want to turn into a slug.' },
        { name: 'Choose a separator', text: 'Hyphens are the SEO-standard choice.' },
        { name: 'Copy the slug', text: 'The cleaned URL-safe slug is generated instantly.' },
      ],
      body: [
        { h2: 'What is a URL slug?', id: 'what' },
        { lead: 'A slug is the human-readable part of a URL that identifies a specific page - the "seo-friendly-url-slugs" at the end of this page\'s address. It is what turns an opaque address like /post?id=4821 into something a person can read, remember and trust before clicking.' },
        { p: 'Slugs matter for search: they appear in results, they are used as anchor text when people copy a link, and search engines treat the words in them as a signal about the page. They also matter for humans, who are measurably more likely to click a URL they can understand.' },

        { takeaways: [
          'Use lowercase letters, numbers and hyphens only.',
          'Hyphens separate words for search engines; underscores do not.',
          'Keep slugs short - three to five meaningful words is usually enough.',
          'Remove stop words unless they change the meaning.',
          'Never change a published slug without setting up a 301 redirect.',
        ] },

        { h2: 'What the generator does', id: 'method' },
        { ol: [
          '<strong>Converts to lowercase,</strong> because some servers treat URLs as case-sensitive.',
          '<strong>Transliterates accented characters</strong> - "café" becomes "cafe", "Zürich" becomes "zurich".',
          '<strong>Replaces spaces with hyphens.</strong>',
          '<strong>Strips punctuation and special characters</strong> that would need percent-encoding.',
          '<strong>Collapses repeated separators</strong> so you never get a double hyphen.',
          '<strong>Trims leading and trailing separators.</strong>',
        ] },

        { h2: 'Examples', id: 'examples' },
        { table: {
          head: ['Original title', 'Generated slug'],
          rows: [
            ['10 Best Coffee Shops in Paris!', '10-best-coffee-shops-in-paris'],
            ['What\'s the Difference Between X & Y?', 'whats-the-difference-between-x-y'],
            ['Café Culture: A Guide (2026 Edition)', 'cafe-culture-a-guide-2026-edition'],
            ['   Extra   Spaces   Everywhere   ', 'extra-spaces-everywhere'],
            ['C++ vs C#: Which Should I Learn?', 'c-vs-c-which-should-i-learn'],
          ],
          note: 'Note the last row: symbols that carry meaning, such as ++ and #, are stripped entirely. Titles that depend on symbols usually need a manually written slug.',
        } },

        { h2: 'What makes a good slug', id: 'best-practice' },
        { table: {
          head: ['Do', 'Avoid', 'Why'],
          rows: [
            ['best-running-shoes', 'the-10-best-running-shoes-for-beginners-in-2026', 'Shorter is more readable and ages better'],
            ['hyphens-between-words', 'underscores_between_words', 'Search engines treat hyphens as word separators'],
            ['all-lowercase', 'Mixed-Case-Slug', 'Avoids duplicate-URL problems on case-sensitive servers'],
            ['plain-ascii', 'café-münchen', 'Non-ASCII gets percent-encoded and looks broken when copied'],
            ['descriptive-words', 'p=4821', 'Users and search engines can both read it'],
            ['stable-forever', 'changed-after-publishing', 'Changing a live URL breaks links unless you redirect'],
          ],
        } },
        { callout: '<strong>Leave the year out unless the content is genuinely time-bound.</strong> A slug like /best-laptops-2026 forces you either to publish a new page every year or to keep a stale year in the URL. /best-laptops lets you update the same page indefinitely and keep its accumulated authority.' },

        { h2: 'Stop words: remove or keep?', id: 'stop-words' },
        { p: 'Stop words are common words such as "the", "a", "and", "of" and "in" that carry little search meaning. Removing them shortens slugs, which is usually good - but not always.' },
        { ul: [
          '<strong>Remove them</strong> when the meaning survives: "the-history-of-coffee" to  "history-coffee" reads fine.',
          '<strong>Keep them</strong> when removal changes or obscures the meaning. "war-of-the-roses" should not become "war-roses".',
          '<strong>Always keep them</strong> in a brand name, quoted phrase or established title.',
        ] },

        { h2: 'Changing a slug after publishing', id: 'changing' },
        { p: 'This is where real damage gets done. Changing a published URL breaks every existing link to it, including links from other sites, which are the single most valuable thing an established page has.' },
        { ol: [
          '<strong>Set up a 301 redirect</strong> from the old slug to the new one before or at the moment of the change.',
          '<strong>Update internal links</strong> across your own site so they point directly at the new URL.',
          '<strong>Resubmit the URL</strong> in your search console so the change is discovered quickly.',
          '<strong>Expect a temporary ranking dip</strong> of a few weeks while the change settles.',
          '<strong>Keep the redirect permanently.</strong> Old links can keep sending traffic for years.',
        ] },
        { callout: '<strong>The simplest advice: get it right the first time.</strong> A slug costs nothing to think about before publishing and can be expensive to change afterwards. Decide on it deliberately rather than accepting whatever your CMS auto-generates from a long headline.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is a URL slug?', a: 'The readable portion of a URL that identifies a specific page - for example "seo-friendly-url-slugs" at the end of an address. It replaces opaque identifiers like ?id=4821 with words that people and search engines can both understand.' },
        { q: 'Should I use hyphens or underscores in a URL?', a: 'Hyphens. Search engines treat hyphens as word separators but historically treated underscores as joiners, meaning my_blog_post could be read as a single token. Hyphens are the universal convention for URL slugs.' },
        { q: 'How long should a slug be?', a: 'Short enough to read at a glance - usually three to five meaningful words. Long slugs get truncated in search results, are awkward to share, and dilute the emphasis on your key terms.' },
        { q: 'Should I remove stop words from slugs?', a: 'Usually yes, when the meaning survives without them. "the-history-of-coffee" works fine as "history-coffee". Keep them when removal changes the meaning, as in "war-of-the-roses", or when they are part of a brand or quoted title.' },
        { q: 'Can I change a slug after publishing?', a: 'You can, but you must set up a 301 redirect from the old URL to the new one, or you will break every existing link and lose the accumulated search value. Also update internal links and expect a short ranking dip while the change settles.' },
        { q: 'Should slugs include the year?', a: 'Only if the content is genuinely tied to that year. Putting 2026 in the slug forces you either to publish a fresh page annually or to leave a stale year in the URL. Omitting it lets you update the same page indefinitely and keep its authority.' },
        { q: 'Can slugs contain uppercase letters or accents?', a: 'Technically yes, but neither is a good idea. Some servers treat URLs as case-sensitive, so mixed case can create duplicate-content problems. Accented characters get percent-encoded and look broken when the URL is copied and pasted.' },
        { q: 'Do slugs actually affect SEO?', a: 'Modestly and indirectly. The words in a slug are a minor ranking signal, but the bigger effects are on click-through rate - people prefer readable URLs - and on the anchor text used when others link to you. Content quality matters far more.' },
      ],
      related: R('case', 'title', 'meta', 'char', 'word', 'urls', 'spaces', 'kd'),
    },

    /* ================================================== SENTENCE ========= */
    {
      file: 'text/sentence-counter.html',
      name: 'Sentence Counter',
      title: 'Sentence Counter - Sentences, Paragraphs &amp; Length | CalcHub',
      ogTitle: 'Sentence Counter - Sentences &amp; Readability',
      description: 'Free sentence counter. Count sentences and paragraphs, and see average sentence length - a key readability signal for clearer writing.',
      keywords: 'sentence counter, count sentences, paragraph counter, average sentence length, readability checker, sentence length analyser',
      features: 'Sentence and paragraph counts, average sentence length, readability guidance',
      howto: [
        { name: 'Paste your text', text: 'Enter the text you want to analyse.' },
        { name: 'Read the statistics', text: 'Sentence count, paragraph count and average sentence length update live.' },
      ],
      body: [
        { h2: 'Why sentence length matters', id: 'what' },
        { lead: 'Average sentence length is one of the strongest single predictors of how readable a piece of writing is. Every major readability formula uses it, because long sentences force readers to hold more in working memory before the meaning resolves.' },
        { p: 'This tool counts sentences and paragraphs and reports the average, so you can see at a glance whether your prose is running long.' },

        { takeaways: [
          'Aim for an average of 15-20 words per sentence for general audiences.',
          'Variation matters as much as the average - uniform sentences read monotonously.',
          'A sentence over 30 words usually contains two ideas that want separating.',
          'Paragraphs of three to five sentences suit print; two to three suit screens.',
          'Sentence detection is imperfect because abbreviations and decimals use full stops too.',
        ] },

        { h2: 'How sentences are detected', id: 'method' },
        { p: 'The text is split on sentence-ending punctuation - full stops, question marks and exclamation marks - followed by whitespace. It is a reliable heuristic rather than a perfect one, because the full stop is overloaded in English.' },
        { table: {
          head: ['Text', 'Counted as', 'Correct?'],
          num: [1],
          rows: [
            ['Dr. Smith arrived.', '2 sentences', 'No - "Dr." is an abbreviation'],
            ['It cost 3.5 million.', '1 sentence', 'Yes - decimals are handled'],
            ['Wait... what?', '2 sentences', 'Arguably - ellipses are ambiguous'],
            ['He said "Stop!" and left.', '2 sentences', 'No - the quote is embedded'],
            ['See fig. 4 below.', '2 sentences', 'No - another abbreviation'],
          ],
          note: 'Abbreviations are the main source of over-counting. If your text is full of titles and abbreviations, treat the sentence count as approximate.',
        } },

        { h2: 'What average sentence length tells you', id: 'benchmarks' },
        { table: {
          head: ['Average words per sentence', 'Reading difficulty', 'Typical of'],
          rows: [
            ['8-11', 'Very easy', 'Children\'s books, tabloid press'],
            ['11-14', 'Easy', 'Popular fiction, consumer marketing'],
            ['15-17', 'Standard', 'Quality journalism, good business writing'],
            ['18-21', 'Fairly difficult', 'Broadsheet features, trade press'],
            ['22-25', 'Difficult', 'Academic and technical writing'],
            ['26+', 'Very difficult', 'Legal documents, dense academic prose'],
          ],
          note: 'Most style guides recommend an average of 15 to 20 words for general audiences. Plain-language guidance for public information often specifies 15 or fewer.',
        } },
        { callout: '<strong>Vary the length; do not just shorten it.</strong> A page of uniformly short sentences reads like machine-gun fire and feels condescending. The most readable prose mixes lengths - a long sentence that develops an idea, then a short one that lands it. The average is a diagnostic, not a target to hit mechanically.' },

        { h2: 'Fixing sentences that run long', id: 'fixing' },
        { ul: [
          '<strong>Split on the conjunction.</strong> A sentence joined by "and", "but" or "which" is usually two sentences wearing a coat.',
          '<strong>Cut subordinate clauses</strong> that merely restate or qualify without adding information.',
          '<strong>Prefer active voice.</strong> "The committee approved the plan" is shorter and clearer than "The plan was approved by the committee".',
          '<strong>Remove throat-clearing.</strong> "It is important to note that" adds seven words and no meaning.',
          '<strong>Turn a list inside a sentence into an actual list.</strong>',
          '<strong>Read it aloud.</strong> Any sentence you cannot finish in one breath is too long.',
        ] },

        { h2: 'Paragraph length', id: 'paragraphs' },
        { p: 'Paragraphs are counted by blank-line separation. Ideal length depends heavily on the medium.' },
        { table: {
          head: ['Medium', 'Sentences per paragraph', 'Why'],
          rows: [
            ['Print books', '4-8', 'The eye tracks well on a narrow, high-contrast page'],
            ['Web articles', '2-4', 'Screens are tiring; white space aids scanning'],
            ['Mobile-first content', '1-3', 'A four-line paragraph can fill a phone screen'],
            ['Academic writing', '5-10', 'One developed argument per paragraph'],
            ['Email', '1-3', 'Readers scan rather than read'],
          ],
        } },

        { h2: 'Readability formulas', id: 'formulas' },
        { p: 'Sentence length feeds directly into the standard readability measures:' },
        { formula: 'Flesch Reading Ease = 206.835 - 1.015 × (words/sentence) - 84.6 × (syllables/word)<br><br>Flesch-Kincaid Grade = 0.39 × (words/sentence) + 11.8 × (syllables/word) - 15.59' },
        { p: 'A Flesch Reading Ease score of 60-70 is considered plain English suitable for a general audience. Note that both formulas depend only on sentence length and word length - neither has any idea whether your writing actually makes sense, which is why they should inform your judgement rather than replace it.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is a good average sentence length?', a: 'Fifteen to twenty words for general audiences. Plain-language guidance for public information often recommends fifteen or fewer. Academic and legal writing typically runs longer, but that is a description of convention rather than an endorsement of it.' },
        { q: 'How does this tool detect sentences?', a: 'It splits on full stops, question marks and exclamation marks followed by whitespace. This is reliable for ordinary prose but over-counts text containing abbreviations such as "Dr." or "fig.", since those full stops look identical to sentence endings.' },
        { q: 'Why is my sentence count higher than expected?', a: 'Almost always because of abbreviations. "Dr. Smith arrived." looks like two sentences to any full-stop-based detector. Text with many titles, abbreviations or ellipses will over-count, so treat the figure as approximate.' },
        { q: 'How long should a paragraph be?', a: 'It depends on the medium. Print books support four to eight sentences comfortably, web articles read better at two to four, and mobile-first content often works best at one to three. Screens are more tiring to read than paper, so shorter is safer online.' },
        { q: 'Should all my sentences be short?', a: 'No. Uniformly short sentences read monotonously and can feel condescending. The most readable writing varies length deliberately - a longer sentence to develop an idea, then a short one to land it. Use the average as a diagnostic, not a target.' },
        { q: 'What is the Flesch Reading Ease score?', a: 'A readability formula combining average sentence length and average syllables per word into a score out of 100. Sixty to seventy is considered plain English for a general audience; below thirty is very difficult. It measures structure only, not whether the writing makes sense.' },
        { q: 'How do I shorten a long sentence?', a: 'Look for a conjunction - a sentence joined by "and", "but" or "which" is usually two sentences. Switch passive constructions to active, cut phrases like "it is important to note that", and turn embedded lists into actual lists. Reading aloud reveals the worst offenders immediately.' },
        { q: 'Is my text sent to a server?', a: 'No. All analysis happens in your browser and nothing is uploaded or stored, so you can safely paste confidential drafts. Closing the tab discards everything.' },
      ],
      related: R('word', 'char', 'kd', 'case', 'title', 'spaces', 'meta', 'lorem'),
    },

    /* ================================================== SPACES =========== */
    {
      file: 'text/remove-extra-spaces.html',
      name: 'Remove Extra Spaces',
      title: 'Remove Extra Spaces - Clean Up Messy Text | CalcHub',
      ogTitle: 'Remove Extra Spaces - Clean Up Messy Text',
      description: 'Free tool to remove extra spaces, tabs and blank lines from text. Clean up pasted content, fix double spaces and trim whitespace instantly.',
      keywords: 'remove extra spaces, remove double spaces, whitespace remover, trim text, clean up text, remove blank lines',
      features: 'Collapse multiple spaces, strip tabs, remove blank lines, trim each line',
      howto: [
        { name: 'Paste your messy text', text: 'Drop in text copied from a PDF, email or web page.' },
        { name: 'Choose what to clean', text: 'Select which kinds of whitespace to collapse or remove.' },
        { name: 'Copy the cleaned text', text: 'The tidied version is ready to copy immediately.' },
      ],
      body: [
        { h2: 'Why pasted text is full of stray whitespace', id: 'what' },
        { lead: 'Text copied from a PDF, an email client or a web page almost never arrives clean. It carries double spaces, tab characters, line breaks in the middle of sentences, trailing spaces at the end of every line, and invisible characters that survive a visual inspection.' },
        { p: 'This tool strips all of it in one pass, leaving text you can paste into a document or a CMS without spending ten minutes tidying by hand.' },

        { takeaways: [
          'PDF copying is the worst offender - it preserves layout line breaks as real ones.',
          'Double spaces after full stops are a typewriter convention that modern typography does not need.',
          'Trailing whitespace is invisible but breaks diffs, YAML and Markdown.',
          'Non-breaking spaces look identical to normal ones but behave differently.',
          'Zero-width characters can survive copy-paste and silently break searches.',
        ] },

        { h2: 'What it cleans', id: 'operations' },
        { table: {
          head: ['Operation', 'Before', 'After'],
          rows: [
            ['Collapse multiple spaces', 'Hello&nbsp;&nbsp;&nbsp;&nbsp;world', 'Hello world'],
            ['Remove tabs', 'Name[tab][tab]Value', 'Name Value'],
            ['Trim line ends', '"text&nbsp;&nbsp;&nbsp;"', '"text"'],
            ['Remove blank lines', 'Line 1, then blank lines, then Line 2', 'Line 1 ⏎ Line 2'],
            ['Join broken lines', 'a sentence bro[newline]ken up', 'a sentence broken up'],
            ['Space before punctuation', 'Hello , world !', 'Hello, world!'],
          ],
        } },

        { h2: 'The one space or two debate', id: 'two-spaces' },
        { p: 'Double spacing after a full stop is a habit inherited from mechanical typewriters, which used monospaced type where every character occupied the same width. The extra space helped mark sentence boundaries visually.' },
        { p: 'Proportional fonts - everything you read on a screen or in a printed book - already space sentences correctly. Every current style guide, including Chicago, APA and MLA, specifies a single space. HTML collapses consecutive spaces anyway, so double spaces on the web achieve nothing except inflating your character count.' },
        { callout: '<strong>If you learned to type on a typewriter, this is a genuinely hard habit to break.</strong> Rather than retraining your thumbs, just run the text through this tool before publishing. The result is identical and considerably less irritating.' },

        { h2: 'Invisible characters worth knowing about', id: 'invisible' },
        { table: {
          head: ['Character', 'Code', 'Why it causes trouble'],
          rows: [
            ['Non-breaking space', 'U+00A0', 'Looks like a space but does not wrap or match a normal space in search'],
            ['Zero-width space', 'U+200B', 'Completely invisible; breaks string matching'],
            ['Zero-width joiner', 'U+200D', 'Used in composed emoji; can appear unexpectedly'],
            ['Byte order mark', 'U+FEFF', 'Often prefixes files exported from Windows tools'],
            ['Line separator', 'U+2028', 'Breaks JavaScript string literals'],
            ['Ideographic space', 'U+3000', 'A full-width space common in CJK text'],
          ],
          note: 'These survive copy-paste and are invisible on screen, which makes them a common cause of "but it looks identical" bugs in spreadsheets, config files and search queries.',
        } },
        { callout: '<strong>A recurring spreadsheet mystery.</strong> A VLOOKUP fails even though two cells look identical, because one contains a trailing space or a non-breaking space. Running both columns through a whitespace cleaner resolves it more often than any other fix.', warn: true },

        { h2: 'Where line breaks matter', id: 'line-breaks' },
        { ul: [
          '<strong>Markdown</strong> treats a single line break as a space within a paragraph, and a blank line as a paragraph break. Two trailing spaces force a hard break - which is why removing trailing whitespace can change Markdown output.',
          '<strong>YAML</strong> is whitespace-significant and will fail to parse if indentation is altered. Do not run YAML through a generic space cleaner.',
          '<strong>Python</strong> uses indentation as syntax, so the same warning applies.',
          '<strong>CSV</strong> fields containing line breaks must stay quoted, or the file structure breaks.',
          '<strong>Windows and Unix line endings</strong> differ - CRLF versus LF - and mixing them causes spurious changes in version control.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How do I remove double spaces from text?', a: 'Paste the text into the tool above and it collapses every run of consecutive spaces into a single space in one pass. This is considerably faster and more reliable than a manual find-and-replace, which has to be run repeatedly to catch triple and quadruple spaces.' },
        { q: 'Why does text copied from a PDF look broken?', a: 'Because PDFs store text positioned on a page rather than as flowing paragraphs. Copying preserves the layout line breaks as real line breaks, so sentences arrive chopped up mid-word. Joining broken lines while preserving genuine paragraph breaks fixes it.' },
        { q: 'Should I use one space or two after a full stop?', a: 'One. Double spacing came from monospaced typewriters where every character had the same width. Proportional fonts space sentences correctly on their own, and every current style guide specifies a single space. HTML collapses double spaces anyway.' },
        { q: 'What is a non-breaking space?', a: 'A space character that prevents a line break at that point, written as &nbsp; in HTML. It looks identical to a normal space but is a different character, so text searches and spreadsheet lookups treat the two as non-matching - a very common source of confusion.' },
        { q: 'Why does my spreadsheet lookup fail on identical-looking text?', a: 'Almost always a trailing space or a non-breaking space in one of the cells. The values look the same on screen but are different strings. Cleaning whitespace in both columns resolves this more often than any other fix.' },
        { q: 'Does removing trailing whitespace affect Markdown?', a: 'Yes, in one specific way. Two trailing spaces at the end of a Markdown line force a hard line break. Removing them turns that into a normal soft wrap. If you rely on that syntax, use explicit line-break markup instead.' },
        { q: 'Is it safe to clean whitespace in code?', a: 'Not blindly. YAML and Python treat indentation as syntax, so a generic space cleaner will break them. Trailing whitespace removal is generally safe and often desirable in code, but leading indentation must be preserved.' },
        { q: 'Is my text uploaded anywhere?', a: 'No. Cleaning happens entirely in your browser, so nothing is transmitted or stored. You can safely paste confidential content, and closing the tab discards it.' },
      ],
      related: R('word', 'char', 'case', 'html', 'md', 'sent', 'slug', 'rev'),
    },

    /* ================================================== REVERSE ========== */
    {
      file: 'text/reverse-text.html',
      name: 'Reverse Text',
      title: 'Reverse Text - Flip Characters, Words or Lines | CalcHub',
      ogTitle: 'Reverse Text - Flip Characters, Words or Lines',
      description: 'Free text reverser. Flip text backwards by character, reverse word order, or reverse line order, instantly and entirely in your browser.',
      keywords: 'reverse text, backwards text generator, flip text, reverse words, reverse string, mirror text',
      features: 'Reverse by character, by word or by line',
      howto: [
        { name: 'Enter your text', text: 'Paste or type the text you want reversed.' },
        { name: 'Choose a mode', text: 'Reverse characters, word order or line order.' },
        { name: 'Copy the result', text: 'The reversed text appears immediately.' },
      ],
      body: [
        { h2: 'Three ways to reverse text', id: 'what' },
        { lead: 'Reversing text can mean three quite different things, and this tool does all of them. Which you want depends entirely on what you are trying to achieve.' },
        { table: {
          head: ['Mode', 'Input', 'Output'],
          rows: [
            ['By character', 'Hello World', 'dlroW olleH'],
            ['By word', 'Hello World Again', 'Again World Hello'],
            ['By line', 'Line 1, Line 2, Line 3', 'Line 3 ⏎ Line 2 ⏎ Line 1'],
          ],
        } },

        { takeaways: [
          'Character reversal flips the whole string; word reversal keeps words intact.',
          'Line reversal is useful for flipping a chronological log or list.',
          'Reversal is its own inverse - apply it twice and you get the original back.',
          'Emojis and accented characters can break if reversed naively by code unit.',
          'Reversed text is not encryption and offers no security whatsoever.',
        ] },

        { h2: 'What people use it for', id: 'uses' },
        { ul: [
          '<strong>Puzzles and games</strong> - word games, escape rooms, treasure hunts.',
          '<strong>Testing text handling</strong> in software, particularly right-to-left rendering.',
          '<strong>Novelty social media posts,</strong> where reversed text catches the eye in a feed.',
          '<strong>Flipping a chronological list</strong> so the newest entry appears first.',
          '<strong>Checking palindromes</strong> - a word reads the same reversed if it is one.',
          '<strong>Teaching string manipulation,</strong> since reversal is the classic first exercise.',
        ] },

        { h2: 'The Unicode problem', id: 'unicode' },
        { p: 'Reversing a string is the textbook example of a programming task that is simple in theory and full of traps in practice. Naively reversing by code unit corrupts anything outside the basic Latin range.' },
        { table: {
          head: ['Text', 'Naive reversal', 'Correct reversal'],
          rows: [
            ['abc', 'cba', 'cba'],
            ['café', 'éfac', 'éfac (if precomposed)'],
            ['café (combining accent)', '́efac - accent detaches', 'éfac'],
            ['😀🎉', 'Corrupted characters', '🎉😀'],
            ['👨‍👩‍👧', 'Family emoji falls apart', '👨‍👩‍👧'],
          ],
          note: 'The problem is that one visible character can be several code units. Reversing them individually splits emoji sequences and detaches combining accent marks from their base letters.',
        } },
        { callout: '<strong>Why this matters beyond curiosity.</strong> "Reverse a string" is one of the most common programming interview questions, and the naive one-line answer is wrong for any text containing emoji or combining marks. Grapheme-aware reversal - splitting by what users perceive as characters - is the correct approach.' },

        { h2: 'Palindromes', id: 'palindromes' },
        { p: 'A palindrome reads the same forwards and backwards. To test one properly, strip punctuation, spaces and capitalisation first, then compare against the reversal.' },
        { ul: [
          '<strong>Words:</strong> level, radar, civic, rotator, racecar',
          '<strong>Phrases:</strong> "A man, a plan, a canal: Panama"',
          '<strong>Numbers:</strong> 12321, 45654',
          '<strong>Dates:</strong> 22/02/2022 reads the same either way',
        ] },

        { h2: 'Reversal is not obfuscation', id: 'security' },
        { callout: '<strong>Do not use reversed text to hide anything.</strong> It takes one function call to undo, offers zero protection, and is trivially recognisable. It is not encryption, not encoding and not obfuscation - it is a party trick. For genuine encoding use <a href="../security/base64.html">Base64</a>, and for actual security use proper cryptography.', warn: true },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How do I reverse text?', a: 'Paste your text into the box above and choose a mode. Character mode flips the whole string so "Hello" becomes "olleH". Word mode reverses the order of words while keeping each word readable. Line mode flips the order of lines.' },
        { q: 'What is the difference between reversing characters and words?', a: 'Character reversal flips every letter, making the text unreadable - "Hello World" becomes "dlroW olleH". Word reversal keeps each word intact and only changes their order - "Hello World Again" becomes "Again World Hello".' },
        { q: 'Can I reverse the reversed text back?', a: 'Yes. Reversal is its own inverse, so applying the same mode twice returns the original text exactly. The one exception is naive character reversal of text containing emoji or combining accents, which can be corrupted by the first pass.' },
        { q: 'Why do emojis break when text is reversed?', a: 'Because a single visible emoji is often several underlying code units, and composed emojis such as family groupings use many. Reversing them individually splits the sequence apart. Correct reversal has to work on graphemes - what users perceive as one character - rather than code units.' },
        { q: 'How do I check if something is a palindrome?', a: 'Strip out punctuation, spaces and capitalisation, then compare the cleaned text with its reversal. "A man, a plan, a canal: Panama" becomes "amanaplanacanalpanama", which reads identically in both directions.' },
        { q: 'Is reversed text a form of encryption?', a: 'No, not remotely. It takes one function call to undo and is instantly recognisable. It provides no security at all. For encoding use Base64, and for anything requiring actual confidentiality use proper cryptography.' },
        { q: 'Does this work with non-English text?', a: 'Yes for most scripts. Text with combining accent marks or complex emoji needs grapheme-aware handling to reverse correctly, which is exactly the case where naive implementations produce corrupted output.' },
        { q: 'Is my text sent to a server?', a: 'No. Everything runs in your browser and nothing is uploaded or stored. Closing the tab discards it.' },
      ],
      related: R('case', 'spaces', 'word', 'char', 'slug', 'title', 'html', 'lorem'),
    },

    /* ================================================== LOREM ============ */
    {
      file: 'text/lorem-ipsum.html',
      name: 'Lorem Ipsum Generator',
      title: 'Lorem Ipsum Generator - Placeholder Text | CalcHub',
      ogTitle: 'Lorem Ipsum Generator - Placeholder Text',
      description: 'Free Lorem Ipsum generator. Create placeholder text by paragraphs, sentences or words, with the classic opening line optional.',
      keywords: 'lorem ipsum generator, placeholder text, dummy text generator, filler text, lipsum, mock content',
      features: 'Generate by paragraphs sentences or words, classic opening optional',
      howto: [
        { name: 'Choose the unit', text: 'Generate by paragraphs, sentences or words.' },
        { name: 'Set the amount', text: 'Enter how many you need.' },
        { name: 'Copy the text', text: 'The placeholder text is generated instantly.' },
      ],
      body: [
        { h2: 'What is Lorem Ipsum?', id: 'what' },
        { lead: 'Lorem Ipsum is scrambled Latin used as placeholder text in design and publishing. It has been the standard dummy text since the 1500s, and it remains standard for one very practical reason: it looks like natural language without being readable, so nobody starts reading it instead of looking at the design.' },
        { p: 'The text derives from Cicero\'s <em>De finibus bonorum et malorum</em>, written in 45 BC. An unknown typesetter scrambled a passage from section 1.10.32 to make a type specimen, and the resulting nonsense has outlived its source in popular awareness by a considerable margin.' },
        { p: 'The familiar opening - "Lorem ipsum dolor sit amet, consectetur adipiscing elit" - is a corruption of "dolorem ipsum quia dolor sit amet, consectetur, adipisci velit", meaning roughly "there is no one who loves pain itself, who seeks after it and wants to have it".' },

        { takeaways: [
          'Lorem Ipsum lets you evaluate layout and typography without being distracted by content.',
          'It has the right word-length distribution to look like real prose.',
          'Never let it reach production - it is a recurring and embarrassing site launch bug.',
          'For content-first design, realistic draft copy is often more useful than Latin.',
          'It is Latin-based, so it is a poor proxy for CJK or right-to-left layouts.',
        ] },

        { h2: 'Why designers still use it', id: 'why' },
        { ul: [
          '<strong>It removes content bias.</strong> Real copy invites stakeholders to critique the words when you wanted feedback on the layout.',
          '<strong>It has realistic texture.</strong> The distribution of word and sentence lengths closely resembles English, so line breaks and paragraph shapes look natural.',
          '<strong>It is instantly recognisable as placeholder.</strong> Nobody mistakes it for finished copy, which "text text text" cannot claim.',
          '<strong>It fills space predictably,</strong> making it easy to test how a design handles more or less content.',
          '<strong>It is universally understood</strong> across the design industry.',
        ] },

        { h2: 'The arguments against it', id: 'criticism' },
        { p: 'Content-first designers make a reasonable case that Lorem Ipsum hides problems rather than revealing them:' },
        { ul: [
          '<strong>Real content is never that tidy.</strong> Actual headlines are awkward lengths, actual names are inconveniently long, and actual product descriptions vary wildly.',
          '<strong>It hides content problems until late,</strong> when they are far more expensive to fix.',
          '<strong>Designs approved with Lorem Ipsum</strong> frequently break when real copy arrives.',
          '<strong>It encourages designing containers</strong> rather than designing for what goes inside them.',
        ] },
        { callout: '<strong>A pragmatic middle path.</strong> Use Lorem Ipsum for early wireframes and grid exploration, where only the shape matters. Switch to realistic draft copy - even rough copy - before any design review that will lead to approval. And always test with deliberately awkward content: a very long name, an empty field, a 90-character product title.' },

        { h2: 'The classic passage', id: 'passage' },
        { p: 'The standard opening paragraph, in full:' },
        { callout: '<em>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</em>' },

        { h2: 'How much placeholder text do you need?', id: 'amounts' },
        { table: {
          head: ['Element', 'Suggested amount', 'Note'],
          rows: [
            ['Page title', '3-8 words', 'Test a long one too'],
            ['Subheading', '8-15 words', ''],
            ['Card description', '1-2 sentences', 'Check how it truncates'],
            ['Blog intro', '2-3 sentences', ''],
            ['Article body', '5-10 paragraphs', 'Enough to test scroll behaviour'],
            ['Product description', '2-4 sentences', ''],
            ['Meta description', '~155 characters', 'Test the actual limit'],
          ],
        } },

        { h2: 'The production leak problem', id: 'leaks' },
        { callout: '<strong>Lorem Ipsum reaching production is one of the most common launch embarrassments in web development.</strong> It has appeared on national news sites, government portals and major product launches. Before going live, search your codebase and your CMS for "lorem" and "ipsum" - it takes ten seconds and has saved a great many people from a bad morning.', warn: true },
        { p: 'Adding that search to a pre-deploy checklist or a CI step is worth the small effort. Placeholder images and "TODO" strings deserve the same treatment.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is Lorem Ipsum?', a: 'Scrambled Latin used as placeholder text in design and publishing since the 1500s. It derives from a passage in Cicero\'s De finibus bonorum et malorum, written in 45 BC, which a typesetter garbled to create a type specimen.' },
        { q: 'Why do designers use Lorem Ipsum instead of real text?', a: 'Because readable text distracts from the design. Stakeholders start critiquing the words instead of the layout. Lorem Ipsum has realistic word and sentence length distribution, so it looks like prose without inviting anyone to read it.' },
        { q: 'Does Lorem Ipsum mean anything?', a: 'Not as written - it is deliberately scrambled. The source passage discusses pain and pleasure, and the opening is a corruption of "dolorem ipsum quia dolor sit amet", roughly "there is no one who loves pain itself".' },
        { q: 'Should I use Lorem Ipsum or real content?', a: 'Both, at different stages. Lorem Ipsum suits early wireframes where only shape matters. Switch to realistic draft copy before any review that leads to approval, because designs signed off with Latin frequently break when real content arrives.' },
        { q: 'Is Lorem Ipsum bad for SEO?', a: 'Only if it reaches a live page, in which case it is thin, meaningless content that will not rank and may look untrustworthy to visitors. As placeholder text during development it has no SEO impact whatsoever.' },
        { q: 'How do I stop Lorem Ipsum reaching production?', a: 'Search your codebase and CMS for "lorem" and "ipsum" before every deployment. Adding that check to a pre-deploy checklist or a CI step takes almost no effort and prevents a genuinely common and embarrassing launch bug.' },
        { q: 'Are there alternatives to Lorem Ipsum?', a: 'Plenty of themed generators exist, producing placeholder text in various styles. More usefully, realistic draft content in your actual voice reveals layout problems that Latin hides - awkward headline lengths, long names, and empty states.' },
        { q: 'Can I use Lorem Ipsum for non-Latin layouts?', a: 'Not effectively. It is Latin-based, so it tells you nothing about how a design handles Chinese, Japanese, Arabic or Hebrew, where character widths, line heights and text direction all differ. Use script-appropriate placeholder text for those.' },
      ],
      related: R('word', 'char', 'case', 'sent', 'spaces', 'md', 'html', 'title'),
    },

    /* ================================================== EXTRACT EMAILS === */
    {
      file: 'text/extract-emails.html',
      name: 'Email Extractor',
      title: 'Email Extractor - Pull Email Addresses From Text | CalcHub',
      ogTitle: 'Email Extractor - Pull Addresses From Text',
      description: 'Free email extractor. Find every email address in any block of text, deduplicate and sort the results, entirely in your browser.',
      keywords: 'email extractor, extract emails from text, find email addresses, email finder, bulk email extraction, email parser',
      features: 'Regex-based extraction, deduplication, sorting, browser-only processing',
      howto: [
        { name: 'Paste your text', text: 'Drop in any text containing email addresses.' },
        { name: 'Extract', text: 'Every address is found and listed.' },
        { name: 'Copy the results', text: 'Deduplicated and sorted addresses are ready to copy.' },
      ],
      body: [
        { h2: 'Pulling addresses out of messy text', id: 'what' },
        { lead: 'This tool scans any block of text and pulls out every email address it contains, removing duplicates and sorting the results. It is useful when you have a wall of text - an exported thread, a signup list, a document - and need just the addresses.' },

        { takeaways: [
          'Addresses are found using a pattern match, then deduplicated and sorted.',
          'Everything runs in your browser - no addresses are uploaded anywhere.',
          'The pattern catches standard addresses; rare valid forms may be missed.',
          'Extracting addresses is easy; using them lawfully is the harder part.',
          'Sending unsolicited email to scraped addresses is illegal in most jurisdictions.',
        ] },

        { h2: 'How extraction works', id: 'method' },
        { p: 'A regular expression scans for the standard address shape: a local part, an @ symbol, a domain, and a top-level domain of at least two characters.' },
        { formula: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}' },
        { p: 'Matches are collected, lowercased for comparison, deduplicated and sorted. This catches the overwhelming majority of real addresses.' },
        { table: {
          head: ['Input', 'Extracted?', 'Note'],
          num: [1],
          rows: [
            ['john@example.com', 'Yes', 'Standard form'],
            ['first.last+tag@sub.example.co.uk', 'Yes', 'Plus addressing and subdomains work'],
            ['user@localhost', 'No', 'No dotted top-level domain'],
            ['"odd name"@example.com', 'No', 'Quoted local parts are valid but very rare'],
            ['user@[192.168.1.1]', 'No', 'IP literals are valid but almost never used'],
            ['Contact us at sales(at)example.com', 'No', 'Deliberately obfuscated'],
          ],
        } },
        { callout: '<strong>Fully validating an email address by regex is effectively impossible.</strong> The official specification permits comments, quoted strings and nested constructs that no practical pattern handles. The only real validation is sending a message and seeing whether it arrives, which is why confirmation emails exist.' },

        { h2: 'Legitimate uses', id: 'uses' },
        { ul: [
          '<strong>Cleaning up your own contact exports</strong> from a CRM or mail client.',
          '<strong>Pulling addresses from a form submission dump</strong> or survey export.',
          '<strong>Extracting recipients from a long email thread</strong> for a follow-up.',
          '<strong>Auditing a document</strong> for exposed addresses before publishing it.',
          '<strong>Migrating a list</strong> between systems that will not talk to each other.',
          '<strong>Data cleaning</strong> where addresses are buried in a free-text field.',
        ] },

        { h2: 'The legal position on scraped addresses', id: 'legal' },
        { callout: '<strong>Extracting addresses from a web page and emailing them is unlawful in most of the world.</strong> GDPR requires a lawful basis for processing personal data, and an email address is personal data. CAN-SPAM in the US specifically prohibits address harvesting. Similar rules apply under PECR in the UK, CASL in Canada and the Privacy Act in Australia. Penalties are substantial and enforcement is real.', warn: true },
        { table: {
          head: ['Jurisdiction', 'Law', 'Position on scraped addresses'],
          rows: [
            ['EU / EEA', 'GDPR', 'Requires a lawful basis; consent normally needed for marketing'],
            ['United Kingdom', 'UK GDPR + PECR', 'Consent required for marketing to individuals'],
            ['United States', 'CAN-SPAM', 'Harvesting is expressly prohibited; aggravated penalties apply'],
            ['Canada', 'CASL', 'Express or implied consent required; among the strictest regimes'],
            ['Australia', 'Spam Act', 'Consent required; address-harvesting software is prohibited'],
          ],
          note: 'This is general information, not legal advice. If you are building a mailing list, take proper advice for the jurisdictions you operate in.',
        } },

        { h2: 'Building a list the right way', id: 'better' },
        { ol: [
          '<strong>Collect addresses with explicit consent</strong> through a signup form that says what you will send.',
          '<strong>Use double opt-in.</strong> A confirmation email proves consent and filters out typos and bad actors.',
          '<strong>Keep records</strong> of when and how each subscriber consented.',
          '<strong>Include an unsubscribe link</strong> in every message and honour it immediately.',
          '<strong>Clean your list regularly.</strong> Bounces and inactive addresses damage deliverability.',
          '<strong>Never buy a list.</strong> They are almost always scraped, they perform terribly, and they can get your sending domain blacklisted.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How does the email extractor work?', a: 'It scans your text with a regular expression that matches the standard email address pattern - a local part, an @ symbol, a domain and a top-level domain of at least two characters. Matches are then deduplicated and sorted.' },
        { q: 'Are the extracted addresses sent anywhere?', a: 'No. Extraction runs entirely in your browser using JavaScript. No addresses are uploaded, logged or stored, which matters a great deal given that email addresses are personal data.' },
        { q: 'Will it find every email address?', a: 'It finds the overwhelming majority. Some technically valid but very rare forms are missed, such as quoted local parts or IP-literal domains, and deliberately obfuscated addresses like "name (at) example.com" are not matched by design.' },
        { q: 'Does it validate that the addresses are real?', a: 'No. It checks the shape only. An address can be perfectly formatted and not exist at all. The only way to confirm an address works is to send a message to it, which is exactly what confirmation emails are for.' },
        { q: 'Is it legal to extract email addresses from a website?', a: 'Extracting them may be, but emailing them generally is not. GDPR requires a lawful basis for processing personal data, CAN-SPAM expressly prohibits address harvesting, and CASL and the Australian Spam Act take similar positions. Penalties are significant.' },
        { q: 'Can I use this to build a marketing list?', a: 'Not from scraped sources. Build lists through explicit opt-in with a clear description of what subscribers will receive, use double opt-in to prove consent, keep records, and honour unsubscribes immediately. Bought lists perform badly and risk blacklisting your domain.' },
        { q: 'Why are some addresses written as "name (at) example.com"?', a: 'It is a deliberate anti-scraping measure. Writing the @ symbol as text stops automated harvesters from matching the address while leaving it readable to humans. This tool does not attempt to decode such forms.' },
        { q: 'Can I extract addresses from a PDF or spreadsheet?', a: 'Yes, indirectly. Copy the text out of the document and paste it in. The tool works on plain text, so any format you can copy from will work.' },
      ],
      related: R('urls', 'word', 'char', 'spaces', 'regex', 'case', 'slug', 'kd'),
    },

    /* ================================================== EXTRACT URLS ===== */
    {
      file: 'text/extract-urls.html',
      name: 'URL Extractor',
      title: 'URL Extractor - Pull Links Out of Any Text | CalcHub',
      ogTitle: 'URL Extractor - Pull Links Out of Any Text',
      description: 'Free URL extractor. Find every link in a block of text or HTML, deduplicate and sort the results, entirely in your browser.',
      keywords: 'URL extractor, extract links from text, find URLs, link extractor, get all links, URL parser',
      features: 'Regex-based URL extraction, deduplication, sorting, browser-only processing',
      howto: [
        { name: 'Paste your text or HTML', text: 'Drop in any content containing links.' },
        { name: 'Extract', text: 'Every URL is found and listed.' },
        { name: 'Copy the results', text: 'Deduplicated and sorted links are ready to copy.' },
      ],
      body: [
        { h2: 'Getting every link out of a block of text', id: 'what' },
        { lead: 'This tool scans text or HTML source and pulls out every URL it contains, removing duplicates and sorting the results. It saves a great deal of manual copying when auditing a page, checking a document\'s references, or cleaning up an export.' },

        { takeaways: [
          'Matches http and https URLs, with query strings and fragments preserved.',
          'Results are deduplicated and sorted.',
          'Trailing punctuation is a common source of malformed matches.',
          'Extraction is not validation - a well-formed URL may still be dead.',
          'Everything runs locally in your browser.',
        ] },

        { h2: 'What gets matched', id: 'method' },
        { p: 'The pattern looks for a scheme, followed by a host, followed by an optional path, query and fragment:' },
        { formula: 'https?:\\/\\/[^\\s"\'&lt;&gt;)]+' },
        { table: {
          head: ['Input', 'Extracted', 'Note'],
          rows: [
            ['https://example.com', 'https://example.com', 'Standard'],
            ['http://a.com/path?q=1#top', 'Full URL with query and fragment', 'Query strings preserved'],
            ['&lt;a href="https://x.com"&gt;', 'https://x.com', 'Works on raw HTML'],
            ['See https://example.com.', 'https://example.com', 'Trailing full stop trimmed'],
            ['www.example.com', 'Not matched', 'No scheme'],
            ['ftp://files.example.com', 'Not matched', 'Only http and https'],
          ],
        } },
        { callout: '<strong>Trailing punctuation is the classic extraction bug.</strong> In the sentence "Visit https://example.com." the full stop is not part of the URL, but a naive pattern grabs it. Parentheses cause the same problem - a URL inside brackets often ends up with a stray closing bracket attached. Always eyeball the last character of extracted URLs.' },

        { h2: 'Anatomy of a URL', id: 'anatomy' },
        { p: 'Understanding the parts helps when you need to filter or clean the results:' },
        { table: {
          head: ['Part', 'Example', 'What it is'],
          rows: [
            ['Scheme', 'https', 'The protocol used'],
            ['Subdomain', 'blog', 'An optional prefix on the host'],
            ['Domain', 'example', 'The registered name'],
            ['TLD', '.com', 'The top-level domain'],
            ['Port', ':8080', 'Optional; defaults to 80 or 443'],
            ['Path', '/articles/2026/post', 'Location of the resource'],
            ['Query string', '?utm_source=news&id=5', 'Parameters after the question mark'],
            ['Fragment', '#section-2', 'An in-page anchor, never sent to the server'],
          ],
        } },

        { h2: 'Common uses', id: 'uses' },
        { ul: [
          '<strong>Auditing outbound links</strong> on a page before publishing.',
          '<strong>Collecting references</strong> from a research document.',
          '<strong>Extracting links from an email or chat export</strong> to check them.',
          '<strong>Building a list of URLs to submit</strong> to a crawler or link checker.',
          '<strong>Finding tracking parameters</strong> across a set of campaign links.',
          '<strong>Migration work,</strong> where you need every URL referenced in old content.',
        ] },

        { h2: 'Cleaning tracking parameters', id: 'tracking' },
        { p: 'Extracted URLs frequently carry campaign parameters that are irrelevant to the destination. The common ones are worth recognising:' },
        { table: {
          head: ['Parameter', 'Added by', 'Safe to strip?'],
          rows: [
            ['utm_source, utm_medium, utm_campaign', 'Google Analytics tagging', 'Yes, for reference purposes'],
            ['fbclid', 'Facebook click tracking', 'Yes'],
            ['gclid', 'Google Ads click tracking', 'Yes'],
            ['ref, referrer', 'Various referral schemes', 'Usually'],
            ['?id=, ?page=', 'Application parameters', 'No - often required'],
          ],
          note: 'Strip tracking parameters when storing URLs for reference, but be careful: some applications use query parameters that genuinely identify the page. Removing those breaks the link.',
        } },
        { p: 'The <a href="../seo/utm-builder.html">UTM builder</a> is the corresponding tool for constructing tagged links properly in the first place.' },

        { h2: 'Extraction is not validation', id: 'validation' },
        { ul: [
          '<strong>A well-formed URL can be completely dead.</strong> The pattern checks shape, not existence.',
          '<strong>Links rot steadily.</strong> A meaningful proportion of links in any document more than a few years old will have broken.',
          '<strong>Redirects hide the real destination.</strong> Shortened links in particular reveal nothing about where they lead.',
          '<strong>Never open an extracted URL blindly</strong> if the source text was untrusted - check the domain first.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How does the URL extractor work?', a: 'It scans your text with a regular expression matching http and https URLs, capturing the scheme, host, path, query string and fragment. Matches are then deduplicated and sorted alphabetically.' },
        { q: 'Does it extract URLs from HTML?', a: 'Yes. It works on raw HTML source as well as plain text, so pasting a page\'s source will pull out the URLs from href and src attributes along with any written in the visible text.' },
        { q: 'Why do some extracted URLs have a stray full stop or bracket?', a: 'Because punctuation immediately after a URL is ambiguous - a pattern cannot always tell whether a trailing dot belongs to the URL or ends the sentence. The same applies to closing brackets. It is worth checking the last character of extracted links.' },
        { q: 'Will it find URLs without http or https?', a: 'No. Bare hostnames such as www.example.com are not matched, because requiring a scheme avoids enormous numbers of false positives from ordinary text containing dots. Add the scheme first if you need those included.' },
        { q: 'Does it check whether the links work?', a: 'No. It extracts URLs based on their shape only. A perfectly well-formed URL can point to a page that no longer exists. Use a dedicated link checker to test whether they actually resolve.' },
        { q: 'Should I remove tracking parameters from extracted URLs?', a: 'Usually yes when storing links for reference - utm_source, fbclid and gclid add nothing to the destination. Be careful with parameters like ?id= or ?page=, which often identify the actual content and cannot be removed without breaking the link.' },
        { q: 'Is it safe to open extracted URLs?', a: 'Only if you trust the source. Check the domain before clicking anything extracted from untrusted text, and be especially wary of shortened links, which reveal nothing about their destination until you follow them.' },
        { q: 'Is my text uploaded anywhere?', a: 'No. Extraction runs entirely in your browser and nothing is transmitted or stored. Closing the tab discards everything.' },
      ],
      related: R('emails', 'slug', 'regex', 'word', 'char', 'spaces', 'html', 'kd'),
    },

    /* ================================================== HTML TEXT ======== */
    {
      file: 'text/html-text.html',
      name: 'HTML to Text Converter',
      title: 'HTML to Text Converter - Strip Tags Both Ways | CalcHub',
      ogTitle: 'HTML to Text Converter - Strip Tags Both Ways',
      description: 'Free HTML to text converter. Strip HTML tags to get clean plain text, or wrap plain text in basic HTML markup, instantly in your browser.',
      keywords: 'html to text, strip html tags, remove html, text to html converter, html tag remover, plain text extractor',
      features: 'Strip tags to plain text, wrap text in HTML, entity decoding',
      howto: [
        { name: 'Paste your content', text: 'Enter HTML to strip, or plain text to wrap.' },
        { name: 'Choose a direction', text: 'HTML to text, or text to HTML.' },
        { name: 'Copy the result', text: 'The converted output appears immediately.' },
      ],
      body: [
        { h2: 'Converting between HTML and plain text', id: 'what' },
        { lead: 'This tool works in both directions. Strip HTML to pull clean readable text out of markup, or wrap plain text in basic HTML paragraphs to get valid markup from a draft.' },

        { takeaways: [
          'Stripping tags leaves the text content and decodes HTML entities.',
          'Block-level elements become line breaks; inline elements do not.',
          'Script and style contents are removed entirely, not converted to text.',
          'Wrapping text in HTML escapes the reserved characters so they display correctly.',
          'Stripping tags is not the same as sanitising untrusted input.',
        ] },

        { h2: 'HTML to text', id: 'html-to-text' },
        { p: 'Stripping HTML involves more than deleting anything between angle brackets:' },
        { ol: [
          '<strong>Remove script and style blocks entirely,</strong> including their contents, which are code rather than readable text.',
          '<strong>Convert block-level elements to line breaks</strong> so paragraph structure survives.',
          '<strong>Remove all remaining tags,</strong> keeping the text between them.',
          '<strong>Decode HTML entities</strong> - &amp;amp; becomes &amp;, &amp;nbsp; becomes a space.',
          '<strong>Collapse excess whitespace,</strong> since HTML source is usually indented.',
        ] },
        { table: {
          head: ['HTML input', 'Plain text output'],
          rows: [
            ['&lt;p&gt;Hello &lt;strong&gt;world&lt;/strong&gt;&lt;/p&gt;', 'Hello world'],
            ['&lt;h1&gt;Title&lt;/h1&gt;&lt;p&gt;Body&lt;/p&gt;', 'Title ⏎ Body'],
            ['&lt;a href="#"&gt;Click&lt;/a&gt;', 'Click'],
            ['Fish &amp;amp; chips', 'Fish & chips'],
            ['&lt;script&gt;alert(1)&lt;/script&gt;Text', 'Text'],
            ['&lt;br&gt;', 'A line break'],
          ],
        } },
        { callout: '<strong>Links lose their destination.</strong> Stripping tags keeps the anchor text but discards the href entirely, so "&lt;a href=&quot;https://example.com&quot;&gt;click here&lt;/a&gt;" becomes just "click here". If you need the URLs, run the HTML through the <a href="../text/extract-urls.html">URL extractor</a> first.' },

        { h2: 'Text to HTML', id: 'text-to-html' },
        { p: 'Going the other way wraps text in basic markup and escapes anything that would otherwise be interpreted as HTML:' },
        { table: {
          head: ['Character', 'Escaped as', 'Why'],
          rows: [
            ['&lt;', '&amp;lt;', 'Would otherwise start a tag'],
            ['&gt;', '&amp;gt;', 'Would otherwise close a tag'],
            ['&amp;', '&amp;amp;', 'Starts an entity reference'],
            ['"', '&amp;quot;', 'Can break out of an attribute'],
            ["'", '&amp;#39;', 'Can break out of an attribute'],
          ],
          note: 'Blank lines become paragraph breaks and single line breaks become <br> tags, which mirrors how most people expect plain text to translate.',
        } },

        { h2: 'Block versus inline elements', id: 'elements' },
        { p: 'Whether an element becomes a line break depends on how it displays:' },
        { ul: [
          '<strong>Block elements</strong> - p, div, h1 to h6, li, tr, blockquote, section - start on a new line, so they become line breaks.',
          '<strong>Inline elements</strong> - span, a, strong, em, code, small - flow within a line, so they leave no trace at all.',
          '<strong>Void elements</strong> - br produces a break, hr often becomes a separator, img may leave its alt text or nothing.',
        ] },

        { h2: 'Where this is useful', id: 'uses' },
        { ul: [
          '<strong>Getting clean text out of a web page</strong> without the formatting noise.',
          '<strong>Preparing a plain-text version of an HTML email,</strong> which improves deliverability.',
          '<strong>Extracting content for word counting</strong> or readability analysis.',
          '<strong>Cleaning content pasted from a word processor,</strong> which carries enormous amounts of junk markup.',
          '<strong>Converting a draft into valid HTML</strong> to paste into a CMS.',
          '<strong>Producing accessible text alternatives</strong> from rich content.',
        ] },

        { h2: 'Stripping tags is not sanitising', id: 'security' },
        { callout: '<strong>Do not rely on tag stripping as an XSS defence.</strong> Removing tags from untrusted input is not the same as sanitising it. Attackers have many ways to smuggle executable content past naive strippers - malformed tags, unusual encodings, event handlers in surviving attributes. For user-generated content, use an established sanitising library with an allow-list of permitted elements and attributes, and escape on output.', warn: true },
        { p: 'This tool is a convenience for content you control, not a security boundary.' },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'How do I strip HTML tags from text?', a: 'Paste the HTML into the tool and choose the HTML to text direction. It removes script and style blocks entirely, converts block-level elements to line breaks, strips remaining tags, decodes HTML entities and collapses excess whitespace.' },
        { q: 'Does stripping tags keep the link URLs?', a: 'No. Only the anchor text survives, so a link becomes just the words that were clickable. If you need the destinations too, run the HTML through a URL extractor before stripping the tags.' },
        { q: 'What happens to HTML entities?', a: 'They are decoded back to the characters they represent - &amp;amp; becomes an ampersand, &amp;nbsp; becomes a space, &amp;lt; becomes a less-than sign. Leaving them encoded would produce text full of visible entity codes.' },
        { q: 'Why do some tags create line breaks and others do not?', a: 'Because block-level elements such as p, div and h1 start on a new line in rendered HTML, so a line break preserves that structure. Inline elements such as span, strong and a flow within a line, so removing them leaves no gap.' },
        { q: 'Is stripping HTML tags enough to make user input safe?', a: 'No. Tag stripping is not sanitisation. Attackers can smuggle executable content past naive strippers using malformed tags, unusual encodings or surviving event handlers. Use an established sanitising library with an allow-list, and escape on output.' },
        { q: 'How do I convert plain text into HTML?', a: 'Choose the text to HTML direction. Blank lines become paragraph tags, single line breaks become br tags, and reserved characters such as angle brackets and ampersands are escaped so they display as intended rather than being parsed as markup.' },
        { q: 'Can I use this to clean text pasted from Word?', a: 'Yes, and it is one of the better uses for it. Word carries a very large amount of proprietary markup into any paste. Converting to plain text and then back to HTML strips all of it and leaves clean, minimal markup.' },
        { q: 'Is my content uploaded anywhere?', a: 'No. Conversion runs entirely in your browser and nothing is transmitted or stored. Closing the tab discards it.' },
      ],
      related: R('md', 'spaces', 'urls', 'case', 'word', 'char', 'slug', 'lorem'),
    },

    /* ================================================== MARKDOWN ========= */
    {
      file: 'text/markdown-html.html',
      name: 'Markdown to HTML Converter',
      title: 'Markdown to HTML Converter - Both Directions | CalcHub',
      ogTitle: 'Markdown to HTML Converter - Both Directions',
      description: 'Free Markdown to HTML converter with live preview. Convert Markdown to clean HTML or turn HTML back into Markdown, in your browser.',
      keywords: 'markdown to html, html to markdown, markdown converter, md to html, markdown preview, markdown editor',
      features: 'Two-way conversion with live preview, common Markdown syntax support',
      howto: [
        { name: 'Paste your content', text: 'Enter Markdown to convert, or HTML to convert back.' },
        { name: 'Choose a direction', text: 'Markdown to HTML, or HTML to Markdown.' },
        { name: 'Copy or preview', text: 'The converted output and a live preview appear immediately.' },
      ],
      body: [
        { h2: 'What is Markdown?', id: 'what' },
        { lead: 'Markdown is a lightweight markup language created by John Gruber in 2004. Its guiding principle is that the source should be readable as plain text - you can understand a Markdown document without rendering it, which is not true of HTML.' },
        { p: 'It has become the default format for technical writing: README files, documentation sites, static blogs, GitHub issues, Discord and Slack messages, and most note-taking applications all use some form of it.' },

        { takeaways: [
          'Markdown converts to HTML; it is a shorthand, not a replacement.',
          'The original spec was loose, so CommonMark was created to standardise it.',
          'GitHub Flavored Markdown adds tables, strikethrough and task lists.',
          'Raw HTML is valid inside Markdown for anything the syntax cannot express.',
          'Different renderers produce different output for the same ambiguous source.',
        ] },

        { h2: 'Markdown syntax reference', id: 'syntax' },
        { table: {
          head: ['Element', 'Markdown', 'HTML output'],
          rows: [
            ['Heading 1', '# Title', '&lt;h1&gt;Title&lt;/h1&gt;'],
            ['Heading 2', '## Subtitle', '&lt;h2&gt;Subtitle&lt;/h2&gt;'],
            ['Bold', '**text**', '&lt;strong&gt;text&lt;/strong&gt;'],
            ['Italic', '*text*', '&lt;em&gt;text&lt;/em&gt;'],
            ['Bold italic', '***text***', '&lt;strong&gt;&lt;em&gt;text&lt;/em&gt;&lt;/strong&gt;'],
            ['Link', '[text](url)', '&lt;a href="url"&gt;text&lt;/a&gt;'],
            ['Image', '![alt](src)', '&lt;img src="src" alt="alt"&gt;'],
            ['Inline code', '`code`', '&lt;code&gt;code&lt;/code&gt;'],
            ['Code block', '```lang ... ```', '&lt;pre&gt;&lt;code&gt;...&lt;/code&gt;&lt;/pre&gt;'],
            ['Blockquote', '&gt; quoted', '&lt;blockquote&gt;quoted&lt;/blockquote&gt;'],
            ['Bullet list', '- item', '&lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;'],
            ['Numbered list', '1. item', '&lt;ol&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ol&gt;'],
            ['Horizontal rule', '---', '&lt;hr&gt;'],
            ['Line break', 'Two trailing spaces', '&lt;br&gt;'],
          ],
        } },

        { h2: 'GitHub Flavored Markdown extras', id: 'gfm' },
        { table: {
          head: ['Element', 'Syntax'],
          rows: [
            ['Table', '| A | B |<br>| --- | --- |<br>| 1 | 2 |'],
            ['Strikethrough', '~~deleted~~'],
            ['Task list', '- [x] done<br>- [ ] to do'],
            ['Autolink', 'https://example.com becomes clickable'],
            ['Fenced code with language', '```js for syntax highlighting'],
            ['Footnote', 'Text[^1] with [^1]: the note below'],
          ],
          note: 'These are extensions, not part of the original Markdown or of CommonMark. Support varies by renderer, so check before relying on them outside GitHub.',
        } },

        { h2: 'Why renderers disagree', id: 'flavours' },
        { p: 'Gruber\'s original specification was written informally and left many cases undefined, which meant different implementations produced different HTML from the same source. CommonMark was created specifically to fix this with a rigorous specification and a comprehensive test suite.' },
        { table: {
          head: ['Flavour', 'Basis', 'Notable additions'],
          rows: [
            ['Original Markdown', 'Gruber, 2004', 'The base syntax; ambiguous in places'],
            ['CommonMark', 'Standardised spec', 'Precise rules, no new syntax'],
            ['GitHub Flavored', 'CommonMark', 'Tables, task lists, strikethrough, autolinks'],
            ['MultiMarkdown', 'Original', 'Footnotes, citations, metadata'],
            ['Markdown Extra', 'Original', 'Tables, definition lists, attributes'],
          ],
        } },
        { callout: '<strong>The classic ambiguity.</strong> Does `*a*b*` produce emphasised "a" followed by "b*", or something else? The original spec did not say, and implementations differed. CommonMark defines an answer for every such case, which is why it is the sensible base for any new tool.' },

        { h2: 'Practical tips', id: 'tips' },
        { ul: [
          '<strong>Leave a blank line between blocks.</strong> Most Markdown confusion comes from missing blank lines around lists, headings and code fences.',
          '<strong>Use `-` consistently for bullets.</strong> Mixing `-`, `*` and `+` can create separate lists unintentionally.',
          '<strong>Indent nested lists by two or four spaces</strong> and stay consistent - inconsistent indentation is the most common list bug.',
          '<strong>Use fenced code blocks with a language tag</strong> rather than four-space indentation; they are clearer and enable highlighting.',
          '<strong>Escape literal asterisks and underscores</strong> with a backslash when you mean the character rather than emphasis.',
          '<strong>Raw HTML is allowed</strong> for anything Markdown cannot express, though some renderers strip it for security.',
        ] },
        { callout: PRIVACY },
      ],
      faq: [
        { q: 'What is Markdown?', a: 'A lightweight markup language created by John Gruber in 2004, designed so the source reads naturally as plain text. It converts to HTML and has become the standard for README files, documentation, static blogs and most note-taking applications.' },
        { q: 'How do I convert Markdown to HTML?', a: 'Paste your Markdown into the tool and choose the Markdown to HTML direction. The converted markup appears immediately alongside a live preview showing how it will render.' },
        { q: 'Can I convert HTML back to Markdown?', a: 'Yes, though the conversion is imperfect by nature. HTML can express things Markdown cannot - arbitrary attributes, nested inline styles, custom elements - so complex markup either becomes raw HTML inside the Markdown or loses detail.' },
        { q: 'What is CommonMark?', a: 'A rigorous specification of Markdown created because Gruber\'s original description left many cases undefined, causing different renderers to produce different output from identical source. CommonMark defines precise rules and ships a comprehensive test suite.' },
        { q: 'What is GitHub Flavored Markdown?', a: 'GitHub\'s extension of CommonMark, adding tables, task lists, strikethrough, automatic linking of bare URLs and fenced code blocks with language tags. These are extensions, so support varies outside GitHub.' },
        { q: 'How do I create a table in Markdown?', a: 'Use pipes to separate columns and a row of dashes to separate the header from the body. Tables are a GitHub Flavored Markdown extension rather than part of the original syntax, so they will not render in every Markdown processor.' },
        { q: 'Can I use HTML inside Markdown?', a: 'Yes. Raw HTML is valid inside Markdown and is the usual escape hatch for anything the syntax cannot express. Be aware that some renderers strip HTML for security reasons, particularly when processing untrusted user content.' },
        { q: 'How do I force a line break in Markdown?', a: 'End the line with two spaces, or use a backslash at the end of the line in CommonMark. A single newline without either is treated as a soft wrap and joins the lines into one paragraph, which surprises people regularly.' },
      ],
      related: R('html', 'case', 'spaces', 'word', 'char', 'lorem', 'slug', 'title'),
    },
  ],
};
