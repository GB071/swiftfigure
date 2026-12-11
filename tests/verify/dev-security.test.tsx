// Independent correctness audit: developer and security tools (2026-12-01).
//
// Expected values come from published standards and independent
// implementations, never from our own formulas:
// - RFC 4648 section 10 (Base64 test vectors)
// - RFC 1321 appendix A.5 (MD5 test suite)
// - FIPS 180-4 / NIST CSRC "Examples with intermediate values" (SHA-1/256/512 of
//   "abc", the empty string and the 448-bit message), cross-checked against
//   Node's OpenSSL-backed node:crypto for arbitrary inputs
// - RFC 4180 (CSV), RFC 9562 section 5.4 (UUIDv4 version/variant bits)
// - CSS Color 4 section 7 sample code (HSL <-> sRGB), reimplemented below
// - ECMAScript built-ins as the oracle for URL encoding and regex matching
//   (String.prototype.matchAll handles zero-length matches per spec)
// - JS minifier: the original and minified code are both executed with
//   new Function and must return the same value
//
// Tests with a "FIXED 2026-12-01" comment were it.fails regressions for bugs
// found by this audit; the code has since been fixed and they now pass.
import { createHash, createHmac, randomBytes } from "node:crypto";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";

import Base64 from "@/calculators/security/base64";
import HashGenerator from "@/calculators/security/hash-generator";
import JwtDecoder from "@/calculators/security/jwt-decoder";
import PasswordGenerator from "@/calculators/security/password-generator";
import PasswordStrength from "@/calculators/security/password-strength";
import PinGenerator from "@/calculators/security/pin-generator";
import RandomString from "@/calculators/security/random-string";
import UuidGenerator from "@/calculators/security/uuid-generator";
import JsonFormatter from "@/calculators/developer/json-formatter";
import JsonValidator from "@/calculators/developer/json-validator";
import JsonToCsv from "@/calculators/developer/json-to-csv";
import CsvToJson from "@/calculators/developer/csv-to-json";
import UrlEncodeDecode from "@/calculators/developer/url-encode-decode";
import RegexTester from "@/calculators/developer/regex-tester";
import HexRgb from "@/calculators/developer/hex-rgb";
import ColorPicker from "@/calculators/developer/color-picker";
import XmlFormatter from "@/calculators/developer/xml-formatter";
import CssMinifier from "@/calculators/developer/css-minifier";
import JsMinifier from "@/calculators/developer/js-minifier";
import HtmlFormatter from "@/calculators/developer/html-formatter";
import ImageBase64 from "@/calculators/developer/image-base64";
import MetaTagGenerator from "@/calculators/seo/meta-tag-generator";

import {
  base64Convert,
  b64urlDecode,
  decodeJwt,
  fmtCrackTime,
  formatUuid,
  generatedStrength,
  generatePassword,
  generatePin,
  generatePins,
  generateStrings,
  generateUuids,
  hashBytes,
  isWeakPin,
  md5,
  passwordPool,
  passwordProblem,
  shaHex,
  STRING_SETS,
  stringProblem,
  uuidV4,
  type PasswordOptions,
} from "@/formulas/security";
import { guessesDisplay, loadPasswordChecker, type PasswordChecker } from "@/formulas/password-check";
import { csvToJson, formatJson, jsonToCsv, lossyNumbers, parseCSV, validateJson } from "@/formulas/data-convert";
import { formatXml, metaTags, minifyXml, prettyXml, runRegex, urlTransform, decodeImage, fileInfo, sniffImage } from "@/formulas/text-tools";
import { hexToRgb, hexToRgba, hslToRgb, hsvToRgb, rgbaToHex, rgbToHex, rgbToHsl, rgbToHsv } from "@/formulas/color";
import { cssBeautify, sizeStats } from "@/formulas/minify";
import { beautifyJs, loadCssMinifier, minifyJs } from "@/formulas/minify-lib";
import { formatHtml } from "@/formulas/html-format";

/* ------------------------------------------------------------- helpers */

const el = (id: string) => document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement;
const val = (id: string) => el(id).value;
const txt = (id: string) => (document.getElementById(id)?.textContent ?? "").replace(/\s+/g, " ").trim();
const type = (id: string, value: string) =>
  act(() => {
    fireEvent.change(el(id), { target: { value } });
  });
const click = (target: string | Element) =>
  act(() => {
    fireEvent.click(typeof target === "string" ? document.querySelector(target)! : target);
  });
const buttonByText = (t: string) => Array.from(document.querySelectorAll("button")).find((b) => b.textContent?.trim() === t)!;

const nodeHash = (alg: string, s: string) => createHash(alg).update(Buffer.from(s, "utf8")).digest("hex");

/** Small deterministic PRNG (mulberry32) used as a fair 32-bit source. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (t ^ (t >>> 14)) >>> 0;
  };
}
const seededArray = (seed: number) => {
  const r = mulberry32(seed);
  return (n: number) => Array.from({ length: n }, r);
};

/* =============================================================== Base64 */

// RFC 4648 section 10 test vectors.
const RFC4648: [string, string][] = [
  ["", ""],
  ["f", "Zg=="],
  ["fo", "Zm8="],
  ["foo", "Zm9v"],
  ["foob", "Zm9vYg=="],
  ["fooba", "Zm9vYmE="],
  ["foobar", "Zm9vYmFy"],
];

describe("security/base64", () => {
  it("encodes the RFC 4648 section 10 vectors", () => {
    for (const [plain, b64] of RFC4648) expect(base64Convert("enc", plain)).toBe(b64);
  });
  it("decodes the RFC 4648 section 10 vectors", () => {
    for (const [plain, b64] of RFC4648) expect(base64Convert("dec", b64)).toBe(plain);
  });
  it("encodes text as UTF-8 bytes (e acute = C3 A9, CJK = 3 bytes, emoji = 4 bytes)", () => {
    // Bytes from the Unicode/UTF-8 tables; Base64 of those bytes by RFC 4648.
    expect(base64Convert("enc", "\u00e9")).toBe("w6k="); // C3 A9
    expect(base64Convert("enc", "\u65e5\u672c")).toBe("5pel5pys"); // E6 97 A5 E6 9C AC
    expect(base64Convert("enc", "\u{1F600}")).toBe("8J+YgA=="); // F0 9F 98 80
    for (const s of ["\u00e9", "\u65e5\u672c", "\u{1F600}", "na\u00efve caf\u00e9 \u20ac5"]) {
      expect(base64Convert("enc", s)).toBe(Buffer.from(s, "utf8").toString("base64"));
      expect(base64Convert("dec", Buffer.from(s, "utf8").toString("base64"))).toBe(s);
    }
  });
  it("article padding table (Man / Ma / M / Hello) matches", () => {
    expect(base64Convert("enc", "Man")).toBe("TWFu");
    expect(base64Convert("enc", "Ma")).toBe("TWE=");
    expect(base64Convert("enc", "M")).toBe("TQ==");
    expect(base64Convert("enc", "Hello")).toBe("SGVsbG8=");
  });
  it("tolerates missing padding and whitespace on decode (forgiving-base64 per WHATWG atob)", () => {
    expect(base64Convert("dec", "Zm9vYg")).toBe("foob");
    expect(base64Convert("dec", "Zm9v\nYmFy")).toBe("foobar");
  });
  it("reports an error instead of output for invalid input", () => {
    expect(base64Convert("dec", "Zm9v!")).toMatch(/^Error:/);
    expect(base64Convert("dec", "Z")).toMatch(/^Error:/);
    // Bytes FF EF are not UTF-8 text: an error, not mojibake.
    expect(base64Convert("dec", "/+8=")).toMatch(/^Error:/);
  });
  it("URL-safe alphabet (- and _) is not accepted by the decoder (article describes it; tool is standard only)", () => {
    // Documented gap, not a wrong result: the user gets an error, not bad text.
    expect(base64Convert("dec", Buffer.from("\u00ff\u00fe?>", "latin1").toString("base64url"))).toMatch(/^Error:/);
  });
  it("renders: encode then decode", () => {
    render(<Base64 />);
    type("in", "foobar");
    expect(val("out")).toBe("Zm9vYmFy");
    click(buttonByText("Decode"));
    type("in", "Zm9vYmE=");
    expect(val("out")).toBe("fooba");
  });
});

/* =============================================================== Hashes */

// RFC 1321 appendix A.5.
const MD5_SUITE: [string, string][] = [
  ["", "d41d8cd98f00b204e9800998ecf8427e"],
  ["a", "0cc175b9c0f1b6a831c399e269772661"],
  ["abc", "900150983cd24fb0d6963f7d28e17f72"],
  ["message digest", "f96b697d7cb7938d525a2f31aaf161d0"],
  ["abcdefghijklmnopqrstuvwxyz", "c3fcd3d76192e4007dfb496cca67e13b"],
  ["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", "d174ab98d277d9f5a5611c2c9f419d9f"],
  ["12345678901234567890123456789012345678901234567890123456789012345678901234567890", "57edf4a22be3c955ac49da2e2107b67a"],
];

// FIPS 180-4 examples (NIST CSRC example values).
const SHA_VECTORS: { alg: "SHA-1" | "SHA-256" | "SHA-512"; msg: string; hex: string }[] = [
  { alg: "SHA-1", msg: "abc", hex: "a9993e364706816aba3e25717850c26c9cd0d89d" },
  { alg: "SHA-1", msg: "", hex: "da39a3ee5e6b4b0d3255bfef95601890afd80709" },
  { alg: "SHA-1", msg: "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq", hex: "84983e441c3bd26ebaae4aa1f95129e5e54670f1" },
  { alg: "SHA-256", msg: "abc", hex: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad" },
  { alg: "SHA-256", msg: "", hex: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" },
  { alg: "SHA-256", msg: "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq", hex: "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1" },
  {
    alg: "SHA-512",
    msg: "abc",
    hex: "ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f",
  },
  {
    alg: "SHA-512",
    msg: "",
    hex: "cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e",
  },
];

describe("security/hash-generator", () => {
  it("MD5 matches the RFC 1321 A.5 test suite", () => {
    for (const [m, h] of MD5_SUITE) expect(md5(m)).toBe(h);
  });
  it("MD5 matches OpenSSL across every length 0..200 (padding boundaries 55/56/64/119/120)", () => {
    for (let n = 0; n <= 200; n++) {
      const s = "x".repeat(n);
      expect(md5(s), "length " + n).toBe(nodeHash("md5", s));
    }
  });
  it("MD5 hashes the UTF-8 bytes of Unicode text", () => {
    for (const s of ["\u00e9", "\u65e5\u672c\u8a9e", "\u{1F600}\u{1F389}", "caf\u00e9 \u20ac"]) expect(md5(s)).toBe(nodeHash("md5", s));
  });
  it("SHA-1/256/512 match the FIPS 180-4 example vectors", async () => {
    for (const v of SHA_VECTORS) expect(await shaHex(v.alg, v.msg), v.alg + " " + JSON.stringify(v.msg)).toBe(v.hex);
  });
  it("SHA digests of Unicode text match OpenSSL over UTF-8", async () => {
    for (const s of ["\u00e9", "\u65e5\u672c\u8a9e", "\u{1F600}", "a".repeat(1000)]) {
      expect(await shaHex("SHA-1", s)).toBe(nodeHash("sha1", s));
      expect(await shaHex("SHA-256", s)).toBe(nodeHash("sha256", s));
      expect(await shaHex("SHA-512", s)).toBe(nodeHash("sha512", s));
    }
  });
  it("renders all four digests for the default text and for an empty input", async () => {
    render(<HashGenerator />);
    await waitFor(() => expect(val("sha256")).toBe(nodeHash("sha256", "Hello World")));
    expect(val("md5")).toBe(nodeHash("md5", "Hello World"));
    expect(val("sha1")).toBe(nodeHash("sha1", "Hello World"));
    expect(val("sha512")).toBe(nodeHash("sha512", "Hello World"));
    type("t", "");
    await waitFor(() => expect(val("sha256")).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"));
    expect(val("md5")).toBe("d41d8cd98f00b204e9800998ecf8427e");
  });

  // Added 2026-12-10: bytes (files), SHA-384, HMAC and the compare field.
  it("hashBytes matches OpenSSL for every algorithm on random bytes, plain and HMAC", async () => {
    for (const n of [1, 55, 56, 63, 64, 65, 119, 120, 1000, 100000]) {
      const b = randomBytes(n);
      const key = "k".repeat((n % 150) + 1);
      for (const [alg, node] of [["MD5", "md5"], ["SHA-1", "sha1"], ["SHA-256", "sha256"], ["SHA-384", "sha384"], ["SHA-512", "sha512"]] as const) {
        expect(await hashBytes(alg, b), alg + " " + n).toBe(createHash(node).update(b).digest("hex"));
        expect(await hashBytes(alg, b, key), "HMAC-" + alg + " " + n).toBe(createHmac(node, key).update(b).digest("hex"));
      }
    }
  });
  it("HMAC matches the RFC 2104 and RFC 4231 test case 2 (key Jefe)", async () => {
    const msg = new TextEncoder().encode("what do ya want for nothing?");
    expect(await hashBytes("MD5", msg, "Jefe")).toBe("750c783e6ab0b503eaa86e310a5db738");
    expect(await hashBytes("SHA-256", msg, "Jefe")).toBe("5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843");
    // A key longer than the block size is hashed first.
    const long = "x".repeat(200);
    expect(await hashBytes("MD5", msg, long)).toBe(createHmac("md5", long).update(msg).digest("hex"));
  });
  it("a picked file is hashed; a key gives HMAC values; the compare field finds the matching row", async () => {
    render(<HashGenerator />);
    fireEvent.click(screen.getByRole("tab", { name: "File" }));
    const bytes = randomBytes(5000);
    const file = new File([bytes], "data.bin");
    if (!file.arrayBuffer) Object.defineProperty(file, "arrayBuffer", { value: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) });
    fireEvent.change(document.getElementById("file")!, { target: { files: [file] } });
    await waitFor(() => expect(val("sha384")).toBe(createHash("sha384").update(bytes).digest("hex")));
    expect(val("md5")).toBe(createHash("md5").update(bytes).digest("hex"));
    expect(txt("file-info")).toContain("data.bin");
    type("key", "secret");
    await waitFor(() => expect(val("sha256")).toBe(createHmac("sha256", "secret").update(bytes).digest("hex")));
    type("check", " " + val("sha256").toUpperCase() + " ");
    expect(txt("check-result")).toContain("HMAC-SHA-256");
    type("check", "abc123");
    expect(txt("check-result")).toContain("No match");
  });
});

/* ================================================================== JWT */

const b64url = (o: unknown) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o), "utf8").toString("base64url");

describe("security/jwt-decoder", () => {
  // The jwt.io example token (HS256, secret "your-256-bit-secret").
  const SAMPLE =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

  it("decodes the jwt.io example header and payload", () => {
    const r = decodeJwt(SAMPLE);
    expect(r.ok).toBe(true);
    expect(JSON.parse(r.head)).toEqual({ alg: "HS256", typ: "JWT" });
    expect(JSON.parse(r.pay)).toEqual({ sub: "1234567890", name: "John Doe", iat: 1516239022 });
    expect(r.sig).toBe("SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c");
    // iat 1516239022 = 2018-01-18T01:30:22Z (epoch seconds, RFC 7519 NumericDate).
    expect(new Date(1516239022 * 1000).toISOString()).toBe("2018-01-18T01:30:22.000Z");
  });
  it("decodes base64url with - and _ and with every padding remainder", () => {
    // Payload bytes chosen so the base64url form contains - and _.
    const pay = { s: "\u00ff\u00fe>>>???", n: 1 };
    const enc = b64url(pay);
    expect(enc).toMatch(/[-_]/);
    expect(JSON.parse(decodeJwt(b64url({ alg: "none" }) + "." + enc + ".").pay)).toEqual(pay);
    for (const s of ["a", "ab", "abc", "abcd", "\u00e9\u00e9"]) expect(b64urlDecode(Buffer.from(s).toString("base64url"))).toBe(s);
  });
  it("rejects malformed tokens with a clear status", () => {
    expect(decodeJwt("")).toMatchObject({ ok: null, status: "" });
    expect(decodeJwt("a.b")).toMatchObject({ ok: false, status: "Not a valid JWT (expected 3 parts)" });
    expect(decodeJwt("a.b.c.d").ok).toBe(false);
    expect(decodeJwt("!!!.###.x")).toMatchObject({ ok: false, status: "Could not decode" });
    expect(decodeJwt(b64url("{not json") + "." + b64url({}) + ".x").ok).toBe(false);
  });
  it("flags exp in the past as expired and in the future as not expired", () => {
    const now = Date.UTC(2026, 11, 1);
    const tok = (exp: number) => b64url({ alg: "HS256" }) + "." + b64url({ exp }) + ".sig";
    expect(decodeJwt(tok(now / 1000 - 1), now).info.find((i) => i.label === "Expires")!.expired).toBe(true);
    expect(decodeJwt(tok(now / 1000 + 3600), now).info.find((i) => i.label === "Expires")!.expired).toBe(false);
  });
  // FIXED 2026-12-01, was a bug (edge): exp: 0 (1970-01-01) is falsy, so the expiry line is dropped
  // instead of showing "expired". security.ts decodeJwt: use
  // `typeof po.exp === "number"` (same for iat).
  it("shows exp: 0 as an expired token", () => {
    const r = decodeJwt(b64url({ alg: "HS256" }) + "." + b64url({ exp: 0 }) + ".sig");
    expect(r.info.find((i) => i.label === "Expires")?.expired).toBe(true);
  });
  // FIXED 2026-12-01, was a bug (cosmetic): a payload of JSON null is valid JSON but the status reads
  // "Invalid JSON in token: Cannot read properties of null". Should say the
  // payload is not a JSON object.
  it("a null payload is reported as 'not an object', not as invalid JSON", () => {
    const r = decodeJwt(b64url({ alg: "HS256" }) + "." + b64url("null") + ".x");
    expect(r.status).not.toMatch(/Cannot read properties/);
  });
  it("renders: never claims the signature is verified", () => {
    render(<JwtDecoder />);
    expect(txt("status")).toBe("Decoded successfully");
    expect(document.body.textContent).not.toMatch(/signature (is )?(valid|verified)|verified/i);
    expect(JSON.parse(val("pay")).name).toBe("John Doe");
    type("jwt", "abc");
    expect(txt("status")).toBe("Not a valid JWT (expected 3 parts)");
    expect(val("head")).toBe("");
  });
});

/* =================================================== Password generator */

const ALL: PasswordOptions = { length: 16, upper: true, lower: true, num: true, sym: true, amb: false, similar: false };

describe("security/password-generator", () => {
  it("character pool is exactly the selected sets (sizes 26/26/10/28 = 90)", () => {
    expect(passwordPool({ ...ALL }).length).toBe(90);
    expect(passwordPool({ ...ALL, upper: false, lower: false, sym: false })).toBe("0123456789");
    expect(passwordPool({ ...ALL, num: false, sym: false, upper: false })).toBe("abcdefghijklmnopqrstuvwxyz");
    const noAmb = passwordPool({ ...ALL, amb: true });
    for (const c of "0Ol1I") expect(noAmb).not.toContain(c);
    expect(noAmb.length).toBe(85);
  });
  it("honours length and character sets for every combination", () => {
    const r = seededArray(7);
    for (let mask = 1; mask < 16; mask++) {
      const o = { ...ALL, upper: !!(mask & 1), lower: !!(mask & 2), num: !!(mask & 4), sym: !!(mask & 8), length: 4 + mask * 4 };
      const pool = passwordPool(o);
      const g = generatePassword(o, r)!;
      expect(g.pw.length).toBe(o.length);
      for (const c of g.pw) expect(pool).toContain(c);
      expect(g.poolSize).toBe(pool.length);
    }
    expect(generatePassword({ ...ALL, upper: false, lower: false, num: false, sym: false })).toBeNull();
  });
  it("every selected type appears at least once (2026-12-10)", () => {
    // Before: about 15% of default passwords had no digit, (80/90)^16 = 0.152.
    expect((80 / 90) ** 16).toBeCloseTo(0.152, 3);
    const r = seededArray(5);
    for (let i = 0; i < 300; i++) {
      const pw = generatePassword({ ...ALL, length: 4 + (i % 13) }, r)!.pw;
      expect(pw).toMatch(/[A-Z]/);
      expect(pw).toMatch(/[a-z]/);
      expect(pw).toMatch(/[0-9]/);
      expect(pw).toMatch(/[^A-Za-z0-9]/);
    }
    for (let i = 0; i < 100; i++) {
      const pw = generatePassword({ ...ALL, length: 8, amb: true, similar: true }, r)!.pw;
      expect(pw).toMatch(/[2-9]/);
      expect(new Set(pw).size).toBe(8);
    }
  });
  it("entropy shown = length x log2(pool size)", () => {
    // 16 chars from 90 = 16 * 6.4919 = 103.87 bits.
    expect(generatedStrength("x".repeat(16), 90).entropy).toBeCloseTo(16 * Math.log2(90), 9);
    expect(Math.round(generatedStrength("x".repeat(16), 90).entropy)).toBe(104);
    expect(generatedStrength("x".repeat(8), 10).entropy).toBeCloseTo(26.575, 3);
  });
  it("no-repeat option gives distinct characters when the pool is comfortably larger", () => {
    const r = seededArray(11);
    for (let i = 0; i < 50; i++) {
      const g = generatePassword({ ...ALL, length: 20, upper: false, num: false, sym: false, similar: true }, r)!;
      expect(new Set(g.pw).size).toBe(20);
    }
  });
  // FIXED 2026-12-01, was a bug (wrong result): with "No repeated chars" and a pool no larger than the
  // length (digits only, length 16) the generator silently falls back to a
  // password WITH repeats and no notice. security.ts generatePassword fallback.
  // Fix: when o.similar && pool.length < L, return null/problem and show a
  // notice ("No repeated chars needs a length of at most N"); otherwise do a
  // Fisher-Yates partial shuffle of the pool instead of retry sampling.
  it("no-repeat with digits only and length 16 gives no password and explains why", () => {
    const o = { ...ALL, upper: false, lower: false, sym: false, similar: true };
    expect(generatePassword(o, seededArray(1))).toBeNull();
    expect(passwordProblem(o)).toMatch(/at most 10 characters/);
    const g = generatePassword({ ...o, length: 10 }, seededArray(1))!;
    expect(new Set(g.pw).size).toBe(10);
  });
  it("no-repeat entropy is log2(n!/(n-L)!) (draws without replacement)", () => {
    // 10 digits, length 10: log2(10!) = log2(3628800) = 21.79 bits.
    expect(generatedStrength("x".repeat(10), 10, true).entropy).toBeCloseTo(Math.log2(3628800), 9);
  });
  // FIXED 2026-12-01, was a bug (wrong result): even when a repeat-free password is possible (26
  // lowercase letters, length 26), retry sampling reuses the same L*4 random
  // values and gives up after L*8 tries, then falls back to a password with
  // repeats. Measured: ~40% of runs. Same fix as above (partial shuffle).
  it("no-repeat with pool == length always gives a repeat-free password", () => {
    const r = seededArray(3);
    let bad = 0;
    for (let i = 0; i < 100; i++) {
      const g = generatePassword({ ...ALL, length: 26, upper: false, num: false, sym: false, similar: true }, r)!;
      if (new Set(g.pw).size !== 26) bad++;
    }
    expect(bad).toBe(0);
  });
  it("modulo bias of uint32 % pool is negligible (max relative bias < 1e-7)", () => {
    // 2^32 = q*n + rem; rem symbols get q+1 chances, others q.
    for (const n of [10, 26, 62, 85, 90]) expect(1 / Math.floor(2 ** 32 / n)).toBeLessThan(1e-7);
  });
  it("renders a 16-character password from the default pool and a notice with no sets", () => {
    render(<PasswordGenerator />);
    const pool = passwordPool(ALL);
    expect(val("out").length).toBe(16);
    for (const c of val("out")) expect(pool).toContain(c);
    expect(txt("strengthLbl")).toBe("Strong | 104 bits of entropy");
    for (const id of ["upper", "lower", "num", "sym"]) click("#" + id);
    expect(document.getElementById("problem")).not.toBeNull();
    expect(val("out")).toBe("");
  });
});

/* ===================================================== Password strength */

describe("security/password-strength", () => {
  // zxcvbn-ts estimates guesses from patterns (common passwords, words,
  // names, dates, keyboard walks, repeats). Values are the library's output,
  // printed by tools/figures/password-strength.mts.
  let check: PasswordChecker;
  beforeAll(async () => {
    check = await loadPasswordChecker();
  });
  it("rates common and patterned passwords weak, random ones strong", () => {
    expect(check("password").label).toBe("Very weak");
    expect(check("Password1!").label).toBe("Very weak");
    expect(check("p@ssw0rd").label).toBe("Very weak");
    expect(check("qwertyuiop").label).toBe("Very weak");
    expect(check("aaaaaaaaaaaa").label).toBe("Very weak");
    expect(check("Summer2026").label).toBe("Weak");
    expect(check("x7#kPz$9Lq@2").label).toBe("Very strong");
    expect(check("correct horse battery staple").label).toBe("Very strong");
    expect(check("Password1!").warning).toBe("This is a heavily used password.");
    expect(check("aaaaaaaaaaaa").tips).toContain("Avoid repeated words and characters.");
  });
  it("score follows zxcvbn's guess thresholds: 10^3, 10^6, 10^8, 10^10", () => {
    for (const p of ["password", "Summer2026", "MyNameIsJohn", "x7#kPz$9Lq@2"]) {
      const r = check(p);
      const expected = r.guesses < 1e3 + 5 ? 0 : r.guesses < 1e6 + 5 ? 1 : r.guesses < 1e8 + 5 ? 2 : r.guesses < 1e10 + 5 ? 3 : 4;
      expect(r.score).toBe(expected);
      expect(r.pct).toBe((r.score + 1) * 20);
    }
  });
  it("crack times divide guesses by each attack rate", () => {
    const r = check("x7#kPz$9Lq@2"); // 10^12 guesses
    expect(r.guesses).toBeCloseTo(1e12, -6);
    expect(r.onlineThrottledSeconds).toBeCloseTo(r.guesses / (100 / 3600), -6);
    expect(r.offlineSlowSeconds).toBeCloseTo(r.guesses / 1e4, -2);
    expect(r.offlineFastSeconds).toBeCloseTo(r.guesses / 1e10, 6);
    expect(fmtCrackTime(r.offlineFastSeconds)).toBe("2 minutes");
    expect(fmtCrackTime(r.offlineSlowSeconds)).toBe("3 years");
  });
  it("guesses display: exact below a million, else a power of ten", () => {
    expect(guessesDisplay(15000)).toEqual({ exact: "15,000" });
    expect(guessesDisplay(1e12)).toEqual({ exp: 12 });
    expect(guessesDisplay(8.7e8)).toEqual({ exp: 8 });
  });
  it("crack time wording", () => {
    expect(fmtCrackTime(0.4)).toBe("Less than a second");
    expect(fmtCrackTime(1)).toBe("1 second");
    expect(fmtCrackTime(59)).toBe("59 seconds");
    expect(fmtCrackTime(3599)).toBe("60 minutes");
    expect(fmtCrackTime(86399)).toBe("24 hours");
    expect(fmtCrackTime(2 * 31536000)).toBe("2 years");
    expect(fmtCrackTime(2.1e6 * 31536000)).toBe("2.1 million years");
    expect(fmtCrackTime(3e9 * 31536000)).toBe("3 billion years");
    expect(fmtCrackTime(Infinity)).toBe("More than a trillion years");
  });
  it("renders the label, guesses, crack times and warning once loaded", async () => {
    render(<PasswordStrength />);
    expect(txt("lbl")).toBe("Loading the checker...");
    await waitFor(() => expect(txt("lbl")).toBe("Type a password"), { timeout: 10000 });
    type("pw", "x7#kPz$9Lq@2");
    expect(txt("lbl")).toBe("Very strong");
    expect(txt("guesses")).toBe("1012");
    expect(txt("online")).toBe("1.1 million years");
    expect(txt("slow")).toBe("3 years");
    expect(txt("fast")).toBe("2 minutes");
    type("pw", "Password1!");
    expect(txt("lbl")).toBe("Very weak");
    expect(txt("tips")).toContain("This is a heavily used password.");
  }, 20000);
});

/* ================================================================== PIN */

describe("security/pin-generator", () => {
  it("only digits, exact length, one PIN per line", () => {
    const r = mulberry32(5);
    for (const len of [4, 6, 8, 10, 12]) {
      const out = generatePins(len, 25, false, r).split("\n");
      expect(out.length).toBe(25);
      for (const p of out) expect(p).toMatch(new RegExp("^\\d{" + len + "}$"));
    }
  });
  it("weak-pattern list catches the documented 4-digit PINs and any all-same-digit PIN", () => {
    for (const p of ["1234", "0000", "1111", "1212", "4321", "2000", "666666", "88888888"]) expect(isWeakPin(p), p).toBe(true);
    expect(isWeakPin("8341")).toBe(false);
    // Added 2026-12-11: likely birth years and keypad lines and corners.
    for (const p of ["1930", "1987", "2029", "2580", "0852", "1470", "3690", "1397", "3179"]) expect(isWeakPin(p), p).toBe(true);
    for (const p of ["1929", "2030", "2581", "198700"]) expect(isWeakPin(p), p).toBe(false);
  });
  it("re-draws when 'avoid weak' is on and the draw is weak", () => {
    const seq = [1, 2, 3, 4, 8, 3, 4, 1];
    let i = 0;
    expect(generatePin(4, true, () => seq[i++])).toBe("8341");
    i = 0;
    expect(generatePin(4, false, () => seq[i++])).toBe("1234");
  });
  // FIXED 2026-12-01, was a bug (edge): "Avoid weak patterns" does nothing for 6+ digit sequences:
  // 123456 (the most common 6-digit PIN) and 654321 pass. security.ts
  // isWeakPin: also reject ascending/descending runs of any length
  // ("0123456789".includes(pin) || "9876543210".includes(pin)) and short
  // repeated blocks (/^(\d{1,3})\1+$/).
  it("6-digit 123456 is treated as weak", () => {
    expect(isWeakPin("123456")).toBe(true);
  });
  it("renders a 6-digit PIN by default", () => {
    render(<PinGenerator />);
    expect(val("out")).toMatch(/^\d{6}$/);
    type("count", "3");
    expect(val("out").split("\n")).toHaveLength(3);
    type("count", "0");
    expect(document.getElementById("problem")).not.toBeNull();
  });
});

/* ======================================================== Random string */

describe("security/random-string", () => {
  it("each built-in set has the documented members", () => {
    expect(STRING_SETS.alphanum.length).toBe(62);
    expect(STRING_SETS.hex).toBe("0123456789abcdef");
    expect(STRING_SETS.base58.length).toBe(58);
    for (const c of "0OIl") expect(STRING_SETS.base58).not.toContain(c);
  });
  it("length, quantity and character set are honoured", () => {
    const r = seededArray(9);
    for (const [k, pool] of Object.entries(STRING_SETS)) {
      const lines = generateStrings(17, 5, pool, r).split("\n");
      expect(lines).toHaveLength(5);
      for (const s of lines) {
        expect(s.length, k).toBe(17);
        for (const c of s) expect(pool).toContain(c);
      }
    }
  });
  it("validates length, count, total size and empty custom set", () => {
    expect(stringProblem("0", "1", "abc")).toMatch(/Length/);
    expect(stringProblem("1.5", "1", "abc")).toMatch(/Length/);
    expect(stringProblem("101", "100", "abc")).toMatch(/limit/);
    expect(stringProblem("10", "1", "")).toMatch(/custom/);
    expect(stringProblem("100", "100", "abc")).toBeNull();
  });
  // FIXED 2026-12-01, was a bug (edge): a custom set with characters outside the BMP (emoji) is
  // indexed by UTF-16 code unit, so the output contains broken half
  // characters. security.ts generateStrings: use Array.from(pool).
  it("custom set of emoji yields only those emoji", () => {
    const out = generateStrings(20, 1, "\u{1F600}\u{1F389}", seededArray(2));
    expect(Array.from(out).every((c) => c === "\u{1F600}" || c === "\u{1F389}")).toBe(true);
  });
  it("renders 32 alphanumeric characters by default", () => {
    render(<RandomString />);
    expect(val("out")).toMatch(/^[A-Za-z0-9]{32}$/);
    type("len", "8");
    type("count", "4");
    expect(val("out").split("\n").every((s) => /^[A-Za-z0-9]{8}$/.test(s))).toBe(true);
  });
});

/* ================================================================= UUID */

// RFC 9562 section 5.4: version nibble 0100, variant bits 10.
const V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe("security/uuid-generator", () => {
  it("v4 format with version and variant bits", () => {
    for (let i = 0; i < 200; i++) expect(uuidV4()).toMatch(V4);
  });
  it("fallback (no randomUUID) sets version/variant bits correctly", () => {
    const orig = crypto.randomUUID;
    const origGet = crypto.getRandomValues;
    try {
      Object.defineProperty(crypto, "randomUUID", { value: undefined, configurable: true, writable: true });
      for (const fill of [0x00, 0xff]) {
        Object.defineProperty(crypto, "getRandomValues", {
          value: <T extends ArrayBufferView | null>(a: T) => {
            (a as unknown as Uint8Array).fill(fill);
            return a;
          },
          configurable: true,
          writable: true,
        });
        expect(uuidV4()).toBe(fill ? "ffffffff-ffff-4fff-bfff-ffffffffffff" : "00000000-0000-4000-8000-000000000000");
      }
    } finally {
      Object.defineProperty(crypto, "randomUUID", { value: orig, configurable: true, writable: true });
      Object.defineProperty(crypto, "getRandomValues", { value: origGet, configurable: true, writable: true });
    }
  });
  it("formats", () => {
    const u = "550e8400-e29b-41d4-a716-446655440000";
    expect(formatUuid(u, "upper")).toBe("550E8400-E29B-41D4-A716-446655440000");
    expect(formatUuid(u, "braces")).toBe("{" + u + "}");
    expect(formatUuid(u, "nohyphen")).toBe("550e8400e29b41d4a716446655440000");
    expect(generateUuids(3, "standard", () => u).split("\n")).toEqual([u, u, u]);
  });
  it("article collision figures follow from 2^122 (birthday bound)", () => {
    const N = 2 ** 122;
    expect(N / 1e36).toBeCloseTo(5.32, 2);
    const n50 = Math.sqrt(2 * Math.LN2 * N);
    expect(n50 / 1e18).toBeCloseTo(2.71, 2);
    expect(n50 / 1e9 / (365.25 * 86400)).toBeGreaterThan(85); // 86.0 years ("about 85")
    expect(Math.sqrt(2 * N * 1e-9) / 1e12).toBeCloseTo(103, 0); // 1-in-a-billion at 103 trillion
    expect(1 / (1e12 / (2 * N))).toBeGreaterThan(1e25); // 1 million -> ~1 in 1.06e25
  });
  it("renders the requested number of valid v4 UUIDs", () => {
    render(<UuidGenerator />);
    expect(val("out")).toMatch(V4);
    type("count", "5");
    const lines = val("out").split("\n");
    expect(lines).toHaveLength(5);
    lines.forEach((l) => expect(l).toMatch(V4));
  });
});

/* ======================================================= JSON formatter */

describe("developer/json-formatter", () => {
  it("every mode produces JSON equal to the input value", () => {
    const src = '{"b":[1,2,{"z":true,"a":null}],"a":"x\\u00e9","c":-1.5e3}';
    for (const m of ["pretty2", "pretty4", "tab", "minify", "sort"] as const) {
      const { out, status } = formatJson(src, m);
      expect(status!.ok).toBe(true);
      expect(JSON.parse(out)).toEqual(JSON.parse(src));
    }
    expect(formatJson(src, "minify").out).toBe('{"b":[1,2,{"z":true,"a":null}],"a":"x\u00e9","c":-1500}');
    expect(formatJson(src, "sort").out.indexOf('"a"')).toBeLessThan(formatJson(src, "sort").out.indexOf('"b"'));
    expect(formatJson(src, "sort").out).toContain('"a": null,\n      "z": true');
  });
  it("invalid and empty input", () => {
    expect(formatJson("{a:1}", "pretty2").status).toMatchObject({ ok: false });
    expect(formatJson("   ", "pretty2")).toEqual({ out: "", status: null });
  });
  // FIXED 2026-12-01, was a bug (wrong result): integers above 2^53 are silently changed by
  // JSON.parse/JSON.stringify, e.g. an ID 12345678901234567890 is output as
  // 12345678901234567000 with "Valid JSON". data-convert.ts formatJson: either
  // parse with a reviver that keeps the source text (context.source, Chrome
  // 114+/Node 21+) or warn when a number literal loses precision.
  it("large integer IDs that lose precision trigger a warning", () => {
    const r = formatJson('{"id":12345678901234567890,"ok":9007199254740991,"s":"12345678901234567890","f":0.1}', "minify");
    expect(r.warning).toMatch(/12345678901234567890/);
    expect(r.warning).not.toMatch(/9007199254740991/);
    expect(lossyNumbers('[1.0, 2e3, 0.30000000000000004, 1.234567890123456789, 1e400]')).toEqual(["1.234567890123456789", "1e400"]);
    expect(formatJson('{"a":1}', "minify").warning).toBeUndefined();
  });
  it("renders the precision warning", () => {
    render(<JsonFormatter />);
    type("in", '{"id":12345678901234567890}');
    expect(txt("precision")).toMatch(/too precise/);
  });
  it("renders formatted output and a status line", () => {
    render(<JsonFormatter />);
    expect(JSON.parse(val("out"))).toEqual({ name: "SwiftFigure", free: true, features: ["fast", "free", "private"] });
    click('[data-a="minify"]');
    expect(val("out")).toBe('{"name":"SwiftFigure","free":true,"features":["fast","free","private"]}');
    type("in", "{bad");
    expect(val("out")).toBe("");
    expect(txt("status")).toMatch(/^Invalid:/);
  });
});

/* ======================================================= JSON validator */

describe("developer/json-validator", () => {
  it("valid JSON: key count, depth and root type", () => {
    expect(validateJson('{"a":1,"b":{"c":[1,{"d":2}]}}')).toEqual({ state: "valid", keys: 4, depth: 4, type: "object" });
    expect(validateJson("[]")).toEqual({ state: "valid", keys: 0, depth: 1, type: "array" });
    expect(validateJson("42")).toEqual({ state: "valid", keys: 0, depth: 0, type: "number" });
    expect(validateJson("null")).toMatchObject({ state: "valid", type: "object" }); // typeof null
  });
  it("reports the correct line of the error position", () => {
    // Trailing comma: the error is at the "}" on line 3 (0-based position 9).
    const r = validateJson('{\n"a":1,\n}');
    expect(r.state).toBe("invalid");
    expect((r as { message: string }).message).toMatch(/line 3/);
    const r2 = validateJson('{\n  "a": 1\n  "b": 2\n}');
    expect((r2 as { message: string }).message).toMatch(/line 3/);
  });
  // FIXED 2026-12-01, was a bug (cosmetic): V8 (Chrome, Node 20+) already appends "(line L column C)"
  // to the message, so the tool shows "(line 1 column 8) (line 1)".
  // data-convert.ts validateJson: only append the line when the message does
  // not already contain "line".
  it("does not repeat the line number", () => {
    expect((validateJson('{"a":1,}') as { message: string }).message).not.toMatch(/\(line \d+ column \d+\) \(line \d+\)/);
  });
  it("root type 'null' reads as object (typeof null)", () => {
    // Defensible but misleading; noted in the report.
    expect((validateJson("null") as { type: string }).type).toBe("object");
  });
  it("renders status and figures", () => {
    render(<JsonValidator />);
    expect(txt("status")).toBe("Paste JSON to validate");
    type("in", '{"a":[1,2],"b":{"c":3}}');
    expect(txt("status")).toBe("Valid JSON");
    expect(txt("keys")).toBe("3");
    expect(txt("depth")).toBe("2");
    expect(txt("type")).toBe("object");
    type("in", '{"a":}');
    expect(txt("keys")).toBe("0");
    expect(txt("status")).not.toBe("Valid JSON");
  });
});

/* ============================================================ CSV / JSON */

describe("developer/csv-to-json (RFC 4180)", () => {
  it("parses quoted fields with commas, doubled quotes, newlines and CRLF records", () => {
    expect(parseCSV('a,"b,c","d""e","f\r\ng"\r\n1,2,3,4\r\n', ",")).toEqual([
      ["a", "b,c", 'd"e', "f\r\ng"],
      ["1", "2", "3", "4"],
    ]);
    expect(parseCSV("a,,c\n,,\n", ",")).toEqual([
      ["a", "", "c"],
      ["", "", ""],
    ]);
    expect(parseCSV("x\ty\n1\t2", "\t")).toEqual([
      ["x", "y"],
      ["1", "2"],
    ]);
  });
  it("header row, colN names without header, number/boolean/null typing", () => {
    expect(JSON.parse(csvToJson('name,age,ok\n"Smith, J",30,true\n', ",", true, 0).out)).toEqual([{ name: "Smith, J", age: 30, ok: true }]);
    expect(JSON.parse(csvToJson("1,x\n2,y", ",", false, 0).out)).toEqual([
      { col0: 1, col1: "x" },
      { col0: 2, col1: "y" },
    ]);
    expect(csvToJson("a\n", ",", true, 0)).toMatchObject({ out: "[]", status: { text: "Converted 0 rows" } });
  });
  it("nested JSON in a quoted CSV field stays a string", () => {
    const out = JSON.parse(csvToJson('id,meta\n1,"{""k"":[1,2]}"', ",", true, 0).out);
    expect(out[0].meta).toBe('{"k":[1,2]}');
  });
  // FIXED 2026-12-01, was a bug (wrong result): leading zeros are stripped, so ZIP codes, phone
  // numbers and IDs change: "02134" becomes 2134, even when quoted.
  // data-convert.ts maybeNum: do not convert strings matching /^-?0\d/ ,
  // and keep values whose Number() round-trip differs from the text
  // (String(+s) !== s) as strings.
  it("keeps leading zeros (ZIP code 02134)", () => {
    expect(JSON.parse(csvToJson('zip\n02134\n"007"', ",", true, 0).out)).toEqual([{ zip: "02134" }, { zip: "007" }]);
  });
  // FIXED 2026-12-01, was a bug (wrong result): digit strings beyond 2^53 lose precision
  // (12345678901234567890 -> 12345678901234567000). Same fix as above.
  it("keeps long digit strings exact", () => {
    expect(JSON.parse(csvToJson("id\n12345678901234567890", ",", true, 0).out)[0].id).toBe("12345678901234567890");
  });
  it("renders the default sample", () => {
    render(<CsvToJson />);
    expect(JSON.parse(val("out"))).toEqual([
      { name: "Alice", age: 30, city: "NYC" },
      { name: "Bob", age: 25, city: "LA" },
    ]);
    type("in", 'a,b\n"x, y","he said ""hi"""');
    expect(JSON.parse(val("out"))).toEqual([{ a: "x, y", b: 'he said "hi"' }]);
  });
});

describe("developer/json-to-csv (RFC 4180)", () => {
  it("quotes fields containing the delimiter, quotes or line feeds and doubles quotes", () => {
    const out = jsonToCsv(JSON.stringify([{ a: "x,y", b: 'q"z', c: "l1\nl2", d: "plain" }]), ",", true).out;
    expect(out).toBe('a,b,c,d\n"x,y","q""z","l1\nl2",plain');
    // Independent round trip through our RFC 4180 parser and through a
    // reference expectation.
    expect(parseCSV(out, ",")).toEqual([
      ["a", "b", "c", "d"],
      ["x,y", 'q"z', "l1\nl2", "plain"],
    ]);
  });
  it("nested objects/arrays become quoted JSON; null/missing become empty; union of keys", () => {
    const out = jsonToCsv(JSON.stringify([{ a: 1, n: { k: [1, 2] } }, { b: null }]), ",", true).out;
    expect(out).toBe('a,n,b\n1,"{""k"":[1,2]}",\n,,');
    expect(JSON.parse(parseCSV(out, ",")[1][1])).toEqual({ k: [1, 2] });
  });
  it("semicolon delimiter and no header", () => {
    expect(jsonToCsv('[{"a":"1;2","b":3}]', ";", false).out).toBe('"1;2";3');
  });
  it("non-array input is an error", () => {
    expect(jsonToCsv('{"a":1}', ",", true).status).toEqual({ ok: false, text: "Expected an array of objects" });
  });
  // FIXED 2026-12-01, was a bug (edge): a field containing a bare CR is not quoted; RFC 4180 section
  // 2.6 requires fields with CR to be enclosed in double quotes, and Excel
  // treats a bare CR as a line break. data-convert.ts csvEsc: also test
  // s.indexOf("\r") >= 0.
  it("quotes a field that contains a carriage return", () => {
    expect(jsonToCsv(JSON.stringify([{ a: "x\ry" }]), ",", false).out).toBe('"x\ry"');
  });
  it("renders the default sample", () => {
    render(<JsonToCsv />);
    expect(val("out")).toBe("name,age,city\nAlice,30,NYC\nBob,25,LA");
    type("in", "not json");
    expect(val("out")).toBe("");
  });
});

/* ===================================================== URL encode/decode */

describe("developer/url-encode-decode", () => {
  it("component mode = encodeURIComponent; full-URL mode = encodeURI (reserved chars kept)", () => {
    expect(urlTransform("Hello World & special=characters?", true, true)).toBe("Hello%20World%20%26%20special%3Dcharacters%3F");
    expect(urlTransform("https://x.com/a b?q=1&r=2#h", true, false)).toBe("https://x.com/a%20b?q=1&r=2#h");
    expect(urlTransform("https://x.com/a b?q=1&r=2#h", true, true)).toBe("https%3A%2F%2Fx.com%2Fa%20b%3Fq%3D1%26r%3D2%23h");
  });
  it("UTF-8 percent-encoding (article table: e acute, CJK, emoji)", () => {
    expect(urlTransform("\u00e9", true, true)).toBe("%C3%A9");
    expect(urlTransform("\u65e5", true, true)).toBe("%E6%97%A5");
    expect(urlTransform("\u{1F600}", true, true)).toBe("%F0%9F%98%80");
    expect(urlTransform("caf\u00e9", true, true)).toBe("caf%C3%A9");
    expect(urlTransform("caf%C3%A9", false, true)).toBe("caf\u00e9");
  });
  it("encodeURIComponent leaves the RFC 3986 marks ! ' ( ) * unencoded (article table shows %21/%27)", () => {
    expect(urlTransform("!'()*~-_.", true, true)).toBe("!'()*~-_.");
  });
  it("decode: reserved escapes kept by decodeURI, decoded by decodeURIComponent; + stays +", () => {
    expect(urlTransform("a%26b%20c", false, false)).toBe("a%26b c");
    expect(urlTransform("a%26b%20c", false, true)).toBe("a&b c");
    expect(urlTransform("a+b", false, true)).toBe("a+b");
  });
  it("malformed input gives an error message, not output", () => {
    expect(urlTransform("%E0%A4%A", false, true)).toMatch(/^Error:/);
    expect(urlTransform("%", false, true)).toMatch(/^Error:/);
    expect(urlTransform("\ud800", true, true)).toMatch(/^Error:/);
  });
  it("renders encode, full-URL toggle and decode", () => {
    render(<UrlEncodeDecode />);
    expect(val("out")).toBe("Hello%20World%20%26%20special%3Dcharacters%3F");
    click("#component");
    expect(val("out")).toBe("Hello%20World%20&%20special=characters?");
    click("#component");
    click(buttonByText("Decode"));
    type("in", "caf%C3%A9%20%26");
    expect(val("out")).toBe("caf\u00e9 &");
  });
});

/* ========================================================= Regex tester */

const oracleCount = (p: string, t: string, f: string) => {
  const re = new RegExp(p, f);
  return f.includes("g") ? [...t.matchAll(re)].length : re.exec(t) ? 1 : 0;
};
const countOf = (r: ReturnType<typeof runRegex>) => (r.kind === "error" ? -1 : r.kind === "plain" && r.count === "" ? 0 : parseInt(r.count, 10));

describe("developer/regex-tester", () => {
  it("match counts equal String.prototype.matchAll for every flag combination", () => {
    const text = "Cat cat\ncAT\nconcatenate CAT.";
    for (const p of ["cat", "^c\\w+", "c.t", "t$", "C\\w*?T"]) {
      for (const f of ["g", "gi", "gm", "gim", "gs", "gis", "i", ""]) expect(countOf(runRegex(p, text, f)), p + "/" + f).toBe(oracleCount(p, text, f));
    }
  });
  it("zero-length matches advance and terminate (a*, ^, \\b, lookahead)", () => {
    const t = "baaac a";
    for (const p of ["a*", "^", "\\b", "(?=a)", "x*"]) expect(countOf(runRegex(p, t, "gm")), p).toBe(oracleCount(p, t, "gm"));
  });
  // FIXED 2026-12-01, was a bug (high: the page freezes): with the u flag, after a zero-length
  // match at the start of an emoji, runRegex sets lastIndex to the middle of
  // the surrogate pair; V8 then retries from the code point start, matches
  // at the same index again with lastIndex reset to it, and the while loop
  // never ends (the matches array grows until the tab runs out of memory).
  // Repro: pattern "x*" (or "\w*", "a?"), flags g+u, text containing any
  // emoji. Verified in plain Node: m.index stays 0 and lastIndex stays 0.
  // Skipped because it hangs the test worker. Fix in text-tools.ts runRegex:
  // replace `re.lastIndex++` with
  //   re.lastIndex = m.index + (re.unicode && (t.codePointAt(m.index) ?? 0) > 0xffff ? 2 : 1);
  // or collect matches with Array.from(t.matchAll(re)) for global regexes.
  it("zero-length matches with the u flag step over whole code points", () => {
    expect(countOf(runRegex("x*", "\u{1F600}\u{1F600}", "gu"))).toBe(oracleCount("x*", "\u{1F600}\u{1F600}", "gu"));
  });
  it("highlight segments rebuild the text and mark exactly the matches", () => {
    const r = runRegex("\\d+", "a1b22c333", "g");
    if (r.kind !== "matches") throw new Error("expected matches");
    expect(r.segments.map((s) => s.text).join("")).toBe("a1b22c333");
    expect(r.segments.filter((s) => s.hit).map((s) => s.text)).toEqual(["1", "22", "333"]);
    expect(r.count).toBe("3 matches");
  });
  it("groups of the first match, unmatched optional group as empty", () => {
    const r = runRegex("(\\w+)@(\\w+)(\\.org)?", "a@b.com c@d.org", "g");
    expect(r).toMatchObject({ kind: "matches", groups: ["a", "b", ""] });
  });
  it("invalid pattern reports the engine error", () => {
    expect(runRegex("(", "x", "g")).toMatchObject({ kind: "error" });
  });
  it("renders the default sample with 3 matches", () => {
    render(<RegexTester />);
    expect(txt("cnt")).toBe("3 matches");
    expect(Array.from(document.querySelectorAll("#result .highlight")).map((e) => e.textContent)).toEqual([
      "hello@example.com",
      "support@example.org",
      "info@anywhere.com",
    ]);
    type("pattern", "(\\w+)@");
    expect(txt("groups")).toContain("$1: hello");
    click("#g");
    expect(txt("cnt")).toBe("1 match");
  });
});

/* =================================================== HEX / RGB / HSL */

// CSS Color 4 section 7.1 sample code (hslToRgb) and 7.2 (rgbToHsl), as
// published in the spec, on 0..1 channels.
function cssHslToRgb(h: number, s: number, l: number): [number, number, number] {
  s /= 100;
  l /= 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}
function cssRgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = NaN,
    s = 0;
  const l = (min + max) / 2;
  const d = max - min;
  if (d !== 0) {
    s = l === 0 || l === 1 ? 0 : (max - l) / Math.min(l, 1 - l);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
    }
    h = h * 60;
  }
  return [isNaN(h) ? 0 : h, s * 100, l * 100];
}

describe("developer/hex-rgb and color-picker: conversions", () => {
  it("hex parsing: 6-digit, 3-digit shorthand, case-insensitive", () => {
    expect(hexToRgb("#FF5733")).toEqual([255, 87, 51]);
    expect(hexToRgb("ff5733")).toEqual([255, 87, 51]);
    expect(hexToRgb("#F53")).toEqual([255, 85, 51]);
    expect(hexToRgb("#gggggg")).toBeNull();
    expect(rgbToHex(255, 87, 51)).toBe("#ff5733");
    expect(rgbToHex(-4, 300, 127.5)).toBe("#00ff80"); // clamped and rounded
  });
  it("4- and 8-digit hex carry alpha (CSS Color 4: CC = 204/255 = 0.8)", () => {
    expect(hexToRgba("#F53C")).toEqual([255, 85, 51, 0.8]);
    expect(hexToRgba("#FF5733CC")).toEqual([255, 87, 51, 0.8]);
    expect(hexToRgba("#FF5733")).toEqual([255, 87, 51, 1]);
    expect(hexToRgba("#FF57")).toEqual([255, 255, 85, 0x77 / 255]);
    expect(hexToRgba("#12345")).toBeNull();
    expect(rgbaToHex(255, 87, 51, 0.8)).toBe("#ff5733cc");
    // hexToRgb (opaque only) still rejects alpha forms rather than dropping alpha.
    expect(hexToRgb("#FF5733CC")).toBeNull();
  });
  it("HSL -> RGB matches CSS Color 4 for a grid of integer inputs", () => {
    for (let h = 0; h < 360; h += 7)
      for (let s = 0; s <= 100; s += 10)
        for (let l = 0; l <= 100; l += 10) {
          const ours = hslToRgb(h, s, l);
          cssHslToRgb(h, s, l).forEach((x, i) => {
            const exact = x * 255;
            // An exact .5 tie (e.g. hsl(0,50%,20%) -> 25.5) may round either
            // way depending on floating-point noise; otherwise must be equal.
            const tie = Math.abs((exact % 1) - 0.5) < 1e-6;
            if (tie) expect(Math.abs(ours[i] - exact), `hsl(${h},${s},${l})[${i}]`).toBeLessThanOrEqual(0.5 + 1e-6);
            else expect(ours[i], `hsl(${h},${s},${l})[${i}]`).toBe(Math.round(exact));
          });
        }
  });
  it("RGB -> HSL matches CSS Color 4 (rounded to integers) for a grid", () => {
    for (let r = 0; r < 256; r += 15)
      for (let g = 0; g < 256; g += 17)
        for (let b = 0; b < 256; b += 51) {
          const ref = cssRgbToHsl(r / 255, g / 255, b / 255);
          const ours = rgbToHsl(r, g, b);
          expect(ours[1], `s of ${r},${g},${b}`).toBe(Math.round(ref[1]));
          expect(ours[2], `l of ${r},${g},${b}`).toBe(Math.round(ref[2]));
          if (ref[1] !== 0) expect(Math.round(ref[0]) % 360, `h of ${r},${g},${b}`).toBe(ours[0] % 360);
        }
  });
  it("article table values (primaries, grey, #6366F1)", () => {
    expect(rgbToHsl(255, 0, 0)).toEqual([0, 100, 50]);
    expect(rgbToHsl(0, 255, 255)).toEqual([180, 100, 50]);
    expect(rgbToHsl(255, 0, 255)).toEqual([300, 100, 50]);
    expect(rgbToHsl(128, 128, 128)).toEqual([0, 0, 50]);
    expect(rgbToHsl(99, 102, 241)).toEqual([239, 84, 67]);
  });
  it("HSV -> RGB at the sextant boundaries", () => {
    expect(hsvToRgb(0, 100, 100)).toEqual([255, 0, 0]);
    expect(hsvToRgb(120, 100, 100)).toEqual([0, 255, 0]);
    expect(hsvToRgb(240, 100, 100)).toEqual([0, 0, 255]);
    expect(hsvToRgb(60, 100, 100)).toEqual([255, 255, 0]);
    expect(hsvToRgb(0, 0, 50)).toEqual([128, 128, 128]); // 127.5 rounds up
  });
  // FIXED 2026-12-01, was a bug (wrong result, high): the components store the color as integer
  // HSV (rgbToHsv rounds to whole degrees/percent), so a typed color is
  // replaced by the nearest of ~3.6M HSV points: 212 of 256 sampled colors
  // change, e.g. #FF5733 -> #ff5833 and #123456 -> #123457.
  // Fix: color.ts rgbToHsv, return unrounded [h, s * 100, v * 100] (ColorPad
  // already passes fractional S/V); round only for display.
  it("RGB -> HSV -> RGB round trip is lossless", () => {
    for (const hex of ["#ff5733", "#123456", "#5367ff", "#010203", "#00b386"]) {
      const c = hexToRgb(hex)!;
      const [h, s, v] = rgbToHsv(c[0], c[1], c[2]);
      expect(rgbToHex(...hsvToRgb(h, s, v)), hex).toBe(hex);
    }
  });
});

describe("developer/hex-rgb: rendered", () => {
  it("shows the default color consistently in all three fields", () => {
    render(<HexRgb />);
    const c = hexToRgb(val("hex"))!;
    expect(val("rgb")).toBe(`rgb(${c[0]}, ${c[1]}, ${c[2]})`);
    const hsl = rgbToHsl(c[0], c[1], c[2]);
    expect(val("hsl")).toBe(`hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`);
  });
  it("primaries typed as hex convert exactly", () => {
    render(<HexRgb />);
    type("hex", "#ff0000");
    expect(val("rgb")).toBe("rgb(255, 0, 0)");
    expect(val("hsl")).toBe("hsl(0, 100%, 50%)");
    type("hex", "#808080");
    expect(val("rgb")).toBe("rgb(128, 128, 128)");
  });
  // FIXED 2026-12-01: same root cause as the round-trip test: the article's own example
  // #FF5733 shows as #ff5833 / rgb(255, 88, 51).
  it("typing #FF5733 shows rgb(255, 87, 51) and keeps the hex", () => {
    render(<HexRgb />);
    type("hex", "#FF5733");
    expect(val("rgb")).toBe("rgb(255, 87, 51)");
    expect(val("hex")).toBe("#ff5733");
  });
  // FIXED 2026-12-01, was a bug (wrong result): the RGB/HSL text parser takes runs of digits, so a
  // decimal splits into two numbers: "hsl(210.5, 50%, 40%)" is read as
  // h=210, s=5, l=50. hex-rgb.tsx TRIPLE: use
  // /(-?\d*\.?\d+)\D+?(-?\d*\.?\d+)\D+?(-?\d*\.?\d+)/ and validate ranges
  // (0-255, 0-360, 0-100) with a notice when out of range.
  it("decimal HSL input is parsed as three numbers", () => {
    render(<HexRgb />);
    type("hsl", "hsl(210.5, 50%, 40%)");
    // CSS Color 4: hsl(210.5 50% 40%) = (0.2, 0.3967, 0.6) -> rgb(51, 101, 153).
    expect(val("rgb")).toBe("rgb(51, 101, 153)");
  });
  // FIXED 2026-12-01, was a bug (edge): out-of-range RGB is accepted and echoed: rgb(300, 0, 0)
  // displays as rgb(301, 0, 0) while the hex is clamped to #ff0000.
  it("out-of-range RGB is rejected with a notice and not used", () => {
    render(<HexRgb />);
    const before = val("hex");
    type("rgb", "rgb(300, 0, 0)");
    expect(txt("bad-rgb")).toMatch(/between 0 and 255/);
    expect(val("hex")).toBe(before);
  });
});

describe("developer/color-picker: rendered", () => {
  it("default color outputs agree with each other", () => {
    render(<ColorPicker />);
    const c = hexToRgb(val("hex"))!;
    expect(val("rgbT")).toBe(`rgba(${c[0]}, ${c[1]}, ${c[2]}, 1)`);
    const hsl = rgbToHsl(c[0], c[1], c[2]);
    expect(val("hslT")).toBe(`hsla(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%, 1)`);
    expect(val("varT")).toBe(`--brand: ${val("hex")};`);
  });
  it("alpha is passed through to RGBA/HSLA", () => {
    render(<ColorPicker />);
    type("a", "0.5");
    expect(val("rgbT")).toMatch(/, 0\.5\)$/);
    expect(val("hslT")).toMatch(/, 0\.5\)$/);
  });
  // FIXED 2026-12-01: same HSV rounding. Typing #6366F1 (the article's example) or
  // R/G/B 18/52/86 shows a different color.
  it("typing #6366F1 shows rgba(99, 102, 241, 1)", () => {
    render(<ColorPicker />);
    type("hex", "#6366F1");
    expect(val("rgbT")).toBe("rgba(99, 102, 241, 1)");
  });
  it("typing R=18 G=52 B=86 keeps those values", () => {
    render(<ColorPicker />);
    type("r", "18");
    type("g", "52");
    type("b", "86");
    expect([val("r"), val("g"), val("b")]).toEqual(["18", "52", "86"]);
  });
});

/* ======================================================== XML formatter */

describe("developer/xml-formatter", () => {
  it("well-formedness errors are reported, not formatted", () => {
    for (const bad of ["<a><b></a>", "<a>", "<a></a><b></b>", "<a>&nope;</a>", "<a>x & y</a>", '<a x="1" x="2"/>']) {
      const r = formatXml(bad, "pretty2", DOMParser);
      expect(r.status?.ok, bad).toBe(false);
      expect(r.out).toBe("");
    }
  });
  it("valid input: entities and attributes preserved, nesting indented", () => {
    const r = formatXml('<root><user id="1" note="a &amp; b"><name>Al &lt;3</name></user></root>', "pretty2", DOMParser);
    expect(r.status).toEqual({ ok: true, text: "Valid XML" });
    expect(r.out).toBe('<root>\n  <user id="1" note="a &amp; b">\n    <name>Al &lt;3</name>\n  </user>\n</root>');
    expect(formatXml(r.out, "minify", DOMParser).out).toBe('<root><user id="1" note="a &amp; b"><name>Al &lt;3</name></user></root>');
  });
  it("mixed content and self-closing tags stay put", () => {
    expect(prettyXml("<p>text <b>bold</b> more</p>", "  ")).toBe("<p>text <b>bold</b> more</p>");
    expect(prettyXml('<root><x a="1"/><y/></root>', "  ")).toBe('<root>\n  <x a="1"/>\n  <y/>\n</root>');
  });
  // FIXED 2026-12-01, was a bug (cosmetic): single-character element names are not indented: the
  // opening-tag regex /^<[^\/][^>]*[^\/]>$/ needs at least two characters.
  // text-tools.ts prettyXml: use /^<[^\/!?][^>]*>$/ and exclude lines that
  // end in "/>".
  it("indents children of single-letter elements", () => {
    expect(prettyXml("<a><b>1</b></a>", "  ")).toBe("<a>\n  <b>1</b>\n</a>");
  });
  // FIXED 2026-12-01, was a bug (cosmetic): the XML declaration and comments increase the indent of
  // everything after them. Same regex fix (exclude <? and <!).
  it("XML declaration and comments do not indent the document", () => {
    expect(prettyXml('<?xml version="1.0"?><!-- c --><root><item>1</item></root>', "  ")).toBe(
      '<?xml version="1.0"?>\n<!-- c -->\n<root>\n  <item>1</item>\n</root>',
    );
  });
  // FIXED 2026-12-01, was a bug (wrong result): ">\s*<" is rewritten inside CDATA, changing the
  // data: <![CDATA[<b> </b>]]> becomes "<b>\n</b>". prettyXml/minifyXml
  // should skip CDATA sections, comments and text nodes (walk the parsed
  // DOM, or split CDATA out before the regex).
  it("CDATA content is kept byte for byte", () => {
    expect(prettyXml("<a><![CDATA[<b> </b>]]></a>", "  ")).toContain("<![CDATA[<b> </b>]]>");
  });
  // FIXED 2026-12-01, was a bug (wrong result): minify deletes every newline, including those inside
  // text content and attribute values: <a>line1\nline2</a> -> line1line2.
  // text-tools.ts minifyXml: drop `.replace(/\n+/g, "")`; whitespace-only
  // text between tags is already removed by the first replace.
  it("minify keeps line breaks inside text content", () => {
    expect(minifyXml("<a>line1\nline2</a>")).not.toBe("<a>line1line2</a>");
  });
  it("renders the default sample", () => {
    render(<XmlFormatter />);
    expect(val("out")).toBe('<root>\n  <user id="1">\n    <name>Alice</name>\n    <email>alice@example.com</email>\n  </user>\n</root>');
    expect(txt("status")).toContain("Valid XML");
    type("in", "<a><b></a>");
    expect(val("out")).toBe("");
  });
});

/* ========================================================= CSS minifier */

describe("developer/css-minifier (csso, 2026-12-10)", () => {
  let min: (css: string) => string;
  beforeAll(async () => {
    min = await loadCssMinifier();
  });
  it("removes comments and whitespace, keeps meaning", () => {
    expect(min("/* c */\na {\n  color : red ;\n  margin: 0 auto;\n}\n")).toBe("a{color:red;margin:0 auto}");
    expect(min("a > b + c ~ d , e { x : y }")).toBe("a>b+c~d,e{x:y}");
    expect(min("@media (min-width: 100px) and (max-width: 200px) { a { b: c } }")).toBe("@media (min-width:100px) and (max-width:200px){a{b:c}}");
    expect(min("a{color:red !important}")).toBe("a{color:red!important}");
  });
  it("structural savings the old whitespace-only minifier never made", () => {
    expect(min("a{color:#ff0000;margin:0px 0px}")).toBe("a{color:red;margin:0}");
    expect(min(".a{color:red}.b{color:red}")).toBe(".a,.b{color:red}");
    expect(min("a{color:#ffffff}")).toBe("a{color:#fff}");
    expect(min("/*! keep */ a{b:c}")).toBe("/*! keep */\na{b:c}");
  });
  // The edge cases that broke the old minifier (fixed 2026-12-01) still hold.
  it("calc/clamp spacing, strings, descendant pseudo-classes, url() data", () => {
    expect(min("a{margin:calc(1px + 2px)}")).toBe("a{margin:calc(1px + 2px)}");
    expect(min('a:after{content:"/* x */  a ; b"}')).toBe('a:after{content:"/* x */  a ; b"}');
    expect(min("div :first-child{color:red}")).toBe("div :first-child{color:red}");
    expect(min("a { width: clamp(1rem, 2vw + 1rem, 3rem); height: min(10px, 5vh - 1px); top: max(1px , 2px) }")).toBe(
      "a{width:clamp(1rem,2vw + 1rem,3rem);height:min(10px,5vh - 1px);top:max(1px,2px)}",
    );
    expect(min("@media screen and (max-width : 600px) { a:hover > b { c : d } }")).toBe("@media screen and (max-width:600px){a:hover>b{c:d}}");
    expect(min("a { background: url(data:image/png;base64,AAA=) }")).toBe("a{background:url(data:image/png;base64,AAA=)}");
  });
  it("beautify output re-minifies to the same thing", () => {
    const src = "a{color:red;margin:0 auto}@media (max-width:100px){b{c:d}}";
    expect(min(cssBeautify(src))).toBe(src);
    expect(cssBeautify("a{color:red}b{color:blue}")).toBe("a {\n  color: red\n}\n\nb {\n  color: blue\n}\n");
    const b = cssBeautify("@media (x:1){a:hover{color:red;background:url(data:a;b)}}");
    expect(b).toContain("a:hover {");
    expect(b).toContain("url(data:a;b)");
  });
  it("size stats arithmetic", () => {
    expect(sizeStats("x".repeat(200), "x".repeat(150), true)).toBe("Input: 200 chars | Output: 150 chars | Saved 50 chars (25.0%)");
  });
  it("renders minified sample once csso has loaded", async () => {
    render(<CssMinifier />);
    await waitFor(() => expect(val("out")).not.toBe(""), { timeout: 10000 });
    expect(val("out")).toBe(min(val("in")));
    type("in", "a { color : red ; }");
    expect(val("out")).toBe("a{color:red}");
    expect(txt("stats")).toBe("Input: 19 chars | Output: 12 chars | Saved 7 chars (36.8%)");
  }, 20000);
});

/* ========================================================== JS minifier */

/** Runs a function body and returns its value; the oracle for "same meaning". */
const run = (body: string) => new Function(body)();
/** Minifies a function body with Terser (wrapped in a function, since bodies use return) and returns runnable code. */
const minBody = async (body: string) => (await minifyJs("function __t(){" + body + "\n}")) + ";return __t();";

describe("developer/js-minifier (Terser, 2026-12-10)", () => {
  // Each case was a hand-written minifier bug at some point; Terser parses
  // the code, so all of them keep their meaning.
  const SAME: string[] = [
    'var s = "a  // b /* c */"; var t = \'x  y\'; return s + t;',
    "var r = /[/]\\/ +x/g; return r.source;",
    "var a = 6, b = 3, c = 2; return a / b / c;",
    "var a = 1, b = 2; return a + +b - -b;",
    "var a = 1; var b = a++ / 2; return b;",
    "var t = `x  ${1 + 1}  y\n z`; return t;",
    "var s = 'abc'; if (s) /b/.test(s); return 1;",
    "var x = 1 // comment\n+ 2; return x;",
    "var o = { 'return': 1 }; var y = o.return / 1; return y;",
    "function f() { return typeof /x/ } return f();",
    "let x = 1\nlet y = 2\nreturn x + y",
    "function f() { return\n42 } return f();",
    "var a, b = 1, c = 1\na = b\n++c\nreturn a + c",
    "var v = `${ `a  b` }`; return v;",
    "const f = () => 1\nconst g = function () { return 2 }\nreturn f() + g()",
    "var i = 0\ni++\ni++\nreturn i",
    "var x = 5\nvar y = x\n-1\nreturn y",
    "var s = 'a'\n;[1, 2].forEach(function (n) { s += n })\nreturn s",
    "var t = 1.\nvar u = 2\nreturn t + u",
    "var a = 1 /* multi\nline */ var b = 2\nreturn a + b",
    "var q = 3\nvar w = q\n/ 3\nreturn w",
  ];
  it("minified code returns the same value as the original", async () => {
    for (const src of SAME) expect(run(await minBody(src)), src).toEqual(run(src));
  });
  it("shortens local names and compresses, keeping license comments", async () => {
    const out = await minifyJs("function greet(name) {\n  var message = 'Hello, ' + name;\n  return message;\n}");
    expect(out).toBe('function greet(e){return"Hello, "+e}');
    expect(await minifyJs("/*! keep me */\nvar a = 1;")).toContain("/*! keep me */");
    expect(await minifyJs("/* drop me */\nvar a = 1;")).toBe("var a=1;");
  });
  it("a syntax error is reported, not turned into broken output", async () => {
    await expect(minifyJs("function (")).rejects.toThrow(/Unexpected token/);
  });
  it("beautify re-prints from the parsed code: strings and regexes intact, brackets in strings ignored", async () => {
    const src = "function f(){var s='{;}';return /[{}]/.test(s)}";
    const b = await beautifyJs(src);
    expect(b).toContain('var s = "{;}";');
    expect(new Function(b + ";return f();")()).toBe(true);
    // The old beautifier counted "(" inside strings and stopped breaking lines.
    expect(await beautifyJs('var s="(";var a=1;var b=2;')).toBe('var s = "(";\n\nvar a = 1;\n\nvar b = 2;');
  });
  it("renders the sample: minified code behaves the same", async () => {
    render(<JsMinifier />);
    await waitFor(() => expect(val("out")).not.toBe(""), { timeout: 10000 });
    const out = val("out");
    expect(out).not.toMatch(/\/\//);
    const logs: unknown[] = [];
    new Function("console", out)({ log: (m: unknown) => logs.push(m) });
    expect(logs).toEqual(["Hello, Alice!", "Hello, Bob!", "Hello, Charlie!"]);
    expect(txt("stats")).toMatch(/^Input: 238 chars \| Output: \d+ chars \| Saved/);
  }, 20000);
});

/* ======================================================= HTML formatter */

describe("developer/html-formatter", () => {
  it("minify only removes whitespace/comments; content, entities and attributes survive", () => {
    const src = '<div class="a  b" title="x &amp; y">\n  <!-- note -->\n  <p>Hi &lt;there&gt;   you</p>\n  <pre>  a\n   b</pre>\n</div>';
    const r = formatHtml(src, "minify");
    expect(r.out).toBe('<div class="a  b" title="x &amp; y"><p>Hi &lt;there&gt; you</p><pre>  a\n   b</pre></div>');
    expect(r.inBytes).toBe(new TextEncoder().encode(src).length);
    expect(r.outBytes).toBe(new TextEncoder().encode(r.out).length);
  });
  it("article figure: 264 B -> 188 B is a 28.8% saving", () => {
    // Bytes taken from tools/figures/html-formatter.mts output; percentage
    // recomputed here.
    expect((((264 - 188) / 264) * 100).toFixed(1)).toBe("28.8");
  });
  it("renders beautified sample and minify toggle", () => {
    render(<HtmlFormatter />);
    expect(val("out").split("\n").length).toBeGreaterThan(1);
    click("#minify");
    expect(val("out")).not.toMatch(/\n\s+</);
    click("#clear");
    expect(document.getElementById("htmlEmpty")).not.toBeNull();
  });
});

/* ========================================================= Image Base64 */

// 1x1 transparent PNG (widely used reference blob; starts with the PNG
// signature 89 50 4E 47 0D 0A 1A 0A per the PNG spec section 5.2).
const PNG_1X1 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

describe("developer/image-base64", () => {
  it("sniffs image types from magic bytes", () => {
    expect(sniffImage(Buffer.from(PNG_1X1, "base64").toString("latin1"))?.mime).toBe("image/png");
    expect(sniffImage("\xff\xd8\xff\xe0")?.mime).toBe("image/jpeg");
    expect(sniffImage("GIF89a")?.mime).toBe("image/gif");
    expect(sniffImage("RIFF\0\0\0\0WEBPVP8 ")?.mime).toBe("image/webp");
    expect(sniffImage('<?xml version="1.0"?><svg xmlns="x">')?.mime).toBe("image/svg+xml");
    expect(sniffImage("hello")).toBeNull();
  });
  it("decodes bare, data-URL and URL-safe Base64; rejects non-images", () => {
    expect(decodeImage(PNG_1X1)).toMatchObject({ state: "ok", src: "data:image/png;base64," + PNG_1X1 });
    expect(decodeImage("data:image/jpeg;base64," + PNG_1X1)).toMatchObject({ state: "ok", kind: { mime: "image/png" } });
    expect(decodeImage(Buffer.from(PNG_1X1, "base64").toString("base64url"))).toMatchObject({ state: "ok" });
    expect(decodeImage(Buffer.from("just text").toString("base64"))).toEqual({ state: "invalid" });
    expect(decodeImage("")).toEqual({ state: "empty" });
  });
  it("file info line: KB = bytes / 1024 to 1 dp", () => {
    expect(fileInfo("a.png", 3072, "x".repeat(4118))).toBe("a.png | 3.0 KB | Base64 size: 4.0 KB");
  });
  it("renders a preview for pasted Base64 and a notice for text", () => {
    render(<ImageBase64 />);
    click('[data-m="dec"]');
    type("dataIn", PNG_1X1);
    expect((document.getElementById("preview") as HTMLImageElement).getAttribute("src")).toBe("data:image/png;base64," + PNG_1X1);
    type("dataIn", "aGVsbG8=");
    expect(document.getElementById("decError")).not.toBeNull();
  });
  it("encodes a picked file as a data URL whose payload is the file's Base64", async () => {
    render(<ImageBase64 />);
    const bytes = Buffer.from(PNG_1X1, "base64");
    const file = new File([bytes], "dot.png", { type: "image/png" });
    await act(async () => {
      fireEvent.change(document.getElementById("file")!, { target: { files: [file] } });
    });
    await waitFor(() => expect(val("out")).toBe("data:image/png;base64," + bytes.toString("base64")));
    expect(txt("info")).toMatch(/^dot\.png \| 0\.1 KB \| Base64 size: 0\.1 KB$/);
  });
});

/* =================================================== Meta tag generator */

describe("seo/meta-tag-generator", () => {
  const F = { title: "", desc: "", url: "", img: "", site: "", twitter: "" };
  it("escapes & \" < > in every value", () => {
    const out = metaTags({ ...F, title: 'Tom & "Jerry" <3>', desc: "a&b", url: "https://x.com/?a=1&b=2", site: "S'1" });
    expect(out).toContain("<title>Tom &amp; &quot;Jerry&quot; &lt;3&gt;</title>");
    expect(out).toContain('<meta name="description" content="a&amp;b">');
    expect(out).toContain('<link rel="canonical" href="https://x.com/?a=1&amp;b=2">');
    expect(out).toContain('<meta property="og:site_name" content="S\'1">');
    // The generated markup must parse back to the original values.
    const doc = new DOMParser().parseFromString("<head>" + out + "</head>", "text/html");
    expect(doc.title).toBe('Tom & "Jerry" <3>');
    expect(doc.querySelector('meta[property="og:title"]')!.getAttribute("content")).toBe('Tom & "Jerry" <3>');
    expect(doc.querySelector('link[rel="canonical"]')!.getAttribute("href")).toBe("https://x.com/?a=1&b=2");
  });
  it("leaves out empty fields, picks the card type from the image, normalizes the handle", () => {
    expect(metaTags(F)).toBe("");
    const a = metaTags({ ...F, title: "T", twitter: "site" });
    expect(a).toContain('<meta name="twitter:card" content="summary">');
    expect(a).toContain('<meta name="twitter:site" content="@site">');
    expect(a).not.toContain("og:image");
    expect(metaTags({ ...F, img: "https://x/i.png" })).toContain('content="summary_large_image"');
  });
  it("renders tags for the defaults and a notice when every field is empty", () => {
    render(<MetaTagGenerator />);
    expect(val("out")).toContain("<title>My Awesome Page</title>");
    type("title", "A & B");
    expect(val("out")).toContain('<meta property="og:title" content="A &amp; B">');
    for (const id of ["title", "desc", "url", "img", "site", "twitter"]) type(id, "");
    expect(val("out")).toBe("");
    expect(document.getElementById("metaEmpty")).not.toBeNull();
  });
});

/* ========================================= Regression checks for the fixes */

describe("fixes 2026-12-01: extra regression checks", () => {
  // js-minifier and css-minifier regression cases moved to their own blocks (Terser and csso, 2026-12-10).
  it("csv-to-json: exact numbers become numbers, everything else stays text", () => {
    expect(JSON.parse(csvToJson("v\n0\n-12\n3.25\n1.50\n9007199254740991\n9007199254740993\n-0\n00\n0.1234567890123456\n", ",", true, 0).out).map((r: { v: unknown }) => r.v)).toEqual([
      0, -12, 3.25, 1.5, 9007199254740991, "9007199254740993", "-0", "00", "0.1234567890123456",
    ]);
  });
  it("json-to-csv: CR-only and CRLF fields are quoted and round-trip", () => {
    const out = jsonToCsv(JSON.stringify([{ a: "x\ry", b: "p\r\nq" }]), ",", false).out;
    expect(out).toBe('"x\ry","p\r\nq"');
    expect(parseCSV(out, ",")).toEqual([["x\ry", "p\r\nq"]]);
  });
  it("regex-tester: zero-length matches under u, the cap, and the page note", () => {
    const r = runRegex("x*", "\u{1F600}a\u{1F600}", "gu");
    expect(countOf(r)).toBe(oracleCount("x*", "\u{1F600}a\u{1F600}", "gu"));
    if (r.kind !== "matches") throw new Error("expected matches");
    expect(r.segments.map((s) => s.text).join("")).toBe("\u{1F600}a\u{1F600}");
    for (const s of r.segments) expect(s.text).not.toMatch(/[\ud800-\udbff](?![\udc00-\udfff])/);
    const big = runRegex("a", "a".repeat(10050), "g");
    expect(big).toMatchObject({ kind: "matches", capped: true, count: "first 10,000 matches" });
    render(<RegexTester />);
    expect(txt("backtrackNote")).toMatch(/\(a\+\)\+/);
    type("pattern", "a");
    type("text", "a".repeat(10001));
    expect(txt("capped")).toMatch(/first 10,000 matches/);
  });
  it("xml-formatter: comments, doctype, PI and entities are kept; text with markup stays inline", () => {
    const src = '<?xml version="1.0"?>\n<!DOCTYPE r [ <!ENTITY e "v"> ]>\n<!-- top -->\n<r a="1 &gt; 0"><x>  padded  </x><y/><z>t <b>b</b> t</z><w><![CDATA[ a ]]></w></r>';
    expect(prettyXml(src, "  ")).toBe(
      '<?xml version="1.0"?>\n<!DOCTYPE r [ <!ENTITY e "v"> ]>\n<!-- top -->\n<r a="1 &gt; 0">\n  <x>  padded  </x>\n  <y/>\n  <z>t <b>b</b> t</z>\n  <w><![CDATA[ a ]]></w>\n</r>',
    );
    expect(minifyXml(src)).toBe('<?xml version="1.0"?><!DOCTYPE r [ <!ENTITY e "v"> ]><!-- top --><r a="1 &gt; 0"><x>  padded  </x><y/><z>t <b>b</b> t</z><w><![CDATA[ a ]]></w></r>');
    // Every element's text survives exactly in the pretty output.
    const doc = new DOMParser().parseFromString(prettyXml(src, "  "), "application/xml");
    expect(doc.querySelector("x")!.textContent).toBe("  padded  ");
    expect(doc.querySelector("z")!.textContent).toBe("t b t");
    expect(doc.querySelector("w")!.textContent).toBe(" a ");
    expect(doc.documentElement.getAttribute("a")).toBe("1 > 0");
  });
  it("jwt-decoder: exp of 0 and nbf are shown; '(not expired)' wording", () => {
    const now = Date.UTC(2026, 11, 1);
    const r = decodeJwt(b64url({ alg: "HS256" }) + "." + b64url({ exp: 0, nbf: 0, iat: 0 }) + ".s", now);
    expect(r.info.map((i) => i.label)).toEqual(["Expires", "Not before", "Issued", "Algorithm"]);
    render(<JwtDecoder />);
    type("jwt", b64url({ alg: "HS256" }) + "." + b64url({ exp: 4102444800 }) + ".s");
    expect(txt("info")).toMatch(/\(not expired\)/);
    expect(txt("info")).not.toMatch(/\(valid\)/);
  });
  it("pin-generator: runs and repeated blocks are weak at any length", () => {
    for (const p of ["123456", "654321", "0123", "3210", "123123", "121212", "4545", "90909090", "12341234"]) expect(isWeakPin(p), p).toBe(true);
    for (const p of ["135790", "8341", "2468"]) expect(isWeakPin(p), p).toBe(false);
  });
  it("random-string: URL-safe set is offered and its entropy is 6 bits per character", () => {
    expect(STRING_SETS.urlsafe.length).toBe(64);
    expect(32 * Math.log2(STRING_SETS.urlsafe.length)).toBe(192);
    const out = generateStrings(40, 3, STRING_SETS.urlsafe, seededArray(4));
    for (const l of out.split("\n")) expect(l).toMatch(/^[A-Za-z0-9_-]{40}$/);
  });
  it("json-validator: line is added only when the engine message lacks it", () => {
    const r = validateJson('{\n"a":1,\n}') as { message: string };
    expect(r.message.match(/line 3/g)).toHaveLength(1);
  });
});
