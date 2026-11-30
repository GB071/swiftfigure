// Word lists and pickers for the random generators, ported unchanged from the
// static pages. Each function draws random numbers in the same order as the
// old script (crypto.getRandomValues for picks, Math.random where the old page
// used it), which lets the parity tests seed both and compare output exactly.

/** Uniform-ish pick using one crypto random 32-bit value (modulo, as before). */
export function pick<T>(arr: readonly T[]): T {
  const b = new Uint32Array(1);
  crypto.getRandomValues(b);
  return arr[b[0] % arr.length];
}

/* --------------------------------------------------------- Business names */

export const NAME_SUFFIXES: Record<string, string[]> = {
  tech: ["ly", "io", "ify", "base", "hub", "flow", "stack", "grid", "sync", "byte", "wave", "lab", "works", "kit", "tap", "dot", "core", "engine", "box", "beam"],
  finance: ["capital", "partners", "vest", "fund", "wealth", "bridge", "crest", "peak", "street", "finance", "equity", "trust", "ledger", "pay", "bank", "holdings"],
  health: ["life", "well", "vital", "fit", "bloom", "flow", "care", "plus", "glow", "pulse", "beat", "rise", "green", "pure", "zen", "mind"],
  creative: ["studio", "collective", "works", "lab", "co", "design", "craft", "atelier", "project", "workshop", "press", "room", "house", "space", "&Co."],
  generic: ["co", "group", "hub", "plus", "works", "&Co.", "Inc", "partners", "&Sons", "collective"],
};
const NAME_PREFIXES = ["Get", "My", "The", "Go", "Try", "Best", "Smart", "Quick", "Easy", "Pro", "Real", "Hello", "New"];
const NAME_ADJ = ["Bright", "Bold", "Pure", "Swift", "Clear", "Prime", "Modern", "Sharp", "Apex", "Nova", "Lumen", "Vivid"];

/**
 * 20 distinct name ideas. Pattern 3 capitalises the first letter of one
 * random suffix and appends the rest of a second, independent pick; that
 * mismatch is in the old page and kept.
 */
export function businessNames(keyword: string, industry: string): string[] {
  let kw = keyword.trim();
  if (!kw) kw = "Brand";
  const sufs = NAME_SUFFIXES[industry];
  const cap = kw[0].toUpperCase() + kw.slice(1);
  const ideas = new Set<string>();
  while (ideas.size < 20) {
    const pattern = Math.floor(Math.random() * 6);
    let n: string;
    if (pattern === 0) n = cap + pick(sufs);
    else if (pattern === 1) n = pick(NAME_PREFIXES) + cap;
    else if (pattern === 2) n = pick(NAME_ADJ) + cap;
    else if (pattern === 3) n = cap + " " + pick(sufs)[0].toUpperCase() + pick(sufs).slice(1);
    else if (pattern === 4) n = cap.toLowerCase() + pick(sufs);
    else n = pick(NAME_ADJ) + cap + pick(["ly", "io", "hub", "co"]);
    ideas.add(n);
  }
  return Array.from(ideas);
}

/* ------------------------------------------------------- Count validation */

/** Most items any generator makes at once. */
export const MAX_ITEMS = 1000;

/**
 * Why a "how many" field cannot be used, or null when it can: it must be a
 * whole number from 1 to `max`. `noun` is plural ("names", "PINs").
 */
export function countProblem(raw: string, noun: string, max = MAX_ITEMS): string | null {
  const v = raw.trim() === "" ? NaN : +raw;
  if (!Number.isInteger(v) || v < 1) return `How many ${noun}? Enter a whole number of 1 or more.`;
  if (v > max) return `You can generate up to ${max.toLocaleString("en-US")} ${noun} at a time.`;
  return null;
}

/* ------------------------------------------------------------ Person names */

const MALE = ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Christopher", "Daniel", "Matthew", "Anthony", "Donald", "Mark", "Paul", "Steven", "Andrew", "Kenneth", "George", "Joshua", "Kevin", "Brian", "Edward", "Ronald", "Timothy", "Jason", "Jeffrey", "Ryan", "Jacob", "Gary", "Nicholas", "Eric", "Stephen", "Jonathan", "Larry", "Justin", "Scott", "Frank", "Brandon", "Raymond", "Gregory", "Samuel", "Patrick", "Alexander", "Jack", "Dennis", "Jerry", "Tyler"];
const FEMALE = ["Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen", "Lisa", "Nancy", "Betty", "Margaret", "Sandra", "Ashley", "Kimberly", "Emily", "Donna", "Michelle", "Carol", "Amanda", "Dorothy", "Melissa", "Deborah", "Stephanie", "Rebecca", "Sharon", "Laura", "Cynthia", "Amy", "Kathleen", "Angela", "Shirley", "Brenda", "Emma", "Anna", "Pamela", "Nicole", "Samantha", "Katherine", "Christine", "Helen", "Debra", "Rachel", "Carolyn", "Janet", "Maria", "Catherine", "Olivia"];
const LAST = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts", "Patel", "Khan", "Singh", "Kim", "Chen", "Park"];

function fmtPerson(f: string, l: string, style: string): string {
  if (style === "lf") return l + ", " + f;
  if (style === "initial") return f[0] + ". " + l;
  return f + " " + l;
}

/** `count` is the raw field value; the page validates it with countProblem first. */
export function randomNames(gender: string, count: string, style: string): string {
  const n = +count;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const pool = gender === "m" ? MALE : gender === "f" ? FEMALE : Math.random() < 0.5 ? MALE : FEMALE;
    out.push(fmtPerson(pick(pool), pick(LAST), style));
  }
  return out.join("\n");
}

/* ------------------------------------------------------------------ Quotes */

export const QUOTES: [string, string][] = [
  ["The only way to do great work is to love what you do.", "Steve Jobs"],
  ["In the middle of difficulty lies opportunity.", "Albert Einstein"],
  ["Success is not final, failure is not fatal: it is the courage to continue that counts.", "Winston Churchill"],
  ["Be the change you wish to see in the world.", "Mahatma Gandhi"],
  ["The best way to predict the future is to invent it.", "Alan Kay"],
  ["Simplicity is the ultimate sophistication.", "Leonardo da Vinci"],
  ["Whether you think you can or you think you can't, you're right.", "Henry Ford"],
  ["The journey of a thousand miles begins with one step.", "Lao Tzu"],
  ["Do what you can, with what you have, where you are.", "Theodore Roosevelt"],
  ["Life is what happens when you're busy making other plans.", "John Lennon"],
  ["I have not failed. I've just found 10,000 ways that won't work.", "Thomas Edison"],
  ["It always seems impossible until it's done.", "Nelson Mandela"],
  ["The only impossible journey is the one you never begin.", "Anthony Robbins"],
  ["Do one thing every day that scares you.", "Eleanor Roosevelt"],
  ["What we think, we become.", "Buddha"],
  ["Stay hungry, stay foolish.", "Steve Jobs"],
  ["Quality is not an act, it is a habit.", "Aristotle"],
  ["Genius is one percent inspiration and ninety-nine percent perspiration.", "Thomas Edison"],
  ["Everything you can imagine is real.", "Pablo Picasso"],
  ["Don't cry because it's over, smile because it happened.", "Dr. Seuss"],
  ["Be yourself; everyone else is already taken.", "Oscar Wilde"],
  ["Action is the foundational key to all success.", "Pablo Picasso"],
  ["Innovation distinguishes between a leader and a follower.", "Steve Jobs"],
  ["If you want to lift yourself up, lift up someone else.", "Booker T. Washington"],
  ["The future belongs to those who believe in the beauty of their dreams.", "Eleanor Roosevelt"],
];

/** Copy text for a quote, as the old page built it. */
export const quoteText = (q: [string, string]) => '"' + q[0] + '" - ' + q[1];

/* --------------------------------------------------------- Decision maker */

/** Non-empty trimmed lines. */
export const decisionOptions = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
