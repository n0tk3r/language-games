#!/usr/bin/env node
/* Climb to Consul: Erase Away in a real browser.  Run: node tools/blanks.js  (needs Playwright with Chromium)
 * A blank must tell nothing about the length of what was erased, and that is a CSS matter, so it is checked here
 * and not in check.js. For a grade 6 (chapter 2) and a grade 8 (chapter 21) player, a few seeds, at 390x844 and
 * 1366x768 (SIZES="320x640,1366x768" for others; PLAYERS="7:9" for other grade:chapter players), it plays Erase Away to the end, with one wrong chip a round
 * (three seeds, 2 stars), every chip right (3 stars), every second chip wrong (1 star) and every chip wrong
 * (0 stars), and asserts that:
 *   - in every round, every unfilled blank (.cc-smudge) has the same width and height (within 1 px), while the
 *     sponge wipes too, and again after some blanks are filled;
 *   - an unfilled blank holds no text in the layout (its piece is display: none once the wipe is over);
 *   - the chalk tray holds the round's pieces plus 1 decoy (2 from 6 blanks), and "Fill: ..." names the blank;
 *   - the selected blank's ring never fades below 55% (it pulses), and the Inspector says "Only the first try
 *     counts!" (in the first line of the first round, in the second line of later rounds);
 *   - a wrong chip shakes and stays, the blank is filled in red chalk at once and its own chip is used up, and the
 *     round's pill counts only first tries;
 *   - the last step shows the stars and "N of M pieces on the first try", marks the entries with a miss, and
 *     saves the best stars and the missed words in prog.erase; a round with every piece right has a gold pill;
 *     the closing line when every entry is opened suits the stars.
 * A miss costs the word an office (since 2026-12-12). With a save whose words stand on every office (and some never
 * met), two games in a row with every chip wrong assert that:
 *   - the Inspector says the rule before the first piece ("A miss sends the word down one office.");
 *   - a miss sends its word down exactly one office, at once and in the save, and the Inspector says so ("fāma slips
 *     to Quaestor."); nothing else in the save changes; a Citizen stays, a word never met gets no entry;
 *   - a word slips once a night at most: not at its second miss, and not in the second game;
 *   - the miss line never makes the page wider than the screen, and after a slip line the chalk pieces still to be
 *     used are all on the screen, or end at most one line of the bubble lower than when the round began;
 *   - the last step marks the words that slipped with their new office ("down to Quaestor") and the Inspector counts
 *     them; back in the Forum the hill has as many words as before.
 * Prints one line a game and exits non-zero on any failure. */
"use strict";
const path = require("path");
const { chromium } = require("playwright");

const ROOT = "file://" + path.join(__dirname, "..", "..") + "/";
const SIZES = (process.env.SIZES || "390x844,1366x768").split(",").map((s) => s.split("x").map(Number));
const PLAYERS = (process.env.PLAYERS || "6:2,8:21").split(",").map((x) => { const [grade, chapter] = x.split(":").map(Number); return { grade, chapter }; });
const SEEDS = (process.env.SEEDS || "1700000000,1700000777,1700012345").split(",").map(Number);
/* how each game is played: "one" misses the second piece of every round (2 stars here); "all" gets every piece right
   (3 stars); "half" misses every second piece (1 star); "none" gets every piece wrong (0 stars) */
const GAMES = SEEDS.map((seed) => ({ seed, mode: "one" })).concat([{ seed: 1700005555, mode: "all" }, { seed: 1700007777, mode: "half" }, { seed: 1700006666, mode: "none" }]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let checks = 0, fails = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) { fails++; if (failures.length < 40) { failures.push(msg); } } return cond; }

/* the size of every unfilled blank, and whether any of them shows its text */
function blanks(page) {
  return page.evaluate(() => [...document.querySelectorAll(".cc-smudge:not(.filled)")].map((b) => {
    const r = b.getBoundingClientRect(), was = b.querySelector(".cc-was");
    return { w: r.width, h: r.height, wiping: b.classList.contains("wiping"), shown: !!was && getComputedStyle(was).display !== "none" };
  }));
}
function same(list, tag) {
  if (!list.length) { return; }
  const ws = list.map((b) => b.w), hs = list.map((b) => b.h);
  ok(Math.max(...ws) - Math.min(...ws) <= 1, `${tag}: blank widths ${[...new Set(ws.map((x) => x.toFixed(1)))].join(", ")}`);
  ok(Math.max(...hs) - Math.min(...hs) <= 1, `${tag}: blank heights ${[...new Set(hs.map((x) => x.toFixed(1)))].join(", ")}`);
}

async function game(browser, [w, h], player, { seed, mode }) {
  const tag0 = `${w}x${h} grade ${player.grade} ch ${player.chapter} seed ${seed} (${mode})`;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") { errors.push(m.text()); } });
  await page.addInitScript((s) => { Date.now = () => s; }, seed);   /* the game seeds Erase Away with Date.now() */
  await page.goto(ROOT + "index.html");
  await page.evaluate((p) => {
    localStorage.clear();
    localStorage.setItem("latinGames.v1", JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade: p.grade, chapter: p.chapter }], last: "p1", sound: false, music: false, next: 2 }));
  }, player);
  await page.goto(ROOT + "climb-to-consul/index.html");
  await page.waitForSelector('[data-act="erase"]');
  await page.click('[data-act="erase"]');
  await page.waitForSelector(".cc-erase.zero");
  await page.click('[data-act="next"]');
  let round = 0, widths = new Set(), pieces = 0, right = 0, missedOnce = 0;
  while (!(await page.$(".cc-erase.final"))) {
    round++;
    const tag = `${tag0} round ${round}`;
    await sleep(500);                                       /* the sponge is wiping */
    const mid = await blanks(page);
    same(mid, tag + " (while wiping)");
    await page.waitForFunction(() => !document.querySelector(".cc-smudge.wiping") && document.querySelector(".cc-smudge.sel"), null, { timeout: 5000 });
    const start = await blanks(page);
    ok(start.length > 0, `${tag}: no blanks`);
    same(start, tag);
    start.forEach((b) => widths.add(Math.round(b.w)));
    ok(start.every((b) => !b.shown), `${tag}: an unfilled blank shows its text`);
    const tray = await page.evaluate(() => ({ chips: document.querySelectorAll(".cc-chip").length, blanks: document.querySelectorAll(".cc-smudge").length, fill: document.querySelector(".cc-fill").textContent }));
    ok(tray.chips === tray.blanks + (tray.blanks >= 6 ? 2 : 1), `${tag}: ${tray.chips} chips for ${tray.blanks} blanks`);
    ok(/^Fill: the (genitive|other forms|neuter|gender|case|principal parts|meaning) of \S/.test(tray.fill), `${tag}: the label says "${tray.fill}"`);
    /* the rule: in the first line of the first round, in the second line of the later rounds */
    const say0 = await page.evaluate(() => document.querySelector(".b-text").textContent);
    if (round === 1) { ok(/^The [a-z ]+ are gone\. Only the first try counts!$/.test(say0), `${tag}: the Inspector's first line says "${say0}"`); }
    else {
      ok(/^The sponge took the [a-z ]+\.$/.test(say0), `${tag}: the Inspector's first line says "${say0}"`);
      await page.click(".b-next");
      const say1 = await page.evaluate(() => document.querySelector(".b-text").textContent);
      ok(say1 === "Only the first try counts! A miss sends the word down one office.", `${tag}: the Inspector's second line says "${say1}"`);
    }
    if (round === 1) {
      /* the selected blank's ring pulses but never fades out */
      const ops = [];
      for (let k = 0; k < 8; k++) { ops.push(await page.evaluate(() => +getComputedStyle(document.querySelector(".cc-smudge.sel"), "::after").opacity)); await sleep(90); }
      ok(Math.min(...ops) >= 0.55, `${tag}: the selected ring fades to ${Math.min(...ops)}`);
    }
    let n = 0, roundRight = 0;
    while (await page.$(".cc-smudge:not(.filled)")) {
      const st = await page.evaluate(() => {
        const s = document.querySelector(".cc-smudge.sel");
        const chips = [...document.querySelectorAll(".cc-chip:not(.used):not([disabled])")].map((c) => ({ t: c.textContent, i: c.getAttribute("data-c") }));
        return { j: s && s.getAttribute("data-j"), want: s && s.querySelector(".cc-was").textContent, chips };
      });
      if (!ok(st.j !== null, `${tag}: no blank selected`)) { break; }
      const wrong = mode === "none" || (mode === "one" && n === 1) || (mode === "half" && n % 2 === 1);
      const wrongChip = wrong ? st.chips.find((c) => c.t !== st.want) : null;
      const chip = wrongChip || st.chips.find((c) => c.t === st.want);
      if (!ok(!!chip, `${tag}: no chip for "${st.want}"`)) { break; }
      await page.click(`.cc-chip[data-c="${chip.i}"]`);
      n++;
      pieces++;
      if (wrongChip) {
        missedOnce++;
        const after = await page.evaluate(([j, i, want]) => {
          const b = document.querySelector(`.cc-smudge[data-j="${j}"]`), c = document.querySelector(`.cc-chip[data-c="${i}"]`);
          const usedRight = [...document.querySelectorAll(".cc-chip.used")].some((x) => x.textContent === want);
          return { filled: b.classList.contains("filled"), missed: b.classList.contains("missed"), text: b.textContent, color: getComputedStyle(b.querySelector(".cc-was")).color,
            stays: !c.disabled && !c.classList.contains("used"), shakes: c.classList.contains("shake"), usedRight, say: document.querySelector(".bubble") ? document.querySelector(".bubble").textContent : "" };
        }, [st.j, chip.i, st.want]);
        ok(after.filled && after.missed && after.text === st.want, `${tag}: a wrong chip did not fill the blank in red (${JSON.stringify(after)})`);
        ok(after.color === "rgb(255, 141, 147)", `${tag}: the red chalk is ${after.color}`);
        ok(after.stays && after.shakes, `${tag}: the wrong chip should shake and stay`);
        ok(after.usedRight, `${tag}: the right chip was not used up with the red fill`);
        ok(after.say.indexOf("That one is") >= 0, `${tag}: the Inspector does not name the piece ("${after.say}")`);
        await sleep(450);
      } else { right++; roundRight++; await sleep(60); }
      if (n === 2) { same(await blanks(page), tag + " (after two pieces)"); }
    }
    const pill = await page.evaluate(() => { const f = document.querySelector(".cc-ft"); return f ? { t: f.textContent, all: f.classList.contains("all") } : {}; });
    ok(pill.t === `${roundRight} of ${tray.blanks} first try`, `${tag}: the pill says "${pill.t}", want ${roundRight} of ${tray.blanks}`);
    ok(pill.all === (roundRight === tray.blanks), `${tag}: the pill is ${pill.all ? "" : "not "}gold for ${roundRight} of ${tray.blanks}`);
    const next = await page.waitForSelector('[data-act="next"]:not([disabled])', { timeout: 3000 }).catch(() => null);
    if (!ok(!!next, `${tag}: Next is not enabled`)) { break; }
    await next.click();
  }
  await sleep(400);
  const fin = await page.evaluate(() => {
    const o = JSON.parse(localStorage.getItem("climbToConsul.v1"));
    return { stars: document.querySelectorAll(".cc-star.on").length, all: document.querySelectorAll(".cc-star").length, count: (document.querySelector(".cc-ftall") || {}).textContent,
      marked: document.querySelectorAll(".cc-say.miss").length, entries: document.querySelectorAll(".cc-say").length, erase: o.progress.p1.erase };
  });
  /* the Inspector's first two lines on the last step (the second one after the bubble's next arrow) */
  fin.lines = [await page.evaluate(() => document.querySelector(".b-text").textContent)];
  if (await page.$(".b-next:not([hidden])")) { await page.click(".b-next"); await sleep(80); fin.lines.push(await page.evaluate(() => document.querySelector(".b-text").textContent)); }
  const share = pieces ? right / pieces : 0, stars = share === 1 ? 3 : share >= 0.75 ? 2 : share >= 0.5 ? 1 : 0;
  ok(fin.all === 3 && fin.stars === stars, `${tag0}: ${fin.stars} stars shown for ${right} of ${pieces}`);
  ok(fin.count === `${right} of ${pieces} pieces on the first try`, `${tag0}: the count says "${fin.count}"`);
  ok(fin.marked === fin.erase.miss.length && (mode === "all" ? fin.marked === 0 : fin.marked > 0), `${tag0}: ${fin.marked} entries marked, ${fin.erase.miss.length} missed words saved`);
  if (mode === "none") { ok(fin.marked === fin.entries, `${tag0}: every entry had a miss, ${fin.marked} of ${fin.entries} marked`); }
  const expect = { all: 3, half: 1, none: 0 }[mode];   /* "one": the stars follow the share (2 with these seeds) */
  ok(expect === undefined || stars === expect, `${tag0}: ${stars} stars for a game played "${mode}"`);
  ok(fin.erase.n === 1 && fin.erase.best[String(player.chapter)] === stars, `${tag0}: the save ${JSON.stringify(fin.erase)}`);
  const line0 = stars === 3 ? "Three stars! Every piece went in on the first try." : stars ? `${stars} ${stars === 1 ? "star" : "stars"}! ${right} of ${pieces} pieces on the first try.`
    : `${right} of ${pieces} pieces on the first try. Play again for stars!`;
  ok(fin.lines[0] === line0, `${tag0}: the last step's first line is "${fin.lines[0]}", want "${line0}"`);
  ok(/^Say each whole entry aloud, then tap it to check\.$/.test(fin.lines[1] || ""), `${tag0}: the last step's second line is "${fin.lines[1]}"`);
  /* open every entry: the Inspector's last word suits the stars */
  await page.evaluate(() => document.querySelectorAll(".cc-say").forEach((b) => b.click()));
  await sleep(150);
  const close = await page.evaluate(() => ({ say: document.querySelector(".b-text").textContent, done: !document.querySelector('[data-act="done"]').disabled }));
  const want = stars === 3 ? "You are ready for the quiz!" : stars ? "Say the marked ones once more!" : "Play again for stars!";
  ok(close.done && close.say === "Every entry, start to finish. " + want, `${tag0}: the closing line is "${close.say}"`);
  ok(!errors.length, `${tag0}: console errors ${errors.join(" | ")}`);
  console.log(`  ${tag0}: ${round} rounds, blank width ${[...widths].join("/")} px, ${right} of ${pieces} first try, ${fin.stars} ${fin.stars === 1 ? "star" : "stars"}, ${fin.marked} marked`);
  await page.close();
}

/* A miss costs an office: two games in a row, every chip wrong, with words on every office */
const OFFICE = ["Citizen", "Quaestor", "Aedile", "Praetor", "Consul"];
async function slipGames(browser, [w, h], player, seed) {
  const tag0 = `${w}x${h} grade ${player.grade} ch ${player.chapter} seed ${seed} (slips)`;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") { errors.push(m.text()); } });
  await page.addInitScript((s) => { Date.now = () => s; }, seed);
  await page.goto(ROOT + "index.html");
  await page.evaluate((p) => {
    localStorage.clear();
    localStorage.setItem("latinGames.v1", JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade: p.grade, chapter: p.chapter }], last: "p1", sound: false, music: false, next: 2 }));
  }, player);
  await page.goto(ROOT + "climb-to-consul/index.html");
  await page.waitForSelector('[data-act="erase"]');
  /* the save: the chapter's words stand on the four offices in turn, but its first word is a Citizen met before and
     its second was never met (the slate takes the weakest first, so both are on it); earlier chapters' words stand on
     all five, and every other Citizen among them was never met */
  const first = await page.evaluate((p) => {
    const L = window.ClimbLogic, W = window.LATIN_WORDS, words = {}, heads = {};
    const pc = L.playChapter(W, p);
    let mine = 0;
    L.inPlay(W, p).forEach((x, i) => {
      const here = x.ch === pc && L.countable(x) && x.pos !== "phrase";
      const o = here ? (mine < 2 ? 0 : 1 + mine % 4) : i % 5, met = here ? mine !== 1 : o || i % 2;
      if (here) { mine++; const hd = L.eraseEntry(x).head; (heads[hd] = heads[hd] || []).push({ id: x.id, hw: x.hw }); }
      if (met) { words[x.id] = { o, d: "2026-01-01", s: "2026-01-02", n: 2, m: 0, r: 0 }; }
    });
    localStorage.setItem("climbToConsul.v1", JSON.stringify({ v: 1, progress: { p1: { v: 1, words } } }));
    return { words, heads };
  }, player);
  await page.reload();
  await page.waitForSelector('[data-act="erase"]');
  const hill = () => page.evaluate(() => [...document.querySelectorAll(".cc-hillbox .sr li")].map((x) => +x.textContent.replace(/\D+/g, "")).reduce((a, b) => a + b, 0));
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem("climbToConsul.v1")).progress.p1.words);
  const onHill = await hill();
  const slipped = new Set();
  let misses = 0, over = 0;
  for (let gameNo = 1; gameNo <= 2; gameNo++) {
    const tagG = `${tag0} game ${gameNo}`;
    await page.click('[data-act="erase"]');
    await page.waitForSelector(".cc-erase.zero");
    /* the slate's words, by the first word of each line */
    const slate = (await page.evaluate(() => [...document.querySelectorAll(".cc-eline .cc-chalk.head")].map((x) => x.textContent))).map((hd) => first.heads[hd]);
    if (!ok(slate.length >= 5 && slate.every((x) => x && x.length === 1), `${tagG}: the slate's words are not known one by one`)) { break; }
    const ids = slate.map((x) => x[0]);
    const here = new Set();   /* the words that slipped in this game */
    await page.click('[data-act="next"]');
    let round = 0;
    while (!(await page.$(".cc-erase.final"))) {
      round++;
      const tag = `${tagG} round ${round}`;
      await page.waitForFunction(() => !document.querySelector(".cc-smudge.wiping") && document.querySelector(".cc-smudge.sel"), null, { timeout: 5000 });
      /* how far below the screen the chalk pieces end as the round starts (0 or less: all on the screen) */
      const below = () => page.evaluate(() => Math.max(0, ...[...document.querySelectorAll(".cc-chip:not(.used):not([disabled])")].map((c) => c.getBoundingClientRect().bottom)) - window.innerHeight);
      const chips0 = await below();
      if (round === 1) {
        await page.click(".b-next");
        const rule = await page.evaluate(() => document.querySelector(".b-text").textContent);
        ok(rule === "A miss sends the word down one office.", `${tag}: the Inspector's second line says "${rule}"`);
      }
      while (await page.$(".cc-smudge:not(.filled)")) {
        const st = await page.evaluate(() => {
          const s = document.querySelector(".cc-smudge.sel");
          const chips = [...document.querySelectorAll(".cc-chip:not(.used):not([disabled])")].map((c) => ({ t: c.textContent, i: c.getAttribute("data-c") }));
          return { k: s ? [...document.querySelectorAll(".cc-eline")].indexOf(s.closest(".cc-eline")) : -1, want: s && s.querySelector(".cc-was").textContent, chips };
        });
        const chip = st.chips.find((c) => c.t !== st.want);
        if (!ok(st.k >= 0 && !!chip, `${tag}: no blank or no wrong chip`)) { break; }
        const before = await save(), word = ids[st.k], was = before[word.id];
        await page.click(`.cc-chip[data-c="${chip.i}"]`);
        misses++;
        const after = await save();
        const seen = await page.evaluate(() => ({ say: document.querySelector(".b-text").textContent }));
        const want = !!was && was.o > 0 && !slipped.has(word.id);
        const rest = (o) => JSON.stringify(Object.keys(o).filter((id) => id !== word.id).sort().map((id) => [id, o[id]]));
        ok(rest(before) === rest(after), `${tag}: a miss on ${word.id} changed another word`);
        if (want) {
          const now = after[word.id];
          ok(now && now.o === was.o - 1 && /^\d{4}-\d\d-\d\d$/.test(now.x || "") && now.s === was.s && now.d === was.d && now.n === was.n, `${tag}: ${word.id} (office ${was.o}) after a miss: ${JSON.stringify(now)}`);
          ok(seen.say.startsWith("That one is ") && seen.say.endsWith(` ${word.hw} slips to ${OFFICE[was.o - 1]}.`), `${tag}: the Inspector says "${seen.say}"`);
          slipped.add(word.id);
          here.add(word.id);
        } else {
          ok(JSON.stringify(after[word.id]) === JSON.stringify(was), `${tag}: ${word.id} should stay (${JSON.stringify(was)}), is ${JSON.stringify(after[word.id])}`);
          ok(seen.say.startsWith("That one is ") && seen.say.indexOf("slips") < 0, `${tag}: the Inspector says "${seen.say}"`);
        }
        await sleep(450);
        /* once the line has settled: the page is no wider than the screen, and after a slip (the longer line) the chalk
           pieces still to be used are all on the screen, or end at most one line of the bubble (24 px) lower than when
           the round began (a slate of long entries scrolls on a small phone from the start, and a long piece with the
           slip after it can take one line more than the Inspector's opening line) */
        const room = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth - window.innerWidth, tall: document.documentElement.scrollHeight - window.innerHeight }));
        room.chips = await below();
        ok(room.wide <= 0, `${tag}: after the miss on ${word.id} the page is ${room.wide} px too wide ("${seen.say}")`);
        if (want) {
          over = Math.max(over, room.tall);
          ok(room.chips <= Math.max(0, chips0 + 24), `${tag}: after the slip of ${word.id} the chalk pieces end ${Math.round(room.chips)} px below the screen, ${Math.round(chips0)} px when the round began ("${seen.say}")`);
        }
      }
      const next = await page.waitForSelector('[data-act="next"]:not([disabled])', { timeout: 3000 }).catch(() => null);
      if (!ok(!!next, `${tag}: Next is not enabled`)) { break; }
      await next.click();
    }
    await sleep(300);
    /* the last step: the words that slipped in this game say their new office; the Inspector counts them */
    const now = await save();
    const fin = await page.evaluate(() => [...document.querySelectorAll(".cc-say")].map((b) => ({ miss: b.classList.contains("miss"), slipped: b.classList.contains("slipped"), tag: (b.querySelector(".cc-again") || {}).textContent || "" })));
    ok(fin.length === ids.length && fin.every((x) => x.miss), `${tagG}: every entry had a miss, ${fin.filter((x) => x.miss).length} of ${fin.length} marked`);
    fin.forEach((x, k) => {
      const id = ids[k].id, down = here.has(id);
      ok(x.slipped === down && x.tag === (down ? "down to " + OFFICE[now[id].o] : "say it once more"), `${tagG}: ${id} ${down ? "slipped" : "did not slip"}, its line says "${x.tag}"`);
    });
    const lines = [await page.evaluate(() => document.querySelector(".b-text").textContent)];
    for (let k = 0; k < 6 && (await page.$(".b-next:not([hidden])")); k++) { await page.click(".b-next"); await sleep(80); lines.push(await page.evaluate(() => document.querySelector(".b-text").textContent)); }
    const count = here.size ? `${here.size} ${here.size === 1 ? "word" : "words"} slipped one office. Win ${here.size === 1 ? "it" : "them"} back in the assembly!` : "The marked ones had a miss: say them once more.";
    ok(lines[lines.length - 1] === count, `${tagG}: the Inspector's last line is "${lines[lines.length - 1]}", want "${count}"`);
    const tall = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(tall <= 0, `${tagG}: the last step is ${tall} px too wide`);
    if (gameNo === 1) {
      ok(here.size >= 3, `${tagG}: ${here.size} words slipped`);
      ok(ids.some((x) => first.words[x.id] && first.words[x.id].o === 0) && ids.some((x) => !first.words[x.id]), `${tagG}: no Citizen or no word never met on the slate`);
    }
    await page.evaluate(() => document.querySelectorAll(".cc-say").forEach((b) => b.click()));
    await page.click('[data-act="done"]:not([disabled])');
    await page.waitForSelector('[data-act="erase"]');
  }
  /* in the end: every word one office down at most, the others as they were, the never-met still without an entry */
  const end = await save();
  ok(Object.keys(end).length === Object.keys(first.words).length, `${tag0}: the save has ${Object.keys(end).length} words, had ${Object.keys(first.words).length}`);
  Object.keys(first.words).forEach((id) => ok(end[id] && end[id].o === first.words[id].o - (slipped.has(id) ? 1 : 0), `${tag0}: ${id} went from ${first.words[id].o} to ${end[id] && end[id].o}`));
  ok((await hill()) === onHill, `${tag0}: the hill's count changed`);
  ok(!errors.length, `${tag0}: console errors ${errors.join(" | ")}`);
  console.log(`  ${tag0}: ${misses} misses in 2 games, ${slipped.size} words slipped once each, the page at most ${over} px taller than the screen after a slip line`);
  await page.close();
}

(async () => {
  const browser = await chromium.launch();
  console.log("Climb to Consul: Erase Away blanks");
  try {
    for (const size of SIZES) { for (const player of PLAYERS) { for (const g of GAMES) { if (!process.env.ONLY_SLIPS) { await game(browser, size, player, g); } } await slipGames(browser, size, player, SEEDS[0]); } }
  } finally { await browser.close(); }
  console.log(`  ${checks} checks, ${fails} failed`);
  if (fails) { failures.forEach((f) => console.log("  FAIL " + f)); process.exit(1); }
  console.log("  all passed");
})().catch((e) => { console.error(e); process.exit(1); });
