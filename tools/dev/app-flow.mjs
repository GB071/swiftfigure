// Smoke test of the phone app shell against a running server: star a tool,
// scroll, search from the tab bar, open Saved. Screenshots each step and
// fails on page errors or failed requests.
//   node tools/dev/serve-out.mjs 4000 &   (after npm run build)
//   node tools/dev/app-flow.mjs <outDir>
import puppeteer from "puppeteer-core";
const OUT = process.argv[2] || "shots";
const BASE = process.env.SCREENS_BASE || "http://localhost:4000";
const b = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("response", (r) => r.status() >= 400 && errors.push(r.status() + " " + r.url()));

await p.goto(`${BASE}/financial/mortgage-calculator`, { waitUntil: "load" });
await wait(800);
await p.tap(".app-bar-actions .app-bar-btn"); // star
await wait(400);
await p.screenshot({ path: `${OUT}/flow-1-starred.png` });
await p.evaluate(() => window.scrollTo(0, 700));
await wait(600);
await p.screenshot({ path: `${OUT}/flow-2-scrolled.png` });
await p.tap('.app-bar-btn[aria-label="Search"]'); // search icon in the top bar
await wait(900);
await p.keyboard.type("percent");
await wait(500);
await p.screenshot({ path: `${OUT}/flow-3-search.png` });
await p.keyboard.press("Escape");
await wait(300);
await p.tap('.bottom-nav a[href="/saved"]');
await wait(1500);
await p.screenshot({ path: `${OUT}/flow-4-saved.png` });
console.log("url:", p.url(), "errors:", errors.length ? errors : "none");
await b.close();
if (errors.length) process.exit(1);
