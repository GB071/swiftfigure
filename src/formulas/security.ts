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

// Lightweight MD5 - public domain implementation by Joseph Myers, as used by
// security/hash-generator.html. Input is hashed as UTF-8.
export function md5(input: string): string {
  const r = (a: number, b: number) => (a << b) | (a >>> (32 - b));
  const ad = (a: number, b: number) => {
    const l = (a & 0xffff) + (b & 0xffff),
      m = (a >> 16) + (b >> 16) + (l >> 16);
    return (m << 16) | (l & 0xffff);
  };
  const cm = (q: number, a: number, b: number, x: number, s: number, t: number) => ad(r(ad(ad(a, q), ad(x, t)), s), b);
  const ff = (a: number, b: number, c: number, d: number, x: number, s: number, t: number) => cm((b & c) | (~b & d), a, b, x, s, t);
  const gg = (a: number, b: number, c: number, d: number, x: number, s: number, t: number) => cm((b & d) | (c & ~d), a, b, x, s, t);
  const hh = (a: number, b: number, c: number, d: number, x: number, s: number, t: number) => cm(b ^ c ^ d, a, b, x, s, t);
  const ii = (a: number, b: number, c: number, d: number, x: number, s: number, t: number) => cm(c ^ (b | ~d), a, b, x, s, t);
  const c2b = (s: string) => {
    const b: number[] = [],
      m = (1 << 8) - 1;
    for (let i = 0; i < s.length * 8; i += 8) b[i >> 5] |= (s.charCodeAt(i / 8) & m) << i % 32;
    return b;
  };
  const bh = (b: number[]) => {
    const h = "0123456789abcdef";
    let s = "";
    for (let i = 0; i < b.length * 4; i++) s += h.charAt((b[i >> 2] >> ((i % 4) * 8 + 4)) & 0xf) + h.charAt((b[i >> 2] >> ((i % 4) * 8)) & 0xf);
    return s;
  };
  const s = unescape(encodeURIComponent(input));
  const x = c2b(s),
    len = s.length * 8;
  x[len >> 5] |= 0x80 << len % 32;
  x[(((len + 64) >>> 9) << 4) + 14] = len;
  let a = 1732584193,
    b = -271733879,
    c = -1732584194,
    d = 271733878;
  for (let i = 0; i < x.length; i += 16) {
    const oa = a,
      ob = b,
      oc = c,
      od = d;
    a = ff(a, b, c, d, x[i + 0], 7, -680876936);
    d = ff(d, a, b, c, x[i + 1], 12, -389564586);
    c = ff(c, d, a, b, x[i + 2], 17, 606105819);
    b = ff(b, c, d, a, x[i + 3], 22, -1044525330);
    a = ff(a, b, c, d, x[i + 4], 7, -176418897);
    d = ff(d, a, b, c, x[i + 5], 12, 1200080426);
    c = ff(c, d, a, b, x[i + 6], 17, -1473231341);
    b = ff(b, c, d, a, x[i + 7], 22, -45705983);
    a = ff(a, b, c, d, x[i + 8], 7, 1770035416);
    d = ff(d, a, b, c, x[i + 9], 12, -1958414417);
    c = ff(c, d, a, b, x[i + 10], 17, -42063);
    b = ff(b, c, d, a, x[i + 11], 22, -1990404162);
    a = ff(a, b, c, d, x[i + 12], 7, 1804603682);
    d = ff(d, a, b, c, x[i + 13], 12, -40341101);
    c = ff(c, d, a, b, x[i + 14], 17, -1502002290);
    b = ff(b, c, d, a, x[i + 15], 22, 1236535329);
    a = gg(a, b, c, d, x[i + 1], 5, -165796510);
    d = gg(d, a, b, c, x[i + 6], 9, -1069501632);
    c = gg(c, d, a, b, x[i + 11], 14, 643717713);
    b = gg(b, c, d, a, x[i + 0], 20, -373897302);
    a = gg(a, b, c, d, x[i + 5], 5, -701558691);
    d = gg(d, a, b, c, x[i + 10], 9, 38016083);
    c = gg(c, d, a, b, x[i + 15], 14, -660478335);
    b = gg(b, c, d, a, x[i + 4], 20, -405537848);
    a = gg(a, b, c, d, x[i + 9], 5, 568446438);
    d = gg(d, a, b, c, x[i + 14], 9, -1019803690);
    c = gg(c, d, a, b, x[i + 3], 14, -187363961);
    b = gg(b, c, d, a, x[i + 8], 20, 1163531501);
    a = gg(a, b, c, d, x[i + 13], 5, -1444681467);
    d = gg(d, a, b, c, x[i + 2], 9, -51403784);
    c = gg(c, d, a, b, x[i + 7], 14, 1735328473);
    b = gg(b, c, d, a, x[i + 12], 20, -1926607734);
    a = hh(a, b, c, d, x[i + 5], 4, -378558);
    d = hh(d, a, b, c, x[i + 8], 11, -2022574463);
    c = hh(c, d, a, b, x[i + 11], 16, 1839030562);
    b = hh(b, c, d, a, x[i + 14], 23, -35309556);
    a = hh(a, b, c, d, x[i + 1], 4, -1530992060);
    d = hh(d, a, b, c, x[i + 4], 11, 1272893353);
    c = hh(c, d, a, b, x[i + 7], 16, -155497632);
    b = hh(b, c, d, a, x[i + 10], 23, -1094730640);
    a = hh(a, b, c, d, x[i + 13], 4, 681279174);
    d = hh(d, a, b, c, x[i + 0], 11, -358537222);
    c = hh(c, d, a, b, x[i + 3], 16, -722521979);
    b = hh(b, c, d, a, x[i + 6], 23, 76029189);
    a = hh(a, b, c, d, x[i + 9], 4, -640364487);
    d = hh(d, a, b, c, x[i + 12], 11, -421815835);
    c = hh(c, d, a, b, x[i + 15], 16, 530742520);
    b = hh(b, c, d, a, x[i + 2], 23, -995338651);
    a = ii(a, b, c, d, x[i + 0], 6, -198630844);
    d = ii(d, a, b, c, x[i + 7], 10, 1126891415);
    c = ii(c, d, a, b, x[i + 14], 15, -1416354905);
    b = ii(b, c, d, a, x[i + 5], 21, -57434055);
    a = ii(a, b, c, d, x[i + 12], 6, 1700485571);
    d = ii(d, a, b, c, x[i + 3], 10, -1894986606);
    c = ii(c, d, a, b, x[i + 10], 15, -1051523);
    b = ii(b, c, d, a, x[i + 1], 21, -2054922799);
    a = ii(a, b, c, d, x[i + 8], 6, 1873313359);
    d = ii(d, a, b, c, x[i + 15], 10, -30611744);
    c = ii(c, d, a, b, x[i + 6], 15, -1560198380);
    b = ii(b, c, d, a, x[i + 13], 21, 1309151649);
    a = ii(a, b, c, d, x[i + 4], 6, -145523070);
    d = ii(d, a, b, c, x[i + 11], 10, -1120210379);
    c = ii(c, d, a, b, x[i + 2], 15, 718787259);
    b = ii(b, c, d, a, x[i + 9], 21, -343485551);
    a = ad(a, oa);
    b = ad(b, ob);
    c = ad(c, oc);
    d = ad(d, od);
  }
  return bh([a, b, c, d]);
}

/* ---------------------------------------------------------------- SHA-x */

export type ShaAlg = "SHA-1" | "SHA-256" | "SHA-512";

const hex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

/** Web Crypto digest of the UTF-8 bytes of `s`, as lowercase hex. */
export async function shaHex(alg: ShaAlg, s: string): Promise<string> {
  return hex(await crypto.subtle.digest(alg, new TextEncoder().encode(s)));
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
  const pool = passwordPool(o).split("");
  const L = o.length;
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
  return { pw, poolSize: pool.length };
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

/**
 * Character set size: 26 lower, 26 upper, 10 digits, 33 for symbols (the
 * rest of printable ASCII, which includes the space). A space with no other
 * symbol adds 1, not 33: a passphrase of words and spaces is not drawn from
 * the whole symbol set.
 */
export function passwordPoolSize(p: string): number {
  let s = 0;
  if (/[a-z]/.test(p)) s += 26;
  if (/[A-Z]/.test(p)) s += 26;
  if (/\d/.test(p)) s += 10;
  if (/[^A-Za-z0-9 ]/.test(p)) s += 33;
  else if (p.includes(" ")) s += 1;
  return s;
}

/**
 * Length after repeats: reading left to right, a chunk of 3 or more
 * characters that already appeared earlier counts as one character, so
 * "test test test" scores little more than "test ".
 */
export function effectivePasswordLength(p: string): number {
  let i = 0,
    n = 0;
  while (i < p.length) {
    let k = 0;
    for (let len = p.length - i; len >= 3; len--) {
      if (p.slice(0, i).includes(p.slice(i, i + len))) {
        k = len;
        break;
      }
    }
    i += k || 1;
    n++;
  }
  return n;
}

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

export type StrengthCheck = Strength & { length: number; pool: number; time: string; tips: string[] };

/**
 * Entropy = effective length (repeats counted once) x log2(pool), with the
 * old page's penalties for runs and single-case passwords; crack time at
 * 1e10 guesses/s (average case).
 */
export function checkPassword(p: string): StrengthCheck {
  const L = p.length,
    ps = passwordPoolSize(p),
    effective = effectivePasswordLength(p);
  let entropy = effective * Math.log2(ps || 1);
  if (!isFinite(entropy)) entropy = 0;
  if (/(.)\1{2,}/.test(p)) entropy *= 0.8;
  if (/^(?:[a-z]+|[A-Z]+|\d+)$/.test(p)) entropy *= 0.6;
  let label: string,
    color: string,
    pct = Math.min(100, (entropy / 128) * 100);
  if (L === 0) {
    label = "Type a password";
    color = "var(--border)";
    pct = 0;
  } else if (entropy < 28) [label, color] = ["Very weak", "var(--danger)"];
  else if (entropy < 40) [label, color] = ["Weak", "var(--warning)"];
  else if (entropy < 60) [label, color] = ["Fair", "var(--warning)"];
  else if (entropy < 100) [label, color] = ["Strong", "var(--success)"];
  else [label, color] = ["Very strong", "var(--success)"];
  const secs = Math.pow(2, entropy) / 2 / 1e10;
  const tips: string[] = [];
  if (L < 12) tips.push("Use at least 12 characters (16+ ideal)");
  if (!/[A-Z]/.test(p)) tips.push("Add uppercase letters");
  if (!/\d/.test(p)) tips.push("Add numbers");
  if (!/[^A-Za-z0-9]/.test(p)) tips.push("Add symbols");
  if (/(.)\1{2,}/.test(p)) tips.push("Avoid repeated characters");
  else if (effective < L) tips.push("Avoid repeating words or patterns");
  return { entropy, pct, label, color, length: L, pool: ps, time: fmtCrackTime(secs), tips };
}

/* ------------------------------------------------------------------ PIN */

const WEAK_PINS = ["0000", "1111", "2222", "3333", "4444", "5555", "6666", "7777", "8888", "9999", "1234", "4321", "1212", "1004", "2000", "6969", "1313", "2001", "1010", "0001"];

/**
 * Common or patterned PINs: the most-used 4-digit PINs, one digit repeated
 * (0000, 666666), a block repeated (1212, 123123, 12341234) and straight
 * ascending or descending runs of any length (1234, 123456, 9876).
 */
export function isWeakPin(pin: string): boolean {
  if (WEAK_PINS.indexOf(pin) >= 0) return true;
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
