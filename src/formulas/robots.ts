// robots.txt builder. Output follows RFC 9309 (the Robots Exclusion
// Protocol): groups of User-agent lines followed by Allow/Disallow rules,
// with Sitemap lines on their own. Crawl-delay is not part of the RFC; some
// crawlers read it and Google ignores it.

export type RobotsPolicy = "allow" | "disallow" | "custom";

export type RobotsGroup = {
  /** User-agent token, e.g. "*" or "Googlebot". */
  agent: string;
  policy: RobotsPolicy;
  /** One path per line (custom policy only). */
  allow: string;
  disallow: string;
  /** Seconds; "" for none. */
  crawlDelay: string;
};

export type RobotsInput = { groups: RobotsGroup[]; sitemaps: string };

export type RobotsResult = { text: string; errors: string[]; notes: string[] };

/**
 * Well-known crawler tokens. Matching is case-insensitive, so the spelling
 * here is only for readability. Check an operator's own documentation for
 * the current token before relying on it.
 */
export const COMMON_BOTS: { token: string; who: string }[] = [
  { token: "Googlebot", who: "Google Search" },
  { token: "Googlebot-Image", who: "Google Images" },
  { token: "Googlebot-News", who: "Google News" },
  { token: "Google-Extended", who: "Google AI training control" },
  { token: "Bingbot", who: "Microsoft Bing" },
  { token: "DuckDuckBot", who: "DuckDuckGo" },
  { token: "YandexBot", who: "Yandex" },
  { token: "Baiduspider", who: "Baidu" },
  { token: "Applebot", who: "Apple" },
  { token: "GPTBot", who: "OpenAI" },
  { token: "ChatGPT-User", who: "OpenAI (user requests)" },
  { token: "ClaudeBot", who: "Anthropic" },
  { token: "CCBot", who: "Common Crawl" },
  { token: "PerplexityBot", who: "Perplexity" },
  { token: "AhrefsBot", who: "Ahrefs" },
  { token: "SemrushBot", who: "Semrush" },
  { token: "facebookexternalhit", who: "Facebook link previews" },
  { token: "Twitterbot", who: "X (Twitter) link previews" },
  { token: "LinkedInBot", who: "LinkedIn link previews" },
];

const lines = (s: string) =>
  s
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** A rule path: must start with "/". "*" and "$" are allowed as wildcards. */
export const validPath = (p: string) => p.startsWith("/") && !/\s/.test(p);

/** An absolute http(s) URL. */
export function absoluteUrl(u: string): boolean {
  if (/\s/.test(u)) return false;
  try {
    const x = new URL(u);
    return (x.protocol === "http:" || x.protocol === "https:") && !!x.hostname;
  } catch {
    return false;
  }
}

/** RFC 9309 2.2: product-token = identifier / "*", identifier = letters, "-" and "_". */
export const rfcAgent = (a: string) => a === "*" || /^[A-Za-z_-]+$/.test(a);

/**
 * Accepted tokens: RFC tokens, plus real crawler names with digits or "."
 * (such as MJ12bot), which get a note because standard parsers read them only
 * up to the first such character.
 */
const validAgent = (a: string) => rfcAgent(a) || /^[A-Za-z0-9_.-]+$/.test(a);

export function buildRobots(input: RobotsInput): RobotsResult {
  const errors: string[] = [];
  const notes: string[] = [];
  const blocks: string[] = [];
  const seen = new Set<string>();

  input.groups.forEach((g, gi) => {
    const label = `Group ${gi + 1}`;
    const agent = g.agent.trim();
    if (!agent) {
      errors.push(`${label}: enter a user-agent.`);
      return;
    }
    if (!validAgent(agent)) {
      errors.push(`${label}: "${agent}" is not a valid user-agent token. Use "*" on its own, or a crawler name made of letters, "-" and "_" (RFC 9309).`);
      return;
    }
    if (!rfcAgent(agent)) {
      const cut = agent.match(/^[A-Za-z_-]*/)![0];
      notes.push(`"${agent}": RFC 9309 tokens contain only letters, "-" and "_". Parsers that follow it, such as Google's, read this one as "${cut}"${cut ? "" : " (nothing)"}, so check the crawler's own documentation.`);
    }
    const key = agent.toLowerCase();
    if (seen.has(key)) notes.push(`"${agent}" appears in more than one group. Crawlers combine the rules, but one group per user-agent is easier to read.`);
    seen.add(key);

    const out = [`User-agent: ${agent}`];
    if (g.policy === "allow") out.push("Disallow:");
    else if (g.policy === "disallow") out.push("Disallow: /");
    else {
      const allow = lines(g.allow),
        disallow = lines(g.disallow);
      for (const p of [...allow, ...disallow])
        if (!validPath(p)) errors.push(`${label}: "${p}" must start with "/" (for example /private/ or /*.pdf$).`);
      const okAllow = allow.filter(validPath),
        okDisallow = disallow.filter(validPath);
      okAllow.forEach((p) => out.push(`Allow: ${p}`));
      okDisallow.forEach((p) => out.push(`Disallow: ${p}`));
      // A group needs at least one rule; an empty Disallow allows everything.
      if (!okAllow.length && !okDisallow.length) out.push("Disallow:");
    }

    const cd = g.crawlDelay.trim();
    if (cd) {
      const n = Number(cd);
      if (!/^\d+(\.\d+)?$/.test(cd) || !isFinite(n)) errors.push(`${label}: crawl-delay must be a number of seconds, such as 5.`);
      else if (n > 0) {
        out.push(`Crawl-delay: ${cd}`);
        if (key === "googlebot" || key.startsWith("googlebot-") || key === "*") notes.push("Google ignores Crawl-delay. Bing and some other crawlers read it.");
      }
    }
    blocks.push(out.join("\n"));
  });

  const maps = lines(input.sitemaps);
  for (const m of maps) if (!absoluteUrl(m)) errors.push(`Sitemap "${m}" must be a full URL starting with http:// or https://.`);
  const okMaps = maps.filter(absoluteUrl);
  if (okMaps.length) blocks.push(okMaps.map((m) => `Sitemap: ${m}`).join("\n"));

  if (!input.groups.length) notes.push("No user-agent groups: with no rules, every crawler may fetch everything.");
  return { text: blocks.length ? blocks.join("\n\n") + "\n" : "", errors, notes: [...new Set(notes)] };
}
