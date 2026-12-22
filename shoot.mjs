import { chromium } from "playwright";
import fs from "fs";
const S = {
  rift: { o: "https://riftcompare.com", p: { home: "/", browse: "/browse", sealed: "/sealed", card: ["/browse", "^/card/[^/]+$"], product: ["/sealed", "^/sealed/[^/]+$"], sets: "/sets", movers: "/movers", stores: "/stores", guides: "/blog" } },
  dex: { o: "https://dexcompare.io", p: { home: "/us", sealed: "/us/sealed", product: ["/us/sealed", "^/us/p/[^/]+$"], sets: "/us/sets", set: ["/us/sets", "^/us/sets/[^/]+$"], deals: "/us/deals", stores: "/us/stores", guides: "/guides" } },
  mtg: { o: "https://mtgcompare.app", p: { home: "/us", sealed: "/us/sealed", product: ["/us/sealed", "^/us/p/[^/]+$"], sets: "/us/sets", set: ["/us/sets", "^/us/sets/[^/]+$"], deals: "/us/deals", cards: "/card-prices", guides: "/guides" } },
  tcgp: { o: "https://tcgprices.app", p: { home: "/", sealed: "/sealed", product: ["/sealed", "^/card/[^/]+$"], game: "/games/pokemon", list: "/sealed/booster-box", search: "/search?q=booster+box", singles: "/singles", stores: "/stores", guides: "/blog" } },
};
const [key, vp, origin] = process.argv.slice(2), site = S[key];
const o = origin || site.o, dir = "out"; fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch();
const VP = { m: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" }, d: { viewport: { width: 1440, height: 900 } } };
const resolved = {}, log = {};
const only = (process.env.PAGES || "").split(",").filter(Boolean);
async function open(theme) {
  const ctx = await b.newContext({ ...VP[vp], locale: "en-US", timezoneId: "America/New_York" });
  await ctx.route(/_vercel\/(insights|speed-insights)\/|google-analytics\.com|googletagmanager|\/api\/(track|beacon|click|view|demand)/, (r) => r.abort());
  if (theme === "light") await ctx.addInitScript(() => { try { localStorage.setItem("theme", "light"); document.cookie = "theme=light;path=/"; } catch {} });
  return [ctx, await ctx.newPage()];
}
for (const [name, spec] of Object.entries(site.p)) {
  if (only.length && !only.includes(name)) continue;
  const [ctx, page] = await open(); const r = (log[name] = { errors: [] });
  try {
    let path = typeof spec === "string" ? spec : resolved[name];
    if (!path) {
      await page.goto(o + spec[0], { waitUntil: "domcontentloaded", timeout: 60000 });
      path = await page.evaluate((re) => { const x = new RegExp(re); for (const a of document.querySelectorAll("main a[href]")) { const u = new URL(a.href); if (u.origin === location.origin && x.test(u.pathname)) return u.pathname; } }, spec[1]);
      if (!path) throw new Error("no link"); 
    }
    page.on("pageerror", (e) => r.errors.push(String(e).slice(0, 300)));
    page.on("console", (m) => m.type() === "error" && r.errors.push(m.text().slice(0, 200)));
    const res = await page.goto(o + path, { waitUntil: "load", timeout: 60000 }); r.path = path; r.status = res.status();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${dir}/${name}-${vp}-1.jpg`, type: "jpeg", quality: 72 });
    const q = await page.evaluate(async () => { const H = Math.min(document.documentElement.scrollHeight, 14000); for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise((k) => setTimeout(k, 80)); } scrollTo(0, 0); await new Promise((k) => setTimeout(k, 600));
      return { h: document.documentElement.scrollHeight, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.offsetWidth).map((i) => i.src.slice(0, 140)), sections: [...document.querySelectorAll("h1,h2")].filter((e) => e.offsetWidth).map((e) => Math.round(e.getBoundingClientRect().y) + " " + e.tagName + " " + e.textContent.trim().slice(0, 60)) }; });
    Object.assign(r, q);
    const W = VP[vp].viewport.width;
    await page.screenshot({ path: `${dir}/${name}-${vp}-full.jpg`, type: "jpeg", quality: 60, fullPage: true, scale: "css", clip: { x: 0, y: 0, width: W, height: Math.min(q.h, 7000) } });
    r.clean = await page.evaluate(() => { const h = document.querySelector("h1"), b = document.querySelector("#best-phone"); return { h1: h && h.textContent.trim().slice(0, 80), h1bg: h && getComputedStyle(h).webkitTextFillColor + " " + getComputedStyle(h).color, best: b && b.innerText.slice(0, 200), links: b && [...b.querySelectorAll("a")].map((a) => a.textContent.trim().slice(0, 30) + " " + a.href.slice(0, 90) + " " + Math.round(a.getBoundingClientRect().y) + " h" + Math.round(a.getBoundingClientRect().height)) }; });
    if (name === "home") {
      if (vp === "m") {
        const btn = page.locator('header button[aria-expanded], header button[aria-haspopup], header button[aria-label*="menu" i], header summary').filter({ visible: true });
        r.headerButtons = await btn.evaluateAll((x) => x.map((e) => e.outerHTML.slice(0, 200)));
        const menu = page.locator('header button:visible, header summary:visible').filter({ has: page.locator('svg') });
        const at = await menu.evaluateAll((x) => { let best = -1, bx = -1; x.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.y < 62 && r.width > 20 && r.right <= innerWidth + 1 && r.x > bx && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("button,summary") === e) { bx = r.x; best = i; } }); return best; });
        const pick = menu.nth(Math.max(at, 0)); r.menuBtn = await pick.evaluate((e) => e.outerHTML.slice(0, 200));;
        if (at >= 0) { await pick.click(); await page.waitForTimeout(900); await page.screenshot({ path: `${dir}/menu-${vp}-1.jpg`, type: "jpeg", quality: 75 });
          r.groups = await page.evaluate(() => [...document.querySelectorAll("dialog[open] summary, dialog[open] button[aria-expanded], [role=dialog] button[aria-expanded]")].filter((e) => e.offsetWidth).map((e) => e.textContent.trim().slice(0, 30)));
          const g = page.locator("dialog[open] summary, dialog[open] button[aria-expanded], [role=dialog] button[aria-expanded]").filter({ visible: true }).last(); if (await g.count()) { await g.click({ timeout: 3000 }).catch((e) => r.errors.push("group " + String(e).slice(0, 80))); await page.waitForTimeout(400); }
          await page.evaluate(() => { const e = [...document.querySelectorAll("dialog[open],dialog[open] *,[role=dialog],[role=dialog] *,header *,nav *")].filter((x) => x.scrollHeight > x.clientHeight + 60 && /auto|scroll/.test(getComputedStyle(x).overflowY)).sort((a, c) => c.clientHeight - a.clientHeight)[0]; if (e) e.scrollTop = 700; }); await page.waitForTimeout(300);
          await page.screenshot({ path: `${dir}/menu-${vp}-2.jpg`, type: "jpeg", quality: 75 }); }
      } else {
        const t = page.locator('header nav button[aria-expanded], header button[aria-expanded], header button[aria-haspopup]').filter({ visible: true });
        r.headerButtons = await t.evaluateAll((x) => x.map((e) => e.outerHTML.slice(0, 200)));
        for (let i = 0; i < Math.min(await t.count(), 7); i++) { try { await t.nth(i).click({ timeout: 3000 }); await page.waitForTimeout(500); await page.screenshot({ path: `${dir}/menu-${vp}-${i}.jpg`, type: "jpeg", quality: 72 }); await page.keyboard.press("Escape"); await page.waitForTimeout(200); await page.mouse.move(700, 880); await page.mouse.click(5, 890).catch(() => {}); } catch (e) { r.errors.push("menu " + i + " " + String(e).slice(0, 80)); } }
      }
    }
  } catch (e) { r.fail = String(e).slice(0, 300); }
  await ctx.close();
}
fs.writeFileSync(`${dir}/log-${vp}.json`, JSON.stringify(log, null, 1));
await b.close();
