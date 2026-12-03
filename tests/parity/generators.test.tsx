import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { expectParityX, legacy, react, run, type Case, type Step } from "./legacy-tools";
import { noopContext } from "../setup";
import BusinessName from "@/calculators/generators/business-name";
import DecisionMaker from "@/calculators/generators/decision-maker";
import QrCode from "@/calculators/generators/qr-code";
import QuoteGenerator from "@/calculators/generators/quote-generator";
import RandomName from "@/calculators/generators/random-name";
import jsQR from "jsqr";
import { QUOTES, sampleBusinessNames, sampleNames } from "@/formulas/generators";
import { renderToString } from "react-dom/server";
import { QRErrorCorrectLevel, QRTooLongError, QR_QUIET, makeQR, qrMatrix, type ECName } from "@/formulas/qrcode";

// Random tools: Math.random and crypto.getRandomValues are seeded with the
// same stream on both sides, so the output can be compared exactly. Events
// differ in count (the old pages regenerate on both "input" and "change"), so
// each case reseeds both sides right before the final regeneration.

describe("generators parity", () => {
  // Changed 2026-12-03 for speed: the generators open with a fixed example
  // that is part of the page HTML (shown at once, no layout shift); the
  // Generate buttons are still random and are compared with the old pages below.
  it("generators open with a fixed example in the page HTML", () => {
    const names = sampleNames().split("\n");
    expect(names).toHaveLength(10);
    expect(new Set(names).size).toBe(10);
    expect(sampleNames()).toBe(sampleNames());
    const biz = sampleBusinessNames("Calc", "tech");
    expect(biz).toHaveLength(20);
    expect(new Set(biz).size).toBe(20);
    expect(biz.every((n) => /calc/i.test(n))).toBe(true);
    expect(renderToString(<RandomName />)).toContain(names[0]);
    expect(renderToString(<BusinessName />)).toContain(biz[0]);
    expect(renderToString(<QuoteGenerator />)).toContain(QUOTES[0][1]);
  });

  it("business name matches business-name.html", () => {
    const outputs = ["names"];
    // The first batch is a fixed example since 2026-12-03 (see the test below), not random.
    const cases: Case[] = [];
    for (const kw of ["Calc", "nova", "  spaced  ", "", "X", "Acme Labs", "über"])
      for (const ind of ["tech", "finance", "health", "creative", "generic"])
        for (const seed of [1, 99])
          cases.push({ steps: [{ set: "kw", value: kw }, { set: "industry", value: ind }, { reseed: seed }, { click: "gen" }] });
    // Pattern 3 of the old page spliced two different suffixes into one word
    // ("Nova Gtack"); fixed 2026-12-01, so the old page is patched the same way.
    const patchHtml = (html: string) => {
      const bad = "else if(pattern===3)n=cap+' '+pick(sufs)[0].toUpperCase()+pick(sufs).slice(1);";
      if (!html.includes(bad)) throw new Error("business-name.html: pattern 3 line not found");
      return html.replace(bad, () => "else if(pattern===3){var s3=pick(sufs);n=cap+' '+s3[0].toUpperCase()+s3.slice(1);}");
    };
    expectParityX({ legacy: "generators/business-name.html", Component: BusinessName, outputs, cases, options: { seed: 7, patchHtml } });
  }, 120000);

  it("decision maker matches decision-maker.html", () => {
    const cases: Case[] = [{ name: "nothing decided yet", steps: [] }];
    for (const opts of ["Pizza\nBurger\nSushi\nPasta\nSalad", "Yes\nNo", "  one  \n\n two\n", "Only", "a\nb\nc\nd\ne\nf\ng\nh\ni\nj\nk"])
      for (const seed of [3, 4, 5]) cases.push({ steps: [{ set: "opts", value: opts }, { reseed: seed }, { click: "decide" }] });
    cases.push({ name: "empty list alerts and shows nothing", steps: [{ set: "opts", value: " \n \n" }, { click: "decide" }] });
    cases.push({ name: "decide twice", steps: [{ reseed: 8 }, { click: "decide" }, { click: "decide" }] });
    // Only the display part of the style is compared; the animation runs on a timer.
    const strip = (s: string) => (s.match(/display:\s*\w+/) || [""])[0].replace(/\s/g, "");
    for (const c of cases) {
      const old = legacy("generators/decision-maker.html");
      run(old, c.steps, "legacy");
      const want = [old.read("choice"), strip(old.read("attr:style:result"))];
      old.close();
      const neu = react(DecisionMaker);
      run(neu, c.steps, "react");
      const got = [neu.read("choice"), strip(neu.read("attr:style:result"))];
      neu.close();
      expect(got, c.name || JSON.stringify(c.steps)).toEqual(want);
    }
  }, 120000);

  // The quote list was replaced on 2026-12-01 with sourced quotations (the
  // old page's list had misattributions), so there is no old page to match.
  // Behavior is checked directly: a listed quote shows, and "Next quote"
  // never repeats the one on screen.
  it("quote generator shows listed quotes and never repeats one twice in a row", () => {
    const d = react(QuoteGenerator, { seed: 11 });
    let prev = d.read("quote");
    expect(QUOTES.some(([t, a]) => prev === `"${t}"- ${a}`)).toBe(true);
    for (let i = 0; i < 200; i++) {
      d.click("next");
      const cur = d.read("quote");
      expect(cur).not.toBe(prev);
      prev = cur;
    }
    d.close();
  }, 120000);

  it("random name matches random-name.html", () => {
    const outputs = ["value:out"];
    const cases: Case[] = [];
    for (const g of ["any", "m", "f"])
      for (const n of ["1", "10", "100", "250", "1000"])
        for (const fmt of ["full", "lf", "initial"])
          cases.push({ steps: [{ set: "gender", value: g }, { set: "count", value: n }, { set: "format", value: fmt }, { reseed: 21 }, { click: "gen" }] });
    // Deliberate change: Patel, Khan and Singh were removed from the surname
    // list; remove them from the old page too so the rest still matches.
    const patchHtml = (h: string) => h.replace("'Patel','Khan','Singh',", "");
    expectParityX({ legacy: "generators/random-name.html", Component: RandomName, outputs, cases, options: { seed: 5, patchHtml } });
  }, 120000);

  it("random name rejects counts that are not whole numbers from 1 to 1,000", () => {
    // Deliberate change: the old page accepted any count (fractions rounded up, no limit).
    const ASK = "How many names? Enter a whole number of 1 or more.";
    const check = (count: string, msg: string | null) => {
      const d = react(RandomName);
      run(d, [{ set: "count", value: "4" }, { set: "count", value: count }], "react");
      const notice = d.el("#problem .notice-body")?.textContent ?? null;
      const disabled = (d.el("#gen") as HTMLButtonElement).disabled;
      const n = d.read("value:out").split("\n").length;
      d.close();
      expect({ notice, disabled }, count).toEqual({ notice: msg, disabled: msg != null });
      // Invalid input keeps the last valid batch of 4.
      expect(n, count).toBe(msg ? 4 : +count);
    };
    for (const count of ["0", "", "-3", "2.5"]) check(count, ASK);
    check("1001", "You can generate up to 1,000 names at a time.");
    check("1000", null);
    check("3", null);
  });
});

/* ---------------------------------------------------------------- QR code */

// The old page loads qrcodejs 1.0.0 from cdnjs, which the test does not
// fetch or run. Instead a stub QRCode records the options the page passes
// (text, size, colours, correction level). The new page draws on a canvas;
// a recording context captures every module it paints. The test then checks
// that the canvas holds exactly the matrix the ported encoder produces for
// the old page's options, in the old page's colours and size.
const STUB = `<script>
var QRCode = function (el, o) {
  var pre = document.createElement('pre');
  pre.className = 'qr-stub';
  pre.textContent = JSON.stringify({ text: o.text, width: o.width, height: o.height, colorDark: o.colorDark, colorLight: o.colorLight, correctLevel: o.correctLevel });
  el.appendChild(pre);
  el.title = o.text;
};
QRCode.CorrectLevel = { L: 1, M: 0, Q: 3, H: 2 };
</script>`;
const patchHtml = (html: string) => html.replace(/<script src="https:\/\/cdnjs[^"]*qrcode[^"]*"><\/script>/, () => STUB);

type Rect = { style: unknown; x: number; y: number; w: number; h: number };
const drawn = new WeakMap<HTMLCanvasElement, Rect[]>();
const realGetContext = HTMLCanvasElement.prototype.getContext;

describe("qr code parity", () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
      const rects: Rect[] = [];
      drawn.set(this, rects);
      const base = noopContext() as object;
      const ctx: Record<string, unknown> = {
        fillStyle: "",
        strokeStyle: "",
        lineWidth: 1,
        clearRect: () => (rects.length = 0),
        fillRect: (x: number, y: number, w: number, h: number) => rects.push({ style: ctx.fillStyle, x, y, w, h }),
        strokeRect: () => {},
      };
      return new Proxy(ctx, { get: (t, p) => (p in t ? t[p as string] : Reflect.get(base, p)) });
    } as never;
  });
  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = realGetContext;
  });

  const T = { click: '[data-t="text"]' };
  const W = { click: '[data-t="wifi"]' };
  const E = { click: '[data-t="email"]' };
  const P = { click: '[data-t="phone"]' };
  const S = { click: '[data-t="sms"]' };
  // The old page defaults to the old placeholder URL and the new one to
  // swiftfigure.com, so the "default" case sets the old default on both sides.
  const cases: Case[] = [{ name: "default", steps: [{ set: "txt", value: "https://calchub.example.com" }] }];
  for (const txt of ["https://example.com", "a", "Hello, world!", "1", "12345678901234567890", "Ünïcødé text", "日本語", "😀 emoji", "x".repeat(300), "y".repeat(1200), ""])
    for (const ec of ["L", "M", "Q", "H"]) cases.push({ steps: [T, { set: "txt", value: "https://calchub.example.com" }, { set: "txt", value: txt }, { set: "ec", value: ec }] });
  cases.push({ name: "too long for version 40", steps: [{ set: "ec", value: "H" }, { set: "txt", value: "z".repeat(1300) }] });
  for (const size of ["300", "100", "57", "1000", "5000", "", "abc", "333"]) cases.push({ steps: [{ set: "size", value: size }] });
  cases.push({ steps: [{ set: "fg", value: "#FF0000" }, { set: "bg", value: "#00ff00" }] });
  cases.push({ steps: [W, { set: "wssid", value: "Home" }, { set: "wpass", value: "secret pass" }, { set: "wenc", value: "WEP" }] });
  cases.push({ steps: [W, { set: "wssid", value: "Cafe" }, { set: "wenc", value: "nopass" }] });
  cases.push({ name: "wifi without ssid", steps: [W, { set: "wpass", value: "x" }] });
  cases.push({ steps: [E, { set: "email", value: "hello@example.com" }] });
  cases.push({ name: "email empty", steps: [E] });
  cases.push({ steps: [P, { set: "phone", value: "+1 555 0100" }] });
  cases.push({ steps: [S, { set: "smsTo", value: "+447700900000" }, { set: "smsBody", value: "Running late: 10 min" }] });
  cases.push({ name: "sms without number", steps: [S, { set: "smsBody", value: "hi" }] });
  cases.push({ name: "back to text keeps text", steps: [{ set: "txt", value: "kept" }, E, T] });

  it("qr code matches qr-code.html (options, matrix, colours, size)", () => {
    for (const c of cases) {
      const label = c.name || JSON.stringify(c.steps);
      // Both pages start from the same text: the old page's default is the old
      // placeholder URL, the new page's is swiftfigure.com.
      const steps: Step[] = [{ set: "txt", value: "https://calchub.example.com" }, ...c.steps];
      const old = legacy("generators/qr-code.html", { patchHtml });
      run(old, steps, "legacy");
      const stub = old.el("#qrBox .qr-stub");
      const opts = stub ? JSON.parse(stub.textContent || "{}") : null;
      const wantStatus = old.read("qrStatus");
      const wantTitle = old.read("attr:title:qrBox");
      old.close();

      const neu = react(QrCode);
      run(neu, steps, "react");
      const canvas = neu.el("#qrBox canvas") as HTMLCanvasElement | null;
      const gotStatus = neu.read("qrStatus");
      const gotTitle = neu.read("attr:title:qrBox");

      let expectCanvas = false;
      let encodeError: string | null = null;
      if (opts) {
        try {
          const m = qrMatrix(makeQR(opts.text, opts.correctLevel));
          expectCanvas = true;
          expect(canvas, label).not.toBeNull();
          expect(canvas!.width, label).toBe(opts.width);
          expect(canvas!.height, label).toBe(opts.height);
          // Since 2026-12-01 the image has a 4-module quiet zone (QR_QUIET):
          // one light fill of the whole canvas, then the modules inset by 4.
          const all = drawn.get(canvas!) || [];
          const n = m.length;
          expect(all.length, label).toBe(n * n + 1);
          expect(all[0].style, label).toBe(opts.colorLight);
          const rects = all.slice(1);
          const got = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, col) => rects[r * n + col].style === opts.colorDark));
          expect(got, label).toEqual(m);
          for (const rc of rects) expect([opts.colorDark, opts.colorLight], label).toContain(rc.style);
          expect(rects[n + 1].w, label).toBeCloseTo(opts.width / (n + 2 * QR_QUIET));
        } catch (e) {
          if ((e as Error).name === "AssertionError") throw e;
          encodeError = (e as Error).message;
        }
      }
      if (!expectCanvas) expect(canvas, label).toBeNull();
      // Deliberate change: over-long text shows a warning notice (the old page
      // threw a TypeError inside qrcodejs). The stub never fails, so assert it directly.
      if (encodeError != null) {
        expect(encodeError, label).toBe(new QRTooLongError().message);
        expect(gotStatus, label).toBe("");
        expect(neu.read("qrError"), label).toContain(encodeError);
      } else {
        expect(gotStatus, label).toBe(wantStatus);
        expect(neu.el("#qrError"), label).toBeNull();
        expect(gotTitle, label).toBe(wantTitle);
      }
      neu.close();
    }
  }, 120000);

  it("encodes text as plain UTF-8 and picks the smallest version that fits", () => {
    // Deliberate change: qrcodejs 1.0.0 overflowed at H here (stale UTF-8 bytes).
    // "Ünïcødé" is 12 UTF-8 bytes: 108 bits needs version 2 at H, fits version 1 at L.
    expect(makeQR("Ünïcødé", QRErrorCorrectLevel.H).typeNumber).toBe(2);
    expect(makeQR("Ünïcødé", QRErrorCorrectLevel.L).typeNumber).toBe(1);
    // ISO/IEC 18004 Table 7 byte-mode capacities (versions 1-40, levels L M Q H).
    const iso = [
      [17, 14, 11, 7], [32, 26, 20, 14], [53, 42, 32, 24], [78, 62, 46, 34], [106, 84, 60, 44], [134, 106, 74, 58], [154, 122, 86, 64], [192, 152, 108, 84],
      [230, 180, 130, 98], [271, 213, 151, 119], [321, 251, 177, 137], [367, 287, 203, 155], [425, 331, 241, 177], [458, 362, 258, 194],
      [520, 412, 292, 220], [586, 450, 322, 250], [644, 504, 364, 280], [718, 560, 394, 310], [792, 624, 442, 338], [858, 666, 482, 382],
      [929, 711, 509, 403], [1003, 779, 565, 439], [1091, 857, 611, 461], [1171, 911, 661, 511], [1273, 997, 715, 535], [1367, 1059, 751, 593],
      [1465, 1125, 805, 625], [1528, 1190, 868, 658], [1628, 1264, 908, 698], [1732, 1370, 982, 742], [1840, 1452, 1030, 790],
      [1952, 1538, 1112, 842], [2068, 1628, 1168, 898], [2188, 1722, 1228, 958], [2303, 1809, 1283, 983], [2431, 1911, 1351, 1051],
      [2563, 1989, 1423, 1093], [2699, 2099, 1499, 1139], [2809, 2213, 1579, 1219], [2953, 2331, 1663, 1273],
    ];
    const levels: ECName[] = ["L", "M", "Q", "H"];
    // Boundary spot checks (every version would make this test slow).
    for (const v of [1, 2, 5, 9, 10, 17, 26, 27, 33, 40])
      levels.forEach((ec, i) => {
        const cap = iso[v - 1][i];
        expect(makeQR("a".repeat(cap), QRErrorCorrectLevel[ec]).typeNumber, `${ec} v${v} at capacity`).toBe(v);
        if (v < 40) expect(makeQR("a".repeat(cap + 1), QRErrorCorrectLevel[ec]).typeNumber, `${ec} v${v} + 1 byte`).toBe(v + 1);
        else expect(() => makeQR("a".repeat(cap + 1), QRErrorCorrectLevel[ec])).toThrow(QRTooLongError);
      });
    // Capacity counts bytes, not characters: "é" is 2 bytes.
    expect(() => makeQR("é".repeat(637), QRErrorCorrectLevel.H)).toThrow(QRTooLongError);
    expect(makeQR("é".repeat(636), QRErrorCorrectLevel.H).typeNumber).toBe(40);
  });

  it("encoder output has valid finder, timing and format patterns", () => {
    const bch = (v: number) => {
      let d = v << 10;
      const g = 0b10100110111;
      for (let i = 14; i >= 10; i--) if (d & (1 << i)) d ^= g << (i - 10);
      return d;
    };
    for (const text of ["https://example.com", "Hello", "x".repeat(500), "日本語"])
      for (const ec of ["L", "M", "Q", "H"] as const) {
        const m = qrMatrix(makeQR(text, QRErrorCorrectLevel[ec]));
        const n = m.length;
        expect((n - 17) % 4).toBe(0);
        for (const [r0, c0] of [
          [0, 0],
          [0, n - 7],
          [n - 7, 0],
        ])
          for (let r = 0; r < 7; r++)
            for (let c = 0; c < 7; c++) {
              const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
              expect(m[r0 + r][c0 + c]).toBe(ring !== 2);
            }
        for (let i = 8; i < n - 8; i++) {
          expect(m[6][i]).toBe(i % 2 === 0);
          expect(m[i][6]).toBe(i % 2 === 0);
        }
        // Format bits around the top-left finder, most significant first.
        const pos = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
        let bits = 0;
        for (const [r, c] of pos) bits = (bits << 1) | (m[r][c] ? 1 : 0);
        const fmt = bits ^ 0b101010000010010;
        expect(fmt >> 13).toBe(QRErrorCorrectLevel[ec]);
        expect(bch(fmt >> 10)).toBe(fmt & 0x3ff);
        expect(m[n - 8][8]).toBe(true);
      }
  });
});

/* ------------------------------------------------- QR decode (jsQR) */

// The encoder is checked against an independent decoder: the module matrix is
// drawn as black-on-white RGBA pixels with a 4-module quiet zone and decoded
// with jsQR. The decoded bytes must equal the UTF-8 encoding of the input.
function decodeQR(text: string, ec: ECName) {
  const m = qrMatrix(makeQR(text, QRErrorCorrectLevel[ec]));
  const scale = m.length > 100 ? 3 : 4;
  const quiet = 4;
  const size = (m.length + quiet * 2) * scale;
  const px = new Uint8ClampedArray(size * size * 4).fill(255);
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m.length; c++) {
      if (!m[r][c]) continue;
      for (let y = 0; y < scale; y++)
        for (let x = 0; x < scale; x++) {
          const i = (((r + quiet) * scale + y) * size + (c + quiet) * scale + x) * 4;
          px[i] = px[i + 1] = px[i + 2] = 0;
        }
    }
  return { code: jsQR(px, size, size, { inversionAttempts: "dontInvert" }), version: (m.length - 17) / 4 };
}

const utf8 = (s: string) => Array.from(new TextEncoder().encode(s));

describe("qr code decodes with jsQR", () => {
  const samples: Record<string, string> = {
    ascii: "Hello, world!",
    digit: "1",
    url: "https://example.com/path?q=mortgage+calculator&ref=home#top",
    wifi: "WIFI:T:WPA;S:Home Network;P:p@ss;w0rd!;;",
    wifiAccented: "WIFI:T:WPA;S:Café Wi-Fi;P:mötley crüe;;",
    vcard: "BEGIN:VCARD\nVERSION:3.0\nN:Doe;Jane;;;\nFN:Jane Doe\nORG:Example Ltd\nTEL;TYPE=CELL:+44 7700 900000\nEMAIL:jane@example.com\nEND:VCARD",
    vcardAccented: "BEGIN:VCARD\nVERSION:3.0\nFN:Zoë Müller-Łukasiewicz\nADR:;;Straße 1;München;;80331;Deutschland\nEND:VCARD",
    accented: "Ünïcødé",
    accentedThenAscii: "é then plain ASCII text after it",
    mixed: "Price: €20 / £17 / ¥3000 - naïve café",
    emoji: "😀 emoji 🎉 party 👍🏽",
    emojiOnly: "😀",
    cjk: "日本語のテキスト",
    sms: "SMSTO:+447700900000:Running late: 10 min",
  };
  const levels: ECName[] = ["L", "M", "Q", "H"];

  it("round-trips every sample at every level", () => {
    for (const [name, text] of Object.entries(samples))
      for (const ec of levels) {
        const { code, version } = decodeQR(text, ec);
        const label = `${name} ${ec}`;
        expect(code, label).not.toBeNull();
        expect(code!.binaryData, label).toEqual(utf8(text));
        expect(code!.data, label).toBe(text);
        expect(code!.version, label).toBe(version);
      }
  });

  it("round-trips several lengths up to each level's maximum", () => {
    const max: Record<ECName, number> = { L: 2953, M: 2331, Q: 1663, H: 1273 };
    // Printable ASCII, and a mix of 1-, 2-, 3- and 4-byte characters, cut to a byte budget.
    const ascii = (n: number) => Array.from({ length: n }, (_, i) => String.fromCharCode(33 + (i % 94))).join("");
    const unit = "Ab1 é€😀 ";
    const mixed = (n: number) => {
      let out = "";
      let bytes = 0;
      for (const ch of unit.repeat(Math.ceil(n / 3))) {
        const b = utf8(ch).length;
        if (bytes + b > n) break;
        out += ch;
        bytes += b;
      }
      return out;
    };
    for (const ec of levels)
      for (const n of [1, 10, 50, 100, 250, 500, 1000, max[ec] - 3, max[ec]]) {
        if (n > max[ec]) continue;
        for (const text of [ascii(n), mixed(n)]) {
          const { code } = decodeQR(text, ec);
          const label = `${ec} ${n} bytes ${text.slice(0, 12)}`;
          expect(code, label).not.toBeNull();
          expect(code!.data, label).toBe(text);
        }
      }
  });
});
