// SMS segment counting and X (Twitter) post length, for the character
// counter. Both follow the published rules rather than a plain length.
import { graphemes } from "./text.ts";

/* ------------------------------------------------------------------ SMS */

// GSM 03.38 / 3GPP TS 23.038 default alphabet (one septet each) and its
// extension table (escape + character: two septets each). Written as
// escapes so the source stays ASCII.
const GSM_BASIC = new Set(
  Array.from(
    "@\u00a3$\u00a5\u00e8\u00e9\u00f9\u00ec\u00f2\u00c7\n\u00d8\u00f8\r\u00c5\u00e5" +
      "\u0394_\u03a6\u0393\u039b\u03a9\u03a0\u03a8\u03a3\u0398\u039e\u00c6\u00e6\u00df\u00c9" +
      " !\"#\u00a4%&'()*+,-./0123456789:;<=>?" +
      "\u00a1ABCDEFGHIJKLMNOPQRSTUVWXYZ\u00c4\u00d6\u00d1\u00dc\u00a7" +
      "\u00bfabcdefghijklmnopqrstuvwxyz\u00e4\u00f6\u00f1\u00fc\u00e0",
  ),
);
const GSM_EXTENSION = new Set(Array.from("\f^{}\[~]|\u20ac"));

export type SmsInfo = {
  encoding: "GSM-7" | "UCS-2";
  /** Septets (GSM-7) or UTF-16 code units (UCS-2) used. */
  units: number;
  /** Messages it is sent as (0 for empty text). */
  segments: number;
  /** Units a single message holds (160 or 70) and each part of a longer one (153 or 67). */
  single: number;
  perPart: number;
  /** Characters outside the GSM alphabet, which force UCS-2. */
  nonGsm: string[];
};

/**
 * GSM-7 when every character is in the GSM alphabet (extension characters
 * count two), otherwise UCS-2 for the whole message. One message holds 160
 * septets or 70 UCS-2 units; longer messages are split into parts of 153 or
 * 67 (the rest is the joining header), and a character is never split
 * between parts.
 */
export function smsInfo(text: string): SmsInfo {
  const chars = Array.from(text);
  const nonGsm = [...new Set(chars.filter((c) => !GSM_BASIC.has(c) && !GSM_EXTENSION.has(c)))];
  const gsm = nonGsm.length === 0;
  const sizes = gsm ? chars.map((c) => (GSM_EXTENSION.has(c) ? 2 : 1)) : chars.map((c) => c.length);
  const units = sizes.reduce((a, b) => a + b, 0);
  const single = gsm ? 160 : 70,
    perPart = gsm ? 153 : 67;
  let segments = 0;
  if (units > 0 && units <= single) segments = 1;
  else if (units > single) {
    let used = perPart;
    for (const n of sizes) {
      if (used + n > perPart) {
        segments++;
        used = 0;
      }
      used += n;
    }
  }
  return { encoding: gsm ? "GSM-7" : "UCS-2", units, segments, single, perPart, nonGsm };
}

/* ------------------------------------------------------------- X posts */

// twitter-text v3 config (github.com/twitter/twitter-text, configs v3):
// limit 280 at weight 1; code points in these ranges weigh 1, all others 2;
// each emoji weighs 2; every link counts as 23 (t.co).
export const X_LIMIT = 280;
export const X_URL_LENGTH = 23;
const X_LIGHT: [number, number][] = [
  [0, 4351],
  [8192, 8205],
  [8208, 8223],
  [8242, 8247],
];
// Links as X shortens them. X also links some bare domains (example.com);
// only text starting with http://, https:// or www. is treated as a link here.
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s]+/gi;
const EMOJI_RE = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u;

const weightOf = (cp: number) => (X_LIGHT.some(([a, b]) => cp >= a && cp <= b) ? 1 : 2);

/** Weighted length of an X post, as X counts it against the 280 limit. */
export function xPostLength(text: string): { length: number; links: number } {
  const t = text.normalize("NFC");
  let length = 0,
    links = 0,
    last = 0;
  const weigh = (part: string) => {
    for (const g of graphemes(part)) {
      if (EMOJI_RE.test(g)) length += 2;
      else for (const ch of g) length += weightOf(ch.codePointAt(0)!);
    }
  };
  for (const m of t.matchAll(URL_RE)) {
    weigh(t.slice(last, m.index));
    length += X_URL_LENGTH;
    links++;
    last = m.index! + m[0].length;
  }
  weigh(t.slice(last));
  return { length, links };
}
