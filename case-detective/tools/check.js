#!/usr/bin/env node
/* Case Detective: checks before publishing. Run: node case-detective/tools/check.js (from anywhere).
 *
 * No browser and no dependencies; it takes about a second. It looks for the mistakes that break the game for
 * every player at once and that nothing else in the repository would catch:
 *   - scripts: every .js file of the site parses;
 *   - pages:   every file a page names (a script, a style sheet, a link, a picture) is in the repository, spelled
 *              letter for letter as the page spells it (the site's host tells capitals from small letters, a Mac
 *              or Windows disk does not), by a relative path; no page and no style sheet loads anything from
 *              another site; the three game pages state their content security policy and hold no script or
 *              handler of their own, which it would refuse;
 *   - courses: every unit file and add-on that js/courses.js names has a path the game's loader takes, is there,
 *              loads in a bare window and registers under its own chapter (CD_UNITS, CD_MORE); no file in
 *              js/units/ is left unnamed (it would be published and never played);
 *   - files:   every case file has the shape the game plays: an id the save can keep, a briefing, questions;
 *              every question an id, two options or more, each with its key and label, and exactly one option
 *              with the answer's key; a tile question its translation and its decoys; a training case its
 *              sentence, suspects, closing line and steps of the kinds the game plays; a recap a list of entries;
 *   - ids:     no file id is used twice in the game (stars are kept by file id), no question id twice in a file;
 *   - cases:   every case of js/courses-cases.js names files that exist.
 * It does not check the Latin or the teaching texts.
 * Prints a summary and exits with 1 on any failure. */
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");

var GAME = path.resolve(__dirname, ".."), ROOT = path.resolve(GAME, "..");
var fails = [], counts = {}, nFiles = 0, nQuestions = 0;
function ok(cond, what) {
  var group = what.split(":")[0];
  counts[group] = (counts[group] || 0) + 1;
  if (!cond) { fails.push(what); }
  return !!cond;
}
function rel(p) { return path.relative(ROOT, p).split(path.sep).join("/"); }
function read(p) { return fs.readFileSync(p, "utf8"); }
/* the file is there under exactly this spelling, folder by folder */
function exact(p) {
  var dir = path.dirname(p);
  try {
    if (fs.readdirSync(dir).indexOf(path.basename(p)) < 0) { return false; }
  } catch (e) { return false; }
  return dir === ROOT || dir.length <= ROOT.length || exact(dir);
}
function walk(dir, out) {
  fs.readdirSync(dir).forEach(function (name) {
    var p = path.join(dir, name);
    if (name === ".git" || name === "node_modules") { return; }
    if (fs.statSync(p).isDirectory()) { walk(p, out); } else { out.push(p); }
  });
  return out;
}
var all = walk(ROOT, []);

/* ------------------------------------------------------------------ scripts */
all.filter(function (p) { return /\.js$/.test(p); }).forEach(function (p) {
  var good = true;
  try { new vm.Script(read(p), { filename: p }); } catch (e) { good = false; }
  ok(good, "scripts: " + rel(p) + " parses");
});

/* ------------------------------------------------------------------ pages */
var OWN_SITE = /^https:\/\/(github\.com\/n0tk3r|n0tk3r\.github\.io)\//;
all.filter(function (p) { return /\.html$/.test(p); }).forEach(function (p) {
  var html = read(p), re = /<(script|link|a|img|use|source|audio|iframe)\b[^>]*?\s(?:src|href)="([^"]*)"/g, m;
  while ((m = re.exec(html))) {
    var tag = m[1], u = m[2].replace(/[?#].*$/, "");
    if (!u) { continue; }                                             /* a link to the page itself */
    if (/^data:/i.test(u) || /^mailto:/i.test(u)) { continue; }
    if (/^[a-z][a-z0-9+.\-]*:|^\/\//i.test(u)) {
      /* a link may lead to another site; a page must not load anything from one */
      ok(tag === "a" || OWN_SITE.test(u), "pages: " + rel(p) + " loads nothing from another site (" + m[2] + ")");
      continue;
    }
    if (!ok(u.charAt(0) !== "/", "pages: " + rel(p) + " names " + u + " by a relative path")) { continue; }
    var t;
    try { t = path.resolve(path.dirname(p), decodeURIComponent(u)); } catch (e) { t = path.resolve(path.dirname(p), u); }
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) { t = path.join(t, "index.html"); }
    ok(exact(t), "pages: " + rel(p) + " names " + u + ", and the file is there, letter for letter");
  }
});
/* The three game pages carry a content security policy: only the site's own scripts run, and nothing is asked of
   another site. A script or a handler written into the page itself would be refused by it, so there is none. */
["case-detective/index.html", "climb-to-consul/index.html", "row-the-endings/index.html"].forEach(function (name) {
  var p = path.join(ROOT, name);
  if (!ok(fs.existsSync(p), "pages: " + name + " is there")) { return; }
  var html = read(p), head = html.slice(0, html.indexOf("</head>"));
  var pol = /<meta http-equiv="Content-Security-Policy" content="([^"]*)">/.exec(head);
  ok(pol && /(^|; )default-src 'none'(;|$)/.test(pol[1]) && /(^|; )script-src 'self'(;|$)/.test(pol[1]) && /(^|; )base-uri 'none'(;|$)/.test(pol[1]),
    "pages: " + name + " carries the policy (default-src 'none', script-src 'self', base-uri 'none')");
  ok(pol && head.indexOf(pol[0]) < (head.search(/<link\b|<script\b|<style\b/) < 0 ? head.length : head.search(/<link\b|<script\b|<style\b/)), "pages: " + name + " states the policy before anything is loaded");
  ok(/<meta name="referrer" content="same-origin">/.test(head), "pages: " + name + " sends no referrer to another site");
  ok(!/<script\b(?![^>]*\ssrc=)[^>]*>/i.test(html), "pages: " + name + " holds no script of its own (the policy would refuse it)");
  ok(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(html.replace(/<svg[\s\S]*?<\/svg>/g, "")), "pages: " + name + " holds no handler in its markup");
  ok(!/\shref="javascript:/i.test(html), "pages: " + name + " holds no javascript: link");
});
all.filter(function (p) { return /\.css$/.test(p); }).forEach(function (p) {
  var css = read(p);
  ok(!/@import\b/.test(css) && !/url\(\s*["']?(?:[a-z][a-z0-9+.\-]*:)?\/\//i.test(css), "pages: " + rel(p) + " loads nothing from another site");
});

/* ------------------------------------------------------------------ the game's data, in a bare window */
function world() {
  var w = { console: console, setTimeout: setTimeout, clearTimeout: clearTimeout };
  w.window = w; w.self = w; w.globalThis = w;
  w.document = { addEventListener: function () {}, createElement: function () { return {}; } };
  w.addEventListener = function () {};
  return vm.createContext(w);
}
function load(ctx, file) {
  try { vm.runInContext(read(path.join(GAME, file)), ctx, { filename: file }); return true; } catch (e) { return ok(false, "courses: " + file + " loads (" + e.message + ")"); }
}
var W = world();
["js/data.js", "js/courses.js", "js/courses-cases.js", "js/cases.js"].forEach(function (f) { load(W, f); });
var D = W.CD_DATA, C = W.CD_COURSES;
ok(D && Array.isArray(D.files) && D.inspector && D.inspector.lines, "courses: js/data.js sets CD_DATA with its files and the Inspector's lines");
ok(C && Array.isArray(C.grades) && Array.isArray(C.units) && C.chapters, "courses: js/courses.js sets CD_COURSES with grades, units and chapters");
if (!D || !C || !Array.isArray(D.files) || !Array.isArray(C.units) || !Array.isArray(C.grades) || !C.chapters) { done(); }

/* ------------------------------------------------------------------ files */
var ID_RE = /^[A-Za-z0-9_:.\-]{1,60}$/;     /* the ids the game's save keeps (js/game.js) */
var UNIT_RE = /^js\/units\/[A-Za-z0-9_-]+\.js$/;   /* the paths its loader takes */
var STEPS = ["say", "tap", "pick", "answer"];
var fileIds = {};
function isText(s) { return typeof s === "string" && s.length > 0; }
function checkFile(f, where) {
  var at = where + ", file " + (f && typeof f.id === "string" ? f.id : "?");
  if (!ok(f && typeof f === "object" && typeof f.id === "string" && ID_RE.test(f.id), "files: " + at + " has an id the save can keep")) { return; }
  nFiles++;
  ok(!fileIds[f.id], "ids: the file id " + f.id + " is used once (" + where + (fileIds[f.id] ? " and " + fileIds[f.id] : "") + ")");
  fileIds[f.id] = where;
  ok(isText(f.title), "files: " + at + " has a title");
  ok(Array.isArray(f.briefing) && f.briefing.length > 0 && f.briefing.every(function (b) { return b && typeof b.say === "string"; }), "files: " + at + " has a briefing, each line with its words (say)");
  ok(f.recap === undefined || (f.recap && typeof f.recap === "object" && (f.recap.items === undefined || Array.isArray(f.recap.items))), "files: " + at + " has a recap whose items are a list");
  ok(f.recap === undefined || !f.recap || !Array.isArray(f.recap.items) || f.recap.items.every(function (it) { return it && typeof it === "object"; }), "files: " + at + " has a recap whose items are entries");
  if (f.training !== undefined) {
    /* (the game leaves out a training case of another shape, js/game.js, cleanFile: here it is a failure) */
    var t = f.training, whole = t && typeof t === "object";
    ok(whole && isText(t.id), "files: " + at + " has a training case with an id");
    ok(whole && Array.isArray(t.words) && t.words.length > 0 && t.words.every(function (w) { return w && typeof w === "object" && typeof w.w === "string"; }), "files: " + at + " has a training case with its sentence (words)");
    ok(whole && Array.isArray(t.suspects) && t.suspects.length >= 2 && t.suspects.every(function (o) { return o && typeof o === "object" && typeof o.k === "string" && typeof o.label === "string"; }), "files: " + at + " has a training case with two suspects or more, each with its key (k) and label");
    ok(whole && t.outro && typeof t.outro.say === "string", "files: " + at + " has a training case with its closing line (outro.say)");
    ok(whole && Array.isArray(t.steps) && t.steps.length > 0 && t.steps.every(function (s) {
      return s && typeof s === "object" && STEPS.indexOf(s.kind) >= 0 && typeof s.say === "string" && (s.kind !== "tap" || typeof s.target === "number") && (s.kind !== "answer" || typeof s.answer === "string") &&
        (s.kind !== "pick" || (Array.isArray(s.choices) && s.choices.length >= 2 && s.choices.every(function (c) { return c && typeof c.label === "string"; })));
    }), "files: " + at + " has a training case whose steps the game knows, each with its words (say) and what it asks");
  }
  if (!ok(Array.isArray(f.questions) && f.questions.length > 0, "files: " + at + " has questions")) { return; }
  var qIds = {};
  f.questions.forEach(function (q, i) {
    var qa = at + ", question " + (q && typeof q.id === "string" ? q.id : "number " + (i + 1));
    if (!ok(q && typeof q === "object" && isText(q.id), "files: " + qa + " has an id")) { return; }
    nQuestions++;
    ok(!qIds[q.id], "ids: " + qa + " has an id used once in its file");
    qIds[q.id] = true;
    ok(q.words === undefined || (Array.isArray(q.words) && q.words.every(function (w) { return w && typeof w === "object" && isText(w.w); })), "files: " + qa + " has words that are a list of words");
    ok(q.clues === undefined || (Array.isArray(q.clues) && q.clues.every(function (c) { return c && typeof c.say === "string"; })), "files: " + qa + " has clues, each with its words (say)");
    if (q.kind === "translate") {
      ok(isText(q.translation) && Array.isArray(q.decoys) && q.decoys.length >= 2, "files: " + qa + " (a tile question) has a translation and two decoys or more");
      return;
    }
    var opts = Array.isArray(q.options) ? q.options : [];
    ok(opts.length >= 2 && opts.every(function (o) { return o && typeof o === "object" && isText(o.k) && isText(o.label); }), "files: " + qa + " has two options or more, each with its key (k) and label");
    ok(typeof q.answer === "string" && opts.filter(function (o) { return o && o.k === q.answer; }).length === 1, "files: " + qa + " has exactly one option with the answer's key");
    ok(opts.every(function (o, j) { return !o || opts.every(function (x, n) { return n === j || !x || x.k !== o.k; }); }), "files: " + qa + " has no option key twice");
  });
}

/* chapter 2 is CD_DATA itself; every other chapter is a unit file, and any chapter may have add-ons */
D.files.forEach(function (f) { checkFile(f, "js/data.js"); });
var named = {};
C.units.forEach(function (e) {
  var ch = String(e && e.chapter), ctx = world(), list = [];
  if (!ok(e && typeof e === "object" && +e.chapter >= 1 && Math.floor(+e.chapter) === +e.chapter, "courses: js/courses.js units name a chapter (" + ch + ")")) { return; }
  if (e.src !== undefined) { list.push(String(e.src)); }
  (Array.isArray(e.more) ? e.more : []).forEach(function (m) { list.push(String(m)); });
  ok(C.chapters[ch] && typeof C.chapters[ch] === "object", "courses: chapter " + ch + " has its titles in chapters");
  ok(C.grades.some(function (g) { return g && +g.grade === +e.grade && +e.chapter >= +g.first && +e.chapter <= +g.last; }), "courses: chapter " + ch + " lies in the course of its grade");
  list.forEach(function (src) {
    ok(!named[src], "courses: " + src + " is named once");
    named[src] = true;
    if (!ok(UNIT_RE.test(src), "courses: " + src + " is a path the loader takes")) { return; }
    if (!ok(exact(path.join(GAME, src)), "courses: " + src + " is there, letter for letter")) { return; }
    load(ctx, src);
  });
  var U = ctx.CD_UNITS && typeof ctx.CD_UNITS === "object" ? ctx.CD_UNITS : {}, M = ctx.CD_MORE && typeof ctx.CD_MORE === "object" ? ctx.CD_MORE : {};
  if (e.src !== undefined) {
    ok(Object.keys(U).length === 1 && U[ch] && Array.isArray(U[ch].files), "courses: " + e.src + " sets CD_UNITS[\"" + ch + "\"] and no other chapter (it sets " + (Object.keys(U).join(", ") || "none") + ")");
  }
  var more = Object.keys(M);
  ok(more.length === (Array.isArray(e.more) ? e.more.length : 0), "courses: chapter " + ch + " has one CD_MORE entry for each of its add-on files (" + more.length + " for " + (Array.isArray(e.more) ? e.more.length : 0) + ")");
  more.forEach(function (k) { ok(M[k] && +M[k].chapter === +e.chapter && Array.isArray(M[k].files), "courses: the add-on " + k + " names chapter " + ch + " and has files"); });
  ((U[ch] && U[ch].files) || []).forEach(function (f) { checkFile(f, String(e.src)); });
  more.forEach(function (k) { ((M[k] && M[k].files) || []).forEach(function (f) { checkFile(f, "add-on " + k); }); });
});
fs.readdirSync(path.join(GAME, "js/units")).forEach(function (name) {
  ok(named["js/units/" + name], "courses: js/units/" + name + " is named by js/courses.js");
});

/* ------------------------------------------------------------------ cases */
/* (the files "Every noun" and "Every verb" are made by the game itself: <chapter id>-nouns, -verbs) */
(Array.isArray(C.cases) ? C.cases : []).forEach(function (c) {
  ok(c && isText(c.id) && Array.isArray(c.files) && c.files.length > 0, "cases: a case has an id and files (" + (c && c.id) + ")");
  ((c && c.files) || []).forEach(function (id) { ok(fileIds[id] || /-(nouns|verbs)$/.test(String(id)), "cases: case " + c.id + " names the file " + id + ", which a unit has"); });
});

done();

/* ------------------------------------------------------------------ summary */
function done() {
  var total = Object.keys(counts).reduce(function (s, k) { return s + counts[k]; }, 0);
  console.log("Case Detective checks: " + nFiles + " case files, " + nQuestions + " questions");
  Object.keys(counts).sort().forEach(function (k) { console.log("  " + (k + ":                ").slice(0, 16) + counts[k]); });
  if (fails.length) {
    var uniq = fails.filter(function (f, i) { return fails.indexOf(f) === i; });
    console.log("\nFAILED " + fails.length + " of " + total + " checks (" + uniq.length + " different):");
    uniq.slice(0, 60).forEach(function (f) { console.log("  - " + f); });
    process.exit(1);
  }
  console.log("All " + total + " checks passed.");
  process.exit(0);
}
