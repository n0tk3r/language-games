// the game in Safari on an iPhone simulator: what a finger that drags the page down does to it (temporary)
"use strict";
const fs = require("fs"), { execFileSync } = require("child_process"), http = require("http"), A = "http://127.0.0.1:4723";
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
const run = (script, ...args) => wd("POST", S + "/execute/sync", { script, args });
const drag = (x1, y1, x2, y2, s) => run("mobile: dragFromToForDuration", { duration: s || .1, fromX: x1, fromY: y1, toX: x2, toY: y2 });
async function shot(name) {
  try {
    fs.writeFileSync("s.png", Buffer.from(await wd("GET", S + "/screenshot"), "base64")); execFileSync("sips", ["-Z", "640", "-s", "format", "jpeg", "-s", "formatOptions", "60", "s.png", "--out", "s.jpg"], { stdio: "ignore" });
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
async function log(tag) { const l = await run("var l = window.__log || []; window.__log && (window.__log.length = 0); return l;"); console.log("  -- " + tag + ": " + l.length + " changes"); l.slice(0, 60).forEach((o) => console.log("     " + line(o))); }

async function one(tag, dir, q, how, css) {
  const ch = +/^c(\d+)/.exec(q)[1], url = "http://localhost:8000/" + dir + "index.html?grade=9&chapter=" + ch;
  console.log("=== " + tag + " " + q + " " + how);
  await wd("POST", S + "/url", { url });
  await run("localStorage.setItem('latinGames.v1', arguments[0])", JSON.stringify({ v: 1, players: [{ id: "p1", name: "Tester", color: "#b4441c", grade: 9, chapter: ch, seen: { gloss: true } }], last: "p1", sound: false, music: false }));
  await wd("POST", S + "/url", { url: url + "&n=" + Date.now() });
  for (let i = 0; i < 60 && !await run("return !!(window.CD_TEST && CD_TEST.state().view === 'home' && document.readyState === 'complete')"); i++) await sleep(500);
  if (css) await run("var s = document.createElement('style'); s.textContent = arguments[0]; document.head.appendChild(s);", css);
  await run(WATCH); await now("casebook");
  for (let i = 0; i < 3; i++) await drag(200, 620, 200, 260); await sleep(1200); await now("casebook scrolled"); await shot(tag + "-0-scrolled"); await log("scrolling down");
  await run("var q = arguments[0]; Object.values(CD_UNITS).concat(Object.values(window.CD_MORE || {})).some(function (x) { return (x.files || []).some(function (f) { return (f.questions || []).some(function (k) { return k.id === q; }) && (CD_TEST.play(f.id, q), true); }); });", q);
  await sleep(900); await now("question");
  if (how === "wrong") await run("document.querySelector(CD_TEST.wrong()).click()");
  for (let i = 0; i < 60 && !await run("return CD_TEST.state().answered"); i++) { await run("var s = CD_TEST.hint(), e = s && document.querySelector(s); if (e) e.click();"); await sleep(60); }
  await sleep(2500); await now("answered"); await log("question and answer"); await shot(tag + "-1-answered");
  await drag(200, 330, 200, 620); await sleep(1600); await now("first drag down"); await log("first drag"); await shot(tag + "-2-first-drag");
  await drag(200, 330, 200, 700); await sleep(4000); await now("second drag down"); await log("second drag"); await shot(tag + "-3-second-drag");
}
const CAPS = { platformName: "iOS", browserName: "Safari", "appium:automationName": "XCUITest", "appium:udid": process.env.UDID, "appium:platformVersion": process.env.IOS, "appium:noReset": true,
  "appium:wdaLaunchTimeout": 900000, "appium:wdaConnectionTimeout": 900000, "appium:newCommandTimeout": 600 };
async function session() { const s = await wd("POST", "/session", { capabilities: { alwaysMatch: CAPS } }); S = "/session/" + s.sessionId; }
(async () => {
  await ready(); console.log("appium is up");
  await session(); console.log("iOS " + process.env.IOS + " " + JSON.stringify(await wd("GET", S + "/window/rect").catch((e) => e.message)));
  await one("live", "live/case-detective/", "c22-jobs-4", "wrong");
  await one("fix", "case-detective/", "c22-jobs-4", "wrong");
  await one("live2", "live/case-detective/", "c17-ante-13", "wrong");
  await one("fix2", "case-detective/", "c17-ante-13", "wrong");
  await run("localStorage.setItem('kept', 'yes')"); await wd("DELETE", S); S = "";
  await session(); await wd("POST", S + "/url", { url: "http://localhost:8000/index.html" }); console.log("a second session: localStorage " + await run("return localStorage.getItem('kept') + ' ' + Object.keys(localStorage)")); await wd("DELETE", S);
})().catch(async (e) => { console.log("FAIL " + e.stack); if (S) await shot("fail"); process.exit(1); });
