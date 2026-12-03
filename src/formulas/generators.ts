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
 * 20 distinct name ideas. (Pattern 3, keyword plus a capitalized suffix as a
 * second word, used to splice two different suffixes into non-words such as
 * "Nova Gtack" on the old page; fixed 2026-12-01.)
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
    else if (pattern === 3) {
      const s = pick(sufs);
      n = cap + " " + s[0].toUpperCase() + s.slice(1);
    }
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
const LAST = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts", "Kim", "Chen", "Park"];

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

/**
 * Quotations whose wording and attribution are documented in the original
 * work or speech, or confirmed by Quote Investigator (QI). Rebuilt 2026-12-01:
 * the old list had misattributed lines (e.g. "Be yourself; everyone else is
 * already taken" is not Wilde's, "Success is not final..." is not
 * Churchill's). Add a quote only with a source like the ones below.
 * Line breaks in verse are shown as " / ".
 */
export const QUOTES: [string, string][] = [
  // Stanford commencement address, 12 June 2005.
  ["The only way to do great work is to love what you do.", "Steve Jobs"],
  // Said at a Xerox PARC meeting in 1971; QI, "We Cannot Predict the Future, But We Can Invent It" (2012).
  ["The best way to predict the future is to invent it.", "Alan Kay"],
  // Spoken about 1903, printed in Harper's Monthly, September 1932; QI and Wikiquote (sourced).
  ["Genius is one per cent inspiration, ninety-nine per cent perspiration.", "Thomas Edison"],
  // Inaugural address, 20 January 1961.
  ["Ask not what your country can do for you - ask what you can do for your country.", "John F. Kennedy"],
  // First inaugural address, 4 March 1933.
  ["The only thing we have to fear is fear itself.", "Franklin D. Roosevelt"],
  // Strength to Love (1963), sermon "Loving Your Enemies".
  ["Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.", "Martin Luther King Jr."],
  // The Fellowship of the Ring (1954), Book I, ch. 10, verse "All that is gold does not glitter".
  ["Not all those who wander are lost.", "J.R.R. Tolkien"],
  // The Fellowship of the Ring (1954), Book I, ch. 2 (Gandalf).
  ["All we have to decide is what to do with the time that is given us.", "J.R.R. Tolkien"],
  // Interview by G. S. Viereck, The Saturday Evening Post, 26 October 1929; QI 2013/01/01.
  ["Imagination is more important than knowledge.", "Albert Einstein"],
  // Letter to his son Eduard, 5 February 1930, tr. in W. Isaacson, Einstein (2007), p. 367; QI 2015/06/28.
  ["Life is like riding a bicycle. To keep your balance, you must keep moving.", "Albert Einstein"],
  // Quoted by William Miller, "Death of a Genius", LIFE, 2 May 1955.
  ["The important thing is not to stop questioning. Curiosity has its own reason for existing.", "Albert Einstein"],
  // Hamlet, Act 1, Scene 3 (Polonius).
  ["This above all: to thine own self be true.", "William Shakespeare"],
  // Measure for Measure, Act 1, Scene 4 (Lucio).
  ["Our doubts are traitors, / And make us lose the good we oft might win / By fearing to attempt.", "William Shakespeare"],
  // Poem 254 (Johnson numbering), about 1861.
  ['"Hope" is the thing with feathers / That perches in the soul.', "Emily Dickinson"],
  // "The Road Not Taken", Mountain Interval (1916).
  ["Two roads diverged in a wood, and I - / I took the one less traveled by, / And that has made all the difference.", "Robert Frost"],
  // "Stopping by Woods on a Snowy Evening", New Hampshire (1923).
  ["The woods are lovely, dark and deep, / But I have promises to keep, / And miles to go before I sleep.", "Robert Frost"],
  // "Invictus" (1875).
  ["I am the master of my fate, / I am the captain of my soul.", "William Ernest Henley"],
  // Harry Potter and the Philosopher's Stone (1997), ch. 12 (Dumbledore).
  ["It does not do to dwell on dreams and forget to live, remember that.", "J.K. Rowling"],
  // Speech at the Lord Mayor's Luncheon, Mansion House, 10 November 1942.
  ["Now this is not the end. It is not even the beginning of the end. But it is, perhaps, the end of the beginning.", "Winston Churchill"],
  // Letter to Robert Hooke, 5 February 1675/6 (spelling modernized).
  ["If I have seen further it is by standing on the shoulders of Giants.", "Isaac Newton"],
  // Poor Richard's Almanack, 1737.
  ["Well done is better than well said.", "Benjamin Franklin"],
  // Poor Richard's Almanack, 1748.
  ["Lost time is never found again.", "Benjamin Franklin"],
  // Letter to his son, 10 March 1746 (Letters to His Son, 1774).
  ["Whatever is worth doing at all, is worth doing well.", "Lord Chesterfield"],
  // "Rita Hayworth and Shawshank Redemption", Different Seasons (1982), Andy's letter.
  ["Remember that hope is a good thing, Red, maybe the best of things, and no good thing ever dies.", "Stephen King"],
  // "Citizenship in a Republic", speech at the Sorbonne, Paris, 23 April 1910.
  ["It is not the critic who counts; not the man who points out how the strong man stumbles, or where the doer of deeds could have done them better.", "Theodore Roosevelt"],
  // "The Summer Day", House of Light (1990).
  ["Tell me, what is it you plan to do / with your one wild and precious life?", "Mary Oliver"],
  // Long Walk to Freedom (1994).
  ["I learned that courage was not the absence of fear, but the triumph over it.", "Nelson Mandela"],
  // The Open Door (1957); QI 2014/11/21 (Keller wrote it; often shortened).
  ["Life is either a daring adventure, or nothing.", "Helen Keller"],
  // Cosmos (1980), episode 12, "Encyclopaedia Galactica".
  ["Extraordinary claims require extraordinary evidence.", "Carl Sagan"],
  // Plato, Apology 38a (Jowett translation).
  ["The unexamined life is not worth living.", "Socrates"],
  // Discourse on the Method (1637), Part IV: "je pense, donc je suis".
  ["I think, therefore I am.", "Rene Descartes"],
  // A Room of One's Own (1929), ch. 1.
  ["One cannot think well, love well, sleep well, if one has not dined well.", "Virginia Woolf"],
  // "Still I Rise", And Still I Rise (1978).
  ["You may trod me in the very dirt / But still, like dust, I'll rise.", "Maya Angelou"],
];

/** A random quote other than `prev` (so "Next quote" never shows the same one twice in a row). */
export function nextQuote(prev: [string, string] | null): [string, string] {
  if (!prev) return pick(QUOTES);
  const others = QUOTES.filter((q) => q[0] !== prev[0]);
  return pick(others);
}

/** Copy text for a quote, as the old page built it. */
export const quoteText = (q: [string, string]) => '"' + q[0] + '" - ' + q[1];

/* --------------------------------------------------------- Decision maker */

/** Non-empty trimmed lines. */
export const decisionOptions = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

/* ------------------------------------------------- Fixed first examples */
// The generators open with these instead of a random batch, so the example is
// part of the page HTML: it shows at once on a slow phone and the page does
// not shift when scripts load. The Generate buttons still give random output.

const at = <T,>(arr: readonly T[], i: number): T => arr[i % arr.length];

/** Ten example names, alternating men's and women's first names. */
export function sampleNames(count = 10): string {
  const out: string[] = [];
  for (let i = 0; i < count; i++) out.push(fmtPerson(at(i % 2 ? FEMALE : MALE, i * 17 + 3), at(LAST, i * 29 + 5), "full"));
  return out.join("\n");
}

/** 20 example business names built with the same six patterns as businessNames. */
export function sampleBusinessNames(keyword: string, industry: string): string[] {
  const kw = keyword.trim() || "Brand";
  const sufs = NAME_SUFFIXES[industry] ?? NAME_SUFFIXES.generic;
  const cap = kw[0].toUpperCase() + kw.slice(1);
  const ideas = new Set<string>();
  for (let i = 0; ideas.size < 20 && i < 500; i++) {
    const s = at(sufs, i * 7 + 1);
    const pattern = i % 6;
    if (pattern === 0) ideas.add(cap + s);
    else if (pattern === 1) ideas.add(at(NAME_PREFIXES, i * 5) + cap);
    else if (pattern === 2) ideas.add(at(NAME_ADJ, i * 5 + 2) + cap);
    else if (pattern === 3) ideas.add(cap + " " + s[0].toUpperCase() + s.slice(1));
    else if (pattern === 4) ideas.add(cap.toLowerCase() + s);
    else ideas.add(at(NAME_ADJ, i * 3 + 1) + cap + at(["ly", "io", "hub", "co"], i));
  }
  return Array.from(ideas);
}
