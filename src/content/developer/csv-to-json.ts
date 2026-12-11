// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { CSV_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: CSV_SOURCES,
  "h1": "CSV to JSON",
  "intro": "Convert CSV data to a JSON array of objects. First row is treated as the header.",
  "title": "CSV to JSON Converter - Handles Quoted Fields",
  "ogTitle": "CSV to JSON Converter",
  "description": "Free CSV to JSON converter. Turn spreadsheet data into a JSON array, with correct handling of quoted fields and custom delimiters.",
  "keywords": "CSV to JSON, convert CSV to JSON, CSV parser, spreadsheet to JSON, CSV converter online",
  "features": "Header detection, quoted field handling, custom delimiters, browser-only",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your CSV",
      "text": "Drop in data copied from a spreadsheet or a .csv file."
    },
    {
      "name": "Set the delimiter",
      "text": "Comma is standard; semicolons and tabs are also common."
    },
    {
      "name": "Copy the JSON",
      "text": "The converted array of objects appears immediately."
    }
  ],
  "body": [
    {
      "h2": "Converting spreadsheet data to JSON",
      "id": "what"
    },
    {
      "lead": "CSV is the universal export format of spreadsheets and databases; JSON is the universal format of APIs and applications. Converting between them is one of the most common data-wrangling tasks there is."
    },
    {
      "p": "The conversion takes the first row as field names and turns every subsequent row into an object, producing an array of objects - the shape almost every API and JavaScript application expects."
    },
    {
      "takeaways": [
        "The first row becomes the object keys.",
        "Fields containing commas, quotes or newlines must be quoted in the CSV.",
        "A doubled quote inside a quoted field represents one literal quote.",
        "Everything in CSV is a string - type information is lost on export.",
        "Regional settings mean some spreadsheets export semicolons rather than commas."
      ]
    },
    {
      "h2": "How the conversion works",
      "id": "example"
    },
    {
      "formula": "CSV input:<br>name,age,city<br>Ada,36,London<br>Grace,45,New York<br><br>JSON output:<br>[<br>&nbsp;&nbsp;{\"name\": \"Ada\", \"age\": \"36\", \"city\": \"London\"},<br>&nbsp;&nbsp;{\"name\": \"Grace\", \"age\": \"45\", \"city\": \"New York\"}<br>]"
    },
    {
      "h2": "Why CSV parsing is harder than splitting on commas",
      "id": "parsing"
    },
    {
      "p": "The naive approach - split each line on commas - breaks on real data almost immediately. CSV has quoting rules that exist precisely because the delimiter can appear inside the data."
    },
    {
      "table": {
        "head": [
          "CSV",
          "Correct interpretation",
          "Naive split gives"
        ],
        "rows": [
          [
            "a,b,c",
            "Three fields",
            "Correct"
          ],
          [
            "\"Smith, John\",42",
            "Two fields",
            "Three fields - wrong"
          ],
          [
            "\"She said \"\"hi\"\"\",1",
            "Two fields, one containing a quote",
            "Mangled"
          ],
          [
            "\"line one\nline two\",2",
            "Two fields, one with a newline",
            "Two broken rows"
          ],
          [
            "a,,c",
            "Three fields, middle empty",
            "Correct"
          ]
        ],
        "note": "A proper parser tracks whether it is inside a quoted field, which is the only way to handle delimiters and newlines appearing within data."
      }
    },
    {
      "callout": "<strong>The quoting rules in brief.</strong> A field must be quoted if it contains the delimiter, a double quote, or a line break. Inside a quoted field, a literal double quote is written as two consecutive double quotes. These rules come from RFC 4180, which is the nearest thing CSV has to a specification."
    },
    {
      "h2": "Delimiters and regional settings",
      "id": "delimiters"
    },
    {
      "table": {
        "head": [
          "Delimiter",
          "Name",
          "Where you meet it"
        ],
        "rows": [
          [
            ",",
            "Comma",
            "The default in most English-locale exports"
          ],
          [
            ";",
            "Semicolon",
            "European locales where comma is the decimal separator"
          ],
          [
            "\\t",
            "Tab",
            "TSV files; safest for data containing commas"
          ],
          [
            "|",
            "Pipe",
            "Common in data warehousing"
          ]
        ],
        "note": "A spreadsheet set to a European locale exports semicolon-separated files by default, because a comma there means a decimal point. This is a very common source of \"the file will not import\" problems."
      }
    },
    {
      "h2": "Type conversion",
      "id": "types"
    },
    {
      "p": "CSV has no type system - every field is text. When converting to JSON you have to decide whether to preserve that or infer types, and both choices have costs."
    },
    {
      "table": {
        "head": [
          "CSV value",
          "As a string",
          "Type-inferred",
          "Risk of inferring"
        ],
        "rows": [
          [
            "42",
            "\"42\"",
            "42",
            "None usually"
          ],
          [
            "007",
            "\"007\"",
            "7",
            "Loses leading zeros in ID codes"
          ],
          [
            "true",
            "\"true\"",
            "true",
            "A literal word \"true\" becomes a boolean"
          ],
          [
            "+44 20 7946",
            "\"+44 20 7946\"",
            "Could become a number",
            "Phone numbers corrupted"
          ],
          [
            "2026-09-14",
            "\"2026-09-14\"",
            "Could become a date",
            "Timezone shifts appear"
          ],
          [
            "1.50",
            "\"1.50\"",
            "1.5",
            "Trailing zero lost on prices"
          ]
        ],
        "note": "This converter keeps values as strings, which is lossless. Convert types deliberately afterwards, where you know what each column actually means."
      }
    },
    {
      "callout": "<strong>The leading zero problem is a real-world classic.</strong> Postcodes, product SKUs, phone numbers and account IDs frequently begin with zeros. Any tool that infers types will strip them, silently corrupting every affected record. Spreadsheets do this on import too, which is why so many exported datasets have damaged identifier columns.",
      "warn": true
    },
    {
      "h2": "Other things that go wrong",
      "id": "pitfalls"
    },
    {
      "ul": [
        "<strong>Encoding.</strong> A file saved as Windows-1252 rather than UTF-8 turns accented characters into mojibake. Always export and read as UTF-8.",
        "<strong>Byte order marks</strong> attach themselves to the first column name, giving you a key like \"\\ufeffname\" that never matches.",
        "<strong>Duplicate column names</strong> collapse into one key, silently losing a column.",
        "<strong>Inconsistent column counts</strong> between rows, usually from unescaped delimiters in the data.",
        "<strong>Line ending differences</strong> - CRLF versus LF - can leave a stray carriage return at the end of the last field on every row.",
        "<strong>Empty trailing lines</strong> produce an empty final object."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "How do I convert CSV to JSON?",
      "a": "Paste your CSV into the tool. The first row is taken as field names and every subsequent row becomes an object, producing an array of objects - the shape most APIs and JavaScript applications expect."
    },
    {
      "q": "Does it handle commas inside fields?",
      "a": "Yes. Fields containing the delimiter must be wrapped in double quotes in the CSV, and the parser tracks quoted state correctly. This is why a naive split on commas fails on real data - \"Smith, John\" is one field, not two."
    },
    {
      "q": "How are quotes inside a field represented?",
      "a": "A literal double quote inside a quoted field is written as two consecutive double quotes. So \"She said \"\"hi\"\"\" is a single field containing: She said \"hi\". This is the RFC 4180 convention."
    },
    {
      "q": "Why does my CSV use semicolons instead of commas?",
      "a": "Because it was exported from a spreadsheet set to a European locale, where the comma is the decimal separator. Those locales use semicolons as the field delimiter instead. Set the delimiter option to match your file."
    },
    {
      "q": "Are numbers converted to JSON numbers?",
      "a": "No, values are kept as strings, which is lossless. Automatic type inference corrupts data - it strips leading zeros from postcodes and SKUs, mangles phone numbers and drops trailing zeros from prices. Convert types deliberately afterwards where you know what each column means."
    },
    {
      "q": "Why do my accented characters look wrong?",
      "a": "Almost certainly an encoding mismatch - the file was saved as Windows-1252 or Latin-1 rather than UTF-8. Re-export it as UTF-8. This is the usual cause of names appearing with strange character sequences."
    },
    {
      "q": "Can a CSV field contain a line break?",
      "a": "Yes, provided the field is quoted. A proper parser handles this correctly, keeping the multi-line content as a single field. Tools that split the file on newlines before parsing break badly on such data."
    },
    {
      "q": "Is my data uploaded anywhere?",
      "a": "No. Conversion runs entirely in your browser. Nothing is transmitted or stored, which matters when the spreadsheet contains customer records or other confidential data."
    }
  ],
  "related": [
    "developer/json-to-csv",
    "developer/json-formatter",
    "developer/json-validator",
    "developer/xml-formatter",
    "developer/regex-tester",
    "developer/url-encode-decode",
    "security/base64",
    "security/hash-generator"
  ]
};

export default content;
