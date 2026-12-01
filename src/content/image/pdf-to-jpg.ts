// Written for US/UK/EU readers on 2026-11-30. Every scale and pixel size
// comes from tools/figures/pdf-to-jpg.mts. No measured file sizes are quoted.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "PDF to JPG Converter",
  intro: "Turn every page of a PDF into a JPG or PNG image at the resolution you choose. The PDF is opened in your browser and never uploaded.",
  title: "PDF to JPG Converter - Convert PDF Pages to Images",
  description:
    "Free PDF to JPG converter that runs in your browser. Turn each PDF page into a JPG or PNG at 72 to 300 DPI, preview the pages and download one or all. No upload.",
  keywords:
    "pdf to jpg, pdf to jpg converter, pdf to png, convert pdf to image, pdf page to jpg, pdf to jpeg, save pdf as image, pdf to jpg high quality, pdf to image without uploading",
  features:
    "Renders every PDF page to JPG or PNG; 72, 96, 150, 200 or 300 DPI; JPG quality setting; page thumbnails with pixel size and file size; download each page or all pages; processed locally in the browser with PDF.js",
  appCategory: "MultimediaApplication",
  howto: [
    { name: "Choose a PDF", text: "Drop a PDF on the box or click it to choose one, up to 100 MB." },
    { name: "Pick JPG or PNG", text: "JPG gives smaller files for pages with photos; PNG keeps text and lines perfectly sharp." },
    { name: "Choose the resolution", text: "150 DPI suits screens and email; 300 DPI is for printing or zooming into fine detail." },
    { name: "Convert", text: "Click Convert pages. Each page appears as a thumbnail as soon as it is ready." },
    { name: "Download", text: "Download single pages, or every page at once as a ZIP file." },
  ],
  body: [
    { h2: "What this PDF to JPG converter does", id: "what" },
    {
      lead: "Choose a PDF and the tool draws each page as an image, then saves it as a <strong>JPG</strong> or <strong>PNG</strong>. At the default 150 DPI a US Letter page becomes a <strong>1,275 x 1,650</strong> pixel image and an A4 page <strong>1,240 x 1,753</strong>.",
    },
    {
      p: "The PDF is opened and rendered in your browser with PDF.js, the open-source PDF engine from Mozilla that also powers the PDF viewer in Firefox. Your document is not uploaded anywhere, which matters for contracts, bank statements, medical letters and anything else you would rather keep to yourself.",
    },
    {
      takeaways: [
        "Each PDF page becomes one image file, named in page order: report-page-01.jpg, report-page-02.jpg and so on.",
        "Resolution is set in DPI (dots per inch). Doubling the DPI doubles the width and height and quadruples the pixels.",
        "JPG makes smaller files; PNG keeps text and line drawings crisp.",
        "Text in the images is no longer selectable or searchable, because it has become pixels.",
        "Password-protected PDFs need the password removed first.",
      ],
    },

    { h2: "How to use it", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose a PDF.</strong> Drag it onto the box or click to pick it. Files up to 100 MB.",
        "<strong>Pick the image format.</strong> JPG for pages with photos or when file size matters; PNG for text, charts and diagrams that must stay sharp.",
        "<strong>Choose the resolution.</strong> The hint under the menu shows how big a US Letter page will be in pixels at that setting.",
        "<strong>Set the JPG quality</strong> if you chose JPG. The default is 85.",
        "<strong>Click Convert pages.</strong> Pages are rendered one at a time, and a counter shows progress. Long documents at 300 DPI take longer.",
        "<strong>Download.</strong> Each thumbnail has its own download button, and Download all (ZIP) saves every page in one ZIP file, named in page order.",
      ],
    },

    { h2: "DPI, scale and image size", id: "dpi" },
    {
      p: "PDF pages are measured in points, and there are 72 points to an inch. A US Letter page is 612 x 792 points (8.5 x 11 inches); an A4 page is 595.28 x 841.89 points. To render at a given DPI, the page is scaled by DPI divided by 72, and the result is rounded down to whole pixels.",
    },
    {
      formula: "Scale = DPI / 72<br><br>Image width = page width in points × scale",
      where: ["The same applies to the height", "Pixel sizes are rounded down to whole pixels"],
    },
    {
      table: {
        head: ["DPI", "Scale", "US Letter (px)", "A4 (px)", "Megapixels (Letter)"],
        num: [0, 1, 4],
        rows: [
          ["72", "1.000", "612 x 792", "595 x 841", "0.48"],
          ["96", "1.333", "816 x 1,056", "793 x 1,122", "0.86"],
          ["150", "2.083", "1,275 x 1,650", "1,240 x 1,753", "2.10"],
          ["200", "2.778", "1,700 x 2,200", "1,653 x 2,338", "3.74"],
          ["300", "4.167", "2,550 x 3,300", "2,480 x 3,507", "8.41"],
        ],
        note: "Page images are rendered at these sizes. US Legal at 300 DPI is 2,550 x 4,200; A3 at 300 DPI is 3,507 x 4,960.",
      },
    },
    {
      p: "Going from 150 to 300 DPI doubles each side and gives <strong>4 times</strong> as many pixels, so files grow a lot and conversion takes longer. While a page is being rendered it takes about 4 bytes per pixel of memory: a US Letter page needs about <strong>8.0 MB</strong> at 150 DPI and <strong>32.1 MB</strong> at 300 DPI. Pages are processed one at a time, so the whole document never has to fit in memory at once.",
    },
    {
      ul: [
        "<strong>72 or 96 DPI:</strong> small previews and thumbnails. Small text may be hard to read.",
        "<strong>150 DPI:</strong> a good default for viewing on screen, sharing in chat or email, and slides.",
        "<strong>200 DPI:</strong> sharper text when people will zoom in.",
        "<strong>300 DPI:</strong> printing, and documents with very small print or fine drawings.",
      ],
    },
    {
      callout:
        "<strong>Very large pages</strong>, such as posters and engineering drawings, can exceed what a browser canvas can hold at high DPI. The tool then renders that page at the highest DPI that fits and tells you which pages were affected.",
    },

    { h2: "JPG or PNG?", id: "format" },
    {
      table: {
        head: ["", "JPG", "PNG"],
        rows: [
          ["Compression", "Lossy, with a quality setting", "Lossless"],
          ["Text and lines", "Can show faint smudges at lower quality", "Perfectly sharp"],
          ["Photos and scans", "Much smaller files", "Large files"],
          ["Best for", "Scanned documents, brochures, pages with pictures", "Text documents, charts, diagrams, forms"],
        ],
      },
    },
    {
      p: "Pages are drawn on a white background, so both formats show the page as it would print. If a page is mostly plain text and you need small files, JPG at the default quality is a reasonable start; check the thumbnails before downloading.",
    },

    { h2: "Privacy and limits", id: "privacy" },
    {
      p: "The PDF is read into your browser's memory, rendered with PDF.js and saved as images on your device. No part of it is sent to a server. PDF.js is loaded only on this page and only when you convert, so it does not slow down the rest of the site.",
    },
    {
      ul: [
        "<strong>Fonts.</strong> Fonts embedded in the PDF are used as they are. For PDFs that rely on the standard PDF fonts or on Chinese, Japanese or Korean character sets without embedding them, matching font data is loaded from this site (not from a third party) the first time it is needed.",
        "<strong>Password-protected PDFs</strong> that need a password to open are not supported. Open the file in your PDF reader, remove the password, and try again.",
        "<strong>Interactive content</strong> such as form fields shows as it appears on the page; video, sound and links do not carry over into an image.",
        "<strong>Text becomes pixels.</strong> The images cannot be searched or copied from. Keep the PDF if you need the text.",
        "<strong>Damaged files</strong> that your PDF reader struggles with may not render here either.",
      ],
    },
  ],
  faq: [
    {
      q: "Is my PDF uploaded?",
      a: "No. The PDF is opened and rendered in your browser using PDF.js. Nothing is sent to a server, so it is safe for confidential documents.",
    },
    {
      q: "What DPI should I choose?",
      a: "150 DPI is a good default for screens, email and slides; a US Letter page comes out at 1,275 x 1,650 pixels. Choose 300 DPI for printing or small print, which gives 2,550 x 3,300 pixels.",
    },
    {
      q: "How is DPI related to the image size?",
      a: "PDF pages are measured in points, 72 to the inch, so the page is scaled by DPI divided by 72. At 150 DPI the scale is 2.083, so a 612-point-wide Letter page becomes 1,275 pixels wide.",
    },
    {
      q: "Should I pick JPG or PNG?",
      a: "PNG keeps text and line drawings perfectly sharp but makes bigger files. JPG makes much smaller files, especially for pages with photos or scans, at the cost of slight softening.",
    },
    {
      q: "How do I download all the pages at once?",
      a: "Click Download all (ZIP) after the conversion finishes. You get one ZIP file with every page, named in page order, such as report-page-01.jpg.",
    },
    {
      q: "Can I convert a password-protected PDF?",
      a: "Not if it needs a password to open. Remove the password in your PDF reader first, then convert the unlocked copy.",
    },
    {
      q: "Why can't I select the text in the images?",
      a: "The pages are rendered as pictures, so the text becomes pixels. Keep the original PDF if you need to search or copy the text.",
    },
  ],
  related: ["image/compress-image", "image/resize-image", "image/convert-image", "developer/image-base64", "text/word-counter"],
};

export default content;
