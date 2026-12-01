// Written for US/UK/EU readers on 2026-11-30. The article quotes no measured
// file sizes: results depend on the image and the browser's encoder, so none
// are stated as fact.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Image Converter",
  intro: "Convert images between JPG, PNG and WebP, and turn GIF, BMP or AVIF files into one of them. The conversion runs entirely in your browser.",
  title: "Image Converter - Convert JPG, PNG and WebP Online",
  description:
    "Free image converter that runs in your browser. Convert JPG to PNG, PNG to JPG, WebP to JPG or PNG, and GIF, BMP or AVIF to JPG, PNG or WebP. No upload needed.",
  keywords:
    "image converter, convert image, jpg to png, png to jpg, webp to jpg, webp to png, png to webp, jpg to webp, avif to jpg, gif to png, bmp to jpg, image format converter",
  features:
    "Converts JPG, PNG, WebP, GIF, BMP and AVIF input to JPG, PNG or WebP; mozjpeg and libwebp encoders; quality setting for JPG and WebP; batch of up to 20 images with ZIP download; correct file extensions; processed locally in the browser",
  appCategory: "MultimediaApplication",
  howto: [
    { name: "Add images", text: "Drop JPG, PNG, WebP, GIF, BMP or AVIF files on the box, or click it to choose them." },
    { name: "Pick the new format", text: "Choose JPG, PNG or WebP." },
    { name: "Set the quality for JPG or WebP", text: "Higher quality looks better and makes a bigger file. PNG has no quality setting because it is lossless." },
    { name: "Download", text: "Download each converted file, or all of them as a ZIP. Files get the right extension automatically." },
  ],
  body: [
    { h2: "What this image converter does", id: "what" },
    {
      lead: "Pick an image and a target format, and the tool saves a copy as <strong>JPG</strong>, <strong>PNG</strong> or <strong>WebP</strong> with the right file extension. It reads JPG, PNG, WebP and GIF in every current browser, and BMP and AVIF wherever your browser can open them.",
    },
    {
      p: "The conversion is done by your browser on your own device, using the same image engine that displays pictures on web pages. The file is never uploaded, so the tool is safe for private images and works without waiting for an upload.",
    },
    {
      takeaways: [
        "Convert WebP to JPG or PNG when an app, printer or website will not accept WebP.",
        "Convert PNG photos to JPG or WebP for much smaller files.",
        "Convert to PNG when you need lossless quality or transparency in an app that does not take WebP.",
        "JPG cannot store transparency: transparent areas become white.",
        "Converting a JPG to PNG does not restore detail the JPG already lost.",
      ],
    },

    { h2: "How to use it", id: "how-to-use" },
    {
      steps: [
        "<strong>Add images.</strong> Drag them onto the box or click to pick them. Up to 20 files, each up to 50 MB.",
        "<strong>Pick the new format.</strong> JPG, PNG or WebP. Every file in the list is converted again when you change it.",
        "<strong>Adjust the quality</strong> if you chose JPG or WebP. The default of 90 keeps the picture close to the original; lower it for a smaller file.",
        "<strong>Download.</strong> Each file keeps its name with the new extension, for example <em>photo.webp</em> becomes <em>photo.jpg</em>. Use Download all (ZIP) to save the whole list at once.",
      ],
    },

    { h2: "Which format should you convert to?", id: "formats" },
    {
      table: {
        head: ["Format", "Compression", "Transparency", "Animation", "Best for"],
        rows: [
          ["JPG", "Lossy", "No", "No", "Photos that must open anywhere: email, print shops, older software"],
          ["PNG", "Lossless", "Yes", "Saved as a still here", "Screenshots, logos, diagrams, text, editing"],
          ["WebP", "Lossy or lossless", "Yes", "Saved as a still here", "Websites: smaller files for photos and graphics"],
          ["GIF (input)", "Lossless, 256 colors", "On/off only", "Yes", "Old animations; convert stills to PNG"],
          ["BMP (input)", "Usually none", "Rarely", "No", "Legacy Windows images; convert to PNG or JPG"],
          ["AVIF (input)", "Lossy or lossless", "Yes", "Yes", "Modern, very small files; convert when an app will not open them"],
        ],
        note: "Output is always a still image. JPG is written with mozjpeg and WebP with libwebp (lossy, with the quality you set); PNG with the browser's own encoder.",
      },
    },
    {
      h3: "Common conversions",
    },
    {
      ul: [
        "<strong>WebP to JPG:</strong> for an image saved from a website that your photo app, email client or print service will not accept.",
        "<strong>WebP to PNG:</strong> the same, when the image has a transparent background you want to keep.",
        "<strong>PNG to JPG:</strong> for photos or scanned pages saved as PNG, which are often far larger than they need to be.",
        "<strong>JPG or PNG to WebP:</strong> for images going onto your own website, to make pages load faster.",
        "<strong>AVIF, BMP or GIF to JPG or PNG:</strong> for files an older app cannot open.",
      ],
    },

    { h2: "Quality, transparency and other details", id: "details" },
    {
      p: "<strong>Quality.</strong> JPG and WebP are lossy, so they take a quality value from 1 to 100. Higher values keep more detail and make bigger files. PNG is lossless and has no quality setting; it keeps every pixel exactly as decoded.",
    },
    {
      p: "<strong>Transparency.</strong> PNG and WebP keep transparent backgrounds. JPG cannot store them, so the tool fills transparent areas with white rather than letting them turn black.",
    },
    {
      p: "<strong>Animated GIFs.</strong> Only the first frame is converted, giving a still image.",
    },
    {
      p: "<strong>Metadata.</strong> The new file is built from the pixels only, so EXIF data such as the camera model, date taken and GPS location is not copied across. Color profiles are also not embedded, so images from wide-gamut cameras may look very slightly different in color-managed apps.",
    },
    {
      callout:
        "<strong>Converting does not improve quality.</strong> A JPG converted to PNG keeps all the compression artifacts the JPG already had; it just stores them losslessly, in a bigger file. Convert from the best original you have.",
    },
    {
      p: "<strong>WebP output in some browsers.</strong> Not every browser can save WebP from a web page. If yours cannot, the browser writes a PNG instead; the tool tells you and names the download .png so the extension always matches the contents.",
    },

    { h2: "Private by design", id: "privacy" },
    {
      p: "Most online converters upload your image to a server. This one decodes the file, draws it on a canvas and saves it again in the format you chose, entirely inside your browser tab. There is no upload, no account and no copy kept anywhere.",
    },
  ],
  faq: [
    {
      q: "Is my image uploaded to a server?",
      a: "No. The conversion happens in your browser on your own device. The file never leaves it.",
    },
    {
      q: "How do I convert WebP to JPG?",
      a: "Add the WebP file, pick JPG as the new format, set the quality if you like, and click Download. Any transparent areas become white, since JPG cannot store transparency.",
    },
    {
      q: "Will converting PNG to JPG lose quality?",
      a: "A little, because JPG is lossy. At a high quality setting the difference is hard to see in photos. Sharp text and line art can show faint smudges; keep those as PNG or use WebP.",
    },
    {
      q: "Does converting JPG to PNG improve the image?",
      a: "No. PNG stores the pixels exactly, including the artifacts JPG compression already introduced. The file just gets bigger.",
    },
    {
      q: "Can I convert AVIF or BMP files?",
      a: "Yes, if your browser can open them. Current versions of the major browsers read AVIF; if yours cannot, the tool shows a message and you can try another browser.",
    },
    {
      q: "What happens to an animated GIF?",
      a: "Only the first frame is converted, so you get a still image.",
    },
    {
      q: "Why did I get a PNG when I chose WebP?",
      a: "Your browser cannot save WebP files from a web page, so it wrote PNG instead. The tool tells you when this happens and names the file .png. Chrome, Edge and Firefox can save WebP.",
    },
  ],
  related: ["image/compress-image", "image/resize-image", "image/pdf-to-jpg", "developer/image-base64", "developer/color-picker"],
};

export default content;
