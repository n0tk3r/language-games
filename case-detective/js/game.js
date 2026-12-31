/*!
 * Case Detective: the game.
 * Plain script. Needs data.js (CD_DATA), detective.js (Detective) and sfx.js (Sfx) loaded first, and
 * courses.js (CD_COURSES: the grades, the chapters, which chapters have case files) and players.js
 * (LatinPlayers: the players of the site, and the screens that choose and set up a player).
 * The case files of chapter 2 are CD_DATA itself. Every other chapter is a data file in js/units/ that sets
 * CD_UNITS["<chapter>"]; it is loaded when a player's casebook opens that chapter.
 * All Latin and all of the Inspector's lines come from the data files; only short English labels live here.
 */
(function () {
  "use strict";

  var D = window.CD_DATA, LP = window.LatinPlayers;
  if (!D || !window.Detective || !LP) { return; }
  var Sfx = window.Sfx || { play: function () {}, isMuted: function () { return true; }, setMuted: function () {} };
  var L = D.inspector.lines;
  var C = coursesOf(window.CD_COURSES);
  var CL = C.lines || {};
  var FILES = D.files;     /* the files of the player's casebook, in book order (chapter, then file) */
  var CASE_KEYS = ["nom", "gen", "dat", "acc", "abl", "voc"];
  var ROW_KEYS = ["nom", "gen", "dat", "acc", "abl", "voc"];   /* a chart's rows: the book's order */

  /* the courses from courses.js; without that file the game is the one chapter it was in 2.1 */
  function coursesOf(c) {
    if (c && c.grades && c.grades.length && c.units && c.units.length && c.chapters) { return c; }
    return {
      fallback: true,
      grades: [{ grade: 6, course: "Latin IA", first: 1, last: 8, months: [4, 5, 6, 7, 8, 8, 8, 1, 1, 1, 2, 3] }],
      chapters: {}, units: [{ chapter: 2, grade: 6 }], jobColors: {}, playerColors: ["#b4441c", "#8f5d00", "#5f6b14", "#2f6f45", "#1f5f8b", "#7a4b2a"],
      lines: { playersFirst: [D.inspector.lines.homeFirst[0]], playersBack: ["Who is on the case?"] }
    };
  }

  /* ------------------------------------------------------------ helpers */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (html !== undefined && html !== null) { n.innerHTML = html; }
    return n;
  }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* data text may carry <b>, <i> and <u>: everything else is escaped. <i> is always Latin. (A line that holds a
     player's name comes with the name escaped already, so "Tom & Jo" read "Tom &amp; Jo" in the Inspector's
     bubble: what was escaped twice is taken back to once. That makes text, never a tag.) */
  function rich(s) {
    return keep(esc(s).replace(/&lt;(\/?)([biu])&gt;/g, function (m, slash, tag) {
      return "<" + slash + tag + (tag === "i" && !slash ? ' lang="la"' : "") + ">";
    }).replace(/&amp;(amp|lt|gt|quot);/g, "&$1;"));
  }
  /* an ending such as -ae or -nt stays in one piece: a line never breaks after its hyphen */
  function keep(html) {
    return html.replace(/(^|[\s(>\u201c\u2018\/])(-[A-Za-z\u0100-\u017f]{1,5})(?![A-Za-z\u0100-\u017f])/g, '$1<span class="nw">$2</span>');
  }
  function txt(s) { return keep(esc(s)); }
  function plain(s) { return String(s || "").replace(/<\/?[biu]>/g, ""); }
  /* a line as a screen reader gets it: no tags, and a name that came escaped for the page is plain text again */
  function aloud(s) { return plain(s).replace(/&(amp|lt|gt|quot);/g, function (m, k) { return k === "amp" ? "&" : k === "lt" ? "<" : k === "gt" ? ">" : '"'; }); }
  function fill(s, map) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; }); }
  function icon(name, cls) { return '<svg class="' + (cls || "ic") + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>'; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  var lastPick = {};
  function pickLine(list, key) {
    if (!list || !list.length) { return ""; }
    var i = Math.floor(Math.random() * list.length);
    if (list.length > 1 && lastPick[key] === i) { i = (i + 1) % list.length; }
    lastPick[key] = i;
    return list[i];
  }
  function now() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function mq(q) {
    try { return window.matchMedia ? window.matchMedia(q) : { matches: false }; } catch (e) { return { matches: false }; }
  }
  var mqReduce = mq("(prefers-reduced-motion: reduce)");
  function reduced() { return !!mqReduce.matches; }
  function fileById(id) { for (var i = 0; i < FILES.length; i++) { if (FILES[i].id === id) { return FILES[i]; } } return null; }
  function selEsc(s) { return String(s).replace(/["\\]/g, "\\$&"); }
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function ordinal(n) { return n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] || "th")); }
  /* (a count that starts his sentence is spelled out up to twenty: "Fifteen case files are waiting on my desk.") */
  var NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
    "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
  function countWord(n) { return NUMBER_WORDS[n] || String(n); }
  /* the possessive of a name: Sam’s */
  function whose(name) { return name + "\u2019s"; }

  /* ------------------------------------------------------- the key registry
     Every answer key, word role and lesson goes through one registry: the six cases (CD_DATA.cases), the
     verb, then the jobs the open units add (appositive, ablative of agent, ...), with their colors from
     courses.js. A job takes the class c-<key> like a case does; its colors are written into a small style
     sheet when the casebook opens (jobStyles). */
  var JOBS = {};
  var JOB_KEY_RE = /^[a-z][a-z0-9]{0,15}$/;
  var HEX_RE = /^#[0-9a-f]{6}$/i;
  function keyInfo(k) { return k === "verb" ? D.verb : (own(D.cases, k) ? D.cases[k] : (own(JOBS, k) ? JOBS[k] : null)); }
  /* a case or a job: a key with a color of its own (the verb keeps its tag gray) */
  function colorKey(k) { return own(D.cases, k) || own(JOBS, k) ? k : null; }
  /* the case a key stands for, or that a job belongs to (the ablative of agent is an ablative) */
  function caseOfKey(k) { return own(D.cases, k) ? k : (own(JOBS, k) && JOBS[k].of ? JOBS[k].of : null); }
  function jobColors(key, of) {
    var jc = C.jobColors || {}, fb = C.jobFallback || {}, c = own(jc, key) ? jc[key] : null;
    if (c && HEX_RE.test(c.color) && HEX_RE.test(c.ink) && HEX_RE.test(c.tint)) { return { c: c.color, ci: c.ink, ct: c.tint }; }
    if (of && fb.ofCase !== false) { return { c: "var(--" + of + ")", ci: "var(--" + of + "-i)", ct: "var(--" + of + "-t)" }; }
    var n = fb.none && HEX_RE.test(fb.none.color) && HEX_RE.test(fb.none.ink) && HEX_RE.test(fb.none.tint) ? fb.none : { color: "#5c4636", ink: "#5c4636", tint: "#e9dfcc" };
    return { c: n.color, ci: n.ink, ct: n.tint };
  }
  var jobSheet = null;
  function jobStyles() {
    var css = "";
    for (var k in JOBS) {
      if (!own(JOBS, k)) { continue; }
      var c = jobColors(k, JOBS[k].of);
      css += ".c-" + k + " { --c: " + c.c + "; --ci: " + c.ci + "; --ct: " + c.ct + "; }\n";
    }
    try {
      if (!jobSheet) { jobSheet = document.createElement("style"); jobSheet.id = "cdJobColors"; document.head.appendChild(jobSheet); }
      jobSheet.textContent = css;
    } catch (e) { /* the jobs keep the plain look */ }
  }

  /* ------------------------------------------------------------ storage
     The players belong to the site: js/players.js (LatinPlayers) keeps them for every game, with the sound
     and music switches of the device, in localStorage under "latinGames.v1". This game keeps the rest under
     its own key: caseDetective.v1 = { v: 2, progress: { <player id>: { stars, solo, seen } }, piece }; (2.44) and, for a
     player who has taken a chapter's test, marks (the best mark of each) and papers (a test not handed in yet).
     A player's stars, ribbons and seen-flags are kept for every file id, also for files that are not on show
     (another chapter, or a unit that is not loaded); the progress of an id that is no longer on the list of
     players is dropped. A save of version 2.1 (the flat shape: stars, solo, seen, sound, music, piece) has
     no player. Where the players are chosen on the games' home page, the Inspector asks each player once
     whether its stars are theirs (claim, below). Until someone takes them they stay under this key, as
     old: { stars, solo, seen }, with asked: [the ids of the players who said no]. Where the game keeps its
     own screens for the players, and with ?grade= in the address, the save becomes a player "Player 1",
     6th grade, chapter 2, as before. Names stay in this browser: nothing here is ever sent anywhere. */
  var player = null;   /* the player on the case, as the casebook was opened: { id, name, color, grade, chapter } */
  var prog = {};       /* player id -> { stars, solo, seen } */
  var stale = false;   /* the player's grade or chapter changed in another tab: the casebook opens again at home */
  /* the progress of the player on the case (that player's own objects), and the settings of the device */
  var save = { stars: {}, solo: {}, seen: {}, sound: true, music: true, piece: 1 };
  var ID_RE = /^[A-Za-z0-9_:.\-]{1,60}$/;
  /* a chapter test that is not handed in yet: the number its paper is drawn from, the answers so far, where the player
     was, and a sign that tells whether the paper still is the one they were given on (js/tests.js) */
  function cleanPaper(o) {
    if (!o || typeof o !== "object" || !(+o.seed >= 1 && +o.seed < 2147483647) || typeof o.sig !== "string" || !Array.isArray(o.given)) { return null; }
    return { seed: Math.floor(+o.seed), sig: o.sig.slice(0, 24), at: +o.at > 0 && +o.at < 60 ? Math.floor(+o.at) : 0, t: +o.t > 0 ? +o.t : 0,
      given: o.given.slice(0, 40).map(function (g) { return typeof g === "string" ? g.slice(0, 80) : Array.isArray(g) ? g.slice(0, 20).map(function (x) { return typeof x === "number" ? x : null; }) : null; }) };
  }
  /* the best mark of a chapter test, and the questions of the last paper (the next one asks others first) */
  function cleanMark(m) {
    var g = m ? +m.got : NaN, n = m ? +m.of : NaN;
    return n >= 1 && n <= 100 && g >= 0 && g <= n && Math.floor(g) === g ? { got: g, of: n, last: arr(m.last).filter(function (x) { return typeof x === "string" && x.length < 80; }).slice(0, 40) } : null;
  }
  function cleanProgress(o) {
    var p = { stars: {}, solo: {}, seen: {} }, k, s;
    if (!o || typeof o !== "object") { return p; }
    if (o.stars && typeof o.stars === "object") {
      /* (read as a number, the way the cases' logic reads it, js/cases.js; a stored object that cannot be made one
         gave an error that stopped the page at every visit: it is no star) */
      for (k in o.stars) { if (own(o.stars, k) && ID_RE.test(k)) { try { s = +o.stars[k]; } catch (e) { s = 0; } if (s >= 1 && s <= 3) { p.stars[k] = Math.floor(s); } } }
    }
    if (o.solo && typeof o.solo === "object") {
      for (k in o.solo) { if (own(o.solo, k) && ID_RE.test(k) && o.solo[k] === true && p.stars[k] === 3) { p.solo[k] = true; } }
    }
    if (o.seen && typeof o.seen === "object") {
      for (k in o.seen) { if (own(o.seen, k) && ID_RE.test(k) && o.seen[k] === true) { p.seen[k] = true; } }
    }
    if (o.marks && typeof o.marks === "object") {
      p.marks = {};
      for (k in o.marks) { if (own(o.marks, k) && ID_RE.test(k)) { var mk = cleanMark(o.marks[k]); if (mk) { p.marks[k] = mk; } } }
    }
    if (o.papers && typeof o.papers === "object") {
      p.papers = {};
      for (k in o.papers) { if (own(o.papers, k) && ID_RE.test(k)) { var pa = cleanPaper(o.papers[k]); if (pa) { p.papers[k] = pa; } } }
    }
    return p;
  }
  var inGrade = LP.inGrade, canPlay = LP.canPlay, monthChapter = LP.monthChapter;
  function progressOf(id) { if (!own(prog, id)) { prog[id] = { stars: {}, solo: {}, seen: {} }; } return prog[id]; }
  function listedIds() { var ids = {}; LP.list().forEach(function (p) { ids[p.id] = true; }); return ids; }
  /* A player's progress goes with the player: only when the list says that this id was removed from it
     (LatinPlayers.removed, js/players.js). An id that is merely not on the list keeps its progress in the store:
     a list that could not be read, or that read empty for a moment, takes nobody's stars with it, and a player
     another tab has just added is not on this page's list yet. (A key that is no player's id at all goes, as
     before; with a players file that cannot say who was removed, nothing does.) */
  var PID_RE = /^p[0-9]{1,6}$/;
  function removedId(id) { try { return typeof LP.removed === "function" && LP.removed(id) === true; } catch (e) { return false; } }
  function keptId(id) { return PID_RE.test(id) && (typeof LP.removed !== "function" || !removedId(id)); }
  var storeSeen = null;   /* the text of the save as this page last read or wrote it (storeChanged) */
  function readSave() {
    var o = null;
    try { var raw = window.localStorage.getItem(D.storageKey); storeSeen = raw; if (raw) { o = JSON.parse(raw); } } catch (e) { o = null; }
    return o && typeof o === "object" && !Array.isArray(o) ? o : null;
  }
  /* (throws when the browser cannot write: a full storage. Before the progress is stored, the list of players
     goes back into the store if it is gone from there while the page holds one: where the storage was cleared
     under the open game, progress never comes back without the players it belongs to; see players.js, keep) */
  function writeSave(text) {
    try { if (typeof LP.keep === "function") { LP.keep(); } } catch (e) { /* ignore */ }
    window.localStorage.setItem(D.storageKey, text); storeSeen = text;
  }
  /* true when the stored save is no longer what this page last read or wrote: another page changed it while
     this one was frozen or hidden and heard of nothing */
  function storeChanged() { try { return window.localStorage.getItem(D.storageKey) !== storeSeen; } catch (e) { return false; } }
  function progressIn(o) { return o && o.v === 2 && o.progress && typeof o.progress === "object" && !Array.isArray(o.progress) ? o.progress : null; }
  function starsIn(pr) { var t = 0, k; if (pr) { for (k in pr.stars) { if (own(pr.stars, k)) { t += pr.stars[k]; } } } return t; }
  /* the stars of 2.1 that nobody took yet (kept in a save of version 2), and who said they are not theirs */
  var old = null, asked = [];
  function oldIn(o) { var p = progressIn(o) && o.old && typeof o.old === "object" ? cleanProgress(o.old) : null; return p && starsIn(p) ? p : null; }
  function askedIn(o) { return o && Array.isArray(o.asked) ? o.asked.filter(function (id) { return typeof id === "string" && ID_RE.test(id); }) : []; }
  function usePiece(n) { if (typeof n === "number" && n >= 1 && n <= 24) { save.piece = Math.floor(n); } }
  /* A save that a later version of the game wrote (v above 2) is not this page's to change. An old tab, or a
     copy of this file that the browser kept, can meet the next format before it is replaced: it does not take
     that save for one of 2.1, writes nothing while it is there, and the casebook says to reload (home). */
  function newer(o) { return !!o && typeof o.v === "number" && o.v > 2; }
  var saveNewer = false;   /* the stored save is a later version's: this page shows none of its stars and saves none */
  var unsaved = false;     /* the last write of the save failed: the storage is full, or switched off */
  var paperDone = {};      /* the chapter tests handed in on this page: file id and number of the paper -> true */
  var wiped = {};          /* player id -> true: a "Reset progress" that is not written yet */
  function loadSave() {
    var o = readSave(), pr = progressIn(o), ids = listedIds(), drop = false, k, was;
    saveNewer = newer(o);
    if (pr) {
      /* (the progress of an id that is not on the list stays in the store, unless its player was removed: keptId) */
      for (k in pr) { if (own(pr, k)) { if (own(ids, k)) { prog[k] = cleanProgress(pr[k]); } else if (!keptId(k)) { drop = true; } } }
      usePiece(o.piece);
      was = oldIn(o);
      /* (stars of 2.1 that nobody took: asked about on the games site, a player "Player 1" elsewhere) */
      if (was && !askOld) { migrate(was); }
      else if (was) { old = was; asked = askedIn(o); }
      else if (own(o, "old") || own(o, "asked")) { drop = true; }
    } else if (o && !saveNewer && o.v !== 2 && (own(o, "stars") || own(o, "solo") || own(o, "seen") || own(o, "music") || own(o, "piece"))) {
      if (askOld) { keepOld(o); } else { migrate(o); }
    } else if (o && !saveNewer && o.v !== 2 && typeof o.sound === "boolean") {
      oldSwitch(o);
    }
    var st = LP.settings();
    save.sound = st.sound;
    save.music = st.music;
    if (drop) { persist(); }
  }
  /* A save of version 2.1 where the players are chosen on the games' home page: its stars wait under this key
     until a player says they are theirs (with none, there is nothing to ask about). Its switches become the
     device's only while no game has saved the list of players yet, as in oldSwitch. */
  function keepOld(o) {
    var was = cleanProgress(o);
    usePiece(o.piece);
    if (LP.isNew()) {
      if (typeof o.sound === "boolean") { LP.set("sound", o.sound); }
      if (typeof o.music === "boolean") { LP.set("music", o.music); }
      else if (o.sound === false) { LP.set("music", false); }
    }
    old = starsIn(was) ? was : null;
    asked = [];
    persist(old ? { old: old, asked: asked } : null);
  }
  /* a save of version 2.1: one player, who played chapter 2 ("Player 2" if another game already has a
     "Player 1"). Its sound and music switches become the device's. */
  function migrate(o) {
    var names = {}, n = 1;
    LP.list().forEach(function (p) { names[p.name] = true; });
    while (names["Player " + n]) { n++; }
    var p = LP.add({ name: "Player " + n, grade: 6, chapter: 2 });
    if (!p) { return; }
    prog[p.id] = cleanProgress(o);
    usePiece(o.piece);
    /* the settings of the old save come along, as they were the last ones chosen in this game */
    if (typeof o.sound === "boolean") { LP.set("sound", o.sound); }
    if (typeof o.music === "boolean") { LP.set("music", o.music); }
    else if (o.sound === false) { LP.set("music", false); }   /* a save from before the music, with the sound off: stay quiet */
    LP.choose(p.id);
    old = null;
    asked = [];
    persist(null);
  }
  /* A key with nothing but the sound switch in it: an earlier Sfx wrote it (it remembered its switch under this
     key, as in 2.1) before any file was saved. There is no player in it to keep. Its switch is 2.1's choice only while no
     game has saved the shared list yet; after that the device's switch stands. */
  function oldSwitch(o) {
    if (LP.isNew()) {
      LP.set("sound", o.sound);
      if (o.sound === false) { LP.set("music", false); }   /* (as in migrate: the sound off, nothing about music) */
    }
    tidySave();
  }
  /* The sound switch belongs to the site now (LatinPlayers), and Sfx no longer writes under this key. What an
     earlier Sfx left there is taken out, so that the key holds only { v: 2, progress, piece }, and a key
     holding nothing but the switch never looks like a save of 2.1 at the next visit. */
  function tidySave() {
    var seen = storeSeen, o = readSave();
    if (!o || !own(o, "sound")) { storeSeen = seen; return; }   /* (a look only: what another tab wrote since is still to be taken, onProgress) */
    try {
      if (o.v === 2) { delete o.sound; writeSave(JSON.stringify(o)); }
      else if (Object.keys(o).length === 1) { window.localStorage.removeItem(D.storageKey); storeSeen = null; }
    } catch (e) { /* ignore */ }
  }
  /* what another page has of a player's progress, added to this page's own objects: progress only grows (the
     most stars of a file, its no-clue ribbon, what was seen), but for "Reset progress" */
  function addProgress(p, o) {
    var k;
    for (k in o.stars) { if (own(o.stars, k) && (p.stars[k] || 0) < o.stars[k]) { p.stars[k] = o.stars[k]; } }
    for (k in o.solo) { if (own(o.solo, k) && p.stars[k] === 3) { p.solo[k] = true; } }
    for (k in o.seen) { if (own(o.seen, k)) { p.seen[k] = true; } }
    if (o.marks) { p.marks = p.marks || {}; for (k in o.marks) { if (own(o.marks, k) && (!p.marks[k] || p.marks[k].got < o.marks[k].got)) { p.marks[k] = o.marks[k]; } } }
    if (o.papers) { p.papers = p.papers || {}; for (k in o.papers) { if (own(o.papers, k) && !paperDone[k + " " + o.papers[k].seed] && (!p.papers[k] || p.papers[k].t < o.papers[k].t)) { p.papers[k] = o.papers[k]; } } }
  }
  /* Written whole, for every player on the list: the player on the case as this page has it, with what the
     stored save has more of (on the games site every tab follows the player chosen last, so another tab may
     have won stars for the same player since: they stay), every other player as the stored save has it
     (another tab may have played them since), or else as this page has it. "Reset progress" writes the player
     on the case as this page has it alone (fresh). The stars of 2.1 that nobody took yet stay as stored
     (another tab may have given them away since), unless this page settles them: pending { old, asked }, or
     null once they are taken.
     What this version does not know is kept as it is stored: a field beside progress and piece, and a field of
     a player beside stars, solo and seen (a later version may keep more; a player's go with a reset).
     A write can fail (a full storage): the casebook says so (home), and a reset that could not be written
     still holds on this page, so the stars it erased do not come back from the store with the next save. */
  function persist(pending, fresh) {
    var cur = readSave(), out = { v: 2, progress: {}, piece: save.piece }, stored = progressIn(cur) || {}, ids = listedIds(), k;
    saveNewer = newer(cur);
    if (saveNewer) { return; }
    if (fresh && player) { wiped[player.id] = true; }
    LP.list().forEach(function (p) {
      var id = p.id, was = own(stored, id) && stored[id] && typeof stored[id] === "object" ? stored[id] : null, rec = {}, x;
      if (was) {
        if (!(player && player.id === id)) { prog[id] = cleanProgress(was); }
        else if (!own(wiped, id)) { addProgress(progressOf(id), cleanProgress(was)); }
      }
      if (!own(prog, id)) { return; }
      if (was && !own(wiped, id)) { for (x in was) { if (own(was, x) && x !== "__proto__") { rec[x] = was[x]; } } }
      rec.stars = prog[id].stars; rec.solo = prog[id].solo; rec.seen = prog[id].seen;
      /* (chapter tests: written once there is something, so the save of a player who took none stays as it was) */
      ["marks", "papers"].forEach(function (n) { if (prog[id][n] && Object.keys(prog[id][n]).length) { rec[n] = prog[id][n]; } else { delete rec[n]; } });
      out.progress[id] = rec;
    });
    /* an id that is not on this page's list: its progress stays exactly as it is stored, unless the list says
       that its player was removed (keptId) */
    for (k in stored) { if (own(stored, k) && k !== "__proto__" && !own(ids, k) && !own(out.progress, k) && keptId(k)) { out.progress[k] = stored[k]; } }
    if (progressIn(cur)) { for (k in cur) { if (own(cur, k) && !own(out, k) && k !== "sound" && k !== "old" && k !== "asked" && k !== "__proto__") { out[k] = cur[k]; } } }
    if (pending === undefined) {
      var was = progressIn(cur) ? oldIn(cur) : old;
      pending = was ? { old: was, asked: progressIn(cur) ? askedIn(cur) : asked } : null;
    }
    old = pending && pending.old ? pending.old : null;
    asked = old ? pending.asked.filter(function (id) { return own(ids, id) || keptId(id); }) : [];
    if (old) { out.old = old; out.asked = asked; }
    try { writeSave(JSON.stringify(out)); unsaved = false; wiped = {}; } catch (e) { unsaved = true; }
  }
  /* The progress of a player who was removed from the list goes, here and in the store. A player who is merely
     not on the list (a list that could not be read, or read empty for a moment) leaves this page's copy only:
     the store keeps the progress (persist), and when the player is on the list again this page takes it from
     there, so the casebook shows the stars as they were. */
  function prune() {
    var ids = listedIds(), seen = storeSeen, stored = progressIn(readSave()) || {}, gone = false, k;
    storeSeen = seen;   /* (a look only: what another tab wrote since is still to be taken, onProgress) */
    for (k in prog) { if (own(prog, k) && !own(ids, k)) { delete prog[k]; } }
    for (k in stored) { if (own(stored, k) && !own(ids, k) && !keptId(k)) { gone = true; } }
    /* (what another tab wrote since this page last looked is taken first: the save that follows writes this page's
       copy of the player on the case, and must not put it over a "Reset progress" made elsewhere) */
    if (gone) { if (storeChanged()) { onProgress(); } persist(); }
    if (unsaved) { return; }   /* (what this page has is ahead of the store: onProgress) */
    for (k in ids) { if (own(ids, k) && !own(prog, k) && own(stored, k) && stored[k] && typeof stored[k] === "object" && !own(wiped, k)) { prog[k] = cleanProgress(stored[k]); } }
  }
  /* The stars on a player's card. The cards are drawn again before this page hears that the list changed
     (players.js draws its screens first), so a player who is back on the list, and whose progress this page has
     not taken from the store yet, is counted from the store. */
  var cardRaw, cardProg = {};   /* the save as the cards last read it and the progress in it: parsed once for all the cards */
  function cardStars(id) {
    if (!own(prog, id) && !unsaved && !own(wiped, id)) {
      var raw = null, o = null;
      try { raw = window.localStorage.getItem(D.storageKey); } catch (e) { raw = null; }
      if (raw !== cardRaw) {
        try { o = raw ? JSON.parse(raw) : null; } catch (e2) { o = null; }
        cardRaw = raw;
        cardProg = progressIn(o && typeof o === "object" && !Array.isArray(o) ? o : null) || {};
      }
      if (own(cardProg, id) && cardProg[id] && typeof cardProg[id] === "object") { return starsIn(cleanProgress(cardProg[id])); }
    }
    return starsWon(id);
  }
  function usePlayer(p) {
    player = p || null;
    if (!p) { stale = false; }
    var pr = p ? progressOf(p.id) : null;
    save.stars = pr ? pr.stars : {};
    save.solo = pr ? pr.solo : {};
    save.seen = pr ? pr.seen : {};
    save.marks = pr ? pr.marks || (pr.marks = {}) : {};
    save.papers = pr ? pr.papers || (pr.papers = {}) : {};
  }
  function starsWon(id) { var pr = own(prog, id) ? prog[id] : null, t = 0; if (pr) { for (var k in pr.stars) { if (own(pr.stars, k)) { t += pr.stars[k]; } } } return t; }

  function starsCopy() {
    var o = {};
    FILES.forEach(function (f) { if (save.stars[f.id]) { o[f.id] = save.stars[f.id]; } });
    return o;
  }
  /* the stars of the casebook on show (its count on home: "5/15"), and the most it holds */
  function totalStars() { var t = 0; FILES.forEach(function (f) { t += save.stars[f.id] || 0; }); return t; }
  function maxStars() { return FILES.length * 3; }
  /* The rank counts every star the player has won in Case Detective: every file id, in any chapter or course
     (save.stars keeps them all, also those the casebook does not show now). Its marks are fixed: the five of
     data.js (0 to 12, written for the four files of chapter 2), then the ranks above them of courses.js
     (ranksAbove), so that a year's casebook still has promotions to earn. So a player never stands lower than
     before: not when the class moves on, nor on an earlier chapter, nor in another grade. */
  var RANKS = ranksOf();
  function ranksOf() {
    var out = arr(D.ranks).map(function (r) { return { min: r.min, title: r.title }; }), top = out.length ? out[out.length - 1].min : 0;
    arr(C.ranksAbove).forEach(function (r) {
      var min = r ? Math.floor(+r.min) : NaN;
      if (r && typeof r.title === "string" && r.title && min > top) { out.push({ min: min, title: r.title }); top = min; }
    });
    return out;
  }
  function allStars() { var t = 0, k; for (k in save.stars) { if (own(save.stars, k)) { t += save.stars[k] || 0; } } return t; }
  /* "a Detective", "an Inspector" */
  function aRank(title) { return /^[AEIOU]/.test(title) ? "an" : "a"; }
  function rankFor(total) {
    var idx = 0;
    RANKS.forEach(function (r, i) { if (total >= r.min) { idx = i; } });
    return { index: idx, title: RANKS[idx].title, next: RANKS[idx + 1] || null };
  }
  function starsFor(share) {
    var rules = D.starRules.slice().sort(function (a, b) { return b.min - a.min; });
    for (var i = 0; i < rules.length; i++) { if (share >= rules[i].min - 1e-9) { return rules[i].stars; } }
    return 0;
  }
  function hasProgress() {
    if (totalStars() > 0) { return true; }
    /* (2.6.1) a flag of news he has given ("news:verbs") is not progress */
    for (var k in save.seen) { if (save.seen[k] && k.indexOf("news:") !== 0) { return true; } }
    return false;
  }
  /* the file the Inspector suggests next: (2.6) the first file of the class's own chapter without a star,
     then the first without a star in book order, then the first under 3 stars, then the first without its ribbon.
     So a class on chapter 5 is sent to chapter 5's files first, not to a new file of an earlier chapter. */
  function ownFirst() {
    var c = player ? +player.chapter : 0;
    for (var i = 0; i < FILES.length; i++) { if (fileChapter(FILES[i]) === c && !save.stars[FILES[i].id]) { return FILES[i]; } }
    return null;
  }
  function nextFile() {
    var i, o = ownFirst();
    if (o) { return o; }
    for (i = 0; i < FILES.length; i++) { if (!save.stars[FILES[i].id]) { return FILES[i]; } }
    for (i = 0; i < FILES.length; i++) { if (save.stars[FILES[i].id] < 3) { return FILES[i]; } }
    for (i = 0; i < FILES.length; i++) { if (!save.solo[FILES[i].id]) { return FILES[i]; } }
    return FILES[FILES.length - 1];
  }
  function ribbonsLeft() { var n = 0; FILES.forEach(function (f) { if (!save.solo[f.id]) { n++; } }); return n; }

  /* ------------------------------------------------------- units and the casebook
     A unit is the case files of one chapter: chapter 2 is CD_DATA, every other one a data file
     (js/units/chNN.js) that courses.js names. A player's casebook follows the course of the class's chapter
     (LatinPlayers.courseOf), which is the grade's own course or, for a class still on an earlier chapter or one
     that is further on (since 2.4 any chapter of the book, 1 to 40), another one:
     every unit of that course whose chapter is at or below the class's chapter (or, if there is none, the
     course's first unit, ahead of the class); the course's units above it are listed at the end, locked. So
     an 8th grader on chapter 5 has the files of Latin IA up to chapter 5, as a 6th grader on chapter 5 has,
     and a 6th grader on chapter 20 those of Latin II up to chapter 20, as an 8th grader has them.
     A unit's file is loaded when a casebook opens it: a page never asks for files it does not show. */
  var UNITS = {};          /* chapter -> the unit as the game uses it */
  var FILE_CH = {};        /* file id -> the chapter of its unit */
  var CHARTS = [];         /* the charts of the casebook, merged by id (later chapters win) */
  var BOOK = { units: [], locked: [], ahead: 0, failed: [], partial: [], lost: false, short: false, nouns: 0, verbs: 0, course: null };
  function chapterInfo(n) { var c = C.chapters && C.chapters[String(n)]; return c && typeof c === "object" ? c : { title: "", short: "" }; }
  /* the units of courses.js whose chapter is first to last, in book order */
  function unitsIn(first, last) {
    return arr(C.units).filter(function (u) { var c = u ? +u.chapter : 0; return c >= first && c <= last && Math.floor(c) === c; }).sort(function (a, b) { return a.chapter - b.chapter; });
  }
  /* an entry of grades[] as a span of chapters: { grade, course, first, last } (null: none) */
  function spanOf(gi) {
    return gi && +gi.first >= 1 && +gi.last >= +gi.first ? { grade: +gi.grade, course: String(gi.course || ""), first: +gi.first, last: +gi.last } : null;
  }
  function gradeChapters(g) {
    var gi = null;
    arr(C.grades).forEach(function (x) { if (x && +x.grade === +g) { gi = x; } });
    return spanOf(gi);
  }
  /* the course of the class's chapter (its grade's own when the chapter is in no course) */
  function courseOfClass(p) { return spanOf(typeof LP.courseOf === "function" ? LP.courseOf(+p.chapter) : null) || gradeChapters(p.grade); }
  function casebookPlan(p) {
    var co = courseOfClass(p), all = co ? unitsIn(co.first, co.last) : [], open = all.filter(function (u) { return u.chapter <= p.chapter; }), ahead = 0;
    if (!open.length && all.length) { open = [all[0]]; ahead = all[0].chapter; }
    return { open: open, locked: all.filter(function (u) { return open.indexOf(u) < 0; }), ahead: ahead, course: co };
  }
  function cleanText(s) { return typeof s === "string" ? s : ""; }
  function validForms(f) {
    if (!f || typeof f !== "object" || !f.nom) { return false; }
    return ROW_KEYS.every(function (k) { return !own(f, k) || (Array.isArray(f[k]) && f[k].length === 2 && typeof f[k][0] === "string" && typeof f[k][1] === "string"); });
  }
  function dotGender(g) { g = String(g || ""); return /^[mfn]$/.test(g) ? g + "." : g; }
  /* a chart of the general shape: { id, title, note, models: [{ word, meaning, gender, forms }], adjective? } */
  function chartFrom(c, chapter) {
    if (!c || typeof c.id !== "string" || !ID_RE.test(c.id) || !Array.isArray(c.models)) { return null; }
    var models = c.models.filter(function (m) { return m && typeof m.word === "string" && validForms(m.forms); }).map(function (m) {
      return { word: m.word, meaning: cleanText(m.meaning), gender: dotGender(m.gender), forms: m.forms };
    });
    if (!models.length) { return null; }
    var a = c.adjective && typeof c.adjective.word === "string" && validForms(c.adjective.forms) ? { word: c.adjective.word, meaning: cleanText(c.adjective.meaning), gender: dotGender(c.adjective.gender || models[0].gender), forms: c.adjective.forms, masc: "" } : null;
    /* (a chart may name the chapter where the book brings in its model nouns: a review chart of an older
       declension; without one it is the chapter of its unit) */
    var at = +c.chapter;
    return { id: c.id, chapter: at >= 1 && at <= 99 && Math.floor(at) === at ? at : chapter, title: cleanText(c.title) || "Chart", note: cleanText(c.note), models: models, adjective: a, sneaky: "", group: "" };
  }
  /* the chart of chapter 2 (CD_DATA.declension, the older shape), turned into the general one */
  function chartOfDeclension() {
    var dc = D.declension, rows = dc.rows;
    function formsOf(stem) { var f = {}; rows.forEach(function (r) { f[r.k] = [stem + "|" + r.sg, stem + "|" + r.pl]; }); return f; }
    var masc = dc.adjective.stem + "us";
    ((D.wordList && D.wordList.groups) || []).forEach(function (g) {
      (g.items || []).forEach(function (it) { var f = String(it.la).split(/,\s*/); if (f.length > 1 && f.indexOf(dc.adjective.word) > 0) { masc = f[0]; } });
    });
    return {
      id: "d1", chapter: 2, title: "The first declension", note: "", sneaky: dc.sneaky, group: "any noun of the first declension",
      models: dc.models.map(function (m) { return { word: m.word, meaning: m.meaning, gender: dotGender(m.gender), forms: formsOf(m.stem) }; }),
      adjective: { word: dc.adjective.word, meaning: dc.adjective.meaning, gender: dotGender(dc.models[0].gender), forms: formsOf(dc.adjective.stem), masc: masc }
    };
  }
  function cleanJob(key, j) {
    if (!JOB_KEY_RE.test(key) || own(D.cases, key) || key === "verb" || !j || typeof j.name !== "string" || !j.name) { return null; }
    return { key: key, name: j.name, abbr: cleanText(j.abbr), question: cleanText(j.question), job: cleanText(j.job), tag: cleanText(j.tag), hook: cleanText(j.hook), of: own(D.cases, j.of) ? j.of : null };
  }
  function cleanFile(f) {
    if (!f || typeof f.id !== "string" || !ID_RE.test(f.id) || !Array.isArray(f.questions) || !f.questions.length || !Array.isArray(f.briefing) || !f.briefing.length) { return false; }
    /* (2.8) a tile question that is not whole drops out alone: the rest of its file plays */
    if (f.questions.some(function (q) { return !!q && q.kind === "translate"; })) {
      f.questions = f.questions.filter(function (q) { return !(q && q.kind === "translate") || cleanTr(q); });
      if (!f.questions.length) { return false; }
    }
    if (!f.questions.every(cleanQuestion) || !f.briefing.every(function (b) { return b && typeof b.say === "string"; })) { return false; }
    /* What the screens read without asking, so that a file written by hand with another shape is set aside when it
       is loaded, in place of stopping a round half way (cleanQuestion: an answer card has its key and its name,
       the words of a sentence are a list of words). A training case has its sentence, its suspects, its closing
       line and steps of the four kinds the game plays; the entries of a recap are a list. One that is not whole
       is left out alone: the file plays without it. (tools/check.js holds the files to the same rules before
       they are published.) */
    var wordList = function (W) { return Array.isArray(W) && W.every(function (w) { return !!w && typeof w === "object" && typeof w.w === "string"; }); };
    var card = function (o) { return !!o && typeof o === "object" && typeof o.k === "string" && typeof o.label === "string"; };
    var t = f.training, r = f.recap;
    if (t !== undefined && !(!!t && typeof t === "object" && typeof t.id === "string" && !!t.id && wordList(t.words) && t.words.length > 0 &&
        Array.isArray(t.suspects) && t.suspects.length >= 2 && t.suspects.every(card) &&
        !!t.outro && typeof t.outro.say === "string" && Array.isArray(t.steps) && t.steps.length > 0 &&
        t.steps.every(function (s) {
          return !!s && typeof s === "object" && ["say", "tap", "pick", "answer"].indexOf(s.kind) >= 0 && typeof s.say === "string" &&
            (s.kind !== "tap" || typeof s.target === "number") && (s.kind !== "answer" || typeof s.answer === "string") &&
            (s.kind !== "pick" || (Array.isArray(s.choices) && s.choices.length >= 2 && s.choices.every(function (c) { return !!c && typeof c.label === "string"; })));
        }))) { delete f.training; }
    if (r !== undefined && !(!!r && typeof r === "object" && (r.items === undefined || (Array.isArray(r.items) && r.items.every(function (it) { return !!it && typeof it === "object"; }))))) { delete f.recap; }
    return true;
  }
  function cleanMethod(m) { return Array.isArray(m) && m.length && m.every(function (x) { return x && typeof x.title === "string" && typeof x.text === "string"; }) ? m : null; }
  /* (2.5) Add-ons: more case files for a chapter whose unit is already written, in a file of their own
     (js/units/ch03b.js) that sets CD_MORE["<chapter><letter>"] = { chapter, grade, files, wordList?, charts?,
     jobs?, method? }. The chapter's entry in courses.js names it (more: ["js/units/ch03b.js"]), and it is loaded
     with the unit (chapter 2 too, whose unit is CD_DATA). When the unit is built, every add-on of its chapter is
     merged into it, in the order of their keys ("3b", then "3c"). An add-on adds and never replaces: its files
     come after the unit's (one whose id is there already is left out), its jobs whose keys are new are added,
     its charts whose ids are new are added, its word list is joined to the unit's (a group of the same title
     gets the entries it lacks, in the order of the alphabet; an entry already in the list is not listed again),
     and its method, where it has one, is the method of its own files. */
  /* (2.8) The order of a chapter's add-ons: ranked by the letter of their key, not sorted as text. Every key whose
     letter is not s, t or l first, by its letter (the case add-ons: "3b", then "3c"), then s (Sounds and Letters), then
     t (Say It in English), then l (Say It in Latin): "1s", "1t", "1l". (2.10) Then f, the semester final review of
     chapter 6 ("6f"), the last files of its chapter. */
  function moreRank(a, b) {
    var ra = moreKeyRank(a), rb = moreKeyRank(b);
    return ra[0] - rb[0] || (ra[1] < rb[1] ? -1 : (ra[1] > rb[1] ? 1 : 0));
  }
  function moreKeyRank(k) {
    var m = /^(\d+)([a-z]*)$/.exec(String(k)), letter = m ? m[2] : String(k), last = { s: 1, t: 2, l: 3, f: 4 };
    return [own(last, letter) ? last[letter] : 0, (m ? ("000" + m[1]).slice(-4) : "") + letter];
  }
  function moreOf(ch) {
    var M = window.CD_MORE, out = [];
    if (!M || typeof M !== "object") { return out; }
    Object.keys(M).sort(moreRank).forEach(function (k) { var a = M[k]; if (a && typeof a === "object" && +a.chapter === ch && Array.isArray(a.files)) { out.push(a); } });
    return out;
  }
  function wordKey(it) { return String(it.la).replace(/\s+/g, " ").trim() + "|" + String(it.note || "").trim(); }
  function abcKey(it) { var s = String(it.la).toLowerCase(); try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* as it is */ } return s; }
  function joinWords(a, b) {
    if (!b || !Array.isArray(b.groups)) { return a; }
    if (!a || !Array.isArray(a.groups)) { return b; }
    var listed = {}, out = {}, k;
    for (k in a) { if (own(a, k)) { out[k] = a[k]; } }
    out.groups = a.groups.map(function (g) {
      if (!g || typeof g !== "object") { return g; }
      var c = {};
      for (var x in g) { if (own(g, x)) { c[x] = g[x]; } }
      c.items = arr(g.items).slice();
      c.items.forEach(function (it) { if (it && typeof it.la === "string") { listed[wordKey(it)] = true; } });
      return c;
    });
    b.groups.forEach(function (g) {
      if (!g || typeof g !== "object") { return; }
      var items = arr(g.items).filter(function (it) {
        if (!it || typeof it.la !== "string" || own(listed, wordKey(it))) { return false; }
        listed[wordKey(it)] = true;
        return true;
      });
      if (!items.length) { return; }
      var to = null;
      out.groups.forEach(function (x) { if (!to && x && x.title === g.title) { to = x; } });
      if (to) { to.items = to.items.concat(items).sort(function (p, q) { var s = abcKey(p), t = abcKey(q); return s < t ? -1 : (s > t ? 1 : 0); }); }
      else { var c = {}; for (var y in g) { if (own(g, y)) { c[y] = g[y]; } } c.items = items; out.groups.push(c); }
    });
    return out;
  }
  function mergeMore(u) {
    moreOf(u.chapter).forEach(function (a) {
      var have = {}, ids = {}, k, method = cleanMethod(a.method);
      u.files.forEach(function (f) { have[f.id] = true; });
      arr(a.files).filter(cleanFile).forEach(function (f) {
        if (own(have, f.id)) { return; }
        have[f.id] = true;
        u.files.push(f);
        if (method) { u.methods[f.id] = method; }
      });
      if (a.jobs && typeof a.jobs === "object") {
        for (k in a.jobs) { if (own(a.jobs, k) && !own(u.jobs, k)) { var j = cleanJob(k, a.jobs[k]); if (j) { u.jobs[k] = j; } } }
      }
      u.charts.forEach(function (c) { ids[c.id] = true; });
      arr(a.charts).forEach(function (c) { var x = chartFrom(c, u.chapter); if (x && !own(ids, x.id)) { ids[x.id] = true; u.charts.push(x); } });
      if (a.wordList && Array.isArray(a.wordList.groups)) { u.wordList = joinWords(u.wordList, a.wordList); }
    });
  }
  /* the unit of a chapter as the game uses it (null: its data is missing or cannot be read) */
  function unitOf(entry) {
    var ch = +entry.chapter;
    /* (a unit that was built without one of its add-ons, because the file did not come, is built anew: the file
       is asked for again when a casebook opens, see loadScript) */
    if (UNITS[ch] && !UNITS[ch].partial) { return UNITS[ch]; }
    var u = null, k;
    if (ch === 2 && !entry.src) {
      u = { chapter: 2, grade: +entry.grade, title: chapterInfo(2).short || "", jobs: {}, method: D.method, charts: [chartOfDeclension()], wordList: D.wordList, files: D.files.slice(), builtIn: true };
    } else {
      var raw = window.CD_UNITS && own(window.CD_UNITS, String(ch)) ? window.CD_UNITS[String(ch)] : null;
      if (!raw || typeof raw !== "object" || !Array.isArray(raw.files)) { return null; }
      u = { chapter: ch, grade: +entry.grade, title: cleanText(raw.title) || chapterInfo(ch).short || "", jobs: {}, method: null, charts: [], wordList: null, files: [], builtIn: false };
      if (raw.jobs && typeof raw.jobs === "object") { for (k in raw.jobs) { if (own(raw.jobs, k)) { var j = cleanJob(k, raw.jobs[k]); if (j) { u.jobs[k] = j; } } } }
      if (cleanMethod(raw.method)) { u.method = raw.method; }
      arr(raw.charts).forEach(function (c) { var x = chartFrom(c, ch); if (x) { u.charts.push(x); } });
      if (raw.wordList && Array.isArray(raw.wordList.groups)) { u.wordList = raw.wordList; }
      u.files = raw.files.filter(cleanFile);
    }
    u.methods = {};
    mergeMore(u);
    if (!u.files.length) { return null; }
    u.partial = lostOf(moreSrc(entry));
    UNITS[ch] = u;
    return u;
  }
  /* Unit files are loaded by script tags (that works from file:// as well). A file that does not come is asked
     for once more, at once (one lost request is common on a school network; the second request is made before
     the first one's failure is over, so the page's load event still waits for every file, as it always did;
     from disk a file that is missing stays missing, so there is no second request there); if that fails too,
     or nothing at all has come for 20 seconds, the file is marked failed: the casebook opens without it and
     says so (home), and the file is asked for again the next time a casebook opens. While files keep coming, a slow line is not
     a failure: each file that arrives gives the others their 20 seconds again (90 seconds at most). A file that
     comes after it was given up is in from then on. A second tag for the same file is harmless: a file of data
     only sets its own entry again. */
  var unitLoad = {};   /* src -> { state: "loading" | "done" | "failed", waiting: [callbacks] } */
  var loadTries = /^file:/i.test(String(location.protocol)) ? 1 : 2;
  var loadSeen = 0;    /* when a file last came */
  /* an error in a callback of the loader is not hidden: it is thrown again when the others have run */
  function throwLater(e) { setTimeout(function () { throw e; }, 0); }
  function loadScript(src, cb) {
    var st = unitLoad[src];
    if (st && st.state === "done") { cb(); return; }
    if (st && st.state === "loading") { st.waiting.push(cb); return; }
    st = unitLoad[src] = { state: "loading", waiting: [cb] };
    var safety = 0, tries = 0, t0 = now();
    function end(ok) {
      if (ok) { loadSeen = now(); }
      if (st.state !== "loading") { if (ok) { st.state = "done"; } return; }
      st.state = ok ? "done" : "failed";
      clearTimeout(safety);
      var list = st.waiting;
      st.waiting = [];
      list.forEach(function (f) { try { f(); } catch (e) { throwLater(e); } });
    }
    function ask() {
      var s = document.createElement("script");
      tries++;
      s.onload = function () { end(true); };
      s.onerror = function () { if (st.state === "loading" && tries < loadTries) { ask(); } else { end(false); } };
      s.src = src;
      document.head.appendChild(s);
    }
    function tick() {
      var quiet = now() - Math.max(loadSeen, t0);
      if (quiet < 20000 && now() - t0 < 90000) { safety = setTimeout(tick, Math.max(250, 20000 - quiet)); } else { end(false); }
    }
    safety = setTimeout(tick, 20000);
    ask();
  }
  /* true when one of these files was asked for and did not come */
  function lostOf(list) { return list.some(function (src) { return own(unitLoad, src) && unitLoad[src].state === "failed"; }); }
  /* (an entry's add-ons, more: ["js/units/ch03b.js"], load with its unit; chapter 2 has add-ons and no src) */
  function moreSrc(e) { return arr(e.more).filter(function (m) { return typeof m === "string" && /^js\/units\/[A-Za-z0-9_-]+\.js$/.test(m); }); }
  function loadUnits(entries, done) {
    var waiting = 1;
    function one() { waiting--; if (waiting === 0) { done(); } }
    entries.forEach(function (e) {
      var u = UNITS[+e.chapter];
      if (u && !u.partial) { return; }
      var list = e.src && !(window.CD_UNITS && own(window.CD_UNITS, String(e.chapter))) ? [String(e.src)] : [];
      list.concat(moreSrc(e)).forEach(function (src) { waiting++; loadScript(src, one); });
    });
    one();
  }
  function fileUnit(f) { return f && own(FILE_CH, f.id) ? UNITS[FILE_CH[f.id]] || null : null; }
  function fileChapter(f) { return f && own(FILE_CH, f.id) ? FILE_CH[f.id] : 2; }
  /* "File 2", or "Ch. 3 · File 2" where the casebook holds more than one chapter */
  function fileName(f, always) { return (always || BOOK.units.length > 1 ? "Ch. " + fileChapter(f) + " · " : "") + "File " + numOf(f); }
  /* (2.13) The casebook lists the files of a chapter in four groups, in this order: the case files (the chapter's
     grammar), Say It (every question a tile question), the drills (Every noun, Every verb) and the tests (a file
     whose data says group: "test": a mock test, a review for a final). A file of a rogue's case is listed with
     its case, whatever its group. */
  var GROUPS = ["case", "say", "drill", "test"];
  function fileGroup(f) {
    if (!f) { return "case"; }
    if (f.nounDrill || f.verbDrill) { return "drill"; }
    if (f.group === "test") { return "test"; }
    return arr(f.questions).length > 0 && f.questions.every(function (q) { return !!q && q.kind === "translate"; }) ? "say" : "case";
  }
  /* the files of a unit group by group, each group in the unit's own order */
  function byGroup(files) {
    var out = [];
    GROUPS.forEach(function (g) { files.forEach(function (f) { if (fileGroup(f) === g) { out.push(f); } }); });
    return out;
  }
  /* (2.13) The number of a file is its place in its chapter on the casebook: the leads of the chapter's cases
     first, case after case, then its other files group by group (FILES is in that order: useCasebook, useCases).
     So a number names one file of its chapter: on its row, on the main button and in the bar of its round. */
  function numberFiles() {
    var at = {};
    FILE_N = {};
    FILES.forEach(function (f) { var c = fileChapter(f); at[c] = (at[c] || 0) + 1; FILE_N[f.id] = at[c]; });
  }
  /* ------------------------------------------------------- the "Every noun" drill
     Every chapter of the casebook's course, from the course's first chapter to the class's own, ends with a
     file "Every noun": ten questions a round on the forms of the nouns of the book up to that chapter, drawn anew
     for every round (js/noundrill.js, CD_NOUN_DRILL, over the noun table js/nouns.js, CD_NOUNS). A chapter
     whose case files are not written yet has this file alone: a unit of its own, which is not kept in UNITS.
     (2.6) The "Every verb" drill (js/verbdrill.js, CD_VERB_DRILL, over the verb table js/verbs.js, CD_VERBS) is
     added the same way, after "Every noun", in the chapters it has a file for (CD_VERB_DRILL.files: 1, 4 and 5
     in 2.6); chapter 1, which has no noun to drill, has "Every verb" alone. Its file carries verbDrill where the
     noun drill's carries nounDrill. And js/charts-cd.js (CD_ROW_CHARTS) holds the Notebook's charts of verbs,
     neuters and adjectives, a copy of Row the Endings' own.
     The five scripts are asked for when a casebook opens, with the unit files. Without them the game is the
     one it was: the case files alone, and no list of nouns in the Notebook. */
  function drill() {
    var nd = window.CD_NOUN_DRILL;
    return nd && window.CD_NOUNS && typeof nd.file === "function" && typeof nd.draw === "function" ? nd : null;
  }
  function vdrill() {
    var vd = window.CD_VERB_DRILL;
    return vd && window.CD_VERBS && typeof vd.file === "function" && typeof vd.draw === "function" ? vd : null;
  }
  var DRILL_SRC = ["js/nouns.js", "js/noundrill.js", "js/verbs.js", "js/verbdrill.js", "js/charts-cd.js"];
  function loadDrill(done) {
    var waiting = DRILL_SRC.length;
    function one() { waiting--; if (waiting === 0) { done(); } }
    DRILL_SRC.forEach(function (src) { loadScript(src, one); });
  }
  /* (2.6) A question of a file is whole: an id, two answers or more, the answer's key; and where it has a chart
     as its evidence (the one-gap chart of the verb drill), a chart the game can draw: six rows, each with its
     person, its English pronoun and its form, exactly one row empty, and the empty row's form the label of the
     right answer. (2.15) Or a synopsis (chapter 12): one person through the six tenses, { title, synopsis: "3s",
     rows }, its rows keyed pres, fut, impf, perf, futp, plup in this order (the book's), each with the tense's name
     (who: "future perfect") where a person chart has its pronoun; the same rules else (exactly one row empty, its
     form the right answer's label). A chart with five rows, a row twice, rows out of that order, or a person row
     among the tenses is refused, as a broken person chart is. It is drawn as a person chart (buildChart). */
  var CHART_P = ["1s", "2s", "3s", "1p", "2p", "3p"], CHART_T = ["pres", "fut", "impf", "perf", "futp", "plup"];
  function cleanChart(ch, q) {
    if (!ch || typeof ch !== "object" || typeof ch.title !== "string" || !ch.title || !Array.isArray(ch.rows) || ch.rows.length !== 6) { return false; }
    if (ch.synopsis !== undefined && CHART_P.indexOf(ch.synopsis) < 0) { return false; }
    var keys = ch.synopsis !== undefined ? CHART_T : CHART_P;
    var gaps = 0, gapForm = "", ok = ch.rows.every(function (r, i) {
      if (!r || r.p !== keys[i] || typeof r.who !== "string" || !r.who || typeof r.form !== "string" || !r.form) { return false; }
      if (r.gap === true) { gaps++; gapForm = r.form; }
      return true;
    });
    if (!ok || gaps !== 1) { return false; }
    var right = null;
    q.options.forEach(function (o) { if (o && o.k === q.answer) { right = o; } });
    return !!right && right.label === gapForm;
  }
  function cleanQuestion(q) {
    if (q && q.kind === "translate") { return cleanTr(q); }
    /* (every answer card has its key and its name, and one of them is the answer; the words are a list of words) */
    return !!q && typeof q.id === "string" && Array.isArray(q.options) && q.options.length >= 2 && typeof q.answer === "string" &&
      q.options.every(function (o) { return !!o && typeof o === "object" && typeof o.k === "string" && typeof o.label === "string"; }) &&
      q.options.some(function (o) { return o.k === q.answer; }) &&
      (q.words === undefined || (Array.isArray(q.words) && q.words.every(function (w) { return !!w && typeof w === "object" && typeof w.w === "string"; }))) &&
      (q.chart === undefined || cleanChart(q.chart, q));
  }
  /* ------------------------------------------------------- (2.8) the tile questions
     "Say It in English" (Latin to English) and "Say It in Latin" (to: "la", English to Latin): a 'sentence' question
     with kind "translate". The child taps word tiles in order to build the translation on a line, then checks. The
     data's shape is described in data.js's header; what the engine does with it, below and at showQuestion. */
  var TR_CASES = { nom: 1, gen: 1, dat: 1, acc: 1, abl: 1, voc: 1 };
  function trIdx(w, n) {
    var list = Array.isArray(w) ? w : [w];
    return list.length > 0 && list.every(function (x, i) { return Number.isInteger(x) && x >= 0 && x < n && list.indexOf(x) === i; });
  }
  function trLa(q) { return !!q && q.to === "la"; }
  /* (2.8) A tile question is played only if it is whole: otherwise it drops out of its file alone, and the rest of the
     file plays. */
  function cleanTr(q) {
    if (!q || typeof q.id !== "string" || q.type !== "sentence" || typeof q.translation !== "string" || !q.translation) { return false; }
    var la = trLa(q), W = q.words, n = Array.isArray(W) ? W.length : 0, texts = [];
    if (q.to !== undefined && q.to !== "la" && q.to !== "en") { return false; }
    if (la ? (n < 2 || n > 7) : (n < 3 || n > 8)) { return false; }
    if (!W.every(function (w) { return !!w && typeof w.w === "string" && w.w && typeof w.en === "string" && w.en && typeof w.f === "string" && w.f; })) { return false; }
    if (la) {
      if (q.tiles !== undefined || q.also !== undefined) { return false; }
      /* a phrase (its last word has no final mark) says which case it asks */
      if (!/^[.!?]$/.test(String(W[n - 1].after || "")) && !own(TR_CASES, q["case"])) { return false; }
      texts = W.map(trTileText);
    } else {
      if (!Array.isArray(q.tiles) || q.tiles.length < 2 || q.tiles.length > 7) { return false; }
      if (!q.tiles.every(function (t) { return !!t && typeof t.t === "string" && t.t && trIdx(t.w, n); })) { return false; }
      if (q.also !== undefined && !(Array.isArray(q.also) && q.also.every(function (s) { return typeof s === "string"; }))) { return false; }
      texts = q.tiles.map(function (t) { return t.t; });
    }
    var D = q.decoys;
    if (!Array.isArray(D) || D.length < 2 || D.length > 4) { return false; }
    if (!D.every(function (d) { return !!d && typeof d.t === "string" && d.t && typeof d.k === "string" && d.k && typeof d.say === "string" && d.say && (la ? trIdx(d.w, n) : d.w === undefined || trIdx(d.w, n)); })) { return false; }
    texts = texts.concat(D.map(function (d) { return d.t; }));
    if (texts.length > 10 || texts.some(function (t, i) { return texts.indexOf(t) !== i; })) { return false; }
    /* the line the Inspector says about a wrong order: in every question of Say It in English; in Say It in Latin
       where some order is wrong (a question whose every order is right has none) */
    if (q.order !== undefined || !la) {
      if (!q.order || typeof q.order.say !== "string" || !q.order.say) { return false; }
    }
    return true;
  }
  /* (2.8) The check of a line of tiles. These functions follow the rules the question files are written to, line
     for line (a test holds them to those rules on every order of every question): line is the
     texts of the tiles on the line, in order. The result: { ok: true } (with usual, in Latin) or { ok: false, slip:
     "decoy" | "missing" | "order", k, say?, decoy?, tile?, en?, words?, limit?, marks } (marks: the places on the line
     to mark). */
  function trBare(s) { return String(s).replace(/[.!?]$/, "").replace(/,/g, "").replace(/\s+/g, " ").trim().toLowerCase(); }
  /* the order of tiles (indexes into texts) that says s, each tile once; null if none does */
  function trSplit(s, texts) {
    var low = texts.map(function (t) { return String(t).toLowerCase(); }), used = [], out = [];
    function go(rest) {
      if (!rest) { return out.length === low.length; }
      for (var i = 0; i < low.length; i++) {
        if (used[i]) { continue; }
        var t = low[i];
        if (rest === t || rest.indexOf(t + " ") === 0) {
          used[i] = true; out.push(i);
          if (go(rest === t ? "" : rest.slice(t.length + 1))) { return true; }
          used[i] = false; out.pop();
        }
      }
      return false;
    }
    return go(trBare(s)) ? out.slice() : null;
  }
  /* the accepted orders of a question: the tiles' own order, then each also (as orders of the tiles) */
  function trOrders(q) {
    var texts = (q.tiles || []).map(function (t) { return t.t; }), out = [texts.map(function (x, i) { return i; })];
    (Array.isArray(q.also) ? q.also : []).forEach(function (s) { var o = trSplit(s, texts); if (o) { out.push(o); } });
    return out;
  }
  function trJudge(q, line) {
    if (q.to === "la") { return trJudgeLa(q, line); }
    var texts = q.tiles.map(function (t) { return t.t; }), dec = q.decoys || [], i;
    var ids = line.map(function (t) {
      var r = texts.indexOf(t);
      if (r >= 0) { return { right: r }; }
      for (var j = 0; j < dec.length; j++) { if (dec[j].t === t) { return { decoy: j }; } }
      throw new Error("no tile " + t);
    });
    var orders = trOrders(q), seq = ids.map(function (x) { return x.right === undefined ? -1 : x.right; });
    if (orders.some(function (o) { return o.length === seq.length && o.every(function (x, k) { return x === seq[k]; }); })) { return { ok: true }; }
    var decoyAt = [];
    ids.forEach(function (x, k) { if (x.decoy !== undefined) { decoyAt.push(k); } });
    if (decoyAt.length) {
      var d = dec[ids[decoyAt[0]].decoy];
      return { ok: false, slip: "decoy", k: d.k, say: d.say, decoy: d.t, words: [].concat(d.w), marks: decoyAt };
    }
    for (i = 0; i < texts.length; i++) {
      if (seq.indexOf(i) < 0) { return { ok: false, slip: "missing", k: "missing", words: [].concat(q.tiles[i].w), tile: texts[i], marks: [] }; }
    }
    /* all the right tiles and nothing else: the order; marks where the line differs from the nearest accepted order */
    var best = null, bestHits = -1;
    orders.forEach(function (o) { var h = o.filter(function (x, k) { return x === seq[k]; }).length; if (h > bestHits) { bestHits = h; best = o; } });
    var marks = [];
    seq.forEach(function (x, k) { if (x !== best[k]) { marks.push(k); } });
    return { ok: false, slip: "order", k: q.order && q.order.k, say: q.order && q.order.say, marks: marks };
  }
  /* the right tile of a Latin word: the word as written, its first letter small unless its headword has a capital */
  function trTileText(w) {
    var t = String(w && w.w || "");
    return /^[A-ZĀĒĪŌŪ]/.test(String(w && w.lemma || "")) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  }
  /* What the order rule (which orders of the Latin words are right) needs, read from the words alone: the clauses,
     the blocks, the little words. */
  function trShape(q) {
    var W = Array.isArray(q.words) ? q.words : [], n = W.length, i, seg = [], s = 0, parent = [], kids = [];
    var last = W[n - 1] || {}, question = last.after === "?";
    for (i = 0; i < n; i++) { seg.push(s); if (W[i] && W[i].after === ",") { s++; } }
    for (i = 0; i < n; i++) { kids.push([]); parent.push(-1); }
    /* a describing word or a genitive belongs to the noun its of names; a predicate describing word (r pred, of a
       subject) does not: it is said of the subject. A describing word of a predicate noun is. */
    for (i = 0; i < n; i++) {
      var w = W[i] || {}, o = w.of;
      if (!Number.isInteger(o) || o < 0 || o >= n || o === i) { continue; }
      if (w.r === "pred" && !(W[o] && W[o].r === "pred")) { continue; }
      parent[i] = o;
    }
    var lem = function (k) { return W[k] ? W[k].lemma : ""; };
    var isPrep = function (k) { return !!W[k] && W[k].f === "preposition"; };
    var root = function (k) { var guard = 0; while (k >= 0 && parent[k] >= 0 && guard++ < n) { k = parent[k]; } return k; };
    /* et that joins two words of one block belongs to that block */
    var joins = {};
    for (i = 0; i < n; i++) {
      if (lem(i) !== "et" && lem(i) !== "sed") { continue; }
      var firstInSeg = i === 0 || seg[i - 1] !== seg[i];
      if (firstInSeg || i === n - 1) { continue; }
      var L = root(i - 1), R = root(i + 1);
      joins[i] = { L: L, R: R, inside: L === R && L >= 0 };
      if (joins[i].inside) { parent[i] = L; }
    }
    for (i = 0; i < n; i++) { if (parent[i] >= 0) { kids[parent[i]].push(i); } }
    var block = function (k) { var out = [k]; kids[k].forEach(function (c) { out = out.concat(block(c)); }); return out; };
    var unit = function (k) { var r = root(k); return r >= 0 ? block(r) : [k]; };
    var limits = [];
    for (i = 0; i < n; i++) { if (kids[i].length) { limits.push({ limit: "block", head: i, members: block(i) }); } }
    for (i = 0; i < n; i++) {
      var l = lem(i);
      if (isPrep(i) && i + 1 < n) { limits.push({ limit: "preposition", word: i, after: unit(i + 1) }); }
      /* (2.29) chapter 26: quam. Right before a superlative (quam fortissimōs, “as brave as possible”) it stands as nōn
         stands before its word. Quam “than” (f conjunction) stands right before the thing it brings (quam urbs), as a
         preposition does, and after its comparative (antīquior … quam urbs), as a predicate noun stands after its
         subject: the two things of a comparison are tiles of one case, and only the place of quam tells them apart */
      if (l === "quam" && i + 1 < n && W[i].f === "adverb" && /superlative$/.test(String((W[i + 1] || {}).f || ""))) { limits.push({ limit: "not", word: i, target: i + 1 }); }
      if (l === "quam" && i + 1 < n && W[i].f === "conjunction") {
        limits.push({ limit: "preposition", word: i, after: unit(i + 1) });
        for (var cq = i - 1; cq >= 0 && seg[cq] === seg[i]; cq--) {
          if (/comparative$/.test(String((W[cq] || {}).f || ""))) { limits.push({ limit: "predicate", word: i, pred: [i], subj: [cq] }); break; }
        }
      }
      if (l === "nōn" && i + 1 < n) { limits.push({ limit: "not", word: i, target: i + 1 }); }
      /* (2.31) chapter 28: nē with a wish (Nē taceāmus, nē hoc faciāmus) stands somewhere before its verb, the first
         verb after it in its comma part as written. A nē that opens a clause (cl) is that clause's first word instead */
      if (l === "nē" && W[i].cl !== true) {
        for (var vn = i + 1; vn < n && seg[vn] === seg[i]; vn++) { if (W[vn] && W[vn].r === "verb") { limits.push({ limit: "not", word: i, before: vn }); break; } }
      }
      /* (2.32) chapter 29: tam stands right before the word it goes with (tam clāra, tam bene), as nōn stands before
         its word */
      if (l === "tam" && i + 1 < n && W[i].f === "adverb") { limits.push({ limit: "not", word: i, target: i + 1 }); }
      if (l === "Ō" && i + 1 < n) { limits.push({ limit: "address", word: i, after: unit(i + 1) }); }
      var starter = l === "itaque" || l === "sī" || l === "ubi" || l === "quandō" || l === "quārē" || (l === "quid" && question) || (l === "uter" && question) || ((l === "quis" || l === "quī?") && question) || ((l === "et" || l === "sed") && (i === 0 || seg[i - 1] !== seg[i])); /* (2.12) uter in a question starts it, as quid; (2.18) itaque, “and so”, stands first in its sentence; (2.22) quis and quī? (quis, quid, quod ...) in a question start it too, as quid */
      /* (2.14) a half that begins with et or sed (et first in its half as written, and not the sentence's first half)
         never stands before the half written just before it: “Viam invenīmus, et eam laudāmus.” may not be built
         “et eam laudāmus viam invenīmus”, which is not Latin (et joins what comes after to what came before). The
         first limit of such an et or sed holds the words of that earlier half (before): each must stand before it. */
      var F = { limit: "first", word: i };
      if ((l === "et" || l === "sed") && i > 0 && seg[i - 1] !== seg[i]) { F.before = []; for (var h = 0; h < n; h++) { if (seg[h] === seg[i] - 1) { F.before.push(h); } } }
      /* (2.33) chapter 30: a starter that stands in a clause marked with cl (ubi, quandō or quārē opening an indirect
         question: Dīc mihi ubi sīs) is first in that clause (the clause's own limit, below), not in its comma part */
      if (starter && !(W[i] && W[i].cl === true)) { limits.push(F); }
      if (joins[i]) {
        var J = joins[i];
        limits.push({ limit: "between", word: i, L: J.inside ? [i - 1] : unit(i - 1), R: J.inside ? [i + 1] : unit(i + 1) });
      }
      if (W[i] && W[i].que === true && i > 0) { limits.push({ limit: "que", word: i, partner: root(i - 1) === root(i) ? [i - 1] : unit(i - 1) }); }
    }
    /* a predicate noun (r pred with no of) after its subject (a nominative of the same clause that belongs to no one) */
    for (i = 0; i < n; i++) {
      if (!W[i] || W[i].r !== "pred" || W[i].of !== undefined) { continue; }
      for (var j = 0; j < n; j++) {
        if (W[j] && W[j].r === "nom" && parent[j] < 0 && seg[j] === seg[i]) { limits.push({ limit: "predicate", word: i, pred: block(i), subj: block(j) }); }
      }
    }
    /* (2.20) the relative clause: the words with rel (rel names the antecedent, the word the relative points back
       to). It stays whole ("clause", also in a sentence of one comma part: trBreak); its first word as written (the
       relative, or its preposition) stands first in it ("first", read from its members); and that first word stands
       right after its antecedent's block ("antecedent", as que stands after its partner). The main clause may be
       parted, only by its relative clause right after the antecedent (Poētam quī recitat laudāmus). */
    var relM = [], rels = [];
    for (i = 0; i < n; i++) { if (W[i] && W[i].rel !== undefined) { relM.push(i); } }
    if (relM.length) {
      var ante = W[relM[0]].rel;
      rels.push({ members: relM, starter: relM[0], ante: ante });
      limits.push({ limit: "first", word: relM[0], members: relM });
      if (Number.isInteger(ante) && ante >= 0 && ante < n && relM.indexOf(ante) < 0) { limits.push({ limit: "antecedent", word: relM[0], partner: unit(ante) }); }
    }
    /* (2.31) chapter 28: a clause that ut or nē opens (the words with cl: true: a purpose clause, or ut “as” with a
       fact). It stays whole, and its first word as written (ut or nē) stands first in it, as in a relative clause;
       it has no antecedent, so it may stand before, after or inside the main clause. */
    var clM = [];
    for (i = 0; i < n; i++) { if (W[i] && W[i].cl === true) { clM.push(i); } }
    if (clM.length) { rels.push({ members: clM, starter: clM[0] }); limits.push({ limit: "first", word: clM[0], members: clM }); }
    /* (2.32) chapter 29: a clause of result (ut and a subjunctive after tam, ita, sīc or tantus in the main clause)
       stands after its sign word: Tam bene cucurrī ut nōn caperer */
    if (clM.length && lem(clM[0]) === "ut" && clM.some(function (k) { return W[k].r === "verb" && /subjunctive$/.test(String(W[k].f || "")); })) {
      for (i = 0; i < n; i++) {
        var ls = lem(i);
        if (W[i] && W[i].cl !== true && (ls === "tam" || ls === "ita" || ls === "sīc" || ls === "tantus")) { limits.push({ limit: "not", word: i, before: clM[0] }); }
      }
    }
    var segs = [];
    for (i = 0; i < n; i++) { (segs[seg[i]] = segs[seg[i]] || []).push(i); }
    return { n: n, seg: seg, segs: segs, parent: parent, limits: limits, rels: rels };
  }
  /* null when the order (word indexes in the line's order) keeps the rule, else { limit, marks: places on the line } */
  var TR_LIMITS = ["clause", "block", "preposition", "not", "address", "first", "antecedent", "between", "que", "predicate"];   /* (2.20) antecedent */
  function trBreak(S, perm) {
    var pos = [], i;
    perm.forEach(function (w, p) { pos[w] = p; });
    var contiguous = function (ws) { var ps = ws.map(function (w) { return pos[w]; }).sort(function (a, b) { return a - b; }); return ps[ps.length - 1] - ps[0] === ps.length - 1; };
    var found = {};
    /* 1 a clause stays whole */
    S.segs.forEach(function (ws) {
      if (found.clause || ws.length < 2 || S.segs.length < 2 || contiguous(ws)) { return; }
      var ps = ws.map(function (w) { return pos[w]; }).sort(function (a, b) { return a - b; }), run = [ps[0]];
      for (var k = 1; k < ps.length && ps[k] === ps[k - 1] + 1; k++) { run.push(ps[k]); }
      found.clause = ps.filter(function (p) { return run.indexOf(p) < 0; });
    });
    /* (2.20) a relative clause stays whole, also in a sentence of one comma part */
    (S.rels || []).forEach(function (R) {
      if (found.clause || R.members.length < 2 || contiguous(R.members)) { return; }
      var ps = R.members.map(function (w) { return pos[w]; }).sort(function (a, b) { return a - b; }), run = [ps[0]];
      for (var k = 1; k < ps.length && ps[k] === ps[k - 1] + 1; k++) { run.push(ps[k]); }
      found.clause = ps.filter(function (p) { return run.indexOf(p) < 0; });
    });
    S.limits.forEach(function (L) {
      if (found[L.limit]) { return; }
      var p = pos[L.word], bad = null;
      if (L.limit === "block") {
        if (!contiguous(L.members)) {
          var others = L.members.filter(function (w) { return w !== L.head; });
          var lone = others.filter(function (w) { return !L.members.some(function (v) { return v !== w && Math.abs(pos[v] - pos[w]) === 1; }); });
          bad = (lone.length ? lone : others).map(function (w) { return pos[w]; });
        }
      } else if (L.limit === "preposition" || L.limit === "address") {
        if (!(p + 1 < S.n && L.after.some(function (w) { return pos[w] === p + 1; }))) { bad = [p]; }
      } else if (L.limit === "not") {
        if (L.before !== undefined ? pos[L.before] < p : pos[L.target] !== p + 1) { bad = [p]; }   /* (2.31) before: nē before its verb */
      } else if (L.limit === "first") {
        var mine = (L.members || S.segs[S.seg[L.word]]).map(function (w) { return pos[w]; });   /* (2.20) members: a relative clause */
        if (p !== Math.min.apply(null, mine)) { bad = [p]; }
        /* (2.14) an et or sed that begins a later half: every word of the half written before it stands before it */
        else if (L.before && L.before.some(function (w) { return pos[w] > p; })) { bad = [p]; }
      } else if (L.limit === "between") {
        var at = function (q) { for (var w = 0; w < perm.length; w++) { if (pos[w] === q) { return w; } } return -1; };
        var a = at(p - 1), b = at(p + 1), inL = function (w) { return L.L.indexOf(w) >= 0; }, inR = function (w) { return L.R.indexOf(w) >= 0; };
        if (!(a >= 0 && b >= 0 && ((inL(a) && inR(b)) || (inR(a) && inL(b))))) { bad = [p]; }
      } else if (L.limit === "que" || L.limit === "antecedent") {   /* (2.20) antecedent: right after its block, as que */
        if (!(p > 0 && L.partner.some(function (w) { return pos[w] === p - 1; }))) { bad = [p]; }
      } else if (L.limit === "predicate") {
        var ms = function (ws) { return Math.min.apply(null, ws.map(function (w) { return pos[w]; })); };
        if (ms(L.subj) > ms(L.pred)) { bad = [ms(L.pred)]; }
      }
      if (bad) { found[L.limit] = bad.sort(function (x, y) { return x - y; }); }
    });
    for (i = 0; i < TR_LIMITS.length; i++) { if (found[TR_LIMITS[i]]) { return { limit: TR_LIMITS[i], marks: found[TR_LIMITS[i]] }; } }
    return null;
  }
  function trJudgeLa(q, line) {
    var texts = q.words.map(trTileText), dec = q.decoys || [], i;
    var ids = line.map(function (t) {
      var r = texts.indexOf(t);
      if (r >= 0) { return { right: r }; }
      for (var j = 0; j < dec.length; j++) { if (dec[j].t === t) { return { decoy: j }; } }
      throw new Error("no tile " + t);
    });
    var decoyAt = [];
    ids.forEach(function (x, k) { if (x.decoy !== undefined) { decoyAt.push(k); } });
    if (decoyAt.length) {
      var d = dec[ids[decoyAt[0]].decoy];
      return { ok: false, slip: "decoy", k: d.k, say: d.say, decoy: d.t, words: [].concat(d.w), marks: decoyAt };
    }
    var seq = ids.map(function (x) { return x.right; });
    for (i = 0; i < texts.length; i++) {
      if (seq.indexOf(i) < 0) { return { ok: false, slip: "missing", k: "missing", tile: texts[i], en: q.words[i].en, words: [i], marks: [] }; }
    }
    var b = trBreak(trShape(q), seq);
    if (!b) { return { ok: true, usual: seq.every(function (x, k) { return x === k; }) }; }
    return { ok: false, slip: "order", k: q.order && q.order.k, say: q.order && q.order.say, limit: b.limit, marks: b.marks };
  }
  /* the right tiles of a question, in order: the data's tiles, or (Say It in Latin) its words, one tile a word */
  function trTiles(q) { return trLa(q) ? q.words.map(function (w, i) { return { t: trTileText(w), w: i }; }) : q.tiles; }
  /* the question as the check reads it (a Latin question's right tiles are its words) */
  function trJudgeQ(q, line) { return trLa(q) ? trJudgeLa(q, line) : trJudge(q, line); }
  /* a round of a drill file: ten questions, drawn anew (null: the drill has none to give). A question that is
     not whole is left out of the round, alone: the file and the rest of its round stay. */
  function drillRound(file) {
    var spec = file ? (file.verbDrill || file.nounDrill) : null, d = file && file.verbDrill ? vdrill() : drill(), qs = null;
    if (!d || !spec) { return null; }
    try { qs = d.draw(spec.chapter, spec.count); } catch (e) { qs = null; }
    if (!Array.isArray(qs)) { return null; }
    qs = qs.filter(cleanQuestion);
    return qs.length && cleanFile({ id: file.id, questions: qs, briefing: file.briefing }) ? qs : null;
  }
  /* the drill file of a chapter, with a first set of questions, so that it is a whole file like any other */
  function drillFile(nd, chapter, grade, n) {
    var f = null;
    try { f = nd.file(chapter, grade, n); } catch (e) { f = null; }
    if (!f || !(f.nounDrill || f.verbDrill) || typeof f.id !== "string") { return null; }
    f.questions = drillRound(f) || [];
    return cleanFile(f) ? f : null;
  }
  /* (2.6) a class on chapter 1, the first of its course, whose units begin later (chapter 2): chapter 1 has its
     "Every verb" file, so no unit is opened ahead of the class (casebookPlan does not know the drill: it is
     asked here, once the scripts are in) */
  function planOwn(plan, p) {
    var vd = vdrill(), c = +p.chapter, f = null, co = plan.course || gradeChapters(p.grade);
    if (!plan.ahead || !vd || !co || c < co.first || c > co.last) { return plan; }
    try { f = vd.file(c, co.grade, 1); } catch (e) { f = null; }
    if (!f || !f.verbDrill) { return plan; }
    return { open: [], locked: plan.open.concat(plan.locked).sort(function (a, b) { return a.chapter - b.chapter; }), ahead: 0, course: plan.course };
  }
  /* The units of a casebook with the drill files in them, for the chapters of its course (plan.course). A
     chapter whose case files could not be opened gets none: the home says that its files are missing.
     Returns the last chapter whose nouns are in (0: no drill), for the list of nouns in the Notebook; the last
     chapter whose verbs are in goes to plan.verbs (0: none). The files are those of the course's grade (an 8th
     grader on chapter 5 has the same file as a 6th grader: its briefing names the grades before the course's,
     never the player's). In a chapter, "Every noun" comes first, then "Every verb". */
  function addDrill(units, plan, failed, p) {
    var nd = drill(), vd = vdrill(), gc = plan.course || gradeChapters(p.grade);
    plan.verbs = 0;
    if ((!nd && !vd) || !gc) { return 0; }
    var last = Math.min(Math.max(+p.chapter || 0, plan.ahead || 0), gc.last), c, any = false;
    for (c = gc.first; c <= last; c++) {
      if (failed.indexOf(c) >= 0) { continue; }
      var u = null, i, add = [];
      for (i = 0; i < units.length; i++) { if (units[i].chapter === c) { u = units[i]; } }
      /* (a unit is built once and kept: its drill files are added once) */
      var hasN = !!u && u.files.some(function (x) { return !!x.nounDrill; }), hasV = !!u && u.files.some(function (x) { return !!x.verbDrill; });
      if (hasN) { any = true; }
      if (hasV) { plan.verbs = c; }
      /* (2.8) after the highest number of the chapter's files (an add-on's file keeps its own number: chapter 1's Say
         It in English is file 6 whether or not Sounds and Letters, file 5, is in the casebook) */
      var at = (u ? u.files.reduce(function (m, x) { return Math.max(m, +x.n || 0); }, u.files.length) : 0) + 1;
      if (nd && !hasN) {
        var f = drillFile(nd, c, gc.grade, at);
        if (f) { any = true; add.push(f); at++; }   /* (chapter 1 has no noun to drill) */
      }
      if (vd && !hasV) {
        var g = drillFile(vd, c, gc.grade, at);
        if (g) { plan.verbs = c; add.push(g); }   /* (a chapter with no new verb grammar has none: 2 and 3) */
      }
      if (!add.length) { continue; }
      if (u) { u.files = u.files.concat(add); }
      else { units.push({ chapter: c, grade: gc.grade, title: chapterInfo(c).short || "", jobs: {}, method: null, charts: [], wordList: null, files: add, builtIn: false, drill: true }); }
    }
    units.sort(function (a, b) { return a.chapter - b.chapter; });
    return any ? last : 0;
  }
  /* (chapter tests) the test of a chapter: one file under "Tests", before the mock papers; its paper is drawn when it
     is opened (js/tests.js) */
  function addTests(units) {
    units.forEach(function (u) {
      if (u.drill || u.partial || u.files.some(function (f) { return !!f.chapterTest; })) { return; }   /* (a chapter that did not load whole has no test: its paper would have gaps) */
      u.files = [{ id: "c" + u.chapter + "-ctest", title: "Chapter " + u.chapter + " Test", blurb: "", group: "test", chapterTest: u.chapter, questions: [] }].concat(u.files);
    });
  }
  /* the casebook of the player on the case: its files, its jobs, its charts, its Notebook */
  function useCasebook(units, plan, failed, nouns, p) {
    var ids = {};
    BOOK = { units: units, locked: plan.locked, ahead: plan.ahead, failed: failed, partial: [], lost: false, short: false, nouns: nouns || 0, verbs: plan.verbs || 0, course: plan.course || null };
    FILES = []; FILE_CH = {}; JOBS = {};
    /* (2.13) a casebook opened anew has its class's chapter open and the others folded */
    FOLD = null;
    units.forEach(function (u) {
      /* (2.13) a chapter's files group by group: the order of its page, of its numbers and of the main button */
      byGroup(u.files).forEach(function (f) { if (!ids[f.id]) { ids[f.id] = true; FILES.push(f); FILE_CH[f.id] = u.chapter; } });
      for (var k in u.jobs) { if (own(u.jobs, k)) { JOBS[k] = u.jobs[k]; } }
    });
    jobStyles();
    var byId = {};
    CHARTS = [];
    units.forEach(function (u) { u.charts.forEach(function (c) { if (!own(byId, c.id)) { CHARTS.push(c.id); } byId[c.id] = c; }); });
    CHARTS = CHARTS.map(function (id) { return byId[id]; });
    LATIN = null;
    useCases(p);
    numberFiles();
    buildNotebook();
  }
  /* (2.3) the rogues of the casebook's grade (courses-cases.js: villains) and their pictures: the kit
     (js/rogues.js) and the grade's files of pictures (courses-cases.js: art; without an entry, the grade's
     js/rogues-g<grade>.js); loaded with the units, in any order. A file that does not come leaves its cases
     out (useCases), or their headers without pictures. */
  function artOf(g) {
    var A = C.art, list = A && typeof A === "object" && own(A, String(g)) && Array.isArray(A[String(g)]) ? A[String(g)] : ["js/rogues-g" + Math.floor(+g) + ".js"];
    return list.map(String).filter(function (src, i, all) { return /^js\/rogues-[A-Za-z0-9_-]+\.js$/.test(src) && all.indexOf(src) === i; });
  }
  /* (the files asked for, for the casebook's notice when one did not come) */
  function caseArtSrc(g) {
    var V = C.villains, src = window.CaseLogic && V && own(V, String(g)) ? String(V[String(g)]) : "";
    return /^js\/[A-Za-z0-9\/_-]+\.js$/.test(src) ? [src, "js/rogues.js"].concat(artOf(g)) : [];
  }
  function loadCaseArt(g, done) {
    var list = caseArtSrc(g), waiting = list.length;
    if (!waiting) { done(); return; }
    function one() { waiting--; if (!waiting) { done(); } }
    list.forEach(function (src) { loadScript(src, one); });
  }
  /* The casebook is built when its files are in. Whatever happens while it is built, done() is called: an
     error there (files and engine that do not fit each other, a fault in the game) is thrown again for the
     console, and the casebook opens empty, with the line that its chapters could not be opened, in place of a
     page that waits for ever. */
  function openCasebook(p, done) {
    var plan = casebookPlan(p), waiting = 3, grade = plan.course ? plan.course.grade : p.grade;
    function ready() {
      waiting--;
      if (waiting) { return; }
      var units = [], failed = [];
      try {
        plan = planOwn(plan, p);
        plan.open.forEach(function (e) { var u = unitOf(e); if (u) { units.push(u); } else { failed.push(+e.chapter); } });
        var nouns = addDrill(units, plan, failed, p);
        addTests(units);
        useCasebook(units, plan, failed, nouns, p);
        BOOK.partial = units.filter(function (u) { return !!u.partial; }).map(function (u) { return u.chapter; });
        BOOK.lost = lostOf(DRILL_SRC.concat(caseArtSrc(grade)));
        /* (short: case files are missing, a chapter's add-on or a drill; a picture file that did not come costs no file) */
        BOOK.short = BOOK.partial.length > 0 || lostOf(DRILL_SRC);
      } catch (e) {
        throwLater(e);
        try { useCasebook([], { open: [], locked: arr(plan.locked), ahead: 0, course: plan.course || null }, arr(plan.open).map(function (x) { return +x.chapter; }), 0, p); }
        catch (e2) { throwLater(e2); }
      }
      done();
    }
    loadUnits(plan.open, ready);
    loadDrill(ready);
    loadCaseArt(grade, ready);
  }


  /* ---------------------------------------------------------------- DOM */
  var app = $("app"), desk = $("desk"), stage = $("stage"), tbMid = $("tbMid");
  var homeBtn = $("homeBtn"), soundBtn = $("soundBtn"), musicBtn = $("musicBtn"), nbBtn = $("nbBtn"), streakEl = $("streak"), streakN = $("streakN");
  /* (2.13) the one sound button of the top bar and its menu, where the two switches (soundBtn, musicBtn) now are */
  var audioBtn = $("audioBtn"), audioMenu = $("audioMenu"), audioScrim = $("audioScrim");
  var gamesLink = $("gamesLink"), chip = $("playerChip");
  var inspFig = $("inspFig"), bubble = $("bubble"), bText = $("bText"), bName = $("bName"), bNext = $("bNext");
  var live = $("live"), fx = $("fx");
  var nb = $("notebook"), nbScrim = $("nbScrim"), nbClose = $("nbClose"), nbPages = $("nbPages");
  var cf = $("confirm"), cfScrim = $("cfScrim"), cfNo = $("cfNo"), cfYes = $("cfYes");
  var skA = document.querySelector(".sk-a"), skB = document.querySelector(".sk-b");
  var logoSub = document.querySelector("#logo small"), cfTitle = $("cfTitle"), cfText = $("cfText");
  bName.textContent = D.inspector.name;
  /* the confirm dialog says what Reset progress asks; removing a player borrows it with its own words */
  var CF_RESET = { title: cfTitle ? cfTitle.textContent : "", text: cfText ? cfText.textContent : "", no: cfNo.textContent, yes: cfYes.textContent };
  /* the line under the title: the player's grade and chapter (it must fit at 320 px beside the buttons) */
  function syncLogo() {
    /* (the two halves of the line are spans: on a narrow phone beside the way back to all the games they take a line each) */
    if (logoSub) { logoSub.innerHTML = player ? esc(ordinal(player.grade) + " grade") + '<span class="lg-dot"> · </span><span class="lg-ch">Chapter ' + esc(player.chapter) + "</span>" : "Wheelock\u2019s Latin"; }
    syncChip();
  }

  /* the case colors come from data.js; the stylesheet carries the same values as a fallback.
     The verb is not a case: its tag keeps the stylesheet's warm gray (the gray in data.js leans violet,
     and violet belongs to the accusative alone). */
  try {
    CASE_KEYS.forEach(function (k) { if (D.cases[k] && /^#[0-9a-f]{3,8}$/i.test(D.cases[k].color)) { document.documentElement.style.setProperty("--" + k, D.cases[k].color); } });
  } catch (e) { /* keep the fallback */ }

  var view = "players";
  var R = null;        /* the round being played */
  var B = null;        /* the briefing on screen */
  var T = null;        /* the training case on screen */
  var paused = null;   /* a round the player stepped away from */
  var HELD = "caseDetective.open", held = heldRead();   /* what was open when the page was loaded again (see hold) */
  var seq = null;      /* a run of bubble lines the player pages through (home greeting) */
  var kb = false;      /* true while the player is driving with the keyboard */
  var greeted = false; /* he says hello once per visit to the page */
  var moving = 0;      /* the window's height is changing (a timer: see the listener of "resize") */
  var viewTimers = [];
  function later(fn, ms) {
    var t = setTimeout(function () { try { fn(); } catch (e) { /* a late timer must never break the game */ } }, ms);
    viewTimers.push(t);
    return t;
  }
  function clearViewTimers() { viewTimers.forEach(function (t) { clearTimeout(t); }); viewTimers = []; }

  /* screen readers get each full line once; the text is cleared again so it is not found twice */
  var liveSet = 0, liveClear = 0;
  function announce(text) {
    clearTimeout(liveSet);
    clearTimeout(liveClear);
    live.textContent = "";
    liveSet = setTimeout(function () { live.textContent = text; }, 40);
    liveClear = setTimeout(function () { live.textContent = ""; }, 7000);
  }

  /* How far the page runs past the bottom of the screen. Measured on the layout box of the page, not on
     the scrolling height: a piece that is still sliding into place must not count as overflow. */
  function pageOver() {
    return Math.max(0, Math.ceil(app.getBoundingClientRect().height - pageHigh() - 0.05));
  }
  /* The height of the screen that the page is laid out for. A finger that pulls the page down from its top makes Safari on
     a phone report a window that is lower by as much, for as long as the page is pulled, while 100dvh (the least height of
     the page in the stylesheet) stays. The screen is as high as before, and nothing may be fitted for less. */
  function pageHigh() { return touchScreen ? Math.max(window.innerHeight, parseFloat(getComputedStyle(app).minHeight) || 0) : window.innerHeight; }
  /* true while the Inspector stands in his own column beside the desk (laptops, phones on their side) */
  function wideLayout() {
    try { return getComputedStyle(inspFig.parentNode).position === "fixed"; } catch (e) { return false; }
  }

  /* ------------------------------------------------------- the Inspector */
  var insp = window.Detective.create({ size: 120, variant: "bust", mood: "idle" });
  inspFig.appendChild(insp);
  var inspVariant = "", inspSize = 0;
  var docked = null;   /* the slot in the case note he has hopped into (see fitAnswered) */
  /* Low and wide (a phone on its side, a zoomed-in laptop): his bubble hangs in his own column, above
     him, and a clue lies at the foot of that column. He takes the room between the two. When a clue
     leaves him too little he lets it cover his coat rather than hide his face behind the bubble. */
  var LOW_MIN = 72, LOW_MIN_FULL = 150, lowMax = 0, lowOn = false;
  function lowLayout() {
    try { return getComputedStyle(bubble.parentNode).position === "fixed"; } catch (e) { return false; }
  }
  function lowFit() {
    if (docked || !lowLayout()) {
      if (lowOn) { lowOn = false; app.style.removeProperty("--low-b"); app.style.removeProperty("--low-bub"); app.style.removeProperty("--insp"); app.classList.remove("low-side"); }
      return;
    }
    lowOn = true;
    /* measured in the plain state: on the sill (low-side) the button beside him is narrower and may wrap */
    app.style.removeProperty("--insp");
    app.classList.remove("low-side");
    var base = inspFig.clientHeight, br = bubble.getBoundingClientRect();
    var note = view === "play" ? desk.querySelector(".clue-note") : null;
    var bar = desk.querySelector(".dock.stick:not([hidden]), .v-home .dock, .v-players .dock, .res-actions > .btn.primary, .play-dock .clue-btn");
    /* (layout heights, not drawn ones: the clue is still growing into place when this runs) */
    var nh = note ? note.offsetHeight : 0, sh = 0, side = false;
    if (bar && bar.getClientRects().length && getComputedStyle(bar).position === "fixed") { sh = Math.ceil(pageHigh() - bar.getBoundingClientRect().top) + (bar.tagName === "BUTTON" ? 7 : 0); }
    /* From the foot of the screen up: the bar, the clue if there is one, then him, then his bubble, right
       over his hat. Where a clue leaves him no room to stand there, he sits down on the sill beside the
       button, under his clue. (While a clue is out only the question is in the bubble: what he says
       after the answer needs no room yet.) */
    var col = pageHigh() - tbMid.parentNode.getBoundingClientRect().bottom - 18 - 6;
    /* the whole figure (small laptop windows) stands on the sill; the bust (phones) rises from behind it */
    var full = String(getComputedStyle(app).getPropertyValue("--insp-variant")).replace(/\s/g, "") === "full", min = full ? LOW_MIN_FULL : LOW_MIN;
    var b = (sh ? sh - (full ? 1 : 5) : 0) + (nh ? nh + 4 : 0), h = Math.min(base, col - Math.max(nh ? 0 : lowMax, br.height) - b);
    if (h < min) {
      if (nh && sh) { side = true; h = Math.min(base, sh - 2); b = 0; }
      /* his smallest size, for the whole screen; and only while a line is too tall for that does he
         sink a little behind the bar */
      else { h = Math.min(base, min); b = Math.max(0, Math.min(b, col - br.height - h)); }
    }
    if (side) { app.classList.add("low-side"); }
    if (h < base) { app.style.setProperty("--insp", Math.round(h) + "px"); }
    app.style.setProperty("--low-b", Math.round(b) + "px");
    app.style.setProperty("--low-bub", Math.round(side ? sh + nh + 9 : b + h + 4) + "px");
  }
  /* how far his bubble reaches up under the top bar there (the page itself cannot be too long before
     the answer: his column is pinned to the screen) */
  function lowOver() {
    if (!lowOn || docked) { return 0; }
    return Math.max(0, Math.ceil(tbMid.parentNode.getBoundingClientRect().bottom - bubble.getBoundingClientRect().top));
  }
  function fitInspector() {
    if (docked) { return; }
    lowFit();
    var v = "bust";
    try { v = String(getComputedStyle(app).getPropertyValue("--insp-variant")).replace(/\s/g, "") === "full" ? "full" : "bust"; } catch (e) { v = "bust"; }
    if (v !== inspVariant) { inspVariant = v; insp.setVariant(v); app.setAttribute("data-insp", v); }
    var h = Math.round(inspFig.clientHeight) || 120;
    if (h !== inspSize) { inspSize = h; insp.setSize(h); }
  }
  /* a piece that has just changed place appears to travel there from where it stood */
  function hopFrom(node, from) {
    if (reduced() || !from || !from.width) { return; }
    var to = node.getBoundingClientRect();
    if (!to.width) { return; }
    node.style.setProperty("--hx", (from.left - to.left).toFixed(1) + "px");
    node.style.setProperty("--hy", (from.top - to.top).toFixed(1) + "px");
    node.style.setProperty("--hs", (from.height / to.height).toFixed(3));
    node.classList.remove("hop");
    void node.offsetWidth;
    node.classList.add("hop");
  }
  /* On a small phone the scene folds away once the answer is in, and he hops down into the case note,
     beside his verdict. He is one and the same figure: only his place and his size change. */
  function dockInspector(slot, from) {
    if (!slot || docked === slot) { return; }
    docked = slot;
    slot.appendChild(insp);
    if (inspVariant !== "bust") { inspVariant = "bust"; insp.setVariant("bust"); }
    inspSize = Math.round(slot.clientHeight) || 64;
    insp.setSize(inspSize);
    hopFrom(slot, from);
  }
  function undockInspector() {
    if (!docked) { return; }
    docked = null;
    inspFig.appendChild(insp);
    inspVariant = ""; inspSize = 0;
    fitInspector();
  }
  /* (2.8) his size in the note again, after the slot changed size (trimAnswered's "tr-insp") */
  function fitDocked() {
    if (!docked) { return; }
    var h = Math.round(docked.clientHeight) || 64;
    if (h !== inspSize) { inspSize = h; insp.setSize(h); }
  }
  /* (while he plays the violin, a new mood puts it away at once: see the violin, below) */
  function mood(m) { if (idle.on) { violinOff(true); } insp.setMood(m); }
  function act(m, ms) { if (idle.on) { violinOff(); } insp.play(m, ms); }
  function talk(on) { insp.talk(on); }
  function lookAt(x, y) { if (x === null) { insp.lookAt(null); } else { insp.lookAt(x, y); } }

  var lookLock = 0, lookTimer = 0, ptrRaf = 0, ptrX = 0, ptrY = 0, ptrIdle = 0;
  function lookAtNode(node, ms) {
    if (!node || !node.getBoundingClientRect) { return; }
    var r = node.getBoundingClientRect();
    if (!r.width) { return; }
    lookAt(r.left + r.width / 2, r.top + r.height / 2);
    lookLock = now() + (ms || 1600);
    clearTimeout(lookTimer);
    lookTimer = setTimeout(function () { lookAt(null); }, ms || 1600);
  }
  var camNow = 0, parX = 0;
  function parallax() {
    if (!skA || !skB) { return; }
    var k = reduced() ? 0 : 1;
    skA.style.transform = "translate3d(" + ((camNow * -5 + parX * 5) * k).toFixed(1) + "px,0,0)";
    skB.style.transform = "translate3d(" + ((camNow * -11 + parX * 11) * k).toFixed(1) + "px,0,0)";
  }
  function onPointerFrame() {
    ptrRaf = 0;
    if (now() > lookLock) { lookAt(ptrX, ptrY); }
    parX = Math.max(-1, Math.min(1, (ptrX / Math.max(1, window.innerWidth)) * 2 - 1));
    parallax();
    clearTimeout(ptrIdle);
    ptrIdle = setTimeout(function () { if (now() > lookLock) { lookAt(null); } }, 2400);
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") { return; }
    ptrX = e.clientX; ptrY = e.clientY;
    if (!ptrRaf && window.requestAnimationFrame) { ptrRaf = requestAnimationFrame(onPointerFrame); }
  }, { passive: true });

  /* ---------------------------------------------------- speech bubble */
  var speech = { id: 0, box: null, segs: [], total: 0, shown: 0, per: 20, t0: 0, raf: 0, safety: 0, tail: 0, done: true, onDone: null };

  function partsNode(parts, opts) {
    var frag = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (!p || !p.html) { return; }
      var node = el("p", p.cls || "");
      var body = el("span", "b-body", rich(p.html));
      body.setAttribute("data-type", p.type === false ? "0" : "1");
      node.appendChild(body);
      frag.appendChild(node);
    });
    if (opts && opts.dots) {
      var d = el("div", "b-dots");
      for (var i = 0; i < opts.dots[1]; i++) { d.appendChild(el("i", i === opts.dots[0] ? "on" : "")); }
      frag.appendChild(d);
    }
    return frag;
  }
  /* The stage keeps the height of the tallest line still to come on this screen, so the desk below it
     does not jump from line to line or from question to question. A calm layout must never cost the
     player a control, though: where the screen is too short, the stage gives back what does not fit.
     Called again when the window changes size or the desk grows. */
  var reserve = null;
  function reserveStage(list, opts) {
    reserve = list && list.length ? { list: list, opts: opts || null } : null;
    applyReserve();
  }
  function applyReserve(whole) {
    stage.style.minHeight = "";
    var low = !docked && lowLayout();
    lowMax = 0;
    if (!reserve || docked) { if (low || lowOn) { fitInspector(); } return; }
    /* low and wide, the bubble is not part of the page's height: there the tallest line to come decides
       how much room he has under it (lowFit) */
    var box = low ? bubble : stage;
    var natural = box.offsetHeight, keep = document.createDocumentFragment(), max = natural;
    while (bText.firstChild) { keep.appendChild(bText.firstChild); }
    reserve.list.forEach(function (parts) {
      bText.textContent = "";
      bText.appendChild(partsNode(parts, reserve.opts));
      max = Math.max(max, box.offsetHeight);
    });
    bText.textContent = "";
    bText.appendChild(keep);
    if (low || lowOn) { lowMax = low ? max : 0; fitInspector(); if (low) { return; } }
    /* (also when the line on show is the tallest one: the lines after it are shorter, and must not let go) */
    stage.style.minHeight = max + "px";
    if (whole) { return; }
    var over = pageOver();
    if (over > 0) { stage.style.minHeight = Math.max(natural, max - over) + "px"; }
  }
  function collectText(node, out) {
    for (var c = node.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3) { out.push(c); } else if (c.nodeType === 1) { collectText(c, out); }
    }
  }
  /* each text node becomes a shown part and a hidden rest, so the bubble has its final size from the first letter */
  function splitText(root, segs) {
    var walker = [];
    collectText(root, walker);
    walker.forEach(function (tn) {
      var s = tn.nodeValue;
      if (!s) { return; }
      var tv = document.createTextNode(""), th = el("span", "th");
      th.textContent = s;
      tn.parentNode.insertBefore(tv, tn);
      tn.parentNode.insertBefore(th, tn);
      tn.parentNode.removeChild(tn);
      segs.push({ tv: tv, th: th.firstChild, s: s, n: s.length });
    });
  }
  function revealTo(count) {
    var left = count;
    for (var i = 0; i < speech.segs.length; i++) {
      var g = speech.segs[i], k = Math.max(0, Math.min(g.n, left));
      if (g.k !== k) { g.k = k; g.tv.nodeValue = g.s.slice(0, k); g.th.nodeValue = g.s.slice(k); }
      left -= g.n;
    }
    speech.shown = count;
  }
  function typeTick() {
    speech.raf = 0;
    if (speech.done) { return; }
    var want = Math.floor((now() - speech.t0) / speech.per) + 1;
    if (want >= speech.total) { finishTyping(true); return; }
    if (want > speech.shown) { revealTo(want); Sfx.play("blip"); }
    speech.raf = requestAnimationFrame(typeTick);
  }
  function stopTyping() {
    if (speech.raf) { cancelAnimationFrame(speech.raf); speech.raf = 0; }
    clearTimeout(speech.safety);
    clearTimeout(speech.tail);
    speech.done = true; speech.onDone = null;
    talk(false);
  }
  /* natural: the line reached its end by itself. The words land fast so nobody waits to read, but his
     mouth keeps going for about as long as the line takes to say. */
  function finishTyping(natural) {
    if (speech.done) { return; }
    var cb = speech.onDone;
    if (speech.raf) { cancelAnimationFrame(speech.raf); speech.raf = 0; }
    clearTimeout(speech.safety);
    clearTimeout(speech.tail);
    revealTo(speech.total);
    speech.done = true; speech.onDone = null;
    if (natural === true) { speech.tail = setTimeout(function () { talk(false); }, Math.max(350, Math.min(1500, speech.total * 22))); } else { talk(false); }
    if (cb) { cb(); }
  }
  /* parts: [{ html, cls, type }]. Only parts with type !== false are typed and read out.
     opts.into: another element to speak into (a clue note, the case note). The bubble is the default. */
  function say(parts, opts) {
    opts = opts || {};
    var box = opts.into || bText;
    if (!speech.done && speech.box !== box) { revealTo(speech.total); }
    stopTyping();
    speech.id++;
    speech.box = box;
    box.textContent = "";
    box.appendChild(partsNode(parts, opts));
    if (box === bText) { tagFit(); }
    if (lowOn) { fitInspector(); }
    if (box === bText) { wordsMore(true); }
    var segs = [], spoken = [];
    parts.forEach(function (p) { if (p && p.html && p.type !== false) { spoken.push(aloud(p.html)); } });
    if (spoken.length && opts.live !== false) { announce(spoken.join(" ")); }
    var instant = opts.instant || reduced() || !window.requestAnimationFrame;
    if (!instant) {
      var bodies = box.querySelectorAll('.b-body[data-type="1"]');
      for (var i = 0; i < bodies.length; i++) { splitText(bodies[i], segs); }
    }
    speech.segs = segs; speech.total = 0; speech.shown = 0;
    segs.forEach(function (g) { g.k = -1; speech.total += g.n; });
    if (!speech.total) {
      speech.done = true;
      if (opts.onDone) { opts.onDone(); }
      return;
    }
    revealTo(0);
    speech.per = Math.max(3, Math.min(26, (opts.ms || 600) / speech.total));
    speech.t0 = now();
    speech.done = false;
    speech.onDone = opts.onDone || null;
    /* (opts.quiet: someone else's line in his bubble, in the arrest: he does not talk) */
    if (!opts.quiet) { talk(true); }
    speech.raf = requestAnimationFrame(typeTick);
    speech.safety = setTimeout(function () { finishTyping(true); }, speech.total * speech.per + 700);
  }
  function sayLine(html, opts) { say([{ html: html }], opts); }

  /* a tap anywhere that is not a control finishes the line at once */
  document.addEventListener("pointerdown", function (e) {
    kb = false;
    var t = e.target;
    if (e.pointerType && e.pointerType !== "mouse" && now() > lookLock) {
      lookAt(e.clientX, e.clientY);
      clearTimeout(ptrIdle);
      ptrIdle = setTimeout(function () { if (now() > lookLock) { lookAt(null); } }, 1500);
    }
    if (!(t && t.closest && t.closest("[data-word]"))) { hideGloss(); }
    if (speech.done) { return; }
    if (t && t.closest && t.closest("button, a, .nb, .confirm")) { return; }
    finishTyping();
  }, true);
  bubble.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("button")) { return; }
    if (!speech.done) { finishTyping(); return; }
    if (seq) { seq.next(); }
  });
  bNext.addEventListener("click", function () {
    Sfx.play("tap");
    if (!speech.done) { finishTyping(); return; }
    if (seq) { seq.next(); }
  });
  function runSequence(lines, moods, onShow) {
    var i = 0;
    function show() {
      var m = moods[i] || "idle";
      if (m.charAt(0) === "!") { act(m.slice(1), 2200); mood("idle"); } else { mood(m); }
      say([{ html: lines[i] }], { dots: lines.length > 1 ? [i, lines.length] : null });
      bNext.hidden = i >= lines.length - 1;
      if (onShow) { onShow(i); }
    }
    seq = { next: function () { if (i < lines.length - 1) { i++; show(); } } };
    show();
  }
  /* children poke the character first: a tap on him, while he has nothing to say, gets a little show.
     Never his cheer or his wince: those two mean right and wrong. */
  var POKES = ["wave", "search", "proud", "think"], pokeN = 0;
  $("insp").addEventListener("click", function () {
    if (!speech.done || docked) { return; }
    act(POKES[pokeN++ % POKES.length], 1300);
    Sfx.play("blip");
  });

  /* ---------------------------------------------------------- top bar */
  /* The way back to all the games, "../index.html", finds the games' home page on the games site and in a
     copy on disk. A host that serves this game's folder alone (a preview) has nothing above it: there the
     link goes to the games site instead, in a new tab. */
  var GAMES_SITE = "https://n0tk3r.github.io/language-games/";
  /* "file", or the host name ("" when the page cannot tell) */
  function siteHost() {
    try { return location.protocol === "file:" ? "file" : String(location.hostname || "").toLowerCase(); } catch (e) { return ""; }
  }
  /* the hosts that have the games' home page above this folder: the games site, a copy on disk, a copy served
     on this computer (the players are chosen there: see "the games' home page" below) */
  function onGamesSite(h) { return h === "file" || h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h === "::1" || /(^|\.)github\.io$/.test(h); }
  function gamesHome() {
    var h = siteHost();
    if (!gamesLink || !h || onGamesSite(h)) { return; }
    gamesLink.setAttribute("href", GAMES_SITE);
    gamesLink.setAttribute("target", "_blank");
    gamesLink.setAttribute("rel", "noopener");
  }
  /* The player chip: on the casebook, the badge and the name of the player on the case (on a phone the badge
     alone), named for a screen reader with the grade and the chapter. On the games site it leads to the home
     page, where the players are chosen; where the game keeps its own screens for the players it is a button
     that opens them (made so at the start). */
  function syncChip() {
    if (!chip) { return; }
    var p = player, show = !!p && (view === "home" || view === "claim");
    if (chip.hidden === show) { chip.hidden = !show; app.classList.toggle("has-chip", show); }
    if (!p) { return; }
    var html = LP.badge(p, "sm") + '<span class="tb-cname">' + esc(p.name) + "</span>";
    if (chip.innerHTML !== html) { chip.innerHTML = html; }
    chip.setAttribute("aria-label", "Playing as " + p.name + ", " + LP.gradeLine(p).replace(/ · /g, ", ") + ". Change player or chapter");
  }
  function setMid(html) { tbMid.innerHTML = html || ""; fitPips(); }
  /* Every pip of the round has its place between the buttons of the top bar. A small phone has no room
     for nine of them at full size once the streak counter is out as well: there they all get smaller
     together, rather than slide under their neighbors. */
  function fitPips() {
    var box = tbMid.querySelector(".pips");
    if (!box) { return; }
    box.style.removeProperty("--pip");
    box.style.removeProperty("gap");
    var n = box.children.length, first = box.firstElementChild;
    if (!n || !first || !tbMid.clientWidth) { return; }
    var full = first.offsetWidth, gap = 0, used = 0;
    try { gap = parseFloat(getComputedStyle(box).columnGap) || 0; used = parseFloat(getComputedStyle(tbMid).columnGap) || 0; } catch (e) { gap = 4; used = 8; }
    var room = tbMid.clientWidth;
    for (var c = tbMid.firstElementChild; c; c = c.nextElementSibling) { if (c !== box && c.getClientRects().length) { room -= c.offsetWidth + used; } }
    /* (the pip of the question on show is drawn a little larger: 4 px of air for it) */
    var size = Math.floor((room - 4 - gap * (n - 1)) / n);
    /* still no room at the smallest size (many pips with the streak counter out on a small phone):
       the gaps between the pips close up as well */
    if (size < 5 && gap > 2) { gap = 2; box.style.gap = "2px"; size = Math.floor((room - 4 - gap * (n - 1)) / n); }
    /* (fifteen pips with the streak out on a 320 px phone: even that is not enough, and the gaps close to 1 px;
       where five pixels a pip and 1 px gaps are still wider than their place, the pips stand side by side) */
    if (size < 5 && gap > 1) { gap = 1; box.style.gap = "1px"; size = Math.floor((room - 4 - gap * (n - 1)) / n); }
    if (size < 5 && gap > 0 && 5 * n + gap * (n - 1) > room) { gap = 0; box.style.gap = "0px"; size = Math.floor((room - 4) / n); }
    if (size < full) { box.style.setProperty("--pip", Math.max(5, size) + "px"); }
  }
  function midFile(f, extra) { setMid('<span class="tb-file"><b>File ' + numOf(f) + "</b>" + txt(extra || f.title) + "</span>"); }
  function setStreak(n) {
    var wide = String(streakN.textContent).length !== String(n).length;
    streakN.textContent = n;
    var show = n >= 2;
    /* the counter takes room from the pips when it comes out, and again when it grows a digit (9 to 10) */
    if (streakEl.hidden === show) { streakEl.hidden = !show; fitPips(); }
    else if (show && wide) { fitPips(); }
    if (show) { streakEl.classList.remove("bump"); void streakEl.offsetWidth; streakEl.classList.add("bump"); }
  }
  function syncSound() {
    soundBtn.setAttribute("aria-pressed", save.sound ? "true" : "false");
    soundBtn.setAttribute("aria-label", "Sound effects");
    soundBtn.setAttribute("title", save.sound ? "Sound effects are on" : "Sound effects are off");
    syncAudio();
  }
  /* (2.13) The one sound button of the top bar shows the crossed-out speaker while nothing can sound: the sound
     effects off, and the music off (or no music at all). */
  function syncAudio() {
    if (!audioBtn) { return; }
    var off = !save.sound && !(MUSIC && save.music);
    audioBtn.classList.toggle("off", off);
    audioBtn.setAttribute("title", off ? "The sound is off" : "Sound");
  }
  /* the background music: js/music.js plays it, the game remembers whether it is on and which piece it was */
  /* (music/list.js names the pieces; while it names none, the sound menu has no music switch and the game stays
     silent) */
  /* no pieces, or a browser that cannot make sound: no music switch, no music block */
  var MUSIC = window.Music && typeof window.Music.count === "function" && window.Music.count() > 0 && (window.AudioContext || window.webkitAudioContext) ? window.Music : null;
  /* what the music is doing, in two parts (the sound menu shows them on two lines): a line, and the piece's title
     where the line is about a piece */
  function musicWords(m) {
    if (!save.music) { return { line: "The music is switched off.", title: "" }; }
    if (m && m.failed) { return { line: "The music could not be loaded. Tap Next piece to try again.", title: "" }; }
    if (m && m.title && m.playing) { return { line: "Now playing", title: m.title, marking: m.marking || "" }; }
    if (m && m.title) { return { line: "Coming up", title: m.title }; }
    return { line: "The music starts with your first tap.", title: "" };
  }
  /* (the same in one line, for the Notebook: "Now playing: The Lark, the slow movement (Adagio cantabile)") */
  function musicLine(m) {
    var w = musicWords(m);
    return w.title ? w.line + ": " + w.title + (w.marking ? " (" + w.marking + ")" : "") : w.line;
  }
  function syncMusic() {
    var m = null, line, t = $("muTitle"), b = $("muToggle"), nx = $("muNext"), ab = $("muAbout"), about;
    try { m = MUSIC ? MUSIC.now() : null; } catch (e) { m = null; }
    if (musicBtn) {
      musicBtn.hidden = !MUSIC;
      musicBtn.setAttribute("aria-pressed", save.music ? "true" : "false");
      musicBtn.setAttribute("title", save.music ? "Music is on" : "Music is off");
    }
    if (t) {
      line = musicLine(m);
      if (t.textContent !== line) { t.textContent = line; }
    }
    /* under the title, the note on the piece (music/list.js gives it, Music.now().note), while the music is on */
    if (ab) {
      about = save.music && m && !m.failed && m.note ? String(m.note) : "";
      if (ab.getAttribute("data-note") !== about) { ab.setAttribute("data-note", about); ab.innerHTML = about ? rich(about) : ""; }
      ab.hidden = !about;
    }
    if (b) { b.setAttribute("aria-pressed", save.music ? "true" : "false"); b.textContent = save.music ? "Music: on" : "Music: off"; }
    if (nx) { nx.disabled = !save.music; }
    /* (2.13) the sound menu: under its two switches, the piece that is playing and the way to the next one; "About
       this piece" opens the Notebook at the music's block, where the note on the piece is (while there is a note,
       and a Notebook to open) */
    var sNow = $("sndNow"), sLab = $("sndLab"), sTitle = $("sndTitle"), sLinks = $("sndLinks"), sAbout = $("sndAbout"), w;
    if (sNow && sLab && sTitle && sLinks && sAbout) {
      w = musicWords(m);
      if (sLab.textContent !== w.line) { sLab.textContent = w.line; }
      if (sTitle.textContent !== w.title) { sTitle.textContent = w.title; }
      sTitle.hidden = !w.title;
      sNow.hidden = !MUSIC;
      sLinks.hidden = !MUSIC || !save.music;
      sAbout.hidden = !(save.music && m && !m.failed && m.note && player && !nbBtn.hidden);
    }
    syncAudio();
  }
  /* (2.13) The sound menu, under the one sound button of the top bar: two switches (Music, Sound effects), the
     piece that is playing and "Next piece". It opens at a tap on the button; a tap on the button again or beside
     the menu, Esc, or a change of screen closes it. A tap beside it only closes it: it never answers a question
     that lies under it. */
  var audioOn = false;
  function audioOpen() {
    if (audioOn || !audioBtn || !audioMenu || nbOpen || cfOpen) { return; }
    whyClose(false);
    stepClose(false);
    audioOn = true;
    syncSound();
    syncMusic();
    audioMenu.hidden = false;
    if (audioScrim) { audioScrim.hidden = false; }
    audioBtn.setAttribute("aria-expanded", "true");
    audioPlace();
    if (kb) { var f = audioMenu.querySelector("button:not([hidden])"); try { if (f) { f.focus({ preventScroll: true }); } } catch (e) { /* ignore */ } }
  }
  /* (the menu hangs under the button, its pointer under the button's middle: the bar is taller or lower and the
     button nearer the edge or farther from it with the size of the window: game.css, .snd) */
  function audioPlace() {
    if (!audioOn) { return; }
    var r = audioBtn.getBoundingClientRect(), w = document.documentElement.clientWidth;
    audioMenu.style.setProperty("--snd-r", Math.max(6, Math.round(w - r.right)) + "px");
    audioMenu.style.setProperty("--snd-t", Math.round(r.bottom + 10) + "px");
    audioMenu.style.setProperty("--snd-p", Math.max(10, Math.round(r.width / 2 - 7)) + "px");
  }
  window.addEventListener("resize", audioPlace);
  function audioClose(refocus) {
    if (!audioOn) { return; }
    audioOn = false;
    audioMenu.hidden = true;
    if (audioScrim) { audioScrim.hidden = true; }
    audioBtn.setAttribute("aria-expanded", "false");
    if (refocus) { try { audioBtn.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  /* (the tap that closes the menu is remembered like a tap on a button: the second tap of a double tap, which
     would land on the screen under the menu, is held back as after any other press: strayTap) */
  if (audioScrim) { audioScrim.addEventListener("click", function (e) { lastTap = { t: now(), x: e.clientX, y: e.clientY, el: audioScrim }; audioClose(false); }); }

  /* ----------------------------------------------------------- views */
  var CAM = { players: 0, setup: 0, home: 0, claim: 0, briefing: 1, training: 2, play: 2, ctest: 2, results: 3, "case": 1, finale: 3 };
  /* (the question about the stars of 2.1 comes before the casebook, and has its look: its top bar, his size) */
  var LOOK = { claim: "home" };
  function setView(name, node, opts) {
    violinOff();
    audioClose(false);
    whyDrop();
    stepClose(false);
    /* (from question to question he stays as he stands: fitPlay sees to him) */
    if (name !== "play") { app.classList.remove("i-whole"); }
    app.classList.remove("ct-on");
    testFlush();
    /* (2.3) leaving the arrest destroys it (its figures, timers and keys), and the case screen lets go */
    finStop();
    if (name !== "case") { CV = null; }
    if (name !== "play" && name !== "ctest") { heldDrop(); }
    clearViewTimers();
    stopTyping();
    hideGloss();
    dropLens();
    dropScene();
    dropLessonScene();
    undockInspector();
    seq = null;
    bNext.hidden = true;
    reserve = null;
    stage.style.minHeight = "";
    app.classList.remove("compact");
    app.classList.remove("terse");
    app.classList.remove("brief-small");
    app.classList.remove("tr-small");
    app.classList.remove("tr-mini");
    app.classList.remove("tr-noq");
    app.style.removeProperty("--insp");
    nbBtn.classList.remove("point");
    lookAt(null);
    view = name;
    app.setAttribute("data-view", LOOK[name] || name);
    homeBtn.hidden = name === "home" || name === "players" || name === "setup" || name === "claim";
    /* the way back to all the games stands where "Case files" is hidden: never two ways back at once */
    if (gamesLink) { gamesLink.hidden = !homeBtn.hidden; }
    nbBtn.hidden = !player || name === "players" || name === "setup";
    syncChip();
    desk.textContent = "";
    desk.appendChild(node);
    if (!(opts && opts.keepScroll)) { try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } }
    fitInspector();
    camNow = CAM[name] || 0;
    parallax();
    if (name !== "play") { setStreak(0); }
    if (kb) { try { desk.focus({ preventScroll: true }); } catch (e2) { /* ignore */ } }
    idleArm();
  }
  function primaryBtn() {
    var list = document.querySelectorAll("[data-primary]");
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.disabled || !b.getClientRects().length) { continue; }
      if (getComputedStyle(b).visibility === "hidden") { continue; }
      return b;
    }
    return null;
  }
  /* On a single-column screen that is too short for everything, the Inspector gives up some of his
     height so that `last` (the bottom-most thing the player needs) stays on the screen. */
  var INSP_MIN = 84;
  function squeezeInspector(last, page, whole) {
    if (docked || wideLayout() || !last) { return; }
    var pinned = !!page || last.classList.contains("stick");
    for (var n = 0; n < 8; n++) {
      /* a bar that is pinned to the bottom of the screen is always "on screen": there the page itself must fit */
      var over = pinned ? pageOver() : Math.ceil(last.getBoundingClientRect().bottom + (window.pageYOffset || 0) - pageHigh());
      var h = Math.round(inspFig.clientHeight);
      if (over <= 0 || h <= INSP_MIN) { return; }
      app.style.setProperty("--insp", Math.max(INSP_MIN, h - Math.max(over, 8)) + "px");
      fitInspector();
      tagFit();
      applyReserve(whole);
    }
  }

  /* ---------------------------------------------------- sparkle effects */
  var fxTimer = 0, PAPER = ["#f4b730", "#ffe39a", "#e2584f", "#fffaf0", "#b3202a", "#e2a93c", "#1e3a6e"];
  /* Confetti falls over the scene and the verdict, and has faded before it reaches the buttons under
     them: stopAt is the screen line where the last piece is gone. */
  function confetti(count, stopAt) {
    if (reduced()) { return; }
    var w = window.innerWidth, fall = Math.max(160, Math.min(pageHigh(), stopAt || pageHigh()));
    for (var i = 0; i < count; i++) {
      var c = el("i", "cf");
      c.style.left = (Math.random() * 100) + "%";
      c.style.background = PAPER[i % PAPER.length];
      c.style.setProperty("--dx", ((Math.random() - 0.5) * Math.min(260, w * 0.5)).toFixed(0) + "px");
      c.style.setProperty("--fall", (fall * (0.7 + Math.random() * 0.3)).toFixed(0) + "px");
      c.style.setProperty("--rot", (360 + Math.random() * 720).toFixed(0) + "deg");
      c.style.setProperty("--d", (1.05 + Math.random() * 0.55).toFixed(2) + "s");
      c.style.setProperty("--dl", (Math.random() * 0.22).toFixed(2) + "s");
      if (i % 3 === 0) { c.style.borderRadius = "50%"; c.style.height = "9px"; }
      fx.appendChild(c);
    }
    clearTimeout(fxTimer);
    fxTimer = setTimeout(function () { fx.textContent = ""; }, 2300);
  }
  function fxAt(cls, node, n, spread, up) {
    if (reduced() || !node) { return; }
    var r = node.getBoundingClientRect();
    if (!r.width) { return; }
    var made = [], w = window.innerWidth, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var i = 0; i < n; i++) {
      var s = el("i", cls), a = (Math.PI * 2 * i) / n + Math.random() * 0.5, d = spread * (0.55 + Math.random() * 0.45);
      /* nothing that flies may leave the screen sideways */
      var dx = Math.max(8 - cx, Math.min(w - 8 - cx, Math.cos(a) * d)), dy = Math.sin(a) * d * 0.8 - up;
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.setProperty("--dx", dx.toFixed(0) + "px");
      s.style.setProperty("--dy", dy.toFixed(0) + "px");
      if (cls === "bit") {
        s.style.background = PAPER[i % PAPER.length];
        s.style.setProperty("--rot", (180 + Math.random() * 540).toFixed(0) + "deg");
      }
      fx.appendChild(s);
      made.push(s);
    }
    setTimeout(function () { made.forEach(function (s) { if (s.parentNode) { s.parentNode.removeChild(s); } }); }, 1000);
  }
  /* a few brass sparks around a small thing, or a burst of paper from a big moment */
  function sparks(node, n) { if (node) { fxAt("spark", node, n, Math.min(46, node.getBoundingClientRect().width * 0.9), 0); } }
  function burst(node, n) { fxAt("bit", node, n, Math.min(150, window.innerWidth * 0.36), 34); }

  /* ---------------------------------------------- shared building blocks */
  function starsHtml(n, cls) {
    var h = '<span class="' + (cls || "stars") + '" role="img" aria-label="' + n + ' of 3 stars">';
    for (var i = 0; i < 3; i++) { h += '<svg viewBox="0 0 24 24"' + (i < n ? ' class="on"' : "") + ' aria-hidden="true" focusable="false"><use href="#i-star"></use></svg>'; }
    return h + "</span>";
  }
  function pic(id, cls) { return '<svg class="' + cls + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#' + id + '"></use></svg>'; }
  /* an answer is shown in its case color (or its job's) only when it names the case (or the job) itself */
  function caseOfOption(o) {
    var k = colorKey(o.k), c = k ? keyInfo(k) : null;
    if (!c) { return null; }
    if (String(o.label).indexOf(c.name) === 0 || o.sub === c.name) { return k; }
    return null;
  }
  /* The short name of an answer's job ("Abl. agent"), where the answer carries the job's long name and
     that name has more than one word ("Ablative of personal agent"); "" otherwise. Such an answer is
     written with both names, and the stylesheet shows one of them: the long one, unless a phone is too
     short for the screen (fitPlay: "opt-ab" on the cards; trimAnswered: "ask-ab" in the case note). A
     screen reader always gets the long one. */
  function shortOf(o) {
    /* (2.6) an answer may carry its own short name (the verb drill's "3rd sg. imperfect" for "3rd person singular,
       imperfect"): it is used the same way */
    if (o && !o.latin && typeof o.short === "string" && o.short && o.short !== o.label) { return o.short; }
    var ki = o && !o.latin ? keyInfo(o.k) : null;
    return ki && ki.abbr && ki.abbr !== ki.name && o.label === ki.name && /\s/.test(String(ki.name)) ? String(ki.abbr) : "";
  }
  function twoNames(o, ab) { return '<span class="ol-n">' + esc(o.label) + '</span><span class="ol-a" aria-hidden="true">' + esc(ab) + "</span>"; }
  /* both: the chip may carry the short name of its job too (the "Why not ...?" line of the case note) */
  function optionChip(o, extra, both) {
    var ck = colorKey(o.k), ab = both ? shortOf(o) : "";
    return '<span class="chip' + (o.latin ? " latin" : "") + (ck && !o.latin ? " c-" + ck : "") + (extra ? " " + extra : "") + '"' + (o.latin ? ' lang="la"' : "") + ">" + (ab ? twoNames(o, ab) : esc(o.label)) + "</span>";
  }
  /* the words that tie an answer to its case: printed beside the right answer in the verdict */
  function jobOf(o) {
    var k = colorKey(o.k), cs = k ? keyInfo(k) : null;
    if (o.sub) { return o.sub; }
    if (!cs) { return ""; }
    return String(o.label).indexOf(cs.name) === 0 ? (cs.question || cs.name) : cs.name;
  }
  /* gap: the mystery word is the answer itself and must not be given away, so its place is only named */
  function sentenceString(words, gap) { return words.map(function (w) { return (gap && w.t ? "(missing word)" : w.w) + (w.after || ""); }).join(" "); }
  function sentenceText(words, markTarget) {
    return words.map(function (w) {
      var t = esc(w.w);
      if (markTarget && w.t) { t = "<mark>" + t + "</mark>"; }
      return t + (w.after ? esc(w.after) : "");
    }).join(" ");
  }
  function wordLabel(w) {
    if (!w.r) { return null; }
    var c = keyInfo(w.r);
    if (!c) { return null; }
    var tag = w.tag || c.tag, s = el("span", "w-lab");
    s.setAttribute("lang", "en");
    /* A job with a long name ("Ablative of personal agent") has its short name ("Abl. agent") in the label
       too. It takes the long one's place where a screen is too short for the sentence (fitPlay,
       trimAnswered: "lab-ab"); a screen reader always gets the long one. */
    var two = !!c.abbr && c.abbr !== c.name && /\s/.test(String(c.name));
    s.innerHTML = "<b>" + (two ? '<span class="wl-n">' + esc(c.name) + '</span><span class="wl-a" aria-hidden="true">' + esc(c.abbr) + "</span>" : esc(c.name)) + "</b>" +
      (tag && String(tag).toLowerCase() !== String(c.name).toLowerCase() ? "<span>" + esc(tag) + "</span>" : "");
    return s;
  }
  /* The sentence under investigation. Every word is a button (tap it for its meaning). The mystery
     word is boxed in gold and wears a "?" until its job is known. Each word's job label hangs under it.
     gap: the mystery word is the answer itself (file 2). Its place is an empty slot with the "?" in it,
     and the word is nowhere in the page (text, label, pop-up) until the answer is in: see fillGap. */
  var gloss = null, glossTimer = 0;
  function buildScroll(words, gap, tr) {
    var wrap = el("div", "scroll-wrap"), sc = el("div", "scroll"), row = el("div", "s-row");
    sc.setAttribute("lang", "la");
    sc.setAttribute("role", "group");
    sc.setAttribute("aria-label", sentenceString(words, gap));
    var tag = el("span", "ev-tag", "Evidence");
    tag.setAttribute("aria-hidden", "true");
    wrap.appendChild(tag);
    words.forEach(function (w, i) {
      var hole = !!(gap && w.t);
      /* (2.8) tr: the words of a tile question, labeled with their meaning and form (trLabel; "late": the labels
         come with the answer, so that before it the words take only their own room); a word with no job, and the
         verb, in sepia */
      var u = el("span", "wu" + (w.r && keyInfo(w.r) ? " c-" + w.r : (tr ? " c-verb" : "")));
      u.style.setProperty("--i", i);
      var b = el("button", "w" + (w.t ? " t" : "") + (hole ? " gap" : ""), hole
        ? '<span class="w-t"> <span class="w-q" aria-hidden="true">?</span></span><span class="sr" lang="en">the missing word</span>' + (w.after ? esc(w.after) : "")
        : '<span class="w-t">' + esc(w.w) + "</span>" + (w.after ? esc(w.after) : "") +
          (w.t ? '<span class="sr" lang="en">, the highlighted word</span><span class="w-q" aria-hidden="true">?</span>' : ""));
      b.type = "button";
      b.setAttribute("data-word", i);
      u.appendChild(b);
      var lab = tr === "late" ? null : (tr ? trLabel(w) : wordLabel(w));
      /* In a gap question no label is written before the answer, not even out of sight: one of them may
         name the missing word (the tag "describes rosās"). An empty holder keeps its place and its
         width (sizeGap); fillGap writes the labels when the answer is in. */
      if (lab && gap) { lab.textContent = ""; }
      if (lab) { u.appendChild(lab); }
      row.appendChild(u);
    });
    sc.appendChild(row);
    wrap.appendChild(sc);
    gloss = el("div", "gloss");
    gloss.setAttribute("role", "status");
    wrap.appendChild(gloss);
    return wrap;
  }
  /* Which words start a new row: as few rows as will hold the words, then the most even split. */
  function rowCuts(w, avail) {
    var n = w.length, i, k = 1, run = 0, best = [], bestScore = Infinity;
    for (i = 0; i < n; i++) {
      if (run && run + w[i] > avail) { k++; run = 0; }
      run += w[i];
    }
    if (k === 1) { return best; }
    function cut(start, rowsLeft, cuts, worst, over) {
      var sum = 0, e;
      if (rowsLeft === 1) {
        for (e = start; e < n; e++) { sum += w[e]; }
        var score = (over + Math.max(0, sum - avail)) * 1000 + Math.max(worst, sum);
        if (score < bestScore) { bestScore = score; best = cuts; }
        return;
      }
      for (e = start; e <= n - rowsLeft; e++) {
        sum += w[e];
        cut(e + 1, rowsLeft - 1, cuts.concat([e + 1]), Math.max(worst, sum), over + Math.max(0, sum - avail));
      }
    }
    cut(0, k, [], 0, 0);
    return best;
  }
  /* The rows are worked out from the width each word needs once its label hangs under it. So no word
     changes row when the labels appear, and no label ever has to wrap, squeeze or touch its neighbor. */
  /* The empty slot of a gap question is as wide as the widest of the forms that could go into it. So its
     width says nothing about the answer, and no word moves when the right form drops in. (Every answer
     is measured, never the right one alone; they are all on the cards anyway.) */
  function swapWord(text, form, by) {
    var low = String(text).toLowerCase(), f = String(form).toLowerCase(), out = "", from = 0, p;
    while (f && (p = low.indexOf(f, from)) >= 0) { out += text.slice(from, p) + by; from = p + f.length; }
    return out + text.slice(from);
  }
  function sizeGap(sc) {
    var b = sc.querySelector(".w.gap, .w.filled"), c = view === "play" && R ? R.cur : null;
    if (!b || !c || !c.q.words) { return; }
    var words = c.q.words, hole = words[+b.getAttribute("data-word")], slot = b.querySelector(".w-t"), max = 0;
    if (!slot || !hole) { return; }
    var first = String(hole.w).charAt(0), cap = first !== first.toLowerCase();
    var probe = el("span", "w-t");
    probe.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;min-width:0;white-space:nowrap";
    probe.setAttribute("aria-hidden", "true");
    b.appendChild(probe);
    c.opts.forEach(function (o) {
      var s = String(o.label);
      probe.textContent = cap ? s.charAt(0).toUpperCase() + s.slice(1) : s;
      max = Math.max(max, probe.getBoundingClientRect().width);
    });
    b.removeChild(probe);
    if (max > 0) { slot.style.minWidth = Math.ceil(max) + "px"; }
    /* The labels: each one's place is as wide as the label that will hang there, so the rows are right
       from the start. A label that names the missing word is measured with every form in its place. */
    var units = sc.querySelectorAll(".wu"), hidden = String(hole.w).toLowerCase();
    for (var i = 0; i < units.length; i++) {
      var wb = units[i].querySelector(".w"), hold = units[i].querySelector(".w-lab"), w = wb ? words[+wb.getAttribute("data-word")] : null;
      if (!hold || !w || !wordLabel(w)) { continue; }
      var tag = String(w.tag || ""), list = [w], wide = 0;
      if (tag.toLowerCase().indexOf(hidden) >= 0) { list = c.opts.map(function (o) { return { r: w.r, tag: swapWord(tag, hole.w, String(o.label)) }; }); }
      for (var n = 0; n < list.length; n++) {
        var lp = wordLabel(list[n]);
        lp.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;height:auto;min-width:0";
        lp.setAttribute("aria-hidden", "true");
        units[i].appendChild(lp);
        wide = Math.max(wide, lp.getBoundingClientRect().width);
        units[i].removeChild(lp);
      }
      if (wide > 0) { hold.style.minWidth = Math.ceil(wide) + "px"; }
    }
  }
  function layoutScroll() {
    var sc = desk.querySelector(".scroll");
    if (!sc || !sc.getClientRects().length) { return; }
    var units = sc.querySelectorAll(".wu"), n = units.length, i;
    function cutsNow() {
      sizeGap(sc);
      if (!n) { return []; }
      var w = [], gap = parseFloat(getComputedStyle(units[0]).marginLeft) * 2 || 0;
      for (var j = 0; j < n; j++) { w.push(Math.ceil(units[j].getBoundingClientRect().width + gap)); }
      var cs = getComputedStyle(sc);
      return rowCuts(w, sc.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
    }
    /* On the smallest phones a sentence that would need a third row closes up its words ("s-close": less room
       between the words and beside their labels, css2-media.css), and keeps that only where it saves a row.
       On a wider screen the class changes nothing, so it never stays there (but see trimAnswered's "w-close" and,
       for a tile question with a clue out, fitPlay's "tr-close"). (2.8) Beside the Inspector on a laptop, a tile
       question's answer with "w-close" tries it for a sentence of two rows too. */
    sc.classList.remove("s-close");
    var cuts = cutsNow(), pv = sc.closest ? sc.closest(".v-play") : null;
    var twoRows = !!(pv && pv.classList.contains("tr") && pv.classList.contains("w-close") && wideLayout());
    if (!n) { return; }
    if (cuts.length >= 2 || (twoRows && cuts.length === 1)) {
      sc.classList.add("s-close");
      var closer = cutsNow();
      if (closer.length < cuts.length) { cuts = closer; } else { sc.classList.remove("s-close"); sizeGap(sc); }
    }
    var key = "r" + cuts.join(",");
    if (sc.getAttribute("data-rows") === key) { return; }
    var a = document.activeElement, hadFocus = !!(a && sc.contains(a));
    sc.setAttribute("data-rows", key);
    var frag = document.createDocumentFragment(), row = null;
    for (i = 0; i < n; i++) {
      if (!row || cuts.indexOf(i) >= 0) { row = el("div", "s-row"); frag.appendChild(row); }
      row.appendChild(units[i]);
    }
    sc.textContent = "";
    sc.appendChild(frag);
    if (hadFocus) { try { a.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    placeLens();
  }
  function hideGloss() {
    clearTimeout(glossTimer);
    if (gloss) { gloss.classList.remove("on"); }
  }
  /* the meaning opens beside the word, on the side where it covers no other word of the sentence */
  function showGloss(btn, w) {
    if (!gloss || !btn || !w) { return; }
    var wrap = gloss.parentNode, row = btn.closest ? btn.closest(".s-row") : null;
    /* the empty slot of a gap question: what is missing in English, never a Latin form */
    if (btn.classList.contains("gap")) { gloss.innerHTML = "<b>?</b> Which form of “" + esc(String(w.g || "").split(",")[0]) + "” goes here?"; }
    /* (2.8) after the answer of a tile question: the word's meaning in this sentence and its form */
    else if (R && R.cur && R.cur.tr && R.cur.answered && view === "play" && w.en) { gloss.innerHTML = '<b lang="la">' + esc(w.lemma) + ":</b> " + esc(w.en) + " (" + esc(w.f) + ")"; }
    else { gloss.innerHTML = '<b lang="la">' + esc(w.lemma) + ":</b> " + esc(w.g); }
    gloss.style.left = "0px"; gloss.style.top = "0px";
    var r = btn.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), gw = gloss.offsetWidth, gh = gloss.offsetHeight;
    var left = Math.max(0, Math.min(wr.width - gw, r.left + r.width / 2 - wr.left - gw / 2));
    var above = !!(row && row.nextElementSibling), top = above ? r.top - wr.top - gh - 2 : r.bottom - wr.top + 3;
    if (!above && lowLayout()) {
      /* The last row: under the word. But on a phone on its side the answers begin right there, and the
         meaning would lie on their names. There it opens under the answers, where the tip about tapping
         words stands (the clue button is in his column), or else above the word if that is clear of the
         top bar. */
      var ans = desk.querySelector(".answers:not(.ghost)"), ar = ans && ans.getClientRects().length ? ans.getBoundingClientRect() : null;
      if (ar && ar.top - r.bottom - 3 < gh && ar.top >= r.bottom - 1) {
        if (ar.bottom + 4 + gh <= pageHigh() - 2) { top = ar.bottom - wr.top + 4; }
        else if (r.top - gh - 2 >= tbMid.parentNode.getBoundingClientRect().bottom + 2) { top = r.top - wr.top - gh - 2; }
      }
    }
    gloss.style.left = left + "px";
    gloss.style.top = top + "px";
    gloss.classList.add("on");
    clearTimeout(glossTimer);
    glossTimer = setTimeout(hideGloss, 4500);
    if (!save.seen.gloss) {
      save.seen.gloss = true;
      persist();
      var h = desk.querySelector(".gloss-hint");
      if (h) { h.classList.add("used"); }
    }
    lookAtNode(btn, 1200);
  }
  function revealWords(indexes) {
    var units = desk.querySelectorAll(".wu");
    for (var i = 0; i < units.length; i++) {
      if (!indexes || indexes.indexOf(i) >= 0) { units[i].classList.add("show"); }
    }
  }
  /* The answer is in: the right form drops into the empty slot, exactly as the sentence prints it (with
     its capital at the start of a sentence). Only ever the right form: a wrong pick does not go in. */
  function fillGap(v, q) {
    var b = v.querySelector(".scroll .w.gap");
    if (!b || !q.words) { return; }
    var w = q.words[+b.getAttribute("data-word")], slot = b.querySelector(".w-t"), sr = b.querySelector(".sr"), sc = v.querySelector(".scroll");
    if (!w || !slot) { return; }
    slot.textContent = w.w;
    slot.classList.add("drop");
    b.classList.remove("gap");
    b.classList.add("filled");
    if (sr) { sr.textContent = ", the highlighted word"; }
    if (sc) { sc.setAttribute("aria-label", sentenceString(q.words)); }
    /* and now the labels may be written (see buildScroll) */
    var units = v.querySelectorAll(".scroll .wu");
    for (var i = 0; i < units.length; i++) {
      var wb = units[i].querySelector(".w"), hold = units[i].querySelector(".w-lab"), real = wb && q.words[+wb.getAttribute("data-word")] ? wordLabel(q.words[+wb.getAttribute("data-word")]) : null;
      if (hold && real) { hold.innerHTML = real.innerHTML; }
    }
  }
  /* (2.6) The one-gap chart of the verb drill (a question's chart: see cleanChart): the six forms of one verb in one
     tense in Wheelock's layout (1st, 2nd, 3rd singular, then plural), each row headed by its English pronoun ("he /
     she / it"; on a wide screen the short name too, "3rd sg."). One row is empty: its form is the answer, and the
     row is nowhere in the page until the answer is in (fillChart drops it in). A real table with a caption and row
     headers: a screen reader hears "I, 1st person singular" and the form, or "empty" in the row to fill. */
  var VC_SHORT = { "1s": "1st sg.", "2s": "2nd sg.", "3s": "3rd sg.", "1p": "1st pl.", "2p": "2nd pl.", "3p": "3rd pl." };
  function buildChart(ch) {
    var wrap = el("div", "vchart-wrap"), tag = el("span", "ev-tag", "Evidence"), h = "";
    tag.setAttribute("aria-hidden", "true");
    wrap.appendChild(tag);
    h += '<table class="vchart"><caption>' + rich(ch.title) + "</caption><tbody>";
    ch.rows.forEach(function (r) {
      var gap = r.gap === true;
      h += "<tr" + (gap ? ' class="vc-gap"' : "") + '><th scope="row"><span class="vc-who">' + esc(r.who) + '</span><span class="vc-lab" aria-hidden="true">' + esc(VC_SHORT[r.p] || "") + '</span><span class="sr">, ' + esc(r.label || "") + "</span></th>" +
        '<td lang="la">' + (gap ? '<span class="vc-slot"><span class="vc-q" aria-hidden="true">?</span><span class="sr" lang="en">empty: the form to find</span></span>' : '<span class="vc-f">' + esc(r.form) + "</span>") + "</td></tr>";
    });
    wrap.insertAdjacentHTML("beforeend", h + "</tbody></table>");
    return wrap;
  }
  /* (2.6.1) A chart question with a clue out on the smallest phones (320 by 568, 360 by 640): where the clue note leaves
     too little room for the cards, the chart folds (fitPlay). Level 1 folds the filled rows away from the empty row
     (the empty row and its neighbours stay), level 2 the neighbours as well. A folded row is hidden from the eye
     only (stylesheet: .vc-far), so a screen reader still has the whole chart; a dotted line marks where rows are
     folded; the answer unfolds it (unfoldChart), and the filled chart is whole again, unless the answered page is
     too tall for it (2.6.1: trimAnswered folds it once more, to the filled row). (2.8) Before the answer, every new
     fitting of the page (a later clue, a turn of the phone, a resize) unfolds it first, and fitPlay folds it again
     only where it must. */
  function foldChart(v, level) {
    var rows = v.querySelectorAll(".vchart tbody tr"), gap = -1, i, far;
    for (i = 0; i < rows.length; i++) { if (rows[i].classList.contains("vc-gap")) { gap = i; } }
    if (gap < 0) { return false; }
    v.classList.add(level > 1 ? "vc-fold2" : "vc-fold");
    for (i = 0; i < rows.length; i++) {
      far = Math.abs(i - gap) > (level > 1 ? 0 : 1);
      if (far) { rows[i].classList.add("vc-far"); } else { rows[i].classList.remove("vc-far"); }
    }
    for (i = 0; i < rows.length; i++) {
      rows[i].classList.remove("vc-cut-t"); rows[i].classList.remove("vc-cut-b");
      if (rows[i].classList.contains("vc-far")) { continue; }
      if (i > 0 && rows[i - 1].classList.contains("vc-far")) { rows[i].classList.add("vc-cut-t"); }
      if (i < rows.length - 1 && rows[i + 1].classList.contains("vc-far")) { rows[i].classList.add("vc-cut-b"); }
    }
    return true;
  }
  function unfoldChart(v) {
    var rows = v.querySelectorAll(".vchart tbody tr");
    v.classList.remove("vc-fold"); v.classList.remove("vc-fold2"); v.classList.remove("vc-nostamp");
    for (var i = 0; i < rows.length; i++) { rows[i].classList.remove("vc-far"); rows[i].classList.remove("vc-cut-t"); rows[i].classList.remove("vc-cut-b"); }
  }
  function fillChart(v, q) {
    var td = v.querySelector(".vchart .vc-gap td"), row = null;
    if (!td || !q.chart) { return; }
    arr(q.chart.rows).forEach(function (r) { if (r && r.gap === true) { row = r; } });
    if (!row) { return; }
    td.innerHTML = '<span class="vc-f vc-fill drop">' + esc(row.form) + "</span>";
    td.parentNode.classList.add("vc-filled");
  }
  /* His magnifying glass. When a clue talks about words of the sentence, the glass leaves his hand and
     visits them in the order he names them. It settles on the end of each word, because the ending is
     where the evidence is, and each word it has visited keeps a ring. */
  var lens = null, lensAt = null, lensTimers = [];
  function dropLens() {
    lensTimers.forEach(function (t) { clearTimeout(t); });
    lensTimers = [];
    if (lens && lens.parentNode) { lens.parentNode.removeChild(lens); }
    lens = null; lensAt = null;
  }
  function placeLens(btn) {
    if (btn) { lensAt = btn; }
    if (!lens || !lensAt || !lens.parentNode) { return; }
    var r = lensAt.getBoundingClientRect(), wr = lens.parentNode.getBoundingClientRect();
    if (!r.width) { return; }
    lens.style.transform = "translate3d(" + (r.right - wr.left - 27).toFixed(1) + "px," + (r.top - wr.top + r.height * 0.5 - 22).toFixed(1) + "px,0)";
  }
  function ringWord(b) { b.classList.add("ev"); }
  function tourEvidence(btns, walk, done) {
    dropLens();
    if (!btns.length) { done(); return; }
    var wrap = btns[0].closest ? btns[0].closest(".scroll-wrap") : null;
    if (!walk || reduced() || !wrap) {
      btns.forEach(ringWord);
      if (walk) { btns.forEach(function (b) { scenePulse(+b.getAttribute("data-word")); }); }
      lookAtNode(btns[0], 1500);
      done();
      return;
    }
    var step = 900;
    lens = el("span", "lens", '<svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><use href="#i-lens"></use></svg>');
    lens.setAttribute("aria-hidden", "true");
    wrap.appendChild(lens);
    placeLens(btns[0]);
    var fr = inspFig.getBoundingClientRect(), lr = lens.getBoundingClientRect();
    lens.style.setProperty("--fx", (fr.left + fr.width * 0.3 - lr.left).toFixed(0) + "px");
    lens.style.setProperty("--fy", (fr.top + fr.height * 0.6 - lr.top).toFixed(0) + "px");
    lens.classList.add("fly");
    btns.forEach(function (b, i) {
      lensTimers.push(setTimeout(function () {
        if (i) { placeLens(b); }
        lookAtNode(b, step + 300);
      }, i * step));
      lensTimers.push(setTimeout(function () { scenePulse(+b.getAttribute("data-word")); }, i * step + 300));
      lensTimers.push(setTimeout(function () { ringWord(b); b.classList.add("seen"); }, i * step + 380));
    });
    lensTimers.push(setTimeout(function () {
      if (lens) { lens.classList.add("away"); }
      try { done(); } catch (e) { /* ignore */ }
    }, btns.length * step + 150));
    lensTimers.push(setTimeout(dropLens, btns.length * step + 650));
  }
  /* ------------------------------------------- pictures of the sentence (request 4)
     scenes.js draws a small animated picture of what a sentence says: who does it, what gets the
     action, who receives it, whose it is, who is spoken to. The game decides where it lies and when.
     - A question whose prompt already says the sentence in English (a choice question with Latin
       words: files 1 and 2) has its picture from the start, with a "?" on the mystery word's figure,
       and the picture is solved when the answer is in.
     - A sentence question (files 3 and 4) and the training case get it only after the answer: before,
       the picture would give the job away.
     Where it lies is the stylesheet's word (--scn on .app): "stack", a strip under the evidence (tall
     phones, tablets held upright), or "side", a place of its own at the right foot of the desk: beside
     the clue button, and after the answer beside the case note with the way on under it (laptops,
     tablets on their side). Anything else: this screen has no room for a picture.
     Its box is laid down first, in the picture's shape (Scenes.aspect), and the picture is drawn only
     when the screen has been seen to hold it, so nothing jumps. The picture never takes anything from
     the question: where the screen would have to give up a line, a label or the calm of its stage, the
     picture goes instead. Without scenes.js, or for words it cannot draw, none of this happens and the
     game is as it was. */
  var SC = null, SIDE_NOTE_MIN = 260, SCN_MIN = 326;
  function scenesOn() { var S = window.Scenes; return !!(S && typeof S.create === "function" && typeof S.canDraw === "function"); }
  /* (No picture for a sentence with an ablative in it: scenes.js cannot show "without", "by", "with" or
     "from", and would draw the thing itself as if it were there. Hints from the data would lift that.) */
  /* The pictures know the words of chapter 2 only. A sentence with any other word, or with a job that is
     not one of the six cases, simply has no picture: no error, and no empty frame. */
  var SCENE_WORDS = null;
  function sceneKnows(words) {
    if (!SCENE_WORDS) {
      SCENE_WORDS = {};
      var add = function (list) { arr(list).forEach(function (w) { if (w && typeof w.lemma === "string") { SCENE_WORDS[w.lemma] = true; } }); };
      D.files.forEach(function (f) {
        arr(f.questions).forEach(function (q) { if (q) { add(q.words); } });
        arr(f.briefing).forEach(function (bl) { if (bl && bl.lesson) { add(bl.lesson.words); } });
        if (f.training) { add(f.training.words); }
      });
    }
    return words.every(function (w) { return !!w && (!w.r || w.r === "verb" || own(D.cases, w.r)) && typeof w.lemma === "string" && own(SCENE_WORDS, w.lemma); });
  }
  function canScene(words, hints) {
    try {
      if (!scenesOn() || !(words && words.length)) { return false; }
      if (!sceneKnows(words)) { return false; }
      if (!hints && words.some(function (w) { return !!w && w.r === "abl"; })) { return false; }
      return !!window.Scenes.canDraw(words, hints || null);
    } catch (e) { return false; }
  }
  function sceneLay() {
    var s = "";
    try { s = String(getComputedStyle(app).getPropertyValue("--scn")).replace(/[\s"']/g, ""); } catch (e) { s = ""; }
    return s === "stack" || s === "side" || s === "late" ? s : "";
  }
  function sceneRatio() { var a = scenesOn() ? +window.Scenes.aspect : 0; return a > 1 && a < 8 ? a : 3.2; }
  /* each size of a picture has its own layout of the labels: the box's width says which one is meant */
  function sceneSizeOf(box) { var w = box.clientWidth; return w >= 640 ? "l" : (w >= 480 ? "m" : "s"); }
  function sceneSrc(o) { return { words: o.words, hints: o.scene || null, gap: !!o.gap, alt: plain(o.translation || "") }; }
  function dropScene() {
    if (!SC) { return; }
    var s = SC, v = s.box.parentNode;
    SC = null;
    try { if (s.ctl) { s.ctl.destroy(); } } catch (e) { /* ignore */ }
    if (v) { v.removeChild(s.box); v.classList.remove("scn-side"); v.classList.remove("scn-stack"); }
  }
  /* the box of the picture, in its place and in its shape, still empty (lay: "stack" or "side") */
  function layScene(v, src, lay) {
    dropScene();
    if (!v || !lay || !canScene(src.words, src.hints)) { return false; }
    var box = el("div", "scn-box"), ev = v.querySelector(".scroll-wrap"), dock = v.querySelector(".dock");
    box.style.setProperty("--scn-ar", String(sceneRatio()));
    if (lay === "side" && dock) { v.insertBefore(box, dock); } else { v.insertBefore(box, ev ? ev.nextSibling : v.firstChild); }
    v.classList.add("scn-" + lay);
    SC = { box: box, ctl: null, src: src, lay: lay, tier: sceneLay(), size: "", mode: "" };
    /* the smallest picture is drawn for a width of 320: much narrower, and its labels get too small */
    if (box.clientWidth < SCN_MIN) { dropScene(); return false; }
    return true;
  }
  /* the picture itself, drawn into its box once the box has been seen to fit */
  function drawScene(mode) {
    if (!SC || SC.ctl) { return; }
    var s = SC, ctl = null;
    s.size = sceneSizeOf(s.box);
    try { ctl = window.Scenes.create(s.src.words, { cases: D.cases, hints: s.src.hints, mode: mode, gap: s.src.gap, size: s.size, alt: s.src.alt }); } catch (e) { ctl = null; }
    if (!ctl || !ctl.el) { dropScene(); return; }
    s.ctl = ctl;
    s.mode = mode;
    s.box.appendChild(ctl.el);
  }
  function sceneResize() {
    if (!SC || !SC.ctl) { return; }
    var size = sceneSizeOf(SC.box);
    if (size !== SC.size) { SC.size = size; try { SC.ctl.setSize(size); } catch (e) { /* ignore */ } }
  }
  /* the figure of word i beats once: the glass is on that word, or a finger */
  function scenePulse(i) { if (SC && SC.ctl && i >= 0) { try { SC.ctl.pulse(i); } catch (e) { /* ignore */ } } }
  /* A tablet's Inspector takes the room the desk leaves him (the stylesheet sizes him by the height of
     the screen). There he gives some of it back, to the picture or to a long case note, down to the
     size he has on the smallest tablet. (whole: the stage keeps its full height for the lines to come.) */
  function spareInspector(whole) {
    if (docked || wideLayout() || window.innerWidth < 600) { return; }
    var floor = inspVariant === "full" ? 190 : 120;
    for (var n = 0; n < 6; n++) {
      var over = pageOver(), h = Math.round(inspFig.clientHeight);
      if (over <= 0 || h <= floor) { return; }
      app.style.setProperty("--insp", Math.max(floor, h - over) + "px");
      fitInspector();
      applyReserve(whole);
    }
  }
  /* A question whose options are jobs asks what the picture would tell: its figures carry the jobs ("who
     does it", "gets the action") and the mystery word's figure shows its own (the ribbon of an owner, the
     hands of a receiver). Such a question gets its picture after the answer, like a sentence question.
     Options are jobs when not one of them is named after its case ("Possession", not "Genitive"). */
  function optsAreJobs(q) {
    var o = (q && q.options) || [];
    return o.length > 0 && o.every(function (x) { var c = x && D.cases[x.k]; return !!c && plain(String(x.label || "")).indexOf(c.name) < 0; });
  }
  /* before the answer: a question that says its sentence in English may show it as a picture */
  function sceneAsk() {
    var c = R && R.cur, v = desk.querySelector(".v-play"), lay = sceneLay();
    if (view !== "play" || !c || c.answered || !v || !lay || lay === "late" || SC || !c.q.words || c.q.type === "sentence" || optsAreJobs(c.q)) { return; }
    /* a screen that had to make room for the question itself has none for a picture */
    if (v.classList.contains("snug") || v.classList.contains("tight") || v.classList.contains("no-ev") || app.classList.contains("terse") || app.style.getPropertyValue("--insp")) { return; }
    var wide = wideLayout();
    applyReserve(true);
    if (pageOver() <= 0 && layScene(v, sceneSrc(c.q), lay)) {
      applyReserve(true);
      if (pageOver() > 0) { spareInspector(true); }
      if (pageOver() > 0) { dropScene(); app.style.removeProperty("--insp"); fitInspector(); } else { drawScene("ask"); }
    }
    applyReserve(wide);
    fitKeys();
  }
  /* The answer is in. The picture that is on the desk stays where the answered screen has it; a
     sentence question gets its box now. (It is drawn, or solved, by sceneSettle when the screen has
     been fitted: the note, the Inspector's place and the spacing come first.) */
  function sceneAnswered(v, q) {
    var lay = sceneLay(), src = sceneSrc(q), keep = !!(SC && SC.tier === lay && SC.box.parentNode === v);
    if (!lay || lay === "late" || !canScene(src.words, src.hints)) { dropScene(); return; }
    if (!keep && !layScene(v, src, lay)) { return; }
    /* beside the case note only where the note keeps at least the width it has on a phone */
    if (lay === "side") {
      var sheet = v.querySelector(".sheet");
      if (sheet && sheet.getBoundingClientRect().width < SIDE_NOTE_MIN) { dropScene(); }
    }
  }
  /* A phone of middle height ("late") has no room for a picture beside the question. It gets one after
     the answer, as a strip under the sentence, where the answered screen (fitted without it) still has
     the room as it stands: after most right answers, seldom after a wrong one, whose note is longer. */
  function sceneLate(v, q) {
    if (sceneLay() !== "late" || !v) { return; }
    if (SC) { SC.box.hidden = false; } else if (!layScene(v, sceneSrc(q), "stack")) { return; }
    if (pageOver() > 0) { dropScene(); }
  }
  function sceneSettle() {
    if (!SC) { return; }
    if (!SC.ctl) { drawScene("solved"); return; }
    if (SC.mode === "ask") { SC.mode = "solved"; try { SC.ctl.solve(); } catch (e) { /* ignore */ } }
    sceneResize();
  }
  /* the answered screen cannot hold the picture: it goes, and the screen is fitted again without it */
  function sceneGiveAnswered() {
    dropScene();
    if (app.classList.contains("compact")) { app.classList.remove("compact"); undockInspector(); }
    app.style.removeProperty("--insp");
    fitInspector();
    sayReaction(true);
    fitAnswered(false);
    trimAnswered();
  }
  /* The training case: its picture comes when the suspect is found, as a strip under the sentence, and
     only where the screen holds it as it stands (trainFit takes it away again if a later step needs
     the room). */
  /* where the things to tap are: the suspects and the bar (Skip, Next). The picture comes when the
     child has just tapped a suspect and is about to tap Next: it must not move either. */
  function trainSpots() {
    var l = T.view.querySelectorAll(".answers .opt, .dock button"), out = [], i, r;
    for (i = 0; i < l.length; i++) { r = l[i].getBoundingClientRect(); out.push([Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(",")); }
    return out.join(" ");
  }
  function sceneTrain() {
    var v = T && T.view, wide = wideLayout();
    if (!v || SC || !sceneLay() || pageOver() > 0) { return; }
    var was = app.style.getPropertyValue("--insp"), from = inspFig.getBoundingClientRect(), spots = trainSpots();
    var stood = { stage: stage.style.minHeight, view: v.style.minHeight, hold: T.hold, holdW: T.holdW };
    if (!layScene(v, sceneSrc(T.tr), "stack")) { return; }
    applyReserve();
    trainHold(wide);
    /* (a tablet's Inspector gives some of his height, as he does for the picture of a question) */
    if (pageOver() > 0) { spareInspector(false); }
    /* where the strip would push the suspects or the bar (laptops, tablets), this layout has no picture
       in the training case */
    if (pageOver() > 0 || trainSpots() !== spots) {
      dropScene();
      inspBack(was);
      stage.style.minHeight = stood.stage; v.style.minHeight = stood.view; T.hold = stood.hold; T.holdW = stood.holdW;
      return;
    }
    SC.inspWas = was;
    if (Math.abs(inspFig.getBoundingClientRect().height - from.height) > 3) { hopFrom(inspFig, from); }
    drawScene("solved");
  }
  /* his height as it was before he made room for a picture that has gone again */
  function inspBack(was) {
    if (app.style.getPropertyValue("--insp") === was) { return; }
    if (was) { app.style.setProperty("--insp", was); } else { app.style.removeProperty("--insp"); }
    fitInspector();
  }
  /* The lesson card of a briefing has the picture of its sentence too (mode "lesson": only the word of
     this lesson stands in the light). One sentence, one picture: the next lesson on the same sentence
     moves the light. */
  var LS = null;
  function dropLessonScene() {
    if (!LS) { return; }
    var s = LS;
    LS = null;
    try { s.ctl.destroy(); } catch (e) { /* ignore */ }
    if (s.ctl.el && s.ctl.el.parentNode) { s.ctl.el.parentNode.removeChild(s.ctl.el); }
  }
  function lessonScene(holder, ls, ti) {
    if (LS && !sameWords(LS.words, ls.words)) { dropLessonScene(); }
    if (!LS) {
      if (!canScene(ls.words, ls.scene)) { return; }
      var ctl = null;
      try { ctl = window.Scenes.create(ls.words, { cases: D.cases, hints: ls.scene || null, mode: "lesson", gap: false, size: "s", alt: plain(ls.translation || "") }); } catch (e) { ctl = null; }
      if (!ctl || !ctl.el) { return; }
      LS = { words: ls.words, ctl: ctl };
    } else { try { LS.ctl.setTarget(ti); } catch (e2) { /* ignore */ } }
    if (LS.ctl.el.parentNode !== holder) { holder.appendChild(LS.ctl.el); }
  }

  /* The three -ae suspects get a face: an owner holding a name tag (whose?), someone holding a gift
     (who receives?), and a pair (who does it? more than one). Only where the answers are those three. */
  function portraitFor(o) {
    var id = null;
    if (/singular|plural/i.test(String(o.label))) { id = o.k === "gen" ? "p-owner" : (o.k === "dat" ? "p-receiver" : (o.k === "nom" ? "p-pair" : null)); }
    return id ? pic(id, "o-pic") : "";
  }
  function buildAnswers(opts) {
    var box = el("div", "answers n" + opts.length + (opts[0] && opts[0].latin ? " latin" : ""));
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Answers");
    /* the faces belong to the three -ae suspects as a set, never to some cards of another set of answers
       (such as "Accusative plural" beside "Genitive plural") */
    var faces = opts.length === 3 && opts.every(function (o) { return !!portraitFor(o); });
    opts.forEach(function (o, i) {
      var ck = caseOfOption(o), p = faces ? portraitFor(o) : "";
      /* A card that carries the long name of a job ("Ablative of personal agent") has the job's short name
         too ("Abl. agent"). The short one takes its place on a phone that is too short for the question
         (fitPlay: "opt-ab"); a screen reader always gets the long one. */
      var ab = shortOf(o);
      /* (2.8) a name of one word with a hyphen in it (a sound in chapter 1's Sounds and Letters, "“yoo-woh”") does not
         break at the hyphen ("one" in the stylesheet): the net of fitAnswers measures it whole */
      var one = !o.latin && !ab && /^\S*[^\s-]-[^\s-]\S*$/.test(String(o.label));
      /* (2.40) and an ending on a Latin card ("peregrīnātus, -a, -um sum") does not break at its hyphen either: txt() keeps it whole */
      var b = el("button", "opt" + (o.latin ? " latin" : "") + (ck ? " colored c-" + ck : "") + (p ? " has-pic" : ""));
      b.type = "button";
      b.setAttribute("data-k", o.k);
      b.innerHTML = '<span class="o-key" aria-hidden="true">' + (i + 1) + "</span>" + p + '<span class="o-txt"><span class="o-lab' + (one ? " one" : "") + '"' + (o.latin ? ' lang="la"' : "") + ">" +
        (ab ? twoNames(o, ab) : o.latin ? txt(o.label) : esc(o.label)) + "</span>" +
        (o.sub ? '<span class="o-sub">' + esc(o.sub) + "</span>" : "") + '<span class="o-stamp" aria-hidden="true">' + esc(L.eliminated) + '</span></span><span class="o-mark" aria-hidden="true"></span>';
      box.appendChild(b);
    });
    return box;
  }
  /* No answer may ever be cut off by its card. The stylesheet puts four Latin forms in one row only
     where the longest of them fits; this is the measured net under it, for the fonts, zoom levels and
     window sizes nobody planned for. A label that is wider than its box sends the four cards back to
     two columns (three cards in a row give up the air at their sides); if it still does not fit, the
     type of the labels steps down (never under 17 px), then the number keys give up their badges. The
     name of a job in English ("Ablative of accompaniment" on the narrowest phone) is no Latin form to be
     read letter by letter: its four cards give up the air at their sides as well, and its type may go
     down to 14 px, the size the names on three cards in a row have there. And should even that fail,
     the word is allowed to break rather than to hide its ending. (2.26.1) Before that, one Latin word still too
     wide for one of four cards (the pluperfect of dēmōnstrō on the smallest phone) takes a smaller type with
     its three neighbors: 16 px, at the least 14 (2.33: comprehendēbāminī and comprehendissēmus, the longest forms of
     the game, were 2 px too wide at 15 and broke in two at 320 px).
     Run after the cards are built, and again when the window, the fonts or a card change. */
  var LAB_MIN = 17, LAB_LOW = 14, LAT_LOW = 14;
  /* the part of a card's text that is on the screen: of a job's two names, the one that shows (buildAnswers) */
  function labShown(lab) {
    var a = lab.querySelector(".ol-a");
    return a ? (a.offsetWidth ? a : (lab.querySelector(".ol-n") || lab)) : lab;
  }
  /* true when the text of a label is wider than the room it has (less `spare` px of air) */
  function labOver(lab, spare) {
    var room = lab.getBoundingClientRect().width, need = lab.scrollWidth > lab.clientWidth ? lab.scrollWidth : 0, rg;
    if (!room) { return false; }
    try { rg = document.createRange(); rg.selectNodeContents(labShown(lab)); need = Math.max(need, rg.getBoundingClientRect().width); } catch (e) { /* keep the box's own figure */ }
    return need + spare > room + 0.5;
  }
  function labelOver(box, spare) {
    var labs = box.querySelectorAll(".o-lab");
    for (var i = 0; i < labs.length; i++) { if (labOver(labs[i], spare)) { return true; } }
    return false;
  }
  /* The right or wrong mark of a card may never lie on its words, and where it stands in a row with the
     label it may not take the room a long word needs. (Asked while the box is in "probe": no word breaks.) */
  function markHits(box) {
    var list = box.querySelectorAll(".opt.right, .opt.wrong"), rg = null, i, j, k;
    try { rg = document.createRange(); } catch (e) { rg = null; }
    for (i = 0; i < list.length; i++) {
      var m = list[i].querySelector(".o-mark"), mr = m ? m.getBoundingClientRect() : null, lab = list[i].querySelector(".o-lab");
      if (!mr || !mr.width) { continue; }
      if (getComputedStyle(m).position !== "absolute") { if (lab && labOver(lab, 0)) { return true; } continue; }
      var texts = rg ? list[i].querySelectorAll(".o-lab, .o-sub") : [];
      for (j = 0; j < texts.length; j++) {
        rg.selectNodeContents(labShown(texts[j]));
        var rs = rg.getClientRects();
        for (k = 0; k < rs.length; k++) {
          if (rs[k].left < mr.right - 1 && mr.left < rs[k].right - 1 && rs[k].top < mr.bottom - 1 && mr.top < rs[k].bottom - 1) { return true; }
        }
      }
    }
    return false;
  }
  /* A number key may never lie on the words of its card (three cards in a row keep it in a corner,
     where a long label can reach it). Where one would, the keys of that question give up their badges;
     the keys themselves still work. Asked again after the play screen has closed its ranks. */
  function keyHits(box) {
    var keys = box.querySelectorAll(".o-key"), rg = null, i, j, k;
    try { rg = document.createRange(); } catch (e) { return false; }
    for (i = 0; i < keys.length; i++) {
      var kr = keys[i].getBoundingClientRect(), texts = kr.width ? keys[i].parentNode.querySelectorAll(".o-lab, .o-sub") : [];
      for (j = 0; j < texts.length; j++) {
        rg.selectNodeContents(labShown(texts[j]));
        var rs = rg.getClientRects();
        for (k = 0; k < rs.length; k++) {
          if (rs[k].left < kr.right - 0.5 && kr.left < rs[k].right - 0.5 && rs[k].top < kr.bottom - 0.5 && kr.top < rs[k].bottom - 0.5) { return true; }
        }
      }
    }
    return false;
  }
  function fitKeys() {
    var boxes = desk.querySelectorAll(".answers:not(.ghost):not(.nokey)");
    for (var n = 0; n < boxes.length; n++) { if (keyHits(boxes[n])) { boxes[n].classList.add("nokey"); } }
  }
  function fitAnswers(keep) {
    var boxes = desk.querySelectorAll(".answers:not(.ghost)");
    for (var n = 0; n < boxes.length; n++) {
      var box = boxes[n], cols = 0, marked = !!box.querySelector(".opt.right, .opt.wrong");
      /* keep: a card has changed in the middle of a question (a stamp has landed, the answer is in). Then
         the cards may only be given more room, never be put back, so nothing jumps under the player's finger. */
      if (!keep) {
        box.classList.remove("cols2"); box.classList.remove("slim"); box.classList.remove("fs"); box.classList.remove("nokey"); box.classList.remove("brk"); box.classList.remove("st-sm");
        box.style.removeProperty("--lab-fs");
      }
      /* while measuring, a long word may not break: it has to show up as too wide. The marks of an
         answered question stand out of the labels' way meanwhile; their place is decided last. */
      box.classList.add("probe");
      box.classList[marked ? "add" : "remove"]("mk-top");
      try { cols = String(getComputedStyle(box).gridTemplateColumns).split(/\s+/).length; } catch (e) { cols = 0; }
      if (box.classList.contains("n4") && cols > 2 && labelOver(box, 8)) { box.classList.add("cols2"); }
      if (labelOver(box, 0)) {
        /* three cards in a row first give up the air at their sides: that costs no type */
        if (box.classList.contains("n3")) { box.classList.add("slim"); }
        var lab = box.querySelector(".o-lab"), fs = lab ? Math.floor(parseFloat(getComputedStyle(lab).fontSize)) || 0 : 0;
        while (fs > LAB_MIN && labelOver(box, 0)) {
          fs--;
          box.style.setProperty("--lab-fs", fs + "px");
          box.classList.add("fs");
        }
        /* before a word may break, the number keys give up their badges (the keys still work) */
        if (labelOver(box, 0)) { box.classList.add("nokey"); }
        /* and names in English give up the air at the sides of their four cards, then some of their type */
        if (!box.classList.contains("latin") && labelOver(box, 0)) {
          box.classList.add("slim");
          while (fs > LAB_LOW && labelOver(box, 0)) {
            fs--;
            box.style.setProperty("--lab-fs", fs + "px");
            box.classList.add("fs");
          }
        }
        /* (2.9) and a Latin word too long for its card at the smallest type (on the smallest phone, the
           longest forms of a verb like dēmōnstrō) gives up the air at the sides of its four cards too */
        if (box.classList.contains("latin") && box.classList.contains("n4") && labelOver(box, 0)) { box.classList.add("slim"); }
        /* (2.26.1) and where even that is not room enough for one word (dēmōnstrāverāmus, prōnūntiāverāmus: 138 px of
           word at 17 px, 130 px of card), the four cards of the question take a smaller type, a pixel at a time and
           never under 14 px: a whole word in 16 px reads better than one in 17 px with its last letter on a line of
           its own. Asked with the labels free to wrap between their words (.wrp): a card of several words (the four
           parts of a verb) is not too wide by that measure, and wraps at its spaces as it always did (.brk, next) */
        if (box.classList.contains("latin") && box.classList.contains("n4") && labelOver(box, 0)) {
          box.classList.add("wrp");
          while (fs > LAT_LOW && labelOver(box, 0)) {
            fs--;
            box.style.setProperty("--lab-fs", fs + "px");
            box.classList.add("fs");
          }
          box.classList.remove("wrp");
        }
        if (labelOver(box, 0)) { box.classList.add("brk"); }
      }
      /* the marks: where they are by the stylesheet, unless one would lie on a word or squeeze one; then
         every card of this question keeps a strip free at its top and the marks sit there ("mk-top") */
      if (marked) {
        box.classList.remove("mk-top");
        if (markHits(box)) { box.classList.add("mk-top"); }
      }
      /* and a "Ruled out" stamp that is wider than its card gets its small size (measured on the layout
         box: the stamp is still turning into place when this runs) */
      var stamps = box.querySelectorAll(".opt.out .o-stamp");
      for (var si = 0; si < stamps.length && !box.classList.contains("st-sm"); si++) {
        var card = stamps[si].offsetParent;
        if (card && stamps[si].offsetWidth && (stamps[si].offsetLeft < 0 || stamps[si].offsetLeft + stamps[si].offsetWidth + 1 > card.clientWidth)) { box.classList.add("st-sm"); }
      }
      box.classList.remove("probe");
      if (!box.classList.contains("nokey") && keyHits(box)) { box.classList.add("nokey"); }
    }
  }
  function optButton(k) { return desk.querySelector('.opt[data-k="' + selEsc(k) + '"]'); }
  /* what a clue or a training step rules out: one key in the data, or a list of them */
  function outKeys(x) { return x && x.eliminates ? [].concat(x.eliminates) : []; }
  /* stamp an answer "Ruled out". It stays on screen and can no longer be chosen. */
  function stampOut(k, loud, keepEnabled) {
    /* (2.8) in a tile question a clue rules out a slip: its decoy tiles (trStamp) */
    if (view === "play" && R && R.cur && R.cur.tr) { trStamp(k, loud); return; }
    var b = optButton(k);
    if (!b || b.classList.contains("out")) { return; }
    b.classList.add("out");
    if (!keepEnabled) { b.disabled = true; }
    var st = b.querySelector(".o-stamp");
    if (st) { st.removeAttribute("aria-hidden"); }
    fitAnswers(true);
    if (loud) {
      b.classList.add("thud");
      later(function () { Sfx.play("ruleout"); }, 140);
      act("point", 1700);
      lookAtNode(b, 1700);
    }
  }
  /* When the play screen changes shape (a clue arrives, the answer is in), its pieces glide to their
     new place instead of jumping. mark() before the change, glide() after it. */
  function flipMark(v) {
    var out = [];
    if (reduced() || !v) { return out; }
    for (var n = v.firstElementChild; n; n = n.nextElementSibling) {
      if (/(^| )(sheet|dock|clue-note)( |$)/.test(n.className)) { continue; }
      out.push({ n: n, y: n.getBoundingClientRect().top });
    }
    return out;
  }
  function stageMarks() {
    var out = [], list = [inspFig.parentNode, bubble.parentNode];
    if (reduced() || docked) { return out; }
    list.forEach(function (n) { if (n && n.getClientRects().length) { out.push({ n: n, y: n.getBoundingClientRect().top }); } });
    return out;
  }
  function flipGlide(marks) {
    marks.forEach(function (m) {
      if (!m.n.parentNode || !m.n.getClientRects().length) { return; }
      var dy = m.y - m.n.getBoundingClientRect().top;
      if (Math.abs(dy) < 2) { return; }
      m.n.style.setProperty("--dy", dy.toFixed(1) + "px");
      m.n.classList.remove("glide");
      void m.n.offsetWidth;
      m.n.classList.add("glide");
    });
  }

  /* ------------------------------------------------------- the Notebook */
  var nbOpen = false, cfOpen = false, lastFocus = null;
  /* The charts: one build for the Notebook and for the briefing that opens with one (request 6). A chart
     is the book's own: its model nouns (the first one is the noun the book prints), and the book's
     adjective beside the noun where that is asked for. Every form is written "base|ending"; the ending is
     printed in bold. Chapter 2's chart (CD_DATA.declension) has been turned into this shape at load.
     o.model: the noun (default: the model noun); o.adj: noun and adjective in every cell; o.sneaky: mark
     the cells with the chart's sneaky ending (chapter 2: -ae; the Notebook explains them, the first
     briefing does not); o.helps: "(one)" and "(many)" beside the column heads; o.test: every form under a
     box that a press opens (an object: the cells that are open already, "gen.sg": true).
     A screen reader gets every form as one text ("porta magna"): the letters with the bold ending are
     for the eye only. */
  function splitForm(s) { s = String(s); var i = s.indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; }
  function formText(s) { return String(s).replace("|", ""); }
  function chartRows(chart) { var f = chart.models[0].forms; return ROW_KEYS.filter(function (k) { return own(f, k) && own(D.cases, k); }); }
  function declForm(parts) { return esc(parts[0]) + "<b>" + esc(parts[1]) + "</b>"; }
  function chartTable(chart, o) {
    o = o || {};
    var m = o.model || chart.models[0], adj = o.adj ? chart.adjective : null, n = 0;
    var h = '<table class="decl' + (adj ? " with-adj" : "") + (o.test ? " is-test" : "") + '"><thead><tr><th scope="col">Case</th><th scope="col">Singular' + (o.helps ? " <small>(one)</small>" : "") +
      '</th><th scope="col">Plural' + (o.helps ? " <small>(many)</small>" : "") + "</th></tr></thead><tbody>";
    chartRows(chart).forEach(function (k) {
      var c = D.cases[k];
      function cell(num) {
        var at = num === "sg" ? 0 : 1, f = splitForm(own(m.forms, k) ? m.forms[k][at] : ""), af = adj && own(adj.forms, k) ? splitForm(adj.forms[k][at]) : null;
        /* a form the noun does not have (a noun used only in the plural has no singular): the cell is
           empty, and a screen reader hears that there is none */
        if (!f[0] && !f[1]) { return '<td class="d-none"><span class="sr">no form</span></td>'; }
        var sn = !!o.sneaky && !!chart.sneaky && f[1] === chart.sneaky;
        if (sn) { n++; }
        var eye = '<span class="d-f" aria-hidden="true"><span class="d-n">' + declForm(f) + "</span>" + (af ? ' <span class="d-a">' + declForm(af) + "</span>" : "") + "</span>";
        var said = esc(f[0] + f[1] + (af ? " " + af[0] + af[1] : "")) + (sn ? '<span lang="en"> (the sneaky ending)</span>' : "");
        if (o.test) {
          /* Test yourself: the form is in its box, unseen, so the box has the form's own size. The box
             stays a button when it is open: the focus keeps its place, and what the button says changes
             from "covered" to the form. */
          var id = k + "." + num, open = o.test[id] === true, what = esc(c.name + " " + (num === "sg" ? "singular" : "plural"));
          return "<td" + (sn ? ' class="sn"' : "") + ' lang="la"><button type="button" class="d-box' + (open ? " open" : "") + '" data-box="' + id + '"' + (open ? ' aria-disabled="true"' : "") + ">" +
            '<span class="sr" lang="en"' + (open ? " hidden" : "") + ">" + what + ', covered. Show the form.</span><span class="d-q" aria-hidden="true">?</span>' + eye +
            '<span class="sr"' + (open ? "" : " hidden") + '><span lang="en">' + what + ": </span>" + said + "</span></button></td>";
        }
        return "<td" + (sn ? ' class="sn"' : "") + ' lang="la">' + eye + '<span class="sr">' + said + "</span></td>";
      }
      /* (o.abbr: the short name of the case is in the cell too, unseen until a table needs the room: All nouns) */
      h += '<tr class="c-' + c.key + '"><th scope="row">' + (o.abbr && c.abbr ? '<span class="d-cn">' + esc(c.name) + '</span><span class="d-ca" aria-hidden="true">' + esc(c.abbr) + "</span>" : esc(c.name)) + "</th>" + cell("sg") + cell("pl") + "</tr>";
    });
    return { html: h + "</tbody></table>", sneaky: n };
  }
  /* the ending of one cell of a chart's model noun (chapter 2: declRow(k).sg) */
  function chartEnd(chart, k, at) { var m = chart.models[0]; return own(m.forms, k) ? splitForm(m.forms[k][at])[1] : ""; }
  /* The chart in the Notebook can be asked things: another chart of the casebook (the tabs), another noun
     of the chart (the chips), the book's adjective beside the noun (a switch), and every form under a
     box, to say it from memory first ("Test yourself", a second switch). Nothing of it is saved: every
     time the Notebook opens it shows the chart of the class's chapter, its model noun alone, uncovered. */
  var nbDecl = { chart: 0, model: 0, adj: false, test: false, open: {}, shown: "", chips: "" };
  var DC_TEST = "Say each form out loud, then tap a box to check.";
  var DC_JOB = "The ending changes with the job.";
  var GENDER = { "m.": "masculine", "f.": "feminine", "n.": "neuter" };
  function capital(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  function modelLine(chart) { return "The model noun in Wheelock’s Latin, chapter " + chart.chapter + "."; }
  /* the dictionary entry of a noun, in the form of the word list: porta, portae, f., gate */
  function declEntry(chart, m) {
    var g = own(m.forms, "gen") ? formText(m.forms.gen[0]) : "";
    return '<i lang="la">' + esc(m.word) + (g ? ", " + esc(g) : "") + "</i>" + (m.gender ? ", " + esc(m.gender) : "") + (m.meaning ? ", " + esc(m.meaning) : "");
  }
  function curChart() { return CHARTS[nbDecl.chart] || CHARTS[0] || null; }
  function declShow() {
    var box = $("dcTable"), chart = curChart(), i;
    if (!box || !chart) { return; }
    var m = chart.models[nbDecl.model] || chart.models[0], m0 = chart.models[0], adj = chart.adjective, agrees = !!adj && m.gender === adj.gender;
    /* (2.23) only the noun charts' own tabs (data-chart): every .dc-tab also took the tabs of the charts of verbs and
       adjectives (data-rc), so a tap on a noun chart unmarked the chart the Notebook showed there */
    var tabs = nbPages.querySelectorAll(".dc-tab[data-chart]");
    for (i = 0; i < tabs.length; i++) { tabs[i].setAttribute("aria-pressed", CHARTS[+tabs[i].getAttribute("data-chart")] === chart ? "true" : "false"); }
    var title = $("dcTitle");
    if (title && title.textContent !== chart.title) { title.textContent = chart.title; }
    /* the chips: one for each noun of this chart (a chart of one noun has none) */
    var chipBox = $("dcChips");
    if (chipBox && nbDecl.chips !== chart.id) {
      nbDecl.chips = chart.id;
      var ch = '<span class="dc-lab" id="dcChipsLab">Try another noun:</span>';
      chart.models.forEach(function (x, n) { ch += '<button type="button" class="dc-chip" data-noun="' + n + '" aria-pressed="false" lang="la">' + esc(x.word) + "</button>"; });
      chipBox.innerHTML = ch;
      chipBox.hidden = chart.models.length < 2;
      var sizer = $("dcAboutSize");
      if (sizer) { sizer.textContent = modelLine(chart) + " " + DC_JOB; }
    }
    /* (the entry line is read out when the noun changes, not every time the Notebook opens) */
    var key = chart.id + ":" + nbDecl.model;
    if (nbDecl.shown !== key) { $("dcEntry").innerHTML = declEntry(chart, m); nbDecl.shown = key; }
    $("dcAbout").textContent = (m === m0 ? modelLine(chart) + " " : "") + DC_JOB;
    var chips = nbPages.querySelectorAll(".dc-chip");
    for (i = 0; i < chips.length; i++) { chips[i].setAttribute("aria-pressed", chart.models[+chips[i].getAttribute("data-noun")] === m ? "true" : "false"); }
    /* the adjective agrees with the nouns of its own gender: a noun of another gender gets a line that
       says so in place of the switch */
    var sw = $("dcAdj"), masc = $("dcMasc"), other = !!adj && !agrees;
    sw.hidden = !agrees;
    sw.setAttribute("aria-pressed", nbDecl.adj ? "true" : "false");
    var aw = $("dcAdjWord");
    if (aw && adj && aw.textContent !== adj.word) { aw.textContent = adj.word; }
    masc.hidden = !other;
    if (other && adj.masc && m.gender === "m.") {
      masc.innerHTML = '<i lang="la">' + esc(capital(m.word)) + "</i> is masculine (" + esc(m.gender) + '), so it does not take <i lang="la">' + esc(adj.word) +
        '</i>. It takes <i lang="la">' + esc(adj.masc) + "</i>, and you learn those endings in chapter 3.";
    } else if (other) {
      /* (what the switch would put beside the noun are the adjective's forms of its own gender: "the
         masculine forms of magnus") */
      var ag = GENDER[adj.gender] || "";
      masc.innerHTML = '<i lang="la">' + esc(capital(m.word)) + "</i> is " + esc(GENDER[m.gender] || "of another gender") + (m.gender ? " (" + esc(m.gender) + ")" : "") + ", so it does not take the " + (ag ? esc(ag) + " " : "") +
        'forms of <i lang="la">' + esc(adj.word) + "</i>.";
    } else { masc.innerHTML = ""; }
    var tsw = $("dcTest"), say = $("dcSay");
    if (tsw) { tsw.setAttribute("aria-pressed", nbDecl.test ? "true" : "false"); }
    if (say) { say.hidden = !nbDecl.test; }
    box.classList[nbDecl.test ? "add" : "remove"]("test");
    box.innerHTML = chartTable(chart, { model: m, adj: nbDecl.adj && agrees, sneaky: true, helps: true, test: nbDecl.test ? nbDecl.open : null }).html;
    var gen = own(m.forms, "gen") ? splitForm(m.forms.gen[0]) : null;
    $("dcBase").innerHTML = gen && gen[1] ? "To decline " + (chart.group ? esc(chart.group) : 'a noun like <i lang="la">' + esc(m.word) + "</i>") + ', drop <b class="nw">-' + esc(gen[1]) + '</b> from its genitive: <i lang="la">' + esc(gen[0] + gen[1]) +
      '</i> gives the base <i lang="la" class="nw">' + esc(gen[0]) + "-</i>. Then add the endings." : "";
    var foot = $("dcFoot"), fk = chart.id;
    if (foot && foot.getAttribute("data-for") !== fk) { foot.setAttribute("data-for", fk); foot.innerHTML = chartFoot(chart); }
    declFit();
  }
  /* Under the chart: what its sneaky ending is (chapter 2), or the chart's own note. The chart marks every
     cell with the sneaky ending; he speaks of three suspects, because the fourth cell (the vocative
     plural) is the nominative's twin. The caption says so. */
  function chartFoot(chart) {
    if (chart.sneaky) {
      var cells = 0, twin = false;
      chartRows(chart).forEach(function (k) {
        if (chartEnd(chart, k, 0) === chart.sneaky) { cells++; }
        if (chartEnd(chart, k, 1) === chart.sneaky) { cells++; if (k === "voc") { twin = true; } }
      });
      return '<p class="decl-key"><b lang="la">-' + esc(chart.sneaky) + "</b><span>The sneaky ending. It turns up " + cells + " times" +
        (twin && cells === 4 ? ": the three suspects, and the vocative plural, which always looks like the nominative." : ", so the rest of the sentence has to tell you which job it has.") + "</span></p>";
    }
    return chart.note ? '<p class="dc-note">' + rich(chart.note) + "</p>" : "";
  }
  /* Noun and adjective stand side by side where every cell holds both on one line. Where one cell
     cannot, the adjective stands under its noun, in all cells alike. */
  function declFit() {
    var box = $("dcTable"), t = box ? box.firstChild : null, i;
    if (!t || !t.classList) { return; }
    box.classList.remove("stack");
    if (!t.classList.contains("with-adj")) { return; }
    var over = t.offsetWidth > box.clientWidth + 1, fs = t.querySelectorAll(".d-f");
    for (i = 0; i < fs.length && !over; i++) { if (fs[i].getClientRects().length > 1) { over = true; } }
    if (over) { box.classList.add("stack"); }
  }
  /* (another chart, another noun or a switch is a new test: every box is closed again) */
  function declChart(i) {
    if (!CHARTS[i] || i === nbDecl.chart) { return; }
    nbDecl.chart = i;
    nbDecl.model = 0;
    nbDecl.adj = false;
    nbDecl.open = {};
    declShow();
  }
  function declPick(i) {
    var chart = curChart();
    if (!chart || !chart.models[i] || i === nbDecl.model) { return; }
    nbDecl.model = i;
    nbDecl.open = {};
    declShow();
  }
  function declSwitch(what) {
    if (what === "adj") { nbDecl.adj = !nbDecl.adj; }
    if (what === "test") { nbDecl.test = !nbDecl.test; }
    nbDecl.open = {};
    declShow();
  }
  /* a box is pressed: its form shows. Only this one cell changes, so the focus stays on its button. */
  function declOpen(btn) {
    var id = btn.getAttribute("data-box"), sr = btn.querySelectorAll(".sr");
    if (!nbDecl.test || nbDecl.open[id] === true) { return; }
    nbDecl.open[id] = true;
    btn.classList.add("open");
    btn.setAttribute("aria-disabled", "true");
    if (sr.length === 2) { sr[0].hidden = true; sr[1].hidden = false; announce(sr[1].textContent); }
  }
  /* the chart the Notebook opens with: the one of the class's chapter (the last of the casebook) */
  function homeChart() { return Math.max(0, CHARTS.length - 1); }
  /* the method of a file: its add-on's own (2.5), its unit's, or the one of chapter 2 */
  function methodOf(f) { var u = fileUnit(f); return u && u.methods && own(u.methods, f.id) ? u.methods[f.id] : (u && u.method ? u.method : D.method); }
  /* All nouns: every noun of the book up to the class's chapter (the nouns of the drill, js/noundrill.js),
     chapter by chapter, the latest first. A chapter's list opens and closes at its heading, a noun's whole
     table under its line; a table is built when it is first asked for, by the chart renderer above. Every
     time the Notebook opens, the class's chapter is open and every table is closed. In a round of the noun
     drill the chapter of the noun on the desk is the open one, and that noun is marked and in view (his
     clue may send the player here: "Check its table in your Notebook."). */
  var AN_SIZES = [18, 17, 16, 15, 14];
  /* (2.13) a chart's forms may step on to 13.5 and 13 px: three verbs side by side in the imperfect (audiēbāmus,
     capiēbāmus) were still wider than the smallest phone's Notebook at 14 px. A noun's table in All nouns keeps 14 px
     as its last step; no text of the Notebook goes under 12.5 px. */
  var RC_SIZES = AN_SIZES.concat([13.5, 13]);
  function nounGroups() {
    var nd = drill(), out = [];
    if (!nd || !BOOK.nouns || typeof nd.groups !== "function" || typeof nd.chart !== "function") { return out; }
    try { out = arr(nd.groups(BOOK.nouns)).filter(function (g) { return g && Array.isArray(g.nouns) && g.nouns.length && +g.chapter >= 1; }); } catch (e) { out = []; }
    return out;
  }
  function nounsHtml() {
    var groups = nounGroups(), h = "";
    if (!groups.length) { return ""; }
    h += '<section class="nb-sec nb-nouns span"><h3>All nouns</h3><p>Every noun of Wheelock’s Latin up to chapter ' + BOOK.nouns + '. Tap a noun to see all its forms.</p><div class="an-chs">';
    groups.forEach(function (g) {
      var ch = +g.chapter, short = chapterInfo(ch).short, list = g.nouns.filter(function (x) { return x && typeof x.id === "string" && ID_RE.test(x.id); }), n = list.length, id = "anCh" + ch;
      h += '<div class="an-ch"><h4 class="an-chh"><button type="button" class="an-chb" data-anch="' + ch + '" aria-expanded="false" aria-controls="' + id + '"><b>Chapter ' + ch + "</b>" +
        (short ? '<span class="an-cht">' + rich(short) + "</span>" : "") + '<span class="an-n">' + n + (n === 1 ? " noun" : " nouns") + "</span>" + icon("next", "ic an-arrow") + '</button></h4><ul class="an-list" id="' + id + '" hidden>';
      list.forEach(function (x) {
        h += '<li class="an-item"><button type="button" class="an-noun" data-an="' + esc(x.id) + '" aria-expanded="false" aria-controls="anT-' + esc(x.id) + '"><span class="an-e">' + rich(x.entryHtml) + ", " + esc(x.meaning) + "</span>" +
          icon("next", "ic an-arrow") + '</button><div class="an-panel" id="anT-' + esc(x.id) + '" role="group" aria-label="The forms of ' + esc(x.word) + '" hidden></div></li>';
      });
      h += "</ul></div>";
    });
    return h + "</div></section>";
  }
  /* the table of one noun, with the lines the table has under it (a locative, a second form the book allows) */
  function nounTable(id) {
    var nd = drill(), c = null, forms = {}, empty = false;
    try { c = nd ? nd.chart(id) : null; } catch (e) { c = null; }
    if (!c || !c.forms || typeof c.forms !== "object") { return ""; }
    ROW_KEYS.forEach(function (k) {
      var row = Array.isArray(c.forms[k]) ? c.forms[k] : [];
      forms[k] = [0, 1].map(function (i) { if (typeof row[i] !== "string" || !row[i]) { empty = true; return ""; } return row[i]; });
    });
    var chart = { id: "n-" + id, chapter: 0, title: cleanText(c.entry), note: "", models: [{ word: cleanText(c.word), meaning: cleanText(c.meaning), gender: dotGender(c.gender), forms: forms }], adjective: null, sneaky: "", group: "" };
    return chartTable(chart, { abbr: true }).html + arr(c.lines).map(function (s) { return '<p class="an-line">' + rich(s) + "</p>"; }).join("") +
      (empty ? '<p class="an-line">An empty box means the book has no such form for this noun.</p>' : "");
  }
  /* a table is never wider than the Notebook: a long noun's table takes the short names of the cases
     ("Nom."; a screen reader keeps the full names), then its type steps down, and at the very last a word
     may break */
  function fitNounTable(panel) {
    var t = panel.querySelector("table"), i = 0;
    if (!t || panel.hidden) { return; }
    function wide() { return t.offsetWidth > panel.clientWidth + 1; }
    panel.style.removeProperty("--an-fs");
    panel.classList.remove("ab");
    panel.classList.remove("brk");
    if (wide()) { panel.classList.add("ab"); }
    while (wide() && i < AN_SIZES.length) { panel.style.setProperty("--an-fs", AN_SIZES[i++] + "px"); }
    if (wide()) { panel.classList.add("brk"); }
  }
  function fitNounTables() {
    var list = nbPages.querySelectorAll(".an-panel:not([hidden])");
    for (var i = 0; i < list.length; i++) { fitNounTable(list[i]); }
  }
  function nounChapter(btn, open) {
    var list = $(btn.getAttribute("aria-controls"));
    if (!list) { return; }
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    list.hidden = !open;
    if (open) { fitNounTables(); }
  }
  function nounOpen(btn, open) {
    var panel = $(btn.getAttribute("aria-controls"));
    if (!panel) { return; }
    if (open && !panel.firstChild) { panel.innerHTML = nounTable(btn.getAttribute("data-an")); }
    if (open && !panel.firstChild) { return; }
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
    if (open) { fitNounTable(panel); }
  }
  /* the noun of the question on the desk, in a round of the noun drill (its questions are "n-<noun>-<case>-<number>") */
  function deskNoun() {
    var q = view === "play" && R && R.file && R.file.nounDrill && R.cur ? R.cur.q : null;
    var m = q ? /^n-(.+)-(?:nom|gen|dat|acc|abl|voc)-(?:sg|pl)$/.exec(String(q.id)) : null;
    return m ? m[1] : "";
  }
  /* as the Notebook opens: one chapter open, every table closed. Returns the line of the noun on the desk. */
  function nounsReset() {
    var sec = nbPages.querySelector(".nb-nouns"), i;
    if (!sec) { return null; }
    var chs = sec.querySelectorAll(".an-chb"), open = sec.querySelectorAll('.an-noun[aria-expanded="true"]'), was = sec.querySelectorAll(".an-item.now");
    for (i = 0; i < open.length; i++) { nounOpen(open[i], false); }
    for (i = 0; i < was.length; i++) {
      was[i].classList.remove("now");
      var tag = was[i].querySelector(".an-now");
      if (tag) { tag.parentNode.removeChild(tag); }
    }
    var id = deskNoun(), row = id ? sec.querySelector('.an-noun[data-an="' + selEsc(id) + '"]') : null;
    var first = row ? row.closest(".an-ch").querySelector(".an-chb") : chs[0];
    for (i = 0; i < chs.length; i++) { nounChapter(chs[i], chs[i] === first); }
    if (row) {
      row.parentNode.classList.add("now");
      row.querySelector(".an-e").insertAdjacentHTML("beforeend", ' <span class="an-now">On the desk now</span>');
    }
    return row;
  }
  /* (2.6) The charts of verbs, of the second declension's neuters and of the adjectives (chapters 1, 4 and 5):
     Case Detective's own copy of Row the Endings' charts (js/charts-cd.js, CD_ROW_CHARTS), each in its chapter's
     Notebook and in the later chapters' of the same course, as the noun charts are. A section of its own beside
     the noun charts: tabs (the tenses in Wheelock's order: present, imperfect, future), each block of a chart a
     table (Wheelock's six rows for a verb, the English pronoun under each row's name; the three genders side by
     side for magnus), every form "stem|ending" with the ending in bold, and Test yourself as the noun chart has
     it. It opens on the newest verb chart of the class's chapter (chapter 5: the imperfect). */
  var nbRc = { i: 0, test: false, open: {}, split: false, all: false };
  var RC_WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  function cleanRowChart(c) {
    if (!c || typeof c.id !== "string" || !ID_RE.test(c.id) || !(+c.ch >= 1) || !Array.isArray(c.blocks) || !c.blocks.length) { return false; }
    return c.blocks.every(function (b) {
      return b && Array.isArray(b.cols) && b.cols.length && Array.isArray(b.rows) && b.rows.length && b.cols.every(function (x) { return x && typeof x.w === "string"; }) &&
        b.rows.every(function (r) {
          return r && typeof r.label === "string" && Array.isArray(r.cells) && r.cells.length === b.cols.length &&
            r.cells.every(function (x) { return x && typeof x.f === "string" && typeof x.s === "string" && typeof x.e === "string" && x.s + x.e === x.f; });
        });
    });
  }
  /* the charts of the casebook's course from its first chapter to the last chapter on show, in the copy's order */
  function rowCharts() {
    var RC = window.CD_ROW_CHARTS, co = BOOK.course, hi = 0;
    if (!RC || !Array.isArray(RC.charts) || !co) { return []; }
    BOOK.units.forEach(function (u) { hi = Math.max(hi, u.chapter); });
    return RC.charts.filter(function (c) { return cleanRowChart(c) && +c.ch >= co.first && +c.ch <= hi; });
  }
  var RCS = [];
  /* (2.14) the chart the Notebook opens at with no file at hand: the first verb chart of the class's top chapter that
     has charts, else that chapter's FIRST chart. Before, a top chapter without a verb chart gave its LAST chart (a 7th
     grader on chapter 11 got īdem, c11-idem, not ego and tū, c11-ego-tu); chapter 9 gave c09-hic only because it was
     also the Notebook's first chart. A top chapter with a verb chart opens as before. */
  function rcHome() {
    var top = 0, i;
    RCS.forEach(function (c) { top = Math.max(top, +c.ch); });
    for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === top && RCS[i].kind === "verb") { return i; } }
    for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === top) { return i; } }
    return 0;
  }
  function rcWords(map, c, key) { var RC = window.CD_ROW_CHARTS, m = RC && RC[map]; return m && typeof m[c.id] === "string" ? rich(m[c.id]) : txt(c[key] || ""); }
  /* the dictionary entries of a chart's columns, joined where they share a meaning (magnus, magna, magnum, large, great);
     (2.7) a chart whose first block has a column for each tense (c06-sum, c06-possum) has its own entry line in the
     copy (entries: the verb's dictionary entry and meaning) */
  function rcEntries(c) {
    var RC = window.CD_ROW_CHARTS, own1 = RC && RC.entries && typeof RC.entries[c.id] === "string" ? RC.entries[c.id] : "";
    if (own1) { return '<span class="rc-e">' + rich(own1).replace(/<i>/g, '<i lang="la">') + "</span>"; }
    var by = [], b = c.blocks[0];
    b.cols.forEach(function (x) {
      var g = null;
      by.forEach(function (y) { if (y.gloss === (x.gloss || "")) { g = y; } });
      if (!g) { g = { gloss: x.gloss || "", list: [] }; by.push(g); }
      if (x.entry && g.list.indexOf(x.entry) < 0) { g.list.push(x.entry); }
    });
    return by.map(function (g) { return '<span class="rc-e"><i lang="la">' + esc(g.list.join(", ")) + "</i>" + (g.gloss ? ", " + esc(g.gloss) : "") + "</span>"; }).join(" ");
  }
  function rowChartById(id) {
    var RC = window.CD_ROW_CHARTS, out = null;
    if (!id || !RC || !Array.isArray(RC.charts)) { return null; }
    RC.charts.forEach(function (c) { if (c && c.id === id && cleanRowChart(c)) { out = c; } });
    return out;
  }
  /* (2.23.1) The charts by chapter. One row held a button for every chart of the class: a 7th grader of chapter 12 had
     nineteen, a phone's whole screen of buttons before the chart. With charts of more than one chapter and more than
     six of them, a row of round chapter buttons comes first (the chapter on show in red), and under it a tray with
     that chapter's charts alone, by their short names where the copy has one (tabs: chapter 12's eight). The other
     chapters' buttons are there but hidden (rcShow). Fewer charts keep the one row, the chapter over each title.
     rcChapters: the chapters of the charts, in order, or none where they stand in one row. */
  function rcChapters() {
    var chs = [];
    RCS.forEach(function (c) { if (chs.indexOf(+c.ch) < 0) { chs.push(+c.ch); } });
    return chs.length > 1 && RCS.length > 6 ? chs : [];
  }
  /* (2.37) A chapter of more than RC_MANY charts (12, 30, 31, 32, 34) keeps its buttons in an index: chapter 34 has eighteen,
     two screens of a phone before the chart. Shut, its tray holds one button, "All 18 charts"; open (nbRc.all), the charts
     stand in a grid, the words before a short name's colon in small type over the form. A card shuts the index and shows
     its chart; another chapter's button opens it, for who goes there wants one of its charts. */
  var RC_MANY = 6;
  function rcMany(ch) { return RCS.filter(function (c) { return +c.ch === ch; }).length > RC_MANY; }
  function rcSection() {
    RCS = rowCharts();
    if (!RCS.length) { return ""; }
    var h = '<section class="nb-sec nb-rc"><h3 id="rcTitle"></h3>', chs = rcChapters(), by = chs.length > 0, RC = window.CD_ROW_CHARTS;
    if (by) {
      h += '<div class="rc-chs" role="group" aria-label="Chapters with charts"><span class="rc-chs-l" aria-hidden="true">Chapter</span>';
      chs.forEach(function (n) { h += '<button type="button" class="rc-ch" data-rcch="' + n + '" aria-pressed="false" aria-label="Chapter ' + n + '">' + n + "</button>"; });
      h += "</div>";
    }
    if (RCS.length > 1) {
      h += '<div class="dc-tabs rc-tabs' + (by ? " by-ch" : "") + '" role="group" aria-label="Charts of verbs, adjectives and pronouns">';
      if (by) { h += '<button type="button" class="rc-idx" id="rcIdx" aria-expanded="false" hidden><span id="rcIdxN"></span><span class="rc-idx-c" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M9 5l7 7-7 7"/></svg></span></button>'; }
      RCS.forEach(function (c, i) {
        /* (2.31) a chart with a short name goes by it in one row too, under its chapter (until 2.30 in a chapter's tray
           alone; no class with one row had such a chart): chapter 28's four, whose titles differ in a word or two */
        var short = RC.tabs && typeof RC.tabs[c.id] === "string" ? rich(RC.tabs[c.id]) : "";
        if (by && rcMany(+c.ch)) { short = short.replace(/^([^<:]+)(: )/, '<span class="rc-k">$1<span class="rc-co">$2</span></span>'); }
        h += '<button type="button" class="dc-tab" data-rc="' + i + '" aria-pressed="false">' + (by ? "" : "<small>Ch. " + (+c.ch) + "</small> ") + '<span class="rc-tt">' + (short || rcWords("titles", c, "title")) + "</span></button>";
      });
      h += "</div>";
    }
    return h + '<p class="rc-sub" id="rcSub"></p><p class="rc-entry" id="rcEntry"></p>' +
      '<div class="dc-opts"><button type="button" class="dc-switch" id="rcTest" data-rcsw="test" aria-pressed="false"><span class="dc-knob" aria-hidden="true"></span><span>Test yourself</span></button></div>' +
      '<p class="dc-say" id="rcSay" hidden>' + esc(DC_TEST) + '</p><div class="rc-tables" id="rcTables"></div><p class="dc-note" id="rcNote"></p></section>';
  }
  /* (2.15) With `only` (the number of a column) the table holds that column alone, for a chart that stands split on
     a narrow phone (rcTablesHtml): its caption names the block and the column ("Active · perfect"), it has no row
     of headings, and a cell keeps the id it has in the whole table, so Test yourself goes on as it was. */
  function rcTable(c, b, bi, only) {
    var verb = c.kind === "verb", latinCols = b.cols.every(function (x) { return x.entry && String(x.entry).split(/,\s*/)[0] === x.w; });
    var rows = b.rows.filter(function (r) { return !r.voc || c.vocOn === true; });
    var one = only !== undefined, colName = function (x) { return latinCols ? '<i lang="la">' + esc(x.w) + "</i>" : esc(x.w); }, cap = txt(b.label);
    var h = '<table class="decl rc-t' + (verb ? " rc-verb" : " rc-noun") + " n" + (one ? "1 rc-one" : b.cols.length) + (nbRc.test ? " is-test" : "") + '"><caption>' + (one ? (cap ? cap + " · " : "") + colName(b.cols[only]) : cap) + "</caption>";
    if (!one) {
      h += '<thead><tr><th scope="col"><span class="sr">' + (verb ? "Person" : "Case") + "</span></th>";
      b.cols.forEach(function (x) { h += '<th scope="col"' + (latinCols ? ' lang="la"' : "") + ">" + (latinCols ? "<i>" + esc(x.w) + "</i>" : esc(x.w)) + "</th>"; });
      h += "</tr></thead>";
    }
    h += "<tbody>";
    rows.forEach(function (r) {
      var who = verb && own(RC_WHO, r.k) ? RC_WHO[r.k] : "", ck = !verb && /^(nom|gen|dat|acc|abl|voc)[sp]$/.test(String(r.k)) ? String(r.k).slice(0, 3) : "";
      h += '<tr class="' + (ck ? "c-" + ck : "rc-p") + '"><th scope="row"><span aria-hidden="true">' + esc(r.label) + (who ? '<small class="rc-who">' + esc(who) + "</small>" : "") + '</span><span class="sr">' + esc(r.name || r.label) + (who ? ", " + esc(who) : "") + "</span></th>";
      r.cells.forEach(function (x, ci) {
        if (one && ci !== only) { return; }
        /* (2.14) a cell's second forms (alts: chapter 11's nostrum or nostrī, eī or iī, eīsdem or īsdem): a second line
           in small type under the form, inside the form's own box, so Test yourself covers and shows the two together;
           a screen reader hears "nostrum or nostrī". Two questions of chapter 11 ask nostrī and vestrī, so a child must
           find them in the Notebook. A cell without one draws as before. */
        var alts = Array.isArray(x.alts) ? x.alts.filter(function (a) { return typeof a === "string" && a; }) : [];
        var eye = '<span class="d-f" aria-hidden="true">' + declForm([x.s, x.e]) + (alts.length ? '<small class="rc-alt" lang="en">or <i lang="la">' + alts.map(esc).join('</i>, <i lang="la">') + "</i></small>" : "") + "</span>", id = bi + "." + r.k + "." + ci, said = esc(x.f) + (alts.length ? '<span lang="en"> or </span>' + alts.map(esc).join(", ") : "");
        if (nbRc.test) {
          /* (2.14) a chart of several columns names the cell's column (b.cols[ci].w: "genitive plural, ego"); it read
             the cell's x.w, which a cell has not, and said "genitive plural, undefined" */
          var open = nbRc.open[id] === true, what = esc((r.name || r.label) + (b.cols.length > 1 ? ", " + b.cols[ci].w : ""));
          h += '<td lang="la"><button type="button" class="d-box' + (open ? " open" : "") + '" data-rcbox="' + esc(id) + '"' + (open ? ' aria-disabled="true"' : "") + ">" +
            '<span class="sr" lang="en"' + (open ? " hidden" : "") + ">" + what + ', covered. Show the form.</span><span class="d-q" aria-hidden="true">?</span>' + eye +
            '<span class="sr"' + (open ? "" : " hidden") + '><span lang="en">' + what + ": </span>" + said + "</span></button></td>";
        } else { h += '<td lang="la">' + eye + '<span class="sr">' + said + "</span></td>"; }
      });
      h += "</tr>";
    });
    return h + "</tbody></table>";
  }
  /* (2.15) the tables of a chart: one a block; split (nbRc.split, set by fitRcTables), one a column for a block of
     several columns */
  function rcTablesHtml(c) {
    return c.blocks.map(function (b, bi) {
      return nbRc.split && b.cols.length > 1 ? b.cols.map(function (x, ci) { return rcTable(c, b, bi, ci); }).join("") : rcTable(c, b, bi);
    }).join("");
  }
  function rcShow() {
    var box = $("rcTables"), c = RCS[nbRc.i] || RCS[0], i;
    if (!box || !c) { return; }
    var tabs = nbPages.querySelectorAll("[data-rc]");
    for (i = 0; i < tabs.length; i++) { tabs[i].setAttribute("aria-pressed", RCS[+tabs[i].getAttribute("data-rc")] === c ? "true" : "false"); }
    /* (2.23.1) by chapter: the chart's chapter is the one chosen, and only its charts stand in the tray */
    var chs = nbPages.querySelectorAll("[data-rcch]");
    for (i = 0; i < chs.length; i++) { chs[i].setAttribute("aria-pressed", +chs[i].getAttribute("data-rcch") === +c.ch ? "true" : "false"); }
    if (chs.length) { rcTray(tabs, +c.ch); }
    $("rcTitle").innerHTML = rcWords("titles", c, "title");
    $("rcSub").innerHTML = rcWords("subs", c, "sub");
    $("rcEntry").innerHTML = rcEntries(c);
    $("rcNote").innerHTML = rcWords("notes", c, "note");
    var sw = $("rcTest"), say = $("rcSay");
    if (sw) { sw.setAttribute("aria-pressed", nbRc.test ? "true" : "false"); }
    if (say) { say.hidden = !nbRc.test; }
    box.classList[nbRc.test ? "add" : "remove"]("test");
    nbRc.split = false;
    box.innerHTML = rcTablesHtml(c);
    fitRcTables();
  }
  /* (as a noun's table in All nouns: a chart's table is never wider than the Notebook; its cells close up,
     then the forms step down in size, 18 to 14 px; (2.13) and on to 13.5 and 13 px, RC_SIZES) */
  /* (2.15) A chart of several columns that is still too wide at the smallest size stands split: a table a column,
     one under the other, fitted again from the full size (chapter 12's three tenses of laudō at 320 px were 20 px
     too wide at 13 px). Every fit starts from the whole chart, so a phone turned on its side gets it back. */
  function fitRcTables() {
    var box = $("rcTables"), i = 0, c = RCS[nbRc.i] || RCS[0];
    if (!box) { return; }
    if (nbRc.split && c) { nbRc.split = false; box.innerHTML = rcTablesHtml(c); }
    var ts = box.querySelectorAll("table");
    /* (2.13) measured to a part of a pixel: offsetWidth is a whole number, and with its pixel of grace a table 1.4 px
       wider than the Notebook passed for fitting (chapter 10's imperfect of three verbs at 320 px). The two widths
       are read as the screen shows them, and "px" is one pixel of the page there, for on a wide screen the Notebook
       is still scaling in as it opens. */
    function wide() {
      var bw = box.getBoundingClientRect().width, cw = box.clientWidth, px = cw ? bw / cw : 1;
      for (var k = 0; k < ts.length; k++) {
        if (bw > 1 ? ts[k].getBoundingClientRect().width - bw > px : ts[k].offsetWidth > cw + 1) { return true; }
      }
      return false;
    }
    function fit() {
      i = 0;
      box.style.removeProperty("--rc-fs");
      box.classList.remove("close");
      if (wide()) { box.classList.add("close"); }
      while (wide() && i < RC_SIZES.length) { box.style.setProperty("--rc-fs", RC_SIZES[i++] + "px"); }
    }
    box.style.removeProperty("--rc-fs");
    box.classList.remove("close");
    box.classList.remove("split");
    if (!box.clientWidth) { return; }
    fit();
    if (wide() && c && c.blocks.some(function (b) { return b.cols.length > 1; })) {
      nbRc.split = true;
      box.innerHTML = rcTablesHtml(c);
      box.classList.add("split");
      ts = box.querySelectorAll("table");
      fit();
    }
  }
  function rcChart(i) { if (!RCS[i] || i === nbRc.i) { return; } nbRc.i = i; nbRc.open = {}; rcShow(); }
  /* (2.37) the tray by chapter: the chapter's buttons, or its index, shut or open */
  function rcTray(tabs, ch) {
    var many = rcMany(ch), shut = many && !nbRc.all, all = $("rcIdx"), box = all && all.parentNode, n = 0, i;
    for (i = 0; i < tabs.length; i++) { var here = +RCS[+tabs[i].getAttribute("data-rc")].ch === ch; tabs[i].hidden = !here || shut; if (here) { n++; } }
    if (!all) { return; }
    all.hidden = !many;
    all.setAttribute("aria-expanded", nbRc.all ? "true" : "false");
    $("rcIdxN").textContent = "All " + n + " charts";
    box.classList[many ? "add" : "remove"]("idx");
  }
  function rcIndex(open) { nbRc.all = open; rcTray(nbPages.querySelectorAll("[data-rc]"), +RCS[nbRc.i].ch); }
  /* a card of an open index: the index shuts, and the page goes to the chart's title, which was over it */
  function rcPick(i) {
    var was = nbRc.all && rcMany(+RCS[i].ch);
    nbRc.all = false;
    if (i === nbRc.i) { rcIndex(false); } else { rcChart(i); }
    if (!was) { return; }
    nbPages.scrollTop = Math.max(0, nbPages.scrollTop + Math.round($("rcTitle").getBoundingClientRect().top - nbPages.getBoundingClientRect().top) - 12);
    try { $("rcIdx").focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  /* (2.23.1) a chapter's button: its first chart; the chapter on show keeps the chart on show */
  function rcChapter(n) {
    if (RCS[nbRc.i] && +RCS[nbRc.i].ch === n) { return; }
    nbRc.all = rcMany(n);
    for (var i = 0; i < RCS.length; i++) { if (+RCS[i].ch === n) { rcChart(i); return; } }
  }
  /* (2.7) the file at hand: the briefing's or the round's */
  function rcFile() { return view === "briefing" && B ? B.file : (view === "play" || view === "training") && R ? R.file : null; }
  /* (2.7) the chart of verbs or adjectives that the file at hand is about, or -1: the chart its beat names, then the
     chart whose name is the file's (c6-possum, c06-possum; c4-sum, c04-sum), then for an "Every verb" file the first
     verb chart of its chapter (c6-verbs, c06-sum) */
  function rcNamed() {
    var f = rcFile(), i, want = "", ch, name;
    if (!f) { return -1; }
    if (view === "briefing" && B && B.lines && B.lines[B.i] && typeof B.lines[B.i].chart === "string") { want = B.lines[B.i].chart; }
    for (i = 0; want && i < RCS.length; i++) { if (RCS[i].id === want) { return i; } }
    /* (2.14) then the chart the file itself names (notebook: "<chart id>"), when it is one of the Notebook's charts now:
       a round of "His, Her, Their" (c11-eius) opens the Notebook at is, ea, id, and one of "The Same Ones" (c11-same)
       at īdem, eadem, idem, not at the chapter's first chart, ego and tū. No file before chapter 11 names one. */
    for (i = 0; typeof f.notebook === "string" && i < RCS.length; i++) { if (RCS[i].id === f.notebook) { return i; } }
    ch = fileChapter(f); name = String(f.id).replace(/^c\d+-/, "");
    for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === ch && String(RCS[i].id).replace(/^c\d+-/, "") === name) { return i; } }
    for (i = 0; f.verbDrill && i < RCS.length; i++) { if (+RCS[i].ch === ch && RCS[i].kind === "verb") { return i; } }
    return -1;
  }
  /* his line on the briefing points at one of the charts of verbs and adjectives now (rcNamed); a line that points at
     the Notebook for the noun charts ("its whole table is in your Notebook") opens it at the top, as in 2.6 */
  function rcPointed() { return view === "briefing" && !!B && !!B.lines && !!B.lines[B.i] && B.lines[B.i].point === "notebook" && RCS.length > 0 && rcNamed() >= 0; }
  /* (2.7) the chart the Notebook opens at: in a briefing or a round, the chart of the file at hand (rcNamed; then the
     first verb chart of the file's chapter: c5-tense, c05-imperfect); otherwise the newest verb chart of the class's
     chapter (rcHome) */
  function rcStart() {
    var f = rcFile(), i = rcNamed(), ch, c;
    if (!f) { return rcHome(); }
    if (i >= 0) { return i; }
    ch = fileChapter(f);
    for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === ch && RCS[i].kind === "verb") { return i; } }
    /* (2.14) an "Every verb" file whose chapter has charts but no verb chart: the first verb chart of the nearest
       earlier chapter that has one. Chapter 11's "Every verb" (c11-verbs) asks the verbs of chapters 1 to 11, and
       chapter 11's charts are pronouns: its round opens at chapter 10's present (c10-present), not at ego and tū. (A
       chapter with no chart at all, as chapter 7, goes on to rcHome as before.) */
    for (c = ch - 1; f.verbDrill && c >= 1 && RCS.some(function (x) { return +x.ch === ch; }); c--) {
      for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === c && RCS[i].kind === "verb") { return i; } }
    }
    /* (2.13) then the first chart of the file's chapter of any kind: a 7th grader on chapter 10 who opens one of
       chapter 9's files gets chapter 9's chart (c09-hic), not chapter 10's (chapter 9 has no verb chart) */
    for (i = 0; i < RCS.length; i++) { if (+RCS[i].ch === ch) { return i; } }
    return rcHome();
  }
  function rcSwitch() { nbRc.test = !nbRc.test; nbRc.open = {}; rcShow(); }
  function rcOpen(btn) {
    var id = btn.getAttribute("data-rcbox"), sr = btn.querySelectorAll(".sr");
    if (!nbRc.test || nbRc.open[id] === true) { return; }
    nbRc.open[id] = true;
    btn.classList.add("open");
    btn.setAttribute("aria-disabled", "true");
    if (sr.length === 2) { sr[0].hidden = true; sr[1].hidden = false; announce(sr[1].textContent); }
  }
  /* (2.6) All verbs: every verb of the "Every verb" drill up to the last chapter whose verbs are in (BOOK.verbs),
     chapter by chapter, the latest first, built like All nouns: a chapter's list opens at its heading, a verb's
     forms under its line (each tense the class knows, Wheelock's six rows, with the English; then the
     imperative and the infinitive). A verb the drill does not ask (salveō) has its line without forms. */
  function verbGroups() {
    var vd = vdrill(), out = [];
    if (!vd || !BOOK.verbs || typeof vd.groups !== "function" || typeof vd.table !== "function") { return out; }
    try { out = arr(vd.groups(BOOK.verbs)).filter(function (g) { return g && Array.isArray(g.verbs) && g.verbs.length && +g.chapter >= 1; }); } catch (e) { out = []; }
    return out;
  }
  function verbsHtml() {
    var groups = verbGroups(), h = "";
    if (!groups.length) { return ""; }
    h += '<section class="nb-sec nb-verbs span"><h3>All verbs</h3><p>Every verb of Wheelock’s Latin up to chapter ' + BOOK.verbs + '. Tap a verb to see its forms.</p><div class="av-chs">';
    groups.forEach(function (g) {
      var ch = +g.chapter, short = chapterInfo(ch).short, list = g.verbs.filter(function (x) { return x && typeof x.id === "string" && ID_RE.test(x.id); }), n = list.length, id = "avCh" + ch;
      h += '<div class="av-ch"><h4 class="av-chh"><button type="button" class="av-chb" data-avch="' + ch + '" aria-expanded="false" aria-controls="' + id + '"><b>Chapter ' + ch + "</b>" +
        (short ? '<span class="av-cht">' + rich(short) + "</span>" : "") + '<span class="av-n">' + n + (n === 1 ? " verb" : " verbs") + "</span>" + icon("next", "ic av-arrow") + '</button></h4><ul class="av-list" id="' + id + '" hidden>';
      list.forEach(function (x) {
        var line = '<span class="av-e"><i lang="la">' + esc(x.entry) + "</i>, " + esc(x.meaning) + "</span>";
        h += '<li class="av-item">' + (x.drill ? '<button type="button" class="av-verb" data-av="' + esc(x.id) + '" aria-expanded="false" aria-controls="avT-' + esc(x.id) + '">' + line + icon("next", "ic av-arrow") +
          '</button><div class="av-panel" id="avT-' + esc(x.id) + '" role="group" aria-label="The forms of ' + esc(x.word) + '" hidden></div>' : '<p class="av-verb av-only">' + line + "</p>") + "</li>";
      });
      h += "</ul></div>";
    });
    return h + "</div></section>";
  }
  function verbTable(id) {
    var vd = vdrill(), t = null, h = "";
    try { t = vd ? vd.table(id, BOOK.verbs) : null; } catch (e) { t = null; }
    if (!t || !Array.isArray(t.tenses)) { return ""; }
    t.tenses.forEach(function (tn) {
      if (!tn || !Array.isArray(tn.rows) || tn.rows.length !== 6) { return; }
      h += '<table class="decl rc-t rc-verb av-t"><caption>' + esc(upFirst(tn.name)) + "</caption><tbody>";
      tn.rows.forEach(function (r) {
        h += '<tr class="rc-p"><th scope="row">' + esc(r.who) + '<span class="sr">, ' + esc(r.label) + '</span></th><td><span lang="la" class="av-f">' + esc(r.form) + '</span><small class="av-en">' + esc(r.en) + "</small></td></tr>";
      });
      h += "</tbody></table>";
    });
    if (t.imp && t.imp.sg) { h += '<p class="av-line">Imperative: <i lang="la">' + esc(t.imp.sg) + "</i>" + (t.imp.pl ? ', <i lang="la">' + esc(t.imp.pl) + "</i>" : "") + (t.imp.en ? ", “" + esc(t.imp.en) + "”" : "") + "</p>"; }
    if (t.inf && t.inf.form) { h += '<p class="av-line">Infinitive: <i lang="la">' + esc(t.inf.form) + "</i>" + (t.inf.en ? ", “" + esc(t.inf.en) + "”" : "") + "</p>"; }
    return h + arr(t.lines).map(function (s) { return '<p class="av-line">' + rich(s) + "</p>"; }).join("");
  }
  function verbOpen(btn, open) {
    var panel = $(btn.getAttribute("aria-controls"));
    if (!panel) { return; }
    if (open && !panel.firstChild) { panel.innerHTML = verbTable(btn.getAttribute("data-av")); }
    if (open && !panel.firstChild) { return; }
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
  }
  /* the verb of the question on the desk, in a round of the verb drill (its questions are "v-<verb>-<kind>-<cell>") */
  function deskVerb() {
    var q = view === "play" && R && R.file && R.file.verbDrill && R.cur ? R.cur.q : null;
    var m = q ? /^v-(ch\d\d-[a-z]+)-/.exec(String(q.id)) : null;
    return m ? m[1] : "";
  }
  function verbsReset() {
    var sec = nbPages.querySelector(".nb-verbs"), i;
    if (!sec) { return null; }
    var chs = sec.querySelectorAll(".av-chb"), open = sec.querySelectorAll('[data-av][aria-expanded="true"]'), was = sec.querySelectorAll(".av-item.now");
    for (i = 0; i < open.length; i++) { verbOpen(open[i], false); }
    for (i = 0; i < was.length; i++) {
      was[i].classList.remove("now");
      var tag = was[i].querySelector(".av-now");
      if (tag) { tag.parentNode.removeChild(tag); }
    }
    var id = deskVerb(), row = id ? sec.querySelector('[data-av="' + selEsc(id) + '"]') : null;
    var first = row ? row.closest(".av-ch").querySelector(".av-chb") : chs[0];
    for (i = 0; i < chs.length; i++) { nounChapter(chs[i], chs[i] === first); }
    if (row) {
      row.parentNode.classList.add("now");
      row.querySelector(".av-e").insertAdjacentHTML("beforeend", ' <span class="av-now">On the desk now</span>');
    }
    return row;
  }
  function nbCard(c, ofCase) {
    var pk = ofCase || null;
    return '<li class="nb-case c-' + c.key + (pk ? "" : " no-pic") + '">' + (pk ? pic("c-" + pk, "c-pic") : "") + '<div class="nb-ct"><span class="chip c-' + c.key + '">' + esc(c.name) + "</span>" +
      (c.question ? '<b class="nb-q">' + esc(c.question) + "</b>" : "") + (c.job ? '<span class="nb-job">Job: ' + esc(c.job) + "</span>" : "") + (c.hook ? '<span class="nb-hook">' + rich(c.hook) + "</span>" : "") + "</div></li>";
  }
  function buildNotebook() {
    var h = "", k;
    h += '<section class="nb-sec"><h3>Every case has a job</h3><ul class="nb-cases">';
    ROW_KEYS.forEach(function (key) { if (own(D.cases, key)) { h += nbCard(D.cases[key], key); } });
    /* and a card for each job the open units add (the ablative of agent, the appositive, ...) */
    for (k in JOBS) { if (own(JOBS, k)) { h += nbCard(JOBS[k], JOBS[k].of); } }
    h += "</ul></section>";
    /* the charts of the casebook: what the one on show shows (which noun, with the adjective or without)
       is put in by declShow() */
    if (CHARTS.length) {
      var first = CHARTS[homeChart()];
      h += '<section class="nb-sec nb-decl"><h3 id="dcTitle">' + esc(first.title) + "</h3>";
      if (CHARTS.length > 1) {
        h += '<div class="dc-tabs" role="group" aria-label="Charts">';
        CHARTS.forEach(function (c, i) { h += '<button type="button" class="dc-tab" data-chart="' + i + '" aria-pressed="false"><small>Ch. ' + c.chapter + "</small> " + esc(c.title) + "</button>"; });
        h += "</div>";
      }
      h += '<p class="dc-entry" id="dcEntry" aria-live="polite"></p>' +
        '<div class="dc-about"><p aria-hidden="true" id="dcAboutSize">' + esc(modelLine(first) + " " + DC_JOB) + '</p><p id="dcAbout"></p></div>' +
        '<div class="dc-chips" id="dcChips" role="group" aria-labelledby="dcChipsLab"></div>' +
        '<div class="dc-opts"><button type="button" class="dc-switch" id="dcAdj" data-decl="adj" aria-pressed="false"><span class="dc-knob" aria-hidden="true"></span><span>with <i lang="la" id="dcAdjWord">' + esc(first.adjective ? first.adjective.word : "") + "</i></span></button>" +
        '<p class="dc-masc" id="dcMasc" hidden></p><button type="button" class="dc-switch" id="dcTest" data-decl="test" aria-pressed="false"><span class="dc-knob" aria-hidden="true"></span><span>Test yourself</span></button></div>' +
        '<p class="dc-say" id="dcSay" hidden>' + esc(DC_TEST) + '</p><div class="dc-table" id="dcTable"></div><p class="dc-base" id="dcBase"></p><div class="dc-foot" id="dcFoot"></div></section>';
    }
    /* (2.6) the charts of verbs and adjectives, beside the noun charts */
    h += rcSection();
    h += '<section class="nb-sec nb-how"><h3>The detective method</h3><ol class="nb-method">';
    var meth = D.method;
    BOOK.units.forEach(function (u) { if (u.method) { meth = u.method; } });
    meth.forEach(function (m) { h += "<li><b>" + txt(m.title) + "</b>" + txt(m.text) + "</li>"; });
    h += "</ol></section>";
    /* the word list: every Latin word of the sentences with its full dictionary entry, one entry a line,
       in the form of the chart's own entry line; chapter by chapter, the class's own chapter first */
    var lists = BOOK.units.filter(function (u) { return u.wordList && arr(u.wordList.groups).length; }).reverse();
    if (lists.length) {
      h += '<section class="nb-sec nb-words"><h3>Word list</h3>' + (lists[0].wordList.intro ? "<p>" + rich(lists[0].wordList.intro) + "</p>" : "");
      lists.forEach(function (u) {
        var short = chapterInfo(u.chapter).short;
        h += '<div class="wl-ch"><h4 class="wl-chh">Chapter ' + u.chapter + (short ? '<span class="wl-cht">' + rich(short) + "</span>" : "") + '</h4><div class="wl-groups">';
        arr(u.wordList.groups).forEach(function (g) {
          if (!g) { return; }
          h += '<div class="wl-group"><h4>' + rich(g.title) + '</h4><ul class="wl">';
          arr(g.items).forEach(function (it) { if (it) { h += '<li><i lang="la">' + esc(it.la) + "</i>" + (it.note ? ", " + esc(it.note) : "") + ", " + rich(it.en) + "</li>"; } });
          h += "</ul></div>";
        });
        h += "</div></div>";
      });
      h += "</section>";
    }
    /* (2.3) the Rogues' Gallery, a frame for each case of the grade */
    h += galleryHtml();
    /* every noun of the book so far, each with its whole table (the nouns of the drill) */
    h += nounsHtml();
    h += verbsHtml();
    h += '<section class="nb-sec nb-notes' + (MUSIC ? "" : " span") + '"><h3>Field notes</h3><p>' + esc(D.inspector.nameNote) + '</p><ul class="nb-tips"><li>' + esc(L.glossHint) + "</li><li>Clues never cost stars. Ask as often as you like.</li>" +
      '<li class="kb-tip">On a keyboard: <kbd>1</kbd> to <kbd>4</kbd> answer, <kbd>Enter</kbd> continues, <kbd>C</kbd> asks for a clue, <kbd>N</kbd> opens this Notebook and <kbd>M</kbd> turns the sound effects on or off.</li></ul></section>';
    if (MUSIC) {
      var muC = "";
      try { muC = typeof MUSIC.credit === "function" ? String(MUSIC.credit() || "") : ""; } catch (e) { muC = ""; }
      h += '<section class="nb-sec nb-music" id="nbMusic"><h3>The music</h3>' +
        "<p>In the background you hear real musicians playing calm music by <b>Haydn</b>, <b>Mozart</b>, <b>Beethoven</b>, <b>Schubert</b>, <b>Dvořák</b> and <b>Bach</b>: string quartets (two violins, a viola and a cello) and piano pieces. <b>Sherlock Holmes</b> loved music like this. He played the violin himself, and in the stories he hurries off to concerts in London to hear great violinists.</p>" +
        "<p>When the Inspector takes out his own violin, you hear lively music where the violin leads.</p>" +
        "<p>Every piece is a real recording that its players gave to everyone to use. While a piece plays, you can read about it below. Tap <b>Next piece</b> to hear a different one.</p>" +
        '<p class="mu-now"><svg class="ic" aria-hidden="true"><use href="#i-music"></use></svg><span id="muTitle"></span></p>' +
        '<p class="mu-about" id="muAbout" hidden></p>' +
        '<p class="mu-row"><button type="button" class="btn sm mu-btn" id="muToggle" data-action="music" aria-pressed="true">Music: on</button>' +
        '<button type="button" class="btn sm mu-btn" id="muNext" data-action="music-next">Next piece</button></p>' +
        '<p class="mu-credit">' + (muC ? esc(muC) + " " : "") + '<a href="music/credits.html#from-game" target="_blank" rel="noopener">More about the music</a></p></section>';
    }
    /* last, after the music block: where the material comes from, for parents (its own tab) */
    h += '<section class="nb-sec nb-end span"><p class="nb-src"><a class="tlink" href="sources.html#from-game" target="_blank" rel="noopener">Sources for parents</a><span>The book and the school plan these files follow.</span></p></section>';
    nbPages.innerHTML = h;
    nbPages.setAttribute("tabindex", "0");
    nbPages.setAttribute("aria-label", "Notebook pages");
    nbDecl.chart = homeChart(); nbDecl.model = 0; nbDecl.shown = ""; nbDecl.chips = "";
    declShow();
    nbRc.i = rcHome(); nbRc.test = false; nbRc.open = {}; nbRc.all = false;
    rcShow();
    syncMusic();
  }
  function setInert(on) {
    try {
      if (on) { app.setAttribute("aria-hidden", "true"); app.inert = true; } else { app.removeAttribute("aria-hidden"); app.inert = false; }
    } catch (e) { /* ignore */ }
  }
  /* to: "gallery" opens it at the Rogues' Gallery (the card on the casebook, the end of an arrest) */
  function openNotebook(to) {
    /* (not while a casebook's files are on their way: the Notebook is built from them) */
    if (nbOpen || cfOpen || !player || nbBtn.hidden || busy) { return; }
    audioClose(false);
    whyClose(false);
    stepClose(false);
    refreshGallery();
    nbOpen = true;
    violinOff();
    lastFocus = document.activeElement;
    hideGloss();
    nbDecl.chart = homeChart(); nbDecl.model = 0; nbDecl.adj = false; nbDecl.test = false; nbDecl.open = {};
    declShow();
    nbRc.i = rcStart(); nbRc.test = false; nbRc.open = {}; nbRc.all = false;
    rcShow();
    var noun = nounsReset(), verb = verbsReset();
    noun = noun || verb;
    nb.classList.add("open");
    nb.setAttribute("aria-hidden", "false");
    nbScrim.hidden = false;
    setInert(true);
    fitRcTables();
    nbPages.scrollTop = 0;
    /* in a round of the noun drill the Notebook opens at the noun on the desk (a keyboard starts there too) */
    if (noun) { nbPages.scrollTop = Math.max(0, Math.round(noun.getBoundingClientRect().top - nbPages.getBoundingClientRect().top) - 64); }
    /* ((2.13) to: "music", from the sound menu's "About this piece": at the music's block) */
    var gal = to === "gallery" ? $("nbGal") : (to === "music" ? $("nbMusic") : null);
    if (gal) { nbPages.scrollTop = Math.max(0, Math.round(gal.getBoundingClientRect().top - nbPages.getBoundingClientRect().top) - 12); }
    /* (2.7) opened while his line points at a chart ("Both charts are in your Notebook."): at that chart, its pressed
       tab 12 px from the top (the section's top where there are no tabs); where the chart's tables would still end
       below the page, on down until they show, at most to its sub line
       (2.23.1) by chapter, the buttons take two or three rows, so it opens at the chart's title, over them */
    var rcSec = !gal && !noun && rcPointed() ? nbPages.querySelector(".nb-rc") : null;
    if (rcSec) {
      /* (2.8) every distance in the page's own pixels: on a wide screen the Notebook is still scaling in as it opens,
         so what the screen shows is divided by that scale (read from the Notebook's own transform, exact) */
      var nbBox = nbPages.closest(".nb"), nbTf = nbBox && window.DOMMatrixReadOnly ? getComputedStyle(nbBox).transform : "none",
        pR = nbPages.getBoundingClientRect(), pSc = (nbTf && nbTf !== "none" && new DOMMatrixReadOnly(nbTf).a) || 1,
        rcAt = function (el, edge) { return Math.round((el.getBoundingClientRect()[edge] - pR.top) / pSc) + nbPages.scrollTop; },
        rcTab = rcSec.querySelector('.rc-tabs [aria-pressed="true"]'), rcY = rcAt(rcSec.querySelector(".rc-chs") ? $("rcTitle") : rcTab || rcSec, "top") - 12,
        rcCap = $("rcEntry") && $("rcEntry").offsetHeight ? $("rcEntry") : $("rcSub");
      /* then on until the chart's tables end on the screen, at most to its entry line, which names the chart (the tab
         and the sub line leave the screen only where the tables would not fit below them) */
      if (rcTab && rcCap && $("rcTables")) {
        rcY = Math.max(rcY, Math.min(rcAt($("rcTables"), "bottom") + 12 - nbPages.clientHeight, rcAt(rcCap, "top") - 12));
      }
      nbPages.scrollTop = Math.max(0, rcY);
    }
    try { (noun && kb ? noun : nbClose).focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function closeNotebook() {
    if (!nbOpen) { return; }
    nbOpen = false;
    nb.classList.remove("open");
    nb.setAttribute("aria-hidden", "true");
    nbScrim.hidden = true;
    setInert(false);
    restoreFocus();
  }
  function restoreFocus() {
    var f = lastFocus;
    lastFocus = null;
    try { if (f && f.focus && document.body.contains(f)) { f.focus({ preventScroll: true }); } } catch (e) { /* ignore */ }
  }
  /* kind "reset" (Reset progress on the home screen) or "remove" (a player, from Manage players: players.js
     gives the words and hears the answer, done(true) or done(false)) */
  var cfKind = "reset", cfDone = null;
  function openConfirm(kind, words, done) {
    if (cfOpen || nbOpen) { if (done) { done(false); } return; }
    cfKind = kind === "remove" && words ? "remove" : "reset";
    cfDone = cfKind === "remove" && done ? done : null;
    var w = cfKind === "remove" ? words : resetWords();
    if (cfTitle) { cfTitle.textContent = w.title; }
    if (cfText) { cfText.textContent = w.text; }
    cfNo.textContent = w.no;
    cfYes.textContent = w.yes;
    cfOpen = true;
    violinOff();
    lastFocus = document.activeElement;
    cf.classList.add("open");
    cf.setAttribute("aria-hidden", "false");
    cfScrim.hidden = false;
    setInert(true);
    try { cfNo.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function closeConfirm() {
    if (!cfOpen) { return; }
    cfOpen = false;
    cf.classList.remove("open");
    cf.setAttribute("aria-hidden", "true");
    cfScrim.hidden = true;
    setInert(false);
    restoreFocus();
    var d = cfDone;
    cfDone = null;
    if (d) { d(false); }
  }
  nbClose.addEventListener("click", function () { Sfx.play("tap"); closeNotebook(); });
  nbScrim.addEventListener("click", closeNotebook);
  cfScrim.addEventListener("click", closeConfirm);
  cfNo.addEventListener("click", function () { Sfx.play("tap"); closeConfirm(); });
  cfYes.addEventListener("click", function () {
    if (cfKind === "remove") {
      var d = cfDone;
      cfDone = null;
      closeConfirm();
      Sfx.play("ruleout");
      if (d) { d(true); }
      return;
    }
    if (player) { prog[player.id] = { stars: {}, solo: {}, seen: {} }; usePlayer(player); }
    persist(undefined, true);
    paused = null; R = null; greeted = false; TRIES = {};
    closeConfirm();
    Sfx.play("ruleout");
    home();
  });
  /* keep Tab inside an open dialog */
  function trapTab(e, box) {
    /* (a control that is not on show, like the switch a masculine noun has no use for, is no stop) */
    var list = Array.prototype.filter.call(box.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]'), function (n) { return n.getClientRects().length > 0; });
    if (!list.length) { e.preventDefault(); return; }
    var first = list[0], last = list[list.length - 1], a = document.activeElement;
    if (!box.contains(a)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }

  /* --------------------------------------------------------------- home */
  /* the way back to the other games exists only when this game sits in its folder on the games site */
  function siteHome() {
    try { return /(^|\/)case-detective\/(index\.html?)?$/i.test(decodeURIComponent(location.pathname)) ? "../index.html" : ""; } catch (e) { return ""; }
  }
  /* The way to the next rank: the stars from the player's rank to the next one (3 to 12 of them), those
     already won lit. At the top rank, and in the gold box of a promotion (done), the stretch that led to the
     rank, all lit. (--n, the stars of the row: a row that does not wrap shares the width by them, so that on
     a narrow phone they all shrink alike instead of pushing the page wide.) */
  function rankWay(total, done) {
    var r = rankFor(total), from, to;
    if (done || !r.next) { to = RANKS[r.index].min; from = r.index ? RANKS[r.index - 1].min : to; return { n: to - from, lit: to - from }; }
    from = RANKS[r.index].min; to = r.next.min;
    return { n: to - from, lit: Math.max(0, Math.min(to - from, total - from)) };
  }
  function rankRowHtml(total, done) {
    var w = rankWay(total, done), h = '<div class="rank-row' + (w.n > 15 ? " many" : "") + '" aria-hidden="true"><span class="rk-g" style="--n:' + w.n + '">';
    for (var i = 0; i < w.n; i++) { h += '<svg viewBox="0 0 24 24"' + (i < w.lit ? ' class="on" style="--i:' + i + '"' : "") + ' focusable="false"><use href="#i-star"></use></svg>'; }
    return h + "</span></div>";
  }
  /* What he says on a player's home. A casebook of the four files of chapter 2 alone (the game without
     the noun drill) keeps the lines of data.js, word for word: they say "Four case files" and "of 12
     stars". Any other casebook has the lines of courses.js, which count its own files and stars. */
  function homeLines(kind, map) {
    var H = CL.home || {}, only2 = BOOK.units.length === 1 && BOOK.units[0].builtIn && FILES.length === D.files.length;
    var src = kind === "first" ? (only2 ? L.homeFirst : H.first || L.homeFirst) : kind === "done" ? (only2 ? L.homeDone : H.done || L.homeDone) : (only2 ? L.homeBack : H.back || L.homeBack);
    return src.map(function (s) { return fill(s, map); });
  }
  /* (2.13) The folding casebook. A chapter is one line: its number, its title, the stars won of those it holds and
     a thin bar of them. The line is a button that opens the chapter and folds it again; the class's own chapter is
     open when the casebook opens (while it has no files of its own, the chapter before it). An open chapter lists
     its files as slim numbered rows (rowHtml): the leads of a rogue's case under the case's street, then its
     other files group by group, each group under a small heading (fileGroup). The rows of a folded chapter stay
     in the page, hidden, so nothing is drawn anew when it opens. One chapter is open at a time: opening another
     folds the one that was open, and the page stays short. FOLD keeps the chapter the player opened (0: every
     chapter folded; null: nothing chosen yet, the class's chapter is open) until the casebook is opened anew
     (another player, another chapter). */
  var FOLD = null;
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-star"></use></svg>';
  /* the group headings: a name and a few words on what the group holds */
  var SECTIONS = { "case": ["Case files", "the chapter’s grammar"], say: ["Say It", "whole sentences"], drill: ["Drills", ""], test: ["Tests", ""] };
  function sectionWords(g, list, more) {
    var name = more && g === "case" ? "More case files" : SECTIONS[g][0], sub = SECTIONS[g][1];
    /* (the drills of a chapter: "Every noun", "Every verb", or both) */
    if (g === "drill") { sub = list.map(function (f) { return f.nounDrill ? "every noun" : "every verb"; }).filter(function (s, i, all) { return all.indexOf(s) === i; }).join(", "); }
    return { name: name, sub: sub };
  }
  function chapterStars(list) {
    var got = 0;
    list.forEach(function (f) { got += save.stars[f.id] || 0; });
    return { got: got, max: list.length * 3 };
  }
  /* the line of a chapter: list, its files; open, whether it is open now */
  function chapterHead(u, list, open) {
    var here = u.chapter === player.chapter, st = chapterStars(list);
    /* (the heading holds one button; the spaces between its parts are for a screen reader) */
    return '<h3 class="ch-h" id="ch-' + u.chapter + '"><button type="button" class="cb-fold" data-fold="' + u.chapter + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="chb-' + u.chapter + '">' +
      '<span class="cb-ftx"><span class="cb-fn"><b>Chapter ' + u.chapter + "</b>" + (here ? ' <em class="ch-here">Your class is here</em>' : "") + "</span>" + (u.title ? ' <span class="ch-t">' + rich(u.title) + "</span>" : "") + "</span> " +
      '<span class="cb-fst' + (st.max && st.got === st.max ? " full" : "") + '">' + STAR_SVG + "<span>" + st.got + " of " + st.max + '</span><span class="sr"> stars</span></span>' +
      '<span class="cb-chev" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M9 5l7 7-7 7"/></svg></span>' +
      '<span class="cb-bar" aria-hidden="true"><i style="width:' + (st.max ? Math.round(100 * st.got / st.max) : 0) + '%"></i></span></button></h3>';
  }
  /* a tap on a chapter's line: the chapter opens, or folds again */
  function setFold(sec, open) {
    var b = sec.querySelector(".cb-fold"), body = sec.querySelector(".cb-body");
    if (!b || !body) { return; }
    b.setAttribute("aria-expanded", open ? "true" : "false");
    sec.classList.toggle("open", open);
    body.hidden = !open;
  }
  function foldChapter(t) {
    var sec = t.closest(".cb-ch"), n = +t.getAttribute("data-fold");
    if (!sec || !sec.querySelector(".cb-body") || view !== "home") { return; }
    var open = t.getAttribute("aria-expanded") !== "true", y = t.getBoundingClientRect().top;
    if (open) { Array.prototype.forEach.call(desk.querySelectorAll(".v-home .cb-ch.open"), function (o) { if (o !== sec) { setFold(o, false); } }); }
    setFold(sec, open);
    FOLD = open ? n : 0;
    /* (a chapter above this one folded: the line stays where it was tapped) */
    var dy = t.getBoundingClientRect().top - y;
    if (Math.abs(dy) > 1) { try { window.scrollBy(0, dy); } catch (e) { /* ignore */ } }
    /* (the page is longer or shorter now: the main button's place at the foot of a wide window) */
    homeDock();
  }
  /* What a file shows on its row (the casebook) and on its folder (the case screen): its stars, its ribbon,
     whether it is the file to open next and under which flag, and its name for a screen reader. kind "lead"
     (2.3): a file in a case. Its flag is "Next lead" where 2.2 says "Start here" or "Next up", and a solved file
     is EVIDENCE FOUND: CASE CLOSED waits for the arrest. */
  function fileMarks(f, nf, first, done, left, kind) {
    var s = save.stars[f.id] || 0, solo = !!save.solo[f.id], inCase = kind === "lead" && !!LC;
    var isPaused = !!(paused && paused.file.id === f.id);
    var isNext = paused ? isPaused : (f === nf && (!done || left > 0));
    var closed = s >= 2;
    var flag = isNext ? (isPaused ? "In progress" : (inCase ? (done ? "Win the ribbon" : LC.ui.nextLead) : (first ? "Start here" : (done ? "Win the ribbon" : "Next up")))) : "";
    var stampTxt = inCase ? LC.stamp.found : L.stamp.closed;
    var label = fileName(f, true) + ": " + f.title + (/[?!.]$/.test(f.title) ? " " : ". ") + s + " of 3 stars." + (closed ? " " + stampWords(stampTxt) : "") + (solo ? " " + L.solo : "") + (isPaused ? " In progress." : (isNext ? " " + flag + "." : ""));
    return { s: s, solo: solo, isPaused: isPaused, isNext: isNext, closed: closed, flag: flag, stampTxt: stampTxt, label: label };
  }
  var RIBBON_SVG = '<svg class="fl-ribbon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-ribbon"></use></svg>';
  /* (2.13) A file on the casebook: a slim row with its number, its title and its stars. A solved file (2 stars or
     more) has a stamp's double ring around its number; the file to open next glows, its number is red and it wears
     its flag; a no-clue ribbon sits over the stars. What the folder of 2.2 printed besides (its tab, the stamp's
     words) is in the row's name for a screen reader, word for word. */
  function rowHtml(f, nf, first, done, left, kind) {
    var m = fileMarks(f, nf, first, done, left, kind), mk = f.chapterTest && save.marks[f.id];
    if (f.chapterTest && !m.flag && own(save.papers, f.id)) { m.flag = "In progress"; }
    return '<li><button type="button" class="fl' + (f.chapterTest ? " is-test" : "") + (m.isNext ? " next" : "") + (m.closed ? " closed" : "") + '" data-file="' + esc(f.id) + '" aria-label="' + esc(m.label) + '">' +
      '<span class="fl-no"><b>' + numOf(f) + '</b></span><span class="fl-t">' + txt(f.title) + "</span>" +
      '<span class="fl-r">' + (m.flag || m.solo || mk ? '<span class="fl-top">' + (m.solo ? RIBBON_SVG : "") + (m.flag ? '<span class="fl-flag">' + m.flag + "</span>" : (mk ? '<span class="fl-mark">' + mk.got + "/" + mk.of + "</span>" : "")) + "</span>" : "") + starsHtml(m.s) + "</span></button></li>";
  }
  /* the files of a chapter outside its cases, group by group, each group under its heading (more: the chapter
     has a case, so its other case files are "More case files") */
  function groupsHtml(list, more, nf, first, done, left) {
    var h = "";
    GROUPS.forEach(function (g) {
      var fs = list.filter(function (f) { return fileGroup(f) === g; });
      if (!fs.length) { return; }
      var w = sectionWords(g, fs, more);
      h += '<h4 class="cb-sec">' + esc(w.name) + (w.sub ? " <small>" + esc(w.sub) + "</small>" : "") + '</h4><ul class="fl-list">';
      fs.forEach(function (f) { h += rowHtml(f, nf, first, done, left); });
      h += "</ul>";
    });
    return h;
  }
  /* The folder of a file on the case screen (2.3), as in 2.2: its tab, its title, its blurb, its stars and its
     stamp. (The casebook has had rows since 2.13: rowHtml.) */
  function folderHtml(f, nf, first, done, left, kind) {
    var m = fileMarks(f, nf, first, done, left, kind), s = m.s, solo = m.solo, isPaused = m.isPaused, isNext = m.isNext, closed = m.closed, flag = m.flag, stampTxt = m.stampTxt, label = m.label;
    var go = isPaused ? "Resume" : (s ? "Replay" : "Open");
    return '<li><button type="button" class="folder' + (isNext ? " next" : "") + (closed ? " closed" : "") + '" data-file="' + esc(f.id) + '" aria-label="' + esc(label) + '">' +
      /* (the tab's chapter gives way to the bookmark ribbon on a narrow folder) */
      '<span class="f-tab"><span class="f-ch">Ch. ' + fileChapter(f) + " · </span>File " + numOf(f) + '</span><span class="f-title">' + txt(f.title) + '</span><span class="f-blurb">' + txt(f.blurb) + "</span>" +
      '<span class="f-foot">' + starsHtml(s) + (closed && !isNext ? '<span class="f-stamp">' + esc(stampTxt) + "</span>" : '<span class="f-go">' + go + "</span>") + "</span>" +
      (solo ? '<svg class="f-ribbon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-ribbon"></use></svg>' : "") +
      (flag ? '<span class="f-flag">' + flag + "</span>" : "") + "</button></li>";
  }
  /* (2.4) The offer to move up a grade: on the casebook of the last chapter of the player's grade (8, 17, 27),
     once every file of it is solved (2 stars or more), he says so, and a button offers the next grade
     (LatinPlayers.nextGrade). It asks first, on the page: "Not yet" has the focus, and Esc is "Not yet"; "Yes,
     move up" writes the next grade and its first chapter, and the casebook of that chapter opens with his
     welcome (lines.arrive.up). The stars, ribbons, rank and rogues are kept by the player's id: nothing of them
     changes. In the last grade (9th) there is no offer, only his line (lines.moveUp.last). The words are
     courses.js's (lines.moveUp). */
  var upAsk = false;   /* the question of the offer is on show */
  function upOffer() {
    var gi = player && typeof LP.gradeInfo === "function" ? LP.gradeInfo(player.grade) : null;
    if (!gi || player.chapter !== +gi.last || !FILES.length || BOOK.failed.length) { return null; }
    /* (nor while files of this casebook did not come, a chapter's add-on or a drill: what is here may all be
       solved while a file that is missing is not) */
    if (BOOK.short) { return null; }
    if (!FILES.every(function (f) { return (save.stars[f.id] || 0) >= 2; })) { return null; }
    var ng = typeof LP.nextGrade === "function" ? LP.nextGrade(player) : null;
    return { next: ng && canPlay(+ng.grade) && +ng.first >= 1 ? ng : null, course: BOOK.course && BOOK.course.course ? BOOK.course.course : String(gi.course || "") };
  }
  function upWords(up) { return { name: esc(player.name), course: esc(up.course), grade: up.next ? ordinal(+up.next.grade) : "" }; }
  function upLine(up) {
    var M = CL.moveUp || {}, src = up.next ? M.say : M.last, s = Array.isArray(src) ? src[0] : src;
    return s ? fill(s, upWords(up)) : "";
  }
  function upHtml(up) {
    var M = CL.moveUp || {}, w = upWords(up);
    if (upAsk) {
      return '<div class="mv-up" role="group" aria-labelledby="mvAsk"><p class="mv-ask" id="mvAsk">' + fill(M.ask || "Move {name} up to {grade} grade? Every star stays.", w) + '</p><div class="mv-row">' +
        '<button type="button" class="btn primary sm" data-action="up-no">' + esc(M.no || "Not yet") + "</button>" +
        '<button type="button" class="btn ghost sm" data-action="up-yes">' + esc(M.yes || "Yes, move up") + "</button></div></div>";
    }
    return '<div class="mv-up"><button type="button" class="btn ghost sm" data-action="up-ask">' + fill(M.button || "Move up to {grade} grade", w) + "</button></div>";
  }
  /* the question, or the button again (Not yet, Esc), in the box's place; the focus on "Not yet", or back on the button */
  function upShow(asking, from) {
    var up = player ? upOffer() : null, box = from && from.closest ? from.closest(".mv-up") : null;
    box = box || desk.querySelector(".v-home .mv-up");
    upAsk = !!asking && !!(up && up.next);
    if (!up || !up.next || !box) { home(); return; }
    var tmp = document.createElement("div");
    tmp.innerHTML = upHtml(up);
    var nb = tmp.firstChild;
    box.parentNode.replaceChild(nb, box);
    var f = nb.querySelector(upAsk ? '[data-action="up-no"]' : '[data-action="up-ask"]');
    try { if (f) { f.focus({ preventScroll: true }); } } catch (e) { /* ignore */ }
    /* the question is taller than the button it takes the place of: where its answers would lie below the
       screen's edge, the page moves up by just that much (stylesheet: the room .mv-up keeps around itself).
       A browser that does not know the options of scrollIntoView leaves the page where it is. */
    if (upAsk && "scrollBehavior" in document.documentElement.style) { try { nb.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e2) { /* ignore */ } }
  }
  function upYes() {
    var up = player ? upOffer() : null;
    upAsk = false;
    if (!up || !up.next) { home(); return; }
    lead = "up";
    var p = LP.update(player.id, { grade: +up.next.grade, chapter: +up.next.first });
    /* (the change reaches onPlayers at once, which opens the casebook of the new chapter; should it not have
       done so, it opens here) */
    if (!p) { lead = ""; choosePlayers(); return; }
    if (player && player.id === p.id && (player.grade !== p.grade || player.chapter !== p.chapter) && !busy) { startPlayer(p, true); }
  }
  /* (2.6) his line, once for each player who has played before: the "Every verb" file of the class's chapter (or of
     the last chapter before it that has one) is new. Not to a player who has won stars in an "Every verb" file,
     nor (2.6.1) to one whose first visit to the casebook came after it (home sets the flag on that visit). */
  function newVerbLine() {
    var H = CL.home || {}, s = Array.isArray(H.verbs) ? H.verbs[0] : H.verbs, f = null;
    if (!s || !player || !BOOK.verbs || hasFlag("news:verbs")) { return ""; }
    if (FILES.some(function (x) { return x.verbDrill && save.stars[x.id]; })) { return ""; }
    FILES.forEach(function (x) { if (x.verbDrill && fileChapter(x) === BOOK.verbs) { f = x; } });
    if (!f) { return ""; }
    setFlag("news:verbs");
    persist();
    return fill(s, { chapter: BOOK.verbs });
  }
  /* his line on a casebook of "Every noun" files alone: the case files of its course are on their way */
  function soonLine() {
    var H = CL.home || {}, s = Array.isArray(H.soon) ? H.soon[0] : H.soon;
    return s && BOOK.course && BOOK.course.course ? fill(s, { course: esc(BOOK.course.course) }) : "";
  }
  /* (2.4) chapters after the player's in the book: on its last one, 40, there are none, and the line under the rank
     does not send the player on to "the chapters to come" */
  function chaptersToCome() { return !player || typeof LP.courseOf !== "function" || !!LP.courseOf(+player.chapter + 1); }
  function chapterList(list) { return (list.length > 1 ? "chapters " : "chapter ") + list.slice(0, -1).join(", ") + (list.length > 1 ? " and " : "") + list[list.length - 1]; }
  function home() {
    if (!player) { choosePlayers(); return; }
    /* (the grade or the chapter changed in another tab: the casebook opens again first) */
    if (stale && !busy) { var moved = LP.get(player.id); if (moved) { startPlayer(moved, true); return; } }
    B = null; T = null;
    syncLogo();
    var v = el("div", "view v-home"), h = "", any = FILES.length > 0;
    var total = totalStars(), max = maxStars(), won = allStars(), rank = rankFor(won), nf = any ? nextFile() : null, done = any && total >= max;
    var first = !hasProgress(), left = ribbonsLeft();
    /* (2.4) the offer to move up a grade; its question stays on show while the home is drawn again */
    if (view !== "home") { upAsk = false; }
    var up = any ? upOffer() : null;
    if (!up || !up.next) { upAsk = false; }
    /* (2.3) a casebook with cases: the Inspector's suggestion (CaseLogic.suggest) gives the main button
       and the flag: a round on hold, a knock that is due, the next lead of the first open case, a ribbon to win */
    var cs = any && casesOn(), sug = null, knockC = null, ownLead = null;
    if (cs) {
      try { sug = CASES.suggest(CB.plan, save, paused); } catch (e) { sug = null; }
      if (sug && sug.kind === "knock") { knockC = caseById(sug["case"]); nf = null; }
      /* (2.6: a ribbon to win is a file without a star of the class's own chapter first, then book order) */
      else if (sug && sug.kind === "ribbon" && ownFirst() && shownFile(ownFirst())) { nf = ownFirst(); }
      /* (2.6.1) a class whose own chapter has no case of its own (chapters 4 and 5, say) goes to that chapter's
         first file without a star before an open case's next lead: the class works on its own chapter first.
         A chapter with a case of its own keeps the case's order, and once every file of the class's chapter
         has a star the lead comes back. A round on hold and a knock that is due keep their place before it. */
      else if (sug && sug.kind === "lead" && ownFirst() && shownFile(ownFirst()) && !ownCase()) { nf = ownFirst(); ownLead = nf; }
      else if (sug && sug.file && fileById(sug.file)) { nf = fileById(sug.file); }
      else if (nf && !shownFile(nf)) { nf = null; FILES.forEach(function (f) { if (shownFile(f)) { nf = f; } }); }
    }
    /* (2.13) the way to the next rank is a thin bar on the rank's card: the stars won of the stretch from the
       player's rank to the next one (rankWay; the row of stars keeps its place in the gold box of a promotion) */
    var toNext = rank.next ? rank.next.min - won : 0, way = rankWay(won);
    /* (the line under the rank: the stars to the next rank; with every star of the casebook won, the no-clue
       ribbons still to win come first, as they are what can be won now; with every ribbon won as well, the line
       says where the next stars come from: "9 more stars to Chief Inspector in the chapters to come", but on the
       book's last chapter, 40, where none come (2.4); at the top rank, the ribbons) */
    var ribbonsLine = left === 1 ? "One no-clue ribbon still to win." : left + " no-clue ribbons still to win.";
    var nextLine = rank.next ? (done && left ? ribbonsLine : toNext + (toNext === 1 ? " more star" : " more stars") + " to " + esc(rank.next.title) + (done && chaptersToCome() ? " in the chapters to come" : "")) : (left ? "Top rank. " + ribbonsLine : "Top rank. Every file solved without a clue.");
    /* (on the games site "Switch player" and "Change" lead to the home page, where the players are chosen) */
    h += '<h1 class="sr">Case Detective</h1><div class="cb-head"><p class="cb-who">' + LP.badge(player, "sm") + '<span class="cb-name">' + esc(whose(player.name)) + " case files</span>" +
      (atHome ? '<a class="tlink cb-switch" href="' + esc(homeUrl("players")) + '" data-home="players">Switch player</a></p>' : '<button type="button" class="tlink cb-switch" data-action="players">Switch player</button></p>') +
      '<p class="cb-class"><span class="cb-line">' + esc(LP.gradeLine(player, true)) + "</span>" +
      (atHome ? '<a class="tlink cb-change" href="' + esc(homeUrl("chapter")) + '" data-home="chapter">' : '<button type="button" class="tlink cb-change" data-action="chapter">') +
      'Change<span class="sr"> your chapter</span>' + (atHome ? "</a>" : "</button>") + "</p></div>";
    /* (2.22) the chapters as a list: "chapters 18, 19 and 20" (with chapter 19's unit an 8th grader's casebook can miss
       three; joined with " and " alone it read "chapters 18 and 19 and 20"); two stay "chapters 1 and 3", one "chapter 3" */
    /* A chapter whose unit did not come has no files here; one that lacks an add-on has some of its files; and
       where only a drill, a chart file or the rogues' pictures did not come, the line names no chapter. One
       paragraph, with the way out said once. */
    var gone = [];
    if (BOOK.failed.length) { gone.push("The case files of " + chapterList(BOOK.failed) + " could not be opened."); }
    if (BOOK.partial.length) { gone.push("Some case files of " + chapterList(BOOK.partial) + " could not be opened."); }
    if (!gone.length && BOOK.lost) { gone.push("Some parts of this casebook could not be opened."); }
    /* (courses.js did not come: this page knows one grade and one chapter, whatever the player's own are) */
    if (C.fallback) { gone.push("The list of chapters could not be opened."); }
    if (gone.length) { h += '<p class="cb-fail" role="status">' + gone.join(" ") + " Reload the page to try again.</p>"; }
    /* (the save: a later version's, which this page cannot read; or a write that failed) */
    if (saveNewer) { h += '<p class="cb-fail" role="status">This page is older than your saved stars, so it cannot show them. Reload the page.</p>'; }
    else if (unsaved) { h += '<p class="cb-fail" role="status">Your stars are not being saved: this browser\u2019s storage is full or switched off.</p>'; }
    /* (2.13) The main button comes first on the casebook, under the class line: on a phone it is the first thing
       on the page, and from 900 px wide it stays at the foot of the window (game.css: .cs-stick), as on the case
       screen. */
    var target = any ? (paused ? paused.file : nf) : null;
    if (knockC && !paused) {
      h += '<div class="dock cs-stick"><button type="button" class="btn primary" data-primary data-knock="' + esc(knockC.id) + '"><span>' + esc(LC.ui.knock) + "<small>" + txt(villain(knockC).caseTitle) + "</small></span>" + icon("next") + "</button></div>";
    } else if (target) {
      var verb = paused ? "Resume" : (first ? "Open" : (done ? "Replay" : "Continue:"));
      h += '<div class="dock cs-stick"><button type="button" class="btn primary" data-primary data-open="' + esc(target.id) + '"><span>' + verb + " " + esc(fileName(target)) + "<small>" + txt(target.title) + "</small></span>" + icon("next") + "</button></div>";
    }
    /* (2.13) the rank and the Rogues' Gallery share one row, a card each (a casebook with no cases: the rank's
       card alone). The count of the casebook's stars is still there for a screen reader. */
    if (any) {
      h += '<div class="rank-line' + (cs ? "" : " one") + '"><section class="rank" aria-label="Your rank">' + '<svg class="rank-badge" viewBox="0 0 48 52" aria-hidden="true" focusable="false"><use href="#i-badge"></use></svg>' +
        '<div class="rank-txt"><b class="rank-title">' + esc(rank.title) + '</b><span class="rank-next">' + nextLine + "</span>" +
        '<span class="rank-bar" aria-hidden="true"><i style="width:' + Math.round(100 * way.lit / Math.max(1, way.n)) + '%"></i></span></div>' +
        '<div class="rank-count sr" role="img" aria-label="' + total + " of " + max + ' stars"><b>' + total + "</b><span>/" + max + "</span></div></section>" +
        (cs ? galleryStripHtml() : "") + "</div>";
    }
    if (up && up.next) { h += upHtml(up); }
    h += '<h2 class="sr">Case files</h2>';
    /* the files chapter by chapter: the class's own chapter first, then the earlier chapters of the course,
       the most recent first (chapter 5: 5, 4, 3, 2). (2.13) The class's chapter is open and the others are
       folded, a line each; the main button still opens the next file in book order. */
    var groups = BOOK.units.filter(function (u) { return FILES.some(function (f) { return fileChapter(f) === u.chapter; }); })
      .sort(function (a, b) { return (b.chapter === player.chapter) - (a.chapter === player.chapter) || b.chapter - a.chapter; });
    var classGroup = null;
    groups.forEach(function (u) { if (u.chapter === player.chapter) { classGroup = u; } });
    var classUnit = !!classGroup;
    /* (the chapter that is open when the casebook opens: the class's own, or the first of the list) */
    var openCh = classUnit ? player.chapter : (groups.length ? groups[0].chapter : 0);
    /* The class's chapter has no case files yet: a note says so. With the noun drill the chapter still has
       its "Every noun" file, and the note names it. A course with no case files at all yet (a class still on
       an earlier chapter, one of Latin IB) has the drill files alone, and the note says that. (A chapter whose
       files could not be opened has files: the line above says so. So has a course whose unit files could not
       be opened: its "Every noun" files alone are no sign that it has no case files.) */
    var drillOnly = any && !FILES.some(function (f) { return !f.nounDrill && !f.verbDrill; });
    if (!BOOK.ahead && any && BOOK.failed.indexOf(player.chapter) < 0) {
      if (drillOnly && !BOOK.failed.length && !BOOK.locked.length && BOOK.course && BOOK.course.course) {
        h += '<p class="ch-note cb-none">' + esc(BOOK.course.course) + " has no case files yet. For now, each of its chapters has an “" + txt(FILES[0].title) + "” file.</p>";
      }
      else if (!classUnit) { h += '<p class="ch-note cb-none">Chapter ' + player.chapter + " has no case files yet. These are the chapters before it.</p>"; }
      else if (classGroup.drill) {
        /* (2.6) "only its “Every noun” file", or with "Every verb" beside it: "only its practice files so far: ..." */
        /* (American style: the period of the sentence goes inside the closing quote) */
        var dn = classGroup.files.map(function (f) { return "“" + txt(f.title) + "”"; });
        h += '<p class="ch-note cb-none">Chapter ' + player.chapter + (dn.length > 1 ? " has only its practice files so far: " + dn.slice(0, -1).join(", ") + " and " + dn[dn.length - 1].replace(/”$/, ".”") : " has only its " + dn[0] + " file so far.") +
          (groups.length > 1 ? " The other files are from the chapters before it." : "") + "</p>";
      }
    }
    /* (the chapters stand in a list of their own, closer together than the casebook's other parts) */
    if (groups.length) { h += '<div class="cb-list">'; }
    groups.forEach(function (u) {
      var list = FILES.filter(function (f) { return fileChapter(f) === u.chapter; }), x = cs ? planChapter(u.chapter) : null;
      var withCases = !!(x && x.cases.some(shownCase)), open = u.chapter === (FOLD === null ? openCh : FOLD);
      h += '<section class="cb-ch' + (u.chapter === player.chapter ? " here" : "") + (open ? " open" : "") + (withCases ? " has-cases" : "") + '" aria-labelledby="ch-' + u.chapter + '">' + chapterHead(u, list, open) +
        '<div class="cb-body" id="chb-' + u.chapter + '"' + (open ? "" : " hidden") + ">" +
        (BOOK.ahead === u.chapter ? '<p class="ch-note">Your class meets this in chapter ' + u.chapter + ".</p>" : "");
      /* (2.3) a chapter with cases: each case's header and its leads, then the chapter's other files; (2.13) a
         chapter with none: its files group by group */
      h += (withCases ? chapterCasesHtml(x, nf, first, done, left, "lead") : groupsHtml(list, false, nf, first, done, left)) + "</div></section>";
    });
    if (groups.length) { h += "</div>"; }
    if (BOOK.locked.length) {
      h += '<section class="cb-locked" aria-labelledby="ch-later"><h3 class="ch-h" id="ch-later"><b>Later chapters</b></h3><ul class="lk-list">';
      BOOK.locked.forEach(function (e) {
        var short = chapterInfo(e.chapter).short;
        h += '<li class="lk">' + icon("files", "ic lk-ic") + "<b>Chapter " + e.chapter + "</b> · " + (short ? '<span class="lk-t">' + rich(short) + "</span> · " : "") + '<span class="lk-n">Opens at chapter ' + e.chapter + " (change your chapter at the top)</span></li>";
      });
      h += "</ul></section>";
    }
    /* the foot: the way to the other games (on the games site only) and the reset, with the sources page
       between them in the same row. Where the players are chosen on the home page, this is the link for
       parents that "Who's on the case?" has elsewhere (the same page): in one row, the casebook still fits a
       laptop screen of 768 px. */
    var site = siteHome();
    h += '<div class="home-end"><p class="home-foot">' + (site ? '<a class="tlink" href="' + site + '">More language games</a>' : "<span></span>") +
      (any ? '<button type="button" class="tlink" data-action="reset">Reset progress</button>' : "<span></span>") + "</p>" +
      '<p class="home-src"><a class="tlink" href="sources.html#from-game" target="_blank" rel="noopener">Sources for parents</a></p></div>';
    v.innerHTML = h;
    if (cs) { fillStrips(v); }
    setView("home", v);
    setMid("");

    var lines, moods, caseKind = "", hl = null;
    /* (a casebook of "Every noun" files alone counts them by their name: it has no case files, as its note says) */
    var kindOf = drillOnly ? (FILES.every(function (f) { return f.title === FILES[0].title; }) ? "“" + esc(FILES[0].title) + "” file" : "practice file") : "case file";
    var map = { stars: total, max: max, count: countWord(FILES.length), files: FILES.length === 1 ? kindOf + " is" : kindOf + "s are", theFirst: FILES.length === 1 ? "it" : "the first", nextN: nf ? numOf(nf) : "", nextCh: nf ? fileChapter(nf) : "", nextTitle: nf ? nf.title : "", rank: rank.title };
    if (!any) { var fl = CL.home && CL.home.failed; lines = [fill((Array.isArray(fl) ? fl[0] : fl) || "I cannot open these case files right now. Reload the page to try again.", { chapters: BOOK.failed.join(" and ") })]; moods = ["think"]; }
    else if (cs && (hl = caseHomeLines(sug, first, rank, ownLead))) { lines = hl.lines; moods = hl.moods; caseKind = hl.kind; }
    else if (first) { lines = homeLines("first", map); moods = ["!wave", "point"]; }
    else if (done) { lines = homeLines("done", map); moods = ["!cheer", "proud"]; }
    else { lines = homeLines("back", map); moods = ["!wave", "point"]; }
    /* (2.4) a casebook of "Every noun" files alone (Latin IB, Latin III): their case files are on their way, he
       says before his last line; and on the last chapter of the grade with every file solved, the offer to
       move up (or in the last grade his line alone) comes last */
    if (any && !caseKind && drillOnly && !BOOK.ahead && !BOOK.failed.length && !BOOK.locked.length) {
      var soon = soonLine();
      if (soon) { lines.splice(lines.length - 1, 0, soon); moods.splice(lines.length - 2, 0, "point"); }
    }
    if (up) { var upl = upLine(up); if (upl) { lines.push(upl); moods[lines.length - 1] = up.next ? "proud" : "!cheer"; } }
    /* his first line may come from the way here (the home page, or the stars of 2.1): it takes the place of
       his hello, where the lines begin with one. Otherwise he says hello once, and on later visits to his desk
       he goes straight to what is next. */
    var said = lead ? leadLine(lead) : null;
    lead = "";
    /* (2.3: of the lines of a casebook with cases, the first visit's begin with his hello, and the line of a case
       still open with "Welcome back, detective.", which he says once a visit) */
    if (caseKind === "back" && (said || greeted)) { lines = lines.map(noHello); moods = ["point", "point"]; }
    if (said) {
      var hello = caseKind ? caseKind === "first" : any && !done;
      lines = [said.line].concat(hello ? lines.slice(1) : lines);
      moods = [said.mood].concat(hello ? moods.slice(1) : moods);
    } else if (greeted && lines.length > 1) { lines = lines.slice(-1); moods = moods.slice(-1); }
    /* (2.6) once for each player: a new "Every verb" file, before his last line */
    var nv = any && !first && !done ? newVerbLine() : "";
    /* (2.6.1) a player whose first visit to the casebook is in 2.6 or later has nothing to hear about: the file is
       not new to them. The flag goes with the save at its next write (a first visit alone writes nothing). */
    if (first && BOOK.verbs) { setFlag("news:verbs"); }
    if (nv) { lines.splice(lines.length - 1, 0, nv); moods.splice(lines.length - 2, 0, "point"); }
    greeted = true;
    /* (2.13) what he looks at with his last line: the offer to move up, the case whose knock is due, the row of
       the next file; while that is in a folded chapter, the main button, which names it */
    var nextEl = null;
    [up && up.next ? v.querySelector(".mv-up") : null, v.querySelector(".cs-case.due .cs-head"), v.querySelector(".fl.next"), v.querySelector(".dock .btn.primary")].forEach(function (n) {
      if (!nextEl && n && n.getClientRects().length) { nextEl = n; }
    });
    runSequence(lines, moods, function (n) { if (n === lines.length - 1 && nextEl) { lookAtNode(nextEl, 2000); } });
    reserveStage(lines.map(function (s) { return [{ html: s }]; }), lines.length > 1 ? { dots: [0, lines.length] } : null);
    homeDock();
  }
  /* His first line on the casebook by the way the player came: back from the games' home page (added: a new
     player; chapter: the chapter changed; picked: a player chosen; 2.4, up: the player moved up a grade on the
     casebook), or from the question about the stars of 2.1 (yes, no). The words are courses.js's
     (lines.arrive, lines.claim). A new player he has just met on
     “Who’s on the case?”, where he introduced himself (LatinPlayers.met), has the line “met”: he does not
     introduce himself twice in a row. */
  var claimedN = 0;
  function starsWord(n) { return n + (n === 1 ? " star" : " stars"); }
  function metNow(p) { return !!p && typeof LP.met === "function" && arr((CL.arrive || {}).met).length > 0 && LP.met(p.id); }
  function leadLine(kind) {
    if (kind === "added" && metNow(player)) { kind = "met"; }
    var A = CL.arrive || {}, C = CL.claim || {}, src = kind === "yes" || kind === "no" ? C[kind] : A[kind];
    var s = Array.isArray(src) ? src[0] : src;
    if (!s || !player) { return null; }
    return { line: fill(s, { name: esc(player.name), chapter: player.chapter, grade: ordinal(player.grade), stars: starsWord(claimedN) }), mood: kind === "yes" ? "proud" : (kind === "no" ? "point" : (kind === "up" ? "!cheer" : "!wave")) };
  }

  /* ------------------------------------------------------ the stars of 2.1
     A save of version 2.1 has stars but no player. Where the players are chosen on the games' home page,
     the Inspector asks each player once, before the casebook: were these stars yours? Yes: they join the
     player's progress (the better stars of each file, its ribbon, what was seen) and the old save is gone.
     No: they wait for another player, and this one is not asked again. They are never dropped before
     someone takes them (see persist). */
  function claimFor(p) {
    if (!askOld || !p) { return false; }
    var cur = readSave(), was = progressIn(cur) ? oldIn(cur) : old;
    if (progressIn(cur)) { old = was; asked = was ? askedIn(cur) : []; }
    return !!old && asked.indexOf(p.id) < 0;
  }
  function claim() {
    var n = starsIn(old), words = starsWord(n);
    var v = el("div", "view v-claim");
    v.innerHTML = '<h1 class="sr">Case Detective</h1><section class="claim" aria-labelledby="clH"><h2 class="cl-h" id="clH" tabindex="-1">Stars from before</h2>' +
      '<p class="cl-n" aria-hidden="true">' + icon("star", "ic") + "<b>" + n + "</b></p>" +
      '<p class="cl-t">Before players had names, someone on this device won ' + words + " in Case Detective. Was it you, " + esc(player.name) + "?</p>" +
      '<p class="cl-note">' + (n === 1 ? "If not, the star stays here for the right detective." : "If not, the stars stay here for the right detective.") + "</p>" +
      '<div class="cl-btns"><button type="button" class="btn primary" data-action="claim-yes">Yes, it was me</button><button type="button" class="btn cl-no" data-action="claim-no">No, it wasn\u2019t me</button></div></section>';
    setView("claim", v);
    setMid("");
    if (kb) { try { v.querySelector(".cl-h").focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    var A = leadLine(lead), C = CL.claim || {}, ask = Array.isArray(C.ask) ? C.ask[0] : C.ask;
    lead = "";
    var lines = (A ? [A.line] : []).concat([fill(ask || "Before players had names, someone on this device won {stars} in Case Detective. Was it you, <b>{name}</b>?", { name: esc(player.name), stars: words })]);
    var moods = (A ? [A.mood] : []).concat(["think"]);
    greeted = true;
    runSequence(lines, moods, null);
    reserveStage(lines.map(function (s) { return [{ html: s }]; }), lines.length > 1 ? { dots: [0, lines.length] } : null);
  }
  function claimYes() {
    var cur = readSave(), was = progressIn(cur) ? oldIn(cur) : old;
    if (!player || !was) { home(); return; }
    var mine = progressOf(player.id), k;
    for (k in was.stars) { if (own(was.stars, k) && (mine.stars[k] || 0) < was.stars[k]) { mine.stars[k] = was.stars[k]; } }
    for (k in was.solo) { if (own(was.solo, k) && mine.stars[k] === 3) { mine.solo[k] = true; } }
    for (k in was.seen) { if (own(was.seen, k)) { mine.seen[k] = true; } }
    claimedN = starsIn(was);
    usePlayer(player);
    persist(null);
    lead = "yes";
    home();
  }
  function claimNo() {
    var cur = readSave(), was = progressIn(cur) ? oldIn(cur) : old, who = progressIn(cur) ? askedIn(cur) : asked;
    claimedN = starsIn(was);
    if (player && was) { persist({ old: was, asked: who.indexOf(player.id) < 0 ? who.concat([player.id]) : who }); }
    /* (his line only while the stars are still here: another tab may have just given them away) */
    lead = was ? "no" : "";
    home();
  }

  function goHome() {
    if (!player) { choosePlayers(); return; }
    if (view === "play" && R && !R.done) { paused = R; }
    home();
  }
  function openFile(id) {
    var f = fileById(id);
    if (!f) { return; }
    if (paused && paused.file.id === id) { resumeRound(); return; }
    paused = null;
    briefing(f);
  }

  /* --------------------------------------------------- the games' home page
     On the games site (and on a copy of it, on disk or on this computer: the hosts of onGamesSite) the
     players are chosen on the site's home page, ../index.html, once for every game. There this game does not
     show "Who's on the case?": it opens for the player chosen there (LatinPlayers.current()); with nobody
     chosen it goes to the home page (?play=case-detective#players), which comes back here after the pick
     with #added, #chapter or #picked. The player chip, "Switch player" and "Change" lead there too.
     Where the list of players cannot be stored (a sandboxed frame, a preview: LatinPlayers keeps it in memory
     for the visit) or on another host, the game keeps its own screens for the players, as before. */
  var HOME_PAGE = "../index.html", FOLDER = "case-detective";
  function canStore() {
    try { var k = "latinGames.probe"; window.localStorage.setItem(k, "1"); window.localStorage.removeItem(k); return true; } catch (e) { return false; }
  }
  /* (and only where this page is in its folder of the site, case-detective/: served alone, as a preview of this
     folder is, "../index.html" would be this page itself, and a first visit went round to a blank page) */
  var atHome = onGamesSite(siteHost()) && canStore() && !!siteHome();
  function homeUrl(screen) { return HOME_PAGE + "?play=" + FOLDER + "#" + screen; }
  /* (replace, not push: the home page comes back here the same way, so a round trip leaves one entry for
     the game in the history) */
  function toHomePage(screen) {
    try { window.location.replace(homeUrl(screen || "players")); } catch (e) { atHome = false; app.style.visibility = ""; ui.players(); }
  }
  /* back from the home page: what was done there, for his first line (the hash goes at once: a reload is a
     plain visit) */
  var arrivedAt = now();
  var arrived = (function () {
    var m = null;
    try { m = /^#(added|chapter|picked)$/.exec(window.location.hash || ""); } catch (e) { m = null; }
    if (!m) { return ""; }
    try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e2) { /* ignore */ }
    return m[1];
  })();
  /* the players' screens of this game, or the home page */
  function choosePlayers() { if (atHome) { toHomePage("players"); } else { ui.players(); } }
  /* Back from the home page, where a player was just chosen, and nobody is chosen here: the list reaches a new
     page through the browser's storage, which can come a moment late after the page that wrote it. It is
     waited for (onPlayers). If it does not come (this page was given other storage than the home page, as a
     browser can do with pages on disk), the game plays with its own screens for this visit, rather than send
     the child back and forth. The stars of 2.1 still wait for the question (the list is stored here). */
  var waiting = 0;
  function waitForPick() {
    app.style.visibility = "hidden";
    waiting = setTimeout(function () {
      waiting = 0;
      atHome = false;
      ownChip();
      app.style.visibility = "";
      ui.players();
    }, 2500);
  }
  /* where the game keeps its own screens for the players, the chip is a button that opens them */
  function ownChip() {
    if (!chip || chip.tagName !== "A") { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = chip.className;
    b.id = chip.id;
    b.title = chip.title;
    b.hidden = chip.hidden;
    b.setAttribute("data-action", "players");
    chip.parentNode.replaceChild(b, chip);
    chip = b;
  }

  /* ------------------------------------------------------------ players
     The screens that choose and set up a player are the site's (js/players.js): this game is their host
     where it keeps them (see above). It shows them on the desk, lets the Inspector say their lines, counts
     each player's stars, marks the chapters that have case files, and opens a player's casebook when a
     player is picked. */
  var busy = false;   /* a casebook is being opened (its unit files are loading) */
  var lead = "";      /* his first line on the casebook: how the player came (see leadLine) */
  function startPlayer(p, keepGreeting) {
    if (!p || busy) { return; }
    LP.choose(p.id);
    usePlayer(p);
    stale = false;
    persist();
    paused = null; R = null;
    if (!keepGreeting) { greeted = false; }
    upAsk = false;
    app.style.visibility = "";
    syncLogo();
    busy = true;
    var b = desk.querySelector("[data-primary]"), opened = false;
    if (b) { b.disabled = true; }
    openCasebook(p, function () {
      opened = true;
      busy = false;
      desk.removeAttribute("aria-busy");
      try { desk.inert = false; } catch (e) { /* ignore */ }
      /* (another tab chose someone else meanwhile) */
      var cur = atHome ? LP.current() : null;
      if (atHome && cur && cur.id !== p.id) { startPlayer(cur); return; }
      /* (an error on the way to the casebook is thrown again for the console, and the desk says what to do) */
      var back = held;
      held = null;
      try { if (claimFor(p)) { heldDrop(); claim(); } else { home(); if (reopen(back)) { urlOnce = false; } else { urlCase(); } } }
      catch (e2) { throwLater(e2); noCasebook(); }
      /* (the Notebook's button is back: the sound menu's "About this piece" goes by it) */
      syncMusic();
    });
    if (!opened) { waitForFiles(); }
  }
  /* The files of a casebook are on their way: a first visit, a class that moved up, a slow line. A screen of
     the casebook before it must not stay: its rows would open files of a casebook that is going, and a round
     begun there would be thrown away when the new one opens. So the desk is cleared (the players' own screen
     stays as it is, and nothing on it can be pressed). After a second the Inspector says what the wait is for. */
  function waitForFiles() {
    desk.setAttribute("aria-busy", "true");
    /* (on a first visit no screen is up yet: the Notebook's button waits with the casebook) */
    if (view === "players" || view === "setup") { nbBtn.hidden = true; try { desk.inert = true; } catch (e) { /* ignore */ } }
    else { setView("players", el("div", "view v-wait")); setMid(""); }
    later(function () { if (busy) { sayLine("One moment. I am opening your case files."); } }, 1000);
  }
  /* the casebook could not be shown at all: one line on the desk, in place of an empty page */
  function noCasebook() {
    var w = el("div", "view v-wait", '<p class="cb-fail" role="alert">This casebook could not be opened. Reload the page to try again.</p>');
    try { setView("players", w); setMid(""); } catch (e) { desk.textContent = ""; desk.appendChild(w); }
  }
  /* his lines on those screens: courses.js (with the line of data.js where it has none) */
  function playerLines() {
    var o = {}, k;
    for (k in CL) { if (own(CL, k)) { o[k] = CL[k]; } }
    ["playersFirst", "playersBack"].forEach(function (key) { if (!arr(o[key]).length) { o[key] = [L.homeFirst[0]]; } });
    return o;
  }
  var ui = LP.screens({
    show: function (node, kind) {
      if (kind === "players") { usePlayer(null); paused = null; R = null; B = null; T = null; syncLogo(); }
      else if (kind === "manage") { usePlayer(null); syncLogo(); }
      setView(kind === "setup" ? "setup" : "players", node);
      setMid("");
    },
    say: function (lines, first, o) {
      runSequence(lines, o && o.moods ? o.moods : [first], null);
      reserveStage(lines.map(function (s) { return [{ html: s }]; }), lines.length > 1 ? { dots: [0, lines.length] } : null);
    },
    picked: function (p, how) {
      if (how === "back") { home(); return; }
      /* (the first player of the device: he introduced himself on “Who’s on the case?” a moment ago) */
      if (how === "added" && metNow(p)) { lead = "met"; }
      startPlayer(p, how === "chapter");
    },
    starsOf: function (p) { return cardStars(p.id); },
    /* (every chapter a player of the grade may choose that has case files: since 2.4 those of every course, the
       grade's own, the earlier ones and the later ones) */
    filesIn: function (g) { var o = {}; arr(C.units).forEach(function (u) { if (u && inGrade(+g, +u.chapter)) { o[+u.chapter] = true; } }); return o; },
    sourcesHref: "sources.html#from-game",
    icon: function (name, cls) { return icon(name, cls); },
    confirm: function (words, done) { openConfirm("remove", removeWords(words), done); },
    tap: function () { Sfx.play("tap"); },
    lines: playerLines()
  });
  /* A change to the list of players or to the switches of the device, made on this page or in another tab:
     the switches follow; the progress of a removed player goes; a player on the case who was removed
     elsewhere is gone from here too, and one whose grade or chapter changed gets the casebook again.
     Where the players are chosen on the home page, this page follows the choice made in another tab: with
     nobody chosen any more it goes to the home page; with someone else chosen it opens their casebook. */
  function onPlayers(ev) {
    /* (what another tab wrote of the progress since this page last looked is taken first: a page that was frozen
       heard of nothing, and whatever follows here may save this page's copy, which must not go over a "Reset
       progress" made elsewhere) */
    if (storeChanged()) { onProgress(); }
    var st = LP.settings();
    if (st.sound !== save.sound) { save.sound = st.sound; try { Sfx.setMuted(!save.sound); } catch (e) { /* ignore */ } tidySave(); syncSound(); }
    if (st.music !== save.music) { save.music = st.music; if (MUSIC) { try { MUSIC.setEnabled(save.music); } catch (e2) { /* ignore */ } } syncMusic(); }
    prune();
    if (atHome && waiting) {
      var picked = LP.current();
      if (picked) { clearTimeout(waiting); waiting = 0; lead = arrived; startPlayer(picked); }
      return;
    }
    if (atHome && ev && ev.remote && !busy) {
      var cur = LP.current();
      if (!cur || !player || cur.id !== player.id) {
        if (cfOpen) { closeConfirm(); }
        if (nbOpen) { closeNotebook(); }
        /* (just back from the home page, this page read the list a moment before the choice made there: the
           player chosen there gets the first line meant for them) */
        if (cur) { if (arrived && now() - arrivedAt < 4000) { lead = arrived; } startPlayer(cur); }
        else { app.style.visibility = "hidden"; toHomePage("players"); }
        return;
      }
    }
    if (!player) { return; }
    var p = LP.get(player.id);
    if (!p) {
      if (cfOpen) { closeConfirm(); }
      if (nbOpen) { closeNotebook(); }
      choosePlayers();
      return;
    }
    if (p.grade !== player.grade || p.chapter !== player.chapter) {
      stale = true;
      if (view === "home" && !busy) { startPlayer(p, true); }
      return;
    }
    if (p.name !== player.name || p.color !== player.color) {
      player.name = p.name;
      player.color = p.color;
      syncChip();
      if (view === "home" && !busy) { home(); }
    }
  }
  /* another tab wrote this game's progress: the other players' stars as it has them (the stars on their cards),
     and the player on the case as it is stored now. On the games site every tab follows the player chosen
     last, so another tab may play the same player: a star won there counts here too (and stays: see persist),
     and a "Reset progress" made there holds here as well. A casebook on show counts them again. */
  function progKey(p) {
    return ["stars", "solo", "seen"].map(function (n) { return Object.keys(p[n]).sort().map(function (k) { return k + "=" + p[n][k]; }).join(","); })
      /* (chapter tests: the best marks, and which tests are in progress: what the casebook shows of them) */
      .concat(["marks", "papers"].map(function (n) { var o = p[n] || {}; return Object.keys(o).sort().map(function (k) { return k + (n === "marks" ? "=" + o[k].got : ""); }).join(","); })).join("|");
  }
  function onProgress(heard) {
    /* (an answer of a chapter test waits to be written: for that moment this page is ahead of the store, and only
       what another tab is heard to write is taken) */
    if (testLate && !heard) { return; }
    var o = readSave(), pr = progressIn(o);
    /* (while this page cannot write, what it has is ahead of the store: the store does not replace it) */
    if (!pr || unsaved) { return; }
    LP.list().forEach(function (p) { if (!(player && player.id === p.id) && own(pr, p.id)) { prog[p.id] = cleanProgress(pr[p.id]); } });
    if (player && view !== "claim" && own(pr, player.id)) {
      var had = progKey(progressOf(player.id));
      prog[player.id] = cleanProgress(pr[player.id]);
      usePlayer(player);
      if (progKey(prog[player.id]) !== had && view === "home" && !busy && !cfOpen && !nbOpen) { home(); }
      else if (progKey(prog[player.id]) !== had && view === "case" && CV && !CV.opening && !busy && !cfOpen && !nbOpen) { showCase(CV.c.id); }
    }
    /* the stars of 2.1 were settled in another tab while this one asks about them: the player's progress as it
       is stored now (with those stars, if this player took them there), and the casebook */
    if (view === "claim" && player && (!oldIn(o) || askedIn(o).indexOf(player.id) >= 0)) {
      if (own(pr, player.id)) { prog[player.id] = cleanProgress(pr[player.id]); usePlayer(player); }
      home();
    }
  }
  /* ?grade=G[&chapter=N] goes straight to a player's case files (tests, links): the first player of grade
     G (the chapter set to N, if given), or a new player "Player" of grade G when there is none. A grade
     that cannot be played, or a chapter that is not one of the book's (1 to 40: ?grade=8&chapter=5 is an 8th
     grader whose class is still on chapter 5, ?grade=6&chapter=20 a 6th grader on chapter 20 of Latin II), is
     left out. */
  function urlParams() {
    var out = {};
    String(location.search || "").replace(/^\?/, "").split("&").forEach(function (kv) {
      if (!kv) { return; }
      var i = kv.indexOf("="), k = i < 0 ? kv : kv.slice(0, i), val = i < 0 ? "" : kv.slice(i + 1);
      try { k = decodeURIComponent(k); val = decodeURIComponent(val.replace(/\+/g, " ")); } catch (e) { return; }
      if (k && !own(out, k)) { out[k] = val; }
    });
    return out;
  }
  var URLQ = urlParams();
  /* (a link that names a grade starts the game as before: the stars of 2.1 become "Player 1" there too) */
  var linked = own(URLQ, "grade") && canPlay(+URLQ.grade);
  var askOld = atHome && !linked;
  function playerFromUrl() {
    var g = +URLQ.grade, ch = +URLQ.chapter, p = null;
    if (!own(URLQ, "grade") || !canPlay(g)) { return null; }
    /* (the first one added: ids are numbered in that order) */
    LP.list().sort(function (a, b) { return +a.id.slice(1) - +b.id.slice(1); }).some(function (x) { if (x.grade === g) { p = x; return true; } return false; });
    if (!p) { return LP.add({ name: "Player", grade: g, chapter: inGrade(g, ch) ? ch : monthChapter(g) }); }
    if (own(URLQ, "chapter") && inGrade(g, ch) && p.chapter !== ch) { p = LP.update(p.id, { chapter: ch }) || p; }
    return p;
  }

  /* ----------------------------------------------------------- briefing */
  /* A plain line may name a Latin word of the word list ("Also after sine."): it is printed as Latin,
     like everywhere else. Only a whole word that is a headword of the list of the file's own chapter,
     letter for letter, and never one that is also a short English word ("in", "is"). */
  var LATIN = null, NOT_LATIN = { a: 1, an: 1, at: 1, "do": 1, "in": 1, is: 1, it: 1, me: 1, no: 1, us: 1 };
  function latinText(s, file) {
    var u = fileUnit(file), ch = u ? u.chapter : 0;
    if (!LATIN) { LATIN = {}; }
    if (!LATIN[ch]) {
      var map = LATIN[ch] = {}, wl = u ? u.wordList : D.wordList;
      arr(wl && wl.groups).forEach(function (g) {
        arr(g && g.items).forEach(function (it) {
          /* the headword, and the second form of an entry that has two ("ā / ab (+abl.)": ab too). A word of
             one letter counts only with its macron (ā, ē; never the English "a"). */
          String(it && it.la).split(/[,(]/)[0].split("/").forEach(function (alt) {
            var w = alt.replace(/^\s+/, "").split(/\s/)[0];
            if (w && (w.length > 1 || /[^\x00-\x7f]/.test(w)) && !own(NOT_LATIN, w.toLowerCase())) { map[w] = true; }
          });
        });
      });
    }
    var latin = LATIN[ch];
    /* (never the letters of an ending: "-ā") */
    return keep(String(s === undefined || s === null ? "" : s).split(/([A-Za-zÀ-ſ]+)/).map(function (part, i, all) {
      return i % 2 && latin[part] === true && !/-$/.test(all[i - 1]) ? '<i lang="la">' + esc(part) + "</i>" : esc(part);
    }).join(""));
  }
  /* the chart of a file: the one a beat names (show: "chart", chart: id), or its chapter's first chart */
  function chartOfFile(f, id) {
    var i, u = fileUnit(f), want = id || (u && u.charts.length ? u.charts[0].id : "");
    for (i = 0; i < CHARTS.length; i++) { if (CHARTS[i].id === want) { return CHARTS[i]; } }
    return CHARTS[0] || null;
  }
  /* The word the three suspects share (file 3) is the file's own: the Latin word of the beat that lays
     the recap on the desk. (The chart's noun is the book's model noun, which is another word.) */
  function suspectWord(file) {
    var w = "", ch = chartOfFile(file);
    (file.briefing || []).forEach(function (b) {
      var m = !w && b.show === "recap" ? /<i>([^<]+)<\/i>/.exec(String(b.say || "")) : null;
      if (m) { w = m[1]; }
    });
    if (!w && ch && ch.sneaky) { w = splitForm(ch.models[0].forms.nom[0])[0] + ch.sneaky; }
    return w.charAt(0).toLowerCase() + w.slice(1);
  }
  /* the round picture of a case: a case has its own, a job the one of the case it belongs to */
  function keyPic(k) { var pk = caseOfKey(k); return pk ? pic("c-" + pk, "c-pic") : ""; }
  function recapHtml(file) {
    var rc = file.recap, h = "";
    if (!rc || !rc.items) { return ""; }
    if (rc.kind === "questions") {
      /* (a name of more than one word, "Ablative of place from which", makes the list "long": every chip of it
         has the same width and its name may wrap) */
      var long = rc.items.some(function (it) { var c = keyInfo(it.k); return /\s/.test(String(c ? c.name : it.k)); });
      h += '<h2 class="rc-h">The detective questions</h2><ul class="rc-list' + (long ? " long" : "") + '">';
      rc.items.forEach(function (it) {
        var c = keyInfo(it.k);
        h += '<li class="c-' + esc(it.k) + '">' + (c ? keyPic(it.k) : "") + '<span class="chip c-' + esc(it.k) + '">' + esc(c ? c.name : it.k) + "</span><span>" + latinText(it.text, file) + "</span></li>";
      });
      h += "</ul>";
    } else if (rc.kind === "endings") {
      /* More than two fingerprints (the "Every noun" file has one for each declension met) lie in short rows,
         one under the other. What every row would say again is said once: the case and number beside the
         heading, the hook under the rows. */
      /* (2.29) a long fingerprint lies in a row too, however few there are: of two cards side by side each holds
         eight letters at most on a small phone (chapter 26's two new verbs: praeposuī, praepositum) */
      var first = rc.items[0], rows = rc.items.length > 2 || rc.items.some(function (it) { return String(it.ending).length > 8; });
      var oneChip = rows && rc.items.every(function (it) { return it.k === first.k && it.number === first.number; });
      var oneHook = rows && !!first.hook && rc.items.every(function (it) { return it.hook === first.hook; });
      var chipOf = function (it) { var c = keyInfo(it.k); return '<span class="chip c-' + esc(it.k) + '">' + esc((c ? c.name : it.k) + " " + it.number) + "</span>"; };
      h += '<h2 class="rc-h' + (oneChip ? " rc-hc" : "") + '">' + countWord(rc.items.length) + (rc.items.length === 1 ? " fingerprint" : " fingerprints") + (oneChip ? " " + chipOf(first) : "") +
        '</h2><div class="rc-ends' + (rows ? " rows" : "") + '">';
      rc.items.forEach(function (it) {
        h += '<div class="end-card c-' + esc(it.k) + '"><span class="end-big' + (String(it.ending).length > 22 ? " long" : "") + '" lang="la">' + esc(it.ending) + "</span>" + (oneChip ? "" : chipOf(it)) +
          '<span class="end-ex"><i lang="la">' + esc(it.example) + "</i>" + txt(it.meaning) + "</span>" + (oneHook ? "" : '<span class="end-hook">' + txt(it.hook) + "</span>") + "</div>";
      });
      h += "</div>" + (oneHook ? '<p class="rc-all">' + txt(first.hook) + "</p>" : "");
    } else if (rc.kind === "signs") {
      /* (2.6) the "Every verb" file: the tense signs of its chapter (chapter 5: -bā- and -bi-), each with its tense,
         an example and its endings; a tense with no sign (the present, the present of sum) has none on its card,
         and the heading names the tense (2.6.1: its Latin in italics, "The present of <i>sum</i>") */
      /* (2.7) chapter 6: the recap has a heading of its own ("Two new tenses of sum") and its cards a stem in place
         of a sign (er-); where there is more than one card, each names its tense */
      /* (2.8) chapter 1's Sounds and Letters uses this recap for its sounds: a card with no endings has no endings
         line, so that it takes no room on the card; and a recap of five cards or more is "many" (where the briefing's
         recap closes ranks on a short phone, each card stands its sign beside its first line: css1-main.css) */
      var signed = rc.items.filter(function (it) { return it && it.sign; }).length, named = signed || rc.items.length > 1;
      h += '<h2 class="rc-h">' + (typeof rc.heading === "string" && rc.heading ? rich(rc.heading) : signed ? countWord(signed) + (signed === 1 ? " tense sign" : " tense signs") : "The " + rich(rc.items[0].tense)) + '</h2><div class="rc-signs' + (rc.items.length > 4 ? " many" : "") + '">';
      rc.items.forEach(function (it) {
        var big = it.sign || (typeof it.stem === "string" ? it.stem : "");
        h += '<div class="sg-card">' + (big ? '<span class="sg-big nw" lang="la">' + esc(big) + "</span>" : "") + (named ? '<span class="sg-t">' + rich(upFirst(it.tense)) + "</span>" : "") +
          '<span class="sg-ex"><i lang="la">' + esc(it.example) + "</i>, “" + txt(it.meaning) + "”</span>" + (txt(it.endings) ? '<span class="sg-end" lang="la">' + txt(it.endings) + "</span>" : "") + "</div>";
      });
      h += "</div>";
    } else {
      h += '<h2 class="rc-h"><i lang="la">' + esc(suspectWord(file)) + "</i>: " + countWord(rc.items.length).toLowerCase() + (rc.items.length === 1 ? " suspect" : " suspects") + "</h2>" + '<div class="sus-row">';
      rc.items.forEach(function (it) {
        h += '<div class="sus c-' + esc(it.k) + '">' + portraitFor(it) + "<b>" + esc(it.label) + "</b><span>" + txt(it.meaning) + "</span><small>" + txt(it.text) + "</small></div>";
      });
      h += "</div>";
    }
    return h;
  }
  /* A briefing may teach with cards (file 1): the chart first (request 6), then one mini lesson per case,
     all of one build (request 5), and the recap at the end. The cards lie on one spot of the desk. */
  function chartCardHtml(file, id) {
    /* (2.6) a beat { show: "chart", chart: "<id>" } may name one of the Notebook's charts of verbs and adjectives
       (js/charts-cd.js: c01-present, c04-sum, c05-imperfect, ...): the card shows it as the Notebook does, without
       Test yourself */
    var rc = rowChartById(id);
    if (rc) {
      var keep = nbRc.test;
      nbRc.test = false;
      /* (2.26.1) the title in one piece: the heading is a row of two on this card (the title, the entries), and a
         title with Latin words in italics (laudō and moneō: the four participles) was a piece for each run of its
         text, the colon and all that follows on a line of their own */
      var hr = '<h2 class="rc-h"><span>' + rcWords("titles", rc, "title") + "</span><small>" + rcEntries(rc) + "</small></h2>" + '<div class="rc-tables">' + rc.blocks.map(function (b, bi) { return rcTable(rc, b, bi); }).join("") + "</div>";
      nbRc.test = keep;
      return hr;
    }
    var chart = chartOfFile(file, id);
    if (!chart) { return ""; }
    return '<h2 class="rc-h">' + esc(chart.title) + "<small>" + declEntry(chart, chart.models[0]) + "</small></h2>" + chartTable(chart, {}).html;
  }
  function sameWords(a, b) {
    if (!a || !b || a.length !== b.length) { return false; }
    for (var i = 0; i < a.length; i++) { if (a[i].w !== b[i].w || (a[i].after || "") !== (b[i].after || "")) { return false; } }
    return true;
  }
  /* a model noun whose every form has the base of its nominative (porta, amīcus; not ager, agrī) */
  function regularModel(m) {
    var base = splitForm(m.forms.nom[0])[0];
    return ROW_KEYS.every(function (k) { return !own(m.forms, k) || (splitForm(m.forms[k][0])[0] === base && splitForm(m.forms[k][1])[0] === base); });
  }
  /* The row k of a chart for the noun of a lesson: the noun itself where it is one of the chart's nouns,
     else its dictionary form with the ending of a regular model noun swapped. "like" is the first noun of
     the chart with the same endings in that row (the model noun, wherever it can be). */
  function lessonForms(chart, k, w) {
    var lemma = String((w && w.lemma) || ""), i, m, got = null;
    if (!chart || !lemma) { return null; }
    for (i = 0; i < chart.models.length && !got; i++) {
      m = chart.models[i];
      if (m.word === lemma && own(m.forms, k)) { got = { sg: splitForm(m.forms[k][0]), pl: splitForm(m.forms[k][1]) }; }
    }
    for (i = 0; i < chart.models.length && !got; i++) {
      m = chart.models[i];
      var nom = splitForm(m.forms.nom[0])[1];
      if (!own(m.forms, k) || !nom || !regularModel(m) || lemma.length <= nom.length || lemma.slice(-nom.length) !== nom) { continue; }
      var stem = lemma.slice(0, -nom.length);
      got = { sg: [stem, splitForm(m.forms[k][0])[1]], pl: [stem, splitForm(m.forms[k][1])[1]] };
    }
    if (!got) { return null; }
    for (i = 0; i < chart.models.length; i++) {
      m = chart.models[i];
      if (own(m.forms, k) && splitForm(m.forms[k][0])[1] === got.sg[1] && splitForm(m.forms[k][1])[1] === got.pl[1]) { got.like = m; break; }
    }
    return got.like ? got : null;
  }
  /* The lesson of one case (or job): the case and its question, one Latin example in which only that
     case's word wears its label, what it says, and the case's row of the chart. A lesson whose sentence
     is already on the card keeps the card and moves the label: one sentence, several jobs.
     .ls-scene is the place of the picture of the sentence. It is open only where the fitted briefing
     still holds the strip (lessonSceneFit), and the picture is drawn when the lesson is on show. */
  function setLesson(ls) {
    var box = B.lessonEl, ck = colorKey(ls.k), c = ck ? keyInfo(ck) : null, keep = !!(B.lesson && sameWords(B.lesson.words, ls.words)), ti = -1, i;
    if (!box || !c || !ls.words) { return; }
    for (i = 0; i < ls.words.length; i++) { if (ls.words[i].t) { ti = i; } }
    if (!keep) {
      box.innerHTML = '<div class="ls-head"></div><div class="ls-strip"></div><p class="ls-tr"></p><div class="ls-scene" hidden></div><p class="ls-row"></p>';
      /* the strip is the game's own evidence scroll (a tap on a word shows its meaning); none of its words is a mystery */
      box.querySelector(".ls-strip").appendChild(buildScroll(ls.words.map(function (w) { var o = {}; for (var k in w) { if (k !== "t") { o[k] = w[k]; } } return o; }), false));
    }
    B.lesson = ls;
    var face = keyPic(ck);
    box.className = "bf-card bf-lesson c-" + ck + (box.classList.contains("wait") ? " wait" : "");
    var head = box.querySelector(".ls-head");
    head.className = "ls-head" + (face ? "" : " no-pic");
    head.innerHTML = face + '<span class="chip c-' + ck + '">' + esc(c.name) + "</span>" + (c.question ? '<b class="ls-q">' + esc(c.question) + "</b>" : "") + (c.job ? '<span class="ls-job">Job: ' + esc(c.job) + "</span>" : "");
    var units = box.querySelectorAll(".wu");
    for (i = 0; i < units.length; i++) {
      var b = units[i].querySelector(".w");
      units[i].classList[i === ti ? "add" : "remove"]("show");
      if (b) { b.classList[i === ti ? "add" : "remove"]("t"); }
    }
    box.querySelector(".ls-tr").innerHTML = ls.translation ? "“" + rich(ls.translation) + "”" : "";
    var holder = box.querySelector(".ls-scene");
    holder.hidden = !B.scnOn || !canScene(ls.words, ls.scene);
    holder.style.setProperty("--scn-ar", String(sceneRatio()));
    if (B.scnOn && B.lessonLive && !B.measuring) { lessonScene(holder, ls, ti); }
    /* The row of the chart for this case, on the lesson's own noun, and the form of the model noun it
       goes like: "Like portam in the chart:". Where that label costs the row a line more than the short
       one would, the short one stands. */
    var rk = caseOfKey(ck), row = box.querySelector(".ls-row"), tw = ti >= 0 ? ls.words[ti] : null;
    var made = rk ? lessonForms(chartOfFile(B.file), rk, tw) : null;
    function lsForm(parts) { return '<span class="ls-end" lang="la"><span aria-hidden="true">' + declForm(parts) + '</span><span class="sr">' + esc(parts[0] + parts[1]) + "</span></span>"; }
    if (made) {
      var forms = ' <span class="ls-forms">' + lsForm(made.sg) + " <small>(singular),</small> " + lsForm(made.pl) + " <small>(plural)</small></span>";
      var rowShort = '<span class="ls-row-h">Same endings as <i lang="la">' + esc(made.like.word) + "</i>:</span>" + forms;
      row.innerHTML = rowShort;
      var hShort = row.offsetHeight;
      row.innerHTML = '<span class="ls-row-h">Like <i lang="la">' + esc(formText(made.like.forms[rk][0])) + "</i> in the chart:</span>" + forms;
      if (hShort > 0 && row.offsetHeight > hShort + 2) { row.innerHTML = rowShort; }
    } else { row.innerHTML = ""; }
    if (!keep) { layoutScroll(); }
  }
  /* which card lies on the desk: "chart", "lesson", "recap" or none; true when that changed */
  function showCard(which, look) {
    var changed = false, shown = null;
    [["chart", B.chart], ["lesson", B.lessonEl], ["recap", B.recap]].forEach(function (p) {
      if (!p[1]) { return; }
      var on = p[0] === which;
      if (p[1].classList.contains("wait") === on) { changed = true; p[1].classList[on ? "remove" : "add"]("wait"); }
      if (on) { shown = p[1]; }
    });
    B.view.classList[shown ? "add" : "remove"]("has-recap");
    if (changed && look && shown) { lookAtNode(shown, 1500); }
    return changed;
  }
  /* "that is where the chart lives": the Notebook button lights up for as long as a beat points at it */
  function pointAt(what) {
    var on = what === "notebook";
    nbBtn.classList[on ? "add" : "remove"]("point");
    if (on) { lookAtNode(nbBtn, 2400); }
  }
  /* All lessons are of one build, but a longer question wraps: the lesson card is as tall as the tallest
     of them, from the first beat on, so the spot of the cards never changes its height. */
  function sizeLessons() {
    var box = B.lessonEl, cur = B.lesson, first = null, max = 0;
    if (!box) { return; }
    box.style.minHeight = "";
    box.style.alignSelf = "start";
    B.measuring = true;
    B.lines.forEach(function (ln) {
      if (!ln.lesson) { return; }
      first = first || ln.lesson;
      setLesson(ln.lesson);
      max = Math.max(max, box.offsetHeight);
    });
    B.measuring = false;
    box.style.alignSelf = "";
    if (cur || first) { setLesson(cur || first); }
    if (max) { box.style.minHeight = max + "px"; }
  }
  /* A briefing with cards is fitted once, for his tallest line, so that nothing moves from beat to beat.
     What is given up, in this order: the cover folds to its title ("bf-tight"), the cover goes (the bar
     at the top has the title too: "bf-nocover"), the cards close ranks and the lesson lets go of its line
     from the chart ("bf-tight2"), he gets smaller, and on the smallest phones he and his type get smaller
     still and the lesson leaves its job line to him ("bf-tight3"). What was given up stays given up
     until the window changes (start). Should a later line still be too tall, the same steps are taken then. */
  var BF_STEPS = ["bf-tight", "bf-nocover", "bf-tight2", "bf-tight3"];
  /* (2.31.1) And after them the chart on the card, where it is one of the Notebook's charts of verbs: the drill's
     lesson of chapter 28 lays six rows on the desk (the present subjunctive of laudō and moneō), 67 px longer than
     the smallest phone's screen after every step above, and its place is kept from the first beat on. What the
     card gives up, in this order and only while the page is still too long: the models' entries under its title
     ("bf-lean"), the pronoun under each person ("bf-lean2"), and the table's own name where the chart is one
     table, which its title names too ("bf-lean3"). The Notebook has the whole chart. A form that would not make
     the page shorter is not taken (the recap on the desk is the long one: the chart does not pay for it). */
  var BF_LEAN = ["bf-lean", "bf-lean2", "bf-lean3"];
  function briefSmall(on) {
    if (app.classList.contains("brief-small") === on) { return; }
    app.classList[on ? "add" : "remove"]("brief-small");
    if (on) { app.style.removeProperty("--insp"); }
    fitInspector();
  }
  /* (2.26.1) A chart of the Notebook's on a lesson's card (the drill's lesson of chapter 23: the four participles of
     laudō and moneō, two columns of long forms) is never wider than its card: its cells close up, then the forms
     step down in size, as in the Notebook (fitRcTables: measured the same way). Fitted from the whole size when the
     lesson starts and at a new size of the screen; at a later beat it only gives more and takes nothing back. */
  function fitChartCard(start) {
    var box = B && B.chart ? B.chart.querySelector(".rc-tables") : null;
    if (!box) { return; }
    if (start) { box.style.removeProperty("--rc-fs"); box.classList.remove("close"); box.classList.remove("closer"); }
    if (!box.clientWidth) { return; }
    var ts = box.querySelectorAll("table"), i = 0, cur = parseFloat(box.style.getPropertyValue("--rc-fs")) || 0;
    function wide() {
      var bw = box.getBoundingClientRect().width, cw = box.clientWidth, px = cw ? bw / cw : 1;
      for (var k = 0; k < ts.length; k++) {
        if (bw > 1 ? ts[k].getBoundingClientRect().width - bw > px : ts[k].offsetWidth > cw + 1) { return true; }
      }
      return false;
    }
    function narrow() {
      for (i = 0; wide() && i < RC_SIZES.length; i++) {
        if (!cur || RC_SIZES[i] < cur) { box.style.setProperty("--rc-fs", RC_SIZES[i] + "px"); }
      }
    }
    if (wide()) { box.classList.add("close"); }
    narrow();
    /* (2.36) smaller forms do not narrow a column whose heading is wider than they are (Condition and Conclusion over
       chapter 33's kinds of "if", 2 px too wide on the smallest phone): then the headings close up, and the forms are
       fitted again from their whole size */
    if (wide()) { box.classList.add("closer"); box.style.removeProperty("--rc-fs"); cur = 0; narrow(); }
  }
  function briefFit(start) {
    if (!B || !B.view) { return; }
    var v = B.view, n, over, h;
    fitChartCard(!!start);
    function step(cls) {
      if (pageOver() <= 0 || v.classList.contains(cls)) { return; }
      v.classList.add(cls);
      if (cls === "bf-tight3") { briefSmall(true); }
      sizeLessons();
      if (start) { applyReserve(true); }
    }
    /* The recap is on show and the page is too long: before anything more is asked of the briefing, the
       recap closes ranks and gives up its pictograms, so that its lines have the width (six lines since
       the ablative has one, and the sixth is long). */
    function rcStep() {
      /* (2.23) and while it waits for its line (its place kept on a wide screen, .recap.wait): it closes ranks then
         too, so the place kept is the place it takes (a recap of thirteen words kept 79 px more than it showed) */
      if (pageOver() <= 0 || v.classList.contains("bf-rc") || !B.recap) { return; }
      v.classList.add("bf-rc");
      applyReserve();
    }
    /* (2.31.1) a short form of the chart card (BF_LEAN): taken only where it makes the page shorter */
    function leanStep(cls) {
      var box = B.chart ? B.chart.querySelector(".rc-tables") : null, over = pageOver();
      if (!box || over <= 0 || v.classList.contains(cls)) { return; }
      if (cls === "bf-lean3" && box.querySelectorAll("table").length !== 1) { return; }
      v.classList.add(cls);
      if (pageOver() >= over) { v.classList.remove(cls); }
    }
    /* (2.36) and last the forms of the chart on the card step down in size, where even that much is still under the bar:
       chapter 33's seven kinds of "if" (two tables) on a phone of 360x560 or 375x553 (14 and 13.5 px there). The smallest
       phone has them at 13 px already, for the width's sake (fitChartCard); the Notebook has the chart in full size. */
    function chartType() {
      var box = B.chart ? B.chart.querySelector(".rc-tables") : null, cur, i, over;
      if (!box || pageOver() <= 0) { return; }
      cur = parseFloat(box.style.getPropertyValue("--rc-fs")) || 99;
      for (i = 0; i < RC_SIZES.length; i++) {
        over = pageOver();
        if (over <= 0) { break; }
        if (RC_SIZES[i] < cur) { box.style.setProperty("--rc-fs", RC_SIZES[i] + "px"); if (start) { applyReserve(true); } }
      }
    }
    if (!B.cards) {
      /* A briefing without cards looks as it always did. Only where its recap would still run under the
         screen after he has made himself small, the cover goes, and then he and his type get smaller. */
      if (start) { v.classList.remove("bf-nocover"); v.classList.remove("bf-rc"); briefSmall(false); applyReserve(!!B.lead); }
      squeezeInspector(v.lastElementChild);
      if (pageOver() > 0 && !v.classList.contains("bf-nocover")) { v.classList.add("bf-nocover"); applyReserve(); }
      rcStep();
      if (pageOver() > 0) { briefSmall(true); applyReserve(); }
      return;
    }
    if (start) {
      BF_STEPS.forEach(function (c) { v.classList.remove(c); });
      BF_LEAN.forEach(function (c) { v.classList.remove(c); });
      v.classList.remove("bf-rc");
      briefSmall(false);
      B.scnOn = false;
      sizeLessons();
      applyReserve(true);
    }
    /* (a line that turns out too tall later: the picture goes before any step is taken for it) */
    if (B.scnOn && pageOver() > 0) { B.scnOn = false; dropLessonScene(); sizeLessons(); applyReserve(); }
    rcStep();
    step(BF_STEPS[0]); step(BF_STEPS[1]); step(BF_STEPS[2]);
    if (start && !wideLayout()) {
      for (n = 0; n < 8; n++) {
        over = pageOver(); h = Math.round(inspFig.clientHeight);
        if (over <= 0 || h <= INSP_MIN) { break; }
        app.style.setProperty("--insp", Math.max(INSP_MIN, h - Math.max(over, 8)) + "px");
        fitInspector();
        applyReserve(true);
      }
    }
    step(BF_STEPS[3]);
    BF_LEAN.forEach(function (c) { leanStep(c); });
    chartType();
    applyReserve();
    if (start) { lessonSceneFit(); }
  }
  /* The picture in the lesson card: only where the briefing, fitted as it is, still holds the strip.
     No step of the fit is taken for it, and the stage keeps its full height: it takes nothing away.
     (Always the small size: the card has no lower format in this version.) */
  function lessonSceneFit() {
    var box = B.lessonEl, was = app.style.getPropertyValue("--insp");
    B.scnOn = false;
    if (!box || pageOver() > 0 || !B.lines.some(function (ln) { return !!ln.lesson && canScene(ln.lesson.words, ln.lesson.scene); })) { return; }
    applyReserve(true);
    if (pageOver() > 0) { applyReserve(); return; }
    B.scnOn = true;
    sizeLessons();
    applyReserve(true);
    /* (a tablet's Inspector has the room the desk leaves him: there he gives some of it back, as he
       does for the picture of a question) */
    if (pageOver() > 0) { spareInspector(true); }
    if (pageOver() > 0) { B.scnOn = false; dropLessonScene(); sizeLessons(); inspBack(was); }
    applyReserve();
  }
  function briefing(file, opts) {
    if (file.chapterTest) { openTest(file); return; }
    opts = opts || {};
    var seen = !!save.seen[file.id];
    T = null;
    var bl = caseBriefing(file), bc = caseOfFile(file), inC = !!(bc && villain(bc));
    B = { file: file, lines: bl, i: 0, last: bl.length - 1, talk: !seen || !!opts.hear, willTrain: !!(file.training && !save.seen[file.training.id]), lead: !!(bl[0] && bl[0].lead) };
    var s = save.stars[file.id] || 0, played = s > 0 || !!save.seen["round:" + file.id];
    var stamp = s >= 2 ? (inC ? LC.stamp.found : L.stamp.closed) : (played ? (inC ? LC.stamp.warm : L.stamp.open) : "");
    /* (cards only while he talks: the short form of a briefing heard before is the recap alone, as ever) */
    var cards = B.talk && file.briefing.some(function (ln) { return ln.show === "chart" || !!ln.lesson; });
    var v = el("div", "view v-brief" + (cards ? " has-cards" : ""));
    /* (the number of a file is its place in its chapter, so the count beside it is the chapter's too: a file of a
       chapter's second case read "File 5 of 4" while the count was its case's) */
    var inCh = FILES.filter(function (f) { return fileChapter(f) === fileChapter(file); }).length, chartId = "";
    file.briefing.forEach(function (ln) { if (!chartId && ln.show === "chart" && typeof ln.chart === "string") { chartId = ln.chart; } });
    v.innerHTML = '<header class="bf-cover"><span class="f-tab">' + esc(fileName(file, true)) + " of " + inCh + '</span><h1 class="bf-title">' + txt(file.title) + '</h1><p class="bf-blurb">' + txt(file.blurb) + "</p>" +
      '<p class="bf-meta">' + (stamp ? '<span class="bf-stamp' + (s >= 2 ? "" : " still") + '">' + esc(stamp) + "</span>" : "<span>" + file.questions.length + " questions</span>") + starsHtml(s) + "</p></header>" +
      (cards ? '<div class="bf-cards"><section class="bf-card bf-chart wait">' + chartCardHtml(file, chartId) + '</section><section class="bf-card bf-lesson wait"></section>' : "") +
      '<section class="recap wait">' + recapHtml(file) + "</section>" + (cards ? "</div>" : "") +
      '<div class="bf-more" hidden><button type="button" class="btn ghost sm" data-action="hear">' + icon("replay") + "Hear the briefing</button>" +
      (file.training && !B.willTrain ? '<button type="button" class="btn ghost sm" data-action="retrain">' + icon("glass") + "Replay the training case</button>" : "") + "</div>" +
      '<div class="dock stick"><button type="button" class="btn ghost" data-action="skip">' + icon("skip") + '<span class="sk-t">Skip</span></button><button type="button" class="btn primary" data-primary><span class="p-lab">Next</span>' + icon("next") + "</button></div>";
    B.view = v;
    B.cards = v.querySelector(".bf-cards");
    B.chart = v.querySelector(".bf-chart");
    B.lessonEl = v.querySelector(".bf-lesson");
    B.lesson = null;
    B.recap = v.querySelector(".recap");
    B.more = v.querySelector(".bf-more");
    B.skip = v.querySelector('[data-action="skip"]');
    B.plab = v.querySelector(".p-lab");
    setView("briefing", v);
    hold(file);
    midFile(file);
    if (B.talk) {
      briefLine(false);
      reserveStage(B.lines.map(function (ln) { return [{ html: ln.say }]; }), { dots: [0, B.lines.length] });
    } else { briefReady(); }
    briefFit(true);
    squeezeInspector(v.lastElementChild);
  }
  function startLabel() { return B.willTrain ? "Start the training case" : "Start the case"; }
  function showRecap(look) { return showCard("recap", look); }
  function briefLine(instant) {
    var ln = B.lines[B.i], atEnd = B.i >= B.last, which = "", lesson = null;
    mood(ln.mood);
    /* the card of this beat is the one the latest beat so far has asked for (the chart stays while he
       points at the Notebook; a file without cards has its recap alone, as ever) */
    for (var i = 0; i <= B.i; i++) {
      var bl = B.lines[i];
      if (bl.lesson && B.lessonEl) { which = "lesson"; lesson = bl.lesson; }
      else if (bl.show === "chart" && B.chart) { which = "chart"; }
      else if (bl.show === "recap") { which = "recap"; }
    }
    B.lessonLive = which === "lesson";
    if (which === "lesson") { setLesson(lesson); } else { dropLessonScene(); }
    var changed = showCard(which, !instant && !!(ln.show || ln.lesson));
    pointAt(ln.point);
    B.skip.hidden = atEnd;
    B.plab.textContent = atEnd ? startLabel() : "Next";
    say([{ html: ln.say }], { dots: [B.i, B.lines.length], instant: !!instant });
    /* (2.8) a briefing without cards is fitted again too when a later line makes the page too long: where the page was
       short, the stage gave back the room it kept for that line (the Say It files' third lines, under their recap, at
       360x640 and 390x844); the same steps as for its recap are taken then */
    if (changed || B.cards || pageOver() > 0) { applyReserve(); briefFit(false); squeezeInspector(B.view.lastElementChild); }
  }
  function briefReady() {
    pointAt("");
    showRecap(false);
    B.more.hidden = false;
    B.skip.hidden = true;
    B.plab.textContent = startLabel();
    mood("point");
    /* (2.3) a file in a case: its lead-in, or "Back on the beat." once it is solved */
    sayLine(caseFirstLine(B.file) || B.file.blurb);
    later(function () { mood("idle"); }, 4200);
  }
  function briefPrimary() {
    if (B.talk && B.i < B.last) {
      if (!speech.done) { finishTyping(); return; }
      B.i++;
      Sfx.play("tap");
      briefLine(false);
      return;
    }
    startCase();
  }
  function briefSkip() {
    if (!B.talk || B.i >= B.last) { return; }
    B.i = B.last;
    Sfx.play("tap");
    briefLine(true);
  }
  function startCase() {
    var f = B.file, train = B.willTrain;
    save.seen[f.id] = true;
    persist();
    Sfx.play("tap");
    if (train) { training(f); } else { startRound(f); }
  }

  /* ------------------------------------------------------ training case */
  /* One sentence worked through together. The sentence and the three suspects stay where they are for
     the whole case; what the player has to do next always sits in the bar at the bottom. */
  /* (2.17) On a question the three steps are chips, and a chip is a button: its text opens in the steps' note
     (stepOpen), and so does the (i) at their end. The training case writes the steps out as before ("full"). The
     (i) is the one stop for the Tab key; the note's own button goes from step to step. */
  function methodHtml(cls, file) {
    var m = '<ol class="method' + (cls ? " " + cls : "") + '" aria-label="The detective method">', full = cls === "full";
    methodOf(file).forEach(function (st, i) {
      m += full ? "<li><b>" + (i + 1) + '</b><span class="m-t">' + txt(st.title) + '</span><span class="m-x">' + txt(st.text) + "</span></li>"
        : '<li class="m-c"><button type="button" class="m-b" data-action="step" data-step="' + i + '" tabindex="-1" aria-expanded="false" aria-controls="stepNote"><b>' + (i + 1) + '</b><span class="m-t">' + txt(st.title) + "</span></button></li>";
    });
    if (!full) { m += '<li class="m-i"><button type="button" class="step-i" data-action="step" data-step="i" aria-expanded="false" aria-controls="stepNote" aria-haspopup="dialog" aria-label="' + esc(STEP_UI.about) + '"><span aria-hidden="true">i</span></button></li>'; }
    return m + "</ol>";
  }
  function training(file) {
    var tr = file.training;
    B = null;
    T = { file: file, tr: tr, i: 0, phase: "ask", out: {}, outro: false };
    var v = el("div", "view v-play v-train is-sentence");
    var sw = buildScroll(tr.words);
    /* the meaning is written at the end of the case; its line waits under the sentence */
    if (tr.translation) { sw.appendChild(el("p", "s-tr wait", "“" + rich(tr.translation) + "”")); }
    v.appendChild(sw);
    v.appendChild(buildAnswers(tr.suspects));
    var dock = el("div", "dock stick train-dock", '<button type="button" class="btn ghost skip" data-action="skip">' + icon("skip") + '<span class="sk-t">Skip<span class="sk-x"> training</span></span></button><div class="act-slot"></div>');
    v.appendChild(dock);
    T.view = v;
    T.slot = dock.querySelector(".act-slot");
    T.skip = dock.querySelector('[data-action="skip"]');
    T.primary = el("button", "btn primary", '<span class="p-lab">Next</span>' + icon("next"));
    T.primary.type = "button";
    T.primary.setAttribute("data-primary", "");
    T.plab = T.primary.querySelector(".p-lab");
    T.lines = [[{ html: tr.outro.say }]];
    tr.steps.forEach(function (s) {
      T.lines.push([{ html: s.say }]);
      if (s.right) { T.lines.push([{ html: caseSafe(s.right, file) }]); }
      if (s.wrong) { T.lines.push([{ html: s.wrong }]); }
    });
    setView("training", v);
    hold(file);
    layoutScroll();
    fitAnswers();
    trainStep(0);
  }
  function trainPips() {
    var n = T.tr.steps.length, h = '<span class="tb-file tb-train">' + icon("glass") + '<b>Training</b></span><div class="pips" role="img" aria-label="Training case, step ' + Math.min(n, T.i + 1) + " of " + n + '">';
    for (var i = 0; i < n; i++) { h += '<i class="pip' + (T.outro || i < T.i || (i === T.i && T.phase === "done" && T.tr.steps[i].kind !== "say") ? " ok" : (i === T.i ? " cur" : "")) + '"></i>'; }
    setMid(h + "</div>");
  }
  function syncSuspects() {
    var s = T.tr.steps[T.i], open = !T.outro && s.kind === "answer" && T.phase === "ask";
    var list = desk.querySelectorAll(".opt");
    for (var i = 0; i < list.length; i++) {
      var b = list[i], k = b.getAttribute("data-k");
      if (T.out[k]) { stampOut(k, false, true); }
      /* asleep, not disabled: a tap on a sleeping card still gets an answer (see trainSuspect) */
      if (open && b.classList.contains("wait")) { b.classList.add("wake"); }
      b.classList.toggle("wait", !open);
      if (open) { b.removeAttribute("aria-disabled"); } else { b.setAttribute("aria-disabled", "true"); }
    }
  }
  /* the bar at the bottom: what to do now (a tip, or two choices), and Next once it is done */
  function trainSlot() {
    var s = T.tr.steps[T.i], ready = T.outro || T.phase === "done";
    T.slot.textContent = "";
    T.skip.hidden = T.outro;
    if (ready) {
      T.plab.textContent = T.outro ? "Start the case" : "Next";
      T.slot.appendChild(T.primary);
      return;
    }
    if (s.kind === "pick") {
      s.choices.forEach(function (c, n) {
        var b = el("button", "choice", esc(c.label));
        b.type = "button";
        b.setAttribute("data-choice", n);
        T.slot.appendChild(b);
      });
    } else {
      T.slot.innerHTML = '<span class="act-tip">' + icon("glass") + "<span>" + (s.kind === "tap" ? "Tap a word in the sentence" : "Tap the suspect still standing") + "</span></span>";
    }
  }
  /* On a phone the suspects and the bar keep their place at the bottom of the screen for the whole
     case, and the room above the desk is the Inspector's (the stylesheet lets the stage take it).
     If a line of his does not fit there, he gives up some of his own height, which widens the bubble.
     On tablets and beside the desk on wide screens, the stage keeps the height of his longest line. */
  /* Beside the Inspector, on a wide screen, the desk is only as tall as what lies on it. So that the bar
     with Next in it stays where it is for the whole case, the view keeps the height of its tallest
     state there: the sentence with the suspects, or the sentence with the method written out. */
  function trainHold(wide) {
    var v = T.view, box = v.querySelector(".answers");
    v.style.minHeight = "";
    if (!wide) { T.hold = 0; return; }
    if (box) {
      var a = v.offsetHeight, m = el("div", "", methodHtml("full", T.file)).firstChild;
      box.style.display = "none";
      v.insertBefore(m, box);
      T.hold = Math.max(a, v.offsetHeight);
      v.removeChild(m);
      box.style.display = "";
      T.holdW = window.innerWidth;
    } else if (T.holdW !== window.innerWidth) { T.hold = 0; }
    if (!T.hold) { return; }
    v.style.minHeight = T.hold + "px";
    var over = pageOver();
    if (over > 0) { v.style.minHeight = Math.max(0, T.hold - over) + "px"; }
  }
  function trainFit() {
    var wide = wideLayout(), v = T.view, anchored = false;
    /* what the stylesheet decided: on a phone the training desk does not grow, it sits on the bottom */
    try { anchored = !wide && getComputedStyle(desk).flexGrow === "0"; } catch (e) { anchored = false; }
    reserve = anchored ? null : { list: T.lines, opts: null };
    applyReserve();
    trainHold(wide);
    /* the picture of the solved case never costs the case anything */
    if (SC && pageOver() > 0) {
      var was = SC.inspWas, f0 = inspFig.getBoundingClientRect();
      if (typeof was === "string") { spareInspector(false); }
      if (pageOver() > 0) {
        dropScene();
        if (typeof was === "string") { inspBack(was); }
        applyReserve(); trainHold(wide);
      }
      if (Math.abs(inspFig.getBoundingClientRect().height - f0.height) > 3) { hopFrom(inspFig, f0); }
    }
    if (wide) {
      v.classList.remove("tight");
      /* (a phone on its side: the cards let go of the question under their names, for the rest of the case) */
      if (pageOver() > 0 && !v.classList.contains("bare")) { v.classList.add("bare"); applyReserve(); trainHold(wide); }
      fitKeys();
      return;
    }
    /* a short phone keeps the tighter spacing for the whole case, so nothing changes size half way */
    if (anchored && pageHigh() < 700) { v.classList.add("tight"); }
    if (pageOver() > 0) { v.classList.add("tight"); }
    var from = inspFig.getBoundingClientRect();
    squeezeInspector(v.lastElementChild);
    /* The shortest phones: even at his smallest size the case does not fit. Then the cards keep their
       names and let go of their faces and of the questions under the names, and the written method at
       the end goes (he says it in his last line): for the rest of the case, so nothing comes and goes. */
    if (pageOver() > 0 && !v.classList.contains("bare")) {
      v.classList.add("bare");
      app.style.removeProperty("--insp");
      fitInspector();
      applyReserve();
      squeezeInspector(v.lastElementChild);
    }
    if (T.i > 0 && Math.abs(inspFig.getBoundingClientRect().height - from.height) > 3) { hopFrom(inspFig, from); }
    fitKeys();
  }
  function trainStep(i) {
    var s = T.tr.steps[i];
    T.i = i;
    T.phase = s.kind === "say" ? "done" : "ask";
    hideGloss();
    syncSuspects();
    trainSlot();
    var marks = desk.querySelectorAll(".w.no, .opt.nope");
    for (var m = 0; m < marks.length; m++) { marks[m].classList.remove("no"); marks[m].classList.remove("nope"); }
    trainPips();
    mood(s.mood);
    sayLine(s.say);
    trainFit();
    /* his eyes go to the thing this step is about */
    if (s.kind === "say") { lookAtNode(desk.querySelector(".w.t"), 1800); }
    else if (s.kind === "answer") { lookAtNode(desk.querySelector(".opt:not(.out)"), 1500); }
    else if (s.kind === "pick" && s.eliminates) { lookAtNode(optButton(outKeys(s)[0]), 1500); }
    else { lookAtNode(desk.querySelector(".scroll"), 1500); }
  }
  function trainRight(s, node) {
    T.phase = "done";
    var marks = flipMark(T.view).concat(stageMarks());
    if (node) {
      node.classList.remove("no"); node.classList.remove("nope");
      node.classList.add(s.kind === "answer" ? "winner" : "yes");
    }
    if (s.reveal) { revealWords(s.reveal); }
    Sfx.play("correct");
    act("cheer", 1300);
    syncSuspects();
    trainSlot();
    trainPips();
    if (s.kind === "answer") {
      sparks(node, 9);
      var trl = desk.querySelector(".scroll-wrap .s-tr");
      if (trl) { trl.classList.remove("wait"); }
      mood("proud");
    }
    /* the suspect is ruled out when he says so, not before: he turns to the card, then the stamp lands */
    say([{ html: caseSafe(s.right, T.file) }], { onDone: function () { outKeys(s).forEach(function (key) { T.out[key] = true; stampOut(key, true, true); }); } });
    trainFit();
    if (s.kind === "answer") { sceneTrain(); }
    flipGlide(marks);
    if (kb) { try { T.primary.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function trainWrong(s, node) {
    var cls = node && node.classList.contains("opt") ? "nope" : "no";
    if (node) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }
    if (s.kind === "pick" && node) { node.disabled = true; }
    Sfx.play("wrong");
    act("oops", 1500);
    sayLine(s.wrong);
    trainFit();
  }
  function trainWord(idx, btn) {
    var s = T.tr.steps[T.i];
    if (!T.outro && s.kind === "tap" && T.phase === "ask") {
      if (idx === s.target) { trainRight(s, btn); } else { trainWrong(s, btn); }
      return;
    }
    Sfx.play("tap");
    showGloss(btn, T.tr.words[idx]);
    scenePulse(idx);
  }
  function trainChoice(idx, btn) {
    var s = T.tr.steps[T.i];
    if (T.outro || s.kind !== "pick" || T.phase !== "ask" || !s.choices[idx]) { return; }
    if (s.choices[idx].correct) { trainRight(s, btn); } else { trainWrong(s, btn); }
  }
  function trainSuspect(k, btn) {
    var s = T.tr.steps[T.i];
    if (!T.outro && T.phase === "ask" && s.kind !== "answer") {
      /* not their turn yet: he points back at what this step wants, and the tip in the bar wiggles */
      var wanted = s.kind === "tap" ? desk.querySelector(".scroll") : T.slot;
      T.slot.classList.remove("wig"); void T.slot.offsetWidth; T.slot.classList.add("wig");
      Sfx.play("blip");
      act("point", 900);
      lookAtNode(wanted, 1300);
      return;
    }
    if (T.outro || s.kind !== "answer" || T.phase !== "ask") { return; }
    if (k === s.answer) { trainRight(s, btn); } else { trainWrong(s, btn); }
  }
  function trainPrimary() {
    if (T.outro) { finishTraining(); return; }
    if (T.phase !== "done") { return; }
    if (!speech.done) { finishTyping(); return; }
    Sfx.play("tap");
    if (T.i < T.tr.steps.length - 1) { trainStep(T.i + 1); return; }
    /* the case is closed: the suspects leave, and the method he just used is laid out in their place */
    T.outro = true;
    var box = T.view.querySelector(".answers");
    if (box) { box.insertAdjacentHTML("afterend", methodHtml("full", T.file)); T.view.removeChild(box); }
    T.view.classList.add("outro");
    T.view.classList.remove("tight");
    var stood = inspFig.getBoundingClientRect();
    app.style.removeProperty("--insp");
    fitInspector();
    trainSlot();
    trainPips();
    mood(T.tr.outro.mood);
    sayLine(T.tr.outro.say);
    trainFit();
    /* (he takes his new size from the one he had, not from the full one the fit started with) */
    if (Math.abs(inspFig.getBoundingClientRect().height - stood.height) > 3) { hopFrom(inspFig, stood); } else { inspFig.classList.remove("hop"); }
    lookAtNode(T.view.querySelector(".method"), 1800);
    if (kb) { try { T.primary.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function finishTraining() {
    var f = T.file;
    save.seen[T.tr.id] = true;
    persist();
    Sfx.play("tap");
    startRound(f);
  }
  function trainHint() {
    var s = T.tr.steps[T.i];
    if (T.outro || T.phase !== "ask") { return "[data-primary]"; }
    if (s.kind === "tap") { return '[data-word="' + s.target + '"]'; }
    if (s.kind === "pick") {
      for (var i = 0; i < s.choices.length; i++) { if (s.choices[i].correct) { return '[data-choice="' + i + '"]'; } }
    }
    if (s.kind === "answer") { return '[data-k="' + selEsc(s.answer) + '"]'; }
    return "[data-primary]";
  }

  /* --------------------------------------------------------------- play */
  function optByKey(opts, k) { for (var i = 0; i < opts.length; i++) { if (opts[i].k === k) { return opts[i]; } } return null; }
  /* a first answer counts: for the stars, the streak and the results; a miss comes back at the end of the round */
  function scored(r, q, ok, pick) {
    if (ok) { r.right++; r.streak++; r.best = Math.max(r.best, r.streak); }
    else { r.streak = 0; r.missed.push(q); r.picks[q.id] = pick; r.queue.push({ q: q, retry: true }); }
  }
  /* the first line of a tile question, as the results show it (at: its tiles) */
  function trPick(q, tr) {
    var f = tr.first;
    return { line: f ? trWrite(tr, f.line, f.res.slip === "decoy" ? f.res.marks : null) : "", say: f ? trSlipText(q, tr, f.res) : "", la: tr.la, at: f ? f.line : [] };
  }
  /* the longest thing he can say about an answer */
  var LEAD_MAX = (L.correct || []).concat(L.wrong || []).reduce(function (a, s) { return plain(s).length > plain(a).length ? s : a; }, "");
  function startRound(file, only) {
    /* a round of the noun drill has ten questions of its own, drawn now (a practice round keeps the
       questions that were missed) */
    if ((file.nounDrill || file.verbDrill) && !only) { var drawn = drillRound(file); if (drawn) { file.questions = drawn; } }
    /* first visit: the author's order (it builds up on purpose). After that the questions are shuffled. */
    var played = !!save.seen["round:" + file.id];
    var qs = only ? shuffle(only) : (played ? shuffle(file.questions) : file.questions.slice());
    B = null; T = null; paused = null;
    if (!only) { prefetchFinale(file); }
    R = newRound(file, !!only, qs);
    setStreak(0);
    showQuestion(false);
  }
  function newRound(file, practice, qs) {
    return {
      file: file, practice: practice, order: qs, n: qs.length, pos: 0,
      queue: qs.map(function (q) { return { q: q, retry: false }; }),
      results: [], missed: [], fixed: {}, picks: {}, right: 0, streak: 0, best: 0, clues: 0, cur: null, done: false
    };
  }
  /* the question of a place in the round, as it comes to the desk */
  function newCur(item) {
    var q = item.q, isTr = q.kind === "translate";
    return { q: q, retry: item.retry, opts: isTr ? [] : (q.shuffle ? shuffle(q.options) : q.options.slice()), answered: false, ok: false, picked: null, clues: 0, clueAt: 0, out: {}, line: "", extra: "", tr: isTr ? trState(q) : null };
  }
  function resumeRound() {
    R = paused; paused = null; B = null; T = null;
    if (R.cur && R.cur.answered) { R.pos++; R.cur = null; }
    if (R.pos >= R.queue.length) { finishRound(); return; }
    showQuestion(true);
    setStreak(R.streak);
  }
  /* ------------------------------------------- the page is loaded again in the middle of a file
     A finger that drags the page down from its top loads it again (Safari and Chrome on a phone), and a phone may do so
     by itself while the tab is away. A round lives in the page alone, so for this tab (sessionStorage, never the players'
     save) it is noted which file is open and, in a round, which questions it has, how they went, and the question on the
     desk as it was just before its answer, with the answer once there is one. A page that was loaded again goes back
     there and gives that answer again: the case note and its scene are there as before. Every other way into the game
     begins in the casebook, and so does another player, or a file whose questions are not those of the note any more. */
  function heldRead() {
    var t = "", o = null;
    try { t = performance.getEntriesByType("navigation")[0].type; }
    catch (e) { t = window.performance && performance.navigation ? ["", "reload", "back_forward"][performance.navigation.type] : ""; }
    if (t !== "reload" && t !== "back_forward") { return null; }
    try { o = JSON.parse(window.sessionStorage.getItem(HELD)); } catch (e2) { o = null; }
    return o && typeof o === "object" && typeof o.f === "string" ? o : null;
  }
  /* (not before the note of the last load has been used: a page can be loaded twice in a row) */
  function heldDrop() { if (!held) { try { window.sessionStorage.removeItem(HELD); } catch (e) { /* ignore */ } } }
  /* k: the answer that is being given to the question on the desk */
  function hold(file, k) {
    var c = view === "play" && R ? R.cur : null, tr = c && c.tr, o;
    if (!player || !file) { return; }
    o = { p: player.id, f: file.id, v: view };
    if (c) {
      o.r = { only: R.practice, order: R.order.map(function (q) { return q.id; }), pos: R.pos, res: R.results, clues: R.clues, fixed: Object.keys(R.fixed), picks: {},
        opts: c.opts.map(function (x) { return x.k; }), out: c.clues, k: k === undefined ? null : k };
      Object.keys(R.picks).forEach(function (id) { var x = R.picks[id]; o.r.picks[id] = typeof x === "string" ? x : x.at; });
      if (tr) { o.r.tr = { line: tr.line, order: tr.order, rows: tr.rows, checks: tr.checks, first: tr.first ? tr.first.line : null, marked: tr.marked }; }
      /* (the questions of a drill were drawn for this round) */
      if (file.nounDrill || file.verbDrill) { o.r.qs = file.questions; }
    }
    try { window.sessionStorage.setItem(HELD, JSON.stringify(o)); } catch (e) { /* the page alone */ }
  }
  /* (tiles and clues since the question came) */
  function holdOn() { var c = view === "play" && R ? R.cur : null; if (c && !c.answered) { hold(R.file); } }
  window.addEventListener("pagehide", holdOn);
  document.addEventListener("visibilitychange", function () { if (document.hidden) { holdOn(); } });
  function reopen(o) {
    try { return heldOpen(o); }
    catch (e) { throwLater(e); paused = R = null; heldDrop(); home(); return true; }     /* (never the same fault at every load) */
  }
  function heldOpen(o) {
    var f = o && player && o.p === player.id ? fileById(o.f) : null, r = f ? o.r : null, k;
    if (!f) { return false; }
    if (!r) { if (o.v === "training" && f.training) { training(f); } else { briefing(f); } return true; }
    try { paused = heldRound(f, r); } catch (e) { paused = null; }
    if (!paused) { return false; }
    if (!paused.practice) { prefetchFinale(f); }
    k = r.k;
    resumeRound();
    if (typeof k === "string") {
      if (R.cur.tr) { answer(k === "shown" ? k : R.cur.tr.firstOk ? "right" : "fixed"); }
      else if (optByKey(R.cur.opts, k)) { answer(k); }
    }
    /* (what was wrong with the line of tiles, as he said it after the first check) */
    else if (R.cur.tr && r.tr && r.tr.marked && R.cur.tr.checks === 1 && !R.cur.clues && !R.cur.tr.firstOk) { trSlip(R.cur, R.cur.tr.first.res); }
    return true;
  }
  function heldRound(f, r) {
    var byId = {}, all = f.questions, os, qs, n, x, c;
    if (f.nounDrill || f.verbDrill) {
      all = arr(r.qs).filter(cleanQuestion);
      if (!all.length || !cleanFile({ id: f.id, questions: all, briefing: f.briefing })) { return null; }
    }
    all.forEach(function (q) { byId[q.id] = q; });
    qs = arr(r.order).map(function (id) { return own(byId, id) ? byId[id] : null; });
    n = qs.length;
    if (!n || qs.indexOf(null) >= 0) { return null; }
    x = newRound(f, r.only === true, qs);
    arr(r.res).slice(0, n).forEach(function (ok, i) {
      var q = qs[i], p = own(r.picks, q.id) ? r.picks[q.id] : "";
      x.results.push(ok === true);
      scored(x, q, ok === true, q.kind === "translate" ? trPick(q, heldTiles(q, { first: p })) : String(p));
    });
    arr(r.fixed).forEach(function (id) { if (own(byId, id)) { x.fixed[id] = true; } });
    x.clues = +r.clues || 0;
    x.pos = +r.pos;
    /* (the first look at every question, and then the misses again) */
    if (!x.queue[x.pos] || x.results.length !== Math.min(x.pos, n)) { return null; }
    f.questions = all;
    c = newCur(x.queue[x.pos]);
    if (c.tr) { c.tr = heldTiles(c.q, r.tr || {}); }
    else {
      os = arr(r.opts).map(function (k) { return optByKey(c.q.options, k); });
      if (os.length === c.opts.length && os.every(function (y, i) { return y && os.indexOf(y) === i; })) { c.opts = os; }
    }
    arr(c.q.clues).slice(0, +r.out || 0).forEach(function (clue) { c.clues++; outKeys(clue).forEach(function (key) { c.out[key] = true; }); });
    x.cur = c;
    return x;
  }
  /* a tile question as the child left it: what was noted is places and numbers, the words are the question's own */
  function heldTiles(q, o) {
    var tr = trState(q), n = tr.tiles.length, res;
    function ids(a) { a = arr(a); return a.every(function (id, i) { return own(tr.tiles, id) && a.indexOf(id) === i; }) ? a.slice() : []; }
    function judged(line) { return trJudgeQ(q, line.map(function (id) { return tr.tiles[id].t; })); }
    var first = ids(o.first), flat = [].concat.apply([], arr(o.rows));
    tr.line = ids(o.line);
    if (ids(o.order).length === n) { tr.order = ids(o.order); }
    if (tr.order && flat.join() === tr.order.join()) { tr.rows = o.rows; }
    if (first.length) {
      res = judged(first);
      tr.checks = Math.max(1, +o.checks || 0);
      tr.first = { line: first, res: res };
      tr.firstOk = !!res.ok;
      if (tr.line.length) { tr.usual = judged(tr.line).usual !== false; }
    }
    return tr;
  }
  function midPips() {
    var c = R.cur, done = R.results.length, fix = c.retry ? R.order.indexOf(c.q) : -1, h = "";
    var label = c.retry ? "Second look" : "Question " + Math.min(R.n, done + (c.answered ? 0 : 1)) + " of " + R.n;
    for (var i = 0; i < R.n; i++) {
      var cls = i < done ? (R.results[i] ? " ok" : " no") : (i === done && !c.retry && !c.answered ? " cur" : "");
      if (i === fix) { cls += " fix"; }
      h += '<i class="pip' + cls + '"></i>';
    }
    var tag = R.practice ? "Practice" : (c.retry ? "Second look" : "");
    setMid((tag ? '<span class="tb-file tb-tag' + (R.n > 3 ? " long" : "") + '"><b>' + tag + "</b></span>" : "") + '<div class="pips" role="img" aria-label="' + (R.practice ? "Practice round. " : "") + label + '">' + h + "</div>");
  }
  function clueDots(total, used) {
    var d = "";
    for (var i = 0; i < total; i++) { d += "<i" + (i < used ? ' class="used"' : "") + "></i>"; }
    return '<span class="cl-dots" aria-hidden="true">' + d + "</span>";
  }
  /* "Ask the Inspector" waits in the bar at the bottom, in reach of a thumb. One press, one clue; when
     both are out the button is spent and says so. */
  function syncClueBtn() {
    var c = R.cur, b = desk.querySelector('.play-dock [data-action="clue"]');
    if (!b) { return; }
    var total = c.q.clues ? c.q.clues.length : 0, had = document.activeElement === b;
    if (c.clues >= total) {
      b.disabled = true;
      b.className = "clue-btn spent";
      b.innerHTML = "<span>" + esc(L.noMoreClues) + "</span>";
      if (had) { var f = desk.querySelector(".answers .opt:not(:disabled)") || desk.querySelector('.tr-tray .tile[tabindex="0"]:not(:disabled)') || desk.querySelector(".tr-check:not(:disabled)"); try { if (f) { f.focus({ preventScroll: true }); } } catch (e) { /* ignore */ } }
    } else {
      b.innerHTML = icon("glass") + "<span>" + esc(c.clues ? L.clueButtonMore : L.clueButton) + "</span>" + clueDots(total, c.clues);
    }
  }
  /* ------------------------------------------------------- (2.8) the tile screen (Say It in English, Say It in Latin)
     Under the sentence (or, in Say It in Latin, the English) and the method strip: the line (.tr-line), a strip of
     homework paper where the child's translation is built, and the tray (.tr-tray) of word tiles on the wood, each
     in a slot (.tr-slot) that keeps its size while its tile is on the line, so nothing in the tray ever moves. The
     state of a question is c.tr: its tiles (the right ones first, in their order, then the decoys), the tray's
     order, the line (tile ids), the checks so far and the first checked line. */
  var TR_TRY_MAX = arr(L.trTry).reduce(function (a, s) { return plain(s).length > plain(a).length ? s : a; }, "");
  function capFirst(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  /* the final mark of the question's sentence (. ! ?); "" for a Latin phrase, which gets no capital either */
  function trMark(q) { var W = q.words, a = W && W.length ? String(W[W.length - 1].after || "") : ""; return /^[.!?]$/.test(a) ? a : ""; }
  function trState(q) {
    var tiles = [];
    trTiles(q).forEach(function (t, i) { tiles.push({ t: t.t, w: [].concat(t.w), right: i, decoy: -1, k: "", out: false }); });
    q.decoys.forEach(function (d, j) { tiles.push({ t: d.t, w: [].concat(d.w), right: -1, decoy: j, k: d.k, out: false }); });
    return { la: trLa(q), mark: trMark(q), tiles: tiles, order: null, rows: null, line: [], checks: 0, checkAt: 0, first: null, firstOk: false, res: null, slip: "", how: "", usual: true, marked: false };
  }
  /* a line of tiles written as the class writes it: a capital first and the final mark (a Latin phrase: neither) */
  function trWrite(tr, ids, strike) {
    var out = ids.map(function (id, p) {
      var t = tr.tiles[id].t, s = p === 0 && tr.mark ? capFirst(t) : t;
      return strike && strike.indexOf(p) >= 0 ? "<s>" + esc(s) + "</s>" : esc(s);
    }).join(" ");
    return out + (ids.length ? tr.mark : "");
  }
  /* what he says about a slip: the decoy's own line, the line about a tile not yet on the line, the order line */
  /* (2.14) Say It in Latin: the missing tile (res.words, one word) is a subject pronoun, a nominative of ego or tū
     (ego, tū, nōs, vōs) as the subject of a sentence with a verb: the verb's ending already says the person, and the
     pronoun is there for the stress (c11-lat-4, Ego cēnō, tū scrībis). (2.35) Only beside a verb of its own person: in
     Tū melius scrībis quam ego (c32-lat-12) no verb says “I”, so ego is missed like a noun. Returns the word, or null. */
  function trStressWord(q, res) {
    var ws = arr(res && res.words), w = ws.length === 1 && q && Array.isArray(q.words) ? q.words[ws[0]] : null, who;
    if (!w || w.r !== "nom" || (w.lemma !== "ego" && w.lemma !== "tū") || !/^nom\./.test(String(w.f || ""))) { return null; }
    who = (w.lemma === "ego" ? "1st " : "2nd ") + (/^nom\. pl\./.test(w.f) ? "pl." : "sg.");
    return q.words.some(function (x) { return x && x.r === "verb" && String(x.f || "").indexOf(who) === 0; }) ? w : null;
  }
  function trSlipText(q, tr, res) {
    if (!res || res.ok) { return ""; }
    if (res.slip === "decoy") { return res.say || ""; }
    if (res.slip === "missing") {
      /* (2.14) a subject pronoun left out: not "Your Latin does not say “I” yet" (cēnō says "I"), but the stress line */
      var sw = tr.la && L.trMissingStressLa ? trStressWord(q, res) : null;
      if (sw) { return fill(L.trMissingStressLa, { en: esc(res.en || sw.en || ""), la: esc(trTileText(sw)) }); }
      return tr.la ? fill(L.trMissingLa, { en: esc(res.en || "") }) : fill(L.trMissing, { la: esc(arr(res.words).map(function (i) { return q.words[i] ? q.words[i].w : ""; }).join(" ")) });
    }
    return res.say || "";
  }
  function trBox(c) {
    var tr = c.tr, box = el("div", "tr-box" + (tr.la ? " la" : "")), line = el("div", "tr-line"), tray = el("div", "tr-tray");
    line.setAttribute("role", "group");
    line.setAttribute("aria-label", tr.la ? L.trLineLa : L.trLine);
    tray.setAttribute("role", "group");
    tray.setAttribute("aria-label", L.trTray);
    tr.tiles.forEach(function (t, id) {
      var s = el("span", "tr-slot"), b = el("button", "tile" + (tr.la ? " la" : ""), '<span class="t-x">' + esc(t.t) + "</span>" + (t.decoy >= 0 ? '<span class="t-stamp" aria-hidden="true">' + esc(L.eliminated) + "</span>" : ""));
      s.setAttribute("data-slot", id);
      b.type = "button";
      b.setAttribute("data-tile", id);
      if (tr.la) { b.setAttribute("lang", "la"); }
      s.appendChild(b);
      tray.appendChild(s);
    });
    box.appendChild(line);
    box.appendChild(tray);
    return box;
  }
  /* the tray in its order: in rows of their own where the order was packed (trPack), else wrapped as they come */
  function trArrange(tray, tr) {
    var slots = {}, list = tray.querySelectorAll(".tr-slot"), i;
    for (i = 0; i < list.length; i++) { slots[list[i].getAttribute("data-slot")] = list[i]; }
    var a = document.activeElement, had = !!(a && tray.contains(a));
    tray.textContent = "";
    if (tr.rows) {
      tr.rows.forEach(function (row) { var r = el("div", "tr-row"); row.forEach(function (id) { r.appendChild(slots[id]); }); tray.appendChild(r); });
    } else {
      tr.order.forEach(function (id) { tray.appendChild(slots[id]); });
    }
    if (had) { try { a.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function trGap(box) { var g = 6; try { g = parseFloat(getComputedStyle(box).columnGap) || 6; } catch (e) { g = 6; } return g; }
  function trRoom(box) { var cs = getComputedStyle(box); return box.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0); }
  function trWidths(tray) {
    var out = [], list = tray.querySelectorAll(".tr-slot");
    for (var i = 0; i < list.length; i++) { var b = list[i].querySelector(".tile"); out[+list[i].getAttribute("data-slot")] = b ? b.getBoundingClientRect().width : 0; }
    return out;
  }
  /* rows of tiles laid out in order, left to right, wrapping at room (as the question files were measured) */
  function trFlow(ws, room, gap) {
    var rows = ws.length ? 1 : 0, run = 0;
    ws.forEach(function (w) { if (run && run + gap + w > room + 0.5) { rows++; run = w; } else { run += (run ? gap : 0) + w; } });
    return rows;
  }
  /* the most rows any order of the right tiles needs on the line (every order: at most 7 tiles) */
  function trWorst(ws, room, gap, limit) {
    var a = ws.slice(), n = a.length, cnt = [], i = 0, worst = trFlow(a, room, gap);
    for (var k = 0; k < n; k++) { cnt.push(0); }
    while (i < n && worst <= limit) {
      if (cnt[i] < i) { var j = i % 2 ? cnt[i] : 0, t = a[j]; a[j] = a[i]; a[i] = t; worst = Math.max(worst, trFlow(a, room, gap)); cnt[i]++; i = 0; }
      else { cnt[i] = 0; i++; }
    }
    return worst;
  }
  /* true when the right tiles stand side by side in an order the check takes (2.8: in English their order or one of
     the other right ones, in Latin any order the order rule allows): such a tray would give the answer away */
  function trTogether(c, order) {
    var tr = c.tr, at = [], ids = [], i, res = null;
    order.forEach(function (id, p) { if (tr.tiles[id].right >= 0) { at.push(p); ids.push(id); } });
    for (i = 1; i < at.length; i++) { if (at[i] !== at[i - 1] + 1) { return false; } }
    if (ids.every(function (id, k) { return tr.tiles[id].right === k; })) { return true; }
    try { res = trJudgeQ(c.q, ids.map(function (id) { return tr.tiles[id].t; })); } catch (e) { res = null; }
    return !!(res && res.ok);
  }
  /* (2.8) the packed tray's last step, for the very rare tray whose every reshuffle still gave the answer away: the
     first change, in a fixed order, after which no right order stands side by side and every row still fits in one
     line: the rows in another order; else two tiles change places (in a row or between two rows); else a tile moves
     to another row (or to a row of its own, where there are fewer than three); each with the rows in any order */
  function trUnrun(c, ws, room, gap) {
    var tr = c.tr, rows = tr.rows, i, j, r, p;
    var orders = rows.length === 1 ? [[0]] : rows.length === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    function fits(row) { return !!row.length && trFlow(row.map(function (id) { return ws[id]; }), room, gap) <= 1; }
    function take(rs) {
      rs = rs.filter(function (row) { return row.length; });
      var os = rs.length === rows.length ? orders : rs.length === 1 ? [[0]] : rs.length === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
      for (var k = 0; k < os.length; k++) {
        var o = os[k].map(function (x) { return rs[x]; }), flat = [].concat.apply([], o);
        if (!trTogether(c, flat)) { tr.rows = o; tr.order = flat; return true; }
      }
      return false;
    }
    if (take(rows)) { return; }
    var cells = [];
    rows.forEach(function (row, ri) { row.forEach(function (id, pi) { cells.push([ri, pi]); }); });
    for (i = 0; i < cells.length; i++) {
      for (j = i + 1; j < cells.length; j++) {
        var rs = rows.map(function (row) { return row.slice(); }), a = cells[i], b = cells[j], t = rs[a[0]][a[1]];
        rs[a[0]][a[1]] = rs[b[0]][b[1]];
        rs[b[0]][b[1]] = t;
        if (fits(rs[a[0]]) && fits(rs[b[0]]) && take(rs)) { return; }
      }
    }
    for (i = 0; i < cells.length; i++) {
      for (r = 0; r <= rows.length && r < 3; r++) {
        if (r === cells[i][0]) { continue; }
        var to = r < rows.length ? rows[r].length : 0;
        for (p = 0; p <= to; p++) {
          var ms = rows.map(function (row) { return row.slice(); }), id = ms[cells[i][0]].splice(cells[i][1], 1)[0];
          if (r === ms.length) { ms.push([]); }
          ms[r].splice(p, 0, id);
          if (fits(ms[r]) && take(ms)) { return; }
        }
      }
    }
  }
  function trTrayRows(tr, ws, room, gap) {
    if (!tr.order) { return Infinity; }
    if (tr.rows) { return tr.rows.every(function (row) { return trFlow(row.map(function (id) { return ws[id]; }), room, gap) <= 1; }) ? tr.rows.length : Infinity; }
    return trFlow(tr.order.map(function (id) { return ws[id]; }), room, gap);
  }
  /* The tray's order: shuffled, never the right tiles side by side in an order the check takes, in 3 rows at most at
     the tray's width (up to 30 shuffles); else the packed order: the longest first into the first row it fits, then
     the tiles inside each row and the rows themselves shuffled (up to 10 times, then trUnrun). On a new size the
     order stays while it fits. */
  function trPack(fresh) {
    var c = R && R.cur, tray = desk.querySelector(".tr-tray");
    if (!c || !c.tr || !tray || !tray.getClientRects().length) { return; }
    var tr = c.tr, ws = trWidths(tray), room = trRoom(tray), gap = trGap(tray), n = tr.tiles.length, ids = [], k;
    if (!fresh && tr.order && trTrayRows(tr, ws, room, gap) <= 3) { trArrange(tray, tr); return; }
    for (k = 0; k < n; k++) { ids.push(k); }
    var best = null;
    for (k = 0; k < 30 && !best; k++) {
      var o = shuffle(ids);
      if (!trTogether(c, o) && trFlow(o.map(function (id) { return ws[id]; }), room, gap) <= 3) { best = o; }
    }
    if (best) { tr.order = best; tr.rows = null; }
    else {
      var bins = [];
      ids.slice().sort(function (a, b) { return ws[b] - ws[a]; }).forEach(function (id) {
        for (var i = 0; i < bins.length; i++) { if (bins[i].w + gap + ws[id] <= room + 0.5) { bins[i].w += gap + ws[id]; bins[i].ids.push(id); return; } }
        bins.push({ w: ws[id], ids: [id] });
      });
      for (k = 0; k < 10; k++) {
        tr.rows = shuffle(bins.map(function (b) { return shuffle(b.ids); }));
        tr.order = [].concat.apply([], tr.rows);
        if (!trTogether(c, tr.order)) { break; }
      }
      if (trTogether(c, tr.order)) { trUnrun(c, ws, room, gap); }
    }
    trArrange(tray, tr);
  }
  /* (fit step "tr-fs") where a row count measured on the screen is more than the question files were measured for (a
     zoom, a fallback font):
     the tiles' type one step down, then another (English 15 and 14 px, Latin 18 and 17 px, never under), measured
     again each time and the tray packed again */
  function trFit(v) {
    var c = R && R.cur, tray = v.querySelector(".tr-tray"), line = v.querySelector(".tr-line");
    if (!c || !c.tr || c.answered || !tray || !line || !tray.getClientRects().length) { return; }
    var tr = c.tr;
    for (var step = 0; step <= 2; step++) {
      v.classList.toggle("tr-fs1", step === 1);
      v.classList.toggle("tr-fs2", step === 2);
      var ws = trWidths(tray), room = trRoom(tray), gap = trGap(tray), right = [];
      tr.tiles.forEach(function (t, id) { if (t.right >= 0) { right.push(ws[id]); } });
      if (trTrayRows(tr, ws, room, gap) > 3) { trPack(false); }
      var trayOk = trTrayRows(tr, ws, room, gap) <= 3, lineOk = trWorst(right, trRoom(line), trGap(line), 2) <= 2;
      if (trayOk && lineOk) { return; }
    }
  }
  /* one tab stop for each group, the arrow keys inside it (roving tabindex) */
  function trRove(group) {
    if (!group) { return; }
    var list = Array.prototype.slice.call(group.querySelectorAll(".tile")).filter(function (b) { return !b.disabled; }), cur = null;
    list.forEach(function (b) { if (!cur && b.getAttribute("tabindex") === "0") { cur = b; } });
    if (!cur) { cur = list[0] || null; }
    var all = group.querySelectorAll(".tile");
    for (var i = 0; i < all.length; i++) { all[i].setAttribute("tabindex", all[i] === cur ? "0" : "-1"); }
  }
  function trFocus(b) {
    if (!b) { return; }
    var group = b.closest(".tr-line, .tr-tray"), all = group ? group.querySelectorAll(".tile") : [];
    for (var i = 0; i < all.length; i++) { all[i].setAttribute("tabindex", all[i] === b ? "0" : "-1"); }
    try { b.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  /* the line as it stands: its tiles (the first with its capital, the last with the final mark), or the empty text;
     the tray's slots of the placed tiles are dashed outlines; a ruled-out tile is stamped */
  function trDraw(c) {
    var tr = c.tr, line = desk.querySelector(".tr-line"), tray = desk.querySelector(".tr-tray"), i;
    if (!line || !tray) { return; }
    var had = line.querySelector('.tile[tabindex="0"]'), hadAt = had ? +had.getAttribute("data-line") : 0;
    line.textContent = "";
    line.classList.toggle("empty", !tr.line.length);
    if (!tr.line.length) { line.appendChild(el("span", "tr-empty", esc(tr.la ? L.trEmptyLa : L.trEmpty))); }
    tr.line.forEach(function (id, p) {
      var t = tr.tiles[id], shown = p === 0 && tr.mark ? capFirst(t.t) : t.t;
      var b = el("button", "tile" + (tr.la ? " la" : ""), '<span class="t-x">' + esc(shown) + "</span>");
      b.type = "button";
      b.setAttribute("data-line", p);
      b.setAttribute("data-id", id);
      if (tr.la) { b.setAttribute("lang", "la"); }
      b.setAttribute("aria-label", plain(fill(tr.la ? L.trOnLineLa : L.trOnLine, { text: shown, i: p + 1 })));
      if (p === tr.line.length - 1 && tr.mark) { b.setAttribute("data-mark", tr.mark); }
      b.setAttribute("tabindex", p === Math.min(hadAt, tr.line.length - 1) ? "0" : "-1");
      line.appendChild(b);
    });
    var slots = tray.querySelectorAll(".tr-slot");
    for (i = 0; i < slots.length; i++) {
      var id = +slots[i].getAttribute("data-slot"), t = tr.tiles[id], b = slots[i].querySelector(".tile"), on = tr.line.indexOf(id) >= 0;
      slots[i].classList.toggle("used", on);
      b.classList.toggle("out", !!t.out);
      b.disabled = on || !!t.out || c.answered;
      var st = b.querySelector(".t-stamp");
      if (st) { if (t.out) { st.removeAttribute("aria-hidden"); } else { st.setAttribute("aria-hidden", "true"); } }
    }
    trRove(line);
    trRove(tray);
    var chk = desk.querySelector(".tr-check");
    if (chk) { chk.disabled = !tr.line.length || c.answered; }
  }
  /* the rows the line takes on the screen; a part set aside (no box, as the empty slot while a tile is measured) is
     not a row: its top would read 0 */
  function trLineRows(line) {
    var tops = {}, n = 0, list = line.querySelectorAll(".tile, .tr-gap");
    for (var i = 0; i < list.length; i++) {
      if (!list[i].getClientRects().length) { continue; }
      var t = Math.round(list[i].getBoundingClientRect().top);
      if (!own(tops, t)) { tops[t] = true; n++; }
    }
    return n;
  }
  /* a tile glides from where it was (160 ms); not with reduced motion */
  function trFly(node, from) {
    if (!node || !from || reduced()) { return; }
    var r = node.getBoundingClientRect(), dx = from.left - r.left, dy = from.top - r.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) { return; }
    node.classList.remove("fly");
    node.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
    void node.offsetWidth;
    node.classList.add("fly");
    node.style.transform = "";
    setTimeout(function () { node.classList.remove("fly"); }, 220);
  }
  function trRects(line) {
    var out = {}, list = line ? line.querySelectorAll(".tile[data-id]") : [];
    for (var i = 0; i < list.length; i++) { out[list[i].getAttribute("data-id")] = list[i].getBoundingClientRect(); }
    return out;
  }
  /* the marks of a wrong check go as soon as the line changes (the line itself never empties by itself) */
  function trClearMarks(c) {
    if (!c.tr.marked) { return; }
    c.tr.marked = false;
    var g = desk.querySelector(".tr-gap");
    if (g) { g.parentNode.removeChild(g); }
    var list = desk.querySelectorAll(".tr-line .tile.slip, .tr-line .tile.moved");
    for (var i = 0; i < list.length; i++) { list[i].classList.remove("slip"); list[i].classList.remove("moved"); }
    clearEvidence();
  }
  /* (2.8) would the tile need a third row on the line? Measured with a hidden copy of it at the line's end (the
     empty slot of a wrong check set aside, for it goes when a tile is placed), so the line itself, its marks and
     all, is not touched */
  function trWouldFill(tr, line, t) {
    if (!tr.line.length) { return false; }
    var b = el("button", "tile" + (tr.la ? " la" : ""), '<span class="t-x">' + esc(t.t) + "</span>"), g = line.querySelector(".tr-gap");
    b.type = "button";
    b.tabIndex = -1;
    b.setAttribute("aria-hidden", "true");
    b.style.visibility = "hidden";
    if (g) { g.style.display = "none"; }
    line.appendChild(b);
    var full = trLineRows(line) > 2;
    line.removeChild(b);
    if (g) { g.style.display = ""; }
    return full;
  }
  /* a tile from the tray goes to the end of the line, if the line has room for it in two rows; a tile refused leaves
     the line as it was, and the marks of a wrong check stay: they go only when the line really changes */
  function trPlace(id, btn) {
    var c = R && R.cur;
    if (view !== "play" || !c || !c.tr || c.answered) { return; }
    var tr = c.tr, t = tr.tiles[id], line = desk.querySelector(".tr-line");
    if (!t || !line || t.out || tr.line.indexOf(id) >= 0) { return; }
    /* (a decoy whose slip a clue has just ruled out is stamped now, if the stamp has not landed yet) */
    if (t.decoy >= 0 && c.out[t.k]) { trStamp(t.k, false); return; }
    var from = btn ? btn.getBoundingClientRect() : null, focused = !!btn && document.activeElement === btn;
    var full = trWouldFill(tr, line, t);
    if (!full) {
      trClearMarks(c);
      tr.line.push(id);
      trDraw(c);
      /* (the measure above is the line's own; this only keeps the line in two rows should a font differ) */
      if (trLineRows(line) > 2) { tr.line.pop(); trDraw(c); full = true; }
    }
    if (full) {
      if (btn && !reduced()) { btn.classList.remove("nope"); void btn.offsetWidth; btn.classList.add("nope"); }
      announce(plain(L.trFull));
      return;
    }
    Sfx.play("tap");
    trFly(line.lastElementChild, from);
    announce(plain(fill(tr.la ? L.trPlacedLa : L.trPlaced, { text: tr.line.length === 1 && tr.mark ? capFirst(t.t) : t.t, line: plain(trWrite(tr, tr.line)) })));
    if (focused || kb) {
      /* the nearest tile still in the tray, or Check when the tray has none */
      var tray = desk.querySelectorAll(".tr-tray .tile"), at = -1, best = null, bd = Infinity, i;
      for (i = 0; i < tray.length; i++) { if (+tray[i].getAttribute("data-tile") === id) { at = i; } }
      for (i = 0; i < tray.length; i++) { if (!tray[i].disabled && Math.abs(i - at) < bd) { bd = Math.abs(i - at); best = tray[i]; } }
      if (best) { trFocus(best); } else { var chk = desk.querySelector(".tr-check"); try { if (chk) { chk.focus({ preventScroll: true }); } } catch (e) { /* ignore */ } }
    }
  }
  /* a tile on the line goes back to its slot; the tiles after it close up */
  function trBack(pos) {
    var c = R && R.cur;
    if (view !== "play" || !c || !c.tr || c.answered) { return; }
    var tr = c.tr, id = tr.line[pos], line = desk.querySelector(".tr-line");
    if (id === undefined || !line) { return; }
    var focused = !!document.activeElement && line.contains(document.activeElement), rects = trRects(line);
    trClearMarks(c);
    tr.line.splice(pos, 1);
    trDraw(c);
    var list = line.querySelectorAll(".tile[data-id]");
    for (var i = 0; i < list.length; i++) { trFly(list[i], rects[list[i].getAttribute("data-id")]); }
    var slot = desk.querySelector('.tr-tray .tile[data-tile="' + id + '"]');
    if (slot && !reduced()) { slot.classList.remove("back"); void slot.offsetWidth; slot.classList.add("back"); }
    Sfx.play("tap");
    announce(plain(fill(L.trBack, { text: tr.tiles[id].t })));
    if (focused || kb) {
      var next = line.querySelector('.tile[data-line="' + Math.min(pos, tr.line.length - 1) + '"]') || slot;
      if (next && !next.disabled) { trFocus(next); }
    }
  }
  /* a clue that rules out a slip: every decoy of that slip leaves the line and is stamped in the tray */
  function trStamp(tag, loud) {
    var c = R && R.cur;
    if (view !== "play" || !c || !c.tr || c.answered) { return; }
    var tr = c.tr, gone = [];
    tr.tiles.forEach(function (t, id) {
      if (t.decoy < 0 || t.k !== tag || t.out) { return; }
      t.out = true;
      gone.push(id);
      var p = tr.line.indexOf(id);
      if (p >= 0) { tr.line.splice(p, 1); }
    });
    if (!gone.length) { return; }
    trClearMarks(c);
    trDraw(c);
    if (loud) {
      gone.forEach(function (id) { var b = desk.querySelector('.tr-tray .tile[data-tile="' + id + '"]'); if (b && !reduced()) { b.classList.add("thud"); } });
      later(function () { Sfx.play("ruleout"); }, 140);
      act("point", 1700);
      lookAtNode(desk.querySelector('.tr-tray .tile[data-tile="' + gone[0] + '"]'), 1700);
    }
  }
  /* the texts a clue rules out, for the screen reader's line with the clue */
  function trOutTexts(c, clue) {
    var tags = outKeys(clue), list = [];
    if (!c || !c.tr) { return list; }
    c.tr.tiles.forEach(function (t) { if (t.decoy >= 0 && tags.indexOf(t.k) >= 0) { list.push(t.t); } });
    return list;
  }
  /* Check: right, or the first slip. A question gives three checks: after the 1st wrong one his line
     and the marks; after the 2nd the line and his next clue, which opens by itself (if both are out already, the
     answer is shown); after the 3rd the answer. Only the FIRST check counts for the stars. */
  function trCheck() {
    var c = R && R.cur;
    if (view !== "play" || !c || !c.tr || c.answered || !c.tr.line.length) { return; }
    var tr = c.tr, q = c.q, res = null, t = now(), k, was, gone = [];
    /* (2.8) one press, one check: the second press of a double tap (or of a double click, or Enter pressed twice)
       right after a check does not count as the next check, which would open a clue or show the answer the child
       did not ask for. A press made a moment later counts, so a child who checks the same line again on purpose
       still gets the clue after the second check and the answer after the third (askClue's guard). */
    if (tr.checkAt && t - tr.checkAt < 450) { return; }
    tr.checkAt = t;
    /* (2.8) the stamps of a clue still on their way (the clue is being written out) land first: a decoy whose slip it
       has ruled out goes back from the line to the tray, stamped, before the line is judged. If that changed the
       line, nothing is counted, as for a ruled-out card. */
    was = tr.line.slice();
    for (k in c.out) { if (c.out[k]) { trStamp(k, false); } }
    if (tr.line.length !== was.length) {
      was.forEach(function (id) { if (tr.line.indexOf(id) < 0) { gone.push(tr.tiles[id].t); } });
      announce(plain(fill(L.trRuledOut, { list: gone.join(", ") })));
      return;
    }
    try { res = trJudgeQ(q, tr.line.map(function (id) { return tr.tiles[id].t; })); } catch (e) { return; }
    tr.checks++;
    if (tr.checks === 1) { tr.first = { line: tr.line.slice(), res: res }; tr.firstOk = !!res.ok; }
    if (res.ok) { tr.usual = res.usual !== false; answer(tr.checks === 1 ? "right" : "fixed"); return; }
    if (tr.checks >= 3) { trShow(); return; }
    var total = q.clues ? q.clues.length : 0;
    if (tr.checks === 2 && c.clues >= total) { trShow(); return; }
    trSlip(c, res);
    if (tr.checks === 2) {
      var lead = tr.lead;
      askClue(true);
      var clue = q.clues[c.clues - 1];
      announce(plain(lead) + " " + plain(tr.slip) + " Clue " + c.clues + " of " + total + ". " + plain(clue ? clue.say : "") + trOutLine(c, clue));
    }
  }
  function trOutLine(c, clue) { var o = trOutTexts(c, clue); return o.length ? " " + plain(fill(L.trRuledOut, { list: o.join(", ") })) : ""; }
  function trSlip(c, res) {
    var tr = c.tr, q = c.q, line = desk.querySelector(".tr-line"), i;
    tr.res = res;
    tr.slip = trSlipText(q, tr, res);
    tr.lead = pickLine(L.trTry, "tr");
    tr.marked = true;
    var tiles = line ? line.querySelectorAll(".tile") : [];
    arr(res.marks).forEach(function (p) { if (tiles[p]) { tiles[p].classList.add(res.slip === "decoy" ? "slip" : "moved"); } });
    if (res.slip === "missing" && line) {
      if (!tr.la) { arr(res.words).forEach(function (wi) { var b = desk.querySelector('.scroll .w[data-word="' + wi + '"]'); if (b) { ringWord(b); } }); }
      var g = el("span", "tr-gap");
      g.setAttribute("aria-hidden", "true");
      line.appendChild(g);
      if (trLineRows(line) > 2) { line.removeChild(g); }
    }
    mood("oops");
    Sfx.play("wrong");
    later(function () { if (R && R.cur === c && !c.answered) { mood("think"); } }, 1300);
    say([{ html: tr.lead, cls: "b-lead" }, { html: tr.slip, cls: "b-wn" }], { live: tr.checks !== 2 });
    applyReserve();
    /* (2.8) His line about the slip can be taller than the room the stage still kept for it: where the page
       was short (a clue out), the stage gave that room back, and the taller bubble then pushed the bar with Check and
       the clue button below the screen (360x640: by up to 65 px). So the page is fitted again with the line in the
       bubble, by the same steps as before the check. */
    fitPlay();
    lookAtNode(tiles[arr(res.marks)[0]] || line, 1500);
  }
  /* the answer is shown: the right tiles go to the line in their order (the decoys back to the tray) */
  function trShow() {
    var c = R && R.cur;
    if (!c || !c.tr || c.answered) { return; }
    var tr = c.tr, line = desk.querySelector(".tr-line"), from = {};
    tr.tiles.forEach(function (t, id) { var b = desk.querySelector('.tr-tray .tile[data-tile="' + id + '"]'); if (b) { from[id] = b.getBoundingClientRect(); } });
    var was = trRects(line);
    trClearMarks(c);
    tr.line = tr.tiles.map(function (t, id) { return id; }).filter(function (id) { return tr.tiles[id].right >= 0; });
    trDraw(c);
    var list = line ? line.querySelectorAll(".tile[data-id]") : [];
    for (var i = 0; i < list.length; i++) { var k = list[i].getAttribute("data-id"); trFly(list[i], was[k] || from[k]); }
    answer("shown");
  }
  /* a key on a tile: the arrows, Home and End inside its group; Backspace sends the last placed tile back */
  function trKey(e, b) {
    var k = e.key, group = b.closest(".tr-line, .tr-tray");
    if (!group) { return false; }
    if (k === "Backspace") {
      var c = R.cur;
      if (c.tr.line.length) { e.preventDefault(); trBack(c.tr.line.length - 1); }
      return true;
    }
    var list = Array.prototype.slice.call(group.querySelectorAll(".tile")).filter(function (x) { return !x.disabled; }), i = list.indexOf(b), to = -1;
    if (k === "ArrowRight" || k === "ArrowDown") { to = Math.min(list.length - 1, i + 1); }
    else if (k === "ArrowLeft" || k === "ArrowUp") { to = Math.max(0, i - 1); }
    else if (k === "Home") { to = 0; }
    else if (k === "End") { to = list.length - 1; }
    else { return false; }
    e.preventDefault();
    if (list[to]) { trFocus(list[to]); }
    return true;
  }
  /* after the answer every word of the sentence wears its meaning in this sentence (bold) and its form, in its
     job's color (sepia for a word with no job and for the verb) */
  /* Say It in Latin, before the answer: the English to translate on the strip, as the class's quiz prints it, and a
     phrase in the nominative wears a small tag (the class's rule: "nom. unless otherwise indicated") */
  function trAsk(q) {
    var wrap = el("div", "scroll-wrap tr-ask-wrap"), sc = el("div", "scroll tr-strip"), nom = D.cases.nom;
    var h = '<span class="tr-en-t">' + esc(q.translation) + "</span>";
    if (q["case"] === "nom" && nom) { h += ' <span class="chip c-nom tr-ask" role="img" aria-label="' + esc(String(nom.name).toLowerCase()) + '">' + esc(String(nom.abbr).toLowerCase()) + "</span>"; }
    sc.appendChild(el("p", "tr-en", h));
    wrap.appendChild(sc);
    return wrap;
  }
  function trLabel(w) {
    var s = el("span", "w-lab tr-lab");
    s.setAttribute("lang", "en");
    s.innerHTML = "<b>" + esc(w.en) + "</b><span>" + esc(w.f) + "</span>";
    return s;
  }
  function trReveal(v, c) {
    var q = c.q, wrap = v.querySelector(".scroll-wrap");
    if (!wrap) { return null; }
    if (c.tr.la) {
      /* Say It in Latin: the strip now shows the right Latin in its usual order, every word labeled */
      var nw = buildScroll(q.words, false, true);
      wrap.parentNode.replaceChild(nw, wrap);
      wrap = nw;
    } else {
      var units = wrap.querySelectorAll(".wu");
      for (var i = 0; i < units.length; i++) { if (!units[i].querySelector(".w-lab") && q.words[i]) { units[i].appendChild(trLabel(q.words[i])); } }
      var sc = wrap.querySelector(".scroll");
      if (sc) { sc.removeAttribute("data-rows"); }
    }
    layoutScroll();
    revealWords(null);
    wrap.appendChild(el("p", "s-tr", "“" + rich(q.translation) + "”"));
    if (!c.tr.la) { trAlsoLines(wrap, arr(q.also)); }
    return wrap;
  }
  /* (2.8) Say It in English, after the answer: the strip shows the first "Also right" line, and the others wait behind a
     small button at its end ("3 more"), which opens them in place under it (and closes them again). The answer's live
     text says them all, and so does the case note while it keeps its own copy. */
  var trAlsoN = 0;
  function trAlsoLines(wrap, al) {
    var line = function (s) { return el("p", "s-also", esc(fill(L.trAlso, { s: s }))); };
    if (!al.length) { return; }
    var first = line(al[0]), n = al.length - 1;
    wrap.appendChild(first);
    if (!n) { return; }
    var fold = el("div", "s-fold"), more = el("button", "s-more", "<span>" + esc(fill(L.trAlsoMore, { n: n })) + "</span>" + icon("next", "ic s-more-ar"));
    fold.id = "trAlso" + (++trAlsoN);
    fold.hidden = true;
    al.slice(1).forEach(function (s) { fold.appendChild(line(s)); });
    more.type = "button";
    more.setAttribute("data-also", "");
    more.setAttribute("aria-expanded", "false");
    more.setAttribute("aria-controls", fold.id);
    more.setAttribute("aria-label", n === 1 ? L.trAlsoMoreOne : fill(L.trAlsoMoreName, { n: n }));
    first.appendChild(document.createTextNode(" "));
    first.appendChild(more);
    wrap.appendChild(fold);
  }
  function trAlsoOpen(btn, open) {
    var fold = $(btn.getAttribute("aria-controls"));
    if (!fold) { return; }
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    fold.hidden = !open;
  }
  /* the case note of a tile question: the verdict and the (i) "Why?" button. (2.14.2) In the "Why?" note: the first
     English (or Latin) if it was wrong, its slipped tiles struck through, and his line about it; the answer; for a
     right Latin line in another order than the usual, that it is right too and why Romans would usually say it so;
     why. (The strip above shows the answer and its other right orders.) */
  function trSheet(c) {
    var q = c.q, tr = c.tr, V = L.trVerdict || {}, good = tr.how !== "shown";
    var verdict = tr.how === "right" ? (c.retry ? V.again : V.right) : (tr.how === "fixed" ? V.fixed : V.shown);
    var s = el("section", "sheet tr-sheet has-why " + (good ? "good" : "bad")), w = "";
    s.setAttribute("aria-label", "What the Inspector found");
    if (tr.first && !tr.first.res.ok) {
      w += '<div class="wp-part wp-no"><p class="wp-ask"><b>' + esc(tr.la ? L.trFirstLa : L.trFirst) + '</b></p><p class="wp-line"' + (tr.la ? ' lang="la"' : "") + ">" +
        trWrite(tr, tr.first.line, tr.first.res.slip === "decoy" ? tr.first.res.marks : null) + '</p><p class="wp-text">' + rich(trSlipText(q, tr, tr.first.res)) + "</p></div>";
    }
    w += '<div class="wp-part wp-yes"><p class="wp-ask"><b>' + esc(L.trAnswer) + '</b></p><p class="wp-line"' + (tr.la ? ' lang="la">' + sentenceText(q.words) : ">" + esc(q.translation)) + "</p>" +
      (tr.la && good && !tr.usual && q.usual ? '<p class="wp-text wp-usual">' + esc(L.trOrderOk) + " " + rich(q.usual) + "</p>" : "") + '<p class="wp-text wp-why">' + rich(q.why) + "</p></div>";
    if (!c.ok && !c.retry) { w += '<p class="wp-note">' + icon("replay") + "<span>" + esc(L.retryNote) + "</span></p>"; }
    c.why = w;
    s.innerHTML = '<div class="sh-head"><div class="sh-insp"></div><span class="sh-ic">' + icon(good ? "check" : "x") + '</span><div class="sh-ttl"><div class="sh-say"></div><p class="sh-line"><b>' + esc(verdict) + "</b></p></div>" + whyButton() + "</div>";
    return s;
  }
  /* what a screen reader hears after the answer, in the order of the note */
  function trSaid(c) {
    var q = c.q, tr = c.tr, V = L.trVerdict || {}, out = [plain(c.line)];
    out.push((tr.how === "right" ? (c.retry ? V.again : V.right) : (tr.how === "fixed" ? V.fixed : V.shown)) + ".");
    if (tr.first && !tr.first.res.ok) { out.push((tr.la ? L.trFirstLa : L.trFirst) + " " + plain(trWrite(tr, tr.first.line)) + " " + plain(trSlipText(q, tr, tr.first.res))); }
    out.push(L.trAnswer + " " + (tr.la ? sentenceString(q.words) : plain(q.translation)));
    if (!tr.la) { arr(q.also).forEach(function (x) { out.push(fill(L.trAlso, { s: x })); }); }
    if (tr.la && tr.how !== "shown" && !tr.usual && q.usual) { out.push(L.trOrderOk + " " + plain(q.usual)); }
    out.push(plain(q.why));
    if (!c.ok && !c.retry) { out.push(L.retryNote); }
    return out.join(" ");
  }
  /* the longest line a tile question can make him say after a check (for the stage's height: reserveStage) */
  function trLongest(q) {
    var tr = { la: trLa(q) }, list = arr(q.decoys).map(function (d) { return d.say; });
    if (q.order && q.order.say) { list.push(q.order.say); }
    trTiles(q).forEach(function (t) { list.push(trSlipText(q, tr, { ok: false, slip: "missing", words: [].concat(t.w), en: tr.la && q.words[t.w] ? q.words[t.w].en : "" })); });
    return list.reduce(function (a, s) { return plain(s).length > plain(a).length ? s : a; }, "");
  }
  /* CD_TEST.hint() on a tile question: send back the first tile out of place, else place the next right tile,
     else Check (the right tiles are numbered in the order of the answer: trTiles) */
  function trHint(c) {
    var tr = c.tr, n = tr.tiles.filter(function (t) { return t.right >= 0; }).length, p;
    for (p = 0; p < tr.line.length; p++) { if (tr.tiles[tr.line[p]].right !== p) { return '.tr-line [data-line="' + p + '"]'; } }
    if (tr.line.length < n) { return '.tr-tray [data-tile="' + tr.line.length + '"]'; }
    return ".tr-check";
  }
  /* CD_TEST.wrong(): a decoy on the line is checked; else a decoy not yet ruled out goes on the line */
  function trWrongSel(c) {
    var tr = c.tr, i;
    for (i = 0; i < tr.line.length; i++) { if (tr.tiles[tr.line[i]].decoy >= 0) { return ".tr-check"; } }
    for (i = 0; i < tr.tiles.length; i++) { if (tr.tiles[i].decoy >= 0 && !tr.tiles[i].out) { return '.tr-tray [data-tile="' + i + '"]'; } }
    return null;
  }
  function showQuestion(keep) {
    var item = R.queue[R.pos], q = item.q, c;
    if (keep && R.cur && R.cur.q === q && !R.cur.answered) {
      c = R.cur;
    } else {
      c = R.cur = newCur(item);
    }
    /* (2.8) a tile question: the line and the tray in place of the answer cards (trBox); in Say It in Latin the
       strip shows the English to translate (trAsk), and the Latin words only after the answer */
    var tr = c.tr, la = !!(tr && tr.la);
    /* Every question that has Latin words shows them as evidence and is laid out as a sentence question
       ("is-sentence"). The method strip belongs to the sentence type alone; a choice question with an
       example ("q-choice") has none, and its mystery word may be a gap ("q-gap"). */
    var hasWords = !!(q.words && q.words.length), sentence = hasWords && q.type === "sentence", gap = hasWords && !!q.gap;
    /* (2.6) a choice question of the verb drill may have a chart as its evidence: the one-gap chart (buildChart).
       It is the question itself, so it never makes way like an example sentence. */
    var chart = !hasWords && q.chart && cleanChart(q.chart, q) ? q.chart : null;
    var v = el("div", "view v-play " + (hasWords ? "is-sentence" : "is-choice") + (hasWords && !sentence ? " q-choice" : "") + (gap ? " q-gap" : "") + (chart ? " q-chart" : "") + (tr ? " tr" + (la ? " tr-la" : "") : ""));
    if (la) { v.appendChild(trAsk(q)); }
    else if (hasWords) { v.appendChild(buildScroll(q.words, gap, tr ? "late" : false)); }
    if (chart) { v.appendChild(buildChart(chart)); }
    if (sentence) { v.classList.add("has-steps"); v.insertAdjacentHTML("beforeend", methodHtml("", R.file)); stepArm(v.lastElementChild); }
    v.appendChild(tr ? trBox(c) : buildAnswers(c.opts));
    var dock = el("div", "dock play-dock" + (tr ? " tr-dock" : ""));
    if (hasWords && !la) { dock.appendChild(el("p", "gloss-hint" + (save.seen.gloss ? " used" : ""), esc(L.glossHint))); }
    if (tr) {
      var chk = el("button", "btn primary tr-check", esc(L.trCheck));
      chk.type = "button";
      chk.setAttribute("data-action", "tr-check");
      chk.disabled = true;
      dock.appendChild(chk);
    }
    if (q.clues && q.clues.length) {
      var cb = el("button", "clue-btn");
      cb.type = "button";
      cb.setAttribute("data-action", "clue");
      dock.appendChild(cb);
    }
    v.appendChild(dock);
    setView("play", v);
    layoutScroll();
    if (tr) { trDraw(c); trPack(!(keep && tr.order)); }
    for (var k in c.out) { if (c.out[k]) { stampOut(k, false); } }
    fitAnswers();
    midPips();
    syncClueBtn();
    var parts = [];
    if (c.retry) { parts.push({ html: pickLine(L.secondChance, "sc"), cls: "b-lead" }); }
    parts.push({ html: q.prompt });
    if (c.clues) {
      mood("think");
      say(parts, { instant: true, live: !la });
    } else {
      mood(c.retry ? "think" : "idle");
      act(c.retry ? "think" : "point", c.retry ? 900 : 1500);
      say(parts, { live: !la });
      if (hasWords) { lookAtNode(desk.querySelector(".w.t"), 1600); }
    }
    /* (2.8) Say It in Latin: a screen reader hears the English as the question, with the case a phrase asks */
    if (la) { announce((c.retry ? plain(parts[0].html) + " " : "") + plain(fill(L.trAskLa, { en: q.translation, "case": q["case"] === "nom" && D.cases.nom ? ", " + D.cases.nom.name.toLowerCase() : "" }))); }
    /* one stage height for the whole round: the tallest question still to come, with room for the
       line he says about the answer (and, for a tile question, about its longest slip) */
    var rs = [];
    R.queue.slice(R.pos).forEach(function (it) {
      rs.push([{ html: it.retry ? L.secondChance[0] : LEAD_MAX, cls: "b-lead" }, { html: it.q.prompt }]);
      if (it.q.kind === "translate") { rs.push([{ html: TR_TRY_MAX, cls: "b-lead" }, { html: trLongest(it.q), cls: "b-wn" }]); }
    });
    reserveStage(rs, null);
    if (c.clues) { showClue(c.clues, false); } else { fitPlay(); }
    sceneAsk();
    later(nudge, 14000);
    hold(R.file);
  }
  /* Before the answer everything has to be on the screen at once: the Inspector, the question, the whole
     sentence, every answer and the clue button. Where a phone is too short for that, things make room
     in this order: the word tip (and a written-out method folds to its strip), the method strip, the
     Inspector's own height, the spacing. */
  /* (2.9) the number of lines an element's words take (lines whose tops are more than half the type apart) */
  function textLines(el) {
    if (!el || !el.getClientRects().length) { return 0; }
    var rg, rs, tops = [], half = (parseFloat(getComputedStyle(el).fontSize) || 16) / 2, i, j, same;
    try { rg = document.createRange(); rg.selectNodeContents(el); rs = rg.getClientRects(); } catch (e) { return 1; }
    for (i = 0; i < rs.length; i++) {
      if (rs[i].width < 0.5) { continue; }
      for (same = false, j = 0; j < tops.length && !same; j++) { same = Math.abs(tops[j] - rs[i].top) < half; }
      if (!same) { tops.push(rs[i].top); }
    }
    return Math.max(1, tops.length);
  }
  function fitPlay() {
    var c = R && R.cur, v = desk.querySelector(".v-play");
    if (view !== "play" || !c || c.answered || !v) { return; }
    /* (2.8) A chart folded for an earlier clue (or at another size, before a turn of the phone or a resize) is whole
       again while the page is fitted: a later clue's note can be shorter, and a taller or wider screen may have
       room for the whole chart. It folds again below, after "bare", only where it must. */
    if (v.classList.contains("vc-fold") || v.classList.contains("vc-fold2")) { unfoldChart(v); }
    /* (2.8) a tile question first makes sure of its rows (tr-fs: a font or a zoom wider than the files were measured
       for) */
    if (c.tr) { trFit(v); }
    /* (2.17) on a tall phone he stands whole where the page has the room for it (tryWhole); where it has not, he
       is as he always was, and so is everything below */
    tryWhole(c);
    /* Beside the desk (wide screens) he cannot give up height, and the calm of one stage height for the
       whole round is worth more than the method strip: there the strip goes before the stage gives way. */
    var wide = wideLayout(), whole = wide;
    if (SC) {
      /* The picture is the first thing to make way. Only for a clue does the stage give back the room
         it keeps for later lines, and he some of his own height, before the picture goes: his glass is
         out on the words, and the picture shows where. */
      applyReserve(true);
      if (pageOver() > 0) { spareInspector(true); }
      if (pageOver() > 0 && v.classList.contains("has-clue")) {
        whole = false;
        applyReserve();
        if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild); }
      }
      if (pageOver() > 0) { dropScene(); app.style.removeProperty("--insp"); fitInspector(); whole = wide; }
    }
    applyReserve(whole);
    /* (a tablet's Inspector has the room the desk leaves him: he gives some of it back before the
       method under the sentence, or anything else, makes way) */
    if (pageOver() > 0) { spareInspector(whole); }
    if (pageOver() > 0 && !v.classList.contains("snug")) { v.classList.add("snug"); applyReserve(whole); }
    if (pageOver() > 0 && !v.classList.contains("snug2")) { v.classList.add("snug2"); applyReserve(whole); }
    if (wide) { applyReserve(); }
    if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild); applyReserve(); }
    if (pageOver() > 0 && !v.classList.contains("tight")) { v.classList.add("tight"); applyReserve(); }
    /* The labels under the words are not seen before the answer, but each has its place already. Where he
       and the spacing have given what they can, the long names of the jobs ("Ablative of personal agent")
       give their places to the short ones ("Abl. agent") and the sentence closes up, before anything that
       is on the screen goes. (After the answer the case note still writes the long name out.) */
    if (pageOver() > 0 && !v.classList.contains("lab-ab") && v.querySelector(".scroll .wl-a")) { v.classList.add("lab-ab"); layoutScroll(); applyReserve(); }
    /* last of all, on a second look, the line about it having slipped away goes: the question stays */
    if (pageOver() > 0) { app.classList.add("terse"); applyReserve(); }
    /* On a phone that is still too short for a question with its clue, the button for the next clue
       moves up into the head of the clue note ("cb-up" in the stylesheet): nothing is lost by that, so
       it comes before anything is. (After such a step he takes the room that is left over, and gives the
       page what it still lacks.) */
    function lastStep(name) {
      /* (2.8) not "cb-up" for a tile question: its bar holds Check, so moving the clue button up saves no row
         (and the clue note's head grows to hold the button: measured 16 px more at 320x568) */
      if (wide || (c.tr && name === "cb-up") || pageOver() <= 0 || !v.classList.contains("has-clue")) { return; }
      if (!v.classList.contains(name)) {
        v.classList.add(name);
        app.style.removeProperty("--insp");
        fitInspector();
        applyReserve();
      }
      squeezeInspector(v.lastElementChild, true);
    }
    lastStep("cb-up");
    /* Then a card that carries the long name of a job takes the short one ("Abl. agent" for "Ablative of
       personal agent": see buildAnswers), with a clue on the desk or without. The question under the name
       stays, a screen reader still gets the long name, and the case note writes it out after the answer
       (the cards keep the short one then, so the ones that leave the desk are the ones that were tapped). */
    if (pageOver() > 0 && !v.classList.contains("opt-ab") && v.querySelector(".answers .ol-a")) {
      v.classList.add("opt-ab");
      fitAnswers();
      if (wide) { applyReserve(); } else { app.style.removeProperty("--insp"); fitInspector(); applyReserve(); squeezeInspector(v.lastElementChild, true); }
    }
    /* A choice question can be answered from its prompt alone: its Latin example is the first thing
       that is worth less than the prompt and the answers. So where even all of the above is not enough,
       the evidence makes way (it is back, with its labels, once the answer is in). */
    if (pageOver() > 0 && v.classList.contains("q-choice")) { v.classList.add("no-ev"); hideGloss(); dropLens(); applyReserve(); }
    /* (2.6) A chart cannot make way: it is the question. Its rows close up instead. */
    if (pageOver() > 0 && v.classList.contains("q-chart") && !v.classList.contains("vc-tight")) { v.classList.add("vc-tight"); applyReserve(); }
    /* (on the smallest phones, 320 by 568, a second, closer step; then he gives what height he still can) */
    if (pageOver() > 0 && v.classList.contains("q-chart") && !v.classList.contains("vc-tight2")) {
      v.classList.add("vc-tight2"); applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.9) and where the chart's heading still takes two lines there (a long verb in a long tense: "The imperfect
       of dēmōnstrō"), its Latin word takes the size of the words beside it, and the heading the room at its right
       ("vc-cap"), so that it takes one */
    if (pageOver() > 0 && v.classList.contains("vc-tight2") && !v.classList.contains("vc-cap") && textLines(v.querySelector(".vchart caption")) > 1) {
      v.classList.add("vc-cap"); applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.15) and where the chart is still too tall there (the drill's synopsis: its heading takes two lines even so,
       "A synopsis of doceō: the 3rd person singular", and the page scrolled by 2 px at 320 by 568), its rows close
       up for the last time ("vc-tight3": a line of the forms no taller than its letters) */
    if (pageOver() > 0 && v.classList.contains("vc-tight2") && !v.classList.contains("vc-tight3")) {
      v.classList.add("vc-tight3"); applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* A phone on its side: with a clue at the foot of his column, the column can be too short for his
       bubble. There too the line about the second look goes first, and the question stays. */
    if (lowOn && !app.classList.contains("terse")) {
      fitInspector();
      if (lowOver() > 0) { app.classList.add("terse"); fitInspector(); applyReserve(); }
    }
    /* And then, with a clue on the desk: the cards keep their names and let go of their faces and of the
       questions under the names ("bare"). Only a chart question has steps after this one (below). */
    lastStep("bare");
    /* (2.26) A question on a sentence, with a clue out on the smallest phones held upright (chapter 23's cards can be
       whole clauses of English: "although he had been warned"): where the page still scrolls after all of the above,
       a ruled-out card lets go of its stamp, as it does in a chart question ("no-stamp"): its dashed edge and
       struck-through words still say it is out, and it keeps the height of a card that is in play. It stays until
       the answer, a new question or a new size. (2.33) A question without a sentence has the step too: the "Every
       verb" file asks what a participle means under a verb's whole entry (comprehendō, comprehendere, comprehendī,
       comprehēnsum: four lines of his bubble), and beside its stamp "having been arrested" took a third line. */
    if (!c.tr && !wide && !lowLayout() && pageOver() > 0 && v.classList.contains("bare") && !v.classList.contains("q-chart") && !v.classList.contains("no-stamp") && v.querySelector(".answers .opt.out:not(.has-pic)")) {
      v.classList.add("no-stamp"); applyReserve();
      if (pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.8) A tile question on a narrow screen that is still too short for it (a clue out; or, on the smallest
       phones, a tray of three rows): then the strip that holds the sentence lets go of its Evidence tag and of its
       padding ("tr-bare"; the sentence itself always stays), and then a sentence of three rows closes up its words as
       on the smallest phones, its row a little wider ("tr-close": layoutScroll's "s-close", kept only where it saves
       a row; nothing is taken away). */
    if (c.tr && !wide && pageOver() > 0) {
      if (!v.classList.contains("tr-bare")) { v.classList.add("tr-bare"); applyReserve(); squeezeInspector(v.lastElementChild, true); }
      if (pageOver() > 0 && !v.classList.contains("tr-close") && v.querySelector(".scroll .wu")) { v.classList.add("tr-close"); layoutScroll(); applyReserve(); }
    }
    /* (2.8) The last step, on a phone held upright where a tile question still scrolls (his longest line about a slip
       with a clue out, on a phone of 640 px): he and his bubble take the briefing's small sizes ("tr-small": his
       figure 64 px, the bubble's paddings closer, its lines 20 px apart; the type keeps its 16 px). It stays until the
       answer, a new question or a new size. */
    if (c.tr && !wide && !lowLayout() && pageOver() > 0 && !app.classList.contains("tr-small")) {
      app.classList.add("tr-small");
      app.style.removeProperty("--insp");
      fitInspector();
      tagFit();
      applyReserve();
    }
    /* (2.33) And two more on a short phone held upright, where a tile question with a clue out was up to 82 px too
       tall (375x553 and 360x560: a small phone's browser with its bars on the screen). First the clue note lets go
       of its heading ("Clue 1 of 2": the dots of the clue button say it too, and a screen reader still has it), the
       buttons of the two clues stand beside the words, and the rows of the sentence and of the line close up
       ("tr-slim"). Then he gets as small as his bubble, which lets go of his name ("tr-mini"). The type keeps its
       16 px and the tiles keep their size. Both stay until the answer, a new question or a new size. */
    if (c.tr && !wide && !lowLayout() && pageOver() > 0) {
      if (!v.classList.contains("tr-slim")) { v.classList.add("tr-slim"); applyReserve(); }
      if (pageOver() > 0 && !app.classList.contains("tr-mini")) {
        app.classList.add("tr-mini");
        app.style.removeProperty("--insp");
        fitInspector();
        tagFit();
        applyReserve();
      }
    }
    /* (2.8) Where the page of a tile question still scrolls before the answer (the smallest phones with
       a clue out; a phone on its side, 568x320, where a card question scrolls too), the bar with Check and the clue
       button stays on the screen ("stick") */
    var trDock = c.tr && !wide ? v.querySelector(".tr-dock") : null;
    if (trDock && pageOver() > 0) { trDock.classList.add("stick"); }
    /* (2.6.1) With a clue out, the clue note takes its own room above the chart: where the cards would still go below
       the screen, the chart folds to the empty row and its neighbours, and then, if need be, to the empty row
       alone (foldChart). Before a clue nothing folds. */
    if (pageOver() > 0 && v.classList.contains("q-chart") && v.classList.contains("has-clue") && !v.classList.contains("vc-fold") && foldChart(v, 1)) {
      applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.26.1) Before the chart is left with its empty row alone, he takes his small sizes ("tr-small", until now the
       last step below and nothing else) where that is enough to keep the row's neighbors on the screen. The game
       showed that state already, but only by the way the page had come there: tr-small stays from the first clue,
       where it was the last step, and keeps three rows at the second clue; after a turn of the phone and back, or
       the browser's bar going and coming, it was gone, and the chart folded to one row before it was tried (the
       same question at the same size with three rows or with one). Where his small sizes are not enough,
       everything is put back as it was, and the chart folds on in the order it always had. */
    if (pageOver() > 0 && v.classList.contains("q-chart") && v.classList.contains("has-clue") && v.classList.contains("vc-fold") && !v.classList.contains("vc-fold2") && !wide && !lowLayout() && !app.classList.contains("tr-small")) {
      var css0 = app.style.cssText, min0 = stage.style.minHeight;
      app.classList.add("tr-small");
      app.style.removeProperty("--insp");
      fitInspector();
      tagFit();
      applyReserve();
      if (pageOver() > 0) {
        app.classList.remove("tr-small");
        app.style.cssText = css0;
        fitInspector();
        tagFit();
        stage.style.minHeight = min0;
      }
    }
    if (pageOver() > 0 && v.classList.contains("q-chart") && v.classList.contains("has-clue") && !v.classList.contains("vc-fold2") && foldChart(v, 2)) {
      applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.6.1) and if the cards still go below the screen, a ruled-out card lets go of its stamp, as a card does on a
       crowded desk ("vc-nostamp"): its dashed edge and struck-through form still say it is out, and it keeps the
       height of a card that is in play */
    if (pageOver() > 0 && v.classList.contains("vc-fold2") && !v.classList.contains("vc-nostamp") && v.querySelector(".answers .opt.out:not(.has-pic)")) {
      v.classList.add("vc-nostamp"); applyReserve();
      if (!wide && pageOver() > 0) { squeezeInspector(v.lastElementChild, true); }
    }
    /* (2.15) A chart question that still scrolls after all of that on a phone held upright (the smallest phones: the
       drill's synopsis of a verb with a long entry, "... of this synopsis of intellegō, intellegere, “understand”?",
       five lines of his bubble; 15 px too tall before a clue, 18 px with the first clue out): he and his bubble take
       the small sizes of a tile question ("tr-small"), as the very last step. It stays until the answer, a new
       question or a new size. */
    if (v.classList.contains("q-chart") && !wide && !lowLayout() && pageOver() > 0 && !app.classList.contains("tr-small")) {
      app.classList.add("tr-small");
      app.style.removeProperty("--insp");
      fitInspector();
      tagFit();
      applyReserve();
    }
    fitKeys();
  }
  /* after a quiet while he gets thoughtful and the clue button glints */
  function nudge() {
    var c = R && R.cur;
    if (view !== "play" || !c || c.answered || c.clues > 0 || nbOpen || cfOpen) { return; }
    var b = desk.querySelector('.play-dock [data-action="clue"]:not([disabled])');
    if (!b) { return; }
    mood("think");
    b.classList.add("nudge");
  }

  /* clues: he lays a note on the desk, and his glass visits the words it talks about */
  function clearEvidence() {
    var list = desk.querySelectorAll(".w.ev");
    for (var i = 0; i < list.length; i++) { list[i].classList.remove("ev"); list[i].classList.remove("seen"); }
  }
  /* The words of the sentence a clue is about, in the order it speaks of them. A word counts when the
     clue names it in Latin, names its ending ("-am"), or names it in English ("the roses", "the verb").
     A clue that names nothing is about the mystery word itself, so no clue is left without a ring. */
  function evidenceButtons(clue) {
    var c = R && R.cur, hits = [];
    if (!c || !c.q.words) { return hits; }
    var text = " " + plain(clue.say).toLowerCase() + " ";
    var btns = desk.querySelectorAll(".scroll .w"), LET = /[a-z\u00c0-\u024f]/;
    function find(f, english) {
      var from = 0, p;
      while ((p = text.indexOf(f, from)) >= 0) {
        var rest = text.slice(p + f.length, p + f.length + 3);
        if (!LET.test(text.charAt(p - 1)) && (english ? /^(s|es|d|ed)?([^a-z\u00c0-\u024f]|$)/.test(rest) : !LET.test(rest.charAt(0)))) { return p; }
        from = p + 1;
      }
      return -1;
    }
    c.q.words.forEach(function (w, i) {
      /* the empty slot of a gap question is never visited: a ring there would say "this is the one" */
      if (c.q.gap && w.t) { return; }
      var f = String(w.w).toLowerCase(), at = find(f, false);
      text.replace(/[^a-z\u00c0-\u024f]-([a-z\u00c0-\u024f]+)/g, function (m0, s, pos) {
        if (f.length > s.length && f.slice(-s.length) === s && (at < 0 || pos < at)) { at = pos; }
        return m0;
      });
      if (at < 0) {
        var terms = String(w.g || "").toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-z]+/);
        if (w.r === "verb") { terms.push("verb"); }
        terms.forEach(function (term) {
          if (term.length < 4) { return; }
          var p = find(term, true);
          if (p < 0 && /s$/.test(term)) { p = find(term.slice(0, -1), true); }
          if (p >= 0 && (at < 0 || p < at)) { at = p; }
        });
      }
      if (at >= 0 && btns[i]) { hits.push({ b: btns[i], at: at, i: i }); }
    });
    hits.sort(function (x, y) { return x.at - y.at || x.i - y.i; });
    var out = hits.slice(0, 3).map(function (h) { return h.b; });
    if (!out.length) { var tb = desk.querySelector(".scroll .w.t:not(.gap)"); if (tb) { out.push(tb); } }
    return out;
  }
  function showClue(n, fresh) {
    var c = R.cur, q = c.q, total = q.clues.length, clue = q.clues[n - 1];
    var v = desk.querySelector(".v-play");
    if (!clue || !v) { return; }
    var a = document.activeElement, i, k;
    var hadFocus = !!(a && a.getAttribute && (a.getAttribute("data-action") === "clue" || a.hasAttribute("data-clue-tab")));
    var wasTab = !!(a && a.hasAttribute && a.hasAttribute("data-clue-tab"));
    stepClose(false);
    var marks = flipMark(v);
    var note = v.querySelector(".clue-note");
    if (!note) {
      note = el("section", "clue-note");
      note.setAttribute("aria-label", "The Inspector\u2019s clues");
      v.insertBefore(note, v.firstChild);
      v.classList.add("has-clue");
    }
    var h = '<div class="cn-head' + (c.clues < total ? " more" : "") + '"><span class="cn-tag">' + icon("glass") + "<span>Clue " + n + " of " + total + "</span></span>";
    if (c.clues > 1) {
      h += '<span class="cn-tabs">';
      for (i = 1; i <= c.clues; i++) { h += '<button type="button" class="cn-tab" data-clue-tab="' + i + '" aria-pressed="' + (i === n ? "true" : "false") + '" aria-label="Show clue ' + i + '">' + i + "</button>"; }
      h += "</span>";
    }
    note.innerHTML = h + '</div><div class="cn-text"></div>';
    dropLens();
    clearEvidence();
    if (!fresh) { for (k in c.out) { if (c.out[k]) { stampOut(k, false); } } }
    syncClueBtn();
    var btns = evidenceButtons(clue);
    say([{ html: clue.say, type: fresh }], {
      into: note.querySelector(".cn-text"), live: false,
      onDone: function () {
        if (c.answered || R.cur !== c) { return; }
        /* (where the evidence had to make way on a very short screen there is nothing to visit) */
        tourEvidence(v.classList.contains("no-ev") ? [] : btns, fresh, function () {
          if (!fresh || c.answered || R.cur !== c) { return; }
          mood("think");
          outKeys(clue).forEach(function (key) { stampOut(key, true); });
          /* (a stamp makes its card a little taller: the screen is fitted once more) */
          fitPlay();
        });
      }
    });
    announce("Clue " + n + " of " + total + ". " + plain(clue.say) + (fresh && c.tr ? trOutLine(c, clue) : "") + (n === total && fresh ? " " + plain(L.noMoreClues) : ""));
    fitPlay();
    flipGlide(marks);
    if (hadFocus) {
      var f = wasTab ? note.querySelector('.cn-tab[aria-pressed="true"]') : null;
      if (!f) { f = desk.querySelector('.play-dock [data-action="clue"]:not([disabled])') || desk.querySelector(".answers .opt:not(:disabled)") || desk.querySelector('.tr-tray .tile[tabindex="0"]:not(:disabled)'); }
      try { if (f) { f.focus({ preventScroll: true }); } } catch (e) { /* ignore */ }
    }
  }
  function askClue(force) {
    var c = R && R.cur;
    if (view !== "play" || !c || c.answered) { return; }
    var total = c.q.clues ? c.q.clues.length : 0, t = now(), k;
    if (c.clues >= total) { return; }
    /* one press, one clue: a double tap must not spend the second clue before the first can be read (force: the
       clue that opens by itself after a tile question's second wrong check, 2.8) */
    if (force !== true && c.clueAt && (t - c.clueAt < 450 || (!speech.done && speech.box !== bText))) { return; }
    for (k in c.out) { if (c.out[k]) { stampOut(k, false); } }
    var clue = c.q.clues[c.clues];
    c.clues++;
    c.clueAt = t;
    R.clues++;
    outKeys(clue).forEach(function (key) { c.out[key] = true; });
    hideGloss();
    Sfx.play("clue");
    mood("search");
    showClue(c.clues, true);
  }

  /* answering */
  /* ------------------------------------------- a wrong pick has an alibi (request 7)
     After a wrong pick the child is told why THAT card is not it, before the right answer and its
     reason. It is the Inspector who says it, right after his line ("Close, but that suspect has an
     alibi." "Why not Dative? ..."), and his words are where he is: in his bubble while he stands on
     the stage (there they take the place of the question he asked, so the case note keeps its size),
     and in the case note, first thing under his line, once he has hopped into it on a phone.
     The text is the data's (question.whyNot[key of the card]) and is never written here. A question
     that has none for the card gets the right answer and its reason only, as before. */
  function whyNot(q, k) {
    var t = q && q.whyNot && typeof q.whyNot === "object" && k !== q.answer && Object.prototype.hasOwnProperty.call(q.whyNot, k) ? q.whyNot[k] : "";
    return typeof t === "string" ? t : "";
  }
  function alibiOf(c) {
    if (!c || !c.answered || c.ok) { return null; }
    var o = optByKey(c.opts, c.picked), t = o ? whyNot(c.q, c.picked) : "";
    return t ? { o: o, text: t } : null;
  }
  /* "Why not Dative?" as data-style text: a Latin form is in italics, as everywhere */
  function alibiAsk(o) { return "Why not " + (o.latin ? "<i>" + plain(o.label) + "</i>" : plain(o.label)) + "?"; }
  /* ------------------------------------------- the "Why?" note (2.14.2)
     After an answer the case note holds the verdict and one button, (i) "Why?". What teaches stands in a note
     of its own that opens from that button: why the picked card is not it, why the right one is, and the
     reminder that the question comes back (for a tile question: the first line with its slip, the answer, the
     reason). The texts are the data's, as before; only their place changed, so that the screen is not full of
     writing before anyone asks for it.
     - Beside the Inspector (two columns) the note drops down from the case note, as wide as the note; where
       there is no room under the case note it stands above it. (A case note that shares its row with a picture
       and Next: as wide as the row, from the end of the case note's lines.) A mouse opens it by pointing at
       the button, and it goes when the pointer leaves the button; so opened it takes no clicks, and Next is
       where it was. A click or a tap pins it; then any click or tap closes it, and so does Escape.
     - On a single-column screen (and where the note has no room beside the case note) it is a sheet that rises
       from just above the Next bar, which stays in reach. A tap opens it; its Close, a tap beside it, Escape
       and Next close it. It covers the case note whole or not at all, and scrolls inside only when it is
       taller than the room between the top bar and the Next bar.
     Pointing is the pointer moving on the button: the case note comes up where the answer cards were, and a
     button that appears under a pointer at rest opens nothing. A note that was closed by a press does not open
     again while the pointer stays on the button.
     One note for the whole game (.why-pop, made at the first answer): it is filled when a question is answered
     and closes with every change of screen. Its texts are still announced when the answer is given, as before
     (announce). The key W opens and closes the note. */
  var why = { el: null, card: null, body: null, btn: null, sheet: null, on: false, pinned: false, wide: false, up: false, mute: false, flat: false, timer: 0, wait: 0, born: 0, raf: 0, watch: 0 };
  var whyHover = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  function whyButton() {
    return '<button type="button" class="why-btn" data-action="why" aria-expanded="false" aria-controls="whyNote" aria-haspopup="dialog" aria-keyshortcuts="W"><span class="why-i" aria-hidden="true">i</span><span class="why-t">Why?</span></button>';
  }
  /* The Close of a note answers the finger itself, when it is lifted: it does not wait for the click that the browser
     makes of a tap afterwards (on an iPhone the X of some notes was pressed and nothing came of it). The press is
     remembered like every other (strayTap), and no click follows it. A finger that has moved is scrolling. The mouse,
     the keys and a screen reader still press it with a click. */
  function closeByTouch(btn, close) {
    var x = 0, y = 0;
    btn.addEventListener("touchstart", function (e) { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    btn.addEventListener("touchend", function (e) {
      var p = e.changedTouches[0], g = { detail: 1, clientX: p.clientX, clientY: p.clientY };
      if (!e.cancelable || e.touches.length || Math.abs(p.clientX - x) > 14 || Math.abs(p.clientY - y) > 14) { return; }
      e.preventDefault();
      if (strayTap(g, btn)) { return; }
      Sfx.play("tap");
      close();
    });
  }
  function whyMake() {
    if (why.el) { return; }
    var p = el("div", "why-pop");
    p.id = "whyNote";
    p.hidden = true;
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-label", "Why");
    p.innerHTML = '<div class="wp-scrim"></div><div class="wp-card" tabindex="-1"><span class="wp-arrow" aria-hidden="true"></span>' +
      '<p class="wp-h" aria-hidden="true"><span class="why-i">i</span>Why?</p><button type="button" class="wp-x" data-action="why-close" aria-label="Close">' + icon("x") + '</button><div class="wp-body"></div></div>';
    app.appendChild(p);
    why.el = p; why.card = p.querySelector(".wp-card"); why.body = p.querySelector(".wp-body");
    closeByTouch(p.querySelector(".wp-x"), ACT["why-close"]);
    /* (the sheet's top edge, above its title row and out of the X's reach, closes it like the veil beside it) */
    why.card.addEventListener("click", function (e) {
      if (e.target !== why.card || why.wide || e.clientY > why.card.getBoundingClientRect().top + 8) { return; }
      lastTap = { t: now(), x: e.clientX, y: e.clientY, el: why.card };
      whyClose(false, true);
    });
    /* (a tap beside the sheet only closes it; it is remembered like a tap on a button: strayTap) */
    p.querySelector(".wp-scrim").addEventListener("click", function (e) { lastTap = { t: now(), x: e.clientX, y: e.clientY, el: p }; whyClose(false, true); });
  }
  /* the case note is on the desk: its button gets the note's texts */
  /* (2.17: bare, for a miss on the results screen: its button answers a pointer by itself, see missHover) */
  function whyArm(sheet, html, bare) {
    var b = sheet ? sheet.querySelector(".why-btn") : null;
    whyDrop();
    if (!b || !html) { return; }
    whyMake();
    why.body.innerHTML = html;
    why.body.classList.toggle("one", why.body.querySelectorAll(".wp-part").length < 2);
    why.btn = b; why.sheet = sheet; why.born = now();
    if (whyHover && !bare) {
      b.addEventListener("mousemove", function () { if (!why.on && !why.mute && !why.flat && why.btn === b) { whyOpen(false); } });
      b.addEventListener("mouseenter", function () { clearTimeout(why.timer); });
      b.addEventListener("mouseleave", function () { why.mute = false; clearTimeout(why.timer); why.timer = setTimeout(function () { if (why.on && !why.pinned && why.btn === b) { whyClose(false); } }, 160); });
    }
  }
  function whyDrop() {
    whyClose(false);
    why.btn = null; why.sheet = null; why.mute = false; why.flat = false;
    if (why.body) { why.body.textContent = ""; }
  }
  function whyFocus() { try { why.card.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  function whyOpen(pin) {
    var b = why.btn;
    if (!b || !why.el || !b.isConnected || (view !== "play" && view !== "results")) { return; }
    /* (the case note is still sliding into place: the note opens where the case note will stand) */
    var early = reduced() ? 0 : 340 - (now() - why.born);
    clearTimeout(why.wait);
    if (early > 0) { why.wait = setTimeout(function () { if (why.btn === b && (pin || b.matches(":hover"))) { whyOpen(pin); } }, early); return; }
    if (why.on) {
      if (pin && !why.pinned) { why.pinned = true; why.el.classList.add("pinned"); whyFocus(); }
      return;
    }
    hideGloss();
    audioClose(false);
    why.on = true; why.pinned = !!pin;
    why.el.hidden = false;
    why.el.classList.toggle("pinned", !!pin);
    b.setAttribute("aria-expanded", "true");
    whyPlace();
    /* pointing opens the note beside the case note only: a sheet over the desk is for a press */
    if (!pin && !why.wide) { why.flat = true; whyClose(false); return; }
    if (pin) { whyFocus(); }
    lookAtNode(why.card, 1500);
    whyWatch(700);
  }
  function whyClose(refocus, pressed) {
    clearTimeout(why.wait);
    clearTimeout(why.timer);
    if (!why.on) { return; }
    var b = why.btn;
    why.on = false; why.pinned = false;
    if (pressed) { why.mute = true; }
    why.el.hidden = true;
    why.el.classList.remove("pinned");
    if (b) { b.setAttribute("aria-expanded", "false"); }
    if (refocus && b && b.isConnected) { try { b.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    if (R && R.cur && R.cur.act && R.cur.act.late) { setTimeout(actLate, 0); }
  }
  function whyToggle() { if (why.on && why.pinned) { whyClose(false, true); } else { why.mute = false; whyOpen(true); } }
  function whyPlace() {
    var s = why.sheet, b = why.btn, p = why.el, card = why.card;
    if (!why.on || !s || !b || !s.isConnected) { return; }
    var cs = card.style, ih = pageHigh(), iw = document.documentElement.clientWidth;
    cs.left = cs.right = cs.top = cs.width = cs.minHeight = cs.maxHeight = "";
    p.style.bottom = p.style.left = "";
    p.classList.remove("wide"); p.classList.remove("up");
    var sr = s.getBoundingClientRect(), br = b.getBoundingClientRect(), wide = false, up = false, top = 0, hh;
    var bar = $("topbar"), floor = bar ? bar.getBoundingClientRect().bottom + 8 : 8;
    if (wideLayout()) {
      /* beside the Inspector: under the case note, or above it where there is no room under it. Where the case
         note shares its row on the desk (a picture of the sentence and Next stand beside it, and the case note
         is as tall as the two), the note is as wide as the row and hangs from the end of the case note's own
         lines, over the part of the row that holds no writing: so it does not have to stand on the Latin. */
      p.classList.add("wide");
      var nx = primaryBtn(), nb = nx ? nx.getBoundingClientRect() : null, dr = desk.getBoundingClientRect(), x2 = sr.right, foot = sr.bottom;
      if (nb && nb.left >= sr.right - 1 && nb.left < dr.right - 8 && nb.top < sr.bottom && nb.bottom > sr.top) {
        var low = sr.top;
        Array.prototype.forEach.call(s.children, function (k) { if (k.getClientRects().length) { low = Math.max(low, k.getBoundingClientRect().bottom); } });
        x2 = Math.max(x2, nb.right);
        foot = Math.min(sr.bottom, low + (parseFloat(getComputedStyle(s).paddingBottom) || 0));
      }
      /* (a sentence that is acted out: the case note is only a mark there, and its note is as wide as the desk) */
      var vr = s.parentNode && s.parentNode.classList.contains("has-act") ? s.parentNode.getBoundingClientRect() : null, xl = vr ? vr.left : sr.left;
      if (vr) { x2 = vr.right; foot = sr.bottom; }
      cs.left = Math.round(xl) + "px"; cs.width = Math.round(x2 - xl) + "px";
      hh = card.offsetHeight;
      if (foot + 12 + hh <= ih - 8) { wide = true; top = foot + 12; }
      else if (sr.top - 12 - hh >= floor) { wide = true; up = true; top = sr.top - 12 - hh; }
      if (wide) {
        cs.top = Math.round(top) + "px";
        cs.setProperty("--ax", Math.round(br.left + br.width / 2 - xl) + "px");
        if (up) { p.classList.add("up"); }
      } else { p.classList.remove("wide"); cs.left = cs.width = ""; }
    }
    if (!wide) {
      /* a sheet over the desk's column, from just above the Next bar (where Next stands beside the desk, a phone
         on its side, from the foot of the screen); it may rise as far as the top bar, and scrolls inside past that */
      var next = primaryBtn(), nr = next ? next.getBoundingClientRect() : null, dk = desk.getBoundingClientRect();
      /* (2.17) (the results screen has no Next bar: there too the sheet rises from the foot of the screen) */
      var beside = view !== "play" || !(nr && nr.right > dk.left + 8 && nr.left < dk.right - 8), nt = beside ? ih + 2 : nr.top, pl = beside ? Math.max(0, Math.round(dk.left)) : 0;
      p.style.bottom = Math.max(0, Math.round(ih - nt + 10)) + "px";
      /* (beside the desk Next stays in reach too: the veil lies on the desk's column only) */
      p.style.left = pl + "px";
      cs.left = Math.max(8, Math.round(dk.left + 8)) - pl + "px"; cs.right = Math.max(8, Math.round(iw - dk.right + 8)) + "px";
      var ph = p.getBoundingClientRect().height;
      cs.maxHeight = Math.max(120, Math.round(ph - floor)) + "px";
      /* the sheet covers the case note whole or not at all, however high the case note begins (as far up as the
         sheet may rise), and the veil is deep only around the sheet */
      var ct = ph - card.offsetHeight, wt = Math.max(floor, sr.top - 6);
      if (ct < sr.bottom + 6 && ct > wt) { cs.minHeight = Math.round(ph - wt) + "px"; ct = wt; }
      p.style.setProperty("--wt", Math.round(ct) + "px");
    }
    why.wide = wide; why.up = up;
  }
  /* the window changed size, or the page moved under the note: it is placed again (a note opened by pointing
     that has no room beside the case note any more closes) */
  function whyAgain() {
    if (!why.on) { return; }
    if (!why.btn || !why.btn.isConnected) { whyClose(false); return; }
    whyPlace();
    if (!why.pinned && !why.wide) { whyClose(false); }
  }
  /* While the screen settles the open note follows the case note and the Next bar: a phone that is turned is
     fitted again in steps (the picture comes back, the page moves), and so is a window that changes size. For
     that long the two are looked at once a frame, and the note is placed again when one of them has moved. */
  function whyWatch(ms) {
    var end = now() + ms, last = "";
    if (!why.on || !window.requestAnimationFrame) { return; }
    if (why.watch) { cancelAnimationFrame(why.watch); }
    (function tick() {
      why.watch = 0;
      if (!why.on) { return; }
      var s = why.sheet, n = primaryBtn(), a = s && s.isConnected ? s.getBoundingClientRect() : null, b = n ? n.getBoundingClientRect() : null;
      var k = a ? [Math.round(a.left), Math.round(a.top), Math.round(a.width), Math.round(a.height), b ? Math.round(b.left) : 0, b ? Math.round(b.top) : 0, window.innerWidth, pageHigh()].join() : "";
      if (last && k !== last) { whyAgain(); }
      last = k;
      if (why.on && now() < end) { why.watch = requestAnimationFrame(tick); }
    })();
  }
  window.addEventListener("scroll", function () {
    if (!why.on || why.raf || !window.requestAnimationFrame) { return; }
    why.raf = requestAnimationFrame(function () { why.raf = 0; whyAgain(); });
  }, { passive: true });
  /* a pinned note beside the case note: any click or tap closes it (and then does what it does elsewhere: Next
     is one click away; a click on the note itself only closes it) */
  document.addEventListener("click", function (e) {
    if (!why.on || !why.pinned || !why.wide) { return; }
    if (e.target && e.target.closest && (e.target.closest(".why-btn") || e.target.closest(".act-in"))) { return; }     /* (the scene in the note plays on and stops) */
    whyClose(false, true);
  }, true);
  /* (a note closed by a press may open by pointing again once the pointer has moved anywhere but on its button) */
  if (whyHover) { document.addEventListener("mousemove", function (e) { if (why.mute && !(e.target && e.target.closest && e.target.closest(".why-btn"))) { why.mute = false; } }, true); }

  /* ---------------------------------------------------------------------------------------------------------
     (2.17) "Why?" on a miss of the results screen. A note about a miss keeps its question, the answer and "Fixed
     on the second look"; its reasons (why not the picked card, why the right one; for a tile question the first
     line with its slip, the answer and its reason) stand in the game's one "Why?" note, which opens from the
     miss's own (i) "Why?" button as it does from a case note: a sheet from the foot of the screen in one column;
     beside the Inspector a note under the miss (or above it), opened by pointing too. The texts are the data's,
     as before; only their place changed. */
  var missWhys = [];
  function missButton(html) {
    if (!html) { return ""; }
    missWhys.push(html);
    return '<button type="button" class="why-btn" data-action="why-miss" data-miss="' + (missWhys.length - 1) + '" aria-expanded="false" aria-controls="whyNote" aria-haspopup="dialog"><span class="why-i" aria-hidden="true">i</span><span class="why-t">Why?</span></button>';
  }
  /* the note gets the texts of the miss whose button is b */
  function missArm(b) {
    var art = b && b.closest ? b.closest(".miss") : null, html = b ? missWhys[+b.getAttribute("data-miss")] : "";
    if (!art || !html || view !== "results") { return false; }
    /* (the note is in place at once: no case note slides in here) */
    if (why.btn !== b) { whyArm(art, html, true); why.born = 0; }
    return why.btn === b;
  }
  function missWhy(b) {
    if (why.on && why.pinned && why.btn === b) { whyClose(false, true); return; }
    if (missArm(b)) { why.mute = false; whyOpen(true); }
  }
  /* (pointing at a miss's button opens its note, as on a case note; a note that is pinned stays) */
  function missHover(v) {
    if (!whyHover) { return; }
    Array.prototype.forEach.call(v.querySelectorAll('.miss .why-btn[data-action="why-miss"]'), function (b) {
      b.addEventListener("mousemove", function () {
        if (why.mute || (why.on && (why.pinned || why.btn === b)) || (why.flat && why.btn === b)) { return; }
        if (missArm(b)) { whyOpen(false); }
      });
      b.addEventListener("mouseenter", function () { clearTimeout(why.timer); });
      b.addEventListener("mouseleave", function () { why.mute = false; clearTimeout(why.timer); why.timer = setTimeout(function () { if (why.on && !why.pinned && why.btn === b) { whyClose(false); } }, 160); });
    });
  }

  /* ---------------------------------------------------------------------------------------------------------
     (2.17) The steps' note. On a question the detective's three steps are three chips and an (i); the text of a
     step stands in a note that opens from them, so that the screen is not full of writing before anyone asks for
     it. (The training case still writes the steps out: there they are the lesson.)
     - In one column (phones, tablets held upright): ONE step in a small note under the chips, with its chip
       marked, so that the sentence the step is about stays in sight. The note says which step of how many it
       is, and its button goes on to the next ("Got it" after the last). A tap on a chip shows that step, a tap
       on the (i) the first. Its Close, Escape, a tap on the chip on show or on the (i), and a tap anywhere else
       close it.
     - Beside the Inspector (two columns): the three steps side by side under the chips. A mouse opens the note
       by pointing at the (i) (the pointer moving on it, as for the "Why?" note), and it goes when the pointer
       leaves the (i); so opened it takes no clicks. A click or a tap on the (i) or on a chip pins it; then a
       press on the note, on the (i), on a chip or anywhere else closes it, and so does Escape.
     A press beside a pinned note ONLY closes it, on every screen: it never answers the question, spends a clue
     or opens anything (the note lies over the answer cards). A key is no press: the number of an answer or the
     clue's key does its work, and the note goes.
     One note for the whole game (.step-pop, made with the first chips). It closes with a clue, with the answer
     and with every change of screen. */
  var STEP_UI = { about: "How the three steps work", label: "The detective method", of: "Step {n} of {t}", next: "Step {n}", done: "Got it" };
  var step = { el: null, card: null, body: null, on: false, pinned: false, all: false, i: 0, from: null, mute: false, timer: 0, raf: 0 };
  /* the chips of the question on the desk, while they are on show */
  function stepStrip() {
    var c = view === "play" && R ? R.cur : null, m = c && !c.answered ? desk.querySelector(".v-play .method") : null;
    return m && m.getClientRects().length ? m : null;
  }
  function stepMake() {
    if (step.el) { return; }
    var p = el("div", "step-pop");
    p.id = "stepNote";
    p.hidden = true;
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-label", STEP_UI.label);
    p.innerHTML = '<div class="wp-card" tabindex="-1"><span class="wp-arrow" aria-hidden="true"></span><button type="button" class="wp-x" data-action="step-close" aria-label="Close">' + icon("x") + '</button><div class="wp-body"></div></div>';
    app.appendChild(p);
    step.el = p; step.card = p.querySelector(".wp-card"); step.body = p.querySelector(".wp-body");
    closeByTouch(p.querySelector(".wp-x"), ACT["step-close"]);
  }
  /* the note's texts, and what the chips and the (i) say about it */
  function stepFill(m) {
    var list = methodOf(R.file), n = list.length, i = step.i, h = "";
    function part(st, k) { return '<div class="wp-part"><p class="wp-ask"><b class="sp-n">' + (k + 1) + "</b><b>" + txt(st.title) + '</b></p><p class="wp-text">' + txt(st.text) + "</p></div>"; }
    if (step.all) { list.forEach(function (st, k) { h += part(st, k); }); }
    else {
      h = part(list[i], i) + '<p class="sp-foot"><span class="sp-of">' + esc(fill(STEP_UI.of, { n: i + 1, t: n })) + '</span><button type="button" class="why-btn sp-next' + (i < n - 1 ? "" : " sp-done") + '" data-action="step-next"><span>' +
        esc(i < n - 1 ? fill(STEP_UI.next, { n: i + 2 }) : STEP_UI.done) + "</span>" + (i < n - 1 ? icon("next") : "") + "</button></p>";
    }
    step.body.innerHTML = h;
    step.card.style.setProperty("--n", String(n));
    step.el.classList.toggle("all", step.all);
    step.el.classList.toggle("one", !step.all);
    Array.prototype.forEach.call(m.querySelectorAll("[data-step]"), function (b) {
      var k = b.getAttribute("data-step"), on = k === "i" || step.all || +k === i;
      b.setAttribute("aria-expanded", on ? "true" : "false");
      if (k !== "i") { b.parentNode.classList.toggle("on", !step.all && +k === i); }
    });
  }
  /* under the chips, as wide as the sentence's strip, its arrow at the (i); where there is no room under the chips
     it stands as low as the screen lets it (and scrolls inside if it is taller than the screen) */
  function stepPlace() {
    var m = stepStrip();
    if (!step.on || !m) { return false; }
    var card = step.card, cs = card.style, ih = pageHigh();
    var box = desk.querySelector(".v-play .scroll") || m, br = box.getBoundingClientRect(), mr = m.getBoundingClientRect(), ib = m.querySelector('[data-step="i"]'), ir = (ib || m).getBoundingClientRect();
    var bar = $("topbar"), floor = bar ? bar.getBoundingClientRect().bottom + 8 : 8;
    cs.maxHeight = "";
    cs.left = Math.round(br.left) + "px"; cs.width = Math.round(br.width) + "px";
    step.el.classList.remove("tall");
    var hh = card.offsetHeight, top = mr.bottom + 12, low = top + hh > ih - 8, tall = false;
    if (low) {
      top = Math.max(floor, ih - 8 - hh);
      tall = top + hh > ih - 8;
      if (tall) { cs.maxHeight = Math.max(120, Math.round(ih - 8 - top)) + "px"; }
    }
    cs.top = Math.round(top) + "px";
    cs.setProperty("--ax", Math.round(ir.left + ir.width / 2 - br.left) + "px");
    step.el.classList.toggle("low", low);
    step.el.classList.toggle("tall", tall);
    return true;
  }
  function stepOpen(i, pin, from) {
    var m = stepStrip(), list = m ? methodOf(R.file) : null;
    if (!m || !list || !list.length) { return; }
    stepMake();
    if (!step.on) { hideGloss(); audioClose(false); }
    step.all = wideLayout();
    step.i = Math.max(0, Math.min(list.length - 1, i || 0));
    step.on = true; step.pinned = !!pin;
    if (from) { step.from = from; }
    step.el.hidden = false;
    step.el.classList.toggle("pinned", !!pin);
    stepFill(m);
    stepPlace();
    if (pin) { try { step.card.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    lookAtNode(step.card, 1500);
  }
  function stepClose(refocus, pressed) {
    clearTimeout(step.timer);
    if (!step.on) { return; }
    var from = step.from;
    step.on = false; step.pinned = false; step.from = null;
    if (pressed) { step.mute = true; }
    step.el.hidden = true;
    step.el.classList.remove("pinned");
    Array.prototype.forEach.call(desk.querySelectorAll(".method [data-step]"), function (b) { b.setAttribute("aria-expanded", "false"); b.parentNode.classList.remove("on"); });
    if (refocus && from && from.isConnected) { try { from.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  /* a press on a chip or on the (i) */
  function stepPress(t) {
    var k = t.getAttribute("data-step"), i = k === "i" ? -1 : +k, m = stepStrip();
    if (!m) { return; }
    if (step.on && step.pinned) {
      if (step.all || i < 0 || i === step.i) { stepClose(false, true); return; }
      step.i = i;
      stepFill(m);
      stepPlace();
      return;
    }
    step.mute = false;
    stepOpen(i < 0 ? 0 : i, true, t);
  }
  /* the note's own button: the next step, and after the last one the note closes */
  function stepNext() {
    var m = stepStrip(), n = m ? methodOf(R.file).length : 0;
    if (!step.on || !m) { stepClose(false); return; }
    if (step.all || step.i >= n - 1) { stepClose(true, true); return; }
    step.i++;
    stepFill(m);
    stepPlace();
    var b = step.body.querySelector(".sp-next");
    try { if (b) { b.focus({ preventScroll: true }); } } catch (e) { /* ignore */ }
  }
  /* the window changed size, or the page moved under the note: it is placed again (it closes where the chips are
     gone, or where one column became two) */
  function stepAgain() {
    if (!step.on) { return; }
    if (!stepStrip() || wideLayout() !== step.all) { stepClose(false); return; }
    stepPlace();
  }
  /* (the (i) of a question's chips answers a pointer beside the Inspector: the pointer moving on it opens the note,
     and a note that was closed by a press does not open again while the pointer stays there) */
  function stepArm(m) {
    /* (the chips name the note they open: it is there, hidden, from the first chips on) */
    stepMake();
    var b = whyHover && m ? m.querySelector('[data-step="i"]') : null;
    if (!b) { return; }
    b.addEventListener("mousemove", function () { if (!step.on && !step.mute && wideLayout()) { stepOpen(0, false, null); } });
    b.addEventListener("mouseenter", function () { clearTimeout(step.timer); });
    b.addEventListener("mouseleave", function () { step.mute = false; clearTimeout(step.timer); step.timer = setTimeout(function () { if (step.on && !step.pinned) { stepClose(false); } }, 160); });
  }
  if (whyHover) { document.addEventListener("mousemove", function (e) { if (step.mute && !(e.target && e.target.closest && e.target.closest('[data-step="i"]'))) { step.mute = false; } }, true); }
  /* A pinned note: a press anywhere but on the chips and the (i), and in one column in the note itself (its buttons
     are there), closes it, and does nothing else: the press is not passed on, and it is remembered like a tap on
     a button (strayTap), so that the second tap of a double tap does not land on what lay under the note. A click
     that a key made (detail 0: the number of an answer, the clue's key, Enter) closes the note and goes on. This
     listener is added before the guard's, so it hears a click first. */
  document.addEventListener("click", function (e) {
    if (!step.on || !step.pinned) { return; }
    var t = e.target, inside = t && t.closest ? t.closest(".step-pop .wp-card") : null;
    if (t && t.closest && t.closest(".method [data-step]")) { return; }
    if (inside && !step.all) { return; }
    stepClose(false, true);
    if (e.detail === 0 && !inside) { return; }
    lastTap = { t: now(), x: e.clientX, y: e.clientY, el: step.el };
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
  window.addEventListener("scroll", function () {
    if (!step.on || step.raf || !window.requestAnimationFrame) { return; }
    step.raf = requestAnimationFrame(function () { step.raf = 0; stepAgain(); });
  }, { passive: true });

  /* (2.17) A tall phone used to write the three steps out under the sentence. They are chips now, and the room they
     gave back is the Inspector's: during a question he stands whole there, as in the training case, wherever the
     page has the room for him together with the tallest line he has still to say. He stands so on every kind of
     question, so that the desk does not move from one question to the next. He is the first to make way: where
     the page would be too long (a long question, a clue on the desk) he is the bust again, and the screen is laid
     out as it always was; at the answer he is as he always was too. The stylesheet sizes him (.app.i-whole, for
     the same screens as mqTall). */
  var mqTall = mq("(min-height: 800px) and (max-width: 599.98px)");
  /* he stops standing whole (the answer, another screen) */
  function wholeOff() {
    if (!app.classList.contains("i-whole")) { return; }
    app.classList.remove("i-whole");
    app.style.removeProperty("--insp");
    fitInspector();
  }
  /* fitPlay asks, before anything else gives way: can he stand whole here? His box is given the whole size first
     and the page is measured with it; the drawing follows only where his size really changes, so a question that
     has no room for him whole shows no trace of the try. Once he has made way on a question he stays the bust
     until the next one (c.noWhole): what the desk gave up after him (the steps' strip, the long names) must not
     become his room. A new size of the window starts afresh (refit). */
  function tryWhole(c) {
    var was = app.classList.contains("i-whole");
    if (view !== "play" || docked || !mqTall.matches || c.noWhole) { if (was) { wholeOff(); } return; }
    var kept = app.style.getPropertyValue("--insp");
    if (!was) { app.classList.add("i-whole"); app.style.removeProperty("--insp"); }
    applyReserve(true);
    if (pageOver() > 0) {
      c.noWhole = true;
      app.classList.remove("i-whole");
      if (was) { app.style.removeProperty("--insp"); fitInspector(); }
      else if (kept) { app.style.setProperty("--insp", kept); }
      return;
    }
    if (!was) { fitInspector(); }
  }

  function buildSheet(c, ok) {
    var q = c.q, right = optByKey(c.opts, q.answer), mine = optByKey(c.opts, c.picked), al = alibiOf(c);
    var s = el("section", "sheet " + (ok ? "good" : "bad")), h = "", w = "", job = right ? jobOf(right) : "";
    s.setAttribute("aria-label", "What the Inspector found");
    var jobHtml = job ? '<span class="sh-job">' + esc(job) + "</span>" : "";
    /* (2.14.2) In the "Why?" note: why the picked card is not it (the question's own text for that card, where it
       has one: request 7), why the right one is, and that the question comes back */
    if (al) { w += '<div class="wp-part wp-no"><p class="wp-ask"><b>Why not</b><span class="wp-q">' + optionChip(mine, "no") + '<b>?</b></span></p><p class="wp-text">' + rich(al.text) + "</p></div>"; }
    if (plain(q.why)) { w += '<div class="wp-part wp-yes"><p class="wp-ask"><b>Why</b><span class="wp-q">' + (right ? optionChip(right, "") : "") + '<b>?</b></span></p><p class="wp-text">' + rich(q.why) + "</p></div>"; }
    if (w && !ok && !c.retry) { w += '<p class="wp-note">' + icon("replay") + "<span>" + esc(L.retryNote) + "</span></p>"; }
    c.why = w;
    if (w) { s.classList.add("has-why"); }
    /* the note: the verdict mark, "Not X / It is Y" (or "Correct Y"), and the (i) "Why?" button. (2.15) A chip of the
       verdict carries the short name of its job too, for trimAnswered's last step ("ver-ab"). */
    h += '<div class="sh-head"><div class="sh-insp"></div><span class="sh-ic">' + icon(ok ? "check" : "x") + '</span><div class="sh-ttl"><div class="sh-say"></div>' +
      (ok ? '<p class="sh-line"><b>' + (c.retry ? "Got it this time" : "Correct") + "</b>" + optionChip(right, "pop", true) + jobHtml + "</p>"
        : '<p class="sh-line sh-not"><b>Not</b>' + optionChip(mine, "no", true) + '</p><p class="sh-line sh-is"><b>It is</b>' + optionChip(right, "pop", true) + jobHtml + "</p>") + "</div>" + (w ? whyButton() : "") + "</div>";
    h += '<p class="sh-q"><b>The question:</b> ' + rich(q.prompt) + "</p>";
    s.innerHTML = h;
    return s;
  }
  /* the answers make way for the case note, but not before the tapped card has been seen to get its mark */
  function ghostAnswers(box, rect, v) {
    if (reduced() || !rect.width) { return; }
    var g = box.cloneNode(true), list = g.querySelectorAll("button"), vr = v.getBoundingClientRect(), sheet = v.querySelector(".sheet");
    for (var i = 0; i < list.length; i++) { list[i].removeAttribute("data-k"); list[i].removeAttribute("data-tile"); list[i].removeAttribute("data-line"); list[i].removeAttribute("data-id"); list[i].setAttribute("tabindex", "-1"); list[i].disabled = true; }
    g.className += " ghost";
    g.setAttribute("aria-hidden", "true");
    g.removeAttribute("role");
    g.removeAttribute("aria-label");
    var top = sheet ? sheet.getBoundingClientRect().top - vr.top : rect.top - vr.top;
    g.style.left = (rect.left - vr.left) + "px";
    g.style.top = top + "px";
    g.style.width = rect.width + "px";
    g.style.height = rect.height + "px";
    g.style.setProperty("--dy", (rect.top - vr.top - top).toFixed(1) + "px");
    v.appendChild(g);
    setTimeout(function () { if (g.parentNode) { g.parentNode.removeChild(g); } }, 620);
  }
  /* what he says about the answer: in his bubble, above the question he asked, or (when the scene has
     folded away on a small phone) beside him in the case note. (2.14.2: the alibi of a wrong pick is in the
     "Why?" note, so the question he asked stays in his bubble after a wrong pick too.) */
  function reactionParts(inNote) {
    var c = R.cur, parts = [{ html: c.line, cls: "b-lead" }];
    if (c.extra) { parts.push({ html: c.extra, cls: "b-lead" }); }
    if (!inNote) { parts.push({ html: c.q.prompt, cls: "b-q", type: false }); }
    if (!inNote && actIdea(c)) { parts[parts.length - 1].html = actIdea(c); }     /* acted out: the idea of the scene */
    return parts;
  }
  function sayReaction(instant) {
    var compact = app.classList.contains("compact"), into = desk.querySelector(".sh-say"), a = R.cur.act;
    if (a) { a.said = actIdea(R.cur); }
    if (compact && into) {
      say(reactionParts(true), { into: into, live: false, instant: instant });
      return;
    }
    if (into) { into.textContent = ""; }
    say(reactionParts(false), { live: false, instant: instant });
    applyReserve();
  }
  /* The answered screen has to show the whole lesson at once: the sentence with every job label, the
     verdict, the meaning, the whole explanation and the way on. On a single-column screen that cannot
     hold all of that under the big scene, the scene folds away and the Inspector hops into the note. */
  var hopRect = null;
  function fitAnswered(first) {
    var c = R && R.cur, v = desk.querySelector(".v-play.answered");
    if (view !== "play" || !c || !c.answered || !v) { return; }
    var compact = app.classList.contains("compact"), wide = wideLayout();
    if (compact && wide) {
      app.classList.remove("compact");
      undockInspector();
      sayReaction(true);
      return;
    }
    if (compact || wide) { return; }
    var low = v.classList.contains("is-sentence") && pageHigh() < 700;
    /* on a tablet he first gives back some of his own height: the scene does not fold away for a few
       pixels, to leave half a desk bare */
    if (!low && pageOver() > 0) { spareInspector(false); }
    /* and there the picture of the sentence makes way before his scene does (a picture takes nothing
       away). If the screen is too long even without it, the scene folds as on a phone and the picture
       stays. */
    if (!low && SC && pageOver() > 0 && window.innerWidth >= 600) {
      var pb = SC.box;
      pb.hidden = true;
      app.style.removeProperty("--insp");
      fitInspector();
      applyReserve();
      if (pageOver() > 0) { spareInspector(false); }
      if (pageOver() > 0) { pb.hidden = false; } else { dropScene(); }
    }
    var need = low || pageOver() > 0;
    if (!need) { return; }
    var from = first ? inspFig.getBoundingClientRect() : null;
    hopRect = from;
    app.classList.add("compact");
    stage.style.minHeight = "";
    dockInspector(v.querySelector(".sh-insp"), from);
    if (!first) { sayReaction(true); }
  }
  /* if even the folded screen is too long, it closes ranks ("dense"), and then the reminder that the
     question will come back gives way: he says so again when it does. (On a wide screen the reminder is
     the one thing that can go.) */
  function trimAnswered(gentle) {
    var sheet = desk.querySelector(".sheet"), v = sheet ? sheet.parentNode : null;
    if (!sheet || !v) { return; }
    sheet.classList.remove("terse");
    sheet.classList.remove("ask-ab");
    sheet.classList.remove("ver-ab");
    sheet.classList.remove("no-q");
    unfoldChart(v);
    v.classList.remove("dense");
    v.classList.remove("dense2");
    var few = v.classList.contains("ans-few");
    v.classList.remove("ans-few");
    if (v.classList.contains("dense3")) { v.classList.remove("dense3"); fitAnswers(true); } else if (few) { fitAnswers(true); }
    if (v.classList.contains("lean")) { v.classList.remove("lean"); layoutScroll(); }
    if (v.classList.contains("w-close")) { v.classList.remove("w-close"); layoutScroll(); }
    if (v.classList.contains("tr-lab2")) { v.classList.remove("tr-lab2"); layoutScroll(); }
    v.classList.remove("tr-dup");
    v.classList.remove("tr-bare");
    sheet.classList.remove("tr-say");
    if (sheet.classList.contains("tr-insp")) { sheet.classList.remove("tr-insp"); fitDocked(); }
    if (app.classList.contains("tr-noq")) { app.classList.remove("tr-noq"); applyReserve(); }
    /* Beside the Inspector, on a tall laptop screen or a tablet on its side, the words of the sentence
       are large. There they first take the size they have on a lower laptop screen ("lean"), which
       brings a sentence of two rows back into one. (30 px: still far above the smallest size for Latin.) */
    if (pageOver() > 0 && v.classList.contains("is-sentence") && wideLayout()) { v.classList.add("lean"); layoutScroll(); }
    /* (2.8) A tile question's case note says the answer again ("The answer:", and in Say It in English its "Also
       right" lines), where the strip just above already shows it: under the sentence, or as the sentence itself in
       Say It in Latin. So the note lets go of that copy on every screen ("tr-dup"): nothing is lost, the strip keeps
       it (its other right orders behind "N more"), and a screen reader still hears the note whole. */
    if (v.classList.contains("tr") && sheet.querySelector(".sh-ans")) { v.classList.add("tr-dup"); }
    /* then the spacing closes up, which costs nothing; only then does the reminder go; and if a long
       alibi still needs a few pixels, the lines of the two texts stand closer (the type keeps its size).
       gentle: only what costs nothing. That is all a picture of the sentence may ask for: if the screen
       is still too long with it, the picture goes (sceneGiveAnswered) before the reminder does. */
    if (pageOver() > 0) { v.classList.add("dense"); }
    if (gentle) { return; }
    /* (then the long names of the jobs under the words give way to their short ones, if they have not
       already: see fitPlay) */
    if (pageOver() > 0 && !v.classList.contains("lab-ab") && v.querySelector(".scroll .wl-a")) { v.classList.add("lab-ab"); layoutScroll(); }
    /* (and so does the long name in "Why not ...?", where he asks it in the note) */
    var ask = sheet.querySelector(".sh-ask .ol-a");
    if (pageOver() > 0 && ask && sheet.querySelector(".sh-ask").getClientRects().length) { sheet.classList.add("ask-ab"); }
    if (pageOver() > 0) { sheet.classList.add("terse"); }
    if (pageOver() > 0) { v.classList.add("dense2"); }
    /* The very last step, for a question whose answer cards stay on the desk above the note: the cards
       close ranks too ("dense3"). The "Ruled out" stamps go (such a card is still struck through, dashed
       and pale), and each row of cards is as tall as its own words need. The marks are placed again. */
    if (pageOver() > 0 && v.classList.contains("is-choice") && v.querySelector(".answers:not(.ghost) .opt")) { v.classList.add("dense3"); fitAnswers(true); }
    /* (2.8) The last step for a sentence on a phone: its words close up as they do on the smallest phones
       ("w-close" lets layoutScroll's "s-close" work at this width too), and only where that saves a row of
       words. Nothing is taken away, but the words may change rows, so this comes only after everything else
       (case 3B's longest notes at 360x640). The same for a tile question beside the Inspector on a laptop, whose
       note is longer than a card question's: there a sentence just too wide for one row comes back into one. */
    if (pageOver() > 0 && v.classList.contains("is-sentence") && (!wideLayout() || v.classList.contains("tr")) && v.querySelector(".scroll .wu")) { v.classList.add("w-close"); layoutScroll(); }
    /* (2.6.1) And if the note still runs under the Next bar, a chart question's chart folds as it does with a
       clue out (foldChart): to the filled row and its neighbours, then to the filled row alone. The right form
       stays in sight, and a screen reader still has every row. */
    if (pageOver() > 0 && v.classList.contains("q-chart") && foldChart(v, 1) && pageOver() > 0) { foldChart(v, 2); }
    /* (2.8) A tile question's answer that is still too long: the strip lets go of its Evidence tag and of its padding
       (on a phone the pieces also stand a little closer: "tr-bare", as before the answer; the sentence and its labels
       stay). Then, where he speaks from the stage (a laptop), his bubble keeps his own line and lets go of the
       question he asked, "Tap the words in order", which is done now ("tr-noq"). Where he sits in the note (a phone),
       he sits smaller beside his verdict ("tr-insp": 50 px in place of 66), and last his own line leaves the note's
       head ("tr-say", as his lead leaves the bubble on a screen with no room to spare): his verdict stays beside him,
       and a screen reader still hears both. Nothing of the note goes. */
    if (pageOver() > 0 && v.classList.contains("tr")) { v.classList.add("tr-bare"); }
    if (pageOver() > 0 && v.classList.contains("tr") && !docked) { app.classList.add("tr-noq"); applyReserve(); }
    if (pageOver() > 0 && v.classList.contains("tr") && docked) { sheet.classList.add("tr-insp"); fitDocked(); }
    if (pageOver() > 0 && v.classList.contains("tr") && docked) { sheet.classList.add("tr-say"); }
    /* (2.34) And where the page is still too long because a two-word verb (oblāta esset) has its long tag under both of
       its words, so that each of them stands in a row of its own, such a tag takes two lines ("tr-lab2"); but only where
       that brings the words into fewer rows, since the tags themselves get taller. */
    if (pageOver() > 0 && v.classList.contains("tr") && docked && v.querySelector(".scroll .wu")) {
      var overNow = pageOver();
      v.classList.add("tr-lab2"); layoutScroll();
      if (pageOver() >= overNow) { v.classList.remove("tr-lab2"); layoutScroll(); }
    }
    /* (2.6.1) The notes of the "Every verb" file are the longest in the game (they name the stem, the sign and
       the ending, and say what the form means). If one still runs under the Next bar, two last steps there:
       the question goes from the note ("no-q"; the note's first line and its reason answer it), and then the
       cards that were neither picked nor right leave the desk ("ans-few"); the picked card and the right one
       stay, with their marks. (2.8) The same for chapter 1's Sounds and Letters, the one other file whose questions
       have no sentence (the cards and the note are the whole question): on the smallest phone a wrong answer's note
       ran under the Next bar by up to 26 px. The files with a sentence fit without these steps, and they are left
       as they were. */
    if (pageOver() > 0 && R && R.file && (R.file.verbDrill || !arr(R.file.questions).some(function (x) { return x && arr(x.words).length; }))) {
      sheet.classList.add("no-q");
      if (pageOver() > 0 && v.classList.contains("is-choice") && v.querySelector(".answers:not(.ghost) .opt:not(.right):not(.wrong)")) { v.classList.add("ans-few"); fitAnswers(true); }
    }
    /* (2.14.2) The same last step for every other file whose cards stay on the desk (a mock paper's long names
       on the smallest phone): the cards that were neither picked nor right leave the desk. The question stays. */
    if (pageOver() > 0 && v.classList.contains("is-choice") && !v.classList.contains("ans-few") && v.querySelector(".answers:not(.ghost) .opt:not(.right):not(.wrong)")) { v.classList.add("ans-few"); fitAnswers(true); }
    /* (2.14.2) And the very last step, where he sits in the case note (a small phone): his own line leaves the
       note's head, as it does for a tile question ("tr-say"). His verdict stays beside him, and his line is
       still announced. (The smallest phone: a sentence of five words with their labels, a mock paper's long
       names.) */
    if (pageOver() > 0 && docked && !sheet.classList.contains("tr-say")) { sheet.classList.add("tr-say"); }
    /* (2.15) And where the note still runs under the Next bar after all of that (the smallest phone: a sentence of
       five or six words under a verdict of two long names, "Not Ablative of accompaniment / It is Ablative of time
       when or within which" in chapter 18; the "Why?" button lay half under the bar): the names of the jobs in his
       verdict give way to their short ones ("ver-ab"), as they do on the answer cards of a screen that is too short
       (fitPlay's "opt-ab"). The "Why?" note keeps the long names, and a screen reader always hears them. */
    if (pageOver() > 0 && sheet.querySelector(".sh-head .ol-a")) { sheet.classList.add("ver-ab"); }
  }
  /* ------------------------------------------------------- the sentence after the answer (js/lines.js, js/acts/)
     Lines run on the parchment from the verb to its subject and objects, for every sentence of every chapter. They
     come last, when the screen is fitted, and take only the room that is left. Many sentences are acted out as well:
     a stage opens under the parchment and figures do what the sentence says. The stage takes the place of the older
     small picture (js/scenes.js) there. Without these files, or without the room, the screen is as it was. */
  function linesClear() { var X = window.Lines; if (X && X.clear) { try { X.clear(); } catch (e) { /* ignore */ } } }
  /* one more step that makes room on the answered screen (each costs nothing that is not said elsewhere too). true: a
     step was taken. The spacing closes up; the words stand closer where that saves a row of them; beside the desk the
     words take the size of a lower screen; above it the Inspector gets smaller, then folds into the case note, and his
     line leaves the note; the names of the jobs give way to their short ones where that saves a row. */
  function rowsLess(v, cls) {
    var sc = v.querySelector(".scroll"), n = sc ? sc.querySelectorAll(".s-row").length : 0;
    if (n < 2 || v.classList.contains(cls)) { return false; }
    v.classList.add(cls);
    layoutScroll();
    if (sc.querySelectorAll(".s-row").length < n) { return true; }
    v.classList.remove(cls);
    layoutScroll();
    return false;
  }
  function moreRoom(v, still) {
    var sheet = v.querySelector(".sheet"), wide = wideLayout(), from, slot, floor;
    if (!v.classList.contains("dense")) { v.classList.add("dense"); return true; }
    if (wide && !v.classList.contains("lean") && v.classList.contains("is-sentence")) { v.classList.add("lean"); layoutScroll(); return true; }
    if (rowsLess(v, "ln-close")) { return true; }
    if (!wide && !docked) {
      from = inspFig.getBoundingClientRect();
      floor = inspVariant === "full" ? 190 : window.innerWidth < 600 ? 104 : 120;
      if (from.height > floor + 6) { app.style.setProperty("--insp", floor + "px"); fitInspector(); applyReserve(); return true; }
      slot = v.querySelector(".sh-insp");
      if (!slot) { return false; }
      hopRect = still ? null : from;
      app.classList.add("compact");
      stage.style.minHeight = "";
      dockInspector(slot, still ? null : from);
      sayReaction(true);
      return true;
    }
    if (docked && sheet && !sheet.classList.contains("tr-say")) { sheet.classList.add("tr-say"); return true; }
    if (v.querySelector(".scroll .wl-a") && rowsLess(v, "lab-ab")) { return true; }
    if (!v.classList.contains("dense2")) { v.classList.add("dense2"); return true; }
    return false;
  }
  function linesShow(v, words, still, when) {
    var X = window.Lines, sc = v ? v.querySelector(".scroll-wrap .scroll") : null;
    if (!X || !X.show || !sc || !words) { return; }
    try { X.show(sc, { words: words, over: pageOver, quiet: still || reduced(), when: when || null, more: function () { return moreRoom(v, still); } }); } catch (e) { linesClear(); }
  }
  /* the words that stand on the parchment now: the question's, or those of the ending the player has switched to */
  function wordsNow(c) { return c.act && c.act.words ? c.act.words : c.q.words; }
  function actOf(c) {
    var X = window.Acts, a = null;
    if (!X || !X.find || !X.open || !c.q.words) { return null; }
    try { a = X.find(c.q.words, c.q.translation); } catch (e) { a = null; }
    return a ? { s: a.s, i: a.i, ctl: null, words: null, keep: null } : null;
  }
  function actHold(c) { if (c.act && c.act.ctl) { try { c.act.ctl.hold(); } catch (e) { /* ignore */ } } }
  /* after a right answer the case note may shrink to its mark and "Why?", when that is all it has to say */
  function noteIsMark(v) { var s = v.querySelector(".sheet.has-why"); return !!s && s.children.length < 3; }
  /* the idea of the scene that is on the stage now ("": no stage). He says it in the place of the question he asked; when
     the stage goes or comes back, or shows another ending, he says what is true then (a.said: what he said last) */
  function actIdea(c) { var x = c.act && c.act.ctl; return x && !x.gone() && x.idea() || ""; }
  function actSay(c, instant) { if (c.act && (c.act.said || "") !== actIdea(c)) { sayReaction(instant); } }
  /* The bars of a phone's browser come and go under a finger that drags the page, and the page gets lower and higher by
     them. That is no other screen: a scene stays where it is seen, on the desk or in the open "Why?" note. true: only the
     height has changed since the scene was laid out, on a phone held upright. */
  var touchScreen = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  function onlyBars(a) {
    var w = window.innerWidth, same = a.w0 === w;
    a.w0 = w;
    return same && touchScreen && w < 600 && w < pageHigh() && !wideLayout();
  }
  /* keep: the player has asked for another ending, so the stage stays even where the page gets a little too long for it */
  function actShow(v, c, still, keep) {
    var a = c.act, X = window.Acts, Y = window.Lines, tap = function () { Sfx.play("tap"); }, ctl, ok = false, n = 0, bars = !!a && onlyBars(a), stay, small, wait;
    if (a && a.ctl && a.ctl.gone()) { a.ctl = null; }
    /* (small: the stage may take a smaller place than after an answer, and keeps it while the ending is changed there; wait:
       no place while the height is still changing is no reason to go: it stays in its smallest and is fitted again) */
    stay = bars && still && !!a.ctl;
    wait = stay && moving > 0;
    small = stay ? (a.words ? 1 : 2) : a && a.ctl && keep && a.ctl.small() ? 1 : 0;
    if (a && keep) { a.w = window.innerWidth; } else { keep = !!(a && a.words && a.w === window.innerWidth); }
    if (bars && a.note && why.on) { a.late = true; linesShow(v, wordsNow(c), still, null); return; }     /* (it plays in the open note: actLate) */
    if (a) { a.late = a.unsure = false; }
    if (a && !a.ctl) {
      try {
        a.ctl = X.open(v, a, { over: pageOver, more: function () { return moreRoom(v, still); }, wide: wideLayout, phone: function () { return window.innerWidth < 600; }, right: c.ok && noteIsMark(v), quiet: reduced(), icon: icon,
          tap: tap, en: function (i) { return plain(i === a.i ? c.q.translation || "" : a.s.v[i].en); }, swap: function (i) { actSwap(v, c, i); } });
      } catch (e) { a.ctl = null; }
    }
    ctl = a ? a.ctl : null;
    try { ok = !!ctl && ctl.fit(keep || wait, small); if (ok) { actSay(c, still); } } catch (e1) { ok = false; }
    if (a && !ok && a.words) { actRows(v, c, a.i); }     /* no stage any more: the question's own words again */
    linesShow(v, wordsNow(c), still, ok ? ctl.when() : null);
    /* the lines come first: a stage that leaves them no room gets a smaller place, or goes */
    while (ok && Y && Y.now && !Y.now() && Y.links(wordsNow(c)).l.length && n++ < 8) {
      if (!ctl.less()) { if ((keep || stay) && ctl.fit(keep || wait, small)) { break; } ctl.drop(); ok = false; }
      if (!ok && a.words) { actRows(v, c, a.i); }
      linesShow(v, wordsNow(c), still, ok ? ctl.when() : null);
    }
    if (ok) { try { ctl.grow(); } catch (e2) { ctl.drop(); ok = false; } }
    if (a && !ok) { if (ctl && !ctl.gone()) { ctl.drop(); } }
    if (ok) { a.unsure = wait && pageOver() > 0; }
    actSay(c, true);
    /* no room at all: then the scene waits in the "Why?" note */
    if (a && why.body && why.btn) {
      if (ok && a.note) { a.note.stop(); if (a.note.box.parentNode) { why.body.removeChild(a.note.box.parentNode); } a.note = null; }
      if (!ok && !a.note) { try { a.note = X.note(why.body, a, { en: plain(c.q.translation || ""), quiet: reduced(), tap: tap }); } catch (e3) { a.note = null; } }
    }
  }
  /* the note is shut again: a scene that stayed in it takes the room that the desk has now */
  function actLate() {
    var c = view === "play" && R ? R.cur : null;
    if (!why.on && c && c.answered && c.act && c.act.late) { c.act.late = false; refit(); }
  }
  /* the parchment shows sentence i: its words with their labels, and its English. The tag says that another ending is no
     evidence but a game with the ending. */
  function actRows(v, c, i) {
    var a = c.act, wrap = v.querySelector(".scroll-wrap"), sc = wrap.querySelector(".scroll"), tr = wrap.querySelector(".s-tr"), tag = wrap.querySelector(".ev-tag"), own = i === a.i, g = gloss, w, units;
    if (!a.keep) { a.keep = { rows: Array.prototype.slice.call(sc.querySelectorAll(".wu")), tr: tr ? tr.innerHTML : "", tag: tag ? tag.textContent : "" }; }
    a.words = own ? null : window.Acts.words(a, i, c.q.words);
    if (own) { units = a.keep.rows; } else { w = buildScroll(a.words); gloss = g; units = Array.prototype.slice.call(w.querySelectorAll(".wu")); }
    sc.textContent = "";
    var row = el("div", "s-row");
    units.forEach(function (u) { u.classList.add("show"); row.appendChild(u); });
    sc.appendChild(row);
    sc.removeAttribute("data-rows");
    sc.setAttribute("aria-label", sentenceString(wordsNow(c)));
    if (tr) { tr.innerHTML = own ? a.keep.tr : "“" + esc(a.s.v[i].en) + "”"; }
    if (tag) { tag.textContent = own ? a.keep.tag : "What if?"; }
    layoutScroll();
  }
  /* the player has switched to another ending: the Inspector says what has changed */
  function actSwap(v, c, i) {
    hideGloss();
    linesClear();
    actRows(v, c, i);
    sayReaction(true);
    actShow(v, c, false, true);
    i = c.act.words ? i : c.act.i;
    announce(sentenceString(wordsNow(c)) + " “" + plain(i === c.act.i ? c.q.translation || "" : c.act.s.v[i].en) + "” " + plain(actIdea(c)));
  }
  function answer(k) {
    var c = R && R.cur;
    if (view !== "play" || !c || c.answered) { return; }
    /* (2.8) a tile question is answered by trCheck: k is how ("right" at the first check, "fixed" at a later one,
       "shown" after the last); it counts as right only when the FIRST check was */
    var tr = c.tr;
    if (!tr && c.out[k]) { stampOut(k, false); return; }
    var q = c.q, ok = tr ? !!tr.firstOk : k === q.answer, i;
    hold(R.file, k);
    c.answered = true;
    c.ok = ok;
    c.picked = tr ? null : k;
    if (tr) { tr.how = k; }
    if (!c.retry) {
      R.results.push(ok);
      scored(R, q, ok, tr ? trPick(q, tr) : k);
      setStreak(R.streak);
    } else if (ok) { R.fixed[q.id] = true; }
    clearViewTimers();
    hideGloss();
    dropLens();
    clearEvidence();
    stepClose(false);
    var v = desk.querySelector(".v-play"), sentence = v.classList.contains("is-sentence");
    var dock = v.querySelector(".play-dock"), box = v.querySelector(tr ? ".tr-box" : ".answers"), list = tr ? [] : box.querySelectorAll(".opt");
    var marks = flipMark(v), boxRect = box.getBoundingClientRect();
    var note = v.querySelector(".clue-note");
    if (note) { v.removeChild(note); }
    v.classList.remove("has-clue"); v.classList.remove("snug"); v.classList.remove("snug2"); v.classList.remove("tight"); v.classList.remove("no-ev"); v.classList.remove("cb-up"); v.classList.remove("bare"); v.classList.remove("no-stamp"); v.classList.remove("vc-tight"); v.classList.remove("vc-tight2"); v.classList.remove("vc-cap"); v.classList.remove("vc-tight3");
    if (tr) { v.classList.remove("tr-bare"); v.classList.remove("tr-close"); v.classList.remove("tr-slim"); trClearMarks(c); trDraw(c); }
    unfoldChart(v);
    app.classList.remove("terse");
    app.classList.remove("tr-small");
    app.classList.remove("tr-mini");
    box.classList.add("locked");
    for (i = 0; i < list.length; i++) {
      var b = list[i], bk = b.getAttribute("data-k");
      b.disabled = true;
      if (bk === q.answer) { b.classList.add("right"); b.querySelector(".o-mark").innerHTML = icon("check"); }
      else if (bk === k) { b.classList.add("wrong"); b.querySelector(".o-mark").innerHTML = icon("x"); }
    }
    var wrap;
    if (tr) {
      wrap = trReveal(v, c);
    } else {
      fitAnswers(true);
      fillGap(v, q);
      fillChart(v, q);
      layoutScroll();
      revealWords(null);
      wrap = v.querySelector(".scroll-wrap");
      if (wrap && q.translation) { wrap.appendChild(el("p", "s-tr", "“" + rich(q.translation) + "”")); }
    }
    midPips();
    v.classList.add("answered");
    v.insertBefore(tr ? trSheet(c) : buildSheet(c, ok), dock);
    whyArm(v.querySelector(".sheet"), c.why);
    dock.className = "dock stick play-dock";
    dock.innerHTML = '<button type="button" class="btn primary" data-primary>' + (R.pos >= R.queue.length - 1 ? "See the verdict" : "Next") + icon("next") + "</button>";
    wholeOff();
    app.style.removeProperty("--insp");
    fitInspector();
    c.act = actOf(c);
    if (c.act) { dropScene(); } else { sceneAnswered(v, q); }

    /* (a tile question fixed at a later check is praised too: only the stars remember the first check) */
    var glad = tr ? tr.how !== "shown" : ok;
    c.line = pickLine(glad ? praiseFor(R.file) : L.wrong, glad ? "ok" : "no");
    c.extra = ok && !c.retry && L.streak && L.streak[String(R.streak)] ? L.streak[String(R.streak)] : "";
    /* try the roomy layout first; fitAnswered folds the scene away if the lesson does not fit under it */
    say(reactionParts(false), { instant: true, live: false });
    applyReserve();
    fitAnswered(true);
    if (kb) {
      var p = dock.querySelector("[data-primary]");
      try { if (p) { p.focus({ preventScroll: true }); } } catch (e) { /* ignore */ }
    }
    /* He reacts, and then his eyes go to what the answer was about (the word and its new label, or the
       right card) while the player reads; he does not stand there with his eyes shut. */
    var about = sentence ? (v.querySelector(".wu .w.t") || wrap) : optButton(q.answer);
    if (glad) {
      act("cheer", c.extra ? 2200 : 1500);
      mood("proud");
      Sfx.play("correct");
      later(function () { sparks(desk.querySelector(".sheet .chip.pop"), 8); }, 300);
      if (c.extra) { later(function () { Sfx.play("star"); }, 380); }
      later(function () { mood("idle"); lookAtNode(about, 1700); }, c.extra ? 3000 : 2300);
    } else {
      mood("oops");
      Sfx.play("wrong");
      later(function () { mood("think"); lookAtNode(about, 1900); }, 1300);
      later(function () { mood("idle"); }, 4200);
    }
    sayReaction(false);
    trimAnswered(!!SC);
    if (SC && pageOver() > 0) { sceneGiveAnswered(); }
    if (!c.act) { sceneLate(v, q); }
    sceneSettle();
    actShow(v, c, false);
    /* now the screen has its shape: what moved glides from where it was, and he hops from where he stood */
    if (docked && hopRect) { hopFrom(docked, hopRect); }
    hopRect = null;
    if (sentence) { ghostAnswers(box, boxRect, v); }
    flipGlide(marks);
    if (tr) { announce(trSaid(c)); return; }
    /* a screen reader hears it in the order of the screen: his line, the alibi of the pick, the right
       answer, the meaning of the sentence, the reason */
    var right = optByKey(c.opts, q.answer), al = alibiOf(c);
    announce(plain(c.line) + " " + (al ? plain(alibiAsk(al.o)) + " " + plain(al.text) + " " : "") + (ok ? "" : "The answer is " + (right ? plain(right.label) : "") + ". ") +
      (q.translation ? "“" + plain(q.translation) + "” " : "") + plain(q.why) + (!ok && !c.retry ? " " + L.retryNote : ""));
  }
  function nextQuestion() {
    if (!R || !R.cur || !R.cur.answered || view !== "play") { return; }
    Sfx.play("tap");
    R.pos++;
    if (R.pos >= R.queue.length) { finishRound(); } else { showQuestion(false); }
  }

  /* ------------------------------------------------------------ results */
  function finishRound() {
    var file = R.file, id = file.id, stars = starsFor(R.right / R.n);
    var res = { stars: stars, best: false, keep: 0, solo: false, rankUp: "", practice: R.practice };
    R.done = true;
    paused = null;
    var cc = caseOfFile(file);
    if (cc && !villain(cc)) { cc = null; }
    if (!R.practice) {
      var before = rankFor(allStars()), prev = save.stars[id] || 0, cWas = cc ? caseState(cc) : null, hadSolo = !!save.solo[id];
      if (stars > prev) { save.stars[id] = stars; res.best = prev > 0; } else if (stars < prev) { res.keep = prev; }
      if (stars === 3 && R.clues === 0) { res.solo = true; save.solo[id] = true; }
      save.seen["round:" + id] = true;
      /* (2.3) a file in a case: its lamp, and caught: the moment its last file is solved (written with the stars) */
      if (cc) { res.lead = caseRound(cc, cWas, id, prev, stars, hadSolo); }
      persist();
      var after = rankFor(allStars());
      if (after.index > before.index) { res.rankUp = after.title; }
    }
    /* (a practice round lights no lamp: its page keeps 2.2's look, with the buttons of the case) */
    if (cc && R.practice) { res.lead = { c: cc, st: caseState(cc), practice: true }; }
    showResults(res);
  }
  /* a word of one or two letters right before the bold name stays with the word before it (the name
     starts a line of its own in the gold box: "now a" / "Junior Detective.") */
  function tieShort(html) { return String(html).replace(/ (\S{1,2}) (<b>)/, "\u00a0$1 $2"); }
  /* how far the main button of the results ends below the first screen */
  function mainOver(actions) {
    var b = actions ? actions.querySelector(".btn.primary") : null;
    if (!b || !b.getClientRects().length) { return 0; }
    return Math.max(0, Math.ceil(b.getBoundingClientRect().bottom + (window.pageYOffset || 0) - pageHigh()));
  }
  /* ... and if it does, it is pinned to the foot of the screen (stylesheet: .res-actions.pin) */
  function resPin(actions) {
    if (!actions) { return; }
    actions.classList.remove("pin");
    if (mainOver(actions) > 0) { actions.classList.add("pin"); }
  }
  /* (2.5) A mock test may carry marks: the points of each of its questions, in order, as the class's paper gives
     them. A question earns its points when its first answer was right, as on a paper; the stars stay as they
     are. null: no marks, or marks that do not fit the file's questions. */
  function paperOf(file, missed) {
    var m = file && file.marks, qs = file && file.questions, got = 0, all = 0, i;
    if (!Array.isArray(m) || !Array.isArray(qs) || !qs.length || m.length !== qs.length) { return null; }
    for (i = 0; i < m.length; i++) {
      if (typeof m[i] !== "number" || m[i] < 1 || Math.floor(m[i]) !== m[i]) { return null; }
      all += m[i];
      if (missed.indexOf(qs[i]) < 0) { got += m[i]; }
    }
    return { got: got, all: all, pct: Math.round(got * 100 / all) };
  }
  function showResults(res) {
    var file = R.file, n = R.n, missed = R.missed.slice(), stars = res.stars, i;
    var nextF = FILES[FILES.indexOf(file) + 1] || null;
    /* (2.3) K: a file in a case (caseRound). The street at the top, its lamp; EVIDENCE FOUND or TRAIL STILL WARM;
       his lines of lines.cases; the main way on: the knock when it is due, else practice after a miss, the next
       lead, or the case's own screen */
    var K = res.lead || null, street = K && !K.practice;
    var v = el("div", "view v-results" + (street ? " in-case" : "")), h = "";
    if (street) { h += '<div class="rs-street"></div>'; }
    h += '<section class="verdict"><span class="chip-file">' + (res.practice ? "Practice round" : esc(fileName(file))) + '</span><h1 class="vd-title">' + txt(file.title) + "</h1>";
    if (res.practice) {
      h += '<div class="vd-big">' + icon(missed.length ? "glass" : "check", "") + "</div>";
    } else {
      h += '<div class="vd-stars" role="img" aria-label="' + stars + ' of 3 stars">';
      for (i = 0; i < 3; i++) { h += '<span class="vsw"><svg class="vs" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-star"></use></svg></span>'; }
      h += "</div>";
      var paper = paperOf(file, missed);
      if (paper) { h += '<p class="vd-paper">On the paper: <b>' + paper.got + " of " + paper.all + "</b> (" + paper.pct + "%)</p>"; }
      h += '<div class="stamp-row"><span class="stamp' + (stars >= 2 ? "" : " still") + '">' + esc(stars >= 2 ? (K ? LC.stamp.found : L.stamp.closed) : (K ? LC.stamp.warm : L.stamp.open)) + "</span></div>";
    }
    h += '<ul class="vd-stats"><li><b>' + R.right + "/" + n + "</b><span>" + (res.practice ? "fixed" : "first try") + "</span></li><li><b>" + R.best + "</b><span>best streak</span></li><li><b>" + R.clues + "</b><span>" + (R.clues === 1 ? "clue used" : "clues used") + "</span></li></ul>";
    if (res.solo) { h += '<p class="vd-extra vd-solo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-ribbon"></use></svg><span>' + esc(L.solo) + "</span></p>"; }
    /* (courses.js says "a" or "an" before the rank: "an Inspector"; data.js's line has "a" only) */
    var upLine = arr(CL.rankUp)[0] || (typeof CL.rankUp === "string" ? CL.rankUp : "") || L.rankUp;
    var rankLine = res.rankUp ? fill(upLine, { a: aRank(res.rankUp), rank: res.rankUp }) : "", sayRank = !!rankLine;
    if (res.rankUp) {
      h += '<div class="vd-extra vd-rank"><svg viewBox="0 0 48 52" aria-hidden="true" focusable="false"><use href="#i-badge"></use></svg><p>' + tieShort(rich(rankLine)) + "</p>" + rankRowHtml(allStars(), true) + "</div>";
    }
    if (res.best) { h += '<p class="vd-best">New best</p>'; }
    else if (res.keep) { h += '<p class="vd-best keep">Your best here is still ' + res.keep + (res.keep === 1 ? " star" : " stars") + "</p>"; }
    h += "</section>";

    /* one main way on, and the others in a single row under it */
    var nl = K ? leadAfter(K.c, file) : null;
    var main = K ? (K.st.due ? "knock" : (missed.length ? "practice" : (nl ? "lead" : "thecase"))) : (missed.length ? "practice" : (nextF ? "next" : "home"));
    function btn(a, label, ic, small) {
      var p = a === main, on = a === "next" || a === "lead" || a === "knock";
      return '<button type="button" class="btn ' + (p ? "primary" : "ghost") + '" data-action="' + a + '"' + (p ? " data-primary" : "") + (a === "lead" && nl ? ' data-lead="' + esc(nl.id) + '"' : "") + ">" + (ic && !(p && on) ? icon(ic) : "") +
        "<span>" + label + (p && small ? "<small>" + txt(small) + "</small>" : "") + "</span>" + (p && on ? icon("next") : "") + "</button>";
    }
    var acts = [];
    if (K && K.st.due) { acts.push(["knock", esc(LC.ui.knock), "next", villain(K.c).caseTitle]); }
    if (missed.length) { acts.push(["practice", res.practice ? "Practice them again" : "Practice my " + (missed.length === 1 ? "miss" : missed.length + " misses"), "glass", ""]); }
    if (K) {
      if (nl) { acts.push(["lead", esc(LC.ui.nextLead), "next", nl.title]); }
      if (main === "thecase") { acts.push(["thecase", esc(LC.ui.theCase), "files", villain(K.c).caseTitle]); }
    } else if (nextF) { acts.push(["next", "Next file", "next", nextF.title]); }
    acts.push(["again", "Play again", "replay", ""]);
    acts.push(["home", "Case files", "files", ""]);
    var first = "", rest = "";
    acts.forEach(function (a) { if (a[0] === main) { first = btn(a[0], a[1], a[2], a[3]); } else { rest += btn(a[0], a[1], a[2], a[3]); } });
    h += '<div class="res-actions">' + first + '<div class="res-more">' + rest + "</div></div>";

    if (missed.length) {
      missWhys = [];
      h += '<section class="misses"><h2>' + (res.practice ? "Still on the loose" : "Notes on the ones that got away") + "</h2>";
      missed.forEach(function (q) {
        /* (2.8) a tile question: its sentence (or, in Latin, its English), the answer, the child's first line and
           his line about its slip, why, and last "Fixed on the second look" if it was */
        if (q.kind === "translate") {
          var tp = own(R.picks, q.id) ? R.picks[q.id] : null, tla = trLa(q), tfix = !!R.fixed[q.id];
          h += '<article class="miss tr-miss">' + (tla ? '<p class="miss-q tr-en">' + esc(q.translation) + '</p><p class="miss-tr" lang="la">“' + sentenceText(q.words) + "”</p>"
            : '<p class="miss-q" lang="la">' + sentenceText(q.words) + '</p><p class="miss-tr">“' + esc(q.translation) + "”</p>") +
            (tp && tp.line ? '<p class="miss-mine"><b>' + esc(tla ? L.trMineLa : L.trMine) + "</b> <span" + (tla ? ' lang="la"' : "") + ">“" + tp.line + "”</span></p>" : "") +
            /* (2.17) the slip's line and the reason are in the miss's "Why?" note, as in the case note's */
            '<p class="miss-a">' + (tfix ? '<span class="miss-fixed">' + icon("check") + "Fixed on the second look</span>" : "") + missButton(
              (tp && tp.line ? '<div class="wp-part wp-no"><p class="wp-ask"><b>' + esc(tla ? L.trFirstLa : L.trFirst) + '</b></p><p class="wp-line"' + (tla ? ' lang="la"' : "") + ">" + tp.line + "</p>" + (tp.say ? '<p class="wp-text">' + rich(tp.say) + "</p>" : "") + "</div>" : "") +
              '<div class="wp-part wp-yes"><p class="wp-ask"><b>' + esc(L.trAnswer) + '</b></p><p class="wp-line"' + (tla ? ' lang="la">' + sentenceText(q.words) : ">" + esc(q.translation)) + '</p><p class="wp-text wp-why">' + rich(q.why) + "</p></div>") + "</p></article>";
          return;
        }
        var right = optByKey(q.options, q.answer), fixed = !!R.fixed[q.id];
        var pk = Object.prototype.hasOwnProperty.call(R.picks, q.id) ? R.picks[q.id] : null, mine = pk === null ? null : optByKey(q.options, pk), alibi = mine ? whyNot(q, pk) : "";
        /* A sentence question is asked in the same words every time, so its sentence says it all. Every
           other question needs its own words first; its Latin example, where it has one, comes with it. */
        var asked = q.type === "sentence" && q.words ? "" : '<p class="miss-p">' + rich(q.prompt) + "</p>";
        h += '<article class="miss">' + asked + (q.words ? '<p class="miss-q" lang="la">' + sentenceText(q.words, true) + "</p>" + (q.translation ? '<p class="miss-tr">“' + rich(q.translation) + "”</p>" : "") : "") +
          /* (2.17) why not the picked card and why the right one are in the miss's "Why?" note, as in the case note's */
          '<p class="miss-a"><span>Answer</span>' + (right ? optionChip(right) : "") + '<span class="miss-br"></span>' + (fixed ? '<span class="miss-fixed">' + icon("check") + "Fixed on the second look</span>" : "") + missButton(
            (alibi ? '<div class="wp-part wp-no"><p class="wp-ask"><b>Why not</b><span class="wp-q">' + optionChip(mine, "no") + '<b>?</b></span></p><p class="wp-text">' + rich(alibi) + "</p></div>" : "") +
            (plain(q.why) ? '<div class="wp-part wp-yes"><p class="wp-ask"><b>Why</b><span class="wp-q">' + (right ? optionChip(right, "") : "") + '<b>?</b></span></p><p class="wp-text">' + rich(q.why) + "</p></div>" : "")) + "</p></article>";
      });
      h += "</section>";
    }
    v.innerHTML = h;
    missHover(v);
    if (street) {
      var sv = closerFor(K.c, K.st, "view", K.lit), slot = v.querySelector(".rs-street");
      if (sv) { slot.appendChild(sv); } else { slot.parentNode.removeChild(slot); }
    }
    setView("results", v);
    midFile(file);

    var card = v.querySelector(".verdict"), starEls = v.querySelectorAll(".vs"), stamp = v.querySelector(".stamp");
    var stats = v.querySelector(".vd-stats"), paperEl = v.querySelector(".vd-paper"), extras = v.querySelectorAll(".vd-extra"), actions = v.querySelector(".res-actions");
    function starOn(idx) { starEls[idx].classList.add("on"); Sfx.play("star"); sparks(starEls[idx], 7); lookAtNode(starEls[idx], 600); }
    function stampOn() {
      if (!stamp) { return; }
      stamp.classList.add("in");
      card.classList.add("hit");
      Sfx.play("stamp");
      lookAtNode(stamp, 1200);
      if (stars >= 2) {
        /* the paper flies from the stamp as it lands; a perfect file also gets a shower that is gone
           before it reaches the buttons */
        later(function () { burst(stamp, stars === 3 ? 22 : 14); }, 150);
        later(function () { Sfx.play("fanfare"); }, 260);
        if (stars === 3) { confetti(30 + (res.rankUp ? 12 : 0), card.getBoundingClientRect().bottom); }
      }
    }
    function extraOn(idx) {
      extras[idx].classList.add("in");
      lookAtNode(extras[idx], 1200);
      if (extras[idx].classList.contains("vd-rank")) {
        /* a promotion is its own beat: the badge lands, paper flies from it, and he says it himself */
        Sfx.play("rankup");
        burst(extras[idx].querySelector("svg"), 18);
        act("cheer", 2400);
        if (sayRank) { say(lineParts.map(function (p) { return { html: p.html, type: false }; }).concat([{ html: rankLine, cls: "b-lead" }])); }
      } else { Sfx.play("star"); }
    }
    var line, t = 250, lineParts;
    if (res.practice) {
      line = missed.length ? L.practiceDone.some : L.practiceDone.all;
      if (missed.length) { mood("point"); } else { act("cheer", 1800); mood("proud"); later(function () { burst(v.querySelector(".vd-big"), 16); }, 200); Sfx.play("fanfare"); }
      stats.classList.add("in");
    } else {
      line = L.results[String(stars)] || "";
      if (K) { lineParts = caseResultParts(K, stars); line = lineParts[0].html; }
      if (stars === 3) { act("cheer", 2400); mood("proud"); }
      else if (stars === 2) { act("cheer", 1500); mood("proud"); }
      else if (stars === 1) { mood("point"); }
      else { mood("think"); }
      if (reduced()) {
        for (i = 0; i < stars; i++) { starEls[i].classList.add("on"); }
        stamp.classList.add("in");
        stats.classList.add("in");
        if (paperEl) { paperEl.classList.add("in"); }
        for (i = 0; i < extras.length; i++) { extras[i].classList.add("in"); }
        Sfx.play("stamp");
      } else {
        for (i = 0; i < stars; i++) { later(starOn.bind(null, i), t + i * 250); }
        t += stars * 250 + (stars ? 100 : 150);
        later(stampOn, t);
        later(function () { stats.classList.add("in"); if (paperEl) { paperEl.classList.add("in"); } }, t + 250);
        for (i = 0; i < extras.length; i++) { later(extraOn.bind(null, i), t + 500 + i * 260); }
      }
    }
    /* The main way on has to be on the screen when the verdict is in. Where even his smallest size
       leaves the page too long for that (a promotion on a short phone, a low laptop window), he first
       leaves the promotion to the gold box, which says it in the same words, and then the main button
       is pinned to the foot of the screen. */
    if (!lineParts) { lineParts = [{ html: line }]; }
    var both = lineParts.concat([{ html: rankLine, cls: "b-lead" }]), caseLive = !!(K && !K.practice);
    function settle() {
      actions.classList.remove("pin");
      /* (a file in a case: the lamp that has just lit is said first to a screen reader, caseAnnounce) */
      var said = sayRank && (res.practice || reduced()) ? both : lineParts;
      say(said, { live: !caseLive });
      if (caseLive) { caseAnnounce(K, said); }
      reserveStage(sayRank ? [both] : null, null);
      /* (with a promotion to come the stage keeps the room of both lines, also while he gives up
         height: the button must still be on the screen when he says the second one) */
      if (sayRank) { applyReserve(true); }
      squeezeInspector(actions, false, sayRank);
    }
    settle();
    if (sayRank && mainOver(actions) > 0) {
      sayRank = false;
      app.style.removeProperty("--insp");
      fitInspector();
      settle();
      if (caseLive) { caseAnnounce(K, both); } else { announce(plain(line) + " " + plain(rankLine)); }
    }
    resPin(actions);
  }

  /* ------------------------------------------------------------ the cases (2.3)
     A case is one rogue and 3 to 6 files of one chapter (js/courses-cases.js: CD_COURSES.cases; the rogues are
     data in js/villains/g<grade>.js). js/cases.js (CaseLogic) works the casebook out from the stars, each time:
     which case is open, the lamps lit on its street, the next lead, the knock that is due. A player's seen keeps
     three flags of a case, each with the value true like every other seen key, so that a page of 2.2 (another tab,
     an old copy) keeps them when it saves, and persist() merges them like stars: "case:<id>" the opening seen,
     "caught:<id>" every file solved (it stays, whatever happens to the stars after, but for Reset progress) and
     "finale:<id>" the arrest watched. The rank is 2.2's: nothing here can lower it.
     The art (js/rogues.js and the grade's files of pictures, courses-cases.js: art) loads with the casebook; the
     arrest (js/finale.js) and its sounds (js/sfx-cases.js) when a round may light the last lamp, or at the knock. A case whose rogue did
     not load is no case: its files are the files of 2.2. Without the art the headers have a plain badge; without
     the arrest the Inspector tells it in his bubble. */
  var CASES = window.CaseLogic && typeof window.CaseLogic.plan === "function" ? window.CaseLogic : null;
  var LC = CL.cases && typeof CL.cases === "object" && CL.cases.ui && CL.cases.state && CL.cases.stamp ? CL.cases : null;
  var CB = null;          /* the cases of the casebook: { plan (CaseLogic.plan), cases, grade } */
  var FILE_N = {};        /* file id -> its number: (2.13) its place in its chapter on the casebook (numberFiles) */
  var TRIES = {};         /* file id -> rounds played on this visit without 2 stars (after three: the stuck line) */
  var CV = null;          /* the case screen */
  var FIN = null;         /* the arrest on show (Finale.play) */
  var fin = { id: "", replay: false, chose: false };
  var STILL = own(URLQ, "still") && URLQ.still === "1";
  function rogues() { var R = window.Rogues; return R && typeof R.closer === "function" ? R : null; }
  function villain(c) { var V = window.CD_VILLAINS, v = c && V && own(V, c.villain) ? V[c.villain] : null; return v && typeof v === "object" && typeof v.alias === "string" ? v : null; }
  function casesOn() { return !!(CB && CB.cases.length); }
  function caseById(id) { var out = null; if (casesOn()) { CB.cases.forEach(function (c) { if (c.id === id) { out = c; } }); } return out; }
  function caseOfFile(f) { return casesOn() && f && own(CB.plan.byFile, f.id) ? CB.plan.byFile[f.id] : null; }
  /* (2.6.1) the class's own chapter has a case of its own: a file of that chapter belongs to a case of the plan */
  function ownCase() { var c = player ? +player.chapter : 0; return FILES.some(function (f) { return fileChapter(f) === c && !!caseOfFile(f); }); }
  function caseState(c) { return CASES.state(c, save); }
  /* closed: the rogue is in the gallery (caught, and the knock made or none to make); a rogue caught but not yet
     knocked on is still at large, and the case is due */
  function closedCase(st) { return !!(st && st.caught && !st.due); }
  function hasFlag(k) { return save.seen[k] === true; }
  function setFlag(k) { if (save.seen[k] === true) { return false; } save.seen[k] = true; return true; }
  function numOf(f) { return f && own(FILE_N, f.id) ? FILE_N[f.id] : f.n; }
  function upFirst(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  /* "Case closed." from the stamp's words, for a screen reader */
  function stampWords(s) { return upFirst(String(s || "").toLowerCase()) + "."; }
  /* the words of a case's lines */
  function caseMap(c, st, more) {
    var r = villain(c) || {}, s = st || caseState(c), k;
    var m = { alias: r.aliasMid || r.alias || "", Alias: r.alias || "", name: r.name || "", hook: r.hook || "", lit: s.lit, lamps: s.lamps, Count: countWord(s.lamps), chapter: c.chapter, n: c.n, title: r.caseTitle || "" };
    for (k in more || {}) { if (own(more, k)) { m[k] = more[k]; } }
    return m;
  }
  /* the casebook's cases, worked out when it opens (useCasebook): the plan, the files in case order (a chapter's
     cases first, then its other files; (2.13) their numbers follow that order, numberFiles), and the flag caught:
     of every case whose files are all solved already (old stars from 2.2) */
  function useCases(p) {
    CB = null;
    if (!CASES || !LC || !p) { return; }
    var g = BOOK.course && +BOOK.course.grade ? +BOOK.course.grade : +p.grade, pl = null;
    var reg = { cases: arr(C.cases).filter(function (c) { return !!villain(c); }), units: C.units };
    if (!reg.cases.length) { return; }
    try { pl = CASES.plan(g, +p.chapter, reg, FILE_CH, save); } catch (e) { pl = null; }
    if (!pl || !arr(pl.cases).length) { return; }
    CB = { plan: pl, cases: pl.cases, grade: g };
    var had = {}, list = [];
    pl.files.forEach(function (id) { var f = fileById(id); if (f && !had[id]) { had[id] = true; list.push(f); } });
    FILES.forEach(function (f) { if (!had[f.id]) { list.push(f); } });
    FILES = list;
    var got = CASES.newlyCaught(pl.cases, save).filter(function (id) { return setFlag("caught:" + id); });
    if (got.length) { persist(); }
  }
  function planChapter(n) { var out = null; if (casesOn()) { CB.plan.chapters.forEach(function (x) { if (x.chapter === n) { out = x; } }); } return out; }
  /* a case on the casebook has a file of its own there. One none of whose files is there (its unit could not be
     opened, or a test's unit stands in for its chapter) is left out of the chapter, of the files' numbers and of
     his lines: its chapter is shown as in 2.2. The gallery keeps its rogue. */
  function shownCase(c) { return !!c && arr(c.files).some(function (id) { return !!fileById(id); }); }
  /* the evidence of the lamps lit, in the order the files were solved, for the kit */
  function cluesOf(c, st) {
    var r = villain(c), ls = r && r.leads ? r.leads : {};
    return st.clueOrder.filter(function (id) { return own(ls, id) && ls[id]; }).map(function (id) { var x = ls[id]; return { icon: x.icon, alt: x.alt, clue: x.clue }; });
  }
  /* the street of a case (Rogues.closer): size "strip" (a header) or "view" (the case screen, the results) */
  function closerFor(c, st, size, fresh) {
    var R = rogues();
    if (!R) { return null; }
    try { return R.closer({ style: C.closer || "street", steps: st.lamps, lit: st.lit, bright: st.bright, ribbons: st.ribbons, clues: cluesOf(c, st).slice(0, st.lit), villain: c.villain, size: size, fresh: !!fresh }); } catch (e) { return null; }
  }
  function bustHtml(c, shadow) {
    var R = rogues(), h = "";
    if (R && typeof R.bust === "function") { try { h = String(R.bust(c.villain, !!shadow) || ""); } catch (e) { h = ""; } }
    return h || icon("glass", "ic cs-badge");
  }
  function frameHtml(o) {
    var R = rogues(), h = "";
    if (R && typeof R.frame === "function") { try { h = String(R.frame(o) || ""); } catch (e) { h = ""; } }
    return h;
  }
  /* the line under a case's header: New case!, Lamps lit: 2 of 4, Every lamp is lit, Chapter 4, case 1 */
  function stateLine(c, st) {
    var S = LC.state;
    if (st.status !== "open") { return fill(S.covered, caseMap(c, st)); }
    if (st.due) { return S.due; }
    if (!st.caught && !st.lit && !hasFlag("case:" + c.id)) { return S.fresh; }
    return fill(S.lamps, caseMap(c, st));
  }
  /* a case on the casebook: its header (a button to the case screen; a covered one while the case before it is
     open), then (2.13) its leads, a row each */
  function caseHtml(c, nf, first, done, left, kind) {
    var r = villain(c), st = caseState(c), U = LC.ui, A = LC.a11y || {}, n = esc(fill(U.caseN, { n: c.n }));
    var shut = closedCase(st), h = '<div class="cs-case' + (shut ? " caught" : "") + (st.due ? " due" : "") + (st.status !== "open" ? " sealed" : "") + '">';
    if (st.status !== "open") {
      var before = c.after ? caseById(c.after) : null;
      return h + '<div class="cs-head cs-covered"><span class="cs-n">' + n + '</span><span class="cs-seal">' + rich(fill(LC.sealed, caseMap(before || c))) + "</span></div></div>";
    }
    var state = shut ? stampWords(LC.stamp.closed) : stateLine(c, st);
    var label = fill(A.header || "{title}. {state}", caseMap(c, st, { state: /[.!?]$/.test(state) ? state : state + "." }));
    h += '<button type="button" class="cs-head" data-case="' + esc(c.id) + '" aria-label="' + esc(plain(label)) + '"><span class="cs-bust">' + bustHtml(c, !shut) + "</span>" +
      '<span class="cs-txt"><span class="cs-n">' + n + '</span><b class="cs-title">' + txt(r.caseTitle) + '</b><span class="cs-alias">' + txt(r.alias) + "</span></span>" +
      '<span class="cs-strip"></span>' + (shut ? '<span class="cs-stamp">' + esc(LC.stamp.closed) + "</span>" : '<span class="cs-state">' + esc(state) + "</span>") + "</button>";
    h += '<ul class="fl-list cs-leads">';
    c.files.forEach(function (id) { var f = fileById(id); if (f) { h += rowHtml(f, nf, first, done, left, kind); } });
    return h + "</ul></div>";
  }
  /* a chapter with cases: its cases, each with its leads, then (2.13) its other files group by group, as in a
     chapter with no case (groupsHtml; its other case files are "More case files") */
  function chapterCasesHtml(x, nf, first, done, left, kind) {
    var shown = x.cases.filter(shownCase), extra = x.extra.map(fileById).filter(Boolean);
    var h = '<div class="cs-list">';
    shown.forEach(function (c) { h += caseHtml(c, nf, first, done, left, kind); });
    return h + "</div>" + groupsHtml(extra, true, nf, first, done, left);
  }
  /* the streets of the headers go in once the casebook is on the page (the kit gives elements) */
  function fillStrips(v) {
    Array.prototype.forEach.call(v.querySelectorAll(".cs-head .cs-strip"), function (slot) {
      var c = caseById(slot.parentNode.getAttribute("data-case")), s = c ? closerFor(c, caseState(c), "strip") : null;
      if (s) { slot.appendChild(s); } else { slot.parentNode.removeChild(slot); }
    });
  }
  /* the Rogues' Gallery beside the rank: a small frame for each rogue of the grade and how many are caught, "1 of 2
     caught" ((2.13) a card, a button to the gallery as the strip was; its name, for a screen reader and on a wide
     screen, is the strip's line: "Rogues' Gallery: 1 of 2 caught") */
  function galleryStripHtml() {
    var caught = 0, fr = "", U = LC.ui;
    CB.cases.forEach(function (c) {
      var st = caseState(c);
      var shut = closedCase(st);
      if (shut) { caught++; }
      fr += '<span class="gs-f">' + frameHtml({ who: c.villain, shadow: !shut, covered: !shut && st.status !== "open" }) + "</span>";
    });
    var w = { caught: caught, total: CB.cases.length };
    return '<button type="button" class="gal-strip" data-action="gallery" aria-label="' + esc(fill(U.galleryCount, w)) + '"><span class="gs-lb">' + esc(U.gallery) + '</span><span class="gs-fr" aria-hidden="true">' + fr + "</span>" +
      '<span class="gs-t"><b>' + esc(fill(U.galleryN || "{caught} of {total}", w)) + "</b><small>" + esc(U.galleryCaught || "caught") + "</small></span></button>";
  }
  /* "Welcome back, detective." begins the line of a case still open: he says it once a visit, and a line that
     says how the player came (the games' home page) takes its place, as his hello does in 2.2 */
  function noHello(s) { return String(s).replace(/^Welcome back, detective[.!]\s+/, ""); }
  /* what he says on the casebook (lines.cases.home), from the suggestion, with a mood for each bubble. A casebook
     with no case open (its grade's cases all in the chapters ahead, or none of their files there) has no case to
     talk of, and keeps the lines of 2.2 (null). A suggestion with no case of its own (a ribbon in an extra file),
     or in a case already closed, leaves him the first open case still at large: the gallery's line is for every
     open case closed. (2.8) own: the file of the class's own chapter that the main button opens in place of a case's
     lead (a chapter with no case of its own, home()): a new player hears home.firstOwn, which names that file, and
     not home.first's "Shall we take the case?". */
  function caseHomeLines(sug, first, rank, own) {
    var H = LC.home, open = CB.cases.filter(function (x) { return shownCase(x) && caseState(x).status === "open"; });
    if (!open.length) { return null; }
    var left = open.filter(function (x) { return !closedCase(caseState(x)); });
    var c = sug && sug["case"] ? caseById(sug["case"]) : null;
    if (!c || closedCase(caseState(c))) { c = left.length ? left[0] : null; }
    var st = c ? caseState(c) : null;
    function fl(list, cc) { return arr(list).map(function (s) { return fill(s, cc ? caseMap(cc) : { rank: esc(rank.title) }); }); }
    if (first && own && arr(H.firstOwn).length) {
      return { lines: arr(H.firstOwn).map(function (s) { return fill(s, { chapter: fileChapter(own), n: numOf(own), title: esc(own.title) }); }), moods: ["!wave", "point", "point"], kind: "first" };
    }
    if (first) { return { lines: fl(H.first), moods: ["!wave", "point", "point"], kind: "first" }; }
    if (sug && sug.kind === "knock" && c) { return { lines: fl(H.due, c), moods: ["point", "point"], kind: "due" }; }
    /* every rogue caught: "Replay any file to make its lamp burn brighter." (home.done) only while a lamp of these
       cases is below its brightest; with every lamp at its brightest, home.doneBright, which asks for nothing */
    if (!c) {
      var dim = open.some(function (x) { return arr(caseState(x).bright).some(function (b) { return !b; }); });
      return { lines: arr(dim || !H.doneBright ? H.done : H.doneBright).map(function (s) { return fill(s, { rank: esc(rank.title) }); }), moods: ["!cheer", "proud", "proud"], kind: "done" };
    }
    if (!st.lit && !hasFlag("case:" + c.id)) { return { lines: fl(H.fresh, c), moods: ["point", "point"], kind: "fresh" }; }
    return { lines: fl(H.back, c), moods: ["!wave", "point", "point"], kind: "back" };
  }
  /* "Case closed!" waits for the arrest: until a file's case is closed, the praise lines leave it out */
  function caseOpen(f) { var c = caseOfFile(f); return !!(c && villain(c) && !closedCase(caseState(c))); }
  function praiseFor(f) {
    var list = arr(L.correct);
    if (!caseOpen(f)) { return list; }
    var out = list.filter(function (s) { return !/^case closed[.!]?$/i.test(plain(s).trim()); });
    return out.length ? out : list;
  }
  function caseSafe(html, f) { return caseOpen(f) ? String(html).replace(/^Case closed!\s+/i, "") : html; }
  /* the arrest's two files load when a round may light a case's last lamp */
  function prefetchFinale(f) {
    var c = caseOfFile(f);
    if (!c || !villain(c) || window.Finale) { return; }
    var st = caseState(c);
    if (!st.caught && st.lit === st.lamps - 1 && (save.stars[f.id] || 0) < 2) { loadFinale(null); }
  }
  function loadFinale(done) {
    var waiting = 2;
    function one() { waiting--; if (!waiting && done) { done(); } }
    loadScript("js/finale.js", one);
    loadScript("js/sfx-cases.js", one);
  }

  /* ---- the case screen: the large street, the opening the first time, the case's folders, one main button */
  function showCase(id, opts) {
    opts = opts || {};
    var c = caseById(id), r = villain(c);
    if (!c || !r || caseState(c).status !== "open") { home(); return; }
    B = null; T = null;
    var st = caseState(c), U = LC.ui, opening = !!opts.opening || !hasFlag("case:" + c.id);
    var v = el("div", "view v-case"), nx = st.next ? fileById(st.next) : null, h;
    h = '<header class="cs-cover"><span class="f-tab">Chapter ' + c.chapter + " · " + esc(fill(U.caseN, { n: c.n })) + '</span><h1 class="cs-h1">' + txt(r.caseTitle) + "</h1>" +
      '<p class="cs-who"><span class="cs-bust">' + bustHtml(c, !closedCase(st)) + '</span><span class="cs-alias">' + txt(closedCase(st) ? r.name : r.alias) + "</span>" + (closedCase(st) ? '<span class="cs-stamp">' + esc(LC.stamp.closed) + "</span>" : "") + "</p></header>" +
      '<div class="cs-view"></div><div class="cs-card" hidden></div><p class="cs-line"></p><ul class="files cs-files">';
    c.files.forEach(function (fid) { var f = fileById(fid); if (f) { h += folderHtml(f, nx, false, false, 1, "lead"); } });
    h += '</ul><p class="cs-more"><button type="button" class="btn ghost sm" data-action="opening">' + icon("replay") + "<span>" + esc(U.openingAgain) + "</span></button>" +
      (st.watched ? '<button type="button" class="btn ghost sm" data-action="arrest">' + icon("replay") + "<span>" + esc(U.arrestAgain) + "</span></button>" : "") + "</p>" +
      '<div class="dock stick"><button type="button" class="btn ghost" data-action="skip">' + icon("skip") + '<span class="sk-t">' + esc(U.skip) + '</span></button><button type="button" class="btn primary" data-primary><span class="p-lab"></span>' + icon("next") + "</button></div>";
    v.innerHTML = h;
    setView("case", v);
    setMid('<span class="tb-file"><b>' + esc(fill(U.caseN, { n: c.n })) + "</b>" + txt(r.caseTitle) + "</span>");
    CV = { c: c, v: v, slot: v.querySelector(".cs-view"), card: v.querySelector(".cs-card"), line: v.querySelector(".cs-line"), skip: v.querySelector('[data-action="skip"]'), lab: v.querySelector(".p-lab"), view: null, opening: false, beats: [], i: 0, kind: "", file: null };
    drawCase(opening ? 0 : st.lit, false);
    if (opening) { caseOpening(); } else { caseReady(false); }
    squeezeInspector(v.lastElementChild);
  }
  /* the street of the case screen with lit lamps (during the opening every lamp is dark) */
  function drawCase(lit, fresh) {
    if (!CV) { return; }
    var c = CV.c, st = caseState(c), n = Math.max(0, Math.min(lit, st.lit)), s = {}, k;
    for (k in st) { if (own(st, k)) { s[k] = st[k]; } }
    s.lit = n; s.clueOrder = st.clueOrder.slice(0, n);
    CV.shown = n;
    if (CV.view && typeof CV.view.update === "function") {
      try { CV.view.update({ steps: s.lamps, lit: n, bright: s.bright, ribbons: s.ribbons, clues: cluesOf(c, s), villain: c.villain, size: "view", fresh: !!fresh }); } catch (e) { CV.view = null; }
    }
    if (!CV.view) {
      CV.slot.textContent = "";
      CV.view = closerFor(c, s, "view", fresh);
      if (CV.view) { CV.slot.appendChild(CV.view); } else { CV.slot.hidden = true; }
    }
    CV.line.textContent = fill(LC.state.lamps, { lit: n, lamps: s.lamps });
  }
  /* the opening: five beats of the rogue's record and the plan, Next and Skip on each */
  function caseOpening() {
    var c = CV.c, r = villain(c), beats = arr(r.opening).filter(function (b) { return b && typeof b.say === "string" && b.say; }).slice(0, 5);
    /* (2.13) {first}: the number of the case's first file (a chapter's second case does not begin at File 1) */
    var f1 = null;
    c.files.forEach(function (id) { if (!f1) { f1 = fileById(id); } });
    beats.push({ mood: "point", say: fill(LC.opening, caseMap(c, null, { first: f1 ? numOf(f1) : 1 })) });
    clearViewTimers();
    CV.beats = beats; CV.i = 0; CV.opening = true;
    if (CV.shown) { drawCase(0, false); }
    caseBeat();
    reserveStage(beats.map(function (b) { return [{ html: b.say }]; }), { dots: [0, beats.length] });
  }
  function caseBeat() {
    var b = CV.beats[CV.i], last = CV.i >= CV.beats.length - 1, m = b.mood || "idle";
    if (m.charAt(0) === "!") { act(m.slice(1), 2200); mood("idle"); } else { mood(m); }
    caseCard(b);
    say([{ html: b.say }], { dots: [CV.i, CV.beats.length] });
    if (last) { caseEnd(); } else { CV.skip.hidden = false; CV.lab.textContent = LC.ui.next; }
  }
  /* the sign with the Latin, or the rogue's calling card, under the street while he talks of it */
  function caseCard(b) {
    var box = CV.card, r = villain(CV.c), cd = r.card || {};
    if (b && b.show === "sign" && b.sign) { box.innerHTML = '<p class="cs-sign" lang="la">' + rich(b.sign) + "</p>"; box.hidden = false; }
    else if (b && b.show === "card") {
      box.innerHTML = '<div class="cs-calling"><span class="cs-bust">' + bustHtml(CV.c, true) + '</span><p><span class="cs-say">“' + rich(cd.say || "") + "”</span>" + (cd.en ? ' <span class="cs-en">(' + rich(cd.en) + ")</span>" : "") + "<b>" + txt(r.alias) + "</b></p></div>";
      box.hidden = false;
    } else { box.hidden = true; box.textContent = ""; }
  }
  function caseSkip() {
    if (!CV || !CV.opening) { return; }
    CV.i = CV.beats.length - 1;
    Sfx.play("tap");
    caseBeat();
  }
  /* the end of the opening (its last beat, or Skip): the flag case:, then the lamps of files solved before
     light one after another; with every file solved, the knock is due */
  function caseEnd() {
    var c = CV.c, was = hasFlag("case:" + c.id);
    CV.opening = false;
    if (setFlag("case:" + c.id)) { persist(); }
    var st = caseState(c), k;
    caseReady(true);
    if (was || !st.lit) { return; }
    for (k = 1; k <= st.lit; k++) { later(drawCase.bind(null, k, true), reduced() ? 0 : 2600 + (k - 1) * 1400); }
    later(function () {
      var s2 = caseState(c), ls = [LC.oldStars];
      if (s2.due) { ls.push(fill(LC.oldCornered, caseMap(c, s2))); }
      mood(s2.due ? "point" : "proud");
      say(ls.map(function (x) { return { html: x }; }));
    }, reduced() ? 0 : 2600 + st.lit * 1400);
  }
  /* the case's main button: Open File N, Knock on the door, or Watch the arrest again */
  function caseReady(quiet) {
    var c = CV.c, r = villain(c), st = caseState(c), U = LC.ui, nx = st.next ? fileById(st.next) : null;
    CV.skip.hidden = true;
    if (!CV.opening) { caseCard(null); }
    CV.file = null;
    if (st.due) { CV.kind = "knock"; CV.lab.textContent = U.knock; }
    else if (nx) { CV.kind = "file"; CV.file = nx; CV.lab.innerHTML = esc(fill(U.openFile, { n: numOf(nx) })) + "<small>" + txt(nx.title) + "</small>"; }
    else if (closedCase(st)) { CV.kind = "arrest"; CV.lab.textContent = U.arrestAgain; }
    else { CV.kind = "home"; CV.lab.textContent = "Case files"; }
    if (quiet) { return; }
    var H = LC.home, line = st.due ? arr(H.due)[0] : (closedCase(st) ? (nx ? LC.bonus : r.after) : noHello(arr(H.back)[0] || ""));
    mood(closedCase(st) && !nx ? "proud" : "point");
    sayLine(fill(line || "", caseMap(c, st)));
    reserveStage(null, null);
  }
  function casePrimary() {
    if (!CV) { return; }
    if (CV.opening) {
      if (!speech.done) { finishTyping(); return; }
      Sfx.play("tap");
      CV.i++;
      caseBeat();
      return;
    }
    Sfx.play("tap");
    var c = CV.c;
    if (CV.kind === "knock") { knock(c.id); }
    else if (CV.kind === "file" && CV.file) { openFile(CV.file.id); }
    else if (CV.kind === "arrest") { knock(c.id, { replay: true }); }
    else { home(); }
  }

  /* ---- the arrest (js/finale.js): in the finale view, the lines in his bubble with their speakers' name tags */
  function finStop() {
    if (FIN) { var f = FIN; FIN = null; try { f.destroy(); } catch (e) { /* ignore */ } }
    if (finMO) { finMO.disconnect(); finMO = null; }
    if (app.classList.contains("fn-small")) { app.classList.remove("fn-small"); app.style.removeProperty("--insp"); }
    app.style.removeProperty("--fn-words");
    /* (and the case screen's words: every screen starts with a bubble that says nothing of more) */
    if (bubble.classList.contains("more") || bText.hasAttribute("tabindex")) { bubble.classList.remove("more"); wordsKeys(false); }
    if (bName.className !== "b-name" || bName.textContent !== D.inspector.name) { bName.textContent = D.inspector.name; bName.className = "b-name"; }
    bubble.classList.remove("tag-flow");
  }
  /* a name tag that does not fit on one line above the bubble (a long alias, or his own name, with the text made
     large) takes a place of its own at the top of the bubble, above the words. (2.3) On every
     screen: his own tag with the text at 200% made the page of 2.2 scroll sideways on a phone. Called when he
     speaks, when the screen is fitted again and when his figure gives up height; with the text at its usual size
     every tag fits, and nothing is written at all (no class taken off that is not there). */
  function tagFit() {
    var on = bubble.classList.contains("tag-flow");
    if (on) { bubble.classList.remove("tag-flow"); }
    if (bubble.getClientRects().length && bName.offsetWidth > bubble.clientWidth - 24) { bubble.classList.add("tag-flow"); }
  }
  /* (2.3) The arrest on a short screen: everyone the picture shows stays in sight, above the
     buttons. The picture keeps its shape and grows smaller instead of running under them, down to FIN_MIN of the
     desk's width; then, on the smallest phones held upright, he is smaller for the arrest (his bubble wider, so
     lower); and only then do his words give way: capped, they scroll in his bubble. Fitted when the arrest starts,
     at its end (the row of three buttons), when a name tag takes a line of the bubble, when the picture changes
     its shape and when the window changes. The arrest told in lines has no picture, and nothing to fit. */
  var FIN_MIN = 0.72, finMO = null, finH = 0;
  function finFit() {
    var v = view === "finale" ? desk.querySelector(".v-finale") : null, box = v ? v.querySelector(".fn-box") : null, pic = box ? box.querySelector(".rg-stage") : null;
    if (!pic) { wordsMore(false); return; }
    var undo = finLabel(v);
    finSize(box, pic);
    if (undo) { undo(); }
    finH = stage.offsetHeight;
    wordsMore(false);
  }
  /* while the arrest is fitted, its main button has the words that make its row the tallest ("Knock on the door"
     on two lines at 320 px), so that no later beat's row covers the picture; where the row stands under it */
  function finLabel(v) {
    var row = v.querySelector(".fn-ctl"), m = row && !row.hidden ? row.querySelector(".fn-main") : null, U = LC.ui || {};
    if (!m || getComputedStyle(row).position === "fixed") { return null; }
    var was = m.textContent, best = was, h = row.offsetHeight;
    [U.knock || "Knock on the door", U.whistle || "Blow the whistle", U.next || "Next"].forEach(function (t) {
      if (t === was) { return; }
      m.textContent = t;
      if (row.offsetHeight > h) { h = row.offsetHeight; best = t; }
    });
    m.textContent = best;
    return best === was ? null : function () { m.textContent = was; };
  }
  function finSize(box, pic) {
    box.style.removeProperty("max-width");
    app.style.removeProperty("--fn-words");
    if (app.classList.contains("fn-small")) { app.classList.remove("fn-small"); app.style.removeProperty("--insp"); fitInspector(); }
    applyReserve(true);
    var over = pageOver(), r = pic.getBoundingClientRect(), k = r.height ? r.width / r.height : 0.8, min = box.clientWidth * FIN_MIN;
    function cap(h) { box.style.maxWidth = Math.max(0, Math.floor(h * k)) + "px"; }
    if (over <= 0) { return; }
    if ((r.height - over) * k >= min) { cap(r.height - over); return; }
    if (pageHigh() < 700 && !lowLayout() && !wideLayout()) {
      app.classList.add("fn-small"); app.style.removeProperty("--insp"); fitInspector(); applyReserve(true);
      over = pageOver();
      r = pic.getBoundingClientRect();
      if (over <= 0) { return; }
      if ((r.height - over) * k >= min) { cap(r.height - over); return; }
    }
    /* his words give: the picture at its smallest, his lines capped to the room that is left (three lines at the
       least: should those leave too little, the picture gives the rest) */
    cap(min / k);
    over = pageOver();
    if (over > 0) {
      var cs = getComputedStyle(bText), lh = parseFloat(cs.lineHeight) || 22, most = parseFloat(cs.maxHeight);
      var tall = Math.min(wordsTallest(), most > 0 ? most : Infinity);
      app.style.setProperty("--fn-words", Math.max(Math.round(lh * 3), Math.floor(tall - over)) + "px");
      applyReserve(true);
      over = pageOver();
      if (over > 0) { r = pic.getBoundingClientRect(); cap(r.height - over); }
    }
  }
  /* the height of the tallest of the lines his place keeps room for, as his bubble would show it uncapped */
  function wordsTallest() {
    if (!reserve) { return bText.scrollHeight; }
    var keep = document.createDocumentFragment(), max = 0;
    while (bText.firstChild) { keep.appendChild(bText.firstChild); }
    reserve.list.forEach(function (parts) { bText.textContent = ""; bText.appendChild(partsNode(parts, reserve.opts)); max = Math.max(max, bText.scrollHeight); });
    bText.textContent = "";
    bText.appendChild(keep);
    return max;
  }
  /* the picture changes its shape (a phone turned: the finale picks the shape again at the end of a beat) */
  function finWatch(v) {
    if (finMO) { finMO.disconnect(); finMO = null; }
    var w = v.querySelector(".fn");
    if (!w || !window.MutationObserver) { return; }
    finMO = new MutationObserver(function () { if (view === "finale" && FIN) { finFit(); } });
    finMO.observe(w, { attributes: true, attributeFilter: ["class"] });
  }
  function finSay(html, info) {
    info = info || {};
    var who = info.who === "rogue" || info.who === "constable" ? info.who : "inspector";
    bName.textContent = info.tag || D.inspector.name;
    bName.className = "b-name" + (who === "inspector" ? "" : " who-" + who);
    tagFit();
    say([{ html: html, cls: info.kind === "caption" ? "cap" : "" }], { live: false, quiet: who !== "inspector" });
    /* (a name tag on a line of its own may make his place taller than the room it was fitted for) */
    if (FIN && finH && stage.offsetHeight > finH + 1) { finFit(); }
  }
  /* (2.3) On the case screen and in the arrest his words are capped and scroll inside his
     bubble. When they are taller than the bubble, it says so (the class "more": a soft fade and a small arrow at
     its lower edge, gone once the words are scrolled to their end), and the box of the words takes the keyboard
     (Tab reaches it, with a name; the arrows and Space scroll it). Where everything fits, nothing of it; on the
     screens of 2.2 nothing at all. A new line starts at its top (say). */
  var WORDS_NAME = "Speech bubble";
  function wordsMore(top) {
    if (view !== "case" && view !== "finale") {
      if (bubble.classList.contains("more") || bText.hasAttribute("tabindex")) { bubble.classList.remove("more"); wordsKeys(false); }
      return;
    }
    if (top) { bText.scrollTop = 0; }
    var more = bText.scrollHeight > bText.clientHeight + 1;
    bubble.classList.toggle("more", more && bText.scrollTop + bText.clientHeight < bText.scrollHeight - 2);
    /* (the box that has the focus keeps its place in the order of Tab until the focus leaves it) */
    if (more || document.activeElement !== bText) { wordsKeys(more); }
  }
  function wordsKeys(on) {
    if (on === bText.hasAttribute("tabindex")) { return; }
    if (on) { bText.setAttribute("tabindex", "0"); bText.setAttribute("role", "region"); bText.setAttribute("aria-label", WORDS_NAME); }
    else { bText.removeAttribute("tabindex"); bText.removeAttribute("role"); bText.removeAttribute("aria-label"); }
  }
  function wordsSeen() { if (bubble.classList.contains("more") || bText.hasAttribute("tabindex")) { wordsMore(false); } }
  bText.addEventListener("scroll", wordsSeen, { passive: true });
  bText.addEventListener("blur", wordsSeen);
  /* (the bubble wider or narrower, the cap higher or lower: his figure squeezed, a name tag on a line of its own,
     the window changed) */
  if (window.ResizeObserver) { try { new ResizeObserver(function () { if (view === "case" || view === "finale") { wordsMore(false); } }).observe(bText); } catch (e) { /* refit() still fits */ } }
  /* (2.3) The casebook with its cases, from 900 px wide: where it is taller than the window, its
     main button stays on the screen, as on the case screen (a sticky dock: .cs-stick in css4-cases.css). While it
     stands away from its own place a band of the desk's color lies under it (.stuck): its own place is as far above
     the foot's links as the casebook's gap and the foot's margin say. */
  function homeDock() {
    if (view !== "home") { return; }
    /* ((2.13) the button is the casebook's first part in the page and its last on a wide screen, by the stylesheet:
       the foot's links are found by their name) */
    var d = desk.querySelector(".v-home > .dock.cs-stick"), end = d && d.parentNode.querySelector(".home-end"), on = false;
    if (!d) { return; }
    if (end && getComputedStyle(d).position !== "static") {
      var gap = parseFloat(getComputedStyle(d.parentNode).rowGap) || 0, mt = parseFloat(getComputedStyle(end).marginTop) || 0;
      on = end.getBoundingClientRect().top - d.getBoundingClientRect().bottom > gap + mt + 1;
    }
    d.classList.toggle("stuck", on);
  }
  window.addEventListener("scroll", homeDock, { passive: true });
  /* Knock on the door: the finale view, and the arrest when its file is there ("The constables are on their way."
     while it comes). A replay (the case screen, the gallery, ?finale=) writes nothing. */
  function knock(id, opts) {
    opts = opts || {};
    var c = caseById(id), r = villain(c);
    if (!c || !r || busy) { return; }
    var st = caseState(c);
    /* (a rogue already in the gallery: the arrest again, which writes nothing) */
    if (!opts.replay && !st.due) { if (!closedCase(st)) { showCase(c.id); return; } opts.replay = true; }
    fin = { id: c.id, replay: !!opts.replay, chose: false };
    var v = el("div", "view v-finale");
    setView("finale", v);
    setMid('<span class="tb-file">' + txt(r.caseTitle) + "</span>");
    if (window.Finale && typeof window.Finale.play === "function") { playFinale(c, v); return; }
    mood("search");
    sayLine(LC.loading);
    loadFinale(function () { if (view === "finale" && desk.firstChild === v && fin.id === c.id) { playFinale(c, v); } });
  }
  function playFinale(c, v) {
    var st = caseState(c), nx = null, h = null;
    try { nx = CASES.nextCase(CB.plan, c.id, save); } catch (e) { nx = null; }
    if (nx && !villain(nx)) { nx = null; }
    try {
      h = window.Finale && typeof window.Finale.play === "function" ? window.Finale.play({
        el: v, villain: c.villain, caseId: c.id, state: { steps: st.lamps, secured: st.secured, bright: st.bright, ribbons: st.ribbons, clueOrder: st.clueOrder }, next: nx, lines: LC, inspector: D.inspector.name, still: STILL,
        say: finSay,
        mood: function (m) { mood(m || "idle"); },
        violin: function (on) { try { insp.violin(!!on); } catch (e) { /* no violin */ } },
        bow: function () { try { insp.bow(); } catch (e) { /* ignore */ } },
        typing: function () { return !speech.done; },
        finish: function () { finishTyping(); },
        announce: announce,
        onEnd: finEnd,
        onChoice: finChoice
      }) : null;
    } catch (e) { h = null; }
    if (!h) { finaleInLines(c, v, nx); return; }
    FIN = h;
    try { reserveStage(h.script().map(function (l) { return [{ html: l.html, cls: l.kind === "caption" ? "cap" : "" }]; }), null); } catch (e) { /* ignore */ }
    finWatch(v);
    finFit();
  }
  /* without js/finale.js (or the art of js/rogues.js): the Inspector tells the arrest, and the rogue still goes to the
     gallery. (2.3) Every line that a later one answers is told as well: the rogue at the door
     and when named, the constables called and come, the rogue's last words from the van (the Inspector's closing
     line answers them), each with its speaker's name tag, as in the arrest; a screen reader hears who speaks. Steps
     and captions, which need the pictures, are not told. The last line promises no music (finale.closedTold): here
     there is none. */
  function finaleInLines(c, v, nx) {
    var r = villain(c), F = r.finale || {}, U = LC.ui, LF = LC.finale || {};
    var me = function (s, m) { return { html: s, who: "inspector", mood: m }; };
    var rogue = function (s, named) { return { html: s, who: "rogue", tag: named ? r.name : r.alias }; };
    var cop = function (s) { return { html: s, who: "constable", tag: LF.constable || "Constable" }; };
    var told = [me(F.knock, "point"), rogue(F.open), me(F.named, "point"), rogue(F.answer, true), me(F.clues, "think"), me(LF.whistle, "cheer"), cop(F.constable)]
      .concat(arr(F.van).map(function (l) { return l && l.who === "rogue" ? rogue(l.say, true) : cop(l && l.say); }))
      .concat([me(F.closing, "wave"), me(LF.closedTold || LF.closed, "proud")])
      .filter(function (l) { return typeof l.html === "string" && l.html; });
    v.innerHTML = '<div class="fn-end dock stick"><button type="button" class="btn primary" data-action="gallery" data-primary>' + esc(U.seeGallery) + "</button>" +
      (nx && nx.status === "open" ? '<button type="button" class="btn ghost" data-action="nextcase" data-next="' + esc(nx.id) + '">' + esc(U.nextCase) + "</button>" : "") +
      '<button type="button" class="btn ghost" data-action="home">' + esc(U.toCasebook) + "</button></div>";
    var i = 0;
    function show() {
      var l = told[i], who = l.who;
      mood(who === "inspector" ? l.mood || "idle" : "idle");
      bName.textContent = l.tag || D.inspector.name;
      bName.className = "b-name" + (who === "inspector" ? "" : " who-" + who);
      tagFit();
      say([{ html: l.html }], { dots: told.length > 1 ? [i, told.length] : null, live: false, quiet: who !== "inspector" });
      announce((who === "inspector" ? "" : (l.tag || "") + ": ") + aloud(l.html));
      bNext.hidden = i >= told.length - 1;
    }
    seq = { next: function () { if (i < told.length - 1) { i++; show(); } } };
    if (told.length) { show(); }
    reserveStage(told.map(function (l) { return [{ html: l.html }]; }), told.length > 1 ? { dots: [0, told.length] } : null);
    finEnd("end", c.id);
  }
  /* the end of the arrest, or Skip: the flags (once; never on a replay) */
  function finEnd(how, id) {
    /* (the row of three buttons at the end is taller than the row before it: where his column holds the buttons,
       a phone on its side or a page zoomed in, he and his bubble are placed again above it) */
    if (view === "finale") { fitInspector(); finFit(); }
    if (fin.replay || fin.id !== id) { return; }
    var a = setFlag("caught:" + id), b = setFlag("finale:" + id);
    if (a || b) { persist(); }
  }
  /* the three buttons at the end: one tap is acted on, never two */
  function finChoice(what, id, next, quiet) {
    if (fin.chose || fin.id !== id) { return; }
    fin.chose = true;
    if (!quiet) { Sfx.play("tap"); }
    var nc = next && next.id ? caseById(next.id) : null;
    if (what === "next" && nc && caseState(nc).status === "open") { showCase(nc.id); }
    else if (what === "gallery") { home(); openNotebook("gallery"); }
    else { home(); }
  }

  /* ---- the Rogues' Gallery in the Notebook: a frame for every case of the grade */
  function galleryHtml() {
    if (!casesOn()) { return ""; }
    var U = LC.ui, S = LC.state, h = '<section class="nb-sec nb-gal" id="nbGal"><h3>' + esc(U.gallery) + '</h3><ul class="gal">';
    CB.cases.forEach(function (c) {
      var r = villain(c), st = caseState(c), m = caseMap(c, st), cd = r.card || {};
      if (closedCase(st)) {
        var all = function (l) { return l.length > 0 && l.every(Boolean); };
        h += '<li class="gal-c caught"><span class="gal-p">' + frameHtml({ who: c.villain, brass: all(st.bright), rosette: all(st.ribbons), plate: r.short || r.name }) + "</span>" +
          '<div class="gal-t"><b class="gal-name">' + txt(r.name) + '</b><span class="gal-alias">' + txt(r.alias) + '</span><span class="gal-in">' + esc(fill(S.caughtIn, m)) + "</span>" +
          "<p>" + rich(r.trick) + "</p><p>" + rich(r.rule) + '</p><p class="gal-say">“' + rich(cd.say || "") + "”" + (cd.en ? " (" + rich(cd.en) + ")" : "") + '</p><p class="gal-after">' + rich(r.after) + "</p>" +
          '<ul class="gal-files">';
        c.files.forEach(function (fid) { var f = fileById(fid); if (f) { h += "<li>" + esc(fileName(f)) + starsHtml(save.stars[f.id] || 0) + (save.solo[f.id] ? '<svg class="gal-rb" viewBox="0 0 24 24" aria-label="' + esc(L.solo) + '" role="img"><use href="#i-ribbon"></use></svg>' : "") + "</li>"; } });
        h += '</ul><button type="button" class="btn ghost sm" data-arrest="' + esc(c.id) + '">' + icon("replay") + "<span>" + esc(U.arrestAgain) + "</span></button></div></li>";
      } else if (st.status === "open") {
        /* (at large: due, the knock is offered here too) */
        h += '<li class="gal-c"><span class="gal-p">' + frameHtml({ who: c.villain, shadow: true }) + '</span><div class="gal-t"><b class="gal-name">' + txt(r.alias) + '</b><span class="gal-in">' + esc(S.atLarge) + "</span><span>" + esc(st.due ? S.due : fill(S.lamps, m)) + "</span>" +
          (st.due ? '<button type="button" class="btn ghost sm" data-arrest="' + esc(c.id) + '">' + icon("next") + "<span>" + esc(U.knock) + "</span></button>" : "") + "</div></li>";
      } else {
        h += '<li class="gal-c covered"><span class="gal-p">' + frameHtml({ who: c.villain, covered: true }) + '</span><div class="gal-t"><span class="gal-in">' + esc(fill(S.covered, m)) + "</span></div></li>";
      }
    });
    return h + "</ul></section>";
  }
  function refreshGallery() {
    var g = $("nbGal");
    if (!g) { return; }
    var box = document.createElement("div");
    box.innerHTML = galleryHtml();
    if (box.firstChild) { g.parentNode.replaceChild(box.firstChild, g); }
  }
  /* the words of Reset progress: a casebook with cases also loses its caught rogues */
  function resetWords() {
    var w = { title: CF_RESET.title, text: CF_RESET.text, no: CF_RESET.no, yes: CF_RESET.yes };
    if (casesOn() && typeof LC.confirm === "string" && LC.confirm) { w.text = LC.confirm; }
    return w;
  }
  /* (2.3) Manage players: removing a player wipes their caught rogues too, and for a player who
     has caught one the question says so (lines.cases.wiped). players.js hands the game's confirm only the words, so
     the player is the one whose name they give ("Remove Sam?"); where two players share that name and either has
     caught a rogue, the words say it. Every other question is players.js's own. */
  function removeWords(w) {
    if (!w || !LC || typeof LC.wiped !== "string" || !LC.wiped || typeof w.title !== "string") { return w; }
    var who = LP.list().filter(function (p) { return w.title === "Remove " + p.name + "?"; });
    if (!who.some(function (p) { return caughtAny(p.id); })) { return w; }
    var o = {}, k;
    for (k in w) { if (own(w, k)) { o[k] = w[k]; } }
    o.text = fill(LC.wiped, { name: who[0].name });
    return o;
  }
  /* a player (by id) with a rogue in the gallery: a case of the registry closed in that player's progress (caught
     and knocked on, CaseLogic's state of it; case ids are never renamed or reused). A rogue whose lamps are all lit
     but who has not been knocked on yet is still at large, as the gallery says, and is not named here. */
  function caughtAny(id) {
    var pr = own(prog, id) ? prog[id] : null;
    if (!CASES || !pr || !pr.seen || typeof pr.seen !== "object") { return false; }
    return arr(C.cases).some(function (c) { return !!c && typeof c.id === "string" && closedCase(CASES.state(c, pr)); });
  }
  /* ?case=2a: the case screen; ?finale=2a: the arrest, which writes nothing (both once, when the casebook opens) */
  var urlOnce = true;
  function urlCase() {
    if (!urlOnce) { return; }
    urlOnce = false;
    var f = own(URLQ, "finale") ? String(URLQ.finale).toLowerCase() : "", k = own(URLQ, "case") ? String(URLQ["case"]).toLowerCase() : "";
    if (f && caseById(f)) { knock(f, { replay: true }); }
    else if (k && caseById(k)) { showCase(k); }
  }


  /* ---- the files of a case: the home's suggestion, the briefing, the round, the results */
  /* a file on show on the casebook: in no case, or in a case that is open (a sealed case's files count toward
     the stars of the casebook, but are not shown or suggested) */
  function shownFile(f) { var c = caseOfFile(f); return !c || caseState(c).status === "open"; }
  /* the line before a file's briefing: its lead-in; once it is solved, "Back on the beat." */
  function caseFirstLine(f) {
    var c = caseOfFile(f), r = c ? villain(c) : null, ld = r && r.leads && own(r.leads, f.id) ? r.leads[f.id] : null;
    if (!r) { return ""; }
    return (save.stars[f.id] || 0) >= 2 ? LC.replay : (ld && typeof ld.leadIn === "string" ? ld.leadIn : "");
  }
  /* the beats of a briefing in a case: the lead-in first; and while the case is open, no beat that says the case
     is closed (data.js has one, the last of File 4, "Solve this one and the case is closed for good") */
  function caseBriefing(f) {
    var list = arr(f.briefing), c = caseOfFile(f), first = caseFirstLine(f);
    if (!c || !villain(c)) { return list; }
    if (!closedCase(caseState(c))) {
      var kept = list.filter(function (ln) { return !/\bcase is closed\b/i.test(plain(ln.say)); });
      if (kept.length) { list = kept; }
    }
    return first ? [{ mood: "point", say: first, lead: true }].concat(list) : list;
  }
  /* a round of a file in a case is over (finishRound, before the save): the tries, the flag caught: when the last
     file is solved, and what the results page shows of the case */
  function caseRound(c, was, id, prev, stars, hadSolo) {
    if (stars >= 2) { delete TRIES[id]; } else { TRIES[id] = (TRIES[id] || 0) + 1; }
    var got = CASES.newlyCaught([c], save).filter(function (x) { return setFlag("caught:" + x); }).length > 0;
    var st = caseState(c), r = villain(c), ld = r.leads && own(r.leads, id) ? r.leads[id] : null, lit = prev < 2 && stars >= 2;
    return {
      c: c, st: st, lit: lit, caught: got, last: lit && !was.caught && st.lit === st.lamps,
      clue: lit && ld ? ld.clue : "", alt: lit && ld ? ld.alt : "",
      brighter: prev === 2 && stars === 3, ribbon: !hadSolo && !!save.solo[id], stuck: stars < 2 && TRIES[id] >= 3
    };
  }
  /* what he says on the results page of a file in a case, one or two bubbles' worth: the evidence (and, at the last
     lamp, the door line), a brighter lamp, a ribbon, the stuck line after three tries, or his line by the stars */
  function caseResultParts(K, stars) {
    var r = villain(K.c), m = caseMap(K.c, K.st);
    if (K.stuck) { return [{ html: LC.stuck }]; }
    if (K.lit && K.clue) { return K.last && r.door ? [{ html: K.clue }, { html: fill(r.door, m) }] : [{ html: K.clue }]; }
    if (K.last && r.door) { return [{ html: fill(r.door, m) }]; }
    if (K.brighter) { return [{ html: LC.brighter }]; }
    if (K.ribbon) { return [{ html: LC.ribbon }]; }
    return [{ html: LC.results[String(stars)] || L.results[String(stars)] || "" }];
  }
  /* for a screen reader, the lamp that has just lit comes first: "Lamp 3 is lit. Evidence: ..." */
  function caseAnnounce(K, parts) {
    var t = parts.map(function (p) { return aloud(p.html); }).join(" ");
    if (K && K.lit && K.alt && LC.a11y && LC.a11y.lampLit) { t = fill(LC.a11y.lampLit, { n: K.st.lit, what: K.alt }) + " " + t; }
    announce(t);
  }
  /* the next lead after a round: the next file of the case without 2 stars, wrapping round */
  function leadAfter(c, f) { var id = null; try { id = CASES.nextLead(c, f.id, save); } catch (e) { id = null; } return id ? fileById(id) : null; }
  /* "Watch the arrest again" in the gallery: the Notebook closes, a round in play is kept, and the arrest plays (a
     replay writes nothing; a rogue caught but not yet knocked on gets the real knock) */
  function arrestFrom(id) {
    var c = caseById(id);
    if (!c || busy) { return; }
    var st = caseState(c);
    if (!st.caught && !st.due) { return; }
    closeNotebook();
    if (view === "play" && R && !R.done) { paused = R; }
    knock(c.id, { replay: st.watched });
  }
  /* CD_TEST.cases(): the casebook's cases as the game has them now */
  function casesForTest() {
    if (!casesOn()) { return null; }
    return { grade: CB.grade, cases: CB.cases.map(function (c) {
      var st = caseState(c);
      return { id: c.id, chapter: c.chapter, n: c.n, villain: c.villain, files: c.files.slice(), status: st.status, lamps: st.lamps, lit: st.lit, next: st.next, due: st.due, caught: st.caught, watched: st.watched, opened: hasFlag("case:" + c.id) };
    }), view: view === "case" && CV ? CV.c.id : (view === "finale" ? fin.id : null), opening: !!(CV && CV.opening), numbers: (function () { var o = {}, k; for (k in FILE_N) { if (own(FILE_N, k)) { o[k] = FILE_N[k]; } } return o; })() };
  }

  /* ------------------------------------------------------------ actions */
  function toggleSound() {
    save.sound = !save.sound;
    Sfx.setMuted(!save.sound);
    tidySave();
    LP.set("sound", save.sound);
    syncSound();
    if (save.sound) { Sfx.play("tap"); }
  }
  function toggleMusic() {
    if (!MUSIC) { return; }
    save.music = !save.music;
    try { MUSIC.setEnabled(save.music); } catch (e) { /* the game works without music */ }
    LP.set("music", save.music);
    syncMusic();
  }
  function nextPiece() { if (MUSIC && save.music) { try { MUSIC.next(); } catch (e) { /* ignore */ } } }
  var ACT = {
    home: goHome,
    notebook: openNotebook,
    sound: toggleSound,
    music: toggleMusic,
    "music-next": nextPiece,
    /* (2.13) the sound button opens its menu and closes it; the menu's "About this piece" */
    audio: function () { if (audioOn) { audioClose(false); } else { audioOpen(); } },
    /* (the menu gives the focus back to its button before the Notebook opens, so that the Notebook, when it
       closes, has a button on show to give it back to) */
    "music-about": function () { audioClose(true); openNotebook("music"); },
    /* (2.14.2) the (i) of the case note, and the Close of its note */
    why: function () { if (view === "play") { whyToggle(); } },
    "why-close": function () { whyClose(true, true); },
    /* (2.17) the chips of the three steps and their (i), the buttons of their note; "Why?" on a miss of the results */
    step: stepPress,
    "step-next": stepNext,
    "step-close": function () { stepClose(true, true); },
    "why-miss": function (t) { if (view === "results") { missWhy(t); } },
    clue: askClue,
    "tr-check": trCheck,
    reset: function () { openConfirm("reset"); },
    players: function () { if (!busy) { choosePlayers(); } },
    chapter: function () { if (!busy && view === "home" && player) { if (atHome) { toHomePage("chapter"); } else { ui.changeChapter(player.id); } } },
    "claim-yes": function () { if (view === "claim") { claimYes(); } },
    "claim-no": function () { if (view === "claim") { claimNo(); } },
    /* (2.4) the offer to move up a grade */
    "up-ask": function (t) { if (view === "home" && !busy) { upShow(true, t); } },
    "up-no": function (t) { if (view === "home" && !busy) { upShow(false, t); } },
    "up-yes": function () { if (view === "home" && !busy) { upYes(); } },
    skip: function () { if (view === "briefing" && B) { briefSkip(); } else if (view === "training" && T) { finishTraining(); } else if (view === "case" && CV) { caseSkip(); } },
    practice: function () { if (view === "results" && R && R.missed.length) { startRound(R.file, R.missed.slice()); } },
    next: function () { var f = R ? FILES[FILES.indexOf(R.file) + 1] : null; if (view === "results" && f) { paused = null; briefing(f); } },
    again: function () { if (view === "results" && R) { startRound(R.file); } },
    hear: function () { if (view === "briefing" && B) { briefing(B.file, { hear: true }); } },
    retrain: function () { if (view === "briefing" && B && B.file.training) { training(B.file); } },
    /* (2.3) the cases: the gallery strip and the arrest's end, the results' ways on, the case screen's replays */
    gallery: function () { if (view === "finale" && fin.id) { finChoice("gallery", fin.id, null, true); } else if (player && casesOn() && !busy) { openNotebook("gallery"); } },
    nextcase: function (t) { if (view === "finale" && fin.id) { finChoice("next", fin.id, { id: t.getAttribute("data-next") }, true); } },
    knock: function () { var c = view === "results" && R ? caseOfFile(R.file) : null; if (c) { knock(c.id); } },
    lead: function (t) { var f = fileById(t.getAttribute("data-lead")); if (view === "results" && f) { paused = null; briefing(f); } },
    thecase: function () { var c = view === "results" && R ? caseOfFile(R.file) : null; if (c) { showCase(c.id); } },
    opening: function () { if (view === "case" && CV && !CV.opening) { caseOpening(); } },
    arrest: function () { if (view === "case" && CV) { knock(CV.c.id, { replay: true }); } }
  };
  var QUIET = { clue: 1, sound: 1, skip: 1, reset: 1, "tr-check": 1 };
  function primary(btn) {
    if (view === "home") { Sfx.play("tap"); if (btn.hasAttribute("data-knock")) { knock(btn.getAttribute("data-knock")); } else { openFile(btn.getAttribute("data-open")); } }
    else if (view === "case" && CV) { casePrimary(); }
    else if (view === "briefing" && B) { briefPrimary(); }
    else if (view === "training" && T) { trainPrimary(); }
    else if (view === "play") { nextQuestion(); }
  }
  /* The second tap of a double tap must not press a control that was not there for the first one: a
     double tap on an answer cannot press Next, and a double tap on Next cannot answer the next question
     or spend a clue. Only a true second tap is held back, and never a first one, however soon it comes
     after the screen changed and wherever it lands:
     - with a mouse the browser itself counts the clicks, and only its count (2 or more) is believed;
     - with a finger or a pen it is a touch on the same spot that began less than a quarter of a second
       after the last press, sooner than anyone could have seen what the press brought up.
     Either way it has to be the same spot and another control. The same button again, another spot and
     every key always go through, and so does anything after 0.8 s, so nothing slows a fast player. */
  var lastTap = { t: 0, x: 0, y: 0, el: null }, ptrAt = 0, ptrDown = 0, ptrKind = "";
  document.addEventListener("pointerdown", function (e) { ptrKind = e.pointerType || ""; ptrDown = now(); }, true);
  document.addEventListener("pointerup", function () { ptrAt = now(); }, true);
  function strayTap(e, t) {
    var tm = now(), byPointer = tm - ptrAt < 700;
    if (!(e.detail > 0 || byPointer)) { return false; }
    if (lastTap.el && lastTap.el !== t && Math.abs(e.clientX - lastTap.x) < 24 && Math.abs(e.clientY - lastTap.y) < 24) {
      var finger = byPointer && ptrKind !== "" && ptrKind !== "mouse";
      /* the All games link leaves the game, so a slow second tap of a double tap on "Case files" (the link
         appears under the finger) is held back a little longer there; so is one on the X of the "Why?" note where
         the X lies over the "Why?" button: it would open the note again */
      if (finger ? ptrDown - lastTap.t < (t === gamesLink || (t === why.btn && why.el && why.el.contains(lastTap.el)) ? 600 : 250) : (e.detail >= 2 && tm - lastTap.t < 800)) { return true; }
    }
    lastTap = { t: tm, x: e.clientX, y: e.clientY, el: t };
    return false;
  }
  /* A press on Next brings the next question, and its clue button or an answer may now lie under the
     pointer; a press on "Ask the Inspector" opens the clue above the answers and pushes them down, so an
     answer card may now lie where the button was. A press at that same spot (24 px) soon after is meant for
     what was there: the second click of a slow double click, or a click for another clue. So for a moment
     it may not answer or spend a clue: 1 s after Next (no one has read a new question by then), 2 s after
     a clue (the clue is still being written out); and only at that spot, only by pointer: a mouse that has
     not moved more than 4 px since the press (once it has moved, it aims anew and the guard is off), a
     finger within 24 px. The clue button itself stays pressable after a clue: a click for another clue
     gets one. Keys always go through.
     The offer to move up a grade is guarded the same way: its question opens in the place of the button,
     and on a small screen the page moves up to show it whole, so "Yes, move up" or "Not yet" may come to
     lie where the button was pressed. For 1 s a press at that spot answers neither. */
  var shift = { t: 0, x: 0, y: 0, ms: 0, clue: false, near: 24 }, SHIFT_NEXT = 1000, SHIFT_CLUE = 2000;
  document.addEventListener("pointermove", function (e) {
    if (shift.ms && e.pointerType === "mouse" && (Math.abs(e.clientX - shift.x) > shift.near || Math.abs(e.clientY - shift.y) > shift.near)) { shift.ms = 0; }
  }, true);
  function shiftTap(e, t, byPointer) {
    if (!byPointer || !shift.ms || now() - shift.t > shift.ms) { return false; }
    if (Math.abs(e.clientX - shift.x) > shift.near || Math.abs(e.clientY - shift.y) > shift.near) { return false; }
    if (t.hasAttribute("data-k") || t.hasAttribute("data-choice") || t.hasAttribute("data-tile") || t.hasAttribute("data-line") || t.getAttribute("data-action") === "tr-check") { return true; }
    if (shift.up) { return /^up-(yes|no)$/.test(t.getAttribute("data-action") || ""); }
    return !shift.clue && t.getAttribute("data-action") === "clue";
  }
  /* (the guard listens first, in the capture phase: a tap it holds back is defaultPrevented, and neither the
     screens of players.js nor the game below act on it) */
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("button, a") : null;
    if (!t || t.disabled) { return; }
    if (strayTap(e, t)) { e.preventDefault(); return; }
    /* (a click made by a script is no pointer: it has no spot, and is never held back) */
    var byPointer = e.isTrusted !== false && (e.detail > 0 || now() - ptrAt < 700);
    if (shiftTap(e, t, byPointer)) { e.preventDefault(); return; }
    var isClue = t.getAttribute("data-action") === "clue" && view === "play" && !!(R && R.cur && !R.cur.answered);
    var isUp = t.getAttribute("data-action") === "up-ask" && view === "home";
    shift = byPointer && (t.hasAttribute("data-primary") || isClue || isUp) ? { t: now(), x: e.clientX, y: e.clientY, ms: isClue ? SHIFT_CLUE : SHIFT_NEXT, clue: isClue, up: isUp, near: ptrKind === "mouse" ? 4 : 24 } : { t: 0, x: 0, y: 0, ms: 0, clue: false, near: 24 };
  }, true);
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented) { return; }
    var t = e.target && e.target.closest ? e.target.closest("button, a") : null;
    /* (the screens of players.js, root class lp, answer their own taps) */
    if (!t || t.disabled || t.closest(".lp")) { return; }
    /* on the games site the chip, "Switch player" and "Change" go to the home page in place of this page (a
       click with a key held, or by another button, is the browser's: a new tab or window) */
    if (t.tagName === "A" && t.hasAttribute("data-home")) {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) { return; }
      e.preventDefault();
      if (busy) { return; }
      Sfx.play("tap");
      toHomePage(t.getAttribute("data-home"));
      return;
    }
    var a = t.getAttribute("data-action");
    if (a && ACT[a]) {
      if (!QUIET[a]) { Sfx.play("tap"); }
      ACT[a](t);
      return;
    }
    if (t.hasAttribute("data-chart")) { Sfx.play("tap"); declChart(+t.getAttribute("data-chart")); return; }
    if (t.hasAttribute("data-noun")) { Sfx.play("tap"); declPick(+t.getAttribute("data-noun")); return; }
    /* All nouns: a chapter's list, a noun's table (a second press closes it) */
    if (t.hasAttribute("data-anch") || t.hasAttribute("data-avch")) { Sfx.play("tap"); nounChapter(t, t.getAttribute("aria-expanded") !== "true"); return; }
    if (t.hasAttribute("data-an")) { Sfx.play("tap"); nounOpen(t, t.getAttribute("aria-expanded") !== "true"); return; }
    /* (2.6) the charts of verbs and adjectives, and All verbs */
    if (t.hasAttribute("data-rcch")) { Sfx.play("tap"); rcChapter(+t.getAttribute("data-rcch")); return; }
    if (t.hasAttribute("data-rc")) { Sfx.play("tap"); rcPick(+t.getAttribute("data-rc")); return; }
    if (t.id === "rcIdx") { Sfx.play("tap"); rcIndex(!nbRc.all); return; }
    if (t.hasAttribute("data-rcsw")) { Sfx.play("tap"); rcSwitch(); return; }
    if (t.hasAttribute("data-rcbox")) { if (!t.classList.contains("open")) { Sfx.play("tap"); rcOpen(t); } return; }
    if (t.hasAttribute("data-av")) { Sfx.play("tap"); verbOpen(t, t.getAttribute("aria-expanded") !== "true"); return; }
    if (t.hasAttribute("data-decl")) { Sfx.play("tap"); declSwitch(t.getAttribute("data-decl")); return; }
    if (t.hasAttribute("data-box")) { if (!t.classList.contains("open")) { Sfx.play("tap"); declOpen(t); } return; }
    if (t.hasAttribute("data-clue-tab")) { Sfx.play("tap"); if (R && R.cur && !R.cur.answered) { showClue(+t.getAttribute("data-clue-tab"), false); } return; }
    /* (2.8) the button after the first "Also right" line of a tile question's answer: the other lines, in place */
    if (t.hasAttribute("data-also")) { Sfx.play("tap"); trAlsoOpen(t, t.getAttribute("aria-expanded") !== "true"); return; }
    if (t.hasAttribute("data-primary")) { primary(t); return; }
    /* (2.13) the line of a chapter on the casebook: the chapter opens, or folds again */
    if (t.hasAttribute("data-fold")) { Sfx.play("tap"); foldChapter(t); return; }
    /* (2.3) a case header on the casebook: the case screen; "Watch the arrest again" in the gallery */
    if (t.hasAttribute("data-case")) { Sfx.play("tap"); showCase(t.getAttribute("data-case")); return; }
    if (t.hasAttribute("data-arrest")) { Sfx.play("tap"); arrestFrom(t.getAttribute("data-arrest")); return; }
    if (t.hasAttribute("data-file")) { Sfx.play("tap"); openFile(t.getAttribute("data-file")); return; }
    /* (2.8) a tile: from the tray to the line, or from the line back to the tray */
    if (t.hasAttribute("data-tile")) { trPlace(+t.getAttribute("data-tile"), t); return; }
    if (t.hasAttribute("data-line")) { trBack(+t.getAttribute("data-line")); return; }
    if (t.hasAttribute("data-k")) {
      if (view === "training" && T) { trainSuspect(t.getAttribute("data-k"), t); } else { answer(t.getAttribute("data-k")); }
      return;
    }
    if (t.hasAttribute("data-word")) {
      var wi = +t.getAttribute("data-word");
      if (view === "training" && T) { trainWord(wi, t); }
      else if (view === "play" && R && R.cur && R.cur.q.words && wordsNow(R.cur)[wi]) { Sfx.play("tap"); showGloss(t, wordsNow(R.cur)[wi]); scenePulse(wi); }
      else if (view === "briefing" && B && B.lesson && B.lesson.words[wi]) {
        Sfx.play("tap");
        showGloss(t, B.lesson.words[wi]);
        if (LS) { try { LS.ctl.pulse(wi); } catch (e2) { /* ignore */ } }
      }
      return;
    }
    if (t.hasAttribute("data-choice") && view === "training" && T) { trainChoice(+t.getAttribute("data-choice"), t); }
  });

  /* ----------------------------------------------------------- keyboard */
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) { return; }
    var k = e.key, tgt = e.target;
    /* a text field (the name of a new player) takes its own keys: no shortcut works there */
    if (tgt && tgt.matches && tgt.matches("input:not([type=button]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable]")) {
      if (k === "Escape" && cfOpen) { e.preventDefault(); closeConfirm(); }
      return;
    }
    if (k === "Tab" || k === "Enter" || k === " " || /^Arrow/.test(k) || /^[1-4]$/.test(k)) { kb = true; }
    /* a held key is one press: it must not run through a whole briefing */
    if (e.repeat && (k === "Enter" || k === " " || /^[1-9a-z]$/i.test(k))) { e.preventDefault(); return; }
    if (cfOpen) {
      if (k === "Escape") { e.preventDefault(); closeConfirm(); } else if (k === "Tab") { trapTab(e, cf); }
      return;
    }
    if (nbOpen) {
      if (k === "Escape" || k === "n" || k === "N") { e.preventDefault(); closeNotebook(); } else if (k === "Tab") { trapTab(e, nb); }
      return;
    }
    /* (2.13) the sound menu is open: Esc closes it, Tab stays in it, M still switches the sound effects; no other
       key reaches the screen under it (Enter and Space press the menu's own button) */
    if (audioOn) {
      if (k === "Escape") { e.preventDefault(); audioClose(true); }
      else if (k === "Tab") { trapTab(e, audioMenu); }
      else if (k === "m" || k === "M") { e.preventDefault(); toggleSound(); }
      return;
    }
    /* (2.14.2) the "Why?" note: Esc closes it (the focus goes back to its button); in the sheet Tab stays */
    if (why.on && k === "Escape") { e.preventDefault(); whyClose(true, true); return; }
    /* (2.17) the steps' note: Esc closes it (the focus goes back to the chip or the (i) that opened it); Tab stays
       in a pinned one that has a button (one column; the three steps side by side have none, as the "Why?" note
       beside the Inspector) */
    if (step.on && k === "Escape") { e.preventDefault(); stepClose(true, true); return; }
    if (step.on && step.pinned && !step.all && k === "Tab") { trapTab(e, step.card); return; }
    if (why.on && why.pinned && !why.wide && k === "Tab") { trapTab(e, why.card); return; }
    if (k === "Escape") { if (upAsk && view === "home") { e.preventDefault(); upShow(false); return; } hideGloss(); return; }
    if (!speech.done && k.length === 1 && k !== " ") { finishTyping(); }
    var ae = document.activeElement;
    var onControl = !!(ae && ae !== document.body && ae.matches && ae.matches("button:not([disabled]), a[href], input, select, textarea"));
    var list, b;
    /* (2.8) on a tile: the arrows, Home, End and Backspace (trKey); the number keys do nothing on this screen */
    if (view === "play" && R && R.cur && R.cur.tr && !R.cur.answered && ae && ae.classList && ae.classList.contains("tile") && trKey(e, ae)) { return; }
    if (/^[1-4]$/.test(k)) {
      if (view === "play" && R && R.cur && !R.cur.answered) { list = desk.querySelectorAll(".answers .opt"); }
      else if (view === "training" && T && !T.outro && T.phase === "ask") {
        var s = T.tr.steps[T.i];
        list = s.kind === "pick" ? T.slot.querySelectorAll(".choice") : (s.kind === "answer" ? desk.querySelectorAll(".answers .opt") : null);
      }
      b = list ? list[+k - 1] : null;
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
      return;
    }
    if (k === "Enter" || k === " ") {
      if (onControl) { return; }
      /* (2.3: the box of his words, capped and scrolled, has the focus: there Space scrolls it) */
      if (k === " " && ae === bText) { return; }
      if (view === "play" && R && R.cur && R.cur.answered) { e.preventDefault(); nextQuestion(); return; }
      b = primaryBtn();
      if (b) { e.preventDefault(); b.click(); }
      return;
    }
    if (k === "c" || k === "C") {
      b = view === "play" ? desk.querySelector('[data-action="clue"]:not([disabled])') : null;
      if (b) { e.preventDefault(); b.click(); }
      return;
    }
    /* (2.14.2) W: the "Why?" note of the case note, open and closed */
    if (k === "w" || k === "W") {
      if (view === "play" && R && R.cur && R.cur.answered && why.btn) { e.preventDefault(); whyToggle(); }
      return;
    }
    if (k === "m" || k === "M") { e.preventDefault(); toggleSound(); return; }
    if (k === "n" || k === "N") { e.preventDefault(); openNotebook(); }
  });

  /* when the window changes size (or the fonts arrive) every screen fits itself again */
  function refit() {
    fitW = window.innerWidth;
    fitH = pageHigh();
    hideGloss();
    tagFit();
    declFit();
    fitNounTables();
    fitRcTables();
    var c = view === "play" && R ? R.cur : null, pv = c && !c.answered ? desk.querySelector(".v-play") : null;
    /* (the evidence may have made way for the old size: it has to be back before it is measured; and the
       short names of the jobs, under the words and on the cards, were for the old size too) */
    if (pv) { pv.classList.remove("no-ev"); pv.classList.remove("opt-ab"); pv.classList.remove("tr-close"); }
    var lv = view === "play" ? desk.querySelector(".v-play.lab-ab") : null;
    if (lv) { lv.classList.remove("lab-ab"); }
    fitPips();
    layoutScroll();
    fitAnswers();
    if (c && c.answered) {
      linesClear();
      var av = desk.querySelector(".v-play.answered"), tier = c.act ? "" : sceneLay(), late = tier === "late";
      actHold(c);
      if (av && av.classList.contains("ln-close")) { av.classList.remove("ln-close"); layoutScroll(); }
      if (SC && SC.tier !== tier) { dropScene(); }
      /* (late: the screen is fitted without the picture, which then stays only if it still has the room) */
      if (late) { if (SC) { SC.box.hidden = true; } } else if (!SC && av && !c.act) { sceneAnswered(av, c.q); }
      if (!docked) { app.style.removeProperty("--insp"); fitInspector(); applyReserve(); }
      fitAnswered(false);
      hopRect = null;
      if (!docked) { fitInspector(); applyReserve(); }
      trimAnswered(!!SC && !late);
      if (SC && !late && pageOver() > 0) { sceneGiveAnswered(); }
      if (!c.act) { sceneLate(av, c.q); }
      sceneSettle();
      actShow(av, c, true);
      return;
    }
    app.classList.remove("tr-small");
    app.classList.remove("tr-mini");
    app.style.removeProperty("--insp");
    fitInspector();
    tagFit();
    if (c) {
      var v = desk.querySelector(".v-play");
      if (v) { v.classList.remove("snug"); v.classList.remove("snug2"); v.classList.remove("tight"); v.classList.remove("cb-up"); v.classList.remove("bare"); v.classList.remove("no-stamp"); v.classList.remove("tr-bare"); v.classList.remove("tr-slim"); }
      var tdk = v ? v.querySelector(".tr-dock.stick") : null;
      if (tdk) { tdk.classList.remove("stick"); }
      app.classList.remove("terse");
      if (SC && SC.tier !== sceneLay()) { dropScene(); }
      if (c.tr) { trPack(false); }
      /* (2.17) (and he may stand whole again where the new size has the room: tryWhole) */
      c.noWhole = false;
      fitPlay();
      sceneAsk();
      sceneResize();
      placeLens();
      return;
    }
    applyReserve();
    if (view === "training" && T) { trainFit(); }
    else if (view === "briefing" && B) { briefFit(true); squeezeInspector(B.view.lastElementChild); applyReserve(); }
    else if (view === "results") { var ra = desk.querySelector(".res-actions"); if (ra) { ra.classList.remove("pin"); squeezeInspector(ra); resPin(ra); } }
    else if (view === "case" && CV) { squeezeInspector(CV.v.lastElementChild); wordsMore(false); }
    else if (view === "finale") { tagFit(); finFit(); }
    else if (view === "home") { homeDock(); }
  }
  var resizeRaf = 0, fitW = window.innerWidth, fitH = pageHigh(), low = false, look = 0, looks = 0;
  function onResize() { resizeRaf = 0; refit(); whyAgain(); whyWatch(1500); stepAgain(); }
  /* On a phone the height goes through several values while the browser's bars move. The screen follows at once, and when
     the height has been still for a moment it is fitted for good, where it was fitted for another height or a scene has
     waited for that (actShow). While a finger pulls the page down (low: the window is lower than the page, see pageHigh)
     nothing on it moves; until the two agree again they are compared twice a second, for some seconds. */
  function settled() {
    var a = view === "play" && R && R.cur ? R.cur.act : null;
    moving = 0;
    if (fitW !== window.innerWidth || fitH !== pageHigh() || (a && a.unsure)) { onResize(); }
    if (pageHigh() > window.innerHeight + 0.5 && looks++ < 20) { look = setTimeout(settled, 500); }
  }
  window.addEventListener("resize", function () {
    var was = low;
    if (touchScreen) {
      clearTimeout(moving);
      clearTimeout(look);
      moving = setTimeout(settled, 500);
      looks = 0;
      low = pageHigh() > window.innerHeight + 0.5;
      if ((low || was) && window.innerWidth === fitW && pageHigh() === fitH) { return; }
    }
    if (resizeRaf) { return; }
    resizeRaf = window.requestAnimationFrame ? requestAnimationFrame(onResize) : setTimeout(onResize, 60);
  });

  /* ------------------------------------------------------------ the violin
     A player who takes too long (30 seconds with no tap, click, key or scroll while a question waits for
     its answer, or a briefing or the training case waits for a tap; he is not talking, no dialog and no
     Notebook is open, the page is visible) sees the Inspector take out his violin and play: the music
     switches to a fast caprice and his bow follows its notes. Any input, another screen or a hidden page
     makes him put it away, and the 30 seconds start again. detective.js and music.js do the playing;
     the game only says when, and every call is guarded, so the game is the same with files that have no
     violin. (?idle=N sets the wait to N seconds, for tests.) */
  var IDLE_MS = 30000;
  if (own(URLQ, "idle") && +URLQ.idle >= 1 && +URLQ.idle <= 600) { IDLE_MS = Math.round(+URLQ.idle * 1000); }
  var idle = { t: 0, on: false };
  function idleView() { return view === "play" || view === "briefing" || view === "training"; }
  function idleWaits() {
    if (document.hidden || nbOpen || cfOpen || !speech.done || busy) { return false; }
    if (view === "play") { return !!(R && R.cur && !R.cur.answered); }
    return (view === "briefing" && !!B) || (view === "training" && !!T);
  }
  function idleArm() {
    clearTimeout(idle.t);
    idle.t = 0;
    if (idle.on || document.hidden || !idleView()) { return; }
    idle.t = setTimeout(idleCheck, IDLE_MS);
  }
  function idleCheck() {
    idle.t = 0;
    if (idle.on) { return; }
    if (idleWaits()) { violinOn(); return; }
    /* (he is still talking, or a dialog is open: he waits for the quiet, a second at a time) */
    if (idleView() && !document.hidden) { idle.t = setTimeout(idleCheck, 1000); }
  }
  function violinOn() {
    if (idle.on || typeof insp.violin !== "function") { return; }
    idle.on = true;
    try { insp.violin(true); } catch (e) { /* ignore */ }
    var M = window.Music;
    if (M && typeof M.setMode === "function") {
      try { M.setMode("show"); } catch (e2) { /* ignore */ }
      try { M.onnote = typeof insp.bow === "function" ? function () { try { insp.bow(); } catch (e4) { /* ignore */ } } : null; } catch (e3) { /* ignore */ }
    }
  }
  /* still: he is about to show a new mood, which puts the violin away by itself */
  function violinOff(still) {
    if (!idle.on) { return; }
    idle.on = false;
    if (!still) { try { if (typeof insp.violin === "function") { insp.violin(false); } } catch (e) { /* ignore */ } }
    var M = window.Music;
    if (M && typeof M.setMode === "function") {
      try { M.onnote = null; } catch (e3) { /* ignore */ }
      try { M.setMode("calm"); } catch (e2) { /* ignore */ }
    }
  }
  /* (a closed Notebook can scroll by itself when the music note inside it changes length: that is not the child) */
  function onInput(e) {
    if (e && e.type === "scroll" && !nbOpen && e.target && e.target.nodeType === 1 && nb && nb.contains(e.target)) { return; }
    violinOff(); idleArm();
  }
  ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(function (t) { document.addEventListener(t, onInput, { capture: true, passive: true }); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { violinOff(); clearTimeout(idle.t); idle.t = 0; } else { idleArm(); if (storeChanged()) { onProgress(); } }
  });

  /* ------------------------------------------------- test contract (SPEC 7.3) */
  window.CD_TEST = {
    state: function () {
      var c = view === "play" && R ? R.cur : null;
      var fileId = null;
      if (view === "briefing" && B) { fileId = B.file.id; }
      else if (view === "training" && T) { fileId = T.file.id; }
      else if ((view === "play" || view === "results") && R) { fileId = R.file.id; }
      return {
        view: view, fileId: fileId, questionId: c ? c.q.id : null, answered: !!(c && c.answered), retry: !!(c && c.retry),
        /* (2.14.2) the "Why?" note: "" closed, else how it is open and where */
        why: why.on ? (why.pinned ? "pinned" : "pointed") + (why.wide ? (why.up ? " above" : " under") : " sheet") : "",
        /* (2.17) the steps' note: "" closed, else how it is open and what it shows ("pinned 2", "pointed all"); and
           whether he stands whole on a tall phone */
        step: step.on ? (step.pinned ? "pinned " : "pointed ") + (step.all ? "all" : String(step.i + 1)) : "",
        whole: app.classList.contains("i-whole"),
        cluesShown: c ? c.clues : 0, stars: starsCopy(), caseId: view === "case" && CV ? CV.c.id : (view === "finale" ? fin.id || null : null)
      };
    },
    /* (2.3) the cases of the casebook, and an arrest played as a replay (it writes nothing) */
    cases: function () { return casesForTest(); },
    finale: function (id) { var c = caseById(String(id || "").toLowerCase()); if (!c || !caseState(c).open) { return false; } knock(c.id, { replay: true }); return true; },
    hint: function () {
      if (view === "play" && R && R.cur && !R.cur.answered && R.cur.tr) { return trHint(R.cur); }
      if (view === "play" && R && R.cur && !R.cur.answered) { return '[data-k="' + selEsc(R.cur.q.answer) + '"]'; }
      if (view === "training" && T) { return trainHint(); }
      return "[data-primary]";
    },
    /* the question on the desk as the data has it (a copy), and how many questions its file holds: a round
       of the noun drill draws its questions when it starts, so a test cannot look them up in a data file */
    question: function () {
      var c = view === "play" && R ? R.cur : null, q = null;
      if (!c) { return null; }
      try { q = JSON.parse(JSON.stringify(c.q)); } catch (e) { q = null; }
      return q ? { q: q, of: R.file.questions.length, drill: !!(R.file.nounDrill || R.file.verbDrill), verbs: !!R.file.verbDrill, tr: !!c.tr, la: !!(c.tr && c.tr.la) } : null;
    },
    wrong: function () {
      var c = view === "play" && R ? R.cur : null;
      if (!c || c.answered) { return null; }
      if (c.tr) { return trWrongSel(c); }
      for (var i = 0; i < c.opts.length; i++) {
        if (c.opts[i].k !== c.q.answer && !c.out[c.opts[i].k]) { return '[data-k="' + selEsc(c.opts[i].k) + '"]'; }
      }
      return null;
    },
    /* (2.8) a tile question: its tiles and line as the game has them, the game's own judge of a line of tile
       texts, and the right tile texts in the order of the answer */
    tr: function () {
      var c = view === "play" && R ? R.cur : null, tr = c && c.tr;
      if (!tr) { return null; }
      return {
        la: tr.la, checks: tr.checks, firstOk: tr.firstOk, how: tr.how, slip: tr.res ? tr.res.slip || "" : "", answered: !!c.answered,
        tiles: tr.tiles.map(function (t, id) { return { id: id, t: t.t, right: t.right >= 0, decoy: t.decoy >= 0, out: t.out }; }),
        line: tr.line.map(function (id) { return tr.tiles[id].t; }),
        right: tr.tiles.filter(function (t) { return t.right >= 0; }).map(function (t) { return t.t; }),
        rows: tr.rows ? tr.rows.map(function (r) { return r.slice(); }) : null,
        /* the rows of the tray as they stand on the screen (tiles one above another, measured) */
        trayRows: (function () {
          var tops = [];
          Array.prototype.forEach.call(desk.querySelectorAll(".tr-tray .tr-slot"), function (sl) { if (sl.getClientRects().length) { var t = Math.round(sl.getBoundingClientRect().top); if (tops.indexOf(t) < 0) { tops.push(t); } } });
          return tops.length;
        })()
      };
    },
    judge: function (texts) { var c = view === "play" && R ? R.cur : null; return c && c.tr ? trJudgeQ(c.q, arr(texts).slice()) : null; },
    /* (2.8) a round of one file that starts with the question named (for tests) */
    play: function (fileId, qid) {
      var f = fileById(String(fileId || "")), q = null, i;
      if (!f || busy) { return false; }
      for (i = 0; i < f.questions.length; i++) { if (f.questions[i].id === qid) { q = f.questions[i]; } }
      if (qid && !q) { return false; }
      startRound(f);
      if (q && R.order[0] !== q) {
        R.order.splice(R.order.indexOf(q), 1);
        R.order.unshift(q);
        R.queue = R.order.map(function (x) { return { q: x, retry: false }; });
        R.cur = null;
        showQuestion(false);
      }
      return true;
    }
  };

  /* ------------------------------------------------------------ the chapter tests
     The screens are js/tests.js, the drawing and the marks js/tests-draw.js, what each chapter draws from
     js/tests-data.js: the three are asked for when a test is opened. This is what the game lends them. */
  var TEST_SRC = ["js/tests-data.js", "js/tests-draw.js", "js/tests.js"], testRandom = Math.random, testBusy = false, testLate = 0, testFile = null;
  function openTest(f) {
    var waiting = 2, from = view;
    function show() {
      testBusy = false;
      if (view !== from) { return; }   /* (the player went on while the files came) */
      testFile = f;
      if (window.CD_TESTS) { window.CD_TESTS.open(f); } else { say([{ html: "The test paper did not arrive. Please try again." }]); }
    }
    function one() { waiting--; if (!waiting) { if (window.CD_TEST_PLAN && window.CD_TEST_DRAW) { loadScript(TEST_SRC[2], show); } else { show(); } } }
    if (window.CD_TESTS) { show(); return; }
    if (testBusy) { return; }
    testBusy = true;
    hold(f);
    loadScript(TEST_SRC[0], one); loadScript(TEST_SRC[1], one);
  }
  /* the answers of a test in progress are written a moment after the last tap, and at once when the test or the page is left */
  function testFlush() { if (testLate) { clearTimeout(testLate); testLate = 0; persist(); } }
  window.addEventListener("pagehide", testFlush);
  document.addEventListener("visibilitychange", function () { if (document.hidden) { testFlush(); } });
  /* a chart of the Notebook as the tests read it: blocks of rows of forms (chapters 2, 3 and 7 keep theirs in the unit) */
  function testChart(id) {
    var A = window.CD_ROW_CHARTS ? window.CD_ROW_CHARTS.charts : null, found = null, ms = null;
    (Array.isArray(A) ? A : Object.keys(A || {}).map(function (k) { return A[k]; })).forEach(function (c) { if (c && c.id === id) { found = c; } });
    if (found) { return found; }
    if (id === "d1") { ms = D.declension.models.map(function (m) { var o = { word: m.word, meaning: m.meaning, forms: {} }; D.declension.rows.forEach(function (r) { o.forms[r.k] = [m.stem + r.sg, m.stem + r.pl]; }); return o; }); }
    else { Object.keys(window.CD_UNITS || {}).forEach(function (k) { arr(window.CD_UNITS[k].charts).forEach(function (c) { if (c.id === id) { ms = c.models; } }); }); }
    return ms ? { id: id, title: "", blocks: [0, 1].map(function (n) {
      return { label: n ? "Plural" : "Singular", cols: ms.map(function (m) { return { w: m.word, entry: m.word, gloss: m.meaning }; }),
        rows: ["nom", "gen", "dat", "acc", "abl"].map(function (k) { return { label: D.cases[k].name.slice(0, 3) + ".", name: D.cases[k].name.toLowerCase(), cells: ms.map(function (m) { return { f: String(m.forms[k][n]).replace("|", "") }; }) }; }) };
    }) } : null;
  }
  window.CD_TESTS_HOST = {
    app: app, el: el, esc: esc, rich: rich, plain: function (s) { return plain(s); }, icon: icon, stars: function (n) { return starsHtml(n); }, chip: function (o, x) { return optionChip(o, x); },
    sentence: function (w, m) { return sentenceText(w, m); }, miss: missButton, resetMiss: function () { missWhys = []; },
    fileOf: function (id) { var u = null, f = fileById(id); if (f) { return f; } for (var k in UNITS) { arr(UNITS[k].files).forEach(function (x) { if (x.id === id) { u = x; } }); } return u; },
    chartOf: testChart, tiles: trTiles, judge: trJudgeQ, random: function () { return testRandom(); }, seed: function (fn) { testRandom = fn; },
    whose: function () { return whose(player.name).replace(/\u2019s$/, ""); }, chapterTitle: function (n) { return chapterInfo(n).short || ""; }, marks: function () { return save.marks; },
    paper: function (id) { return own(save.papers, id) ? save.papers[id] : null; },
    keepPaper: function (id, o) {
      var all = save.papers, t = Date.now();
      all[id] = { seed: o.seed, sig: o.sig, at: o.at, given: o.given, t: t };
      /* (eight tests in progress are enough: the one left longest ago makes way) */
      Object.keys(all).sort(function (a, b) { return all[b].t - all[a].t; }).slice(8).forEach(function (k) { delete all[k]; });
      clearTimeout(testLate); testLate = setTimeout(testFlush, 400);
    },
    endPaper: function (id) { if (own(save.papers, id)) { paperDone[id + " " + save.papers[id].seed] = true; delete save.papers[id]; } },
    over: pageOver, mid: setMid, notebook: function (on) { nbBtn.hidden = !on; }, mood: mood, sound: function (n) { try { Sfx.play(n); } catch (e) { /* ignore */ } },
    say: function (html) { say([{ html: html }]); },
    view: function (name, v) { setView(name, v); if (name === "ctest") { hold(testFile); } },
    row: function (id) { var f = fileById(id); return f ? rowHtml(f, null, false, false, 0) : ""; },
    /* the file to go over for a question that no case file asked: the chapter's words, its drill, its Say It */
    backFile: function (ch, sheet, part) {
      var fs = FILES.filter(function (f) { return fileChapter(f) === ch; }), hit = null;
      if (part === "words") { hit = fs.filter(function (f) { return /-words$/.test(f.id); })[0]; }
      else if (sheet) { hit = fs.filter(function (f) { return sheet.persons ? f.verbDrill : f.nounDrill; })[0]; }
      return hit ? hit.id : "";
    },
    save: function (f, m) {
      var id = f.id, was = save.marks[id], stars = starsFor(m.got / m.of), prev = save.stars[id] || 0;
      if (stars > prev) { save.stars[id] = stars; }
      if (stars === 3) { save.solo[id] = true; }   /* a test has no clues: three stars are the ribbon too */
      save.seen["round:" + id] = true;
      window.CD_TESTS_HOST.endPaper(id);
      save.marks[id] = { got: Math.max(m.got, was ? was.got : 0), of: m.of, last: m.last };
      persist();
      return { stars: stars, best: !!was && m.got > was.got, keep: was && was.got > m.got ? was.got : 0 };
    },
    results: function (v, stars, ic, full) {
      setView("results", v);
      missHover(v);
      setMid("");
      var line = L.results[String(stars)] || "";
      if (stars >= 2) { act("cheer", 2000); mood("proud"); later(function () { Sfx.play("fanfare"); if (v.querySelector(".ct-mark")) { burst(v.querySelector(".ct-mark"), full ? 22 : 12); } }, 260); } else { mood(stars ? "point" : "think"); }
      say([{ html: line }]);
    }
  };

  /* --------------------------------------------------------------- start */
  loadSave();
  try { Sfx.setMuted(!save.sound); } catch (e) { /* ignore */ }
  gamesHome();
  if (!atHome) { ownChip(); } else if (chip) { chip.setAttribute("data-home", "players"); }
  syncSound();
  buildNotebook();
  tidySave();
  try {
    if (MUSIC) {
      /* the piece is kept only from the background list: a fast piece he plays on his violin ("show") is not
         where the background music should begin again after a reload */
      MUSIC.onchange = function (m) { if (m && m.playing && m.n && m.mode !== "show" && m.n !== save.piece) { save.piece = m.n; persist(); } syncMusic(); };
      MUSIC.start(save.piece);
      MUSIC.setEnabled(save.music);
    }
  } catch (e) { /* the game works without music */ }
  syncMusic();
  LP.onchange(onPlayers);
  window.addEventListener("storage", function (e) { if (e.key === D.storageKey || e.key === null) { onProgress(true); } });
  /* The address may name a grade (?grade=6&chapter=2): that player's case files. Otherwise, on the games site,
     the player chosen on the home page (with nobody chosen, the home page, at once: the page stays blank
     meanwhile); elsewhere every visit starts on "Who's on the case?". */
  var fromLink = playerFromUrl();
  if (fromLink) { startPlayer(fromLink); }
  else if (atHome && LP.current()) { lead = arrived; startPlayer(LP.current()); }
  else if (atHome && arrived) { waitForPick(); }
  else if (atHome) { app.style.visibility = "hidden"; toHomePage("players"); }
  else { ui.players(); }
  /* (a page brought back from the browser's cache: the choice may have changed meanwhile) */
  /* (a page that comes back from the browser's back-forward cache was frozen and heard of no change made
     meanwhile: where the save was changed it reads the progress again, so that its next save does not undo a
     reset or drop a star of another page; the same when a hidden page is shown again, below) */
  window.addEventListener("pageshow", function (e) { if (e.persisted) { if (storeChanged()) { onProgress(); } if (atHome) { app.style.visibility = ""; onPlayers({ remote: true }); } } });
  /* Both fonts come in two files (plain letters, and the letters with a long mark). All four are asked
     for now, so that no line changes its height in the middle of a case, and every screen fits itself
     again whenever one arrives. */
  if (document.fonts) {
    try {
      if (document.fonts.load) { ["500 16px 'Nunito Variable'", "600 16px 'Alegreya Variable'"].forEach(function (f) { document.fonts.load(f, "a\u0101"); }); }
      if (document.fonts.addEventListener) { document.fonts.addEventListener("loadingdone", function () { refit(); }); }
      if (document.fonts.ready && document.fonts.ready.then) { document.fonts.ready.then(function () { refit(); }); }
    } catch (e) { /* ignore */ }
  }
  /* (the page's last script, started.js, says so on the desk where the game did not come this far) */
  window.CD_STARTED = true;
})();
