// Security tools: encoders, hashes, token decoding, password maths and the
// random generators. Ported line for line from the static pages, including
// their edge cases. Random sources are passed in so tests can drive them;
// the components always pass crypto.getRandomValues-backed sources.

import { countProblem } from "./generators.ts";

/* ---------------------------------------------------------------- Base64 */

export type Base64Mode = "enc" | "dec";

/** UTF-8 safe Base64, exactly as security/base64.html. Errors come back as text. */
export function base64Convert(mode: Base64Mode, v: string): string {
  try {
    return mode === "enc" ? btoa(unescape(encodeURIComponent(v))) : decodeURIComponent(escape(atob(v)));
  } catch (e) {
    return "Error: " + (e as Error).message;
  }
}

/* ------------------------------------------------------------------ MD5 */

// MD5 (RFC 1321) over bytes, so files can be hashed as well as text
// (2026-12-10; replaced a string-only implementation). Works block by block,
// so a large file is not copied. MD5 is broken for security; it is kept for
// checksums that are still published as MD5.

const MD5_S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
const MD5_K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0);

/** MD5 digest of `data`, as 16 bytes. */
export function md5Raw(data: Uint8Array): Uint8Array {
  let a0 = 0x67452301,
    b0 = 0xefcdab89 | 0,
    c0 = 0x98badcfe | 0,
    d0 = 0x10325476;
  const M = new Int32Array(16);
  const block = (buf: Uint8Array, off: number) => {
    for (let j = 0; j < 16; j++) {
      const p = off + j * 4;
      M[j] = buf[p] | (buf[p + 1] << 8) | (buf[p + 2] << 16) | (buf[p + 3] << 24);
    }
    let a = a0,
      b = b0,
      c = c0,
      d = d0;
    for (let i = 0; i < 64; i++) {
      let f: number, g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) & 15;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) & 15;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) & 15;
      }
      f = (f + a + MD5_K[i] + M[g]) | 0;
      a = d;
      d = c;
      c = b;
      b = (b + ((f << MD5_S[i]) | (f >>> (32 - MD5_S[i])))) | 0;
    }
    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  };
  const n = data.length;
  const full = n - (n % 64);
  for (let off = 0; off < full; off += 64) block(data, off);
  // Last partial block, the 0x80 marker and the bit length (64-bit, little-endian).
  const rest = n - full;
  const tail = new Uint8Array(rest < 56 ? 64 : 128);
  tail.set(data.subarray(full));
  tail[rest] = 0x80;
  const bits = n * 8;
  const lo = bits >>> 0;
  const hi = Math.floor(bits / 2 ** 32) >>> 0;
  const L = tail.length - 8;
  for (let k = 0; k < 4; k++) {
    tail[L + k] = (lo >>> (8 * k)) & 0xff;
    tail[L + 4 + k] = (hi >>> (8 * k)) & 0xff;
  }
  for (let off = 0; off < tail.length; off += 64) block(tail, off);
  const out = new Uint8Array(16);
  [a0, b0, c0, d0].forEach((w, i) => {
    for (let k = 0; k < 4; k++) out[i * 4 + k] = (w >>> (8 * k)) & 0xff;
  });
  return out;
}

/* ---------------------------------------------------------------- SHA-x */

export type ShaAlg = "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";
export type HashAlg = "MD5" | ShaAlg;
export const HASH_ALGS: HashAlg[] = ["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"];

const hex = (buf: ArrayBuffer | Uint8Array) =>
  Array.from(buf instanceof Uint8Array ? buf : new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

const utf8 = (s: string) => new TextEncoder().encode(s);

/** MD5 of the UTF-8 bytes of `s` (lone surrogates become U+FFFD, as for the SHA rows), as lowercase hex. */
export function md5(s: string): string {
  return hex(md5Raw(utf8(s)));
}

/** Web Crypto digest of the UTF-8 bytes of `s`, as lowercase hex. */
export async function shaHex(alg: ShaAlg, s: string): Promise<string> {
  return hex(await crypto.subtle.digest(alg, utf8(s)));
}

/** HMAC-MD5 (RFC 2104): block size 64 bytes; keys longer than that are hashed first. */
function hmacMd5(key: Uint8Array, data: Uint8Array): Uint8Array {
  const k = new Uint8Array(64);
  k.set(key.length > 64 ? md5Raw(key) : key);
  const inner = new Uint8Array(64 + data.length);
  const outer = new Uint8Array(64 + 16);
  for (let i = 0; i < 64; i++) {
    inner[i] = k[i] ^ 0x36;
    outer[i] = k[i] ^ 0x5c;
  }
  inner.set(data, 64);
  outer.set(md5Raw(inner), 64);
  return md5Raw(outer);
}

/**
 * Hash of `data` with `alg`, as lowercase hex. With a `key` (UTF-8 text) the
 * result is the HMAC instead. SHA and HMAC-SHA use Web Crypto; MD5 and
 * HMAC-MD5 use md5Raw above.
 */
export async function hashBytes(alg: HashAlg, data: Uint8Array, key?: string): Promise<string> {
  // Copy into a plain ArrayBuffer-backed view for Web Crypto's types.
  const bytes = new Uint8Array(data);
  if (alg === "MD5") return hex(key ? hmacMd5(utf8(key), bytes) : md5Raw(bytes));
  if (!key) return hex(await crypto.subtle.digest(alg, bytes));
  const k = await crypto.subtle.importKey("raw", utf8(key), { name: "HMAC", hash: alg }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, bytes));
}

/** Text form of a hash to compare: spaces removed, lowercase; "" if it is not hex. */
export function normalizeHash(s: string): string {
  const t = s.replace(/\s+/g, "").toLowerCase();
  return /^[0-9a-f]+$/.test(t) ? t : "";
}

/* ------------------------------------------------------------------ JWT */

/** Base64url to UTF-8 text, or null if it does not decode. */
export function b64urlDecode(s: string): string | null {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  const p = s.length % 4;
  if (p) s += "=".repeat(4 - p);
  try {
    return decodeURIComponent(escape(atob(s)));
  } catch {
    return null;
  }
}

export type JwtInfo = { label: string; value: string; expired?: boolean };
export type JwtResult = { status: string; ok: boolean | null; head: string; pay: string; sig: string; info: JwtInfo[] };

/**
 * Decode a JWT as security/jwt-decoder.html does. Like the old script, the
 * header/payload/signature are filled before the claim summary is built, so
 * a payload of `null` shows the decoded parts and an error status.
 */
export function decodeJwt(raw: string, now: number = Date.now()): JwtResult {
  const res: JwtResult = { status: "", ok: null, head: "", pay: "", sig: "", info: [] };
  const t = raw.trim();
  if (!t) return res;
  const parts = t.split(".");
  if (parts.length !== 3) return { ...res, status: "Not a valid JWT (expected 3 parts)", ok: false };
  const head = b64urlDecode(parts[0]),
    pay = b64urlDecode(parts[1]);
  if (!head || !pay) return { ...res, status: "Could not decode", ok: false };
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ho: any = JSON.parse(head),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      po: any = JSON.parse(pay);
    res.head = JSON.stringify(ho, null, 2);
    res.pay = JSON.stringify(po, null, 2);
    res.sig = parts[2];
    const isObj = (o: unknown) => !!o && typeof o === "object" && !Array.isArray(o);
    if (!isObj(ho) || !isObj(po)) {
      res.status = "Decoded, but the " + (!isObj(ho) ? "header" : "payload") + " is not a JSON object, so this is not a valid JWT";
      res.ok = false;
      return res;
    }
    res.status = "Decoded successfully";
    res.ok = true;
    const info: JwtInfo[] = [];
    // NumericDate claims (RFC 7519): seconds since 1970. 0 is a valid value.
    const date = (v: unknown) => typeof v === "number" && isFinite(v);
    if (date(po.exp)) info.push({ label: "Expires", value: new Date(po.exp * 1000).toLocaleString(), expired: po.exp * 1000 < now });
    if (date(po.nbf)) info.push({ label: "Not before", value: new Date(po.nbf * 1000).toLocaleString() });
    if (date(po.iat)) info.push({ label: "Issued", value: new Date(po.iat * 1000).toLocaleString() });
    if (po.sub != null) info.push({ label: "Subject", value: "" + po.sub });
    if (po.iss != null) info.push({ label: "Issuer", value: "" + po.iss });
    if (ho.alg) info.push({ label: "Algorithm", value: "" + ho.alg });
    res.info = info;
  } catch (e) {
    res.status = "Invalid JSON in token: " + (e as Error).message;
    res.ok = false;
  }
  return res;
}

/* --------------------------------------------------- Password generator */

/** Returns `n` random 32-bit values from crypto.getRandomValues. */
export function randomUint32s(n: number): Uint32Array {
  const a = new Uint32Array(n);
  crypto.getRandomValues(a);
  return a;
}

export const PW_SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  num: "0123456789",
  sym: "!@#$%^&*()_+-=[]{}|;:,.<>?/~",
};
export const PW_AMBIGUOUS = "0Ol1I";

export type PasswordOptions = { length: number; upper: boolean; lower: boolean; num: boolean; sym: boolean; amb: boolean; similar: boolean };

export function passwordPool(o: PasswordOptions): string {
  let pool = "";
  if (o.upper) pool += PW_SETS.upper;
  if (o.lower) pool += PW_SETS.lower;
  if (o.num) pool += PW_SETS.num;
  if (o.sym) pool += PW_SETS.sym;
  if (o.amb)
    pool = pool
      .split("")
      .filter((c) => PW_AMBIGUOUS.indexOf(c) < 0)
      .join("");
  return pool;
}

/** Why these options cannot make a password, or null when they can. */
export function passwordProblem(o: PasswordOptions): string | null {
  const pool = passwordPool(o);
  if (!pool) return "Select at least one character type.";
  if (o.similar && pool.length < o.length)
    return `With "No repeated chars" the password can be at most ${pool.length} characters long, since only ${pool.length} different characters are selected. Lower the length or add character types.`;
  return null;
}

/**
 * A password from the selected sets. With "no repeated chars" the characters
 * are drawn without replacement (a partial Fisher-Yates shuffle of the
 * pool), so the option always holds. Returns null when passwordProblem
 * reports a problem.
 */
export function generatePassword(o: PasswordOptions, rand: (n: number) => ArrayLike<number> = randomUint32s): { pw: string; poolSize: number } | null {
  if (passwordProblem(o)) return null;
  const poolSize = passwordPool(o).length;
  const L = o.length;
  // Every selected type appears at least once, as Bitwarden and 1Password
  // guarantee (sites often demand "at least one number"). Draws that miss a
  // type are thrown away and redrawn, so the result stays uniform over the
  // passwords that qualify. With real randomness this needs a few tries at
  // most; the cap only guards a fixed test source.
  const required = (["upper", "lower", "num", "sym"] as const)
    .filter((k) => o[k])
    .map((k) => PW_SETS[k].split("").filter((c) => !o.amb || PW_AMBIGUOUS.indexOf(c) < 0).join(""));
  const draw = () => {
    const pool = passwordPool(o).split("");
    const rb = rand(L);
    let pw = "";
    if (o.similar) {
      for (let k = 0; k < L; k++) {
        const j = k + (rb[k] % (pool.length - k));
        [pool[k], pool[j]] = [pool[j], pool[k]];
        pw += pool[k];
      }
    } else {
      for (let k = 0; k < L; k++) pw += pool[rb[k] % pool.length];
    }
    return pw;
  };
  let pw = draw();
  if (L >= required.length)
    for (let tries = 0; tries < 1000 && !required.every((set) => [...pw].some((c) => set.includes(c))); tries++) pw = draw();
  return { pw, poolSize };
}

export type Strength = { entropy: number; pct: number; label: string; color: string };

/**
 * Entropy label for a generated password (generator page thresholds).
 * Entropy is length x log2(pool), or log2(pool! / (pool - length)!) when
 * characters may not repeat (each pick has one fewer choice).
 */
export function generatedStrength(pw: string, poolSize: number, noRepeat = false): Strength {
  let entropy = 0;
  for (let k = 0; k < pw.length; k++) entropy += Math.log2(Math.max(1, noRepeat ? poolSize - k : poolSize));
  const pct = Math.min(100, (entropy / 128) * 100);
  let label: string, color: string;
  if (entropy < 28) [label, color] = ["Very weak", "var(--danger)"];
  else if (entropy < 36) [label, color] = ["Weak", "var(--warning)"];
  else if (entropy < 60) [label, color] = ["Fair", "var(--warning)"];
  else if (entropy < 128) [label, color] = ["Strong", "var(--success)"];
  else [label, color] = ["Very strong", "var(--success)"];
  return { entropy, pct, label, color };
}

/* ---------------------------------------------------- Password strength */
// The checker itself is zxcvbn-ts, in password-check.ts.

const unit = (n: number, word: string) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;

/** Crack time in words (365-day years). */
export function fmtCrackTime(sec: number): string {
  if (sec < 1) return "Less than a second";
  if (sec < 60) return unit(Math.round(sec), "second");
  if (sec < 3600) return unit(Math.round(sec / 60), "minute");
  if (sec < 86400) return unit(Math.round(sec / 3600), "hour");
  if (sec < 31536000) return unit(Math.round(sec / 86400), "day");
  const y = sec / 31536000;
  if (y < 1e3) return unit(Math.round(y), "year");
  if (y < 1e6) return unit(Math.round(y / 100) * 100, "year");
  if (y < 1e9) return `${+(y / 1e6).toFixed(1)} million years`;
  if (y < 1e12) return `${+(y / 1e9).toFixed(1)} billion years`;
  return "More than a trillion years";
}

/* ------------------------------------------------------------------ PIN */

const WEAK_PINS = ["0000", "1111", "2222", "3333", "4444", "5555", "6666", "7777", "8888", "9999", "1234", "4321", "1212", "1004", "2000", "6969", "1313", "2001", "1010", "0001"];

/**
 * Common or patterned PINs: the most-used 4-digit PINs, one digit repeated
 * (0000, 666666), a block repeated (1212, 123123, 12341234) and straight
 * ascending or descending runs of any length (1234, 123456, 9876), and for
 * 4 digits: likely birth years (1930-2029) and keypad lines and corners
 * (2580, 1470, 1397). Added 2026-12-11 at the owner's request.
 */
const KEYPAD_PINS = ["2580", "0852", "1470", "0741", "3690", "0963", "1397", "3971", "9713", "7139", "1793", "7931", "9317", "3179"];

export function isWeakPin(pin: string): boolean {
  if (WEAK_PINS.indexOf(pin) >= 0) return true;
  if (pin.length === 4 && /^\d{4}$/.test(pin) && +pin >= 1930 && +pin <= 2029) return true;
  if (KEYPAD_PINS.indexOf(pin) >= 0) return true;
  if (/^(\d+)\1+$/.test(pin)) return true;
  if ("01234567890".includes(pin) || "09876543210".includes(pin)) return true;
  return false;
}

const randomUint32 = () => randomUint32s(1)[0];

export function generatePin(len: number, avoid: boolean, rand: () => number = randomUint32): string {
  let p = "";
  do {
    p = "";
    for (let i = 0; i < len; i++) p += rand() % 10;
  } while (avoid && isWeakPin(p));
  return p;
}

/** `count` PINs, one per line. The page validates the count with countProblem first. */
export function generatePins(len: number, count: number, avoid: boolean, rand?: () => number): string {
  const arr: string[] = [];
  for (let i = 0; i < count; i++) arr.push(generatePin(len, avoid, rand));
  return arr.join("\n");
}

/* -------------------------------------------------------- Random string */

export const STRING_SETS: Record<string, string> = {
  alphanum: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  hex: "0123456789abcdef",
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  num: "0123456789",
  alphanumsym: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=",
  base58: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
  urlsafe: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
};

/**
 * The characters of a set as the user sees them: emoji and accented letters
 * built from several code points count as one character.
 */
export function poolChars(pool: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter;
  if (Seg) return Array.from(new Seg(undefined, { granularity: "grapheme" }).segment(pool), (x) => x.segment);
  return Array.from(pool);
}

/** Most characters the random string tool makes at once (length x quantity). */
export const MAX_STRING_CHARS = 10000;

/** Why these random string settings cannot be used, or null when they can. */
export function stringProblem(len: string, count: string, pool: string): string | null {
  const L = len.trim() === "" ? NaN : +len;
  if (!Number.isInteger(L) || L < 1) return "Length must be a whole number of 1 or more.";
  const c = countProblem(count, "strings");
  if (c) return c;
  if (L * +count > MAX_STRING_CHARS)
    return `That is ${(L * +count).toLocaleString("en-US")} characters in total. The limit is ${MAX_STRING_CHARS.toLocaleString("en-US")}, so lower the length or quantity.`;
  if (!pool) return "Enter at least one character for the custom set.";
  return null;
}

/**
 * security/random-string.html. Expects whole-number sizes within
 * MAX_STRING_CHARS (see stringProblem); getRandomValues throws above 16,384
 * values.
 */
export function generateStrings(L: number, N: number, pool: string, rand: (n: number) => ArrayLike<number> = randomUint32s): string {
  const rb = rand(L * N);
  const chars = poolChars(pool);
  const out: string[] = [];
  let idx = 0;
  for (let n = 0; n < N; n++) {
    let s = "";
    for (let i = 0; i < L; i++) s += chars[rb[idx++] % chars.length];
    out.push(s);
  }
  return out.join("\n");
}

/* ----------------------------------------------------------------- UUID */

export function uuidV4(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
  return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
}

export type UuidFormat = "standard" | "upper" | "braces" | "nohyphen";

export function formatUuid(u: string, m: string): string {
  if (m === "upper") return u.toUpperCase();
  if (m === "braces") return "{" + u + "}";
  if (m === "nohyphen") return u.replace(/-/g, "");
  return u;
}

/** `count` UUIDs, one per line. The page validates the count with countProblem first. */
export function generateUuids(count: number, fmt: string, gen: () => string = uuidV4): string {
  const a: string[] = [];
  const n = count;
  for (let i = 0; i < n; i++) a.push(formatUuid(gen(), fmt));
  return a.join("\n");
}
