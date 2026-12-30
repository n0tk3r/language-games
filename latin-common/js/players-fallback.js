/*!
 * LatinPlayers (fallback): the players of the Latin games, kept in this browser.
 *
 * The pages load Case Detective's own (../case-detective/js/players.js) first. Should that file be missing, this
 * one defines window.LatinPlayers with the same API and the same storage (localStorage "latinGames.v1"), so the
 * pages keep working and the players stay. If LatinPlayers is already defined, this file does nothing at all.
 *
 * Storage, exactly as Case Detective's draft:
 *   latinGames.v1 = { v: 1, players: [{ id: "p1", name, color, grade, chapter }], last, sound, music, next }
 *   (fields it does not know, at the top and on each player, are kept as they are)
 *
 * API (see ../README.md for the details):
 *   KEY, NAME_MAX, list(), get(id), current(), choose(id), add({name, grade, chapter}), update(id, fields),
 *   remove(id), removed(id), settings(), set("sound"|"music", bool), onchange(fn) -> unsubscribe, cleanName(s),
 *   grades(), gradeInfo(g), canPlay(g), inGrade(g, ch), ownChapter(g, ch), courseOf(ch), monthChapter(g, date?),
 *   chapter(n), gradeLine(p, withCourse?), nextGrade(p),
 *   screens(host) -> { players(), add(), manage(), changeChapter(id) }
 *
 * Any chapter for any grade (as Case Detective 2.4's SHARED.md, section 2): a player of a grade that can play may be
 * on any chapter of the book, 1 to 40 (a class still on an earlier chapter, one further on, or a harder chapter to
 * try), and every read and write keeps it. A new player starts on this month's chapter, one of the grade's own
 * (first to last; 9th grade, with no month plan: chapter 28). A change of grade to the next one up (6th to 7th)
 * starts on the new grade's first chapter; another change keeps the chapter if it is one of the new grade's own,
 * else this month's. The chapter step shows the grade's own chapters, then "Earlier chapters" and "Later
 * chapters", each grouped by course, one press away.
 *
 * Classic script, no dependencies. Uses window.CD_COURSES when it is there, its own course data otherwise,
 * and the chapter titles of window.LATIN_WORDS. Never throws on a missing or locked localStorage: the list
 * then lives in memory for the visit.
 */
(function (root) {
  "use strict";
  if (root.LatinPlayers) { return; }

  var KEY = "latinGames.v1";
  var NAME_MAX = 20;
  /* the ids of the chapter steps' earlier lists, unique on the page whichever screens() draws them */
  var earlyN = 0;
  var doc = root.document;

  /* ------------------------------------------------------------ course data */
  /* months: index 0 = January ... 11 = December, the chapter of that month on Hillsdale's plan (October of
     grade 8 holds chapters 19 and 20: 20, as Case Detective's courses.js says). start: the month (1-12) the
     school year starts. */
  var OWN = {
    grades: [
      { grade: 6, course: "Latin IA", first: 1, last: 8, soon: false, start: 8,
        months: [4, 5, 6, 7, 8, 8, 8, 1, 1, 1, 2, 3] },
      { grade: 7, course: "Latin IB", first: 9, last: 17, soon: false, start: 8,
        months: [12, 13, 14, 15, 17, 17, 17, 9, 9, 9, 10, 11] },
      { grade: 8, course: "Latin II", first: 18, last: 27, soon: false, start: 8,
        months: [23, 24, 25, 26, 27, 27, 27, 18, 18, 20, 21, 22] },
      /* Hillsdale gives no month plan for 9th grade: a new 9th grader starts on chapter 28 */
      { grade: 9, course: "Latin III", first: 28, last: 40, soon: false, start: 8, months: null }
    ],
    /* warm, distinct, never purple; white text reads on each */
    playerColors: ["#b4441c", "#1f6a8a", "#2f7a4a", "#a8721e", "#8a2a32", "#36558f", "#7a5a2a", "#4d6b2a"],
    lines: {
      playersFirst: ["<b>Salvē!</b> I am Inspector Cāsus.", "Who is playing tonight? Add yourself and we can start."],
      playersBack: ["<b>Salvē!</b> Who is playing tonight?", "Tap your name to go on."],
      playersManage: ["Here you can rename a player, change a grade or a chapter, or remove a player."],
      askName: ["What is your name?", "A first name or a nickname is plenty."],
      askGrade: ["Nice to meet you, <b>{name}</b>!", "Which grade are you in?"],
      askChapter: ["Which chapter is your class on?", "I picked this month’s chapter. Change it if your class is somewhere else."],
      /* a grade with no month plan (9th): its course's first chapter is chosen */
      askChapterFirst: ["Which chapter is your class on?", "I picked the first chapter of the course. Change it if your class is somewhere else."],
      changeChapter: ["Which chapter is your class on now, <b>{name}</b>?"],
      changeGrade: ["Which grade is <b>{name}</b> in now?"]
    }
  };

  function CDC() { var c = root.CD_COURSES; return c && typeof c === "object" ? c : null; }

  function toMonths(m) {
    var out, i, keys, names = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    if (!m) { return null; }
    if (Array.isArray(m) && m.length === 12) { out = m.map(function (x) { return +x || 0; }); return out.every(function (x) { return x > 0; }) ? out : null; }
    if (typeof m === "object") {
      out = []; keys = Object.keys(m);
      for (i = 0; i < 12; i++) {
        var v = m[i + 1] != null ? m[i + 1] : m[names[i]] != null ? m[names[i]] : null;
        if (v == null) { keys.forEach(function (k) { if (k.toLowerCase().slice(0, 3) === names[i]) { v = m[k]; } }); }
        out.push(+v || 0);
      }
      return out.every(function (x) { return x > 0; }) ? out : null;
    }
    return null;
  }
  function gradeTable() {
    var c = CDC(), list = null;
    try {
      if (c && c.grades) {
        var src = Array.isArray(c.grades) ? c.grades : Object.keys(c.grades).map(function (k) { var o = c.grades[k] || {}; return Object.assign({ grade: +k }, o); });
        list = src.map(function (o) {
          var g = +o.grade, own = OWN.grades.filter(function (x) { return x.grade === g; })[0] || {};
          return {
            grade: g,
            course: String(o.course || own.course || ""),
            first: +o.first || own.first || 1,
            last: +o.last || own.last || 1,
            soon: o.soon != null ? !!o.soon : !!own.soon,
            start: +o.start || own.start || 8,
            months: toMonths(o.months) || own.months || null
          };
        }).filter(function (o) { return o.grade > 0 && o.first <= o.last; });
        if (!list.length) { list = null; }
      }
    } catch (e) { list = null; }
    return list || OWN.grades;
  }
  function copyGrade(o) {
    return { grade: o.grade, course: o.course, first: o.first, last: o.last, soon: !!o.soon, months: o.months ? o.months.slice() : null, start: o.start };
  }
  function gradeInfo(g) {
    g = +g;
    var t = gradeTable();
    for (var i = 0; i < t.length; i++) { if (t[i].grade === g) { return copyGrade(t[i]); } }
    return null;
  }
  function grades() { return gradeTable().map(copyGrade); }
  function canPlay(g) { var i = gradeInfo(g); return !!(i && !i.soon); }
  /* the book's chapters, first to last (1 to 40): every grade's together */
  function book() {
    var t = gradeTable(), lo = 0, hi = 0;
    t.forEach(function (x) { lo = lo ? Math.min(lo, x.first) : x.first; hi = Math.max(hi, x.last); });
    return { first: 1, last: hi || lo || 1 };
  }
  /* a chapter a player of the grade may be on: any chapter of the book (1 to 40) in a grade that can play (its own,
     the earlier ones and the later ones); in a grade still to come, 1 to the grade's last */
  function inGrade(g, ch) {
    var i = gradeInfo(g), b = book();
    ch = +ch;
    if (!i || Math.floor(ch) !== ch) { return false; }
    return i.soon ? ch >= 1 && ch <= i.last : ch >= b.first && ch <= b.last;
  }
  /* one of the grade's own chapters (first to last): where a new player or a change of grade starts */
  function ownChapter(g, ch) { var i = gradeInfo(g); ch = +ch; return !!(i && ch >= i.first && ch <= i.last && Math.floor(ch) === ch); }
  /* the grade whose chapters hold ch (a copy, as grades() gives it), also a grade still to come; null for none */
  function courseOf(ch) {
    ch = +ch;
    if (!(ch >= 1) || Math.floor(ch) !== ch) { return null; }
    var t = gradeTable();
    for (var i = 0; i < t.length; i++) { if (ch >= t[i].first && ch <= t[i].last) { return copyGrade(t[i]); } }
    return null;
  }
  /* the grade after the player's (a copy, as grades() gives it), if one can play: for an offer to move up; null in
     9th grade */
  function nextGrade(p) {
    var g = p && typeof p === "object" ? +p.grade : +p, t = gradeTable(), n = null;
    if (!gradeInfo(g)) { return null; }
    t.forEach(function (x) { if (x.grade > g && (!n || x.grade < n.grade)) { n = x; } });
    return n && !n.soon ? copyGrade(n) : null;
  }
  /* the chapter a change of grade starts on: the new grade's first when it is the next one up (6th to 7th: chapter
     9, also in June, when this month's chapter would be its last); else the chapter, when it is one of the new
     grade's own; else this month's */
  function startChapter(from, to, ch) {
    var t = gradeTable(), up = null, i = gradeInfo(to);
    if (!i) { return monthChapter(to); }
    if (+to === +from) { return inGrade(to, ch) ? +ch : monthChapter(to); }
    t.forEach(function (x) { if (x.grade > +from && (!up || x.grade < up.grade)) { up = x; } });
    if (up && up.grade === +to) { return i.first; }
    return ownChapter(to, ch) ? +ch : monthChapter(to);
  }
  function monthChapter(g, date) {
    var i = gradeInfo(g);
    if (!i) { return 1; }
    var d = date instanceof Date ? date : date ? new Date(date) : new Date();
    if (isNaN(d.getTime())) { d = new Date(); }
    var ch = i.months ? +i.months[d.getMonth()] : i.first;
    return ch >= i.first && ch <= i.last ? ch : i.first;
  }
  function chapter(n) {
    n = +n;
    var c = CDC(), t = "", s = "";
    try {
      var cc = c && c.chapters ? c.chapters[n] : null;
      if (cc) { t = typeof cc === "string" ? cc : String(cc.title || ""); s = typeof cc === "string" ? "" : String(cc.short || ""); }
    } catch (e) { /* ignore */ }
    if (!t) {
      try {
        var w = root.LATIN_WORDS && root.LATIN_WORDS.chapters ? root.LATIN_WORDS.chapters[n] : null;
        if (w && w.title) { t = String(w.title); }
      } catch (e2) { /* ignore */ }
    }
    if (!s && t) { s = t.split(";")[0].trim(); }
    return { title: t, short: s };
  }
  function ordinal(g) { g = +g; var s = g % 100 >= 11 && g % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][g % 10] || "th"; return g + s; }
  function gradeLine(p, withCourse) {
    if (!p) { return ""; }
    /* the course of the player's chapter: "8th grade · Latin IB · Chapter 15" for a class still on chapter 15 */
    var i = courseOf(p.chapter) || gradeInfo(p.grade), parts = [ordinal(p.grade) + " grade"];
    if (withCourse && i && i.course) { parts.push(i.course); }
    parts.push("Chapter " + p.chapter);
    return parts.join(" · ");
  }
  function colors() {
    var c = CDC();
    try { if (c && Array.isArray(c.playerColors) && c.playerColors.length) { return c.playerColors.map(String); } } catch (e) { /* ignore */ }
    return OWN.playerColors;
  }
  /* the site's own lines first (courses.js holds Case Detective's: "A new detective!") */
  function lines(name) {
    var c = CDC(), l = OWN.lines[name] || null;
    if (!l) { try { l = c && c.lines && c.lines[name] ? c.lines[name] : null; } catch (e) { l = null; } }
    l = l || [];
    return (Array.isArray(l) ? l : [l]).map(String);
  }

  /* ------------------------------------------------------------- the store */
  function cleanName(s) {
    /* (a stored value is read as text only when it is text or a number: an object in its place would throw) */
    s = String(typeof s === "string" || typeof s === "number" ? s : "").replace(/[<>\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028-\u202e\u2066-\u2069]/g, "").replace(/\s+/g, " ").trim();
    var cps = Array.from ? Array.from(s) : s.split("");
    if (cps.length > NAME_MAX) { s = cps.slice(0, NAME_MAX).join("").trim(); }
    return s;
  }
  function blank() { return { v: 1, players: [], last: null, sound: true, music: true }; }

  var mem = null, useMem = false;
  function lsGet() {
    if (useMem) { return mem; }
    try { return root.localStorage.getItem(KEY); } catch (e) { useMem = true; return mem; }
  }
  function lsSet(text) {
    mem = text;
    if (useMem) { return; }
    try { root.localStorage.setItem(KEY, text); } catch (e) { useMem = true; }
  }

  /* A player as stored: the five fields in the draft's order, then anything a later version added. */
  function tidyPlayer(o) {
    if (!o || typeof o !== "object") { return null; }
    var num = function (v) { return typeof v === "string" || typeof v === "number" ? +v : NaN; };
    var id = typeof o.id === "string" ? o.id : "", name = cleanName(o.name), g = num(o.grade), ch = num(o.chapter);
    if (!/^p\d+$/.test(id) || !name) { return null; }
    /* (a color is #rrggbb or it is replaced, as in players.js: it goes into a style, where any other text could
       cover the page or ask another site for a picture) */
    var p = { id: id, name: name, color: typeof o.color === "string" && /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : colors()[0], grade: g, chapter: ch };
    if (!gradeInfo(g)) { return null; }
    if (!inGrade(g, ch)) { p.chapter = monthChapter(g); }
    Object.keys(o).forEach(function (k) { if (!(k in p)) { p[k] = o[k]; } });
    return p;
  }
  /* the stored text when there is a list in it (an object with a list of players), else null */
  function listIn(raw) {
    var o = null;
    try { o = typeof raw === "string" && raw ? JSON.parse(raw) : null; } catch (e) { o = null; }
    return o && typeof o === "object" && !Array.isArray(o) && Array.isArray(o.players) ? o : null;
  }
  /* A reading with no list in it (nothing there, or a text that cannot be read) is not taken for an empty list
     once this page has read or written one (as in players.js): the page reads once more, and then keeps the list
     it had, so one failed reading empties nothing and the next change writes that list back whole. */
  var had = null;
  function read() {
    var raw = lsGet(), o = listIn(raw);
    if (!o && had) { raw = lsGet(); o = listIn(raw); if (!o) { raw = had; o = listIn(raw); } }
    if (o) { had = raw; }
    else { try { o = raw ? JSON.parse(raw) : null; } catch (e) { o = null; } }
    rest = [];
    if (!o || typeof o !== "object" || Array.isArray(o)) { return blank(); }
    var s = { v: 1, players: [], last: null, sound: o.sound !== false, music: o.music !== false }, seen = {}, kept = {}, top = 0;
    (Array.isArray(o.players) ? o.players : []).forEach(function (q) {
      var p = tidyPlayer(q), qid = q && typeof q === "object" && typeof q.id === "string" && /^p\d{1,6}$/.test(q.id) ? q.id : "";
      if (qid) { top = Math.max(top, +qid.slice(1)); }
      if (p && !seen[p.id]) { seen[p.id] = true; s.players.push(p); }
      else if (!p && qid && !seen[qid] && !kept[qid]) { kept[qid] = true; rest.push(q); }
    });
    s.last = typeof o.last === "string" && seen[o.last] ? o.last : null;
    Object.keys(o).forEach(function (k) { if (!(k in s)) { s[k] = o[k]; } });
    /* the number of the next id, as players.js reads it: above every id the stored list holds, so that a list
       stored without it gets it with the next write, and a removed player's id is never the next one given */
    var nx = typeof o.next === "number" || typeof o.next === "string" ? +o.next : 0;
    s.next = Math.max(top + 1, nx >= 1 && nx <= 999999 ? Math.floor(nx) : 1);
    return s;
  }
  /* the stored players this file cannot show (a grade it does not know, a name it cannot read), as the last
     reading found them: every write puts them back as they are, so this file never takes a player off the list
     whom it merely cannot show */
  var rest = [];
  function write(s) {
    var out = { v: 1, players: s.players.concat(rest), last: s.last && s.players.some(function (p) { return p.id === s.last; }) ? s.last : null, sound: s.sound !== false, music: s.music !== false };
    Object.keys(s).forEach(function (k) { if (!(k in out)) { out[k] = s[k]; } });
    had = JSON.stringify(out);
    lsSet(had);
    fire();
  }
  /* The list back in the store when it is gone from there while this page had one (as in players.js): a game
     calls this before it stores progress, so that progress never comes back without the players it belongs to.
     Nothing is written while the key is still listed among the storage's keys and only its readings answer
     nothing: that is a reading that failed, not a store that was cleared. */
  function keyThere() {
    try {
      var ls = root.localStorage, i = ls.length;
      while (i--) { if (ls.key(i) === KEY) { return true; } }
    } catch (e) { return true; }
    return false;
  }
  function keep() {
    var raw;
    if (!had || listIn(lsGet())) { return; }
    raw = lsGet();
    if (listIn(raw) || (raw === null && keyThere())) { return; }
    lsSet(had);
  }
  function copy(p) { return p ? JSON.parse(JSON.stringify(p)) : null; }
  function find(s, id) { for (var i = 0; i < s.players.length; i++) { if (s.players[i].id === String(id)) { return s.players[i]; } } return null; }

  var listeners = [];
  function fire() {
    listeners.slice().forEach(function (fn) { try { fn(); } catch (e) { /* one listener does not stop the others */ } });
  }
  try {
    root.addEventListener("storage", function (e) { if (!e || e.key === KEY || e.key === null) { fire(); } });
  } catch (e) { /* no other tabs to follow */ }

  function list() {
    var s = read(), out = s.players.slice();
    if (s.last) { out.sort(function (a, b) { return (a.id === s.last ? 0 : 1) - (b.id === s.last ? 0 : 1); }); }
    return out.map(copy);
  }
  function get(id) { return copy(find(read(), id)); }
  function current() { var s = read(); return s.last ? copy(find(s, s.last)) : null; }
  function choose(id) {
    var s = read(), p = find(s, id);
    if (!p) { return null; }
    s.last = p.id;
    write(s);
    return copy(p);
  }
  function add(o) {
    o = o || {};
    var name = cleanName(o.name);
    if (!name) { return null; }
    var s = read(), n = 0, used = {};
    s.players.forEach(function (p) { n = Math.max(n, +p.id.slice(1) || 0); used[String(p.color).toLowerCase()] = true; });
    var g = canPlay(o.grade) ? +o.grade : grades().filter(function (x) { return !x.soon; }).map(function (x) { return x.grade; })[0] || 6;
    var ch = inGrade(g, o.chapter) ? +o.chapter : monthChapter(g);
    var pal = colors(), color = pal.filter(function (c) { return !used[c.toLowerCase()]; })[0] || pal[s.players.length % pal.length];
    /* "next" (shared with Case Detective 2.2's players.js) is the number of the next id: an id is never given
       twice, so a removed child's progress can never pass to a new player */
    var num = Math.max(n + 1, (typeof s.next === "number" || typeof s.next === "string" ? +s.next : 0) || 1);
    var p = { id: "p" + num, name: name, color: color, grade: g, chapter: ch };
    s.next = num + 1;
    s.players.push(p);
    write(s);
    return copy(p);
  }
  function update(id, f) {
    f = f || {};
    var s = read(), p = find(s, id);
    if (!p) { return null; }
    if (f.name != null) { var nm = cleanName(f.name); if (nm) { p.name = nm; } }
    if (f.grade != null && gradeInfo(f.grade) && (canPlay(f.grade) || +f.grade === p.grade)) {
      /* a new grade: its first chapter when it is the next one up, else the chapter if it is one of the new grade's
         own, else this month's (startChapter); the same grade keeps any chapter it may have */
      var from = p.grade;
      p.grade = +f.grade;
      if (p.grade !== from) { p.chapter = startChapter(from, p.grade, p.chapter); }
      else if (!inGrade(p.grade, p.chapter)) { p.chapter = monthChapter(p.grade); }
    }
    if (f.chapter != null && inGrade(p.grade, f.chapter)) { p.chapter = +f.chapter; }
    write(s);
    return copy(p);
  }
  function remove(id) {
    var s = read(), before = s.players.length;
    s.players = s.players.filter(function (p) { return p.id !== String(id); });
    if (s.players.length === before) { return false; }
    if (s.last === String(id)) { s.last = null; }
    write(s);
    return true;
  }
  /* True when a player with this id was on the list and has been removed from it (as in players.js): the id was
     given out (its number is below "next") and the stored list does not hold it. A missing, empty or unreadable
     list has given no id out and says "removed" of nobody, and so does a damaged one (an entry without an id of
     its own). An entry this file cannot show (a grade it does not know) still counts as on the list. A game drops
     the progress of an id only when this says so. */
  function removed(id) {
    if (typeof id !== "string" || !/^p\d{1,6}$/.test(id) || !(+id.slice(1) >= 1)) { return false; }
    var o = listIn(lsGet()), top = 0, held = {}, whole = !!o;
    if (!o) { return false; }
    o.players.forEach(function (q) {
      var qid = q && typeof q === "object" && typeof q.id === "string" && /^p\d{1,6}$/.test(q.id) && !Object.prototype.hasOwnProperty.call(held, q.id) ? q.id : "";
      if (!qid) { whole = false; return; }
      held[qid] = true;
      top = Math.max(top, +qid.slice(1));
    });
    var nx = typeof o.next === "number" || typeof o.next === "string" ? +o.next : 0;
    var next = Math.max(top + 1, nx >= 1 && nx <= 999999 ? Math.floor(nx) : 1);
    return whole && !Object.prototype.hasOwnProperty.call(held, id) && +id.slice(1) < next;
  }
  function settings() { var s = read(); return { sound: s.sound !== false, music: s.music !== false }; }
  function set(k, v) {
    if (k !== "sound" && k !== "music") { return settings(); }
    var s = read();
    s[k] = !!v;
    write(s);
    return settings();
  }
  function onchange(fn) {
    if (typeof fn !== "function") { return function () {}; }
    listeners.push(fn);
    return function () { listeners = listeners.filter(function (f) { return f !== fn; }); };
  }

  /* ------------------------------------------------------------ the screens */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var ICONS = {
    next: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M9 5.5l6.5 6.5L9 18.5"/></svg>',
    back: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M15 5.5L8.5 12l6.5 6.5"/></svg>',
    plus: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>',
    star: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f4b730" stroke="#7a4e10" stroke-width="1.3" stroke-linejoin="round" d="M12 2.2l2.95 6.1 6.65.9-4.85 4.65 1.2 6.65L12 17.3l-5.95 3.2 1.2-6.65L2.4 9.2l6.65-.9z"/></svg>',
    check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M5.2 12.8l4.3 4.3L18.9 7.5"/></svg>'
  };

  function screens(host) {
    host = host || {};
    function icon(n) {
      var s = null;
      try { s = typeof host.icon === "function" ? host.icon(n) : null; } catch (e) { s = null; }
      return s || ICONS[n] || "";
    }
    function say(name, mood, who) {
      if (typeof host.say !== "function") { return; }
      var l = lines(name).map(function (x) { return x.replace(/\{name\}/g, function () { return esc(who || ""); }); });
      try { host.say(l, mood || "idle"); } catch (e) { /* ignore */ }
    }
    function show(el, kind) {
      if (typeof host.show === "function") { try { host.show(el, kind); } catch (e) { /* ignore */ } }
      setTimeout(function () {
        var f = el.querySelector("[data-focus]") || el.querySelector("h2");
        if (f && el.isConnected !== false) { try { f.focus({ preventScroll: false }); } catch (e) { /* ignore */ } }
      }, 30);
    }
    function picked(p, how) {
      var q = choose(p.id) || p;
      if (typeof host.picked === "function") { try { host.picked(q, how); } catch (e) { /* ignore */ } }
    }
    function make(html) { var d = doc.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
    function on(el, sel, fn) { Array.prototype.forEach.call(el.querySelectorAll(sel), function (b) { b.addEventListener("click", fn); }); }
    function avatar(p) { return '<span class="lpf-av" style="--pc:' + esc(p.color) + '" aria-hidden="true">' + esc(Array.from ? Array.from(p.name)[0] : p.name.charAt(0)) + "</span>"; }
    function line(p) { return gradeLine(p, true).split(" · ").map(function (x) { return '<span class="nw">' + esc(x) + "</span>"; }).join(" · "); }
    function starsOf(p) {
      if (typeof host.starsOf !== "function") { return ""; }
      var n = null;
      try { n = host.starsOf(p); } catch (e) { n = null; }
      return n == null || n === "" ? "" : '<span class="lpf-stars">' + icon("star") + "<b>" + esc(n) + '</b><span class="sr"> stars</span></span>';
    }
    function foot(extra) {
      var h = host.sourcesHref ? '<a class="tlink" href="' + esc(host.sourcesHref) + '">For parents: where the words and charts come from</a>' : "";
      return extra || h ? '<div class="lpf-foot">' + (extra || "") + h + "</div>" : "";
    }

    /* Who's playing? */
    function players() {
      var ps = list();
      if (!ps.length) { addScreen(); return; }
      var cur = current();
      var html = '<div class="lpf lpf-players"><h2 class="lpf-h" tabindex="-1">Who’s playing?</h2><ul class="lpf-cards">';
      ps.forEach(function (p) {
        var last = cur && cur.id === p.id;
        html += '<li><button type="button" class="lpf-card' + (last ? " last" : "") + '" data-id="' + esc(p.id) + '"' + (last ? " data-focus" : "") + ">" + avatar(p) +
          '<span class="lpf-who"><b class="lpf-name">' + esc(p.name) + "</b><small>" + line(p) + "</small></span>" + starsOf(p) +
          '<span class="lpf-go">' + (last ? "Continue" : "Play") + icon("next") + "</span></button></li>";
      });
      html += '<li><button type="button" class="lpf-card lpf-new" data-act="add"><span class="lpf-av lpf-plus" aria-hidden="true">' + icon("plus") + '</span><span class="lpf-who"><b>Add a player</b><small>Name, grade and chapter</small></span></button></li></ul>';
      html += foot('<button type="button" class="tlink" data-act="manage">Manage players</button>') + "</div>";
      var el = make(html);
      on(el, "[data-id]", function () { var p = get(this.getAttribute("data-id")); if (p) { picked(p, "continue"); } });
      on(el, '[data-act="add"]', function () { addScreen(); });
      on(el, '[data-act="manage"]', function () { manage(); });
      show(el, "players");
      say("playersBack", "wave");
    }

    /* the three steps of Add a player; also used to change a grade (from Manage) */
    function stepHead(n, total, title) {
      return '<div class="lpf-step"><span class="lpf-dots" aria-hidden="true">' +
        [1, 2, 3].slice(0, total).map(function (i) { return '<i class="' + (i === n ? "on" : i < n ? "done" : "") + '"></i>'; }).join("") +
        '</span><span class="lpf-stepn">Step ' + n + " of " + total + '</span></div><h2 class="lpf-h" tabindex="-1">' + title + "</h2>";
    }
    function nameStep(draft, back) {
      var el = make('<div class="lpf lpf-setup"><form class="card lpf-panel" novalidate>' + stepHead(1, 3, "Add a player") +
        '<label class="lpf-lab" for="lpfName">Your name</label>' +
        '<input class="lpf-input" id="lpfName" name="name" type="text" maxlength="' + NAME_MAX + '" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="next" data-focus>' +
        '<p class="lpf-hint">Only on this device. It is never sent anywhere.</p><p class="lpf-err" role="alert" hidden>Type a name first.</p>' +
        '<div class="lpf-row">' + (back ? '<button type="button" class="btn wood" data-act="back">' + icon("back") + "Back</button>" : "") +
        '<button type="submit" class="btn primary">Next' + icon("next") + "</button></div></form></div>");
      var inp = el.querySelector("input"), err = el.querySelector(".lpf-err");
      inp.value = draft.name || "";
      inp.addEventListener("input", function () { err.hidden = true; });
      el.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var n = cleanName(inp.value);
        if (!n) { err.hidden = false; inp.focus(); return; }
        draft.name = n;
        gradeStep(draft, function () { nameStep(draft, back); }, function () { chapterStep(draft); });
      });
      on(el, '[data-act="back"]', function () { if (back) { back(); } });
      show(el, "setup");
      say("askName", "wave");
    }
    function gradeStep(draft, back, next, opts) {
      opts = opts || {};
      var gs = grades(), cur = draft.grade;
      var html = '<div class="lpf lpf-setup"><div class="card lpf-panel">' + (opts.title ? '<h2 class="lpf-h" tabindex="-1">' + opts.title + "</h2>" : stepHead(2, 3, "Which grade?")) + '<div class="lpf-grades" role="group" aria-label="Grade">';
      gs.forEach(function (g) {
        var sel = cur === g.grade;
        html += '<button type="button" class="lpf-grade' + (g.soon ? " soon" : "") + '" data-g="' + g.grade + '"' + (g.soon ? ' disabled aria-disabled="true"' : "") +
          ' aria-pressed="' + (sel ? "true" : "false") + '"' + (sel || (!cur && !g.soon && !html.match(/data-focus/)) ? " data-focus" : "") + ">" +
          '<b>' + ordinal(g.grade) + " grade</b><small>" + esc(g.course) + " · chapters " + g.first + " to " + g.last + "</small>" +
          (g.soon ? '<span class="lpf-soon">Coming soon</span>' : "") + "</button>";
      });
      html += '</div><div class="lpf-row">' + (back ? '<button type="button" class="btn wood" data-act="back">' + icon("back") + "Back</button>" : "") + "</div></div></div>";
      var el = make(html);
      on(el, "[data-g]", function () {
        var g = +this.getAttribute("data-g");
        if (!canPlay(g)) { return; }
        /* a player's change of grade starts where update() would (the next grade up: its first chapter); a new
           player's on this month's chapter */
        if (draft.grade !== g) { draft.chapter = opts.from != null ? startChapter(opts.from, g, opts.chapter) : null; }
        draft.grade = g;
        next();
      });
      on(el, '[data-act="back"]', function () { if (back) { back(); } });
      show(el, "setup");
      say(opts.line || "askGrade", "think", draft.name);
    }
    function chapterStep(draft, opts) {
      opts = opts || {};
      var gi = gradeInfo(draft.grade);
      if (!gi) { return; }
      /* "This month" only for a grade with a month plan (9th has none: it starts on its first chapter) */
      var month = monthChapter(draft.grade), sel = inGrade(draft.grade, draft.chapter) ? +draft.chapter : month, ready = null, plan = !!gi.months;
      if (typeof host.filesIn === "function") { try { ready = host.filesIn(draft.grade) || null; } catch (e) { ready = null; } }
      var html = '<div class="lpf lpf-setup"><div class="card lpf-panel">' + (opts.title ? '<h2 class="lpf-h" tabindex="-1">' + opts.title + "</h2>" : stepHead(3, 3, "Which chapter?")) +
        '<p class="lpf-sub">' + esc(ordinal(draft.grade) + " grade · " + gi.course) + '</p><div class="lpf-chs" role="radiogroup" aria-label="Chapter">';
      function chBtn(c) {
        var info = chapter(c), tags = "";
        if (plan && c === month) { tags += '<span class="lpf-tag month">This month</span>'; }
        if (ready) { tags += ready[c] ? '<span class="lpf-tag ready">' + icon("check") + "Ready</span>" : '<span class="lpf-tag later">On its way</span>'; }
        return '<button type="button" class="lpf-ch" role="radio" data-ch="' + c + '" aria-checked="' + (c === sel ? "true" : "false") + '" tabindex="-1"' + (c === sel ? " data-focus" : "") + ">" +
          '<span class="lpf-chn">Chapter ' + c + "</span>" + (info.short ? '<span class="lpf-cht">' + info.short.replace(/<(?!\/?i>)[^>]*>/g, "") + "</span>" : "") + (tags ? '<span class="lpf-tags">' + tags + "</span>" : "") + "</button>";
      }
      for (var c = gi.first; c <= gi.last; c++) { html += chBtn(c); }
      html += "</div>";
      /* the earlier chapters (for a class that is still on one) and the later ones (for a class further on, or a
         harder chapter): each grouped by course, open when one of its chapters is chosen. Only the chapters the
         grade may be on (inGrade): none above the grade's last in a grade still to come, none below 1 or above 40 */
      function groupsOf(from, to) {
        var out = [], gk = null;
        for (var k = from; k <= to; k++) {
          if (!inGrade(draft.grade, k)) { continue; }
          var co = courseOf(k), key = co ? co.grade : 0;
          if (!out.length || key !== gk || out[out.length - 1].to !== k - 1) { out.push({ co: co, from: k, to: k, chs: [] }); gk = key; }
          out[out.length - 1].to = k; out[out.length - 1].chs.push(k);
        }
        return out;
      }
      var bk = book(), MORE = [
        { key: "early", title: "Earlier chapters", sub: "For a class that is still on an earlier chapter.", groups: groupsOf(1, gi.first - 1),
          has: function (n) { return n < gi.first; } },
        { key: "later", title: "Later chapters", sub: "For a class that is further on, or to try a harder chapter.", groups: groupsOf(gi.last + 1, bk.last),
          has: function (n) { return n > gi.last; } }
      ];
      MORE.forEach(function (m) {
        if (!m.groups.length) { return; }
        var id = "lpf-" + m.key + "-" + (++earlyN), open0 = m.has(sel);
        html += '<div class="lpf-early lpf-' + m.key + '"><button type="button" class="lpf-ch-open" data-more="' + m.key + '" aria-expanded="' + open0 + '" aria-controls="' + id + '">' +
          '<span class="lpf-cho-t">' + m.title + "</span><small>" + m.sub + "</small>" +
          '<small class="lpf-cho-sel" hidden>Chapter ' + sel + " chosen</small></button>" +
          '<div class="lpf-early-list" id="' + id + '"' + (open0 ? "" : " hidden") + ">";
        m.groups.forEach(function (gr) {
          var head = (gr.co && gr.co.course ? gr.co.course + " · " : "") + "chapters " + gr.from + " to " + gr.to;
          html += '<h3 class="lpf-eh">' + esc(head) + '</h3><div class="lpf-chs" role="radiogroup" aria-label="' + esc(head) + '">' + gr.chs.map(chBtn).join("") + "</div>";
        });
        html += "</div></div>";
      });
      html += '<div class="lpf-row">' + (opts.back !== false ? '<button type="button" class="btn wood" data-act="back">' + icon("back") + "Back</button>" : "") +
        '<button type="button" class="btn primary" data-act="go">' + esc(opts.go || "Start playing") + icon("next") + "</button></div></div></div>";
      var el = make(html), btns = el.querySelectorAll("[data-ch]");
      /* the closed and opened lists: { m, opener, list } for "Earlier chapters" and "Later chapters" */
      var mores = MORE.map(function (m) {
        var o = el.querySelector('[data-more="' + m.key + '"]');
        return o ? { m: m, opener: o, list: el.querySelector("#" + o.getAttribute("aria-controls")) } : null;
      }).filter(Boolean);
      function closedIn(x) { return mores.some(function (r) { return r.list.hidden && r.list.contains(x); }); }
      /* the chapters that can be reached now (the earlier and later ones only while their list is open) */
      function shown() { return Array.prototype.filter.call(btns, function (x) { return !closedIn(x); }); }
      /* each group that shows takes the Tab once: at its chosen chapter, else at its first (so Tab from an opened
         list goes into the chapters it showed) */
      function rove() {
        Array.prototype.forEach.call(btns, function (x) { x.tabIndex = -1; });
        Array.prototype.forEach.call(el.querySelectorAll('[role="radiogroup"]'), function (g) {
          if (closedIn(g)) { return; }
          var bs = g.querySelectorAll("[data-ch]"), on0 = Array.prototype.filter.call(bs, function (x) { return +x.getAttribute("data-ch") === sel; })[0] || bs[0];
          if (on0) { on0.tabIndex = 0; }
        });
      }
      /* "Chapter 20 chosen" on a closed button: only while one of its chapters is chosen and its list is closed */
      function chosenNote() {
        mores.forEach(function (r) {
          var note = r.opener.querySelector(".lpf-cho-sel");
          if (note) { note.textContent = "Chapter " + sel + " chosen"; note.hidden = !r.list.hidden || !r.m.has(sel); }
        });
      }
      function pick(b, focus) {
        Array.prototype.forEach.call(btns, function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
        sel = +b.getAttribute("data-ch");
        rove();
        chosenNote();
        if (focus) { b.focus(); }
      }
      Array.prototype.forEach.call(btns, function (b) {
        b.addEventListener("click", function () { pick(b); });
        b.addEventListener("keydown", function (e) {
          var d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
          if (!d) { return; }
          var vis = shown(), i = vis.indexOf(b);
          e.preventDefault(); pick(vis[(i + d + vis.length) % vis.length], true);
        });
      });
      mores.forEach(function (r) {
        r.opener.addEventListener("click", function () {
          var open1 = r.list.hidden;
          r.list.hidden = !open1;
          r.opener.setAttribute("aria-expanded", open1 ? "true" : "false");
          chosenNote();
          rove();
          /* the focus stays on the button; the list's first chapter comes into view */
          if (open1) { var f1 = r.list.querySelector("[data-ch]"); if (f1 && f1.scrollIntoView) { try { f1.scrollIntoView({ block: "nearest" }); } catch (e) { /* ignore */ } } }
        });
      });
      chosenNote();
      rove();
      on(el, '[data-act="back"]', function () { if (opts.onBack) { opts.onBack(); } else { gradeStep(draft, function () { nameStep(draft, list().length ? players : null); }, function () { chapterStep(draft); }); } });
      on(el, '[data-act="go"]', function () { draft.chapter = sel; (opts.onGo || finishAdd)(draft); });
      show(el, "setup");
      if (opts.line) { say(opts.line, "think", draft.name); } else { say(plan ? "askChapter" : "askChapterFirst", "point", draft.name); }
    }
    function finishAdd(draft) {
      var p = add({ name: draft.name, grade: draft.grade, chapter: draft.chapter });
      if (p) { picked(p, "added"); }
    }
    function addScreen() {
      var draft = { name: "", grade: null, chapter: null };
      nameStep(draft, list().length ? players : null);
    }

    /* Manage players */
    function manage() {
      var ps = list();
      if (!ps.length) { addScreen(); return; }
      var html = '<div class="lpf lpf-manage"><h2 class="lpf-h" tabindex="-1">Manage players</h2><ul class="lpf-mlist">';
      ps.forEach(function (p) {
        html += '<li class="card lpf-m" data-pid="' + esc(p.id) + '"><div class="lpf-mtop">' + avatar(p) + '<span class="lpf-who"><b class="lpf-name">' + esc(p.name) + "</b><small>" + line(p) + "</small></span></div>" +
          '<div class="lpf-mbtns"><button type="button" class="btn wood sm" data-act="rename">Rename</button><button type="button" class="btn wood sm" data-act="grade">Grade</button>' +
          '<button type="button" class="btn wood sm" data-act="chapter">Chapter</button><button type="button" class="btn danger sm" data-act="remove">Remove</button></div>' +
          '<form class="lpf-ren" hidden novalidate><label class="sr" for="lpfRen' + esc(p.id) + '">New name for ' + esc(p.name) + "</label>" +
          '<input class="lpf-input" id="lpfRen' + esc(p.id) + '" type="text" maxlength="' + NAME_MAX + '" autocomplete="off" spellcheck="false">' +
          '<button type="submit" class="btn primary sm">Save</button><button type="button" class="btn wood sm" data-act="cancel">Cancel</button></form></li>';
      });
      html += '</ul><div class="lpf-row"><button type="button" class="btn primary" data-act="done">Done' + icon("next") + "</button></div>" + foot("") + "</div>";
      var el = make(html);
      Array.prototype.forEach.call(el.querySelectorAll("[data-pid]"), function (li) {
        var id = li.getAttribute("data-pid"), form = li.querySelector("form"), inp = form.querySelector("input"), btns = li.querySelector(".lpf-mbtns");
        li.querySelector('[data-act="rename"]').addEventListener("click", function () {
          var p = get(id); if (!p) { return; }
          btns.hidden = true; form.hidden = false; inp.value = p.name; inp.focus(); try { inp.select(); } catch (e) { /* ignore */ }
        });
        form.querySelector('[data-act="cancel"]').addEventListener("click", function () { form.hidden = true; btns.hidden = false; li.querySelector('[data-act="rename"]').focus(); });
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          if (!cleanName(inp.value)) { inp.focus(); return; }
          update(id, { name: inp.value });
          manage();
        });
        li.querySelector('[data-act="grade"]').addEventListener("click", function () {
          var p = get(id); if (!p) { return; }
          var draft = { name: p.name, grade: p.grade, chapter: p.chapter };
          gradeStep(draft, manage, function () {
            /* a change of grade may start on the new grade's first chapter (moving up), so no "this month's chapter" */
            chapterStep(draft, { title: "Which chapter?", go: "Save", line: "changeChapter", onBack: manage, onGo: function (d) { update(id, { grade: d.grade, chapter: d.chapter }); manage(); } });
          }, { title: "Change the grade", line: "changeGrade", from: p.grade, chapter: p.chapter });
        });
        li.querySelector('[data-act="chapter"]').addEventListener("click", function () {
          var p = get(id); if (!p) { return; }
          var draft = { name: p.name, grade: p.grade, chapter: p.chapter };
          chapterStep(draft, { title: "Change the chapter", go: "Save", line: "changeChapter", onBack: manage, onGo: function (d) { update(id, { chapter: d.chapter }); manage(); } });
        });
        li.querySelector('[data-act="remove"]').addEventListener("click", function () {
          var p = get(id), btn = this; if (!p) { return; }
          confirmBox("Remove " + p.name + "?", "Their progress in these games is wiped from this device. This cannot be undone.", "Remove " + p.name, "Keep", function (yes) {
            if (yes) { remove(id); if (list().length) { manage(); } else { addScreen(); } } else { try { btn.focus(); } catch (e) { /* ignore */ } }
          });
        });
      });
      on(el, '[data-act="done"]', function () { players(); });
      show(el, "manage");
      say("playersManage", "point");
    }

    /* the chapter step alone (from the top bar's player menu) */
    function changeChapter(id) {
      var p = id ? get(id) : current();
      if (!p) { players(); return; }
      var draft = { name: p.name, grade: p.grade, chapter: p.chapter };
      chapterStep(draft, {
        title: "Change the chapter", go: "Save", line: "changeChapter",
        onBack: function () { var q = get(p.id); if (q) { picked(q, "continue"); } else { players(); } },
        onGo: function (d) { var q = update(p.id, { chapter: d.chapter }); if (q) { picked(q, "chapter"); } }
      });
    }

    return { players: players, add: addScreen, manage: manage, changeChapter: changeChapter };
  }

  /* a small confirm box in the same look (styles: .dlg in latin-common/css/common.css) */
  function confirmBox(title, text, yes, no, done) {
    var back = doc.activeElement, scrim = doc.createElement("div"), box = doc.createElement("section");
    scrim.className = "scrim lpf-cf";                  /* lpf-cf: its look on the home page (css/players.css) */
    box.className = "dlg open lpf-cf";
    box.setAttribute("role", "alertdialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "lpfCfT");
    box.setAttribute("aria-describedby", "lpfCfP");
    box.innerHTML = '<h2 id="lpfCfT">' + esc(title) + '</h2><p id="lpfCfP">' + esc(text) + '</p><div class="dlg-row">' +
      '<button type="button" class="btn primary" data-v="0">' + esc(no) + '</button><button type="button" class="btn danger" data-v="1">' + esc(yes) + "</button></div>";
    function close(v) {
      doc.removeEventListener("keydown", key, true);
      if (scrim.parentNode) { scrim.parentNode.removeChild(scrim); }
      if (box.parentNode) { box.parentNode.removeChild(box); }
      if (!v && back && back.focus) { try { back.focus(); } catch (e) { /* ignore */ } }
      done(!!v);
    }
    function key(e) {
      if (e.key === "Escape") { e.preventDefault(); close(false); }
      if (e.key === "Tab") {
        var b = box.querySelectorAll("button"), f = b[0], l = b[b.length - 1];
        if (e.shiftKey && doc.activeElement === f) { e.preventDefault(); l.focus(); } else if (!e.shiftKey && doc.activeElement === l) { e.preventDefault(); f.focus(); }
      }
    }
    Array.prototype.forEach.call(box.querySelectorAll("button"), function (b) { b.addEventListener("click", function () { close(b.getAttribute("data-v") === "1"); }); });
    scrim.addEventListener("click", function () { close(false); });
    doc.addEventListener("keydown", key, true);
    doc.body.appendChild(scrim);
    doc.body.appendChild(box);
    box.querySelector("button").focus();
  }

  root.LatinPlayers = {
    KEY: KEY, NAME_MAX: NAME_MAX, fallback: true,
    list: list, get: get, current: current, choose: choose, add: add, update: update, remove: remove, removed: removed, keep: keep,
    settings: settings, set: set, onchange: onchange, cleanName: cleanName,
    grades: grades, gradeInfo: gradeInfo, canPlay: canPlay, inGrade: inGrade, ownChapter: ownChapter, courseOf: courseOf, monthChapter: monthChapter, chapter: chapter, gradeLine: gradeLine,
    nextGrade: nextGrade,
    screens: screens
  };
})(typeof window !== "undefined" ? window : this);
