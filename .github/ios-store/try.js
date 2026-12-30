// Temporary: Safari on an iPhone simulator, the saved players, and what an update of the site looks like to it.
// Needs serve.js on the ports below, an Appium server on 4723 and UDID, IOS in the environment.
"use strict";
const { execFileSync } = require("child_process"), http = require("http"), A = "http://127.0.0.1:4723", UDID = process.env.UDID;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), only = (process.argv[2] || "").split(",").filter(Boolean);
const want = (name) => !only.length || only.indexOf(name) >= 0;
let S = "";
function wd(method, path, body) {
  return new Promise((ok, no) => {
    const q = http.request(A + path, { method, headers: { "content-type": "application/json" }, agent: false }, (r) => {
      let t = ""; r.on("data", (d) => { t += d; }); r.on("end", () => {
        let j; try { j = JSON.parse(t); } catch (e) { return no(new Error(path + " no JSON: " + t.slice(0, 200))); }
        if (j.value && j.value.error) { return no(new Error(path + " " + j.value.error + ": " + String(j.value.message).slice(0, 600))); }
        ok(j.value);
      });
    });
    q.on("error", (e) => no(new Error(path + " " + e.code + " " + e.message))); if (body) { q.write(JSON.stringify(body)); } q.end();
  });
}
async function up() { for (let i = 0; i < 90; i++) { try { await wd("GET", "/status"); return; } catch (e) { await sleep(1000); } } throw new Error("appium does not answer"); }
const run = (script, ...args) => wd("POST", S + "/execute/sync", { script, args });
const later = (script, ...args) => wd("POST", S + "/execute/async", { script, args });
const drag = (x1, y1, x2, y2, s) => run("mobile: dragFromToForDuration", { duration: s || .1, fromX: x1, fromY: y1, toX: x2, toY: y2 });
async function session() {
  const s = await wd("POST", "/session", { capabilities: { alwaysMatch: { platformName: "iOS", browserName: "Safari", "appium:automationName": "XCUITest", "appium:udid": UDID, "appium:platformVersion": process.env.IOS, "appium:wdaLaunchTimeout": 900000, "appium:wdaConnectionTimeout": 900000, "appium:newCommandTimeout": 1200, "appium:safariAllowPopups": true, "appium:noReset": true } } });
  S = "/session/" + s.sessionId;
  await wd("POST", S + "/timeouts", { script: 60000 }).catch(() => {});
}
async function again() { if (S) { await wd("DELETE", S).catch(() => {}); } S = ""; await session(); }
const base = (port) => "http://localhost:" + port + "/";
async function ctl(port, q) { return (await fetch(base(port) + "__ctl?" + q)).json(); }
const go = (url) => wd("POST", S + "/url", { url });
async function ready(test, n) { for (let i = 0; i < (n || 80); i++) { if (await run(test).catch(() => false)) { return true; } await sleep(500); } return false; }
const HOME = "return !!(window.LatinPlayers && document.readyState === 'complete')";
const GAME = "return !!(window.CD_TEST && CD_TEST.state().view === 'home' && document.readyState === 'complete')";
const SNAP = `
  var V = window.__V || {}, n = { A: 0, B: 0 }, odd = [], k, m = document.querySelector('meta[name="x-ver"]'), html = m ? m.content : "?";
  for (k in V) { n[V[k]]++; if (V[k] !== html) { odd.push(k); } }
  var ls = {}, i; for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); ls[k] = localStorage.getItem(k); }
  var pl = null, cd = null; try { pl = JSON.parse(ls["latinGames.v1"] || "null"); cd = JSON.parse(ls["caseDetective.v1"] || "null"); } catch (e) {}
  var nav = performance.getEntriesByType("navigation")[0], stars = 0;
  if (cd && cd.progress) { Object.keys(cd.progress).forEach(function (id) { var s = cd.progress[id].stars || {}; Object.keys(s).forEach(function (f) { stars += s[f]; }); }); }
  return { page: html, scripts: "A" + n.A + " B" + n.B, odd: odd.length + (odd.length ? " (" + odd.slice(0, 6).join(", ") + ")" : ""),
    players: pl && pl.players ? pl.players.map(function (p) { return p.id + " " + p.name + " g" + p.grade + " ch" + p.chapter; }).join("; ") : "NONE", last: pl ? pl.last : "", stars: stars,
    keys: Object.keys(ls).map(function (k) { return k + ":" + ls[k].length; }).join(" "), nav: nav ? nav.type : "?", view: window.CD_TEST ? CD_TEST.state().view : "", path: location.pathname + location.search + location.hash };`;
async function snap(port, tag) {
  let o = null;
  try { o = await run(SNAP); } catch (e) { console.log("  [" + tag + "] no answer from the page: " + e.message); }
  const l = await ctl(port, "log=1"), c = { fresh: 0, changed: 0, same: 0, missing: 0 }, got = [];
  l.forEach((r) => { if (r.s === 404) { c.missing++; } else if (r.s === 304) { c.same++; } else if (r.c) { c.changed++; got.push(r.p); } else { c.fresh++; got.push(r.p); } });
  if (o) { console.log("  [" + tag + "] page " + o.page + ", scripts " + o.scripts + ", from the other copy: " + o.odd + " | players: " + o.players + " | last " + o.last + " | stars " + o.stars + " | " + o.keys + " | " + o.nav + " " + o.view + " " + o.path); }
  console.log("      asked of the server: " + l.length + " (" + c.fresh + " plain, " + c.same + " answered 'not changed', " + c.changed + " asked 'changed?' and got a new file, " + c.missing + " missing)" + (got.length && got.length <= 12 ? " new: " + got.join(", ") : ""));
  return o;
}
/* a family on release A: a player added on the home page, the casebook opened, three stars on its first file */
async function family(port, ch) {
  await go(base(port) + "index.html");
  if (!await ready(HOME)) { throw new Error("the home page did not come on " + port); }
  const id = await run("var p = LatinPlayers.add({ name: 'Tester', grade: 8, chapter: " + ch + " }); LatinPlayers.choose(p.id); LatinPlayers.set('sound', false); LatinPlayers.set('music', false); return p.id;");
  await go(base(port) + "case-detective/index.html");
  if (!await ready(GAME)) { throw new Error("the casebook did not come on " + port); }
  await run("var id = arguments[0], fid = null; Object.values(window.CD_UNITS || {}).some(function (u) { return (u.files || []).some(function (f) { fid = f.id; return true; }); }); var o = JSON.parse(localStorage.getItem('caseDetective.v1') || '{\"v\":2,\"progress\":{},\"piece\":1}'); o.progress[id] = { stars: {}, solo: {}, seen: {} }; o.progress[id].stars[fid] = 3; localStorage.setItem('caseDetective.v1', JSON.stringify(o)); return fid;", id);
  await go(base(port) + "case-detective/index.html?x=1");
  await ready(GAME);
  return id;
}
const hardKill = () => ["MobileSafari", "com.apple.WebKit.Networking", "com.apple.WebKit.WebContent"].forEach((n) => { try { execFileSync("pkill", ["-9", "-f", n], { stdio: "ignore" }); } catch (e) { /* none */ } });

(async () => {
  await up(); console.log("appium is up");
  await session();
  console.log("iOS " + process.env.IOS + " " + JSON.stringify(await wd("GET", S + "/window/rect").catch((e) => e.message)));
  const t0 = Date.now(), since = () => Math.round((Date.now() - t0) / 1000) + " s";

  /* the long one first: its ten minutes run while the others are tried */
  if (want("late")) {
    console.log("=== 8105: the page is loaded, the update is published, the link is opened again eleven minutes later");
    await family(8105, 22); await snap(8105, "release A, before");
    await ctl(8105, "swap=B");
  }
  const lateFrom = Date.now();

  if (want("facts")) {
    console.log("=== 8100: what Safari says about its storage");
    await go(base(8100) + "index.html"); await ready(HOME);
    console.log("  " + JSON.stringify(await later("var cb = arguments[arguments.length - 1], o = { standalone: navigator.standalone, cookies: navigator.cookieEnabled, secure: window.isSecureContext, ua: navigator.userAgent }; if (!navigator.storage) { o.storage = 'no navigator.storage'; cb(o); return; } Promise.all([navigator.storage.persisted ? navigator.storage.persisted() : 'none', navigator.storage.estimate ? navigator.storage.estimate() : 'none']).then(function (r) { o.persistedBefore = r[0]; o.estimate = r[1]; return navigator.storage.persist ? navigator.storage.persist() : 'none'; }).then(function (g) { o.persistAnswer = g; return navigator.storage.persisted(); }).then(function (p) { o.persistedAfter = p; cb(o); }).catch(function (e) { o.err = String(e); cb(o); });").catch((e) => e.message)));
  }

  if (want("link")) {
    console.log("=== 8101: the update is published, then the link is opened again at once (a tap on a link, not a reload)");
    await family(8101, 22); await snap(8101, "release A, before");
    await ctl(8101, "swap=B");
    await go(base(8101) + "case-detective/index.html"); await ready(GAME); await snap(8101, "the game's link again");
    await go(base(8101) + "index.html"); await ready(HOME); await snap(8101, "the home page's link");
    await go(base(8101) + "case-detective/"); await ready(GAME); await snap(8101, "the game's folder link");
  }

  if (want("reload")) {
    console.log("=== 8102: the update is published, then the page is reloaded at once");
    await family(8102, 22); await snap(8102, "release A, before");
    await ctl(8102, "swap=B");
    await wd("POST", S + "/refresh"); await ready(GAME); await snap(8102, "reloaded once");
    await wd("POST", S + "/refresh"); await ready(GAME); await snap(8102, "reloaded twice");
    await go(base(8102) + "index.html"); await ready(HOME); await snap(8102, "then the home page");
  }

  if (want("pull")) {
    console.log("=== 8103: the update is published, then a finger pulls the page down to refresh");
    await family(8103, 22); await snap(8103, "release A, before");
    await ctl(8103, "swap=B");
    await drag(200, 330, 200, 620); await sleep(1500); await drag(200, 330, 200, 700); await sleep(5000); await ready(GAME); await snap(8103, "pulled down");
  }

  if (want("lazy")) {
    console.log("=== 8104: the update is published while the game is open, then the game fetches files it had not needed yet");
    const id = await family(8104, 22); await snap(8104, "release A, before");
    await ctl(8104, "swap=B");
    await run("LatinPlayers.update(arguments[0], { chapter: 5 });", id); await sleep(4000); await ready(GAME); await snap(8104, "another chapter chosen, no reload");
  }

  if (want("kill")) {
    console.log("=== 8106: Safari is killed hard right after a player is saved");
    await family(8106, 22); await snap(8106, "before");
    for (const d of [0, 300, 1500, 5000]) {
      const at = Date.now();
      await run("LatinPlayers.add({ name: 'K" + d + "', grade: 6, chapter: 3 }); localStorage.setItem('flush." + d + "', String(Date.now()));");
      const back = Date.now() - at;
      await sleep(d); hardKill();
      await sleep(2500); await again();
      await go(base(8106) + "index.html"); await ready(HOME);
      console.log("  killed " + d + " ms after the write came back (the write took " + back + " ms):");
      await snap(8106, "after the kill");
    }
  }

  if (want("quit")) {
    console.log("=== 8107: Safari is closed in the ordinary way and opened again after the update");
    await family(8107, 22); await snap(8107, "release A, before");
    await ctl(8107, "swap=B");
    await run("mobile: terminateApp", { bundleId: "com.apple.mobilesafari" }).catch((e) => console.log("  terminate: " + e.message));
    await sleep(2000); await again();
    await snap(8107, "Safari opened again, the page it shows").catch(() => {});
    await go(base(8107) + "case-detective/index.html"); await ready(GAME); await snap(8107, "the game's link");
  }

  if (want("late")) {
    const wait = 660e3 - (Date.now() - lateFrom);
    console.log("=== 8105 again: waiting " + Math.max(0, Math.round(wait / 1000)) + " s more (" + since() + " into the run)");
    if (wait > 0) { await sleep(wait); }
    await go(base(8105) + "case-detective/index.html"); await ready(GAME); await snap(8105, "the game's link, eleven minutes after it was loaded");
    await go(base(8105) + "index.html"); await ready(HOME); await snap(8105, "the home page's link");
  }
  await wd("DELETE", S);
})().catch(async (e) => { console.log("FAIL " + e.stack); process.exit(1); });
