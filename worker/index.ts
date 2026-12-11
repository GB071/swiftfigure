// The site's Cloudflare Worker. Pages are static files from out/ (see
// wrangler.jsonc); only /api/* runs this code. POST /api/contact checks the
// form, verifies Cloudflare Turnstile and emails the message to the owner.
// POST /api/vote and GET /api/votes are the helpful votes (worker/votes.ts),
// stored in the D1 database bound as DB.
//
// Secrets (Cloudflare dashboard > Worker > Settings > Variables and Secrets,
// or .dev.vars locally):
//   CONTACT_TO        inbox that receives the form; must be a verified
//                     Email Routing destination address
//   TURNSTILE_SECRET  Turnstile widget secret key

import { EmailMessage } from "cloudflare:email";
import { buildMime, contactMail, validateContact } from "./contact";
import { type D1Like, helpfulCount, isToolId, recordVote, validateVote } from "./votes";

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  CONTACT_EMAIL: { send(msg: EmailMessage): Promise<void> };
  CONTACT_TO?: string;
  TURNSTILE_SECRET?: string;
  DB?: D1Like;
}

const SITE_NAME = "SwiftFigure";
const FROM = "form@swiftfigure.com";
const ALLOWED_ORIGINS = ["https://swiftfigure.com", "http://localhost:8787", "http://127.0.0.1:8787"];
const MAX_BODY = 20_000;

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

async function turnstileOk(secret: string, token: string, ip: string | null): Promise<boolean> {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const data = (await r.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function contact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return json(403, { ok: false, error: "Not allowed." });
  if (!env.CONTACT_TO || !env.TURNSTILE_SECRET) return json(503, { ok: false, error: "The contact form is not set up yet." });

  const text = await request.text();
  if (text.length > MAX_BODY) return json(413, { ok: false, error: "That message is too long." });
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Hidden field people never see; bots fill it. Pretend it worked.
  if (typeof raw.website === "string" && raw.website.trim()) return json(200, { ok: true });

  const checked = validateContact(raw);
  if (!checked.ok) return json(400, { ok: false, error: checked.error });

  const token = typeof raw.token === "string" ? raw.token : "";
  if (!token || !(await turnstileOk(env.TURNSTILE_SECRET, token, request.headers.get("CF-Connecting-IP")))) {
    return json(400, { ok: false, error: "We could not confirm you are not a bot. Please try again." });
  }

  const mail = contactMail(checked.data, {
    from: FROM,
    to: env.CONTACT_TO,
    siteName: SITE_NAME,
    siteUrl: "https://swiftfigure.com",
    date: new Date(),
    messageId: `<${crypto.randomUUID()}@swiftfigure.com>`,
  });
  try {
    await env.CONTACT_EMAIL.send(new EmailMessage(FROM, env.CONTACT_TO, buildMime(mail)));
  } catch (e) {
    console.error("contact send failed", e);
    return json(502, { ok: false, error: "Your message could not be sent." });
  }
  return json(200, { ok: true });
}

async function vote(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed." });
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return json(403, { ok: false, error: "Not allowed." });
  if (!env.DB) return json(503, { ok: false, error: "Voting is not set up yet." });
  const text = await request.text();
  if (text.length > 500) return json(413, { ok: false, error: "Invalid request." });
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }
  const checked = validateVote(raw);
  if (!checked.ok) return json(400, { ok: false, error: checked.error });
  try {
    const r = await recordVote(env.DB, checked.data, request.headers.get("CF-Connecting-IP") || "", new Date());
    return json(200, { ok: true, helpful: r.helpful, counted: r.counted });
  } catch (e) {
    console.error("vote failed", e);
    return json(503, { ok: false, error: "Your vote could not be saved." });
  }
}

async function votes(request: Request, env: Env): Promise<Response> {
  if (request.method !== "GET") return json(405, { ok: false, error: "Method not allowed." });
  const tool = new URL(request.url).searchParams.get("tool") || "";
  if (!isToolId(tool)) return json(400, { ok: false, error: "Unknown tool." });
  if (!env.DB) return json(200, { ok: true, helpful: 0 });
  try {
    return json(200, { ok: true, helpful: await helpfulCount(env.DB, tool) });
  } catch (e) {
    console.error("votes read failed", e);
    return json(200, { ok: true, helpful: 0 });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return contact(request, env);
    if (pathname === "/api/vote") return vote(request, env);
    if (pathname === "/api/votes") return votes(request, env);
    if (pathname.startsWith("/api/")) return json(404, { ok: false, error: "Not found." });
    return env.ASSETS.fetch(request);
  },
};
