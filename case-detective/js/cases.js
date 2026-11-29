/*!
 * Case Detective: the cases (window.CaseLogic). Data in, data out: no page, no storage. A case: a rogue
 * and 3 to 6 files (CD_COURSES.cases); a file is solved at 2 or 3 stars. progress is a player's
 * { stars, solo, seen }, never changed here. Flags in seen (KEYS): "case:<id>" opening seen, "caught:<id>"
 * every file solved (it stays), "finale:<id>" arrest watched, "rank:<N>" a rank reached.
 *
 * plan(grade, chapter, registry, filesById[, progress])  the casebook: { ahead, chapters: [{ chapter, open,
 *     cases, extra }], cases, files, byFile }; a case's status is "open", "sealed" or "locked".
 *     registry: CD_COURSES. filesById: the loaded files, { <file id>: { chapter } }, in unit order.
 * state(case, progress)  { id, lamps, lit, secured, next, due, caught, watched, open, status, bright,
 *     ribbons, clueOrder, missing }; secured by file, bright and ribbons by lamp
 * nextLead(case, fileId, progress)  the next other file without 2 stars, wrapping round, or null
 * newlyCaught(cases, progress)  the ids of the cases with every file solved and no "caught:" flag
 * suggest(plan, progress, paused)  { kind: "resume" | "knock" | "lead" | "ribbon", file, case }, or null
 * nextCase(plan, id, progress)  after an arrest, the next case not caught: { id, villain, status }, or null
 */
(function (root) {
  "use strict";

  var KEYS = { opened: "case:", caught: "caught:", watched: "finale:", rank: "rank:" };
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function starsOf(p, id) { var s = p && own(p.stars, id) ? +p.stars[id] : 0; return s >= 1 && s <= 3 ? s : 0; }
  function ribbon(p, id) { return starsOf(p, id) === 3 && own(p.solo, id) && p.solo[id] === true; }
  function flag(p, key) { return !!p && own(p.seen, key) && p.seen[key] === true; }
  function status(c, p) {
    return c.locked ? "locked" : (!c.after || flag(p, KEYS.caught + c.after) || arr(c.files).some(function (id) { return starsOf(p, id) > 0; }) ? "open" : "sealed");
  }

  function state(c, p) {
    c = c || {};
    var files = arr(c.files), missing = arr(c.missing).slice(), secured = [], order = [], next = null;
    files.forEach(function (id) {
      var ok = starsOf(p, id) >= 2;
      secured.push(ok);
      if (ok) { order.push(id); } else if (next === null && missing.indexOf(id) < 0) { next = id; }
    });
    var st = status(c, p), open = st === "open", caught = flag(p, KEYS.caught + c.id), watched = flag(p, KEYS.watched + c.id);
    var whole = files.length > 0 && next === null && !missing.length;
    return {
      id: c.id, lamps: files.length, lit: order.length, secured: secured, next: next,
      due: open && !watched && (caught || whole), caught: caught, watched: watched,
      open: open, status: st,
      /* by lamp: lamp i is the i-th solved file */
      bright: files.map(function (x, i) { return i < order.length && starsOf(p, order[i]) === 3; }),
      ribbons: files.map(function (x, i) { return i < order.length && ribbon(p, order[i]); }),
      clueOrder: order, missing: missing
    };
  }

  function nextLead(c, fileId, p) {
    var files = arr(c && c.files), missing = arr(c && c.missing), n = files.length, at = files.indexOf(fileId), i, id;
    for (i = 1; i <= (at < 0 ? n : n - 1); i++) {
      id = files[(at + i + n) % n];
      if (starsOf(p, id) < 2 && missing.indexOf(id) < 0) { return id; }
    }
    return null;
  }

  function newlyCaught(list, p) {
    return arr(list).filter(function (c) {
      var s = state(c, p);
      return s.open && !s.caught && s.lit > 0 && s.lit === s.lamps && !s.missing.length;
    }).map(function (c) { return c.id; });
  }

  function plan(grade, chapter, reg, filesById, p) {
    var g = +grade, ch = +chapter, loaded = filesById || {}, byCh = [], ahead = 0, cases = [], byFile = {}, files = [];
    function chap(n) { return byCh[n] || (byCh[n] = { chapter: n, open: false, cases: [], extra: [] }); }
    var mine = arr(reg && reg.cases).filter(function (c) {
      return c && Array.isArray(c.files) && typeof c.id === "string" && +c.grade === g && +c.chapter >= 1;
    }).sort(function (a, b) { return a.chapter - b.chapter || a.n - b.n; });
    arr(reg && reg.units).concat(mine).forEach(function (u) { if (u && +u.grade === g && +u.chapter >= 1) { chap(+u.chapter); } });
    /* as in 2.2: with nothing at or below the class's chapter, the grade's first chapter opens ahead */
    var first = byCh.filter(Boolean)[0];
    if (first && first.chapter > ch) { ahead = first.chapter; }
    mine.forEach(function (c) {
      var at = chap(+c.chapter), before = at.cases[at.cases.length - 1];
      var e = {
        id: c.id, grade: g, chapter: +c.chapter, n: +c.n, villain: c.villain,
        /* a file listed twice stays in the first case */
        files: c.files.filter(function (id, i) { return !own(byFile, id) && c.files.indexOf(id) === i; }),
        locked: +c.chapter > ch && +c.chapter !== ahead, after: before ? before.id : null
      };
      e.missing = e.files.filter(function (id) { return !own(loaded, id); });
      e.status = status(e, p);
      at.cases.push(e);
      cases.push(e);
      e.files.forEach(function (id) { byFile[id] = e; });
    });
    Object.keys(loaded).forEach(function (id) {
      var f = loaded[id], n = typeof f === "number" ? f : +(f && f.chapter);
      if (n >= 1 && !own(byFile, id)) { chap(n).extra.push(id); }
    });
    var chapters = byCh.filter(Boolean);
    chapters.forEach(function (x) {
      x.open = x.chapter <= ch || x.chapter === ahead;
      if (!x.open) { x.extra = []; return; }
      x.cases.forEach(function (e) { files = files.concat(e.files.filter(function (id) { return own(loaded, id); })); });
      files = files.concat(x.extra);
    });
    return { ahead: ahead, chapters: chapters, cases: cases, files: files, byFile: byFile };
  }

  function suggest(pl, p, paused) {
    var pid = paused && (paused.file ? paused.file.id : (paused.id || paused)), byFile = (pl && pl.byFile) || {};
    var open = [], shown = [], pick = null, rank = 3, i;
    function to(kind, file, c) { return { kind: kind, file: file, "case": c || (own(byFile, file) ? byFile[file].id : null) }; }
    if (pid && typeof pid === "string") { return to("resume", pid); }
    arr(pl && pl.chapters).forEach(function (x) {
      if (!x || !x.open) { return; }
      arr(x.cases).forEach(function (c) {
        var st = state(c, p);
        if (st.open) { open.push(st); shown = shown.concat(arr(c && c.files).filter(function (f) { return st.missing.indexOf(f) < 0; })); }
      });
      shown = shown.concat(arr(x.extra));
    });
    for (i = 0; i < open.length; i++) { if (open[i].due) { return to("knock", null, open[i].id); } }
    for (i = 0; i < open.length; i++) { if (!open[i].caught && open[i].next) { return to("lead", open[i].next); } }
    /* a ribbon to win: a file with no star first, then under 3 stars, then without its ribbon */
    shown.forEach(function (id) {
      var s = starsOf(p, id), r = !s ? 0 : (s < 3 ? 1 : (ribbon(p, id) ? 3 : 2));
      if (r < rank) { rank = r; pick = id; }
    });
    return pick ? to("ribbon", pick) : null;
  }

  function nextCase(pl, id, p) {
    var cs = arr(pl && pl.cases), n = cs.length, at = -1, found = null, i, c, s;
    cs.forEach(function (x, j) { if (x && x.id === id) { at = j; } });
    for (i = 1; i <= n; i++) {
      c = cs[(at + i + n) % n] || {};
      s = state(c, p);
      /* an open case first; else the first later one, not open yet (its card only) */
      if (c.id !== id && !s.caught && (s.open || (!found && (at < 0 || at + i < n)))) {
        found = { id: c.id, villain: c.villain, status: s.status };
        if (s.open) { break; }
      }
    }
    return found;
  }

  root.CaseLogic = { KEYS: KEYS, plan: plan, state: state, nextLead: nextLead, newlyCaught: newlyCaught, suggest: suggest, nextCase: nextCase };
})(typeof window !== "undefined" ? window : this);
