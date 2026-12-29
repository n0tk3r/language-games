/* Case Detective: a sentence that is acted out. Some scenes are written by hand (js/acts/chapters-*.js), the others are put
   together by stage.js and nest.js for the sentences listed in plays.js. After the answer to such a sentence a little stage
   opens under the parchment and figures do what the sentence says; where a changed ending would change the story, a switch
   under the stage changes it. The game (js/game.js, actShow) says where the stage may stand and gives the words; this file
   lays the stage out in the room that is left and plays the scene.
     Acts.find(words, english)   { s: scene, i: which of its sentences } or null
     Acts.words(act, i, base)    the words of sentence i in the form of the chapters' data (base: those of the question)
     Acts.open(view, act, o)     { fit, less, grow, hold, drop, gone, when, idea }; see below for o */
(function (root) {
"use strict";
var A = root.Acts = root.Acts || {}, G = A.Stg, RATIO = 448 / 250, LOW = 448 / 194;
if (!G || !A.list) { return; }

function key(s) { return String(s).toLowerCase().replace(/[^a-zāēīōūȳë ]/g, "").replace(/\s+/g, " ").trim(); }
A.find = function (words) {
  var k, i, j, L = A.list;
  if (!words || !words.length) { return null; }
  k = key(words.map(function (w) { return w.w; }).join(" "));
  for (i = 0; i < L.length; i++) { for (j = 0; j < L[i].v.length; j++) { if (L[i].v[j].la && key(L[i].v[j].la) === k) { return { s: L[i], i: j }; } } }
  return null;
};
A.words = function (act, i, base) {
  var w = act.s.v[i].w;
  if (i === act.i || !w) { return base; }
  return w.map(function (q, j) {
    var from = typeof q[3] === "number" ? base[q[3]] : { lemma: q[3][0], g: q[3][1] }, o = { w: q[0], r: q[1], lemma: from.lemma, g: from.g };
    if (q[2]) { o.tag = q[2]; }
    if (j === w.length - 1) { o.after = "."; }
    return o;
  });
};

function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html) { e.innerHTML = html; } return e; }
function round(cls, name, icon) {
  var b = el("button", "act-rb " + cls, icon);
  b.type = "button";
  b.setAttribute("aria-label", name);
  b.title = name;
  return b;
}

/* o: over() how much too long the page is; more() closes up something else on the page (true if it did); wide() the
   Inspector stands beside the desk; phone() one narrow column; right: the answer was right; icon(name); swap(i): the
   parchment shows sentence i; tap(): the sound of a press; en(i): the English of sentence i */
A.open = function (v, act, o) {
  var S = act.s, now = act.i, calm = false, dead = false, first = true;
  var box = el("div", "act"), scene = el("div", "act-scene", ""), rail = el("div", "act-rail"), sw = null;
  var again = round("act-again", "Play again", o.icon("replay")), pause = round("act-pause", "Pause", '<span class="act-pp" aria-hidden="true"></span>');
  var tap = el("button", "act-tap"), cl = el("div", "act-cur l"), cr = el("div", "act-cur r"), stage, me, at = 0, tight = 0, shutT = 0, held = null, stood = null;
  tap.type = "button";
  tap.tabIndex = -1;
  tap.setAttribute("aria-label", "Play the scene again");
  box.appendChild(scene);
  box.appendChild(cl);
  box.appendChild(cr);
  box.appendChild(tap);
  rail.appendChild(again);
  rail.appendChild(pause);
  if (S.v.length > 1) {
    sw = el("div", "act-sw" + (S.time ? " time" : "")); sw.setAttribute("role", "radiogroup");
    rail.classList.add("has-sw");
    sw.setAttribute("aria-label", S.time ? "Change the time of the verb" : "Change the ending");
    S.v.forEach(function (q, j) {
      var b = el("button", "", "<span>" + q.sw + "</span>"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("lang", "la");
      b.addEventListener("click", function (e) { if (e.defaultPrevented) { return; } o.tap(); if (now !== j) { turn(j); } else { replay(); } });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (d) { e.preventDefault(); turn((now + d + S.v.length) % S.v.length); sw.children[now].focus(); }
      });
      sw.appendChild(b);
    });
    rail.appendChild(sw);
  }
  function mark() {
    if (sw) {
      Array.prototype.forEach.call(sw.children, function (b, j) {
        b.setAttribute("aria-checked", j === now ? "true" : "false");
        b.tabIndex = j === now ? 0 : -1;
      });
    }
  }
  function face() {
    var on = stage.on;
    pause.classList.toggle("off", !on);
    pause.setAttribute("aria-label", on ? "Pause" : "Go on");
    pause.title = on ? "Pause" : "Go on";
  }
  function wait() { return first ? 0.95 : 0.4; }
  /* somebody who asked for less motion sees the end picture; the play buttons still play it */
  function replay() { stage.still = false; stage.play(0, 0.1); face(); }
  function load(w) { stage.still = calm; stage.load(S, now); stage.svg.setAttribute("aria-label", o.en(now)); stage.play(0, w); face(); }
  function turn(j) { now = me.i = j; first = false; mark(); o.swap(j); load(0.4); }
  /* the word whose moment it is lights up on the parchment */
  function light(t) {
    var q = S.v[now], ws = v.querySelectorAll(".scroll .w"), i, c, z, w;
    for (i = 0; i < ws.length; i++) {
      w = +ws[i].getAttribute("data-word"); c = q.cue[w]; z = c + 0.95;
      q.cue.forEach(function (x) { if (x > c + 0.05) { z = Math.min(z, x); } });
      ws[i].classList.toggle("act-hot", !stage.still && stage.on && t >= c && t < z);
    }
  }
  /* (the game holds back the second half of a double tap: such a press is no press here either) */
  function press(e) { if (!e.defaultPrevented) { o.tap(); replay(); } }
  again.addEventListener("click", press);
  tap.addEventListener("click", press);
  pause.addEventListener("click", function (e) {
    if (e.defaultPrevented) { return; }
    o.tap();
    if (stage.on) { stage.on = false; } else if (stage.still) { replay(); } else { stage.on = true; stage.last = 0; stage.tick(); }
    face();
  });

  /* ---- the room. The stage stands under the parchment, the switch under the stage. Where the page would be too long,
     the note and the way on share a row ("act-row"; a right answer's note is then only its mark and "Why?"), on a low
     laptop screen the stage stands beside the note ("act-side"), and the game closes up what it can (o.more). */
  var MODES = ["act-row", "act-pill", "act-side", "act-low", "act-slim", "act-post"];
  function set(list, h) {
    MODES.forEach(function (c) { v.classList.toggle(c, list.indexOf(c) >= 0); });
    v.style.setProperty("--act-h", Math.round(h) + "px");
    return o.over() <= 0;
  }
  /* the height of a stage that has half the desk's width */
  function side() { return (v.clientWidth * 0.51 - 10) / 1.77; }
  function plans() {
    var w = box.parentNode.clientWidth - 10, pill = o.right ? ["act-pill"] : [], L = [];
    if (o.wide()) {
      L.push([["act-row"].concat(pill), 196], [["act-row", "act-low"].concat(pill), 172], [["act-side"], Math.min(176, side())],
        [["act-side", "act-low"], Math.min(150, side())]);
      return L;
    }
    if (!o.phone()) { L.push([[], Math.min(300, w / RATIO)], [["act-row"].concat(pill), Math.min(300, w / RATIO)], [["act-row"].concat(pill), 200]); return L; }
    L.push([[], w / RATIO]);
    if (o.right) {
      L.push([["act-row", "act-pill"], w / RATIO], [["act-row", "act-pill", "act-low"], w / LOW], [["act-row", "act-pill", "act-low"], Math.max(118, w / 3)]);
    } else {
      L.push([["act-low"], w / LOW], [["act-low", "act-slim"], w / LOW], [["act-low", "act-slim"], Math.max(118, w / 3)]);
    }
    return L;
  }
  /* smaller places, on a phone, for a stage that was seen before the page got lower: play again and pause stand beside the
     stage in place of under it ("act-post"). A switch has its own row under a smaller stage; where that is still too much
     (tight: 2) it leaves until the page is higher again. */
  function posts() {
    var w = box.parentNode.clientWidth - 62, c = ["act-low"].concat(o.right ? ["act-row", "act-pill"] : ["act-slim"]), p = c.concat("act-post"), L = [];
    if (!tight || o.wide() || !o.phone()) { return L; }
    if (sw) { L.push([c, 100], [c, 88]); }
    if (!sw || tight > 1) { L.push([p, w / LOW], [p, 118], [p, 100], [p, 88]); }
    return L;
  }
  /* keep: the stage stays even where the page gets too long for it (in its smallest place); small: it may take one of the
     smaller places too (see posts), where none of the others has the room */
  function fit(keep, small) {
    var i, L, n;
    tight = small || 0;
    if (dead) { return false; }
    if (!box.parentNode) {
      var ev = v.querySelector(".scroll-wrap");
      v.insertBefore(box, ev ? ev.nextSibling : v.firstChild);
      v.insertBefore(rail, box.nextSibling);
      /* without its styles (css/acts.css) there is no stage */
      if (root.getComputedStyle(scene).position !== "absolute") { drop(); return false; }
      if (held) { try { held.focus({ preventScroll: true }); } catch (e) { /* ignore */ } stood = held; held = null; }
    }
    v.classList.add("has-act");
    do { L = plans(); for (i = 0; i < L.length; i++) { if (set(L[i][0], L[i][1])) { at = i; return true; } } } while (o.more());
    n = L.length;
    L = L.concat(posts());
    for (i = n; i < L.length; i++) { if (set(L[i][0], L[i][1])) { at = i; return true; } }
    if (keep && L.length) { at = L.length - 1; return true; }
    drop();
    return false;
  }
  /* a smaller place for the stage, when the lines on the parchment need the room; false: there is none */
  function less() {
    var L = plans().concat(posts());
    for (at++; at < L.length; at++) { if (set(L[at][0], L[at][1])) { return true; } }
    return false;
  }
  /* what is left of the room goes to the stage */
  function grow() {
    if (dead || !box.parentNode) { return; }
    var h = parseFloat(v.style.getPropertyValue("--act-h")) || 0, w = box.clientWidth, top = Math.min(470, w / RATIO), lo = h, hi = Math.max(h, top), m;
    if (v.classList.contains("act-side")) { hi = Math.max(h, Math.min(230, side())); }
    while (hi - lo > 2) { m = (lo + hi) / 2; v.style.setProperty("--act-h", Math.floor(m) + "px"); if (o.over() <= 0) { lo = Math.floor(m); } else { hi = m; } }
    v.style.setProperty("--act-h", Math.floor(lo) + "px");
    if (stood && !stood.offsetWidth && sw && sw.contains(stood)) { onward(); }     /* (the switch has left: see posts) */
    stood = null;
    if (!stage) { start(); } else { stage.fit(); }
  }
  function start() {
    stage = me.stage = new G.Stage(scene);
    calm = stage.still || !!o.quiet;
    stage.hooks.push(light);
    mark();
    if (!calm) {
      box.classList.add("shut");
      void box.offsetWidth;
      box.classList.add("go");
      box.classList.remove("shut");
      shutT = setTimeout(function () { box.classList.remove("go"); }, 800);
    }
    load(wait());
  }
  function hold() {
    var f = document.activeElement;
    held = f && (box.contains(f) || rail.contains(f)) ? f : null;
    MODES.concat("has-act").forEach(function (c) { v.classList.remove(c); });
    if (box.parentNode) { box.parentNode.removeChild(box); rail.parentNode.removeChild(rail); }
  }
  /* whoever stood on one of its buttons stands on the way on now */
  function onward() { var i = v.querySelector("[data-primary]"); if (i) { try { i.focus({ preventScroll: true }); } catch (e) { /* ignore */ } } }
  function drop() {
    dead = true;
    clearTimeout(shutT);
    if (stage) { stage.stop(); }
    Array.prototype.forEach.call(v.querySelectorAll(".act-hot"), function (w) { w.classList.remove("act-hot"); });
    hold();
    if (held || stood) { held = stood = null; onward(); }
  }
  me = { i: now, fit: fit, less: less, grow: grow, small: function () { return at >= plans().length; }, hold: hold, drop: drop, stage: null, gone: function () { return dead; },
    /* the seconds after which the lines to a word may run: with the word's moment in the scene */
    when: function () { return calm || (stage && !first && stage.still) ? null : S.v[now].cue.map(function (c) { return Math.min(5.5, c + wait()); }); },
    idea: function () { var q = S.v[now]; return first && q.first ? q.first : q.idea; } };
  return me;
};
/* where the answered screen has no room for the stage (a small phone after a wrong answer), the scene stands at the top
   of the "Why?" note instead: it plays when the note is opened (body: the note's text; the sentence is the question's own) */
A.note = function (body, act, o) {
  var box = el("div", "act act-in"), scene = el("div", "act-scene"), tap = el("button", "act-tap"), stage, io, shut = false, opened = false;
  function name() { tap.setAttribute("aria-label", stage && stage.on ? "Pause the scene" : "Play the scene again"); }
  tap.type = "button";
  box.appendChild(scene); box.appendChild(tap); body.insertBefore(box, body.firstChild);
  try {
    if (root.getComputedStyle(scene).position !== "absolute") { throw new Error("no styles"); }
    stage = new G.Stage(scene);
    stage.load(act.s, act.i); stage.svg.setAttribute("aria-label", o.en);
  } catch (e) {
    if (stage) { stage.stop(); }
    body.removeChild(box);
    throw e;
  }
  if (o.quiet) { stage.still = true; }
  /* there is no Pause button here: the picture comes to rest when the scene is over, and a tap stops it before that */
  stage.hooks.push(function (t, s) { if (s.on && s.tt > s.T + 1) { s.on = false; name(); } });
  tap.addEventListener("click", function (e) {
    if (e.defaultPrevented) { return; }
    o.tap();
    if (stage.on) { stage.on = false; } else { stage.still = false; stage.play(0, 0.1); }
    name();
  });
  stage.play(0, 0.5);
  name();
  /* the note is opened again: the scene plays again */
  if (root.IntersectionObserver && !o.quiet) {
    io = new IntersectionObserver(function (x) {
      if (!box.isConnected) { io.disconnect(); return; }
      if (!box.clientHeight) { shut = opened; return; }
      if (x[x.length - 1].isIntersecting) { opened = true; if (shut) { shut = false; stage.play(0, 0.3); name(); } }
    });
    io.observe(box);
  }
  return stage;
};
if (typeof module !== "undefined" && module.exports) { module.exports = A; }
})(window);
