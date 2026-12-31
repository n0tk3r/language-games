// the game in Safari on an iPhone simulator: what a finger that drags the page down does to it (temporary)
"use strict";
const fs = require("fs"), { execFileSync } = require("child_process"), http = require("http"), path = require("path"), A = "http://127.0.0.1:4723";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), only = process.argv[2];
let S = "";
function wd(method, path, body) {
  return new Promise((ok, no) => {
    const q = http.request(A + path, { method, headers: { "content-type": "application/json" }, agent: false }, (r) => {
      let t = ""; r.on("data", (d) => { t += d; }); r.on("end", () => {
        let j; try { j = JSON.parse(t); } catch (e) { return no(new Error(path + " no JSON: " + t.slice(0, 200))); }
        if (j.value && j.value.error) return no(new Error(path + " " + j.value.error + ": " + String(j.value.message).slice(0, 600)));
        ok(j.value);
      });
    });
    q.on("error", (e) => no(new Error(path + " " + e.code + " " + e.message))); if (body) q.write(JSON.stringify(body)); q.end();
  });
}
async function ready() { for (let i = 0; i < 90; i++) { try { await wd("GET", "/status"); return; } catch (e) { await sleep(1000); } } throw new Error("appium does not answer"); }
/* the page is driven by a script that the server puts into it (it asks for commands and sends what they return) */
const ROOT = process.cwd(), TYPE = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".png": "image/png" };
let cmd = null, wait = null, n = 0, ver = "old"; const asked = [];
const RC = "(function poll(){fetch('/__cmd?'+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(c){if(!c)return;var v;try{v=new Function(c.script).apply(null,c.args)}catch(e){v={__err:String(e&&e.message)}}return fetch('/__res',{method:'POST',body:JSON.stringify({id:c.id,v:v===undefined?null:v})})}).catch(function(){}).then(function(){setTimeout(poll,40)})})();";
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (u === "/__cmd") { r.setHeader("content-type", "application/json"); r.end(JSON.stringify(cmd)); return; }
  if (u === "/__res") { let t = ""; q.on("data", (d) => { t += d; }); q.on("end", () => { r.end("ok"); const j = JSON.parse(t); if (cmd && j.id === cmd.id) { cmd = null; wait(j.v); } }); return; }
  if (u === "/__rc.js") { r.setHeader("content-type", TYPE[".js"]); r.end(RC); return; }
  const pages = u.startsWith("/pages/"), f = pages ? path.join(ROOT, ver === "old" ? "old" : "", u.slice(6) + (u.endsWith("/") ? "index.html" : "")) : path.join(ROOT, u.endsWith("/") ? u + "index.html" : u);
  if (pages) { r.setHeader("cache-control", "max-age=600"); r.setHeader("last-modified", ver === "old" ? "Thu, 31 Dec 2026 06:01:31 GMT" : "Thu, 31 Dec 2026 06:53:41 GMT"); r.setHeader("etag", '"' + ver + path.basename(f) + '"'); asked.push(path.basename(f) + (q.headers["if-none-match"] ? "?" : ""));
    if (q.headers["if-none-match"] === '"' + ver + path.basename(f) + '"') { r.statusCode = 304; r.end(); return; } }
  fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; r.end(); return; } r.setHeader("content-type", TYPE[path.extname(f)] || "application/octet-stream");
    if (pages && f.endsWith("/js/game.js")) d = "window.__ver = '" + ver + "';" + d;
    if (f.endsWith(".html")) d = String(d).replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i, "").replace(/<head>/i, '<head><script src="/__rc.js"></script>'); r.end(d); });
}).listen(8000);
function run(script, ...args) {
  return new Promise((ok, no) => { const id = ++n, t = setTimeout(() => { cmd = null; no(new Error("the page does not answer: " + script.slice(0, 80))); }, 60000);
    wait = (v) => { clearTimeout(t); if (v && v.__err) no(new Error(v.__err + " in " + script.slice(0, 80))); else ok(v); }; cmd = { id, script, args }; });
}
const run2 = (script, args) => wd("POST", S + "/execute/sync", { script, args: [args] });
const sh = (c, ...a) => execFileSync(c, a, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 45000 }), go = (url) => sh("xcrun", "simctl", "openurl", process.env.UDID, url);
/* a finger: down, along the way in s seconds, a moment still, up */
const drag = (x1, y1, x2, y2, s) => wd("POST", S + "/actions", { actions: [{ type: "pointer", id: "f", parameters: { pointerType: "touch" }, actions: [{ type: "pointerMove", duration: 0, x: x1, y: y1 }, { type: "pointerDown", button: 0 }, { type: "pause", duration: 60 }, { type: "pointerMove", duration: (s || .5) * 1000, x: x2, y: y2 }, { type: "pause", duration: 60 }, { type: "pointerUp", button: 0 }] }] });
async function shot(name) {
  try {
    sh("xcrun", "simctl", "io", process.env.UDID, "screenshot", "s.png"); execFileSync("sips", ["-Z", "640", "-s", "format", "jpeg", "-s", "formatOptions", "60", "s.png", "--out", "s.jpg"], { stdio: "ignore" });
    const b = fs.readFileSync("s.jpg").toString("base64"); for (let i = 0; i * 4000 < b.length; i++) console.log("IMG " + name + " " + i + " " + b.slice(i * 4000, i * 4000 + 4000));
  } catch (e) { console.log("no picture " + name + ": " + e.message); }
}
/* in the page: every change of its measures, frame by frame, and every resize */
const WATCH = `
  if (window.__log) return "on"; var L = window.__log = [], t0 = performance.now(), P = {}, last = "";
  ["dvh", "svh", "lvh", "vh"].forEach(function (u) { var d = document.createElement("div"); d.style.cssText = "position:fixed;left:-9px;top:0;width:1px;visibility:hidden;height:100" + u; document.body.appendChild(d); P[u] = d; });
  var e = document.createElement("div"); e.style.cssText = "position:fixed;left:-9px;top:0;width:1px;visibility:hidden;height:env(safe-area-inset-bottom)"; document.body.appendChild(e); P.env = e;
  addEventListener("touchstart", function (e) { window.__touch = [e.touches[0].clientX, e.touches[0].clientY]; }, { capture: true, passive: true });
  window.__now = function () { var v = document.querySelector(".v-play"), a = v && v.querySelector(":scope > .act"), o = { t: Math.round(performance.now() - t0), ih: innerHeight, iw: innerWidth, vv: visualViewport ? Math.round(visualViewport.height * 10) / 10 : 0 };
    Object.keys(P).forEach(function (k) { o[k] = P[k].offsetHeight; }); o.app = Math.round(document.getElementById("app").getBoundingClientRect().height); o.doc = document.documentElement.scrollHeight; o.y = Math.round(scrollY); o.scene = a ? "page" + a.offsetHeight : document.querySelector("#whyNote .act-in") ? "note" : "none"; o.view = window.CD_TEST ? CD_TEST.state().view : ""; return o; };
  addEventListener("resize", function () { var o = __now(); o.ev = "RESIZE"; L.push(o); }, true);
  (function f() { var o = __now(), k = JSON.stringify(Object.assign({}, o, { t: 0 })); if (k !== last && L.length < 900) { last = k; L.push(o); } requestAnimationFrame(f); })(); return "new";`;
const line = (o) => o ? `${o.ev || ""} t${o.t} pic${o.scene} ih${o.ih} iw${o.iw} vv${o.vv} dvh${o.dvh} svh${o.svh} lvh${o.lvh} vh${o.vh} env${o.env} app${o.app} doc${o.doc} y${o.y} ${o.view}` : "nothing";
async function now(tag) { const o = await run("return window.__now ? __now() : null"); console.log("  [" + tag + "] " + (o ? line(o) : "the page is NEW: " + JSON.stringify(await run("return { ih: innerHeight, y: scrollY, view: window.CD_TEST ? CD_TEST.state().view : document.readyState, answered: window.CD_TEST ? CD_TEST.state().answered : null, q: window.CD_TEST && CD_TEST.question() ? CD_TEST.question().q.id : null, scene: !!document.querySelector('.v-play > .act'), nav: performance.getEntriesByType('navigation')[0].type }")))); return o; }
async function log(tag) { const l = await run("var l = (window.__log || []).slice(); if (window.__log) window.__log.length = 0; return l;"); console.log("  -- " + tag + ": " + l.length + " changes"); l.filter((o, i) => { const k = (x) => x ? JSON.stringify({ ...x, t: 0, y: 0 }) : ''; return o.ev || i === l.length - 1 || k(o) !== k(l[i - 1]); }).slice(0, 70).forEach((o) => console.log("     " + line(o))); }

const home = async () => { for (let i = 0; i < 80 && !await run("return !!(window.CD_TEST && CD_TEST.state().view === 'home' && document.readyState === 'complete')"); i++) await sleep(500); };
const pull = (y1, y2, s, hold) => wd("POST", S + "/actions", { actions: [{ type: "pointer", id: "f", parameters: { pointerType: "touch" }, actions: [{ type: "pointerMove", duration: 0, x: 200, y: y1 }, { type: "pointerDown", button: 0 }, { type: "pause", duration: 60 }, { type: "pointerMove", duration: s * 1000, x: 200, y: y2 }, { type: "pause", duration: hold }, { type: "pointerUp", button: 0 }] }] });
const touch = (x, y) => wd("POST", S + "/actions", { actions: [{ type: "pointer", id: "f", parameters: { pointerType: "touch" }, actions: [{ type: "pointerMove", duration: 0, x: Math.round(x), y: Math.round(y) }, { type: "pointerDown", button: 0 }, { type: "pause", duration: 70 }, { type: "pointerUp", button: 0 }] }] });
let off = null;
/* a finger's tap on something of the page (off: where the page begins on the glass, learned from a first tap) */
async function tapOn(sel) {
  const at = () => run("var e = document.querySelector(arguments[0]), b = e && e.getBoundingClientRect(); return b ? [b.left + b.width / 2, b.top + b.height / 2] : null", sel), p = await at(); if (!p) { console.log("  nothing to tap: " + sel); return; }
  if (off === null) off = 60;
  await run("window.__touch = null"); await touch(p[0], p[1] + off); await sleep(900); const t = await run("return window.__touch");
  if (t && Math.abs(t[1] - p[1]) > 4) { console.log("  the page begins at " + (p[1] + off - t[1]) + " (tap on " + sel + " came to " + t + ", meant " + p + ")"); off = p[1] + off - t[1]; const p2 = await at(); if (p2) { await touch(p2[0], p2[1] + off); await sleep(900); } }
}
const brief = async (tag) => { const o = await run("return window.__now ? __now() : null"); console.log("  [" + tag + "] " + (o ? "scene on " + o.scene + " ih" + o.ih + " dvh" + o.dvh + " y" + o.y + " " + o.view + " note " + await run("var n = document.getElementById('whyNote'); return !!n && !n.hidden") : "the page is NEW: " + JSON.stringify(await run("return { ih: innerHeight, view: window.CD_TEST ? CD_TEST.state().view : document.readyState, scene: !!document.querySelector('.v-play > .act') }")))); return o; };
const ways = async (tag) => { const l = await run("var l = (window.__log || []).slice(); if (window.__log) window.__log.length = 0; return l;"), s = [...new Set(l.map((o) => o.scene))]; console.log("     " + tag + ": " + l.filter((o) => o.ev).length + " resize events, ih " + Math.min(...l.map((o) => o.ih)) + " to " + Math.max(...l.map((o) => o.ih)) + ", dvh " + Math.min(...l.map((o) => o.dvh)) + " to " + Math.max(...l.map((o) => o.dvh)) + ", scene " + s.join(" > ") + (l.length ? ", last " + line(l[l.length - 1]) : "")); };
const PLAY = "var q = arguments[0]; Object.values(CD_UNITS).concat(Object.values(window.CD_MORE || {})).some(function (x) { return (x.files || []).some(function (f) { return (f.questions || []).some(function (k) { return k.id === q; }) && (CD_TEST.play(f.id, q), true); }); });";
async function reach(url, ch) {
  await run("localStorage.setItem('latinGames.v1', arguments[0]); sessionStorage.clear(); location.href = arguments[1]", JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade: 9, chapter: ch, seen: { gloss: true } }], last: "p1", sound: false, music: false }), url);
  await sleep(1500); await home(); await run(WATCH);
}
async function wrong(q) {
  await run(PLAY, q); await sleep(900); await run("document.querySelector(CD_TEST.wrong()).click()");
  for (let i = 0; i < 60 && !await run("return CD_TEST.state().answered"); i++) { await run("var s = CD_TEST.hint(), e = s && document.querySelector(s); if (e) e.click();"); await sleep(60); }
  await sleep(2500);
}
/* what the report says: a half-way pull, "Why?", the X; then more ways to pull */
async function one(tag, dir, q) {
  const ch = +/^c(\d+)/.exec(q)[1];
  console.log("=== " + tag + " " + q);
  await reach("http://localhost:8000/" + dir + "index.html?grade=9&chapter=" + ch + "&n=" + Date.now(), ch); await wrong(q); await brief("answered"); await ways("until then"); await shot(tag + "-" + q + "-1-answered");
  const HOW = [["a half-way pull", 330, 430, .35, 60], ["a slow pull, held for two seconds", 300, 460, 1.2, 2000], ["a pull from the top of the page", 130, 260, .3, 60], ["a quick pull", 400, 520, .12, 0]];
  for (const [w, a, b, s, h] of HOW) {
    await pull(a, b, s, h); await sleep(1500); const o = await brief(w); await ways(w); if (!o) { await run(WATCH); }
    if (w === HOW[0][0]) await shot(tag + "-" + q + "-2-pulled");
    await tapOn(".why-btn"); await brief("Why? is tapped"); if (w === HOW[0][0]) await shot(tag + "-" + q + "-3-why");
    if (w === HOW[1][0]) { await pull(130, 230, .35, 60); await sleep(1300); await brief("a pull with the note open"); await ways("a pull with the note open"); }
    await tapOn("#whyNote .wp-x"); await brief("the X is tapped"); await ways("the note"); if (w === HOW[0][0]) await shot(tag + "-" + q + "-4-shut");
  }
}
const GAME = "http://localhost:8000/pages/case-detective/?grade=9&chapter=22", which = () => run("var g = performance.getEntriesByType('resource').filter(function (e) { return /game\\.js/.test(e.name); })[0]; return [window.__ver, 'game.js from ' + (g && g.transferSize ? 'the server' : 'the phone'), performance.getEntriesByType('navigation')[0].type, CD_TEST.state().view, CD_TEST.question() ? CD_TEST.question().q.id : '', !!document.querySelector('.v-play > .act')].join(', ')");
async function reload(tag) { asked.length = 0; await pull(300, 740, .5, 60); await sleep(4000); console.log("  [" + tag + "] runs: " + await which() + "; asked of the server: " + asked.slice(0, 8).join(" ") + (asked.length > 8 ? " and " + (asked.length - 8) + " more" : "")); }
let t1 = 0; const mins = () => ((Date.now() - t1) / 60000).toFixed(1);
async function keep1() {
  console.log("=== kept files: the old game is loaded, then the new one is published"); ver = "old"; t1 = Date.now();
  await reach(GAME, 22); await wrong("c22-jobs-4"); console.log("  first load runs: " + await which());
  ver = "new"; await reload("a refresh right after"); await reload("one more"); await run("location.href = '/blank.html'"); await sleep(2500); await run("location.href = arguments[0]", GAME); await sleep(5000); console.log("  [the link is opened again] runs: " + await which());
}
async function keep2() {
  console.log("=== kept files, " + mins() + " minutes after the first load"); await reach(GAME, 22); console.log("  [opened again] runs: " + await which());
  if (Date.now() - t1 < 615000) await sleep(615000 - (Date.now() - t1));
  console.log("  " + mins() + " minutes after the first load"); await wrong("c22-jobs-4").catch((e) => console.log(e.message)); await reload("a refresh"); await wrong("c22-jobs-4").catch((e) => console.log(e.message)); await reload("one more");
}
const WDA = fs.existsSync("wda/WebDriverAgentRunner-Runner.app") ? { "appium:usePreinstalledWDA": true, "appium:prebuiltWDAPath": path.resolve("wda/WebDriverAgentRunner-Runner.app") } : null;
const CAPS = { platformName: "iOS", "appium:bundleId": "com.apple.mobilesafari", "appium:automationName": "XCUITest", "appium:udid": process.env.UDID, "appium:platformVersion": process.env.IOS, "appium:noReset": true, "appium:wdaLaunchTimeout": 900000, "appium:wdaConnectionTimeout": 900000, "appium:newCommandTimeout": 3000 };
async function session() {
  for (const more of [WDA, WDA, {}, {}].filter(Boolean)) { try { const s = await wd("POST", "/session", { capabilities: { alwaysMatch: { ...CAPS, ...more } } }); S = "/session/" + s.sessionId; return; } catch (e) { console.log("no session: " + e.message.slice(0, 300)); await sleep(3000); } }
  throw new Error("no session");
}
(async () => {
  await ready(); console.log("appium is up"); const t0 = Date.now();
  await session(); console.log("iOS " + process.env.IOS + " session after " + Math.round((Date.now() - t0) / 1000) + " s " + JSON.stringify(await wd("GET", S + "/window/rect").catch((e) => e.message)));
  await wd("POST", S + "/appium/settings", { settings: { waitForIdleTimeout: 0, animationCoolOffTimeout: 0 } }).catch((e) => console.log(e.message));
  go("http://localhost:8000/README.html"); await sleep(3000); fs.writeFileSync("blank.html", "<!DOCTYPE html><html><head><title>b</title></head><body>ready</body></html>"); go("http://localhost:8000/blank.html");
  await run("return navigator.userAgent").then((v) => console.log(v)); await shot("start");
  const safe = async (f, name) => { try { await f(); } catch (e) { console.log("FAIL in " + name + ": " + e.stack); await shot("fail-" + name.replace(/\W+/g, "-")); } };
  await safe(keep1, "keep1");
  for (const [t, d, q] of [["old", "old/case-detective/", "c22-jobs-4"], ["new", "case-detective/", "c22-jobs-4"], ["new", "case-detective/", "c5-fin-2"], ["new", "case-detective/", "c3-ord-6"], ["old", "old/case-detective/", "c5-fin-2"], ["new", "case-detective/", "c17-ante-13"]]) await safe(() => one(t, d, q), t + " " + q);
  await safe(keep2, "keep2");
  await wd("DELETE", S); process.exit(0);
})().catch(async (e) => { console.log("FAIL " + e.stack); await shot("fail"); process.exit(1); });
