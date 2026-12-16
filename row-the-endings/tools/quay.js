/* The quay's (i) notes, in a browser, for one size per call:
 *   node tools/quay.js [w h grade chapter]       (default 390 844 6 5)
 *   node tools/quay.js --plant <name> [w h grade chapter]   runs the checks on a copy with a planted fault (must fail)
 *   node tools/quay.js --selftest [w h grade chapter]       runs every planted fault (each must fail)
 * Each card shows the chart's name, its chapter and its pennants; the description waits behind a round (i), a sibling of
 * the card's button, and opens in a small note at the card. Prints one line per check; exits 1 on a failure.
 * Needs require("playwright") with Chromium. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

const GAME = path.join(__dirname, "..");
const args = process.argv.slice(2);
let plant = "", self = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--plant") { plant = args[i + 1]; args.splice(i, 2); i--; } else if (args[i] === "--selftest") { self = true; args.splice(i, 1); i--; }
}
const [w = 390, h = 844, grade = 6, chapter = 5] = args.map(Number);

/* the planted faults: [file, text to find, text to put in its place] */
const PLANTS = {
  "sub-on-card": ["js/row.js", '"Chapter " + x.ch) + "</small>', '"Chapter " + x.ch) + " " + esc(x.sub || "") + "</small>'],
  "first-text": ["js/row.js", "var pop = qnNote(btn);\n    if (qn.open && qn.open !== btn)", "var pop = qnNote(qa(\".qs-i\")[0]);\n    if (qn.open && qn.open !== btn)"],
  "i-in-card": ["js/row.js", "    qa(\".qs-i\").forEach(function (btn) {\n", "    qa(\".qs-i\").forEach(function (btn) {\n      btn.parentNode.querySelector(\".qs\").appendChild(btn);\n"],
  "wide-note": ["css/row.css", "width: min(300px, calc(100% - 12px));", "width: 640px;"],
  "no-escape": ["js/row.js", "(e.key === \"Escape\" || e.key === \"Esc\") && qn.open", "false && qn.open"],
  "i-starts": ["js/row.js", "      btn.addEventListener(\"click\", function (e) {\n        e.stopPropagation();", "      btn.addEventListener(\"click\", function (e) {\n        pick(byId(btn.getAttribute(\"aria-controls\").slice(3)));"],
};

function plantCopy(name) {
  const p = PLANTS[name];
  if (!p) { throw new Error("no such planted fault: " + name); }
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "quay-plant-"));
  /* the whole site, as the page loads its neighbors' files; not the repository's history nor the music's recordings */
  const skip = /(^|[\\/])(node_modules|\.git)$|[\\/]case-detective[\\/]music$/;
  fs.cpSync(path.join(GAME, ".."), root, { recursive: true, filter: (s) => !skip.test(s) });
  const f = path.join(root, path.basename(GAME), p[0]), t = fs.readFileSync(f, "utf8");
  if (t.indexOf(p[1]) < 0) { throw new Error("planted fault " + name + ": text not found"); }
  fs.writeFileSync(f, t.replace(p[1], p[2]));
  return { root, game: path.join(root, path.basename(GAME)) };
}

async function run(gameDir, quiet) {
  const url = pathToFileURL(path.join(gameDir, "index.html")).href;
  const mouse = w >= 900;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: !mouse && w < 600, hasTouch: !mouse, reducedMotion: "reduce" });
  const seed = JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade, chapter }], last: "p1", sound: false, music: false, next: 2 });
  await ctx.addInitScript((s) => { try { if (!localStorage.getItem("latinGames.v1")) { localStorage.setItem("latinGames.v1", s); } } catch (e) { /* ignore */ } }, seed);
  const page = await ctx.newPage();
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message || e)));
  /* a copy of the site without Case Detective's folder (the players screens fall back to latin-common's) fails to load
     its files: those are named apart, not counted */
  const absent = [];
  page.on("requestfailed", (r) => { const u = r.url(); if (/\/case-detective\//.test(u)) { absent.push(u.replace(/^.*\/case-detective\//, "case-detective/")); } else { errors.push("failed: " + u); } });
  page.on("console", (m) => { if (m.type() === "error" && !/^Failed to load resource/.test(m.text())) { errors.push(m.text()); } });
  let fails = 0;
  const check = (name, ok, more) => { if (!ok) { fails++; } if (!quiet) { console.log((ok ? "ok   " : "FAIL ") + name + (more ? "  (" + more + ")" : "")); } };
  try {
    await page.goto(url);
    await page.waitForSelector(".rh-quay .qs", { timeout: 8000 });
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => {
      const charts = (window.LATIN_CHARTS && window.LATIN_CHARTS.charts) || [];
      const pl = JSON.parse(localStorage.getItem("latinGames.v1")).players[0];
      let want = -1;
      try { want = window.RowLogic.inPlay(charts, { grade: pl.grade, chapter: pl.chapter }, window.LATIN_WORDS).length; } catch (e) { want = -1; }
      const lis = Array.from(document.querySelectorAll(".rh-quay > li"));
      return {
        want, n: lis.length,
        cards: lis.map((li) => {
          const card = li.querySelector(".qs"), id = card.getAttribute("data-id"), c = charts.find((x) => x.id === id) || {};
          const is = li.querySelectorAll(".qs-i"), i = is[0];
          const cr = card.getBoundingClientRect(), ir = i ? i.getBoundingClientRect() : null;
          return { id, sub: c.sub || "", title: c.title || "", text: card.textContent, nI: is.length, sibling: !!i && i.parentNode === li && !card.contains(i),
            inner: card.querySelectorAll("button").length, iw: ir ? ir.width : 0, ih: ir ? ir.height : 0,
            inside: !!ir && ir.left >= cr.left - 1 && ir.right <= cr.right + 1 && ir.top >= cr.top - 1 && ir.bottom <= cr.bottom + 1,
            name: i ? i.getAttribute("aria-label") : "", exp: i ? i.getAttribute("aria-expanded") : null, ctl: i ? i.getAttribute("aria-controls") : null };
        }),
      };
    });
    check("cards = charts in play", info.n > 0 && info.n === info.want, info.n + " cards, " + info.want + " charts");
    const withSub = info.cards.filter((c) => c.sub);
    check("one (i) per described card, a sibling of the card's button", info.cards.every((c) => (c.sub ? c.nI === 1 && c.sibling && c.inner === 0 : c.nI === 0)), withSub.length + " described");
    check("no description on a card", info.cards.every((c) => !c.sub || c.text.indexOf(c.sub) < 0));
    check("(i) named About <name>, with aria-expanded and aria-controls", withSub.every((c) => c.name === "About " + c.title && c.exp === "false" && !!c.ctl));
    check("(i) target 44 x 44 inside its card", withSub.every((c) => Math.round(c.iw) === 44 && Math.round(c.ih) === 44 && c.inside), withSub.map((c) => Math.round(c.iw) + "x" + Math.round(c.ih) + (c.inside ? "" : " out")).filter((x, i, a) => a.indexOf(x) === i).join(","));

    const state = () => page.evaluate(() => {
      const open = Array.from(document.querySelectorAll(".qs-note")).filter((n) => !n.hidden && n.getClientRects().length);
      const n = open[0], r = n ? n.getBoundingClientRect() : null;
      const btn = n ? document.querySelector('.qs-i[aria-controls="' + n.id + '"]') : null, br = btn ? btn.getBoundingClientRect() : null;
      let ax = null;
      if (n) { const s = getComputedStyle(n, "::before"); ax = r.left + parseFloat(s.left) + parseFloat(s.width) / 2 + 2; }
      const head = n ? n.querySelector("b") : null;
      return { count: open.length, id: n ? n.id : "", text: n ? n.textContent : "", head: head ? head.textContent : "", headUp: head ? getComputedStyle(head).textTransform : "",
        l: r ? r.left : 0, r: r ? r.right : 0, t: r ? r.top : 0, b: r ? r.bottom : 0, ax, bx: br ? br.left + br.width / 2 : null,
        exp: btn ? btn.getAttribute("aria-expanded") : null, sw: document.documentElement.scrollWidth, vw: window.innerWidth, vh: window.innerHeight,
        list: document.querySelector(".rh-quay").getBoundingClientRect().top + window.scrollY, picked: !!document.querySelector(".pk"), focus: document.activeElement && document.activeElement.className };
    });
    const ib = (k) => page.locator(".rh-quay .qs-i").nth(k);
    let all = true, inScreen = true, slim = true, arrow = true, still = true, more = "";
    for (let k = 0; k < withSub.length; k++) {
      await ib(k).scrollIntoViewIfNeeded();
      const s0 = await state();
      await ib(k).click();
      await page.waitForTimeout(60);
      const s = await state();
      const card = info.cards.filter((c) => c.sub)[k];
      if (!(s.count === 1 && s.text === "What this chart drills" + card.sub && s.head === "What this chart drills" && s.headUp === "uppercase" && s.exp === "true")) { all = false; more = more || card.id + ": " + s.text.slice(0, 60); }
      if (!(s.l >= 0 && s.r <= s.vw && s.sw <= s.vw)) { inScreen = false; }
      if (!(s.r - s.l <= 300.5 && s.r - s.l >= 200)) { slim = false; }
      if (!(s.ax !== null && Math.abs(s.ax - s.bx) <= 8)) { arrow = false; }
      if (Math.abs(s.list - s0.list) > 0.5) { still = false; }
      if (s.picked) { break; }
      await ib(k).click();
      await page.waitForTimeout(40);
    }
    check("a press opens the card's own description under the heading (every card)", all, more);
    check("the note lies inside the screen, the page no wider", inScreen);
    check("the note is 200 to 300 px wide", slim);
    check("the arrow within 8 px of the (i)'s middle", arrow);
    check("the list did not move", still);
    let s = await state();
    check("a press on the (i) does not start the chart", !s.picked);
    if (s.picked) { await page.keyboard.press("Escape"); await page.goto(url); await page.waitForSelector(".rh-quay .qs"); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await ib(0).click(); await ib(0).click(); await page.waitForTimeout(40);
    s = await state(); check("a second press closes", s.count === 0);
    await ib(0).click(); await page.waitForTimeout(40);
    /* (elsewhere: on the quay's heading, and then on the top bar, whose buttons keep their clicks to themselves) */
    await page.locator(".rh-qh h2").click(); await page.waitForTimeout(60);
    s = await state(); check("a press elsewhere closes", s.count === 0 && !s.picked);
    await ib(0).click(); await page.waitForTimeout(40);
    await page.mouse.click(Math.round(w / 2), 8); await page.waitForTimeout(60);
    s = await state(); check("a press on the top bar closes", s.count === 0 && !s.picked);
    await ib(0).click(); await page.waitForTimeout(40);
    await page.keyboard.press("Escape"); await page.waitForTimeout(60);
    s = await state(); check("Escape closes, the focus back on its (i)", s.count === 0 && /qs-i/.test(s.focus || ""), s.focus);
    if (withSub.length > 1) {
      /* the open note lies over the next card's (i): take the one after it */
      const o = withSub.length > 2 ? 2 : 1;
      await ib(0).click(); await ib(o).click(); await page.waitForTimeout(40);
      s = await state(); check("a press on another (i) shows the other card's text", s.count === 1 && s.text.indexOf(withSub[o].sub) >= 0);
      await page.keyboard.press("Escape");
    }
    if (mouse) {
      await page.mouse.move(2, 2); await page.waitForTimeout(300);
      const box = await ib(0).boundingBox();
      await page.mouse.move(box.x + 10, box.y + 10); await page.mouse.move(box.x + 22, box.y + 22, { steps: 3 }); await page.waitForTimeout(80);
      s = await state(); check("pointing opens", s.count === 1);
      await page.mouse.move(2, 2); await page.waitForTimeout(400);
      s = await state(); check("leaving closes", s.count === 0);
      /* a pointer at rest on an (i) that comes up under it: draw the list again under a still pointer */
      await page.mouse.move(box.x + 22, box.y + 22); await page.waitForTimeout(300);
      await page.mouse.click(box.x + 22, box.y + 22); await page.waitForTimeout(80);
      await page.mouse.click(box.x + 22, box.y + 22); await page.waitForTimeout(80);
      s = await state(); check("a note closed by a press stays closed under a resting pointer", s.count === 0);
      await page.mouse.move(2, 2); await page.waitForTimeout(400);
      await page.mouse.move(box.x + 22, box.y + 22, { steps: 3 }); await page.mouse.click(box.x + 22, box.y + 22);
      await page.mouse.move(2, 2, { steps: 3 }); await page.waitForTimeout(400);
      s = await state(); check("a click pins", s.count === 1);
      await page.keyboard.press("Escape"); await page.waitForTimeout(60);
      await page.evaluate(() => { const b = document.querySelector(".rh-quay .qs-i"); const r = b.getBoundingClientRect(); window.__qy = [r.left + 22, r.top + 22]; });
      const xy = await page.evaluate(() => window.__qy);
      await page.mouse.move(2, 2); await page.waitForTimeout(300);
      await page.evaluate(() => { const q = document.querySelector(".rh-quay"); q.style.visibility = "hidden"; });
      await page.mouse.move(xy[0], xy[1]); await page.waitForTimeout(100);
      await page.evaluate(() => { document.querySelector(".rh-quay").style.visibility = ""; });
      await page.waitForTimeout(200);
      s = await state(); check("a pointer at rest opens nothing", s.count === 0);
    }
    await page.locator(".rh-quay .qs").first().click(); await page.waitForTimeout(300);
    s = await state(); check("a press on the card starts the chart", s.picked);
    check("no console error", errors.length === 0, errors.length ? errors.join(" | ").slice(0, 200) : absent.length ? "not counted, absent from this copy: " + absent.join(", ") : "");
  } catch (e) {
    check("the run went through", false, String(e.message || e).split("\n")[0]);
  }
  await browser.close();
  return fails;
}

(async () => {
  const tag = w + "x" + h + " grade " + grade + " chapter " + chapter;
  if (self || plant) {
    const names = self ? Object.keys(PLANTS) : [plant];
    let caught = 0;
    for (const n of names) {
      const c = plantCopy(n);
      const f = await run(c.game, self);
      fs.rmSync(c.root, { recursive: true, force: true });
      if (self) { console.log((f ? "ok   caught " : "FAIL missed ") + n + " (" + f + " checks failed)"); }
      if (f) { caught++; }
    }
    console.log("quay.js self-test " + tag + ": " + caught + " of " + names.length + " planted faults caught");
    process.exit(caught === names.length ? (self ? 0 : 1) : 1);
  }
  const f = await run(GAME, false);
  console.log("quay.js " + tag + ": " + (f ? f + " checks FAILED" : "all checks passed"));
  process.exit(f ? 1 : 0);
})();
