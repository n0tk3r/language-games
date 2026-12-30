// Temporary: does Safari on an iPhone simulator delete what a site saved after a week of Safari use without a
// visit to it? The machine's clock is moved on a day at a time; Safari is used on another site each day.
// Needs serve.js on 8201 and 8202, an Appium server on 4723, UDID and IOS in the environment, and sudo.
"use strict";
const { execFileSync, execSync } = require("child_process"), http = require("http"), A = "http://127.0.0.1:4723", UDID = process.env.UDID;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), DAYS = +(process.argv[2] || 10);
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
async function session() {
  const s = await wd("POST", "/session", { capabilities: { alwaysMatch: { platformName: "iOS", browserName: "Safari", "appium:automationName": "XCUITest", "appium:udid": UDID, "appium:platformVersion": process.env.IOS, "appium:wdaLaunchTimeout": 900000, "appium:wdaConnectionTimeout": 900000, "appium:newCommandTimeout": 1200, "appium:noReset": true } } });
  S = "/session/" + s.sessionId;
}
async function again() { if (S) { await wd("DELETE", S).catch(() => {}); } S = ""; await session(); }
const go = (url) => wd("POST", S + "/url", { url });
async function ready(test, n) { for (let i = 0; i < (n || 60); i++) { if (await run(test).catch(() => false)) { return true; } await sleep(500); } return false; }
const sh = (cmd) => { try { return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim(); } catch (e) { return "ERR " + String(e.stderr || e.message).trim().slice(0, 300); } };
const hardKill = () => ["MobileSafari", "com.apple.WebKit.Networking", "com.apple.WebKit.WebContent"].forEach((n) => { try { execFileSync("pkill", ["-9", "-f", n], { stdio: "ignore" }); } catch (e) { /* none */ } });
const GAME = "http://localhost:8201/", OTHER = "http://127.0.0.1:8202/", out = [];
const say = (s) => { out.push(s); console.log(s); };
const two = (n) => String(n).padStart(2, "0");
/* the machine's clock, set to a moment (UTC) */
function setClock(ms) {
  const d = new Date(ms);
  return sh("sudo date -u " + two(d.getUTCMonth() + 1) + two(d.getUTCDate()) + two(d.getUTCHours()) + two(d.getUTCMinutes()) + d.getUTCFullYear() + "." + two(d.getUTCSeconds()));
}
const KEYS = "var o = {}, i, k; for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); o[k] = localStorage.getItem(k).length; } return { keys: o, cookie: document.cookie, now: new Date().toISOString() };";
async function tap(url, tag) {
  await go(url + "__tap.html"); await ready("return !!window.__tap");
  await run("mobile: tap", { x: 200, y: 420 }).catch((e) => say("  tap failed: " + e.message));
  await sleep(800);
  say("  " + tag + ": tapped " + JSON.stringify(await run("return window.__tap")) + " " + JSON.stringify(await run(KEYS)));
}
async function peek(url, tag) {
  await go(url + "__peek.html"); await ready("return document.readyState === 'complete'");
  const o = await run(KEYS);
  say("  " + tag + ": " + JSON.stringify(o));
  return o;
}

(async () => {
  await up(); await session();
  const real0 = Date.now(), mono0 = process.hrtime.bigint();
  say("clock at the start: " + sh("date -u") + " | network time off: " + sh("sudo systemsetup -setusingnetworktime off 2>&1 | tail -1"));
  say("day 0: a player is added on the game's site and the site is used (a tap); the other site is used too");
  await go(GAME + "index.html"); await ready("return !!(window.LatinPlayers && document.readyState === 'complete')");
  await run("var p = LatinPlayers.add({ name: 'Tester', grade: 8, chapter: 22 }); LatinPlayers.choose(p.id); document.cookie = 'kept=yes; max-age=31536000; path=/'; return p.id;");
  await tap(GAME, "game site");
  await tap(OTHER, "other site");
  try {
    for (let day = 1; day <= DAYS; day++) {
      const elapsed = Number((process.hrtime.bigint() - mono0) / 1000000n);
      const set = setClock(real0 + elapsed + day * 86400e3);
      hardKill(); await sleep(2500); await again();
      say("day " + day + ": clock " + sh("date -u") + (set.indexOf("ERR") === 0 ? " (" + set + ")" : ""));
      await tap(OTHER, "other site");
      await sleep(12000);
      /* a look at the game's site without touching it: a page that is only loaded is not a use of the site */
      const o = await peek(GAME, "game site, looked at only");
      if (!o.keys["latinGames.v1"]) { say("  THE PLAYERS ARE GONE on day " + day); }
    }
  } catch (e) { say("stopped: " + e.message); }
  const elapsed = Number((process.hrtime.bigint() - mono0) / 1000000n);
  say("clock set back: " + setClock(real0 + elapsed) + " | " + sh("date -u") + " | " + sh("sudo systemsetup -setusingnetworktime on 2>&1 | tail -1"));
  console.log("==== the whole run again, in one piece ====\n" + out.join("\n"));
  await wd("DELETE", S).catch(() => {});
})().catch((e) => { console.log("FAIL " + e.stack); console.log(out.join("\n")); process.exit(1); });
