// Temporary, on this branch only (never merged): the saved players and an update in Safari on an iPhone
// simulator, without a driver. Pages are opened with "xcrun simctl openurl", as a link tapped in another app is,
// and every page tells this server what it sees through a small script the server adds to it.
//   UDID=<simulator> node run.js <dir A, the older release> <dir B, the newer one>
// Each port is an origin of its own (its own cache and storage) with its own switch from A to B, served the way
// GitHub Pages serves (ten minutes of cache, ETag, Last-Modified, 304). Every script says which copy it came
// from (window.__V), every page too (meta x-ver).
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execFileSync, execSync } = require("child_process");
const DIRS = { A: path.resolve(process.argv[2]), B: path.resolve(process.argv[3]) }, UDID = process.env.UDID || "booted";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".m4a": "audio/mp4", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8" };
const BORN = { A: new Date(Date.now() - 3 * 3600e3), B: null }, memo = {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T0 = Date.now(), clock = () => ((Date.now() - T0) / 1000).toFixed(1).padStart(6) + "s";
const say = (s) => console.log(clock() + "  " + s);

/* ------------------------------------------------------------ what every page runs */
const PROBE = "(" + function () {
  if (window.__probe) { return; }
  var n = 0, t0 = Date.now(), pid = t0 + "-" + Math.floor(Math.random() * 1e6);
  function snap(tag) {
    var o = { tag: tag, pid: pid, path: location.pathname + location.search + location.hash, t: Date.now() - t0, vis: document.visibilityState };
    try { o.ver = (document.querySelector('meta[name="x-ver"]') || {}).content || "?"; } catch (e) { o.ver = "?"; }
    try { o.nav = performance.getEntriesByType("navigation")[0].type; } catch (e) { o.nav = "?"; }
    var V = window.__V || {}, a = 0, b = 0, k;
    for (k in V) { if (V[k] === "A") { a++; } else { b++; } }
    o.scripts = "A" + a + " B" + b;
    try {
      o.keys = Object.keys(window.localStorage).sort().join(",");
      var L = JSON.parse(window.localStorage.getItem("latinGames.v1") || "null");
      o.players = L && L.players ? L.players.map(function (p) { return p.id + ":" + p.name; }).join(",") : "NONE";
      o.last = L ? L.last : "";
      var C = JSON.parse(window.localStorage.getItem("caseDetective.v1") || "null");
      o.stars = C && C.progress ? Object.keys(C.progress).map(function (id) { var s = C.progress[id].stars || {}, t = 0, f; for (f in s) { t += s[f]; } return id + "=" + t; }).join(",") : "NONE";
      o.mark = window.localStorage.getItem("probe.mark") || "";
    } catch (e) { o.err = String(e); }
    try { o.started = window.CD_STARTED === true; } catch (e) { /* ignore */ }
    try { o.desk = (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 110); } catch (e) { /* ignore */ }
    return o;
  }
  function send(o) {
    var s = document.createElement("script");
    s.src = "/__r.js?i=" + (n++) + "&d=" + encodeURIComponent(JSON.stringify(o));
    s.onload = s.onerror = function () { try { s.parentNode.removeChild(s); } catch (e) { /* ignore */ } };
    document.head.appendChild(s);
  }
  function exec(c) {
    if (!c) { return; }
    var LP = window.LatinPlayers;
    if (c.act === "seed") {
      /* a player with three stars, written the way the pages write them */
      try {
        var p = LP.add({ name: "Tester", grade: 8, chapter: 22 });
        LP.choose(p.id);
        var o = { v: 2, progress: {}, piece: 1 };
        o.progress[p.id] = { stars: { "c22-fifth": 3 }, solo: {}, seen: {} };
        window.localStorage.setItem("caseDetective.v1", JSON.stringify(o));
        window.localStorage.setItem("probe.mark", c.mark || "m");
      } catch (e) { send({ tag: c.tag, err: String(e) }); return; }
      send(snap(c.tag));
    } else if (c.act === "snap") { send(snap(c.tag)); }
    else if (c.act === "reload") { window.location.reload(); }
    else if (c.act === "chapter") {
      try { var cur = LP.current(); LP.update(cur.id, { chapter: c.n }); } catch (e) { send({ tag: c.tag, err: String(e) }); return; }
      setTimeout(function () { send(snap(c.tag)); }, 4000);
    } else if (c.act === "facts") {
      var out = snap(c.tag);
      out.ua = navigator.userAgent; out.standalone = String(navigator.standalone); out.cookies = navigator.cookieEnabled; out.secure = window.isSecureContext;
      var st = navigator.storage, done = function () { send(out); };
      if (!st || !st.persisted) { out.storage = "no navigator.storage"; done(); return; }
      st.persisted().then(function (was) { out.persisted = was; return st.estimate ? st.estimate() : null; })
        .then(function (e) { if (e) { out.quota = e.quota; out.usage = e.usage; } return st.persist ? st.persist() : null; })
        .then(function (now) { out.persistAnswer = now; return st.getDirectory ? st.getDirectory().then(function () { out.opfs = "ok"; }, function (e) { out.opfs = String(e); }) : null; })
        .then(done, function (e) { out.storageErr = String(e); done(); });
    }
  }
  window.__probe = { exec: exec };
  function poll() {
    var s = document.createElement("script");
    s.src = "/__cmd.js?pid=" + pid + "&i=" + (n++);
    s.onload = s.onerror = function () { try { s.parentNode.removeChild(s); } catch (e) { /* ignore */ } setTimeout(poll, 600); };
    document.head.appendChild(s);
  }
  function hello() { send(snap("load")); poll(); }
  if (document.readyState === "complete") { setTimeout(hello, 1500); } else { window.addEventListener("load", function () { setTimeout(hello, 1500); }); }
} + ")();";

/* ------------------------------------------------------------ the server */
function entity(ver, rel) {
  const key = ver + ":" + rel;
  if (memo[key]) { return memo[key]; }
  const file = path.join(DIRS[ver], rel);
  if (!file.startsWith(DIRS[ver]) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { return null; }
  let body = fs.readFileSync(file);
  if (/\.js$/.test(rel)) { body = Buffer.concat([body, Buffer.from("\n;(window.__V = window.__V || {})[" + JSON.stringify(rel) + "] = " + JSON.stringify(ver) + ";\n")]); }
  if (/\.html$/.test(rel)) { body = Buffer.from(body.toString("utf8").replace("</head>", '<meta name="x-ver" content="' + ver + '"></head>').replace("</body>", '<script src="/__probe.js"></script></body>')); }
  return (memo[key] = { body, etag: 'W/"' + crypto.createHash("sha1").update(body).digest("hex").slice(0, 16) + '"', type: TYPES[path.extname(rel)] || "application/octet-stream" });
}
const sites = {};
function site(port) {
  const s = sites[port] = { port, cur: "A", log: [], reports: [], cmds: [] };
  const js = (res, text) => { res.writeHead(200, { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-store" }); res.end(text); };
  http.createServer((req, res) => {
    const u = new URL(req.url, "http://x");
    if (u.pathname === "/__probe.js") { js(res, PROBE); return; }
    /* (a command goes to the page it was meant for: the one whose report came last; older tabs of the same site ask too) */
    if (u.pathname === "/__cmd.js") {
      const who = u.searchParams.get("pid"), i = s.cmds.findIndex((c) => !c.to || c.to === who), c = i >= 0 ? s.cmds.splice(i, 1)[0] : null;
      js(res, c ? "window.__probe.exec(" + JSON.stringify(c) + ");" : "");
      return;
    }
    if (u.pathname === "/__r.js") {
      let o = null;
      try { o = JSON.parse(u.searchParams.get("d")); } catch (e) { o = { tag: "bad report" }; }
      o.at = Date.now();
      s.reports.push(o);
      js(res, "");
      return;
    }
    let rel = decodeURIComponent(u.pathname).replace(/^\/+/, "");
    if (rel === "" || rel.endsWith("/")) { rel += "index.html"; }
    const e = entity(s.cur, rel), born = BORN[s.cur] || new Date();
    const cond = req.headers["if-none-match"] ? "etag" : req.headers["if-modified-since"] ? "since" : "";
    if (!e) { s.log.push({ p: rel, v: s.cur, s: 404, c: cond }); res.writeHead(404, { "content-type": "text/plain" }); res.end("not found"); return; }
    const head = {
      "server": "GitHub.com", "content-type": e.type, "last-modified": born.toUTCString(), "access-control-allow-origin": "*",
      "etag": e.etag, "expires": new Date(Date.now() + 600e3).toUTCString(), "cache-control": "max-age=600", "accept-ranges": "bytes",
      "age": "0", "vary": "Accept-Encoding", "date": new Date().toUTCString()
    };
    const same = req.headers["if-none-match"] ? req.headers["if-none-match"] === e.etag : req.headers["if-modified-since"] ? new Date(req.headers["if-modified-since"]) >= new Date(born.toUTCString()) : false;
    s.log.push({ p: rel, v: s.cur, s: same ? 304 : 200, c: cond });
    if (same) { res.writeHead(304, head); res.end(); return; }
    head["content-length"] = e.body.length;
    res.writeHead(200, head);
    res.end(req.method === "HEAD" ? undefined : e.body);
  }).listen(port);
  return s;
}

/* ------------------------------------------------------------ the phone */
function sim() { try { return execFileSync("xcrun", ["simctl"].concat([].slice.call(arguments)), { encoding: "utf8", timeout: 120000 }); } catch (e) { return "ERR " + String(e.stderr || e.message).slice(0, 300); } }
function openurl(url) { const r = sim("openurl", UDID, url); if (r.indexOf("ERR") === 0) { say("openurl: " + r); } }
function quitSafari() { say("Safari closed: " + sim("terminate", UDID, "com.apple.mobilesafari").trim()); }
/* (the simulator's apps are processes of this machine: the browser, the process that owns the storage, the pages) */
function killHard() { ["MobileSafari", "com.apple.WebKit.Networking", "com.apple.WebKit.WebContent", "com.apple.WebKit.GPU"].forEach((n) => { try { execSync("pkill -9 -f " + n, { stdio: "ignore" }); } catch (e) { /* none */ } }); }
const url = (s, p) => "http://localhost:" + s.port + "/" + p;
const publish = (s) => { s.cur = "B"; if (!BORN.B) { BORN.B = new Date(); } s.log = []; };
function line(o) {
  if (!o) { return "NO REPORT"; }
  return "[" + o.tag + "] " + o.path + " | page " + o.ver + ", scripts " + o.scripts + " | players " + o.players + " last " + o.last + " | stars " + o.stars + " | keys " + o.keys + " | nav " + o.nav + (o.started === false && /case-detective/.test(o.path) ? " | GAME NOT STARTED" : "") + (o.err ? " | ERR " + o.err : "") + " | \"" + (o.desk || "") + "\"";
}
function requests(s) {
  const l = s.log; s.log = [];
  const n = (f) => l.filter(f).length;
  return l.length + " requests: " + n((x) => x.s === 200) + " whole, " + n((x) => x.s === 304) + " answered 'not changed', " + n((x) => x.c) + " asked 'changed since?'" + (l.length && l.length <= 4 ? " (" + l.map((x) => x.p).join(", ") + ")" : "");
}
/* waits for the next report with this tag (and, for a page load, an address that holds `where`) */
async function report(s, tag, where, ms) {
  const from = s.mark || 0, end = Date.now() + (ms || 45000);
  while (Date.now() < end) {
    for (let i = from; i < s.reports.length; i++) {
      const o = s.reports[i];
      if (o.tag === tag && (!where || String(o.path).indexOf(where) >= 0)) { s.mark = i + 1; if (o.pid) { s.pid = o.pid; } return o; }
    }
    await sleep(250);
  }
  s.mark = s.reports.length;
  return null;
}
async function visit(s, p, where, ms) { s.mark = s.reports.length; openurl(url(s, p)); return report(s, "load", where === undefined ? p.split("?")[0] : where, ms); }
async function ask(s, c, ms) { s.mark = s.reports.length; c.to = s.pid; s.cmds.push(c); return c.tag ? report(s, c.tag, "", ms) : null; }
/* a family that has played: a player added on the home page, three stars, the casebook opened */
async function family(s, name) {
  let o = await visit(s, "index.html", "", 90000);
  if (!o) { say(name + ": the home page never answered"); return null; }
  o = await ask(s, { act: "seed", tag: "seeded", mark: name });
  say(name + " seeded: " + line(o));
  o = await visit(s, "case-detective/index.html");
  say(name + " casebook, release A: " + line(o) + " | " + requests(s));
  return o;
}

(async () => {
  const S = {};
  ["facts", "link", "reload", "quit", "late", "kill0", "kill1", "kill2", "lazy"].forEach((n, i) => { S[n] = site(8100 + i); });
  say("iOS " + (process.env.IOS || "?") + ", simulator " + UDID);

  /* the first page of the day: Safari starts (it may show its own first screens) */
  let o = await visit(S.facts, "index.html", "", 180000);
  say("first page: " + line(o));
  if (!o) {
    say("Safari did not load the page; trying once more");
    await sleep(8000);
    o = await visit(S.facts, "index.html", "", 120000);
    say("first page, second try: " + line(o));
    if (!o) { say("GIVING UP: no page reports from Safari"); process.exit(1); }
  }
  o = await ask(S.facts, { act: "facts", tag: "facts" });
  say("facts: " + JSON.stringify(o));

  /* late: the casebook is open, the update is published; the link is opened again eleven minutes later (at the end) */
  await family(S.late, "late");
  publish(S.late);
  const lateAt = Date.now();

  /* link: the update is published and the link is opened again at once, as from a message */
  await family(S.link, "link");
  publish(S.link);
  o = await visit(S.link, "case-detective/index.html");
  say("link, update published, link opened again at once: " + line(o) + " | " + requests(S.link));
  o = await visit(S.link, "index.html");
  say("link, the home page opened by its link: " + line(o) + " | " + requests(S.link));

  /* reload: the update is published while the casebook is open; the page is reloaded once, then again */
  await family(S.reload, "reload");
  publish(S.reload);
  await ask(S.reload, { act: "reload" });
  o = await report(S.reload, "load", "case-detective");
  say("reload, first reload after the update: " + line(o) + " | " + requests(S.reload));
  await ask(S.reload, { act: "reload" });
  o = await report(S.reload, "load", "case-detective");
  say("reload, second reload: " + line(o) + " | " + requests(S.reload));

  /* lazy: the update is published while the casebook is open; the open page then fetches files it had not needed yet */
  await family(S.lazy, "lazy");
  publish(S.lazy);
  o = await ask(S.lazy, { act: "chapter", n: 5, tag: "chapter" }, 60000);
  say("lazy, another chapter chosen on the open page after the update: " + line(o) + " | " + requests(S.lazy));

  /* quit: Safari is closed, the update is published, Safari is opened on the link */
  await family(S.quit, "quit");
  await sleep(3000);
  quitSafari();
  publish(S.quit);
  await sleep(2000);
  o = await visit(S.quit, "case-detective/index.html", undefined, 90000);
  say("quit, Safari closed, update published, link opened: " + line(o) + " | " + requests(S.quit));

  /* kill: the browser and its helpers are killed outright N ms after a player was added; is the player stored? */
  for (const [name, wait] of [["kill0", 0], ["kill1", 400], ["kill2", 3000]]) {
    const s = S[name];
    o = await visit(s, "index.html", "", 90000);
    if (!o) { say(name + ": no page"); continue; }
    o = await ask(s, { act: "seed", tag: "seeded", mark: name });
    const got = Date.now();
    await sleep(wait);
    killHard();
    say(name + ": player added (" + (o ? o.players : "no report") + "), everything killed " + (Date.now() - got) + " ms after the page said so");
    await sleep(4000);
    o = await visit(s, "index.html", "", 120000);
    say(name + ", Safari opened again: " + line(o));
  }

  /* late, the end: at least eleven minutes after the update */
  const left = lateAt + (+process.env.LATE_MIN || 11) * 60000 - Date.now();
  if (left > 0) { say("waiting " + Math.round(left / 1000) + " s for the ten minutes of cache to pass"); await sleep(left); }
  o = await visit(S.late, "case-detective/index.html", undefined, 90000);
  say("late, link opened eleven minutes after the update: " + line(o) + " | " + requests(S.late));
  o = await visit(S.late, "index.html", "", 60000);
  say("late, the home page: " + line(o) + " | " + requests(S.late));
  say("done");
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
