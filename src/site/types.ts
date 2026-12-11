export type CategoryId =
  | "financial"
  | "health"
  | "math"
  | "business"
  | "developer"
  | "security"
  | "text"
  | "seo"
  | "time"
  | "generators"
  | "productivity"
  | "image"
  // Own pages, not on the homepage grid (2026-12-11).
  | "construction"
  | "conversion"
  | "physics"
  | "energy"
  | "everyday";

export type CardColor = "" | "blue" | "orange" | "purple" | "pink";

/** One tool, as listed in the registry (src/site/tools.ts). */
export type Tool = {
  /** "<category>/<slug>", which is also the URL path without the leading slash. */
  id: string;
  category: CategoryId;
  /** Full display name, used in schema, breadcrumbs and the sidebar. */
  name: string;
  /** Short title for related-calculator cards. */
  short: string;
  /** One-line description for homepage cards and search. */
  desc: string;
  icon: string;
  color: CardColor | string;
  /**
   * Set when the tool sends what the visitor enters to a server (none do
   * on 2026-12-11). tests/browser-claims.test.ts then fails while its page,
   * card or category text still promises it runs in the browser or that
   * nothing is uploaded. Update the privacy policy in the same change.
   */
  usesServer?: true;
};

export type HomeSection = {
  id: string;
  pill: string;
  title: string;
  subtitle: string;
  /** Tool ids in display order. */
  tools: string[];
};

/**
 * Article body blocks. Strings may contain inline HTML (<strong>, <em>, <a>,
 * <sup>, <sub>, <br>); escape literal < and >.
 */
export type Block =
  | string
  | { p: string }
  | { lead: string }
  | { h2: string; id: string; toc?: string }
  | { h3: string }
  | { takeaways: string[]; title?: string }
  | { callout: string; warn?: boolean }
  | { formula: string; where?: string[] }
  | { ul: string[] }
  | { ol: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][]; num?: number[]; note?: string } }
  /** Raw HTML. Only for legacy content awaiting conversion to blocks. */
  | { html: string };

export type SidebarBox = { title: string; links: string[] };

/** Official sources behind a page's rates or rules, shown after the article. */
export type Sources = {
  note: string;
  links: readonly { label: string; publisher: string; url: string }[];
  /** Set to false when some links are research papers or reference works
   * rather than government or official bodies: the badge then says
   * "sources", not "official sources". */
  official?: false;
  /** When the figures were checked and when they must be checked again.
   * tests/rates-review.test.ts warns 30 days before `by` and fails after it.
   * Refresh calendar: docs/project/rate-calendar.md. */
  review: {
    /** ISO date the figures were last checked against the sources. */
    checked: string;
    /** ISO date by which they must be checked again: the end of the tax
     * year or price-cap period, or a year after `checked` for rules that
     * have no fixed period. */
    by: string;
    /** For pages whose maths uses dated rates: what they are, shown under
     * the calculator ("Uses <rates>. Checked <date>."). */
    rates?: string;
    /** Tax years the rates are for ("2026", "2026/27"). Fills "{year}" in the
     * page's title, description, heading and intro (src/site/years.ts).
     * Two during a changeover, then one again. Each must appear in `rates`. */
    years?: readonly string[];
  };
};

export type ToolContent = {
  h1: string;
  /** One-line description under the h1. */
  intro: string;
  /** Without the brand; the brand is appended when it fits in 65 characters. */
  title: string;
  ogTitle?: string;
  /** 110-165 characters. */
  description: string;
  keywords: string;
  features?: string;
  schemaDescription?: string;
  appCategory: string;
  howto?: { name: string; text: string }[];
  body: Block[];
  /** Shown as a "Sources" section after the article; keep the data in src/formulas/. */
  sources?: Sources;
  faq: { q: string; a: string }[];
  /** Tool ids. */
  related: string[];
  sidebar?: SidebarBox[];
  /** Set while a page's article still needs rewriting; shown nowhere. */
  rewrite?: string;
};
