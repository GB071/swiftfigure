/**
 * Content pack: developer data-format tools (JSON, CSV, XML, URL, regex).
 */

const related = {
  json:   { href: '../developer/json-formatter.html', icon: '{}', title: 'JSON Formatter', color: '' },
  jsonv:  { href: '../developer/json-validator.html', icon: '✓', title: 'JSON Validator', color: 'blue' },
  j2c:    { href: '../developer/json-to-csv.html', icon: '📊', title: 'JSON to CSV', color: 'purple' },
  c2j:    { href: '../developer/csv-to-json.html', icon: '📋', title: 'CSV to JSON', color: 'orange' },
  xml:    { href: '../developer/xml-formatter.html', icon: '📄', title: 'XML Formatter', color: 'pink' },
  url:    { href: '../developer/url-encode-decode.html', icon: '🔗', title: 'URL Encode', color: '' },
  regex:  { href: '../developer/regex-tester.html', icon: '⚡', title: 'Regex Tester', color: 'purple' },
  b64:    { href: '../security/base64.html', icon: '🔤', title: 'Base64', color: 'orange' },
  jwt:    { href: '../security/jwt-decoder.html', icon: '🎫', title: 'JWT Decoder', color: 'pink' },
  css:    { href: '../developer/css-minifier.html', icon: '🎨', title: 'CSS Minifier', color: 'blue' },
  js:     { href: '../developer/js-minifier.html', icon: '📦', title: 'JS Minifier', color: '' },
  emails: { href: '../text/extract-emails.html', icon: '📧', title: 'Extract Emails', color: 'pink' },
  urls:   { href: '../text/extract-urls.html', icon: '🌐', title: 'Extract URLs', color: 'blue' },
  hash:   { href: '../security/hash-generator.html', icon: '#️⃣', title: 'Hash Generator', color: 'purple' },
};
const R = (...k) => k.map((x) => related[x]);

const LOCAL = '<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service.';

module.exports = {
  categoryId: 'developer',
  categoryName: 'Developer Tools',
  appCategory: 'DeveloperApplication',

  pages: [

    /* ================================================== JSON FORMATTER === */
    {
      file: 'developer/json-formatter.html',
      name: 'JSON Formatter',
      title: 'JSON Formatter - Pretty Print &amp; Minify JSON | CalcHub',
      ogTitle: 'JSON Formatter - Pretty Print &amp; Minify',
      description: 'Free JSON formatter and minifier. Pretty-print JSON with proper indentation or compress it to one line, validated in your browser.',
      keywords: 'JSON formatter, JSON beautifier, pretty print JSON, JSON minifier, format JSON online, JSON viewer',
      features: 'Pretty printing with indentation, minification, syntax validation',
      howto: [
        { name: 'Paste your JSON', text: 'Drop in the JSON you want to format.' },
        { name: 'Choose format or minify', text: 'Pretty-print for readability, or minify for transport.' },
        { name: 'Copy the result', text: 'The formatted output is ready to copy.' },
      ],
      body: [
        { h2: 'What is JSON?', id: 'what' },
        { lead: 'JSON - JavaScript Object Notation - is the dominant data interchange format on the web. It is human-readable, maps cleanly onto the data structures of almost every programming language, and is far less verbose than the XML it largely replaced.' },
        { p: 'Minified JSON is what travels over the network: no whitespace, no line breaks, everything on one line. That is efficient for machines and unreadable for people, which is what a formatter fixes.' },

        { takeaways: [
          'Pretty-printing adds indentation for reading; minifying strips it for transport.',
          'JSON supports six value types: string, number, boolean, null, object and array.',
          'Keys must be double-quoted strings - single quotes are invalid.',
          'Trailing commas and comments are not allowed in standard JSON.',
          'Formatting changes only whitespace; the data is identical.',
        ] },

        { h2: 'JSON data types', id: 'types' },
        { table: {
          head: ['Type', 'Example', 'Notes'],
          rows: [
            ['String', '"hello"', 'Double quotes only; single quotes are invalid'],
            ['Number', '42, -3.14, 1.2e10', 'No leading zeros, no NaN, no Infinity'],
            ['Boolean', 'true, false', 'Lowercase only'],
            ['Null', 'null', 'Lowercase only'],
            ['Object', '{"key": "value"}', 'Unordered set of key-value pairs'],
            ['Array', '[1, 2, 3]', 'Ordered list; may mix types'],
          ],
          note: 'There is no date type in JSON. Dates are conventionally sent as ISO 8601 strings such as "2026-09-14T10:30:00Z".',
        } },

        { h2: 'Formatted versus minified', id: 'compare' },
        { p: 'The same data, both ways:' },
        { formula: 'Minified:<br>{"name":"Ada","age":36,"tags":["dev","math"]}<br><br>Formatted:<br>{<br>&nbsp;&nbsp;"name": "Ada",<br>&nbsp;&nbsp;"age": 36,<br>&nbsp;&nbsp;"tags": ["dev", "math"]<br>}' },
        { ul: [
          '<strong>Minify</strong> for API responses, network payloads and anything sent at volume - whitespace is pure overhead.',
          '<strong>Format</strong> for configuration files, documentation, debugging and anything stored in version control, where a readable diff matters.',
        ] },

        { h2: 'Common JSON mistakes', id: 'mistakes' },
        { table: {
          head: ['Invalid', 'Valid', 'Why'],
          rows: [
            ["{name: \"Ada\"}", '{"name": "Ada"}', 'Keys must be quoted strings'],
            ["{'name': 'Ada'}", '{"name": "Ada"}', 'Single quotes are not JSON'],
            ['{"a": 1,}', '{"a": 1}', 'Trailing commas are not allowed'],
            ['// a comment', '(remove it)', 'JSON has no comment syntax'],
            ['{"n": 007}', '{"n": 7}', 'Leading zeros are invalid'],
            ['{"n": .5}', '{"n": 0.5}', 'A number must start with a digit'],
            ['{"n": NaN}', '{"n": null}', 'NaN and Infinity are not JSON values'],
            ['{"s": "line\nbreak"}', '{"s": "line\\nbreak"}', 'Literal newlines must be escaped'],
          ],
        } },
        { callout: '<strong>JSON is stricter than JavaScript.</strong> Much of what is legal in a JavaScript object literal - unquoted keys, single quotes, trailing commas, comments, functions - is invalid JSON. This catches people constantly, because the syntax looks so similar. If you need comments in a config file, JSON5 or YAML are the usual answers.' },

        { h2: 'Escape sequences', id: 'escapes' },
        { table: {
          head: ['Character', 'Escape', 'Meaning'],
          rows: [
            ['"', '\\"', 'Double quote inside a string'],
            ['\\', '\\\\', 'Literal backslash'],
            ['/', '\\/', 'Optional; only needed to avoid ending a script tag'],
            ['Newline', '\\n', 'Line feed'],
            ['Tab', '\\t', 'Horizontal tab'],
            ['Carriage return', '\\r', ''],
            ['Any Unicode', '\\uXXXX', 'Four hex digits'],
          ],
          note: 'Control characters below U+0020 must always be escaped. Everything else can appear literally in a UTF-8 encoded document.',
        } },

        { h2: 'Indentation conventions', id: 'indentation' },
        { ul: [
          '<strong>Two spaces</strong> is the most common convention and the default in most tooling.',
          '<strong>Four spaces</strong> suits deeply nested structures where two becomes hard to follow.',
          '<strong>Tabs</strong> let each developer choose their own display width, but render inconsistently in some viewers.',
          '<strong>Minified</strong> for anything that travels over a network.',
        ] },
        { p: 'For files kept in version control, consistent formatting matters more than which convention you pick - a reformat that changes every line makes the real change impossible to review.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What does formatting JSON do?', a: 'It adds indentation and line breaks so the structure is readable, without changing any of the data. Minifying does the reverse, stripping every unnecessary character to produce the smallest possible payload. Both represent exactly the same data.' },
        { q: 'Why is my JSON invalid?', a: 'The most common causes are unquoted keys, single quotes instead of double, a trailing comma after the last element, or comments - none of which JSON permits despite all being legal in JavaScript. The formatter reports the position of the first error.' },
        { q: 'Can JSON have comments?', a: 'No. Standard JSON has no comment syntax, which is a deliberate design decision that frequently frustrates people writing configuration files. JSON5, JSONC and YAML all support comments if you need them.' },
        { q: 'Are trailing commas allowed in JSON?', a: 'No. A comma after the final element of an array or object is invalid, even though JavaScript allows it. This is one of the most common causes of parse errors for developers used to writing object literals.' },
        { q: 'How do I represent a date in JSON?', a: 'There is no date type, so dates are conventionally sent as ISO 8601 strings such as "2026-09-14T10:30:00Z". Unix timestamps as numbers are the other common approach. Either way, both ends must agree on the convention.' },
        { q: 'Should I minify JSON in production?', a: 'For API responses and network payloads, yes - whitespace is pure transfer overhead at volume. For configuration files and anything in version control, keep it formatted so diffs remain reviewable. Compression at the transport layer reduces the difference considerably either way.' },
        { q: 'How many spaces should I indent JSON by?', a: 'Two is the most common convention and the default in most tooling. Four suits deeply nested structures. What matters most is consistency within a project, since a reformat that touches every line makes real changes impossible to review.' },
        { q: 'Is my JSON sent to a server?', a: 'No. Formatting and validation happen entirely in your browser. Nothing is uploaded or stored, which matters when the payload you are debugging contains real customer data.' },
      ],
      related: R('jsonv', 'j2c', 'c2j', 'xml', 'regex', 'url', 'b64', 'jwt'),
    },

    /* ================================================== JSON VALIDATOR === */
    {
      file: 'developer/json-validator.html',
      name: 'JSON Validator',
      title: 'JSON Validator - Find Syntax Errors With Line Numbers | CalcHub',
      ogTitle: 'JSON Validator - Find Syntax Errors',
      description: 'Free JSON validator that pinpoints syntax errors with line numbers and explains what went wrong, all processed in your browser.',
      keywords: 'JSON validator, validate JSON, JSON syntax checker, JSON error, JSON lint, check JSON online',
      features: 'Syntax validation with line numbers, error explanation, browser-only',
      howto: [
        { name: 'Paste your JSON', text: 'Drop in the JSON you want to check.' },
        { name: 'Read the result', text: 'Valid JSON is confirmed; invalid JSON gets an error with its position.' },
        { name: 'Fix and re-check', text: 'Correct the reported issue and validate again.' },
      ],
      body: [
        { h2: 'What validation checks', id: 'what' },
        { lead: 'A JSON validator confirms that a document conforms to the JSON grammar. It checks syntax only - that brackets balance, strings are properly quoted, and values are of legal types. It cannot tell you whether the data is correct, complete or sensible.' },
        { p: 'That distinction matters. <code>{"age": "forty"}</code> is perfectly valid JSON, and also probably a bug. Validating structure is the job of JSON Schema, which is a separate layer.' },

        { takeaways: [
          'Validation checks grammar, not meaning.',
          'The reported error position is where parsing failed, not always where the mistake is.',
          'Unbalanced brackets are typically reported far from the actual problem.',
          'JSON Schema validates structure and types; syntax validation does not.',
          'A byte order mark at the start of a file is a classic invisible cause of failure.',
        ] },

        { h2: 'Error messages and what they mean', id: 'errors' },
        { table: {
          head: ['Error', 'Usual cause'],
          rows: [
            ['Unexpected token } in JSON', 'A trailing comma before the closing brace'],
            ['Unexpected end of JSON input', 'A bracket or brace was never closed'],
            ['Unexpected token \' in JSON', 'Single quotes used instead of double'],
            ['Expected property name or }', 'An unquoted key, or a stray comma'],
            ['Unexpected non-whitespace character after JSON', 'Two JSON documents concatenated, or trailing content'],
            ['Unexpected token < in JSON', 'The response was HTML - often an error page, not JSON'],
            ['Bad control character in string literal', 'A literal newline or tab inside a string'],
          ],
        } },
        { callout: '<strong>"Unexpected token &lt; in JSON at position 0" is the most-searched JSON error for a reason.</strong> It almost never indicates a JSON problem. It means your code tried to parse an HTML page as JSON - usually a 404 page, a login redirect, or a server error page returned where an API response was expected. Check the actual HTTP status and response body before looking at your parsing code.' },

        { h2: 'Why the error position can mislead', id: 'positions' },
        { p: 'A parser reports where it could no longer continue, which is not necessarily where the mistake is. If you forget a closing brace on line 5, the parser happily reads on and only fails at the end of the file - reporting line 500 for a problem on line 5.' },
        { ul: [
          '<strong>For "unexpected end of input",</strong> look for an unclosed bracket, brace or quote somewhere <em>before</em> the reported point.',
          '<strong>For a reported line that looks fine,</strong> check the lines immediately above it.',
          '<strong>Use a formatter</strong> - pretty-printing makes unbalanced structure visually obvious.',
          '<strong>Bisect large documents.</strong> Cut the file in half and validate each part to narrow the search.',
        ] },

        { h2: 'Invisible causes of failure', id: 'invisible' },
        { table: {
          head: ['Problem', 'Symptom', 'Fix'],
          rows: [
            ['Byte order mark (U+FEFF)', 'Fails at position 0 despite looking valid', 'Save the file as UTF-8 without BOM'],
            ['Smart quotes from a word processor', 'Unexpected token error', 'Replace with straight double quotes'],
            ['Non-breaking space', 'Unexpected token error', 'Replace with a normal space'],
            ['Literal tab inside a string', 'Bad control character', 'Escape it as \\t'],
            ['Windows line endings inside strings', 'Bad control character', 'Escape as \\r\\n'],
            ['Truncated response', 'Unexpected end of input', 'Check for a size or timeout limit upstream'],
          ],
        } },
        { callout: '<strong>The BOM problem is genuinely maddening.</strong> A byte order mark is an invisible three-byte prefix that some Windows editors add when saving UTF-8. The file looks identical in every viewer, but the parser sees an unexpected character at position 0. If your JSON looks perfect and still fails immediately, this is the first thing to check.', warn: true },

        { h2: 'Syntax validation versus schema validation', id: 'schema' },
        { table: {
          head: ['', 'Syntax validation', 'JSON Schema validation'],
          rows: [
            ['Checks', 'Grammar and structure', 'Types, required fields, formats, ranges'],
            ['Catches a missing bracket', 'Yes', 'Yes, indirectly'],
            ['Catches a missing required field', 'No', 'Yes'],
            ['Catches a string where a number belongs', 'No', 'Yes'],
            ['Catches an invalid email format', 'No', 'Yes'],
            ['Needs a schema definition', 'No', 'Yes'],
          ],
          note: 'This tool does syntax validation. If you need to guarantee that an API payload has the right shape, JSON Schema is the appropriate tool and is supported by libraries in every major language.',
        } },

        { h2: 'Avoiding invalid JSON in the first place', id: 'prevention' },
        { ol: [
          '<strong>Never build JSON by string concatenation.</strong> Use your language\'s serialiser, which escapes correctly every time.',
          '<strong>Validate at API boundaries,</strong> not deep inside business logic where the error context is lost.',
          '<strong>Wrap parsing in error handling</strong> and log the raw response when it fails - that is how you discover you were sent HTML.',
          '<strong>Check the content type and status code</strong> before parsing.',
          '<strong>Add a linter to CI</strong> for JSON files kept in version control.',
          '<strong>Use an editor with JSON syntax highlighting,</strong> which catches most mistakes as you type.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What does a JSON validator check?', a: 'It checks that the document follows the JSON grammar - balanced brackets, properly quoted strings, legal value types and correct comma placement. It validates syntax only, not whether the data itself makes sense.' },
        { q: 'What does "Unexpected token < in JSON at position 0" mean?', a: 'That your code tried to parse HTML as JSON. The response was almost certainly a 404 page, a login redirect or a server error page returned where an API response was expected. Check the HTTP status and the raw response body rather than your parsing code.' },
        { q: 'Why does the error point to a line that looks fine?', a: 'Because a parser reports where it could no longer continue, not where the mistake was made. A brace left unclosed on line 5 is only detected at the end of the file. Look above the reported position for unbalanced brackets or quotes.' },
        { q: 'My JSON looks perfect but still fails at position 0. Why?', a: 'Almost certainly a byte order mark - an invisible three-byte prefix some Windows editors add when saving UTF-8. The file looks identical everywhere but the parser sees an unexpected character. Re-save as UTF-8 without BOM.' },
        { q: 'What is the difference between JSON validation and JSON Schema?', a: 'Syntax validation checks that the document parses. JSON Schema checks that it has the right shape - required fields present, values of the correct type, strings matching expected formats. A document can be perfectly valid JSON and still be completely wrong for your application.' },
        { q: 'Why does my JSON fail with "bad control character"?', a: 'Because a literal newline, tab or carriage return appears inside a string. Control characters below U+0020 must be escaped - use \\n for a newline and \\t for a tab rather than the raw character.' },
        { q: 'Can I validate very large JSON files here?', a: 'Yes, subject to your device\'s memory. Validation runs in your browser, so very large files of many megabytes may be slow but will generally work. For files that large, a command-line tool is usually more comfortable.' },
        { q: 'Is my JSON uploaded anywhere?', a: 'No. Validation runs entirely in your browser and nothing is transmitted or stored, which matters when the payload contains real customer or production data.' },
      ],
      related: R('json', 'j2c', 'c2j', 'xml', 'regex', 'jwt', 'url', 'b64'),
    },

    /* ================================================== CSV TO JSON ====== */
    {
      file: 'developer/csv-to-json.html',
      name: 'CSV to JSON Converter',
      title: 'CSV to JSON Converter - Handles Quoted Fields | CalcHub',
      ogTitle: 'CSV to JSON Converter',
      description: 'Free CSV to JSON converter. Turn spreadsheet data into a JSON array, with correct handling of quoted fields and custom delimiters.',
      keywords: 'CSV to JSON, convert CSV to JSON, CSV parser, spreadsheet to JSON, CSV converter online',
      features: 'Header detection, quoted field handling, custom delimiters, browser-only',
      howto: [
        { name: 'Paste your CSV', text: 'Drop in data copied from a spreadsheet or a .csv file.' },
        { name: 'Set the delimiter', text: 'Comma is standard; semicolons and tabs are also common.' },
        { name: 'Copy the JSON', text: 'The converted array of objects appears immediately.' },
      ],
      body: [
        { h2: 'Converting spreadsheet data to JSON', id: 'what' },
        { lead: 'CSV is the universal export format of spreadsheets and databases; JSON is the universal format of APIs and applications. Converting between them is one of the most common data-wrangling tasks there is.' },
        { p: 'The conversion takes the first row as field names and turns every subsequent row into an object, producing an array of objects - the shape almost every API and JavaScript application expects.' },

        { takeaways: [
          'The first row becomes the object keys.',
          'Fields containing commas, quotes or newlines must be quoted in the CSV.',
          'A doubled quote inside a quoted field represents one literal quote.',
          'Everything in CSV is a string - type information is lost on export.',
          'Regional settings mean some spreadsheets export semicolons rather than commas.',
        ] },

        { h2: 'How the conversion works', id: 'example' },
        { formula: 'CSV input:<br>name,age,city<br>Ada,36,London<br>Grace,45,New York<br><br>JSON output:<br>[<br>&nbsp;&nbsp;{"name": "Ada", "age": "36", "city": "London"},<br>&nbsp;&nbsp;{"name": "Grace", "age": "45", "city": "New York"}<br>]' },

        { h2: 'Why CSV parsing is harder than splitting on commas', id: 'parsing' },
        { p: 'The naive approach - split each line on commas - breaks on real data almost immediately. CSV has quoting rules that exist precisely because the delimiter can appear inside the data.' },
        { table: {
          head: ['CSV', 'Correct interpretation', 'Naive split gives'],
          rows: [
            ['a,b,c', 'Three fields', 'Correct'],
            ['"Smith, John",42', 'Two fields', 'Three fields - wrong'],
            ['"She said ""hi""",1', 'Two fields, one containing a quote', 'Mangled'],
            ['"line one\nline two",2', 'Two fields, one with a newline', 'Two broken rows'],
            ['a,,c', 'Three fields, middle empty', 'Correct'],
          ],
          note: 'A proper parser tracks whether it is inside a quoted field, which is the only way to handle delimiters and newlines appearing within data.',
        } },
        { callout: '<strong>The quoting rules in brief.</strong> A field must be quoted if it contains the delimiter, a double quote, or a line break. Inside a quoted field, a literal double quote is written as two consecutive double quotes. These rules come from RFC 4180, which is the nearest thing CSV has to a specification.' },

        { h2: 'Delimiters and regional settings', id: 'delimiters' },
        { table: {
          head: ['Delimiter', 'Name', 'Where you meet it'],
          rows: [
            [',', 'Comma', 'The default in most English-locale exports'],
            [';', 'Semicolon', 'European locales where comma is the decimal separator'],
            ['\\t', 'Tab', 'TSV files; safest for data containing commas'],
            ['|', 'Pipe', 'Common in data warehousing'],
          ],
          note: 'A spreadsheet set to a European locale exports semicolon-separated files by default, because a comma there means a decimal point. This is a very common source of "the file will not import" problems.',
        } },

        { h2: 'Type conversion', id: 'types' },
        { p: 'CSV has no type system - every field is text. When converting to JSON you have to decide whether to preserve that or infer types, and both choices have costs.' },
        { table: {
          head: ['CSV value', 'As a string', 'Type-inferred', 'Risk of inferring'],
          rows: [
            ['42', '"42"', '42', 'None usually'],
            ['007', '"007"', '7', 'Loses leading zeros in ID codes'],
            ['true', '"true"', 'true', 'A literal word "true" becomes a boolean'],
            ['+44 20 7946', '"+44 20 7946"', 'Could become a number', 'Phone numbers corrupted'],
            ['2026-09-14', '"2026-09-14"', 'Could become a date', 'Timezone shifts appear'],
            ['1.50', '"1.50"', '1.5', 'Trailing zero lost on prices'],
          ],
          note: 'This converter keeps values as strings, which is lossless. Convert types deliberately afterwards, where you know what each column actually means.',
        } },
        { callout: '<strong>The leading zero problem is a real-world classic.</strong> Postcodes, product SKUs, phone numbers and account IDs frequently begin with zeros. Any tool that infers types will strip them, silently corrupting every affected record. Spreadsheets do this on import too, which is why so many exported datasets have damaged identifier columns.', warn: true },

        { h2: 'Other things that go wrong', id: 'pitfalls' },
        { ul: [
          '<strong>Encoding.</strong> A file saved as Windows-1252 rather than UTF-8 turns accented characters into mojibake. Always export and read as UTF-8.',
          '<strong>Byte order marks</strong> attach themselves to the first column name, giving you a key like "\\ufeffname" that never matches.',
          '<strong>Duplicate column names</strong> collapse into one key, silently losing a column.',
          '<strong>Inconsistent column counts</strong> between rows, usually from unescaped delimiters in the data.',
          '<strong>Line ending differences</strong> - CRLF versus LF - can leave a stray carriage return at the end of the last field on every row.',
          '<strong>Empty trailing lines</strong> produce an empty final object.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How do I convert CSV to JSON?', a: 'Paste your CSV into the tool. The first row is taken as field names and every subsequent row becomes an object, producing an array of objects - the shape most APIs and JavaScript applications expect.' },
        { q: 'Does it handle commas inside fields?', a: 'Yes. Fields containing the delimiter must be wrapped in double quotes in the CSV, and the parser tracks quoted state correctly. This is why a naive split on commas fails on real data - "Smith, John" is one field, not two.' },
        { q: 'How are quotes inside a field represented?', a: 'A literal double quote inside a quoted field is written as two consecutive double quotes. So "She said ""hi""" is a single field containing: She said "hi". This is the RFC 4180 convention.' },
        { q: 'Why does my CSV use semicolons instead of commas?', a: 'Because it was exported from a spreadsheet set to a European locale, where the comma is the decimal separator. Those locales use semicolons as the field delimiter instead. Set the delimiter option to match your file.' },
        { q: 'Are numbers converted to JSON numbers?', a: 'No, values are kept as strings, which is lossless. Automatic type inference corrupts data - it strips leading zeros from postcodes and SKUs, mangles phone numbers and drops trailing zeros from prices. Convert types deliberately afterwards where you know what each column means.' },
        { q: 'Why do my accented characters look wrong?', a: 'Almost certainly an encoding mismatch - the file was saved as Windows-1252 or Latin-1 rather than UTF-8. Re-export it as UTF-8. This is the usual cause of names appearing with strange character sequences.' },
        { q: 'Can a CSV field contain a line break?', a: 'Yes, provided the field is quoted. A proper parser handles this correctly, keeping the multi-line content as a single field. Tools that split the file on newlines before parsing break badly on such data.' },
        { q: 'Is my data uploaded anywhere?', a: 'No. Conversion runs entirely in your browser. Nothing is transmitted or stored, which matters when the spreadsheet contains customer records or other confidential data.' },
      ],
      related: R('j2c', 'json', 'jsonv', 'xml', 'regex', 'url', 'b64', 'hash'),
    },

    /* ================================================== JSON TO CSV ====== */
    {
      file: 'developer/json-to-csv.html',
      name: 'JSON to CSV Converter',
      title: 'JSON to CSV Converter - Arrays to Spreadsheets | CalcHub',
      ogTitle: 'JSON to CSV Converter',
      description: 'Free JSON to CSV converter. Turn a JSON array into spreadsheet-ready CSV with automatic header detection and proper field escaping.',
      keywords: 'JSON to CSV, convert JSON to CSV, JSON to spreadsheet, JSON to Excel, JSON array to CSV',
      features: 'Automatic header detection, correct escaping, nested key flattening guidance',
      howto: [
        { name: 'Paste your JSON', text: 'Provide a JSON array of objects.' },
        { name: 'Convert', text: 'Keys become column headers and each object becomes a row.' },
        { name: 'Copy or save', text: 'Paste the CSV straight into a spreadsheet.' },
      ],
      body: [
        { h2: 'Turning JSON into a spreadsheet', id: 'what' },
        { lead: 'APIs return JSON; the people who need the data usually want a spreadsheet. This converter takes a JSON array of objects, uses the keys as column headers, and writes one row per object.' },
        { p: 'The conversion is straightforward when the data is flat and rectangular. It gets interesting when the JSON is nested or ragged, which real API responses usually are.' },

        { takeaways: [
          'Input must be an array of objects, not a single object or a bare value.',
          'Object keys become the column headers.',
          'Fields containing commas, quotes or newlines are automatically quoted.',
          'Nested objects and arrays have no natural CSV representation and must be flattened.',
          'Excel needs a UTF-8 BOM to display accented characters correctly.',
        ] },

        { h2: 'How the conversion works', id: 'example' },
        { formula: 'JSON input:<br>[<br>&nbsp;&nbsp;{"name": "Ada", "age": 36},<br>&nbsp;&nbsp;{"name": "Grace", "age": 45}<br>]<br><br>CSV output:<br>name,age<br>Ada,36<br>Grace,45' },

        { h2: 'Escaping rules applied', id: 'escaping' },
        { table: {
          head: ['Value', 'Written as', 'Why'],
          rows: [
            ['Smith, John', '"Smith, John"', 'Contains the delimiter'],
            ['She said "hi"', '"She said ""hi"""', 'Quotes doubled and field wrapped'],
            ['line one\\nline two', '"line one[newline]line two"', 'Contains a line break'],
            ['plain', 'plain', 'No special characters, no quoting needed'],
            ['null', '(empty)', 'Null becomes an empty field'],
          ],
        } },

        { h2: 'The nesting problem', id: 'nesting' },
        { p: 'CSV is a flat, rectangular format. JSON is a tree. There is no lossless way to express a tree in a table, so nested data must be flattened - and every flattening strategy loses something.' },
        { table: {
          head: ['Strategy', 'Example', 'Trade-off'],
          rows: [
            ['Dot-path columns', 'user.address.city', 'Clear, but produces very wide files'],
            ['JSON-encode the value', '{"city":"London"}', 'Lossless but unreadable in a spreadsheet'],
            ['Take one row per array item', 'Repeats parent data on each row', 'Denormalises; row counts multiply'],
            ['Drop nested fields', 'Ignore them entirely', 'Simple, and loses data silently'],
          ],
          note: 'Dot-path flattening is usually the most practical for a human-readable export. For machine round-tripping, keep the JSON.',
        } },
        { callout: '<strong>Ragged objects need a decision too.</strong> If one object has a field the others lack, the CSV needs that column for every row, with empty values where the field was absent. Taking headers from only the first object silently drops data that appears later in the array - a bug that can go unnoticed for a long time.', warn: true },

        { h2: 'Opening the result in Excel', id: 'excel' },
        { ul: [
          '<strong>Accented characters look wrong</strong> unless the file starts with a UTF-8 byte order mark. Excel assumes the system codepage otherwise.',
          '<strong>Leading zeros disappear</strong> - Excel converts 007 to 7 on import. Import as text, or prefix values with an apostrophe.',
          '<strong>Long numbers become scientific notation.</strong> A 16-digit ID displays as 1.23457E+15 and, worse, loses precision permanently once saved.',
          '<strong>Date-like strings get reformatted</strong> according to local settings, so 2026-09-14 may become 14/09/2026 or worse.',
          '<strong>Use Data to  From Text/CSV</strong> rather than double-clicking the file. The import wizard lets you set column types explicitly.',
        ] },
        { callout: '<strong>Excel has silently corrupted real scientific datasets.</strong> Gene names such as SEPT1 and MARCH1 are converted to dates on import, a problem serious enough that researchers eventually renamed the genes. If your identifiers could be mistaken for dates or numbers, always import as text.', warn: true },

        { h2: 'When CSV is the wrong choice', id: 'alternatives' },
        { ul: [
          '<strong>Deeply nested data</strong> - keep it as JSON, or use a format that supports structure.',
          '<strong>Data with mixed types per column</strong> - CSV has no way to express that.',
          '<strong>Very large datasets</strong> - Parquet or a database is far more efficient.',
          '<strong>Data that round-trips programmatically</strong> - CSV loses type information every time.',
          '<strong>Anything with a schema you need to enforce</strong> - CSV has no schema at all.',
        ] },
        { p: 'CSV is best understood as an interchange format for humans and spreadsheets, not as a storage format for applications.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How do I convert JSON to CSV?', a: 'Paste a JSON array of objects into the tool. The object keys become column headers and each object becomes a row, with fields escaped correctly where they contain commas, quotes or line breaks.' },
        { q: 'What JSON structure does it need?', a: 'An array of objects, such as [{"a":1},{"a":2}]. A single object or a bare value has no rows to write. If your API wraps the data in an envelope, extract the array first.' },
        { q: 'How are nested objects handled?', a: 'They have to be flattened, because CSV is a flat rectangular format and JSON is a tree. Common approaches are dot-path column names like user.address.city, or JSON-encoding the nested value into a single cell. Every approach loses something.' },
        { q: 'What happens if objects have different fields?', a: 'The CSV needs a column for every field that appears anywhere in the array, with empty values where an object lacked it. Taking headers from only the first object silently drops fields that appear later - a bug worth checking for.' },
        { q: 'Why do accented characters look wrong in Excel?', a: 'Because Excel assumes the system codepage unless the file begins with a UTF-8 byte order mark. Adding a BOM, or using Data then From Text/CSV and selecting UTF-8 explicitly, fixes it.' },
        { q: 'Why does Excel change my numbers and dates?', a: 'Excel aggressively infers types on import. It strips leading zeros, converts long numbers to scientific notation with permanent precision loss, and reformats anything that looks like a date. Use the import wizard and set the affected columns to Text.' },
        { q: 'How are null values written?', a: 'As empty fields. There is no way to distinguish null from an empty string in CSV, which is one of the format\'s inherent limitations - the information is simply lost.' },
        { q: 'Is my data sent to a server?', a: 'No. Conversion happens entirely in your browser and nothing is uploaded or stored, which matters when the JSON contains real API responses or customer data.' },
      ],
      related: R('c2j', 'json', 'jsonv', 'xml', 'regex', 'url', 'b64', 'hash'),
    },

    /* ================================================== XML ============== */
    {
      file: 'developer/xml-formatter.html',
      name: 'XML Formatter',
      title: 'XML Formatter - Pretty Print, Minify &amp; Validate | CalcHub',
      ogTitle: 'XML Formatter - Pretty Print &amp; Validate',
      description: 'Free XML formatter and validator. Pretty-print XML with proper indentation, minify it, or check it for well-formedness in your browser.',
      keywords: 'XML formatter, XML beautifier, pretty print XML, XML validator, format XML online, XML minifier',
      features: 'Indentation, minification, well-formedness checking',
      howto: [
        { name: 'Paste your XML', text: 'Drop in the document you want to format.' },
        { name: 'Choose format or minify', text: 'Pretty-print for reading, or strip whitespace for transport.' },
        { name: 'Copy the result', text: 'The formatted output is ready to use.' },
      ],
      body: [
        { h2: 'Working with XML', id: 'what' },
        { lead: 'XML predates JSON as the standard data interchange format and remains deeply embedded in enterprise systems, document formats and configuration. SOAP APIs, RSS feeds, SVG images, Android layouts, Maven builds and Office documents are all XML underneath.' },
        { p: 'This tool pretty-prints XML with consistent indentation, minifies it, and reports whether the document is well-formed.' },

        { takeaways: [
          'Well-formed means syntactically correct; valid means it also matches a schema.',
          'XML is case-sensitive and every element must be closed.',
          'Five characters must be escaped: &amp; &lt; &gt; &quot; and &apos;.',
          'Attributes cannot repeat within an element and must be quoted.',
          'Whitespace between elements may or may not be significant, depending on the schema.',
        ] },

        { h2: 'Well-formed versus valid', id: 'wellformed-valid' },
        { table: {
          head: ['', 'Well-formed', 'Valid'],
          rows: [
            ['Checks', 'XML syntax rules', 'Conformance to a DTD or XSD schema'],
            ['Elements properly nested and closed', 'Required', 'Required'],
            ['Correct element names in the right order', 'Not checked', 'Required'],
            ['Correct data types in attributes', 'Not checked', 'Required'],
            ['Needs a schema', 'No', 'Yes'],
          ],
          note: 'This tool checks well-formedness. Schema validation requires the corresponding XSD or DTD and is done with a dedicated validator.',
        } },

        { h2: 'XML syntax rules', id: 'rules' },
        { ul: [
          '<strong>Exactly one root element</strong> containing everything else.',
          '<strong>Every element must be closed</strong> - either <code>&lt;p&gt;...&lt;/p&gt;</code> or the self-closing <code>&lt;br/&gt;</code>.',
          '<strong>Elements must nest properly.</strong> Overlapping tags are invalid, unlike in forgiving HTML.',
          '<strong>Names are case-sensitive.</strong> <code>&lt;Name&gt;</code> and <code>&lt;name&gt;</code> are different elements.',
          '<strong>Attribute values must be quoted,</strong> with single or double quotes.',
          '<strong>Attribute names cannot repeat</strong> within the same element.',
          '<strong>Names must start</strong> with a letter or underscore, never a digit, and cannot begin with "xml" in any casing.',
        ] },

        { h2: 'The five escaped characters', id: 'entities' },
        { table: {
          head: ['Character', 'Entity', 'Must escape?'],
          rows: [
            ['&amp;', '&amp;amp;', 'Always'],
            ['&lt;', '&amp;lt;', 'Always'],
            ['&gt;', '&amp;gt;', 'Recommended'],
            ['"', '&amp;quot;', 'Inside double-quoted attributes'],
            ["'", '&amp;apos;', 'Inside single-quoted attributes'],
          ],
          note: 'An unescaped ampersand is the single most common cause of XML parse failures, because ampersands appear constantly in URLs inside attributes.',
        } },
        { callout: '<strong>CDATA sections</strong> let you include a block of text without escaping anything: <code>&lt;![CDATA[ ... ]]&gt;</code>. They are useful for embedding code or markup. The one thing they cannot contain is the sequence <code>]]&gt;</code> itself.' },

        { h2: 'XML compared with JSON', id: 'vs-json' },
        { table: {
          head: ['', 'XML', 'JSON'],
          rows: [
            ['Verbosity', 'High - closing tags repeat every name', 'Low'],
            ['Attributes', 'Yes, distinct from child elements', 'No - everything is a key'],
            ['Comments', 'Yes', 'No'],
            ['Namespaces', 'Yes', 'No'],
            ['Schema validation', 'Mature - XSD, DTD, RelaxNG', 'JSON Schema, newer'],
            ['Native to browsers', 'Requires parsing', 'Parses directly to objects'],
            ['Mixed content', 'Handles text mixed with markup', 'Awkward'],
            ['Typical use today', 'Documents, enterprise systems, config', 'Web APIs'],
          ],
          note: 'XML remains the better choice for document-shaped data with mixed text and markup. JSON won the API space because it maps directly onto programming language data structures.',
        } },

        { h2: 'Where you still meet XML', id: 'uses' },
        { ul: [
          '<strong>SVG</strong> - vector graphics are XML documents you can edit in a text editor.',
          '<strong>RSS and Atom</strong> feeds.',
          '<strong>Office documents.</strong> A .docx or .xlsx file is a zip archive full of XML.',
          '<strong>Android layouts</strong> and manifests.',
          '<strong>Maven, Ant and many build tools.</strong>',
          '<strong>SOAP web services,</strong> still widespread in banking, insurance and government.',
          '<strong>XML sitemaps</strong> for search engines.',
        ] },

        { h2: 'Security notes', id: 'security' },
        { callout: '<strong>XML parsers have a dangerous default.</strong> XML External Entity (XXE) processing lets a document instruct the parser to read local files or make network requests, and many parsers historically enabled it by default. It has been used to read server configuration files and to pivot into internal networks. When parsing untrusted XML, disable external entity resolution and DTD processing explicitly.', warn: true },
        { p: 'A related risk is the "billion laughs" attack, in which nested entity definitions expand exponentially and exhaust memory. Disabling DTD processing addresses both.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What does formatting XML do?', a: 'It adds consistent indentation and line breaks so the document structure is readable, without changing any content. Minifying does the reverse, stripping whitespace between elements to reduce size.' },
        { q: 'What is the difference between well-formed and valid XML?', a: 'Well-formed means the document follows XML syntax rules - one root element, everything closed and properly nested, attributes quoted. Valid additionally means it conforms to a schema defining which elements may appear where. This tool checks well-formedness.' },
        { q: 'Why does my XML fail to parse?', a: 'The most common cause is an unescaped ampersand, which appears constantly in URLs inside attributes and must be written as &amp;amp;. Other frequent causes are unclosed elements, mismatched case in tag names, and more than one root element.' },
        { q: 'Which characters must be escaped in XML?', a: 'Ampersand and less-than always, greater-than by convention, and quote characters inside attribute values using the matching quote style. There are five predefined entities: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos;.' },
        { q: 'What is a CDATA section?', a: 'A block that tells the parser to treat its contents as literal text with no markup interpretation, written as an opening CDATA marker and a closing one. It is useful for embedding code or HTML without escaping every character. It cannot contain the closing sequence itself.' },
        { q: 'Is XML still used?', a: 'Extensively. SVG graphics, RSS feeds, Office documents, Android layouts, Maven builds, XML sitemaps and SOAP web services are all XML. JSON displaced it for web APIs, but XML remains dominant for documents and in enterprise systems.' },
        { q: 'Should I use XML or JSON?', a: 'JSON for web APIs, where it maps directly onto programming language data structures and is far less verbose. XML for document-shaped data with mixed text and markup, where you need namespaces, comments or mature schema validation.' },
        { q: 'What is an XXE vulnerability?', a: 'XML External Entity processing allows a document to instruct the parser to read local files or make network requests. Many parsers historically enabled it by default, and it has been used to read server configuration and reach internal networks. Disable external entities and DTD processing when parsing untrusted XML.' },
      ],
      related: R('json', 'jsonv', 'j2c', 'c2j', 'regex', 'url', 'b64', 'hash'),
    },

    /* ================================================== URL ENCODE ======= */
    {
      file: 'developer/url-encode-decode.html',
      name: 'URL Encoder and Decoder',
      title: 'URL Encoder &amp; Decoder - Percent Encoding | CalcHub',
      ogTitle: 'URL Encoder &amp; Decoder - Percent Encoding',
      description: 'Free URL encoder and decoder. Percent-encode strings for safe use in URLs and query parameters, or decode them back, in your browser.',
      keywords: 'URL encoder, URL decoder, percent encoding, encodeURIComponent, urlencode, query string encoder',
      features: 'Full-URI and component encoding modes, decoding, browser-only',
      howto: [
        { name: 'Paste your text or URL', text: 'Enter the string you want to encode or decode.' },
        { name: 'Choose the mode', text: 'Encode a whole URI, or encode a single component such as a query value.' },
        { name: 'Copy the result', text: 'The converted string appears immediately.' },
      ],
      body: [
        { h2: 'What is URL encoding?', id: 'what' },
        { lead: 'URL encoding, also called percent encoding, replaces characters that have special meaning in a URL - or that cannot appear in one at all - with a percent sign followed by their hexadecimal byte value. A space becomes %20, an ampersand becomes %26.' },
        { p: 'It exists because URLs have a restricted character set and a grammar in which certain characters are structural. An unencoded ampersand inside a query value would be read as the start of a new parameter, silently truncating your data.' },

        { takeaways: [
          'Percent encoding replaces a character with % followed by its hex byte value.',
          'A space becomes %20, or + in the older form-encoded style.',
          'encodeURIComponent is for individual values; encodeURI is for whole URLs.',
          'Using the wrong one of those two is the most common URL encoding bug.',
          'Non-ASCII characters are encoded per UTF-8 byte, so one character can become several triplets.',
        ] },

        { h2: 'Reserved characters', id: 'reserved' },
        { table: {
          head: ['Character', 'Encoded', 'Structural meaning in a URL'],
          rows: [
            ['space', '%20', 'Not permitted at all'],
            ['!', '%21', 'Sub-delimiter'],
            ['#', '%23', 'Starts the fragment'],
            ['$', '%24', 'Sub-delimiter'],
            ['&', '%26', 'Separates query parameters'],
            ["'", '%27', 'Sub-delimiter'],
            ['+', '%2B', 'Means a space in form encoding'],
            [',', '%2C', 'Sub-delimiter'],
            ['/', '%2F', 'Separates path segments'],
            [':', '%3A', 'Separates scheme and port'],
            ['=', '%3D', 'Separates parameter name and value'],
            ['?', '%3F', 'Starts the query string'],
            ['@', '%40', 'Separates userinfo from host'],
          ],
          note: 'Unreserved characters - A-Z, a-z, 0-9, hyphen, underscore, full stop and tilde - never need encoding.',
        } },

        { h2: 'encodeURI versus encodeURIComponent', id: 'which' },
        { p: 'This is the distinction that causes most URL encoding bugs.' },
        { table: {
          head: ['', 'encodeURI', 'encodeURIComponent'],
          rows: [
            ['Purpose', 'Encode a complete URL', 'Encode one value within a URL'],
            ['Leaves : / ? # & = alone?', 'Yes', 'No - encodes them'],
            ['Use for', 'Tidying a whole URL', 'Query values, path segments, form data'],
            ['Encodes a space', 'Yes, as %20', 'Yes, as %20'],
          ],
        } },
        { formula: 'Wrong:<br>"/search?q=" + encodeURI("cats & dogs")<br>gives /search?q=cats%20&%20dogs&nbsp;&nbsp;(the & splits the parameter)<br><br>Right:<br>"/search?q=" + encodeURIComponent("cats & dogs")<br>gives /search?q=cats%20%26%20dogs' },
        { callout: '<strong>The rule of thumb.</strong> If you are encoding a <em>value</em> - something a user typed, a filename, an ID - use encodeURIComponent. Only use encodeURI when you have a complete URL and want to make its existing structure safe without destroying it. When in doubt, encodeURIComponent is the safer default.' },

        { h2: 'The plus sign problem', id: 'plus' },
        { p: 'There are two conventions for encoding a space, and they are not compatible:' },
        { ul: [
          '<strong>%20</strong> - the standard percent encoding, valid anywhere in a URL.',
          '<strong>+</strong> - the older application/x-www-form-urlencoded convention, used in HTML form submissions.',
        ] },
        { p: 'This means a literal plus sign in a query value must be encoded as %2B, or it will be decoded as a space. Email addresses using plus addressing - <code>user+tag@example.com</code> - break constantly for exactly this reason: the plus arrives at the server as a space.' },
        { callout: '<strong>If a form keeps losing the plus in email addresses,</strong> this is why. The value needs to be percent-encoded as %2B before submission, or the server needs to handle the form-encoding convention consistently.', warn: true },

        { h2: 'Non-ASCII characters', id: 'unicode' },
        { p: 'Characters outside ASCII are encoded byte by byte after conversion to UTF-8, so a single character can become several percent triplets.' },
        { table: {
          head: ['Character', 'UTF-8 bytes', 'Encoded'],
          num: [1],
          rows: [
            ['é', '2', '%C3%A9'],
            ['日', '3', '%E6%97%A5'],
            ['😀', '4', '%F0%9F%98%80'],
            ['café', '5 total', 'caf%C3%A9'],
          ],
          note: 'This is why an encoded URL containing non-English text looks so much longer than the original.',
        } },

        { h2: 'Practical guidance', id: 'practice' },
        { ul: [
          '<strong>Never encode twice.</strong> Double encoding turns %20 into %2520 and is a common bug when a value passes through several layers.',
          '<strong>Encode values, not separators.</strong> Build the URL structure first, then encode each value as you insert it.',
          '<strong>Use your platform\'s URL builder</strong> where one exists - URLSearchParams in JavaScript, or the equivalent in your language - rather than concatenating strings.',
          '<strong>Decode exactly once,</strong> and be wary of frameworks that decode automatically before your code sees the value.',
          '<strong>Watch for encoded slashes.</strong> Some servers reject or normalise %2F in a path, which breaks values containing slashes.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is URL encoding?', a: 'Also called percent encoding, it replaces characters that have special meaning in a URL, or that cannot appear in one, with a percent sign followed by their hexadecimal byte value. A space becomes %20 and an ampersand becomes %26.' },
        { q: 'What is the difference between encodeURI and encodeURIComponent?', a: 'encodeURI is for a complete URL and deliberately leaves structural characters such as colon, slash, question mark and ampersand alone. encodeURIComponent is for a single value and encodes those characters too. Using encodeURI on a query value is the most common URL encoding bug.' },
        { q: 'Which one should I use?', a: 'encodeURIComponent, almost always. If you are encoding something a user typed, a filename or an ID that will sit inside a URL, that is the right function. Only use encodeURI when you already have a complete URL and want to make it safe without destroying its structure.' },
        { q: 'Why does a plus sign become a space?', a: 'Because the older form-encoding convention uses plus to mean a space. A literal plus must be encoded as %2B. This is why email addresses using plus addressing break so often - the plus arrives at the server as a space.' },
        { q: 'Which characters need encoding?', a: 'The reserved characters that have structural meaning - space, ampersand, question mark, hash, slash, colon, equals, plus, at and several others. Letters, digits, hyphen, underscore, full stop and tilde are unreserved and never need encoding.' },
        { q: 'Why does one accented character become several percent codes?', a: 'Because encoding operates on UTF-8 bytes, not characters. An accented Latin letter is two bytes, a CJK character three, and an emoji four, so each produces that many percent triplets.' },
        { q: 'What is double encoding and why is it a problem?', a: 'It happens when an already-encoded value is encoded again, turning %20 into %2520. The receiving end decodes once and gets %20 as literal text rather than a space. It usually occurs when a value passes through several layers each applying encoding.' },
        { q: 'Is my data sent anywhere?', a: 'No. Encoding and decoding happen entirely in your browser and nothing is transmitted or stored.' },
      ],
      related: R('b64', 'json', 'urls', 'regex', 'jwt', 'hash', 'xml', 'emails'),
    },

    /* ================================================== REGEX ============ */
    {
      file: 'developer/regex-tester.html',
      name: 'Regex Tester',
      title: 'Regex Tester - Live Match Highlighting &amp; Groups | CalcHub',
      ogTitle: 'Regex Tester - Live Match Highlighting',
      description: 'Free regex tester with live match highlighting, capture groups and flag support. Test JavaScript regular expressions in your browser.',
      keywords: 'regex tester, regular expression tester, regex online, test regex, regex debugger, javascript regex',
      features: 'Live match highlighting, capture groups, flags, browser-only',
      howto: [
        { name: 'Enter your pattern', text: 'Type the regular expression you want to test.' },
        { name: 'Set the flags', text: 'Enable global, case-insensitive, multiline and others as needed.' },
        { name: 'Paste test text', text: 'Matches are highlighted live as you type.' },
      ],
      body: [
        { h2: 'What regular expressions do', id: 'what' },
        { lead: 'A regular expression is a pattern that describes a set of strings. Given a pattern and some text, a regex engine finds every part of the text matching that pattern - which makes regex the standard tool for searching, validating, extracting and replacing text.' },
        { p: 'They have a well-earned reputation for being hard to read. Building one incrementally against real test data, which is what this tester is for, is considerably more productive than writing one in your head and hoping.' },

        { takeaways: [
          'Build patterns incrementally and test against real data as you go.',
          'Quantifiers are greedy by default - add ? to make them lazy.',
          'Anchors ^ and $ change meaning with the multiline flag.',
          'Escape characters that have special meaning if you mean them literally.',
          'Do not parse HTML with regex; use a real parser.',
        ] },

        { h2: 'Core syntax', id: 'syntax' },
        { table: {
          head: ['Pattern', 'Matches'],
          rows: [
            ['.', 'Any character except a newline'],
            ['\\d', 'Any digit, 0-9'],
            ['\\w', 'Any word character: letter, digit or underscore'],
            ['\\s', 'Any whitespace'],
            ['\\D \\W \\S', 'The negation of each of the above'],
            ['[abc]', 'Any one of a, b or c'],
            ['[^abc]', 'Any character except a, b or c'],
            ['[a-z]', 'Any character in the range'],
            ['^', 'Start of string, or of a line with the m flag'],
            ['$', 'End of string, or of a line with the m flag'],
            ['\\b', 'A word boundary'],
          ],
        } },

        { h2: 'Quantifiers', id: 'quantifiers' },
        { table: {
          head: ['Quantifier', 'Meaning', 'Example'],
          rows: [
            ['*', 'Zero or more', 'ab*c matches ac, abc, abbc'],
            ['+', 'One or more', 'ab+c matches abc, abbc, not ac'],
            ['?', 'Zero or one', 'colou?r matches color and colour'],
            ['{n}', 'Exactly n', '\\d{4} matches a four-digit year'],
            ['{n,}', 'n or more', '\\d{3,} matches three or more digits'],
            ['{n,m}', 'Between n and m', '\\d{2,4} matches two to four digits'],
            ['*? +? ??', 'The lazy versions', 'Match as little as possible'],
          ],
        } },
        { callout: '<strong>Greedy versus lazy, the classic example.</strong> Against <code>&lt;a&gt;&lt;b&gt;</code>, the pattern <code>&lt;.*&gt;</code> matches the whole string, because <code>*</code> takes as much as it can and then backtracks only enough to let the final <code>&gt;</code> match. The lazy version <code>&lt;.*?&gt;</code> matches just <code>&lt;a&gt;</code>. This single behaviour accounts for a large share of confusing regex results.' },

        { h2: 'Groups and references', id: 'groups' },
        { table: {
          head: ['Syntax', 'Meaning'],
          rows: [
            ['(abc)', 'Capturing group - the match is kept'],
            ['(?:abc)', 'Non-capturing group - grouping only'],
            ['(?&lt;name&gt;abc)', 'Named capturing group'],
            ['\\1', 'Backreference to the first captured group'],
            ['$1 or \\1', 'Reference to a group in the replacement string'],
            ['a|b', 'Alternation - matches a or b'],
          ],
          note: 'Use non-capturing groups when you only need grouping for alternation or quantification. It keeps the capture numbering clean and is marginally faster.',
        } },

        { h2: 'Lookarounds', id: 'lookarounds' },
        { table: {
          head: ['Syntax', 'Name', 'Matches'],
          rows: [
            ['(?=abc)', 'Positive lookahead', 'A position followed by abc'],
            ['(?!abc)', 'Negative lookahead', 'A position not followed by abc'],
            ['(?&lt;=abc)', 'Positive lookbehind', 'A position preceded by abc'],
            ['(?&lt;!abc)', 'Negative lookbehind', 'A position not preceded by abc'],
          ],
          note: 'Lookarounds are zero-width: they assert a condition without consuming characters, so the matched text does not include them.',
        } },
        { p: 'A common use is password validation - <code>(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}</code> requires at least one digit, one lowercase and one uppercase letter in a string of eight or more characters. Though as the <a href="../security/password-generator.html">password generator</a> page argues, composition rules of this kind are poor security practice.' },

        { h2: 'Flags', id: 'flags' },
        { table: {
          head: ['Flag', 'Name', 'Effect'],
          rows: [
            ['g', 'Global', 'Find all matches, not just the first'],
            ['i', 'Ignore case', 'Case-insensitive matching'],
            ['m', 'Multiline', '^ and $ match at line boundaries'],
            ['s', 'Dot all', '. also matches newlines'],
            ['u', 'Unicode', 'Enables full Unicode and \\p{...} property escapes'],
            ['y', 'Sticky', 'Match only from the exact lastIndex position'],
          ],
        } },

        { h2: 'Catastrophic backtracking', id: 'performance' },
        { callout: '<strong>A badly constructed regex can hang your application.</strong> Patterns with nested quantifiers over overlapping character sets - <code>(a+)+b</code> is the textbook example - can take exponential time on input that nearly matches but ultimately does not. A 30-character string can take years to evaluate. This is a real denial-of-service vector known as ReDoS, and it has taken down production systems.', warn: true },
        { ul: [
          '<strong>Avoid nested quantifiers</strong> such as <code>(x+)+</code> or <code>(a|a)*</code>.',
          '<strong>Make character classes mutually exclusive</strong> so the engine has no ambiguous choices to backtrack through.',
          '<strong>Anchor patterns</strong> where possible to limit the search space.',
          '<strong>Set a timeout</strong> when running regex against user-supplied input.',
          '<strong>Prefer a parser</strong> for structured formats rather than an elaborate regex.',
        ] },

        { h2: 'When not to use regex', id: 'limits' },
        { ul: [
          '<strong>HTML and XML.</strong> They are nested and recursive; regex fundamentally cannot handle arbitrary nesting. Use a parser.',
          '<strong>JSON.</strong> Same reason - use a JSON parser.',
          '<strong>Email validation.</strong> The fully correct pattern is enormous and still does not prove an address exists. Check for an @ with something either side and send a confirmation.',
          '<strong>CSV with quoted fields,</strong> where the delimiter can appear inside data.',
          '<strong>Anything you can do with simple string functions.</strong> A regex for something <code>startsWith</code> handles is harder to read and slower.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a regular expression?', a: 'A pattern describing a set of strings. A regex engine takes the pattern and some text and finds every part of the text that matches, which makes it the standard tool for searching, validating, extracting and replacing text.' },
        { q: 'What is the difference between greedy and lazy quantifiers?', a: 'Greedy quantifiers match as much as possible then backtrack; lazy ones, written with a trailing question mark, match as little as possible. Against &quot;&lt;a&gt;&lt;b&gt;&quot;, the pattern &lt;.*&gt; matches everything while &lt;.*?&gt; matches only the first tag.' },
        { q: 'What does the global flag do?', a: 'It makes the engine find every match rather than stopping at the first. Without it, methods like replace change only the first occurrence, which is a frequent source of confusion.' },
        { q: 'What is a non-capturing group?', a: 'A group written (?:...) that provides grouping for alternation or quantification without storing the match. It keeps your capture group numbering clean and avoids the small cost of capturing text you do not need.' },
        { q: 'What are lookaheads and lookbehinds?', a: 'Zero-width assertions that check whether a position is followed or preceded by a pattern, without consuming any characters. They are useful for conditions such as "a digit not preceded by a currency symbol", or for requiring several character types in a password.' },
        { q: 'Why should I not parse HTML with regex?', a: 'Because HTML is nested and arbitrarily recursive, and regular expressions cannot express arbitrary nesting - it is a fundamental limitation, not a matter of writing a cleverer pattern. Use a proper HTML parser, which every language has.' },
        { q: 'What is catastrophic backtracking?', a: 'A performance failure where a pattern with nested quantifiers over overlapping character sets takes exponential time on input that nearly matches. A 30-character string can take effectively forever. It is a genuine denial-of-service vector called ReDoS and has brought down production systems.' },
        { q: 'How should I validate an email address?', a: 'Loosely. Check there is an @ with something either side and a dot in the domain, then send a confirmation email. The fully RFC-compliant pattern is enormous, rejects some valid addresses, and still cannot tell you whether the mailbox exists.' },
        { q: 'Is my pattern or test data sent anywhere?', a: 'No. Everything runs in your browser using the JavaScript regex engine. Nothing is transmitted or stored.' },
      ],
      related: R('json', 'urls', 'emails', 'url', 'xml', 'c2j', 'jsonv', 'hash'),
    },
  ],
};
