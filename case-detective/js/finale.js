/*! Case Detective: the arrest at the end of a case (window.Finale). Loaded by js/game.js when a case is near its end. */
/*
 * The finale of a case in 8 frames, each waiting for a tap: knock, the door opens, named, the
 * evidence, the whistle and the constables, the van and the offered arm, the wave and away, CASE CLOSED. A frame is
 * one to three beats; a beat is one line in the Inspector's bubble with the motion that goes with it. The motion is
 * a list of timed steps (setTimeout, as the results page's later()), and every step moves the pictures of
 * js/rogues.js (the stage, its figures, the van) or of this file (the nameplate, the row of evidence, the sound
 * word, the case folder, the calling card) by CSS: transform and opacity only, no animation loop in script.
 *
 *   var f = Finale.play({ el, villain, state, next, say, mood, violin, bow, announce, onEnd, onChoice, ... })
 *
 * o.el        the element the finale is built in (the finale view); it is emptied by destroy()
 * o.villain   the rogue's key in window.CD_VILLAINS ("lily")
 * o.caseId    the case ("2a"), handed back to onEnd and onChoice
 * o.state     CaseLogic.state() of the case: steps, bright, ribbons (the lamps), clueOrder (the evidence in order)
 * o.next      CaseLogic.nextCase(): { id, villain, status } or null; the teaser card and the button "Next case"
 * o.lines     lines.cases (default: window.CD_COURSES.lines.cases)
 * o.inspector the Inspector's name tag (default: CD_DATA.inspector.name)
 * o.still     true: the stills (as under reduced motion); o.narrow true or false: the shape of the stage (default:
 *             4 to 5 where the element is narrower than 560 px in a window held upright, else 16 to 9, picked
 *             again when the window changes: a phone turned in the middle of a beat gets its new shape at the
 *             end of the beat, drawn as the beat ends; while a beat waits for a tap, at once)
 * o.say(html, { who: "inspector" | "rogue" | "constable", tag, kind: "line" | "caption" | "teaser" })
 *             a line in the Inspector's bubble with its speaker's name tag. Without it the finale shows the line
 *             under its stage. The finale sends the words to the live region itself: say must not announce them.
 * o.mood(m)   the Inspector's mood for his own lines (point, think, cheer, wave, proud, search; idle for others),
 *             called when it changes, in a task of its own at the start of the beat, before its motion
 * o.violin(on), o.bow()   frame 8: he plays his violin for a moment while the music is in "show" mode (from the
 *             stamp to the teaser card, 7 s at most); bow is Music.onnote while he plays
 * o.typing(), o.finish()  is the bubble still typing a line, and finish it: the first tap finishes the line
 * o.announce(text)        the live region (default: o.live, else #live, else a region of the finale's own)
 * o.onEnd(how)            once: "end" when the last frame is reached, "skip" on Skip or Esc
 * o.onChoice(what)        "gallery", "next" or "casebook": the three buttons at the end
 * o.onFrame(n, name)      each frame as it starts
 * o.sfx(name)             a sound (default: window.CaseSfx.play)
 *
 * The main button and "See the gallery" are the page's data-primary buttons (the game sends Enter there when no
 * control has the focus), and a tap the page holds back (preventDefault: the second tap of a double tap) presses
 * none of the finale's buttons.
 *
 * It gives { destroy, skip, next, hurry, script, info } or null when the art kit (window.Rogues) is not there. A second play
 * destroys the first. Under reduced motion, with o.still, on a slow device (the stage takes over 250 ms to build,
 * or the first second of motion runs at over 40 ms a frame) the frames are stills: the same parts in fixed poses,
 * inside an .rg-still ancestor. A page that was hidden jumps to the end of the beat when it is shown again. The
 * finale writes nothing: the game keeps the flags (onEnd). Classic script, no request, never throws to its caller.
 */
(function (root) {
  "use strict";
  var doc = root.document;
  /* places on the stage, in its units (those of the street of js/rogues.js): the rogue's door, the van's step, the constables' places,
     where the constables come from (out of sight on the right) */
  var DOOR = 842, STEP = 720, BEARD = 772, TALL = 900, FROM_B = 1030, FROM_T = 1075, PACE = 0.1;
  var SHOW_MS = 7000, PROBE_MS = 1000, SLOW_BUILD = 250, SLOW_FRAME = 40;
  var NUM = ["No", "One", "Two", "Three", "Four", "Five", "Six"];
  /* where each door kit has its knob or knocker */
  var KNOB = { stage: [859, 375], "tea-shop": [860, 375], club: [844, 364], milliner: [859, 372] };
  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" ';
  var current = null, posed = false;

  var CSS = ".fn{position:relative}.fn-box{position:relative;line-height:0;contain:layout paint}.fn-box .rg-stage{display:block;width:100%;aspect-ratio:16/9}.fn-narrow .fn-box .rg-stage{aspect-ratio:4/5}" +
    ".fn-o{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none}" +
    ".fn-g{opacity:0;transition:opacity .3s}.fn-g.fn-show{opacity:1}.fn-off{visibility:hidden}" +
    ".fn-t{font-family:'Nunito Variable',Nunito,system-ui,Arial,sans-serif;font-weight:900}.fn-s{font-family:'Alegreya Variable',Georgia,'Times New Roman',serif;font-weight:800}" +
    ".fn-anim .fn-gl{animation:fn-gl 1s ease-out both}@keyframes fn-gl{0%{opacity:0;transform:scale(.3)}30%{opacity:1;transform:scale(1.25)}100%{opacity:0;transform:scale(.5)}}" +
    ".fn-anim .fn-k{animation:fn-k .55s ease-out both}.fn-anim .fn-k2{animation-delay:.3s}.fn-anim .fn-k3{animation-delay:.6s}" +
    "@keyframes fn-k{0%{opacity:0;transform:scale(.6)}30%{opacity:1}100%{opacity:0;transform:scale(1.25)}}" +
    ".fn-k{opacity:0}.fn-anim .fn-up{animation:fn-up .4s ease-out both}@keyframes fn-up{0%{opacity:0;transform:translateY(16px)}}" +
    ".fn-anim .fn-pop{animation:fn-pop .32s cubic-bezier(.2,1.4,.4,1) both}@keyframes fn-pop{0%{opacity:0;transform:scale(.3)}}" +
    ".fn-anim .fn-ph{animation:fn-ph 1.7s ease-out both}@keyframes fn-ph{0%{opacity:0;transform:scale(.6)}15%{opacity:1;transform:scale(1.06)}25%{transform:none}75%{opacity:1}100%{opacity:0}}" +
    ".fn-anim .fn-fold{animation:fn-fold .4s ease-out both}@keyframes fn-fold{0%{opacity:0;transform:translateY(-12px)}}" +
    ".fn-anim .fn-hang{animation:fn-hang .6s .3s ease-out both}@keyframes fn-hang{0%{opacity:0;transform:translateY(-36px)}}" +
    ".fn-anim .fn-st{animation:fn-st .44s .9s cubic-bezier(.2,1.4,.4,1) both}@keyframes fn-st{0%{opacity:0;transform:scale(2.2)}60%{opacity:1;transform:scale(.93)}100%{opacity:1;transform:none}}" +
    ".fn-anim .fn-cd{animation:fn-cd .7s ease-out both}@keyframes fn-cd{0%{opacity:0;transform:translate(-8px,-12px) rotate(8deg)}}" +
    ".fn-fade{transition:opacity .35s}.fn-in{animation:fn-in .35s ease-out backwards}@keyframes fn-in{0%{opacity:0}}.fn-hid,.fn-hid *{animation:none!important;transition:none!important}" +
    ".fn-still .fn-o,.fn-still .fn-o *{animation:none!important;transition:none!important}" +
    "@media (prefers-reduced-motion:reduce){.fn-o,.fn-o *,.fn-fade,.fn-in{animation:none!important;transition:none!important}}" +
    ".fn button{min-height:44px;min-width:44px}.fn-ctl,.fn-end{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px}.fn [hidden]{display:none!important}" +
    ".fn-ctl .fn-main{flex:1 1 0px;min-width:5em}.fn-ctl .fn-skip{flex:0 1 auto}.fn-end .btn{flex:1 1 auto}" +
    ".fn-say{margin-top:10px;padding:10px 12px;border-radius:12px;background:#fffaf0;color:#2b1d14;line-height:1.35}.fn-say:empty{display:none}" +
    ".fn-say b.fn-tag{margin-right:6px}.fn-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";

  function now() { try { return root.performance.now(); } catch (e) { return Date.now(); } }
  function reduced() { try { return root.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function plain(h) { return String(h || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fill(t, v) { return String(t || "").replace(/\{(\w+)\}/g, function (m, k) { return own(v, k) ? v[k] : m; }); }
  function join() { return [].slice.call(arguments).filter(Boolean).join(" "); }
  function call(f) { if (typeof f !== "function") { return undefined; } try { return f.apply(null, [].slice.call(arguments, 1)); } catch (e) { return undefined; } }
  function style() {
    if (doc.getElementById("fn-style")) { return; }
    var s = doc.createElement("style");
    s.id = "fn-style"; s.textContent = CSS;
    doc.head.appendChild(s);
  }
  /* the constables walk in from the right, so they look to the left while they come and stand (only the head
     turns: their poses "arm" and "catch" turn it the same way) */
  function addPoses(R) {
    if (posed) { return; }
    posed = true;
    try {
      R.add("tall", { poses: { "fn-idle": { flip: 1 } } });
      R.add("bearded", { poses: { "fn-idle": { flip: 1 } } });
    } catch (e) { /* the constables keep their own poses */ }
  }

  /* ------------------------------------------------------------ the overlay: what the finale draws over the stage */
  function overlay(o) {
    var R = root.Rogues, n = o.wide ? 0 : 1, x0 = n ? 528 : 0, w = n ? 432 : 960, k = o.knob, s = "", i, cx, cl = o.clues;
    /* the glint on the knob and three knocks in the air beside it */
    s += '<g class="fn-g fn-off fn-glint"><g transform="translate(' + k[0] + " " + k[1] + ')"><path class="fn-gl" d="M0-11L2.4-2.4 11 0 2.4 2.4 0 11-2.4 2.4-11 0-2.4-2.4Z" fill="#fff6d8"/></g></g>';
    s += '<g class="fn-g fn-off fn-knocks" fill="none" stroke="#fff3cc" stroke-width="3" stroke-linecap="round">';
    for (i = 1; i <= 3; i++) {
      s += '<g transform="translate(' + (k[0] + 6 + i * 9) + " " + k[1] + ')"><path class="fn-k fn-k' + i + '" d="M0,' + (-5 - i * 3) + "q" + (5 + i) + "," + (5 + i * 3) + " 0," + (10 + i * 6) + '"/></g>';
    }
    s += "</g>";
    /* the brass nameplate under the rogue, by the curb */
    s += '<g class="fn-g fn-off fn-plate"><g class="fn-up"><rect x="' + (STEP - 82) + '" y="461" width="164" height="32" rx="4" fill="url(#rg-br)" stroke="#7a4e10" stroke-width="2"/>' +
      '<text class="fn-s" x="' + STEP + '" y="483" text-anchor="middle" font-size="19" fill="#2c1a05">' + esc(o.plate) + "</text></g></g>";
    /* the evidence in a row above the street */
    var cell = n ? 86 : 124, size = n ? 64 : 92, top = n ? 26 : 30, left = x0 + w / 2 - cell * cl.length / 2;
    s += '<g class="fn-g fn-off fn-clues">';
    cl.forEach(function (c, j) {
      cx = left + cell * (j + 0.5);
      s += '<g class="fn-g fn-off fn-c fn-c' + (j + 1) + '" transform="translate(' + cx + " " + (top + size / 2) + ')"><g class="fn-pop">' +
        '<rect x="' + (-size / 2) + '" y="' + (-size / 2) + '" width="' + size + '" height="' + size + '" rx="12" fill="#fbf3dc" stroke="#b89a5e" stroke-width="2.5"/>' +
        '<g transform="scale(' + Math.round(size / 52 * 0.86 * 100) / 100 + ')">' + (R && R.icons && R.icons[c.icon] ? R.icon(c.icon) : R.icon("order-slip")) + "</g></g></g>";
    });
    s += "</g>";
    /* the whistle's sound word in the sky over the corner the constables come round */
    s += '<g class="fn-g fn-off fn-pheep"><g transform="translate(' + (n ? 866 : 870) + ' 96) rotate(-9)"><g class="fn-ph"><text class="fn-t" text-anchor="middle" font-size="' + (n ? 44 : 50) +
      '" fill="#fff3c4" stroke="#13244a" stroke-width="7" stroke-linejoin="round" paint-order="stroke">' + esc(o.pheep) + "</text></g></g></g>";
    /* the case folder: the portrait in its frame with the brass plate, the case's title, the stamp */
    var f = n ? { x: 540, y: 18, w: 408, h: 252, fs: 21, ss: 21 } : { x: 150, y: 22, w: 500, h: 300, fs: 27, ss: 26 };
    var pad = n ? 14 : 18, ph = f.h - 2 * pad, pw = Math.round(ph * 120 / 144), tx = pad * 2 + pw, tw = f.w - tx - pad, lines = wrap(o.title, Math.max(6, Math.floor(tw / (f.fs * 0.5))));
    s += '<g class="fn-g fn-off fn-folder"><g transform="translate(' + f.x + " " + f.y + ')"><g class="fn-fold">' +
      '<path d="M8 -6h' + Math.round(f.w * 0.34) + 'l12 12H' + (f.w - 8) + "q8 0 8 8V" + (f.h - 8) + "q0 8-8 8H8q-8 0-8-8V2q0-8 8-8z" + '" fill="#d9b46e" stroke="#7a5a2a" stroke-width="2.5"/>' +
      '<rect x="0" y="8" width="' + f.w + '" height="' + (f.h - 8) + '" rx="8" fill="#ecd29a" stroke="#7a5a2a" stroke-width="2.5"/>' +
      lines.map(function (t, j) { return '<text class="fn-s" x="' + (tx + tw / 2) + '" y="' + (pad + 14 + f.fs * (1.15 * j + 0.9)) + '" text-anchor="middle" font-size="' + f.fs + '" fill="#2b1d14">' + esc(t) + "</text>"; }).join("") +
      "</g>" +
      '<g transform="translate(' + pad + " " + (pad + 4) + ") scale(" + Math.round(ph / 144 * 1000) / 1000 + ')"><g class="fn-hang">' + String(o.portrait || "").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "") + "</g></g>" +
      '<g transform="translate(' + (tx + tw / 2 - (n ? 8 : 0)) + " " + (f.h - pad - f.ss * 1.1) + ') rotate(-7)"><g class="fn-st">' +
      '<rect x="' + (-f.ss * 4.6) + '" y="' + (-f.ss * 1.05) + '" width="' + f.ss * 9.2 + '" height="' + f.ss * 2.1 + '" rx="7" fill="#fffaf0" fill-opacity=".55" stroke="#a01a24" stroke-width="3.2"/>' +
      '<rect x="' + (-f.ss * 4.6 + 5) + '" y="' + (-f.ss * 1.05 + 5) + '" width="' + (f.ss * 9.2 - 10) + '" height="' + (f.ss * 2.1 - 10) + '" rx="4" fill="none" stroke="#a01a24" stroke-width="1.6"/>' +
      '<text class="fn-t" x="0" y="' + f.ss * 0.36 + '" text-anchor="middle" font-size="' + f.ss + '" letter-spacing="1.5" fill="#a01a24">' + esc(o.stamp) + "</text></g></g></g></g>";
    /* the calling card of the next case, slid out from under the door */
    s += '<g class="fn-g fn-off fn-card"><g transform="translate(' + (DOOR + 12) + ' 436) rotate(-8)"><g class="fn-cd">' +
      '<rect x="-23" y="-14" width="46" height="28" rx="2.5" fill="#fffaf0" stroke="#5c4636" stroke-width="1.6"/>' +
      '<path d="M-16-6q4-3 8 0t8 0 8 0M-16 1q5-3 10 0t9 0M-16 8h14" fill="none" stroke="#5c4636" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M12 4l3-7 3 7-7-4.4h8z" fill="#e2a93c" stroke="#7a4e10" stroke-width=".8"/></g></g></g>';
    return SVG + 'class="fn-o" viewBox="' + x0 + " 0 " + w + ' 540" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + s + "</svg>";
  }
  /* words into lines of at most n characters */
  function wrap(t, n) {
    var out = [], line = "";
    String(t || "").split(/\s+/).forEach(function (wd) {
      if (line && (line + " " + wd).length > n) { out.push(line); line = wd; } else { line = line ? line + " " + wd : wd; }
    });
    if (line) { out.push(line); }
    return out;
  }

  /* ------------------------------------------------------------ the script: every beat of the 8 frames */
  /* A beat: f (its frame), name, who (the speaker: inspector, rogue, tall, bearded), line (html), mood, see (the
     words for the picture), main (the main button: knock, whistle, next; null at the end), end(S) (the scene when its
     motion is over), still(S) (what the still shows besides), move(c) (the motion, as timed steps), lineAt (when
     the line comes, in the motion), pre (stills: how long the sound plays before the picture changes). */
  function script(x) {
    var v = x.rec, F = v.finale || {}, L = x.L, LF = L.finale || {}, SEE = LF.see || {}, gag = F.gag, out = [], i;
    var steps = (F.step || []).slice(0, 3), van = (F.van || []).slice(0, 3), mine = F.see || {};
    function b(o) { out.push(o); return o; }
    /* 1 the knock */
    b({ f: 1, name: "knock", who: "inspector", mood: "point", line: F.knock, see: SEE.knock, main: "knock" });
    /* 2 the door opens: the knocks first, then the door, then the rogue in the doorway */
    b({ f: 2, name: "open", who: "rogue", line: F.open, see: join(SEE.open, mine.open), main: "next", pre: 900, lineAt: 1750,
      end: function (S) { S.opened = S.door = true; S.rogue = { x: DOOR, pose: "idle" }; },
      still: function (S) { if (gag === "bow") { S.rogue.pose = "bow"; } },
      move: function (c) {
        c.sound("knock", 0);
        c.at(0, function () { c.flash("glint"); c.flash("knocks"); });
        c.at(1000, function () { c.stage().door(true); });
        c.sound("open", 950);
        c.at(1250, function () { var r = c.enter("rogue", DOOR, "idle"); if (r) { if (gag === "bow") { r.play("bow", 1500); } else { r.play("startled"); } } });
        return gag === "bow" ? 2850 : 2400;
      } });
    /* 3 named: the rogue steps out to the curb, the plate comes up under her; then her answer */
    b({ f: 3, name: "named", who: "inspector", mood: "point", line: F.named, see: fill(SEE.named, { name: v.name }), main: "next",
      end: function (S) { S.rogue = { x: STEP, pose: "idle" }; S.plate = true; },
      move: function (c) {
        c.at(0, function () { c.walk("rogue", STEP - DOOR, 1200); });
        c.at(1250, function () { c.show("plate", true); });
        return 1700;
      } });
    b({ f: 3, name: "answer", who: "rogue", line: F.answer, main: "next", named: true });
    /* 4 the evidence, one by one, with a soft tick each */
    b({ f: 4, name: "clues", who: "inspector", mood: "think", line: F.clues, see: fill(SEE.clues, { Count: NUM[x.clues.length] || String(x.clues.length) }), main: "next",
      end: function (S) { S.clues = x.clues.length; },
      move: function (c) {
        x.clues.forEach(function (e, j) { c.at(j * 300, function () { c.show("c" + (j + 1), true); }); c.sound("tick", j * 300); });
        c.at(0, function () { c.show("clues"); });
        return 300 * x.clues.length + 400;
      } });
    /* 5 the whistle: his call, the child's tap, "Pheep!", the constables walk in from the corner */
    b({ f: 5, name: "whistle", who: "inspector", mood: "cheer", line: LF.whistle, main: "whistle",
      end: function (S) { S.clues = 0; S.plate = false; },
      move: function (c) { c.at(0, function () { c.hide("clues"); c.hide("plate"); }); return 350; } });
    b({ f: 5, name: "constables", who: "tall", line: F.constable, see: SEE.whistle, main: "next", pre: 700, lineAt: 2700,
      end: function (S) { S.tall = { x: TALL, pose: "fn-idle" }; S.bearded = { x: BEARD, pose: "fn-idle" }; },
      still: function (S) { S.pheep = true; },
      move: function (c) {
        c.sound("whistle", 0);
        c.at(0, function () { c.flash("pheep"); });
        c.at(250, function () { var r = c.rig("rogue"); if (r) { r.play("startled"); } });
        /* (one task each: each walk starts the kit's loops, which read the styles of every joint) */
        c.at(0, function () { c.ready("tall", FROM_T, "fn-idle"); c.walk("tall", TALL - FROM_T, Math.round((FROM_T - TALL) / PACE)); });
        c.at(60, function () { c.ready("bearded", FROM_B, "fn-idle"); c.walk("bearded", BEARD - FROM_B, Math.round((FROM_B - BEARD) / PACE) - 60); });
        c.sound("steps", 100);
        return Math.round((FROM_B - BEARD) / PACE) + 150;
      } });
    /* 6 the step: the van rolls in and parks, its door and step come down, the offered arm; the rogue's own beat.
       By gag: bow (Lily) bows on the step at her own line; rain (Freddie) looks at his barometer in the rain at his
       line, then takes the step; pug (Ambrose) lets Pudding go up first at his line; oranges (Lettice) spills them
       and both constables catch. Any other gag: its pose at the rogue's line, then the step. */
    var gl = -1;
    steps.forEach(function (s, j) { if (gl < 0 && s.who === "rogue") { gl = j; } });
    if (gl < 0) { gl = steps.length - 1; }
    function rogueAt(j) {
      if (gag === "bow") { return "step"; }
      if (gag === "pug") { return j >= gl ? "pug" : "idle"; }
      if (gag === "oranges") { return j >= gl ? "oranges" : "idle"; }
      return j === gl ? gag : j > gl ? "step" : "idle";
    }
    steps.forEach(function (s, j) {
      var first = j === 0, pose = rogueAt(j);
      b({ f: 6, name: "step" + (j + 1), who: s.who, line: s.say, see: first ? join(SEE.step, mine.step) : "", main: "next", lineAt: first ? 2850 : 0, named: true,
        end: function (S) {
          S.van = 1; S.vanDoor = true;
          S.tall.pose = "lantern"; S.bearded.pose = "arm";
          if (gag === "rain" && j >= gl) { S.rain = true; }
          if (gag === "oranges" && j >= gl) { S.tall.pose = S.bearded.pose = "catch"; }
          S.rogue.pose = pose;
        },
        move: function (c) {
          var t = first ? 3000 : 0;
          if (first) {
            /* (two tasks: each change of the kit's loops reads the styles of every joint it moves) */
            c.at(0, function () { c.pose("tall", "lantern"); });
            c.at(40, function () { c.stage().van.come(2460); });
            c.sound("hooves", 0);
            c.at(2550, function () { c.stage().van.horse("nod"); });
            c.at(2700, function () { c.stage().van.door(true); });
            c.sound("door", 2700);
            c.at(2850, function () { c.pose("bearded", "arm"); });
          }
          if (gag === "rain" && j === gl) { c.at(t, function () { c.stage().rain(true); }); }
          if (gag === "oranges" && j === gl) { c.at(t + 350, function () { c.pose("tall", "catch"); c.pose("bearded", "catch"); }); }
          if (gag === "bow" && j === gl) {
            c.at(t, function () { var r = c.rig("rogue"); if (r) { r.play("bow", 1500); } });
            return t + 2000;
          }
          /* (a gag pose given back after 450 ms: the kit's play goes back to the pose it found when its time is up,
             and the step must come after that) */
          if (gag === "rain" && j > gl) { c.at(t, function () { var r = c.rig("rogue"); if (r) { r.play("startled", 450); } }); c.at(t + 500, function () { c.pose("rogue", "step"); }); return t + 1000; }
          c.at(t + 150, function () { c.pose("rogue", pose); });
          return t + 700;
        } });
    });
    /* 7 away: the rogue steps in, the door shuts, a wave from the little window; on the Inspector's line the van
       rolls away, the horse swishes its tail and the constables touch their helmets */
    van.forEach(function (s, j) {
      var first = j === 0;
      b({ f: 7, name: "van" + (j + 1), who: s.who, line: s.say, see: first ? mine.away || fill(SEE.wave, { name: v.name }) : "", main: "next", lineAt: first ? 950 : 0, named: true, rider: true,
        end: function (S) { S.rogue = null; S.door = false; S.vanDoor = false; S.rider = true; S.tall.pose = "lantern"; S.bearded.pose = "fn-idle"; },
        move: function (c) {
          if (!first) { return 0; }
          c.at(0, function () { c.fade("rogue"); c.pose("tall", "lantern"); c.pose("bearded", "fn-idle"); });
          c.at(400, function () { c.drop("rogue"); });
          c.at(450, function () { c.stage().van.door(false); c.stage().door(false); });
          c.sound("door", 450);
          c.at(800, function () { c.ride(); });
          return 1100;
        } });
    });
    b({ f: 7, name: "closing", who: "inspector", mood: "wave", line: F.closing, see: SEE.away, main: "next",
      end: function (S) { S.van = 2; S.rider = false; S.tall.pose = S.bearded.pose = "fn-idle"; },
      still: function (S) { S.van = 1; S.rider = true; S.tall.pose = S.bearded.pose = "salute"; },
      move: function (c) {
        c.at(150, function () { c.pose("tall", "salute"); c.pose("bearded", "salute"); });
        c.at(400, function () { c.stage().van.horse("swish"); });
        c.at(700, function () { c.stage().van.go(3000); });
        c.sound("hooves", 700);
        c.at(2900, function () { c.pose("tall", "fn-idle"); c.pose("bearded", "fn-idle"); });
        return 3800;
      } });
    /* 8 case closed: the folder, the portrait slides into its frame, the stamp lands; a little music; what the rogue
       does now; the card for the next case under the door */
    b({ f: 8, name: "closed", who: "inspector", mood: "proud", line: LF.closed, see: fill(SEE.closed, { name: v.name }), main: "next", violin: 1400,
      end: function (S) { S.folder = true; S.rain = false; },
      move: function (c) {
        c.at(0, function () { c.stage().rain(false); c.show("folder", true); });
        c.sound("stamp", 950);
        /* (the beat lasts until he has his violin up and plays: 800 ms after he starts to take it out) */
        return 2300;
      } });
    b({ f: 8, name: "after", who: "inspector", mood: "proud", line: v.after, kind: "caption", main: "next", keepViolin: true });
    var nx = x.next, nr = nx && (root.CD_VILLAINS || {})[nx.villain], card = nr && nr.card;
    var teaser = card ? join(fill(L.teaser, { Drawn: card.drawn, say: card.say }), nx.status === "locked" ? L.teaserAhead : "") : L.noNext;
    b({ f: 8, name: "teaser", who: "inspector", mood: card ? "search" : "idle", line: teaser, kind: "teaser", main: null,
      end: function (S) { S.card = !!card; },
      move: function (c) {
        if (card) { c.at(0, function () { c.show("card", true); }); c.sound("tick", 100); }
        return card ? 800 : 0;
      } });
    /* every beat's scene, worked out once: the end of its motion, and its still */
    var S = { opened: false, door: false, rogue: null, tall: null, bearded: null, van: 0, vanDoor: false, rider: false, rain: false,
      plate: false, clues: 0, pheep: false, folder: false, card: false };
    for (i = 0; i < out.length; i++) {
      if (out[i].end) { out[i].end(S); }
      out[i].S = copy(S);
      out[i].T = copy(S);
      if (out[i].still) { out[i].still(out[i].T); }
    }
    return out;
  }

  /* ------------------------------------------------------------ one finale */
  function play(o) {
    o = o || {};
    if (current) { current.destroy(); }
    var R = root.Rogues, V = root.CD_VILLAINS || {}, rec = V[o.villain];
    if (!doc || !R || !o.el || !rec || typeof R.stage !== "function") { return null; }
    var C = root.CD_COURSES || {}, L = o.lines || (C.lines && C.lines.cases) || {}, ui = L.ui || {}, LF = L.finale || {};
    var D = root.CD_DATA, insp = o.inspector || (D && D.inspector && D.inspector.name) || "Inspector Cāsus";
    var st = o.state || {}, nsteps = Math.max(3, Math.min(6, +st.steps || (st.secured && st.secured.length) || 4));
    var bright = (st.bright || []).slice(0, nsteps), ribbons = (st.ribbons || []).slice(0, nsteps), F = rec.finale || {};
    var leads = rec.leads || {}, order = (st.clueOrder && st.clueOrder.length ? st.clueOrder : Object.keys(leads)).filter(function (id) { return own(leads, id); });
    var clues = order.map(function (id) { return leads[id]; }).slice(0, nsteps);
    var me = { timers: [], beat: -1, still: !!o.still || reduced(), slow: "", ended: false, how: "", running: false, dead: false, buildMs: 0, lines: [], frames: [], talk: [] };
    var el = o.el, wrapEl, box, ov, ctl, main, skipB, endRow, sayEl, liveEl, stage = null, cast = {}, rider = null, B, handle;

    style();
    addPoses(R);
    function shapeOf() { return typeof o.narrow === "boolean" ? o.narrow : (el.clientWidth || root.innerWidth) < 560 && root.innerHeight >= root.innerWidth * 0.9; }
    var narrow = shapeOf();
    B = script({ rec: rec, L: L, clues: clues, next: o.next || null });
    var at = {};
    B.forEach(function (b, i) { if (!own(at, b.name)) { at[b.name] = i; } });

    /* the view: the picture (the kit's stage with the overlay on it), the buttons, the words */
    wrapEl = doc.createElement("div");
    wrapEl.className = "fn" + (narrow ? " fn-narrow" : " fn-wide");
    box = doc.createElement("div");
    box.className = "fn-box";
    box.setAttribute("aria-hidden", "true");
    var portrait = "";
    try { portrait = R.frame({ who: o.villain, plate: rec.short || rec.name, brass: bright.length === nsteps && bright.every(Boolean), rosette: ribbons.length === nsteps && ribbons.every(Boolean) }); } catch (e) { portrait = ""; }
    function ovHtml() { return overlay({ wide: !narrow, knob: KNOB[F.door] || KNOB.stage, plate: rec.short || rec.name, clues: clues, pheep: LF.pheep || "Pheep!", title: rec.caseTitle || "", portrait: portrait, stamp: (L.stamp && L.stamp.closed) || "CASE CLOSED" }); }
    box.innerHTML = ovHtml();
    ov = box.firstChild;
    wrapEl.appendChild(box);
    if (typeof o.say !== "function") { sayEl = doc.createElement("div"); sayEl.className = "fn-say"; wrapEl.appendChild(sayEl); }
    /* the rows of buttons are the game's docks (.dock.stick): on a short screen they stay at its foot while the
       picture above them scrolls, so that the next tap is always in sight */
    ctl = doc.createElement("div");
    ctl.className = "fn-ctl dock stick";
    main = button("btn primary fn-main", "", onMain);
    main.setAttribute("data-primary", "");
    skipB = button("btn ghost sm fn-skip", ui.skipEnding || "Skip the ending", function () { skip(); });
    ctl.appendChild(main); ctl.appendChild(skipB);
    wrapEl.appendChild(ctl);
    endRow = doc.createElement("div");
    endRow.className = "fn-end dock stick";
    endRow.hidden = true;
    wrapEl.appendChild(endRow);
    liveEl = o.live || doc.getElementById("live");
    if (!liveEl) { liveEl = doc.createElement("div"); liveEl.className = "sr fn-sr"; liveEl.setAttribute("aria-live", "polite"); liveEl.setAttribute("aria-atomic", "true"); wrapEl.appendChild(liveEl); }
    el.appendChild(wrapEl);

    function button(cls, text, on) {
      var b = doc.createElement("button");
      b.type = "button"; b.className = cls; b.textContent = text;
      /* (a tap the page holds back, the second tap of a double tap that lands on another button, says so with
         preventDefault: it presses nothing here either) */
      b.addEventListener("click", function (ev) { if (!me.dead && !(ev && ev.defaultPrevented)) { try { on(); } catch (e) { /* the finale never stops the game */ } } });
      return b;
    }
    /* the focus on a button; where the page may not move it by itself (a sandboxed frame), only in answer to the
       player's own tap or key */
    function focusOn(b) {
      if (o.focus === false || !b) { return; }
      var fp = doc.featurePolicy, ua = root.navigator && root.navigator.userActivation;
      try { if (fp && typeof fp.allowsFeature === "function" && !fp.allowsFeature("focus-without-user-activation") && !(ua && ua.isActive)) { return; } } catch (e) { /* move it, then */ }
      try { b.focus({ preventScroll: true }); } catch (e) { try { b.focus(); } catch (e2) { /* no focus to move */ } }
    }
    function later(f, ms) {
      var t = setTimeout(function () { me.timers = me.timers.filter(function (x) { return x !== t; }); if (!me.dead) { try { f(); } catch (e) { /* a late step never breaks the game */ } } }, ms);
      me.timers.push(t);
      return t;
    }
    function clearTimers() { me.timers.forEach(clearTimeout); me.timers = []; }
    /* whoever was talking stops, but keep (the one who talks again in the next beat goes on talking: each change of
       the kit's loops reads the styles of every joint) */
    function hush(keep) { var l = me.talk; me.talk = []; l.forEach(function (r) { if (r === keep) { me.talk.push(r); } else { call(r.play, "talk", false); } }); }
    function talker(beat) { return me.still || beat.who === "inspector" ? null : beat.who === "rogue" ? (beat.rider ? rider : rig("rogue")) : rig(beat.who); }
    function sfx(name) { if (typeof o.sfx === "function") { call(o.sfx, name); } else if (root.CaseSfx) { call(root.CaseSfx.play, name); } }

    /* ---- the scene */
    function put(k, x, pose, fade) {
      if (!stage) { return null; }
      var r = stage.put(k === "rogue" ? o.villain : k, x), g = stage.querySelector(".rg-cast").lastElementChild;
      if (!r) { return null; }
      if (g) { g.setAttribute("data-fn", k); }
      cast[k] = { r: r, g: g, at: now() };
      if (pose) { r.setPose(pose, 0); }
      if (fade && g) { fadeIn(g); }
      return r;
    }
    /* a figure fades in by a keyframe of its own: nothing to work out first, as a transition from 0 would need */
    function fadeIn(g) {
      if (g.classList.contains("fn-in")) { g.style.opacity = "0"; g.classList.add("fn-fade"); void g.getBoundingClientRect(); g.style.opacity = "1"; return; }
      g.style.opacity = ""; g.classList.add("fn-in");
    }
    function rig(k) { return cast[k] ? cast[k].r : null; }
    /* a figure kept out of sight until its beat (put on the stage while the child reads, so that no beat has to
       build a figure in the middle of a motion) */
    /* (hidden, and still: a hidden figure that still breathed would have the stage painted anew in every frame; kept
       laid out, so that it costs little to show) */
    function hidden(k, on) { var c = cast[k]; if (c && c.g) { c.g.style.visibility = on ? "hidden" : ""; c.g.classList.toggle("fn-hid", !!on); } }
    function riderShown(on) {
      if (!stage) { return; }
      /* (out of sight its wave stands still, by .fn-hid: the loop itself is left on, as changing it reads the
         styles of every joint) */
      each(stage.querySelectorAll(".rg-ride"), function (e) { e.style.visibility = on ? "" : "hidden"; e.classList.toggle("fn-hid", !on); });
      me.riderHidden = !on;
    }
    var prepT = [];
    function prep(i) {
      prepT.forEach(clearTimeout); prepT = [];
      if (me.still || i < 0) { return; }
      var S = B[i].S, list = [];
      if (!S.rogue && i < at.open) { list.push(function () { if (!cast.rogue && put("rogue", DOOR, "idle")) { hidden("rogue", true); } }); }
      if (!S.tall && i < at.constables) {
        list.push(function () { if (!cast.tall && put("tall", FROM_T, "fn-idle")) { hidden("tall", true); } });
        list.push(function () { if (!cast.bearded && put("bearded", FROM_B, "fn-idle")) { hidden("bearded", true); } });
      }
      if (!S.rider && S.van < 2 && i < at.van1) { list.push(function () { if (!rider && stage) { rider = stage.van.ride(o.villain); riderShown(false); } }); }
      list.forEach(function (f, j) {
        var t = setTimeout(function () { prepT = prepT.filter(function (x) { return x !== t; }); if (!me.dead) { try { f(); } catch (e) { /* the beat puts it itself */ } } }, 250 + 220 * j);
        prepT.push(t);
      });
    }
    function build(S) {
      var t0 = now(), s;
      if (stage) { stage.destroy(); }
      cast = {}; rider = null;
      s = stage = R.stage({ villain: o.villain, steps: nsteps, bright: bright, ribbons: ribbons, narrow: narrow });
      box.insertBefore(s, ov);
      if (S.opened) { s.door(true); if (!S.door) { s.door(false); } }
      if (S.van >= 1) { s.van.come(0); }
      if (S.van >= 2) { s.van.go(0); }
      s.van.door(!!S.vanDoor);
      if (S.rider && S.van === 1) { rider = s.van.ride(o.villain); me.riderHidden = false; }
      if (S.rain) { s.rain(true); }
      ["rogue", "tall", "bearded"].forEach(function (k) { if (S[k]) { put(k, S[k].x, S[k].pose); } });
      paint(S);
      return now() - t0;
    }
    /* the overlay as the scene says, at once */
    function paint(S) {
      ov.classList.remove("fn-anim");
      each(ov.querySelectorAll(".fn-g"), function (g) { g.classList.remove("fn-anim"); });
      set("glint", false); set("knocks", false);
      set("plate", S.plate); set("pheep", S.pheep); set("folder", S.folder); set("card", S.card);
      set("clues", S.clues > 0);
      clues.forEach(function (c, j) { set("c" + (j + 1), j < S.clues); });
    }
    function each(l, f) { Array.prototype.forEach.call(l, f); }
    function part(n) { return ov.querySelector(".fn-" + n); }
    /* a part of the overlay shown or hidden at once; out of sight it is also visibility: hidden (a clear group would
       cost the browser a compositor layer) */
    var offT = {};
    function set(n, on) { var g = part(n); if (g) { clearTimeout(offT[n]); g.classList.toggle("fn-show", !!on); g.classList.toggle("fn-off", !on); } }
    /* shown with its motion (a class that starts the keyframes), or hidden with a fade */
    function show(n, anim) {
      var g = part(n);
      if (!g) { return; }
      clearTimeout(offT[n]);
      /* (its keyframes start again only after a look at the page without them, so that look is taken only when
         they ran before) */
      var again = anim && g.classList.contains("fn-anim");
      g.classList.remove("fn-anim", "fn-off");
      if (anim) { if (again) { void g.getBoundingClientRect(); } g.classList.add("fn-anim"); }
      g.classList.add("fn-show");
    }
    function hide(n) {
      var g = part(n);
      if (!g) { return; }
      clearTimeout(offT[n]);
      g.classList.remove("fn-show");
      offT[n] = setTimeout(function () { g.classList.add("fn-off"); }, 320);
    }
    /* shown for its motion only (the glint, the knocks, the sound word): its keyframes end clear */
    function flash(n) { show(n, true); }

    /* the context a beat's motion is written in */
    var ctx = {
      at: function (ms, f) { if (!me.still) { later(f, ms); } },
      sound: function (name, ms) { later(function () { sfx(name); }, ms); },
      stage: function () { return stage; },
      put: function (k, x, pose, fade) { return put(k, x, pose, fade); },
      /* a figure that comes into sight: the one kept hidden for it, or a new one; it fades in */
      enter: function (k, x, pose) {
        var c = cast[k], g;
        if (!c) { return put(k, x, pose, true); }
        g = c.g; hidden(k, false);
        fadeIn(g);
        return c.r;
      },
      /* a figure that walks in from out of sight: the one put there already, or a new one */
      ready: function (k, x, pose) { if (cast[k]) { hidden(k, false); return cast[k].r; } return put(k, x, pose); },
      rig: rig,
      pose: function (k, p) { var r = rig(k); if (r) { r.setPose(p); } },
      walk: function (k, dx, ms) {
        var c = cast[k];
        if (!c) { return; }
        /* a figure just put on the stage: its place is worked out before it starts to walk, or it would jump (one
           put there while the child read has been drawn already) */
        if (now() - c.at < 1000) { try { root.getComputedStyle(c.g.firstChild).transform; } catch (e) { /* ignore */ } }
        c.r.walk(dx, ms);
      },
      fade: function (k) { var c = cast[k]; if (c && c.g) { c.g.classList.add("fn-fade"); c.g.style.opacity = "0"; } },
      drop: function (k) { var c = cast[k]; if (c) { c.r.remove(); delete cast[k]; } },
      ride: function () { if (!stage) { return; } if (rider && me.riderHidden) { riderShown(true); } else { rider = stage.van.ride(o.villain); me.riderHidden = false; } },
      show: show, hide: hide, flash: flash
    };

    /* ---- the words */
    function tagOf(beat) {
      if (beat.who === "inspector") { return insp; }
      if (beat.who === "tall" || beat.who === "bearded") { return LF.constable || "Constable"; }
      return beat.named ? rec.name : rec.alias;
    }
    function speak(beat) {
      var who = beat.who === "inspector" ? "inspector" : beat.who === "rogue" ? "rogue" : "constable", tag = tagOf(beat), html = beat.line || "";
      me.line = { who: who, tag: tag, html: html, kind: beat.kind || "line" };
      me.lines.push(me.line);
      if (typeof o.say === "function") { call(o.say, html, { who: who, tag: tag, kind: beat.kind || "line" }); }
      else if (sayEl) { sayEl.innerHTML = '<b class="fn-tag">' + esc(tag) + ":</b> " + html; }
      announce(join(beat.see, (who === "inspector" ? "" : tag + ": ") + plain(html)));
      /* the speaker's mouth moves while the line is new */
      var r = talker(beat);
      if (r) {
        if (me.talk.indexOf(r) < 0) { r.play("talk"); me.talk.push(r); }
        later(function () { hush(); }, Math.max(900, Math.min(2600, plain(html).length * 45)));
      }
    }
    /* his mood, when it changes, in a task of its own (a new mood redraws him: in the same task as a tap and a new
       line it would make one long task of the two) */
    var moodT = 0, moodNow = null;
    function moodTo(m) {
      clearTimeout(moodT);
      moodT = setTimeout(function () { moodT = 0; if (!me.dead && m !== moodNow) { moodNow = m; call(o.mood, m); } }, 0);
    }
    var liveT = [];
    function announce(text) {
      if (!text) { return; }
      me.live = text;
      if (typeof o.announce === "function") { call(o.announce, text); return; }
      liveT.forEach(clearTimeout);
      liveEl.textContent = "";
      liveT = [setTimeout(function () { liveEl.textContent = text; }, 40), setTimeout(function () { if (liveEl.textContent === text) { liveEl.textContent = ""; } }, 7000)];
    }

    /* ---- the beats */
    function labels(beat) {
      if (!beat.main) { ctl.hidden = true; return; }
      main.textContent = beat.main === "knock" ? ui.knock || "Knock on the door" : beat.main === "whistle" ? ui.whistle || "Blow the whistle" : ui.next || "Next";
      main.setAttribute("data-main", beat.main);
    }
    function begin(i) {
      var beat = B[i], prev = i ? B[i - 1].S : null, len = 0, wait;
      me.beat = i;
      clearTimers();
      /* he puts the violin away when the next thing is not his music; his mood comes first, before any motion (a
         change of his mood reads the styles of the whole page) */
      if (me.violin && !beat.violin && !beat.keepViolin) { violin(false); }
      moodTo(beat.who === "inspector" ? beat.mood || "idle" : "idle");
      hush(talker(beat));
      if (!i || beat.f !== B[i - 1].f) { me.frames.push(beat.f); call(o.onFrame, beat.f, beat.name); }
      labels(beat);
      me.running = true;
      if (me.still) {
        /* a still: the picture of the beat at once (after its sound, where it has one), then the words */
        wait = beat.pre && soundOn() ? beat.pre : 0;
        if (beat.move) { beat.move(ctx); }
        if (wait) { later(function () { land(i); }, wait); } else { land(i); }
      } else {
        if (beat.move) { len = beat.move(ctx) || 0; }
        if (beat.lineAt) { later(function () { speak(beat); me.spoken = i; }, beat.lineAt); } else { speak(beat); me.spoken = i; }
        later(function () { settle(i); }, Math.max(len, beat.lineAt || 0) + 30);
        if (i === 1) { probe(); }
      }
      if (beat.violin) { later(function () { violin(true); }, me.still ? 300 : beat.violin); }
      if (!beat.main) { finish("end"); }
    }
    /* a still beat lands: its picture, its words */
    function land(i) {
      if (me.dead) { return; }
      var beat = B[i];
      if (me.reshape) { reshape(); }
      draw(beat.T);
      if (me.spoken !== i) { speak(beat); me.spoken = i; }
      me.running = false;
    }
    function draw(S) { var ms = build(S); me.lastBuild = ms; me.drawn = copy(S); prep(me.beat < 0 ? 0 : me.beat); return ms; }
    /* the motion of a beat is over */
    function settle(i) {
      if (me.beat !== i) { return; }
      /* the window changed shape during the motion: the beat's end is drawn again in the new shape */
      if (me.reshape && reshape()) { hurry(); return; }
      me.running = false;
    }
    /* the first tap during a motion, or a page shown again: the end of the beat at once */
    function hurry() {
      var i = me.beat, beat = B[i];
      if (i < 0) { return; }
      clearTimers(); me.talk = [];
      if (me.reshape) { reshape(); }
      draw(me.still ? beat.T : beat.S);
      if (me.spoken !== i) { speak(beat); me.spoken = i; }
      me.running = false;
      if (beat.violin && !me.violin && !me.ended) { violin(true); }
    }
    function onMain() {
      if (me.ended) { return; }
      if (me.running) { hurry(); return; }
      if (call(o.typing) === true) { call(o.finish); return; }
      if (me.beat + 1 < B.length) { begin(me.beat + 1); }
    }
    function soundOn() { var S = root.CaseSfx; return typeof o.sfx === "function" || !!(S && typeof S.on === "function" && S.on()); }

    /* ---- the violin and the show music, for a moment in frame 8 */
    function violin(on) {
      if (on === !!me.violin) { return; }
      me.violin = on;
      call(o.violin, on);
      var S = root.CaseSfx;
      if (S && typeof S.music === "function") { call(S.music, on ? "show" : "calm", on ? o.bow : null); }
      else {
        var M = root.Music;
        if (M && typeof M.setMode === "function") { call(M.setMode, on ? "show" : "calm"); try { M.onnote = on && typeof o.bow === "function" ? o.bow : null; } catch (e) { /* ignore */ } }
      }
      clearTimeout(me.vt);
      if (on) { me.vt = setTimeout(function () { violin(false); }, SHOW_MS); }
    }

    /* ---- the end, by the last frame or by Skip */
    function finish(how) {
      if (me.ended) { return; }
      me.ended = true; me.how = how;
      ctl.hidden = true;
      endRow.textContent = "";
      var gal = button("btn primary fn-gallery", ui.seeGallery || "See the gallery", function () { call(o.onChoice, "gallery", o.caseId); });
      gal.setAttribute("data-primary", "");
      endRow.appendChild(gal);
      if (o.next && o.next.status === "open") { endRow.appendChild(button("btn ghost fn-nextcase", ui.nextCase || "Next case", function () { call(o.onChoice, "next", o.caseId, o.next); })); }
      endRow.appendChild(button("btn ghost fn-casebook", ui.toCasebook || "Back to the casebook", function () { call(o.onChoice, "casebook", o.caseId); }));
      endRow.hidden = false;
      focusOn(gal);
      call(o.onEnd, how, o.caseId);
    }
    function skip() {
      if (me.ended || me.dead) { return; }
      var last = B.length - 1, beat = B[last];
      clearTimers(); me.talk = [];
      if (me.violin) { violin(false); }
      me.skipped = true;
      me.beat = last;
      if (me.frames[me.frames.length - 1] !== 8) { me.frames.push(8); call(o.onFrame, 8, beat.name); }
      if (me.reshape) { reshape(); }
      draw(me.still ? beat.T : beat.S);
      /* the words of the end: the stamp, the portrait, and the card under the door */
      me.line = { who: "inspector", tag: insp, html: beat.line, kind: beat.kind };
      me.lines.push(me.line);
      moodTo(beat.mood || "idle");
      if (typeof o.say === "function") { call(o.say, beat.line, { who: "inspector", tag: insp, kind: beat.kind }); } else if (sayEl) { sayEl.innerHTML = '<b class="fn-tag">' + esc(insp) + ":</b> " + beat.line; }
      announce(join(B[last - 2].see, plain(beat.line)));
      me.spoken = last;
      me.running = false;
      finish("skip");
    }

    /* ---- the slow device: the first second of motion, measured by the frames that it takes */
    function probe() {
      if (me.still || doc.hidden || !root.requestAnimationFrame) { return; }
      var t = [], start = now();
      function tick(ts) {
        if (me.dead || me.still) { return; }
        t.push(ts);
        if (now() - start < PROBE_MS) { me.raf = root.requestAnimationFrame(tick); return; }
        me.raf = 0;
        if (t.length > 1) { me.frameMs = (t[t.length - 1] - t[0]) / (t.length - 1); }
        if (me.frameMs > SLOW_FRAME) { slowDown("frames"); }
      }
      me.raf = root.requestAnimationFrame(tick);
    }
    function slowDown(why) {
      if (me.still) { return; }
      me.still = true; me.slow = why;
      box.classList.add("rg-still", "fn-still");
      if (me.beat >= 0 && !me.ended) { hurry(); }
    }

    /* ---- keys, a hidden page */
    function onKey(e) {
      /* an Esc the game already took (it closes its Notebook or its confirm with it, and says so with
         preventDefault) is not the player's Skip */
      if (me.dead || me.ended || e.defaultPrevented) { return; }
      if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); skip(); }
    }
    function onVis() {
      if (me.dead) { return; }
      if (doc.hidden) { if (me.raf) { root.cancelAnimationFrame(me.raf); me.raf = 0; } return; }
      if (me.running) { hurry(); }
    }
    /* the window changes shape (a phone turned): the shape is picked again once it has settled for a moment */
    var shapeT = 0;
    function reshape() {
      me.reshape = false;
      var n = shapeOf(), d;
      if (n === narrow) { return false; }
      narrow = n;
      wrapEl.className = "fn" + (narrow ? " fn-narrow" : " fn-wide");
      Object.keys(offT).forEach(function (k) { clearTimeout(offT[k]); });
      offT = {};
      d = doc.createElement("div");
      d.innerHTML = ovHtml();
      d = d.firstChild;
      box.replaceChild(d, ov);
      ov = d;
      return true;
    }
    function onResize() {
      if (me.dead || typeof o.narrow === "boolean") { return; }
      clearTimeout(shapeT);
      shapeT = setTimeout(function () {
        shapeT = 0;
        if (me.dead || shapeOf() === narrow) { return; }
        if (me.running) { me.reshape = true; return; }
        var beat = B[me.beat];
        if (beat && reshape()) { me.talk = []; draw(me.still ? beat.T : beat.S); }
      }, 150);
    }
    doc.addEventListener("keydown", onKey);
    doc.addEventListener("visibilitychange", onVis);
    root.addEventListener("resize", onResize);

    function destroy() {
      if (me.dead) { return; }
      if (me.violin) { violin(false); }
      me.dead = true;
      clearTimers(); me.talk = [];
      prepT.forEach(clearTimeout); prepT = [];
      clearTimeout(me.vt); clearTimeout(moodT);
      Object.keys(offT).forEach(function (k) { clearTimeout(offT[k]); });
      liveT.forEach(clearTimeout);
      if (liveEl && liveEl.textContent && liveEl.textContent === me.live) { liveEl.textContent = ""; }
      if (me.raf) { root.cancelAnimationFrame(me.raf); me.raf = 0; }
      doc.removeEventListener("keydown", onKey);
      doc.removeEventListener("visibilitychange", onVis);
      root.removeEventListener("resize", onResize);
      clearTimeout(shapeT);
      if (stage) { stage.destroy(); stage = null; }
      cast = {}; rider = null;
      if (wrapEl.parentNode) { wrapEl.parentNode.removeChild(wrapEl); }
      if (current === handle) { current = null; }
    }

    handle = {
      destroy: destroy,
      skip: function () { skip(); },
      next: function () { if (!me.dead) { onMain(); } },
      /* the end of the beat at once, as a tap does during a motion; force: draw the beat's end again even when its
         motion is over (the checks compare the two) */
      hurry: function (force) { if (!me.dead && (me.running || force)) { hurry(); } },
      /* every line of the finale, in order, as it will be said: { f, name, who, tag, html, kind } (the game keeps
         the bubble as tall as the tallest of them, so that the desk does not jump from line to line) */
      script: function () { return B.map(function (b) { return { f: b.f, name: b.name, who: b.who === "inspector" || b.who === "rogue" ? b.who : "constable", tag: tagOf(b), html: b.line || "", kind: b.kind || "line", see: b.see || "", mood: b.who === "inspector" ? b.mood || "idle" : "idle", main: b.main || "" }; }); },
      info: function () {
        var b = B[me.beat] || {};
        return { frame: b.f || 0, beat: me.beat, name: b.name || "", beats: B.map(function (x) { return x.f + ":" + x.name; }), still: me.still, slow: me.slow, buildMs: me.buildMs, lastBuildMs: me.lastBuild || 0, frameMs: me.frameMs || 0,
          scene: me.drawn ? copy(me.drawn) : null, stillOf: b.T ? copy(b.T) : null, endOf: b.S ? copy(b.S) : null,
          running: me.running, ended: me.ended, how: me.how, skipped: !!me.skipped, narrow: narrow, line: me.line || null, lines: me.lines.slice(), live: me.live || "", frames: me.frames.slice(),
          violin: !!me.violin, main: ctl.hidden ? "" : main.getAttribute("data-main") || "" };
      }
    };
    current = handle;

    /* the first picture; a stage that takes too long to build gives the stills */
    if (me.still) { box.classList.add("rg-still", "fn-still"); }
    me.buildMs = draw(B[0].S);
    if (!me.still && me.buildMs > SLOW_BUILD) { me.slow = "build"; me.still = true; box.classList.add("rg-still", "fn-still"); }
    begin(0);
    focusOn(main);
    return handle;
  }

  root.Finale = { play: play, version: "2.3-slice1", stop: function () { if (current) { current.destroy(); } } };
})(typeof window !== "undefined" ? window : this);
