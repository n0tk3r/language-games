/* The chapter tests, part 2: the screens. The game gives its tools in CD_TESTS_HOST (game.js); the paper and the marks
   come from tests-draw.js. One test is on the desk at a time (P). A paper is drawn from a number (its seed): the game keeps
   that number and the answers with the player, so a test that is left, or a page that is closed, goes on where it was. */
(function () {
  "use strict";
  var H = window.CD_TESTS_HOST, X = window.CD_TEST_DRAW, PLAN = window.CD_TEST_PLAN;
  var P = null;   /* { file, chapter, seed, sig, paper, at, given: [...], spot, done } */
  var LET = ["A", "B", "C", "D", "E"];
  var PARTS = { words: "Words", chart: "Chart", grammar: "Grammar", say: "Sentences" };
  function pts(n) { return n + (n === 1 ? " point" : " points"); }
  function roman(i) { return ["I", "II", "III", "IV", "V"][i]; }
  function source() { return { plan: PLAN, file: H.fileOf, chart: H.chartOf, tiles: H.tiles }; }
  function answered(i) {
    var g = P.given[i], it = P.paper.items[i];
    if (it.kind === "choice") { return g ? 1 : 0; }
    if (it.kind === "chart") { var n = g ? g.filter(function (x) { return x !== null; }).length : 0; return n === it.answers.length ? 1 : (n ? .5 : 0); }
    return g && g.length ? 1 : 0;
  }
  function partOf(i) { var ps = P.paper.parts, k; for (k = 0; k < ps.length; k++) { if (i >= ps[k].from && i <= ps[k].to) { return k; } } return 0; }
  function blanks() { var n = 0; P.paper.items.forEach(function (x, i) { if (answered(i) < 1) { n++; } }); return n; }

  /* --------------------------------------------------------------- the cover */
  function open(file) {
    var k = H.paper(file.id);
    if (k) {
      make(file, k.seed);
      /* (another version of the game may draw another paper from the same number: the answers were not given on that one) */
      if (P.sig === k.sig) {
        P.given = P.paper.items.map(function (it, i) { return fitting(it, k.given[i]); });
        question(Math.min(k.at, P.paper.items.length - 1));
        return;
      }
      H.endPaper(file.id);
    }
    cover(file);
  }
  function make(file, seed) {
    var m = H.marks()[file.id], s = seed || Math.floor(H.random() * 2147483645) + 1, n = s;
    var paper = X.draw(file.chapterTest, source(), { seen: m && m.last ? m.last : [], random: function () { n = (n * 16807) % 2147483647; return n / 2147483647; } });
    P = { file: file, chapter: file.chapterTest, seed: s, sig: X.sign(paper), paper: paper, at: 0, given: paper.items.map(function () { return null; }), spot: 0, done: false };
  }
  /* an answer as the store gives it back: kept only where it is one the question can have */
  function fitting(it, g) {
    var used = {};
    function tile(x) { var ok = typeof x === "number" && x >= 0 && x < it.tiles.length && Math.floor(x) === x && !used[x]; if (ok) { used[x] = 1; } return ok; }
    if (it.kind === "choice") { return it.opts.some(function (o) { return o.k === g; }) ? g : null; }
    if (!Array.isArray(g)) { return null; }
    if (it.kind === "chart") { return it.answers.map(function (a, i) { return tile(g[i]) ? g[i] : null; }); }
    g = g.filter(tile);
    return g.length ? g : null;
  }
  function keep() { H.keepPaper(P.file.id, { seed: P.seed, sig: P.sig, at: P.at, given: P.given }); }
  function cover(file) {
    make(file);
    var pp = P.paper, best = H.marks()[file.id], v = H.el("div", "view v-ctest ct-coverview"), h = '<section class="ct-paper ct-cover"><p class="ct-kick">' + H.esc(H.whose()) + '</p><h1 class="ct-title">Chapter ' + P.chapter + ' Test</h1><p class="ct-sub">' + H.rich(H.chapterTitle(P.chapter)) + "</p>";
    h += '<ol class="ct-parts">' + pp.parts.map(function (p, i) { var n = p.to - p.from + 1; return '<li><span class="ct-pn">' + roman(i) + "</span><b>" + PARTS[p.key] + "</b><span>" + (p.key === "chart" ? "six blanks" : n + " questions") + "</span><em>" + p.points + "</em></li>"; }).join("") +
      '<li class="ct-all"><span class="ct-pn"></span><b>Total</b><span>' + (best ? "your best: " + best.got : "") + "</span><em>" + pp.points + "</em></li></ol>";
    h += '<p class="ct-info"><button type="button" class="ct-i" data-ct="rules" aria-expanded="false" aria-controls="ctRules"><span class="why-i" aria-hidden="true">i</span>How it works</button></p><ul class="ct-rules" id="ctRules" hidden><li>No clues and no Notebook until you hand it in.</li><li>Skip a question and come back to it. Change any answer.</li><li>Hand it in, and the Inspector marks it with you.</li></ul>';
    h += "</section>";
    h += '<div class="dock stick"><button type="button" class="btn primary" data-primary data-ct="begin"><span>Begin the test</span>' + H.icon("next") + "</button></div>";
    v.innerHTML = h;
    H.view("ctest", v);
    H.mid('<span class="tb-file"><b>Test</b>Chapter ' + P.chapter + "</span>");
    H.notebook(false);
    H.mood("idle");
    H.say("Pencils ready! This one covers <b>chapter " + P.chapter + "</b>, and only that.");
  }

  /* --------------------------------------------------------------- a question */
  function head(i) {
    var k = partOf(i), it = P.paper.items[i];
    return '<header class="ct-head"><span class="ct-part"><b>Part ' + roman(k) + "</b> " + PARTS[P.paper.parts[k].key] + '</span><span class="ct-pts">' + pts(it.points) + "</span></header>";
  }
  function sentence(q) {
    if (!q.words) { return ""; }
    return '<p class="ct-la" lang="la">' + q.words.map(function (w) {
      var t = q.gap && w.t ? '<span class="ct-gap"><span class="sr" lang="en">the missing word</span></span>' : (w.t ? "<mark>" + H.esc(w.w) + "</mark>" : H.esc(w.w));
      return "<span>" + t + H.esc(w.after || "") + "</span>";
    }).join(" ") + "</p>";
  }
  function choiceHtml(i, it) {
    var q = it.q, two = it.opts.every(function (o) { return H.plain(o.label).length <= 30; });
    return '<h1 class="ct-q"><span class="ct-no">' + (i + 1) + "</span><span>" + H.rich(q.prompt) + "</span></h1>" + sentence(q) +
      '<div class="ct-opts' + (two ? " two" : "") + '" role="group" aria-label="Answers">' + it.opts.map(function (o, n) {
        var on = P.given[i] === o.k;
        return '<button type="button" aria-pressed="' + (on ? "true" : "false") + '" class="ct-opt' + (on ? " on" : "") + '" data-ct="pick" data-ck="' + H.esc(o.k) + '"><span class="ct-let" aria-hidden="true">' + LET[n] + '</span><span class="ct-lab"' + (o.latin ? ' lang="la"' : "") + ">" + H.esc(o.label) + (o.sub ? "<small>" + H.esc(o.sub) + "</small>" : "") + "</span></button>";
      }).join("") + "</div>";
  }
  /* the names of a chart's columns and rows: "laudō" and "cārus" are Latin, "Singular", "comparative", "1st sg." and "Nom." are not */
  function latinHead(x) { return !/^(Sing|Plur|M|F|N|Acc|Abl|Gen|pres|imperf|fut|perf|pluperf|compar|superl|protasis|apodosis)/.test(x); }
  function latinRow(r) { return !!r.word || /^[a-zāēīōū(]/.test(r.label); }
  function chartHtml(i, it) {
    var s = it.sheet, g = P.given[i] || (P.given[i] = it.answers.map(function () { return null; })), used = {};
    g.forEach(function (x) { if (x !== null) { used[x] = 1; } });
    var h = '<h1 class="ct-q"><span class="ct-no">' + (i + 1) + "</span><span>" + s.ask.say + (s.ask.sub ? "<small>" + s.ask.sub + "</small>" : "") + "</span></h1>";
    var long = it.tiles.some(function (t) { return t.length > 12; });
    h += '<div class="ct-work' + (long ? " long" : "") + (s.persons ? " side" : s.heads.length > 2 ? " wide" : "") + '"><table class="ct-chart c' + s.heads.length + '"><colgroup><col class="ct-cl' + (s.rows[0].word ? " la" : s.rows.some(function (r) { return r.label.split(" ").some(function (x) { return x.length > 7; }); }) ? " w" : latinRow(s.rows[0]) ? " lb" : "") + '"><col span="' + s.heads.length + '"></colgroup><thead' + (s.persons ? ' class="sr"' : "") + '><tr><td></td>' + s.heads.map(function (x) { return '<th scope="col"' + (latinHead(x) ? ' lang="la"' : "") + ">" + H.esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + s.rows.map(function (r) {
      return '<tr><th scope="row"' + (latinRow(r) ? ' lang="la"' : "") + ">" + H.esc(r.label) + "</th>" + r.cells.map(function (c) {
        if (c.blank === undefined) { return '<td lang="la"><span class="ct-given">' + H.esc(c.f || "") + "</span></td>"; }
        var n = c.blank, x = g[n];
        return '<td><button type="button" class="ct-hole' + (x !== null ? " has" : "") + (P.spot === n ? " here" : "") + '" data-ct="hole" data-n="' + n + '" aria-label="' + H.esc(r.name + (s.heads.length > 1 ? ", " + s.heads[r.cells.indexOf(c)] : "")) + ": " + (x !== null ? H.esc(it.tiles[x]) : "empty") + '"' + ">" + (x !== null ? '<span lang="la">' + H.esc(it.tiles[x]) + "</span>" : "") + "</button></td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
    h += '<div class="ct-tray" role="group" aria-label="Forms">' + it.tiles.map(function (t, n) { return '<button type="button" class="ct-tile la" lang="la" data-ct="form" data-n="' + n + '"' + (used[n] ? " disabled" : "") + ">" + H.esc(t) + "</button>"; }).join("") + "</div></div>";
    return h;
  }
  function tilesHtml(i, it) {
    var q = it.q, la = q.to === "la", g = P.given[i] || [], used = {};
    g.forEach(function (x) { used[x] = 1; });
    return '<h1 class="ct-q"><span class="ct-no">' + (i + 1) + "</span><span>" + (la ? "Say it in Latin." : "What does it say?") + "</span></h1>" +
      (la ? '<p class="ct-en">' + H.esc(q.translation) + "</p>" : '<p class="ct-la" lang="la">' + H.sentence(q.words) + "</p>") +
      '<div class="ct-line' + (la ? " la" : "") + (g.length ? "" : " none") + '" role="group" aria-label="Your line">' + (g.length ? g.map(function (x, n) { return '<button type="button" class="ct-word"' + (la ? ' lang="la"' : "") + ' data-ct="off" data-n="' + n + '">' + H.esc(it.tiles[x]) + "</button>"; }).join("") : '<span class="ct-hint">Tap the words in order.</span>') + "</div>" +
      '<div class="ct-tray" role="group" aria-label="Words">' + it.tiles.map(function (t, n) { return '<button type="button" class="ct-tile' + (la ? ' la" lang="la' : "") + '" data-ct="on" data-n="' + n + '"' + (used[n] ? " disabled" : "") + ">" + H.esc(t) + "</button>"; }).join("") + "</div>";
  }
  function strip() {
    return P.paper.parts.map(function (p, k) {
      var h = '<span class="ct-sg" role="group" aria-label="Part ' + (k + 1) + ', ' + PARTS[p.key] + '">';
      for (var i = p.from; i <= p.to; i++) { var a = answered(i); h += '<button type="button" class="ct-n' + (a === 1 ? " done" : a ? " half" : "") + (i === P.at ? " here" : "") + '" data-ct="go" data-n="' + i + '" aria-label="Question ' + (i + 1) + (a === 1 ? ", answered" : ", blank") + '">' + (i + 1) + "</button>"; }
      return h + "</span>";
    }).join("");
  }
  function body(i, it) { return it.kind === "choice" ? choiceHtml(i, it) : it.kind === "chart" ? chartHtml(i, it) : tilesHtml(i, it); }
  function count() { return "<b>" + (P.paper.items.length - blanks()) + "</b> of " + P.paper.items.length + " done"; }
  function question(i) {
    P.at = i;
    var it = P.paper.items[i], last = i === P.paper.items.length - 1, v = H.el("div", "view v-ctest ct-play is-" + it.kind);
    if (it.kind === "chart") { var g = P.given[i]; P.spot = g ? Math.max(0, g.indexOf(null)) : 0; }
    v.innerHTML = '<section class="ct-paper">' + head(i) + '<div class="ct-body">' + body(i, it) + "</div></section>" +
      '<nav class="ct-strip" aria-label="Questions">' + strip() + "</nav>" +
      '<div class="dock stick ct-dock"><button type="button" class="btn ghost ct-back" data-ct="back"' + (i ? "" : " disabled") + ' aria-label="Back">' + H.icon("next", "ic ct-flip") + '</button><button type="button" class="btn ghost ct-allq" data-ct="all"><span>' + count() + '</span></button><button type="button" class="btn primary" data-primary data-ct="' + (last ? "all" : "next") + '"><span>' + (last ? "Finish" : "Next") + "</span>" + H.icon("next") + "</button></div>";
    H.view("ctest", v);
    H.app.classList.add("ct-on");
    fit();
    H.mid('<span class="tb-file"><b>' + (i + 1) + " of " + P.paper.items.length + "</b>Chapter " + P.chapter + " Test</span>");
    H.notebook(false);
    H.mood("think");
    H.say(i ? "Take your time. You can change it until you hand it in." : "Off you go. I’ll be <b>very</b> quiet.");
    keep();
  }
  /* a form never breaks in the middle of the word: where the longest one is wider than a blank, the letters of the chart
     go down, in up to two steps (measured before the blanks are filled, so nothing changes its size under the finger) */
  var pen = null;
  function words(v) {
    var c = v.querySelector(".ct-chart"), cell = c && c.querySelector(".ct-hole"), it = P.paper.items[P.at], all = [], k;
    if (!cell) { return; }
    it.tiles.forEach(function (x) { all = all.concat(x.split(" ")); });
    it.sheet.rows.forEach(function (r) { r.cells.forEach(function (x) { all = all.concat(String(x.f || "").split(" ")); }); });
    pen = pen || document.createElement("canvas").getContext("2d");
    function over() {
      var s = getComputedStyle(cell), room = cell.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      pen.font = s.fontWeight + " " + s.fontSize + " " + s.fontFamily;
      return all.some(function (x) { return pen.measureText(x).width > room; });
    }
    /* (the box around it knows the step too: on a narrow phone the tiles beside the chart give it some of their width) */
    [c, c.closest(".ct-work")].forEach(function (x) { x.classList.remove("f1", "f2"); });
    for (k = 1; k <= 2 && over(); k++) { c.classList.add("f" + k); c.closest(".ct-work").classList.add("f" + k); }
  }
  /* a small phone: the paper in smaller steps, as long as the page would scroll */
  function fit(more) {
    var v = document.querySelector(".ct-play"), k;
    if (!v) { return; }
    /* (more: a line that has grown under the tiles: the paper only closes up further, it never opens again under a finger) */
    for (k = 1; k <= 3 && !more; k++) { v.classList.remove("t" + k); }
    k = v.clientWidth;
    v.classList.remove("slim", "mid", "broad");
    v.classList.add(k < 350 ? "slim" : k < 480 ? "mid" : "broad");
    words(v);
    for (k = 1; k <= 3 && H.over() > 0; k++) { v.classList.add("t" + k); words(v); }
  }

  /* --------------------------------------------------------------- before it is handed in */
  function overview() {
    var n = blanks(), v = H.el("div", "view v-ctest ct-over");
    v.innerHTML = '<section class="ct-paper"><header class="ct-head"><span class="ct-part"><b>Chapter ' + P.chapter + ' Test</b></span></header><h1 class="ct-q">' + (n ? (n === 1 ? "One is still blank." : n + " are still blank.") : "Every one has an answer.") + '</h1><div class="ct-grid">' +
      P.paper.parts.map(function (p, k) { var h = '<div class="ct-gr"><span class="ct-gn"><b>' + roman(k) + "</b> " + PARTS[p.key] + '</span><span class="ct-gc">'; for (var i = p.from; i <= p.to; i++) { var a = answered(i); h += '<button type="button" class="ct-n big' + (a === 1 ? " done" : a ? " half" : "") + '" data-ct="go" data-n="' + i + '" aria-label="Question ' + (i + 1) + (a === 1 ? ", answered" : ", blank") + '">' + (i + 1) + "</button>"; } return h + "</span></div>"; }).join("") + "</div></section>" +
      '<div class="dock stick"><button type="button" class="btn ' + (n ? "ghost" : "primary") + '"' + (n ? "" : " data-primary") + ' data-ct="hand"><span>Hand it in</span></button>' + (n ? '<button type="button" class="btn primary" data-primary data-ct="blank"><span>Go to a blank</span>' + H.icon("next") + "</button>" : "") + "</div>";
    H.view("ctest", v);
    H.app.classList.add("ct-on");
    H.mid('<span class="tb-file"><b>Test</b>Chapter ' + P.chapter + "</span>");
    H.notebook(false);
    H.mood(n ? "point" : "proud");
    H.say(n ? "Wait, there is still room for an answer. A good guess beats a blank!" : "All done? Look it over once. Then hand it in.");
  }

  /* --------------------------------------------------------------- the marked paper */
  function handIn() {
    var pp = P.paper, res = pp.items.map(function (it, i) { return X.mark(it, P.given[i], H.judge); }), got = 0;
    res.forEach(function (r) { got += r.got; });
    P.done = true;
    var parts = pp.parts.map(function (p) { var g = 0; for (var i = p.from; i <= p.to; i++) { g += res[i].got; } return { key: p.key, got: g, of: p.points }; });
    var out = H.save(P.file, { got: got, of: pp.points, last: pp.items.map(function (x) { return x.id; }) });
    results(res, got, parts, out);
  }
  function redNo(got, of) {
    return '<div class="ct-mark" role="img" aria-label="' + got + " of " + of + ' points"><svg viewBox="0 0 220 130" aria-hidden="true" focusable="false"><path d="M30 74C24 34 74 12 120 13c50 1 84 24 80 58-4 32-50 48-98 46C58 115 26 98 32 66c3-16 14-28 30-37"/></svg><b>' + got + "</b><span>" + of + "</span></div>";
  }
  function results(res, got, parts, out) {
    var pp = P.paper, stars = out.stars, v = H.el("div", "view v-results v-ctres"), h, i, over = {}, order = [];
    h = '<section class="ct-paper ct-marked"><header class="ct-head"><span class="ct-part"><b>Chapter ' + P.chapter + ' Test</b></span><span class="ct-pts">' + H.esc(H.whose()) + '</span></header><div class="ct-res"><div class="ct-top">' + redNo(got, pp.points) + '<div class="ct-side">' + H.stars(stars) +
      '<p class="ct-best">' + (out.best ? "New best" : out.keep ? "Your best: " + out.keep : "") + "</p></div></div>" +
      '<ul class="ct-score">' + parts.map(function (p, k) { return '<li class="' + (p.got === p.of ? "full" : "") + '"><b>' + PARTS[p.key] + '</b><span class="ct-bar" aria-hidden="true"><i style="width:' + Math.round(100 * p.got / p.of) + '%"></i></span><em>' + p.got + "/" + p.of + "</em></li>"; }).join("") + "</ul></div></section>";
    /* what to go over: the case files of the questions that lost points, the one that lost most first */
    pp.items.forEach(function (it, i) {
      var lost = it.points - res[i].got, id = it.topic || (it.kind === "chart" && PLAN.chapters[P.chapter].back[it.sheet.chart]) || H.backFile(P.chapter, it.kind === "chart" ? it.sheet : null, it.part);
      if (!lost || !id) { return; }
      if (!over[id]) { over[id] = 0; order.push(id); }
      over[id] += lost;
    });
    order.sort(function (a, b) { return over[b] - over[a]; });
    var nMiss = res.filter(function (r) { return r.got < r.of; }).length;
    h += '<div class="res-actions"><button type="button" class="btn primary" data-primary data-ct="new"><span>New test</span>' + H.icon("replay") + '</button><div class="res-more"><button type="button" class="btn ghost" data-action="home">' + H.icon("files") + "<span>Case files</span></button></div></div>";
    if (order.length) { h += '<section class="ct-go"><h2 class="cb-sec">Go over these first</h2><ul class="fl-list">' + order.slice(0, 3).map(function (id) { return H.row(id); }).join("") + "</ul></section>"; }
    H.resetMiss();
    if (nMiss) {
      h += '<section class="misses"><h2>' + (nMiss === 1 ? "The one that lost points" : "The " + nMiss + " that lost points") + "</h2>";
      pp.items.forEach(function (it, i) { if (res[i].got < res[i].of) { h += missHtml(it, i, res[i]); } });
      h += "</section>";
    }
    v.innerHTML = h;
    H.results(v, stars, H.icon, got === pp.points);
  }
  function missHtml(it, i, r) {
    var g = P.given[i], q = it.q, no = '<span class="ct-no red">' + (i + 1) + "</span>", lost = '<span class="ct-lost">' + r.got + "/" + r.of + "</span>";
    if (it.kind === "chart") {
      var s = it.sheet, rows = "";
      s.rows.forEach(function (rw) { rw.cells.forEach(function (c, j) {
        if (c.blank === undefined || r.cells[c.blank]) { return; }
        var x = g && g[c.blank] !== null ? it.tiles[g[c.blank]] : "";
        rows += '<li><span class="ct-wh"' + (rw.word ? ' lang="la"' : "") + ">" + H.esc(rw.label + (s.heads.length > 1 ? " " + String(s.heads[j]).toLowerCase().replace("singular", "sg.").replace("plural", "pl.") : "")) + "</span>" + (x ? '<s lang="la">' + H.esc(x) + "</s>" : '<s class="none">blank</s>') + '<b lang="la">' + H.esc(c.f) + "</b></li>";
      }); });
      return '<article class="miss ct-miss">' + lost + '<p class="miss-p">' + no + s.ask.say + '</p><ul class="ct-fix">' + rows + "</ul></article>";
    }
    if (it.kind === "tiles") {
      var la = q.to === "la", mine = (g || []).map(function (x) { return it.tiles[x]; }).join(" "), say = r.res && r.res.say ? r.res.say : "";
      return '<article class="miss ct-miss">' + lost + '<p class="miss-p">' + no + (la ? H.esc(q.translation) : '<span class="miss-q" lang="la">' + H.sentence(q.words) + "</span>") + '</p><ul class="ct-fix one"><li><span class="ct-wh">You</span>' + (mine ? "<s" + (la ? ' lang="la"' : "") + ">" + H.esc(mine) + "</s>" : '<s class="none">blank</s>') + '</li><li><span class="ct-wh">Answer</span><b' + (la ? ' lang="la">' + H.sentence(q.words) : ">" + H.esc(q.translation)) + '</b></li></ul><p class="miss-a">' +
        H.miss((say ? '<div class="wp-part wp-no"><p class="wp-text">' + H.rich(say) + "</p></div>" : "") + '<div class="wp-part wp-yes"><p class="wp-text wp-why">' + H.rich(q.why) + "</p></div>") + "</p></article>";
    }
    var right = it.opts.filter(function (o) { return o.k === q.answer; })[0], me = it.opts.filter(function (o) { return o.k === g; })[0], alibi = me && q.whyNot && q.whyNot[me.k] ? q.whyNot[me.k] : "";
    return '<article class="miss ct-miss">' + lost + '<p class="miss-p">' + no + H.rich(q.prompt) + "</p>" + (q.words ? '<p class="miss-q" lang="la">' + H.sentence(q.words, true) + "</p>" : "") +
      '<p class="miss-a">' + (me ? H.chip(me, "no") : '<s class="none">blank</s>') + H.chip(right) + H.miss((alibi ? '<div class="wp-part wp-no"><p class="wp-ask"><b>Why not</b><span class="wp-q">' + H.chip(me, "no") + '<b>?</b></span></p><p class="wp-text">' + H.rich(alibi) + "</p></div>" : "") + '<div class="wp-part wp-yes"><p class="wp-ask"><b>Why</b><span class="wp-q">' + H.chip(right) + '<b>?</b></span></p><p class="wp-text">' + H.rich(q.why) + "</p></div>") + "</p></article>";
  }

  /* --------------------------------------------------------------- taps and keys */
  /* an answer was given: the question's box, the numbers and the count are written anew, and the focus of the keyboard goes
     back to where it was (or, when that button is used up, to the next one that is not) */
  function redraw(to) {
    var v = document.querySelector(".ct-play"), a = document.activeElement, had = v && a && v.querySelector(".ct-body").contains(a), sel = "", b, all, i;
    if (!v) { return; }
    if (had) { sel = '[data-ct="' + a.getAttribute("data-ct") + '"]' + (a.hasAttribute("data-n") ? '[data-n="' + a.getAttribute("data-n") + '"]' : '[data-ck="' + a.getAttribute("data-ck") + '"]'); }
    v.querySelector(".ct-body").innerHTML = body(P.at, P.paper.items[P.at]);
    v.querySelector(".ct-strip").innerHTML = strip();
    v.querySelector(".ct-allq span").innerHTML = count();
    if (had) {
      b = to ? v.querySelector(to) : v.querySelector(".ct-body " + sel);
      if (b && b.disabled) {
        all = Array.prototype.slice.call(v.querySelectorAll(".ct-tray button"));
        i = all.indexOf(b);
        b = all.slice(i).concat(all.slice(0, i).reverse()).filter(function (x) { return !x.disabled; })[0];
      }
      b = b || v.querySelector(".ct-tray button:not([disabled])") || v.querySelector("[data-primary]");
      try { b.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    var here = v.querySelector(".ct-hole.here"), y = here ? here.getBoundingClientRect() : null, top = v.querySelector(".ct-tray") ? v.querySelector(".ct-tray").getBoundingClientRect().top : 0;
    if (y && (y.top < 60 || (y.bottom > top && y.top < top))) { try { here.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e2) { here.scrollIntoView(); } }
    fit(true);
    keep();
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-ct]") : null;
    if (!t || t.disabled || e.defaultPrevented || !P) { return; }
    var a = t.getAttribute("data-ct"), n = +t.getAttribute("data-n"), it = P.paper.items[P.at], g = P.given[P.at];
    H.sound(a === "hand" ? "stamp" : "tap");
    if (a === "rules") { var r = document.getElementById("ctRules"), on = t.getAttribute("aria-expanded") !== "true"; t.setAttribute("aria-expanded", on ? "true" : "false"); r.hidden = !on; }
    else if (a === "begin") { question(0); }
    else if (a === "pick") { P.given[P.at] = t.getAttribute("data-ck"); redraw(); }
    else if (a === "form") { g[P.spot] = n; var nx = g.indexOf(null, P.spot); P.spot = nx >= 0 ? nx : g.indexOf(null) >= 0 ? g.indexOf(null) : P.spot; redraw(); }
    else if (a === "hole") { if (g[n] !== null) { g[n] = null; } P.spot = n; redraw(); }
    else if (a === "on") { P.given[P.at] = (g || []).concat([n]); redraw(); }
    else if (a === "off") { g.splice(n, 1); redraw(); }
    else if (a === "back") { question(Math.max(0, P.at - 1)); }
    else if (a === "next") { question(Math.min(P.paper.items.length - 1, P.at + 1)); }
    else if (a === "go") { question(n); }
    else if (a === "all") { overview(); }
    else if (a === "blank") { for (var i = 0; i < P.given.length; i++) { if (answered(i) < 1) { question(i); return; } } }
    else if (a === "hand") { handIn(); }
    else if (a === "new") { cover(P.file); }
  });
  document.addEventListener("keydown", function (e) {
    if (!P || P.done || e.ctrlKey || e.metaKey || e.altKey || !document.querySelector(".ct-play")) { return; }
    var it = P.paper.items[P.at], n = /^[1-5]$/.test(e.key) ? +e.key - 1 : /^[a-e]$/i.test(e.key) ? "abcde".indexOf(e.key.toLowerCase()) : -1;
    if (it.kind === "choice" && n >= 0 && it.opts[n]) { P.given[P.at] = it.opts[n].k; H.sound("tap"); redraw(); }
    else if (e.key === "ArrowRight" && P.at < P.paper.items.length - 1) { question(P.at + 1); }
    else if (e.key === "ArrowLeft" && P.at) { question(P.at - 1); }
  });
  window.addEventListener("resize", function () { if (P && !P.done) { fit(); } });
  if (document.fonts && document.fonts.addEventListener) { document.fonts.addEventListener("loadingdone", function () { if (P && !P.done) { fit(); } }); }
  window.CD_TESTS = { open: open, state: function () { return P; }, cover: cover, question: question, overview: overview, handIn: handIn };
})();
