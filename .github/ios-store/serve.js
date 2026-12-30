// Temporary test server: two copies of the site (A, the older release, and B, the newer one) served the way
// GitHub Pages serves a site (ten minutes of cache, an ETag, a Last-Modified, 304 on a matching request).
// Each port is its own origin for the browser, with its own cache and its own storage, and its own switch
// between A and B. Every script says which copy it came from (window.__V), every page too (meta x-ver).
//   node serve.js <dir A> <dir B> <port> [<port> ...]
//   GET /__ctl?swap=B   the port serves B from now on ("the update is published")
//   GET /__ctl?log=1    the requests since the last call, as JSON
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const DIRS = { A: path.resolve(process.argv[2]), B: path.resolve(process.argv[3]) }, PORTS = process.argv.slice(4).map(Number);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".m4a": "audio/mp4", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".webmanifest": "application/manifest+json" };
const BORN = { A: new Date(Date.now() - 3 * 3600e3), B: null }, memo = {};

function entity(ver, rel) {
  const key = ver + ":" + rel;
  if (memo[key]) { return memo[key]; }
  const file = path.join(DIRS[ver], rel);
  if (!file.startsWith(DIRS[ver]) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { return null; }
  let body = fs.readFileSync(file);
  if (/\.js$/.test(rel)) { body = Buffer.concat([body, Buffer.from("\n;(window.__V = window.__V || {})[" + JSON.stringify(rel) + "] = " + JSON.stringify(ver) + ";\n")]); }
  if (/\.html$/.test(rel)) { body = Buffer.from(body.toString("utf8").replace("</head>", '<meta name="x-ver" content="' + ver + '"></head>')); }
  return (memo[key] = { body, etag: 'W/"' + crypto.createHash("sha1").update(body).digest("hex").slice(0, 16) + '"', type: TYPES[path.extname(rel)] || "application/octet-stream" });
}

PORTS.forEach((port) => {
  let cur = "A", log = [];
  http.createServer((req, res) => {
    const u = new URL(req.url, "http://x"), q = u.searchParams;
    if (u.pathname === "/__ctl") {
      if (q.get("swap")) { cur = q.get("swap"); if (cur === "B" && !BORN.B) { BORN.B = new Date(); } }
      const out = q.get("log") ? log : { cur };
      if (q.get("log")) { log = []; }
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      res.end(JSON.stringify(out));
      return;
    }
    let rel = decodeURIComponent(u.pathname).replace(/^\/+/, "");
    if (rel === "" || rel.endsWith("/")) { rel += "index.html"; }
    const e = entity(cur, rel), born = BORN[cur] || new Date();
    const cond = req.headers["if-none-match"] ? "etag" : req.headers["if-modified-since"] ? "since" : "";
    if (!e) { log.push({ p: rel, v: cur, s: 404, c: cond }); res.writeHead(404, { "content-type": "text/plain" }); res.end("not found"); return; }
    const head = {
      "server": "GitHub.com", "content-type": e.type, "last-modified": born.toUTCString(), "access-control-allow-origin": "*",
      "etag": e.etag, "expires": new Date(Date.now() + 600e3).toUTCString(), "cache-control": "max-age=600", "accept-ranges": "bytes",
      "age": "0", "vary": "Accept-Encoding", "date": new Date().toUTCString()
    };
    const same = req.headers["if-none-match"] ? req.headers["if-none-match"] === e.etag : req.headers["if-modified-since"] ? new Date(req.headers["if-modified-since"]) >= new Date(born.toUTCString()) : false;
    log.push({ p: rel, v: cur, s: same ? 304 : 200, c: cond, cc: req.headers["cache-control"] || "" });
    if (same) { res.writeHead(304, head); res.end(); return; }
    head["content-length"] = e.body.length;
    res.writeHead(200, head);
    res.end(req.method === "HEAD" ? undefined : e.body);
  }).listen(port, "127.0.0.1", () => console.log("serving on " + port));
});
