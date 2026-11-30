#!/usr/bin/env node
/**
 * Device screenshots of the running dev server, using the locally installed
 * Chrome (puppeteer-core downloads no browser).
 *
 *   node tools/dev/screens.mjs <outDir> [path ...]
 *   SCREENS_DEVICES=phone,tablet node tools/dev/screens.mjs shots / /financial/loan-calculator
 *
 * Saves <outDir>/<device>-<slug>.png (full page) and -fold.png (first screen).
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => fs.existsSync(p));
const BASE = process.env.SCREENS_BASE || "http://localhost:3000";
const DEVICES = {
  phone: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  android: { width: 412, height: 915, deviceScaleFactor: 2.6, isMobile: true, hasTouch: true },
  small: { width: 360, height: 740, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  tablet: { width: 820, height: 1180, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  desktop: { width: 1366, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
};
const UA_MOBILE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

const [outDir = "shots", ...paths] = process.argv.slice(2);
const pages = paths.length ? paths : ["/"];
const devices = (process.env.SCREENS_DEVICES || "phone").split(",");
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
try {
  for (const d of devices) {
    const page = await browser.newPage();
    await page.setViewport(DEVICES[d]);
    if (DEVICES[d].isMobile) await page.setUserAgent(UA_MOBILE);
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: "load", timeout: 120000 });
      await new Promise((r) => setTimeout(r, 1200));
      const slug = p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "_");
      const overflow = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll("body *")]
          .filter((e) => e.getBoundingClientRect().right > w + 1 && getComputedStyle(e).position !== "fixed")
          .slice(0, 5)
          .map((e) => `${e.tagName.toLowerCase()}.${[...e.classList].join(".")} right=${Math.round(e.getBoundingClientRect().right)}`);
        return { scrollWidth: document.documentElement.scrollWidth, clientWidth: w, wide };
      });
      await page.screenshot({ path: path.join(outDir, `${d}-${slug}-fold.png`) });
      await page.screenshot({ path: path.join(outDir, `${d}-${slug}.png`), fullPage: true });
      console.log(`${d} ${p}: scrollWidth ${overflow.scrollWidth} / viewport ${overflow.clientWidth}${overflow.wide.length ? "  OVERFLOW: " + overflow.wide.join(", ") : ""}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
