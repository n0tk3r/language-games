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
let cmd = null, wait = null, n = 0;
const RC = "(function poll(){fetch('/__cmd?'+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(c){if(!c)return;var v;try{v=new Function(c.script).apply(null,c.args)}catch(e){v={__err:String(e&&e.message)}}return fetch('/__res',{method:'POST',body:JSON.stringify({id:c.id,v:v===undefined?null:v})})}).catch(function(){}).then(function(){setTimeout(poll,40)})})();";
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (u === "/__cmd") { r.setHeader("content-type", "application/json"); r.end(JSON.stringify(cmd)); return; }
  if (u === "/__res") { let t = ""; q.on("data", (d) => { t += d; }); q.on("end", () => { r.end("ok"); const j = JSON.parse(t); if (cmd && j.id === cmd.id) { cmd = null; wait(j.v); } }); return; }
  if (u === "/__rc.js") { r.setHeader("content-type", TYPE[".js"]); r.end(RC); return; }
  const f = path.join(ROOT, u.endsWith("/") ? u + "index.html" : u);
  fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; r.end(); return; } r.setHeader("content-type", TYPE[path.extname(f)] || "application/octet-stream");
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
  window.__now = function () { var v = document.querySelector(".v-play"), a = v && v.querySelector(":scope > .act"), o = { t: Math.round(performance.now() - t0), ih: innerHeight, iw: innerWidth, vv: visualViewport ? Math.round(visualViewport.height * 10) / 10 : 0 };
    Object.keys(P).forEach(function (k) { o[k] = P[k].offsetHeight; }); o.app = Math.round(document.getElementById("app").getBoundingClientRect().height); o.doc = document.documentElement.scrollHeight; o.y = Math.round(scrollY); o.scene = a ? "page" + a.offsetHeight : document.querySelector("#whyNote .act-in") ? "note" : "none"; o.view = window.CD_TEST ? CD_TEST.state().view : ""; return o; };
  addEventListener("resize", function () { var o = __now(); o.ev = "RESIZE"; L.push(o); }, true);
  (function f() { var o = __now(), k = JSON.stringify(Object.assign({}, o, { t: 0 })); if (k !== last && L.length < 900) { last = k; L.push(o); } requestAnimationFrame(f); })(); return "new";`;
const line = (o) => o ? `${o.ev || ""} t${o.t} pic${o.scene} ih${o.ih} iw${o.iw} vv${o.vv} dvh${o.dvh} svh${o.svh} lvh${o.lvh} vh${o.vh} env${o.env} app${o.app} doc${o.doc} y${o.y} ${o.view}` : "nothing";
async function now(tag) { const o = await run("return window.__now ? __now() : null"); console.log("  [" + tag + "] " + (o ? line(o) : "the page is NEW: " + JSON.stringify(await run("return { ih: innerHeight, y: scrollY, view: window.CD_TEST ? CD_TEST.state().view : document.readyState, answered: window.CD_TEST ? CD_TEST.state().answered : null, q: window.CD_TEST && CD_TEST.question() ? CD_TEST.question().q.id : null, scene: !!document.querySelector('.v-play > .act'), nav: performance.getEntriesByType('navigation')[0].type }")))); return o; }
async function log(tag) { const l = await run("var l = (window.__log || []).slice(); if (window.__log) window.__log.length = 0; return l;"); console.log("  -- " + tag + ": " + l.length + " changes"); l.filter((o, i) => { const k = (x) => x ? JSON.stringify({ ...x, t: 0, y: 0 }) : ''; return o.ev || i === l.length - 1 || k(o) !== k(l[i - 1]); }).slice(0, 70).forEach((o) => console.log("     " + line(o))); }

const home = async () => { for (let i = 0; i < 80 && !await run("return !!(window.CD_TEST && CD_TEST.state().view === 'home' && document.readyState === 'complete')"); i++) await sleep(500); };
async function one(tag, dir, q, how) {
  const ch = +/^c(\d+)/.exec(q)[1], url = "http://localhost:8000/" + dir + "index.html?grade=9&chapter=" + ch;
  console.log("=== " + tag + " " + q + " " + how);
  await run("localStorage.setItem('latinGames.v1', arguments[0]); sessionStorage.clear(); location.href = arguments[1]", JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade: 9, chapter: ch, seen: { gloss: true } }], last: "p1", sound: false, music: false }), url + "&n=" + Date.now());
  await sleep(1500); await home();
  await run(WATCH); await now("casebook");
  for (let i = 0; i < 4; i++) { await drag(200, 600, 200, 250, .35); await sleep(300); } await sleep(1000); await now("casebook scrolled"); await shot(tag + "-0-scrolled"); await log("scrolling down");
  await run("var q = arguments[0]; Object.values(CD_UNITS).concat(Object.values(window.CD_MORE || {})).some(function (x) { return (x.files || []).some(function (f) { return (f.questions || []).some(function (k) { return k.id === q; }) && (CD_TEST.play(f.id, q), true); }); });", q);
  await sleep(900); await now("question");
  if (how === "wrong") await run("document.querySelector(CD_TEST.wrong()).click()");
  for (let i = 0; i < 60 && !await run("return CD_TEST.state().answered"); i++) { await run("var s = CD_TEST.hint(), e = s && document.querySelector(s); if (e) e.click();"); await sleep(60); }
  await sleep(2500); await now("answered"); await log("question and answer"); await shot(tag + "-1-answered");
  for (let r = 1; r <= 2; r++) {
    await drag(200, 520, 200, 200, .4); await sleep(1500); await now(r + ": dragged up"); await log("drag up"); await shot(tag + "-2-up" + r);
    await drag(200, 330, 200, 420, .3); await sleep(1600); await now(r + ": a short drag down"); await log("a short drag"); await shot(tag + "-3-short" + r);
  }
  await drag(200, 520, 200, 200, .4); await sleep(1200); await run("if (window.__log) window.__log.length = 0"); await drag(200, 330, 200, 560, .4); await sleep(1600); await now("a middle drag down"); await log("a middle drag"); await shot(tag + "-4-middle");
  await drag(200, 300, 200, 740, .5); await sleep(3500); await now("a long drag down"); await log("a long drag"); await shot(tag + "-5-long");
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
  const all = async (pre) => { for (const [t, d, q, how] of [["fix", "case-detective/", "c22-jobs-4", "wrong"], ["fix2", "case-detective/", "c3-lat-8", "right"], ["live", "live/case-detective/", "c22-jobs-4", "wrong"]].slice(pre === "compact-" ? 0 : 0, pre === "compact-" ? 2 : 3)) { try { await one(pre + t, d, q, how); } catch (e) { console.log("FAIL in " + t + ": " + e.stack); await shot(pre + t + "-fail"); } } };
  await all("compact-");
  for (const bar of ["Bottom", "Top"]) {      // Safari's other two layouts (Settings, Apps, Safari, Tabs)
    try {
      await run2("mobile: terminateApp", { bundleId: "com.apple.Preferences" }).catch(() => 0);
      go("App-prefs:com.apple.mobilesafari"); await sleep(4000); await shot("settings-" + bar + "-a");
      const find = async (l) => { const e = await wd("POST", S + "/elements", { using: "-ios predicate string", value: "label == '" + l + "' AND visible == 1" }); return e.length ? Object.values(e[e.length - 1])[0] : null; };
      const seek = async (l) => { let e = null; for (let i = 0; i < 14 && !(e = await find(l)); i++) { await drag(200, 640, 200, 330, .4); await sleep(900); } return e; };
      const press = async (e) => { await wd("POST", S + "/element/" + e + "/click", {}); await sleep(2500); };
      let e = await seek("Apps"); if (e) { await press(e); await shot("settings-" + bar + "-apps"); e = await seek("Safari"); if (e) { await press(e); await shot("settings-" + bar + "-safari"); e = await seek(bar); } }
      if (!e) { const src = await wd("GET", S + "/source"); console.log("no " + bar + " in the settings: " + [...src.matchAll(/label="([^"]+)"/g)].map((m) => m[1]).filter((x, i, a) => a.indexOf(x) === i).join(" | ").slice(0, 1500)); await shot("settings-" + bar + "-b"); continue; }
      await wd("POST", S + "/element/" + e + "/click", {}); await sleep(800); await shot("settings-" + bar + "-b");
      await run2("mobile: activateApp", { bundleId: "com.apple.mobilesafari" }); await sleep(2500); await run("return innerHeight").then((v) => console.log(bar + ": innerHeight " + v));
    } catch (e) { console.log("FAIL settings " + e.stack); await shot("settings-" + bar + "-fail"); continue; }
    await all(bar.toLowerCase() + "-");
  }
  await wd("DELETE", S); process.exit(0);
})().catch(async (e) => { console.log("FAIL " + e.stack); await shot("fail"); process.exit(1); });
