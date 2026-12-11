// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { CSV_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: CSV_SOURCES,
  "h1": "JSON to CSV",
  "intro": "Convert a JSON array of objects to CSV. Keys become column headers.",
  "title": "JSON to CSV Converter - Arrays to Spreadsheets",
  "ogTitle": "JSON to CSV Converter",
  "description": "Free JSON to CSV converter. Turn a JSON array into spreadsheet-ready CSV with automatic header detection and proper field escaping.",
  "keywords": "JSON to CSV, convert JSON to CSV, JSON to spreadsheet, JSON to Excel, JSON array to CSV",
  "features": "Automatic header detection, correct escaping, nested key flattening guidance",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your JSON",
      "text": "Provide a JSON array of objects."
    },
    {
      "name": "Convert",
      "text": "Keys become column headers and each object becomes a row."
    },
    {
      "name": "Copy or save",
      "text": "Paste the CSV straight into a spreadsheet."
    }
  ],
  "body": [
    {
      "h2": "Turning JSON into a spreadsheet",
      "id": "what"
    },
    {
      "lead": "APIs return JSON; the people who need the data usually want a spreadsheet. This converter takes a JSON array of objects, uses the keys as column headers, and writes one row per object."
    },
    {
      "p": "The conversion is straightforward when the data is flat and rectangular. It gets interesting when the JSON is nested or ragged, which real API responses usually are."
    },
    {
      "takeaways": [
        "Input must be an array of objects, not a single object or a bare value.",
        "Object keys become the column headers.",
        "Fields containing commas, quotes or newlines are automatically quoted.",
        "Nested objects and arrays have no natural CSV representation and must be flattened.",
        "Excel needs a UTF-8 BOM to display accented characters correctly."
      ]
    },
    {
      "h2": "How the conversion works",
      "id": "example"
    },
    {
      "formula": "JSON input:<br>[<br>&nbsp;&nbsp;{\"name\": \"Ada\", \"age\": 36},<br>&nbsp;&nbsp;{\"name\": \"Grace\", \"age\": 45}<br>]<br><br>CSV output:<br>name,age<br>Ada,36<br>Grace,45"
    },
    {
      "h2": "Escaping rules applied",
      "id": "escaping"
    },
    {
      "table": {
        "head": [
          "Value",
          "Written as",
          "Why"
        ],
        "rows": [
          [
            "Smith, John",
            "\"Smith, John\"",
            "Contains the delimiter"
          ],
          [
            "She said \"hi\"",
            "\"She said \"\"hi\"\"\"",
            "Quotes doubled and field wrapped"
          ],
          [
            "line one\\nline two",
            "\"line one[newline]line two\"",
            "Contains a line break"
          ],
          [
            "plain",
            "plain",
            "No special characters, no quoting needed"
          ],
          [
            "null",
            "(empty)",
            "Null becomes an empty field"
          ]
        ]
      }
    },
    {
      "h2": "The nesting problem",
      "id": "nesting"
    },
    {
      "p": "CSV is a flat, rectangular format. JSON is a tree. There is no lossless way to express a tree in a table, so nested data must be flattened - and every flattening strategy loses something."
    },
    {
      "table": {
        "head": [
          "Strategy",
          "Example",
          "Trade-off"
        ],
        "rows": [
          [
            "Dot-path columns",
            "user.address.city",
            "Clear, but produces very wide files"
          ],
          [
            "JSON-encode the value",
            "{\"city\":\"London\"}",
            "Lossless but unreadable in a spreadsheet"
          ],
          [
            "Take one row per array item",
            "Repeats parent data on each row",
            "Denormalizes; row counts multiply"
          ],
          [
            "Drop nested fields",
            "Ignore them entirely",
            "Simple, and loses data silently"
          ]
        ],
        "note": "Dot-path flattening is usually the most practical for a human-readable export. For machine round-tripping, keep the JSON."
      }
    },
    {
      "callout": "<strong>Ragged objects need a decision too.</strong> If one object has a field the others lack, the CSV needs that column for every row, with empty values where the field was absent. Taking headers from only the first object silently drops data that appears later in the array - a bug that can go unnoticed for a long time.",
      "warn": true
    },
    {
      "h2": "Opening the result in Excel",
      "id": "excel"
    },
    {
      "ul": [
        "<strong>Accented characters look wrong</strong> unless the file starts with a UTF-8 byte order mark. Excel assumes the system codepage otherwise.",
        "<strong>Leading zeros disappear</strong> - Excel converts 007 to 7 on import. Import as text, or prefix values with an apostrophe.",
        "<strong>Long numbers become scientific notation.</strong> A 16-digit ID displays as 1.23457E+15 and, worse, loses precision permanently once saved.",
        "<strong>Date-like strings get reformatted</strong> according to local settings, so 2026-09-14 may become 14/09/2026 or worse.",
        "<strong>Use Data to  From Text/CSV</strong> rather than double-clicking the file. The import wizard lets you set column types explicitly."
      ]
    },
    {
      "callout": "<strong>Excel has silently corrupted real scientific datasets.</strong> Gene names such as SEPT1 and MARCH1 are converted to dates on import, a problem serious enough that researchers eventually renamed the genes. If your identifiers could be mistaken for dates or numbers, always import as text.",
      "warn": true
    },
    {
      "h2": "When CSV is the wrong choice",
      "id": "alternatives"
    },
    {
      "ul": [
        "<strong>Deeply nested data</strong> - keep it as JSON, or use a format that supports structure.",
        "<strong>Data with mixed types per column</strong> - CSV has no way to express that.",
        "<strong>Very large datasets</strong> - Parquet or a database is far more efficient.",
        "<strong>Data that round-trips programmatically</strong> - CSV loses type information every time.",
        "<strong>Anything with a schema you need to enforce</strong> - CSV has no schema at all."
      ]
    },
    {
      "p": "CSV is best understood as an interchange format for humans and spreadsheets, not as a storage format for applications."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your data is processed entirely on your own device - nothing is uploaded, logged or stored. That matters when the payload you are debugging contains customer records, API responses or anything else you should not be pasting into a remote service."
    }
  ],
  "faq": [
    {
      "q": "How do I convert JSON to CSV?",
      "a": "Paste a JSON array of objects into the tool. The object keys become column headers and each object becomes a row, with fields escaped correctly where they contain commas, quotes or line breaks."
    },
    {
      "q": "What JSON structure does it need?",
      "a": "An array of objects, such as [{\"a\":1},{\"a\":2}]. A single object or a bare value has no rows to write. If your API wraps the data in an envelope, extract the array first."
    },
    {
      "q": "How are nested objects handled?",
      "a": "They have to be flattened, because CSV is a flat rectangular format and JSON is a tree. Common approaches are dot-path column names like user.address.city, or JSON-encoding the nested value into a single cell. Every approach loses something."
    },
    {
      "q": "What happens if objects have different fields?",
      "a": "The CSV needs a column for every field that appears anywhere in the array, with empty values where an object lacked it. Taking headers from only the first object silently drops fields that appear later - a bug worth checking for."
    },
    {
      "q": "Why do accented characters look wrong in Excel?",
      "a": "Because Excel assumes the system codepage unless the file begins with a UTF-8 byte order mark. Adding a BOM, or using Data then From Text/CSV and selecting UTF-8 explicitly, fixes it."
    },
    {
      "q": "Why does Excel change my numbers and dates?",
      "a": "Excel aggressively infers types on import. It strips leading zeros, converts long numbers to scientific notation with permanent precision loss, and reformats anything that looks like a date. Use the import wizard and set the affected columns to Text."
    },
    {
      "q": "How are null values written?",
      "a": "As empty fields. There is no way to distinguish null from an empty string in CSV, which is one of the format's inherent limitations - the information is simply lost."
    },
    {
      "q": "Is my data sent to a server?",
      "a": "No. Conversion happens entirely in your browser and nothing is uploaded or stored, which matters when the JSON contains real API responses or customer data."
    }
  ],
  "related": [
    "developer/csv-to-json",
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
