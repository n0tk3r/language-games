/* The little stage: one SVG, a clock, and the pieces every scene uses (name plates, the verb's brass plate, bubbles, hearts).
   A scene is a function of time: frame(c, t, L) sets everything for the moment t (L runs on for breathing and blinking). */
(function (root) {
"use strict";
if (!root.Acts || !root.Acts.Cast) { return; }
var K = root.Acts.Cast, el = K.el, grp = K.grp, n = K.n, H = 250, GY = 192;
var CC = { nom: "#2563c9", gen: "#a85300", dat: "#12795a", acc: "#7b3fc4", abl: "#0b7488", voc: "#b0399a", loc: "#6e1414", conj: "#6b4a2c" }, INK = "#2b1d14";
var SERIF = '"Alegreya Variable",Alegreya,Georgia,serif';
var E = {
  lin: function (x) { return x; },
  in: function (x) { return x * x * x; },
  out: function (x) { return 1 - Math.pow(1 - x, 3); },
  io: function (x) { var q = 2 * Math.min(x, 1 - x), h = q * q * q / 2; return x < 0.5 ? h : 1 - h; },
  sine: function (x) { return 0.5 - Math.cos(Math.PI * x) / 2; },
  /* a little too far, and back */
  back: function (x) { return 1 - (1 - x) * (1 - x) * (1 - 2.9 * x); },
  /* a spring that comes to rest */
  el: function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.24 * x) * Math.cos(6 * Math.PI * x); },
  /* a thing that falls to the ground (0.4 of the time) and hops three times, each hop lower and shorter */
  bounce: function (x) {
    var y = x / 0.4, i, d;
    if (y < 1) { return y * y; }
    y -= 1;
    for (i = 0; i < 3; i++) {
      d = 2 * Math.sqrt([0.19, 0.055, 0.0063][i]);
      if (y < d) { return 1 - y * (d - y); }
      y -= d;
    }
    return 1;
  }
};
/* key frames: k(t, [[time, value, ease into it], ...]); a value may be a number or a pair */
function k(t, f) {
  var i, a, b, u, q;
  if (t <= f[0][0]) { return f[0][1]; }
  for (i = 1; i < f.length; i++) {
    if (t < f[i][0]) {
      a = f[i - 1];
      b = f[i];
      u = (b[2] || E.sine)((t - a[0]) / (b[0] - a[0]));
      if (typeof a[1] === "number") { return a[1] + (b[1] - a[1]) * u; }
      q = [];
      for (var j = 0; j < a[1].length; j++) { q[j] = a[1][j] + (b[1][j] - a[1][j]) * u; }
      return q;
    }
  }
  return f[f.length - 1][1];
}
/* 0 to 1 between two times */
function u(t, a, b, e) { return t <= a ? 0 : t >= b ? 1 : (e || E.sine)((t - a) / (b - a)); }
function mix(a, b, x) { return a + (b - a) * x; }
function pick(t, f) { var i, v = f[0][1]; for (i = 0; i < f.length; i++) { if (t >= f[i][0]) { v = f[i][1]; } } return v; }
/* breathing and blinking; every figure has its own beat */
function alive(p, L, seed) {
  var b = (L * 0.29 + seed * 0.37) % 1, br = Math.sin(L * 2 + seed * 2.1);
  p.sq = (p.sq || 0) - 0.008 * br; p.hy = (p.hy || 0) - 0.35 * br;
  if (b > 0.955) { p.blink = Math.max(p.blink || 0, 1 - Math.abs(b - 0.9775) / 0.0225); }
  return p;
}
/* one step cycle from the way that was walked: the foot on the ground stays where it is */
function walk(p, dist, amt, s) {
  var A = 9, ph = dist / (4 * A * (s || 1)) * 2 * Math.PI, sn = Math.sin(ph), cs = Math.cos(ph);
  p.ln = [mix(-6, A * sn, amt), Math.max(0, cs) * 5.5 * amt, Math.max(0, cs) * 14 * amt - Math.max(0, -sn) * 10 * amt];
  p.lf = [mix(6, -A * sn, amt), Math.max(0, -cs) * 5.5 * amt, Math.max(0, -cs) * 14 * amt - Math.max(0, sn) * 10 * amt];
  p.bob = (p.bob || 0) + amt * 1.7 * Math.cos(2 * ph) + amt * 0.6;
  p.skew = (p.skew || 0) - 3 * amt;
  p.lean = (p.lean || 0) + 2.5 * amt;
  if (!p.n) { p.n = [mix(-16, -11 - 11 * sn, amt), -23]; }
  if (!p.F) { p.F = [mix(15.5, 13 + 11 * sn, amt), -23]; }
  p.head = (p.head || 0) - 1.8 * amt * Math.cos(2 * ph + 0.6);
  return p;
}
function run(p, ph, amt) {
  var A = 14.5, sn = Math.sin(ph), cs = Math.cos(ph), fl = 0.5 + 0.5 * Math.cos(2 * ph + 0.4);
  amt = amt == null ? 1 : amt;
  p.ln = [A * sn * amt - 1, (Math.max(0, cs) * 11 + fl * 3 + (sn < -0.2 ? -sn * 5 : 0)) * amt, (cs > 0 ? 26 * (1 - sn) : -sn * 22 > 0 ? -sn * 30 : 0) * amt];
  p.lf = [-A * sn * amt - 1, (Math.max(0, -cs) * 11 + fl * 3 + (sn > 0.2 ? sn * 5 : 0)) * amt, (cs < 0 ? 26 * (1 + sn) : sn * 22 > 0 ? sn * 30 : 0) * amt];
  p.bob = (p.bob || 0) + fl * 5 * amt;
  p.lean = (p.lean || 0) + 11 * amt;
  p.skew = (p.skew || 0) - (7 + 3 * Math.sin(2 * ph)) * amt;
  if (!p.n) { p.n = [mix(-16, 1 - 17 * sn, amt), mix(-23, -36 - 6 * Math.max(0, -sn), amt)]; p.nb = 1; }
  if (!p.F) { p.F = [mix(15.5, 15 + 15 * sn, amt), mix(-23, -36 - 6 * Math.max(0, sn), amt)]; }
  p.head = (p.head || 0) - 6 * amt + 2 * Math.sin(2 * ph) * amt;
  p.hy = (p.hy || 0) + 0.8 * Math.sin(2 * ph + 1) * amt;
  return p;
}
/* one pose turning into another: numbers and hand places are mixed, faces change halfway */
var ZERO = { n: [-16, -23], F: [15.5, -23], ln: [-6, 0, 0], lf: [6, 0, 0], look: [0, 0], f: 1, s: 1, blush: 0.42 };
function blend(a, b, x) {
  var o = {}, i;
  if (x <= 0) { return a; }
  if (x >= 1) { return b; }
  [a, b].forEach(function (q) {
    for (i in q) {
      if (i in o) { continue; }
      var p = a[i] === undefined ? ZERO[i] || 0 : a[i], r = b[i] === undefined ? ZERO[i] || 0 : b[i];
      o[i] = Array.isArray(p) && Array.isArray(r) ? p.map(function (v, j) { return mix(v, r[j], x); }) : typeof p === "number" && typeof r === "number" ?
        mix(p, r, x) : x < 0.5 ? a[i] : b[i];
    }
  });
  return o;
}
var mc = null, wc = {};
/* a width is kept only once the letters it was measured with have arrived */
function ready(f) { var F = document.fonts; try { return !F || !F.check || F.check(f.replace("PX", "20"), "āa"); } catch (e) { return true; } }
function tw(t, px, f) {
  var key = t + f, w = wc[key];
  if (!w) {
    mc = mc || document.createElement("canvas").getContext("2d");
    mc.font = f.replace("PX", "100");
    w = mc.measureText(t).width / 100;
    if (ready(f)) { wc[key] = w; }
  }
  return w * px;
}
function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
/* a name plate in the color of the word's case (<b> marks the ending that changes); o.string: it hangs on a string from what it names */
function Tag(par, text, c, o) {
  o = o || {};
  var px = o.px || 18.5, tx = text.split(/<\/?b>/), me = this, w = tw(tx.join(""), px, "700 PXpx " + SERIF) + 19, h = px * 1.32,
    g = this.root = el("g", {}, par);
  this.w = w;
  this.h = h;
  if (o.string) { el("path", { d: "M0," + n(-h / 2 - o.string) + "V" + n(-h / 2 + 2), stroke: CC[c], "stroke-width": 2, fill: "none" }, g); }
  this.box = el("rect", { x: n(-w / 2), y: n(-h / 2), width: n(w), height: n(h), rx: n(h * 0.34), fill: CC[c], stroke: "#fffaf0", "stroke-width": 1.8 }, g);
  this.t = el("text", { x: 0, y: n(px * 0.32), "text-anchor": "middle", "font-size": px, "font-weight": 700, fill: "#fff", "font-family": SERIF }, g);
  tx.forEach(function (s, i) { var q = el("tspan", i % 2 ? { fill: "#ffeb9c" } : {}, me.t); q.textContent = s; });
}
Tag.prototype.at = function (x, y, s, o, r) {
  this.root.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(r || 0) + ") scale(" + n(s == null ? 1 : Math.max(0.001, s)) + ")");
  this.root.setAttribute("opacity", o == null ? 1 : n(o));
  return this;
};
/* the verb: a brass plate. html may mark a part with <b> (the sign of the tense) */
function Verb(par, html, o) {
  o = o || {};
  var parts = html.split(/<\/?b>/), px = o.px || 24, plain = parts.join(""), w = tw(plain, px, "italic 800 PXpx " + SERIF) + 26, h = px * 1.4,
    g = this.root = el("g", {}, par), t;
  this.w = w;
  el("rect", { x: n(-w / 2), y: n(-h / 2 + 2.5), width: n(w), height: n(h), rx: n(h / 2), fill: "#8a5a16" }, g);
  el("rect", { x: n(-w / 2), y: n(-h / 2), width: n(w), height: n(h), rx: n(h / 2), fill: "#f3c659", stroke: K.C.LINE, "stroke-width": 2 }, g);
  el("path", { d: "M" + n(-w / 2 + h * 0.45) + "," + n(-h / 2 + 4) + "H" + n(w / 2 - h * 0.45), stroke: "#fff3c4", "stroke-width": 2.2, "stroke-linecap":
    "round", fill: "none", opacity: 0.9 }, g);
  t = el("text", { x: 0, y: n(px * 0.31), "text-anchor": "middle", "font-size": px, "font-weight": 800, "font-style": "italic", fill: INK, "font-family":
    SERIF }, g);
  parts.forEach(function (s, i) { var q = el("tspan", i % 2 ? { fill: "#a01722" } : {}, t); q.textContent = s; });
}
Verb.prototype.at = Tag.prototype.at;
/* the plate jumps in at t0, stays, and gives a little kick at each of the times in kicks */
function pop(t, t0, kicks) {
  var s = t < t0 ? 0 : E.el(Math.min(1, (t - t0) / 0.7));
  (kicks || []).forEach(function (q) { if (t > q && t < q + 0.45) { s *= 1 + 0.14 * Math.sin((t - q) / 0.45 * Math.PI); } });
  return s;
}
/* a cloud of arcs round an ellipse */
function puff(rx, ry, m) {
  var d = "", i, a, x, y, px, py, r;
  for (i = 0; i <= m; i++) {
    a = i / m * 2 * Math.PI - Math.PI / 2;
    x = rx * Math.cos(a);
    y = ry * Math.sin(a);
    if (!i) {
      d = "M" + n(x) + "," + n(y);
    } else {
      r = Math.sqrt((x - px) * (x - px) + (y - py) * (y - py)) * 0.56;
      d += "A" + n(r) + "," + n(r) + " 0 0 1 " + n(x) + "," + n(y);
    }
    px = x;
    py = y;
  }
  return d + "Z";
}
var HEART = "M0,5.5C-9.5,-.5 -8,-7 -3.6,-7C-1.6,-7 -.4,-5.8 0,-4.4C.4,-5.8 1.6,-7 3.600,-7C8,-7 9.5,-.5 0,5.5Z",
  SPARK = "M0,-8Q1.4,-1.4 8,0Q1.4,1.4 0,8Q-1.4,1.4 -8,0Q-1.4,-1.4 0,-8Z";
function Bit(par, d, f, st) { this.e = el("path", { d: d, fill: f, stroke: st, "stroke-width": 1.4, "stroke-linejoin": "round" }, par); }
Bit.prototype.at = function (x, y, s, o, r) {
  this.e.style.display = o <= 0 || s <= 0 ? "none" : "";
  this.e.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(r || 0) + ") scale(" + n(s) + ")");
  this.e.setAttribute("opacity", n(o == null ? 1 : o));
};
/* a burst of hearts or sparks from (x, y), beginning at t0 */
function Burst(par, kind, m, spread) {
  this.b = [];
  this.m = m;
  this.sp = spread || 34;
  for (var i = 0; i < m; i++) { this.b.push(kind === "heart" ? new Bit(par, HEART, "#e2584f", K.C.REDD) : new Bit(par, SPARK, K.C.GOLD, K.C.BRASSD)); }
}
Burst.prototype.at = function (t, t0, x, y, up) {
  var me = this;
  this.b.forEach(function (b, i) {
    var d = i * 0.09, v = (t - t0 - d) / 1.15, a = (i / Math.max(1, me.m - 1) - 0.5) * (up ? 1.7 : 6.1), e;
    if (v <= 0 || v >= 1) { b.at(0, 0, 0, 0); return; }
    e = E.out(v);
    b.at(x + Math.sin(a) * me.sp * e, y - Math.cos(a) * me.sp * e - (up ? 16 * v : 0), (0.7 + 0.5 * ((i * 7) % 3) / 2) * Math.min(1, v * 6) * 1.25, v < 0.6 ?
      1 : 1 - (v - 0.6) / 0.4, up ? Math.sin(i + v * 5) * 16 : v * 80);
  });
};
/* small clouds of dust behind running feet */
function Dust(par, m, col) { this.b = []; for (var i = 0; i < m; i++) { this.b.push(el("ellipse", { rx: 7, ry: 4.6, fill: col || "#fff3d2" }, par)); } }
Dust.prototype.at = function (L, x, y, dir, on) {
  var m = this.b.length;
  this.b.forEach(function (b, i) {
    var v = (L * 1.5 + i / m) % 1;
    b.setAttribute("transform", "translate(" + n(x + dir * v * 38) + " " + n(y - v * 9 - (i % 2) * 3) + ") scale(" + n(0.5 + v * 0.9) + ")");
    b.setAttribute("opacity", n(on * (1 - v) * 0.85));
  });
};

/* stages whose screen is gone */
var ALL = [];
function sweep() { ALL = ALL.filter(function (s) { if (!s.box.isConnected) { s.stop(); } return s.box.isConnected; }); }

function Stage(box) {
  var me = this;
  sweep();
  ALL.push(this);
  this.box = box;
  this.svg = el("svg", { "class": "stg", role: "img", focusable: "false" }, box);
  this.svg.setAttribute("aria-label", "");
  this.W = 708;
  this.scene = null;
  this.c = null;
  this.t = 0;
  this.T = 1;
  this.L = 0;
  this.on = false;
  this.seen = true;
  this.hooks = [];
  this.still = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
  this.fit();
  if (!box.clientHeight && root.IntersectionObserver) { this.seen = false; }
  if (root.ResizeObserver) { this.ro = new ResizeObserver(function () { me.fit(); }); this.ro.observe(box); }
  if (root.IntersectionObserver) {
    this.io = new IntersectionObserver(function (x) { me.seen = x[x.length - 1].isIntersecting; if (me.seen) { me.tick(); } });
    this.io.observe(box);
  }
  this.vis = function () { me.last = 0; me.tick(); };
  document.addEventListener("visibilitychange", this.vis);
}
/* the picture is always 250 high; a wide stage shows more of the land to the left and right */
Stage.prototype.fit = function () {
  var h = this.box.clientHeight, r = this.box.clientWidth / Math.max(1, h);
  if (!h) { return; }
  this.W = Math.max(440, Math.min(796, H * r));
  this.svg.setAttribute("viewBox", n(-this.W / 2) + " 0 " + n(this.W) + " " + H);
  this.svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  if (this.old) { this.old.setAttribute("viewBox", this.svg.getAttribute("viewBox")); }
  /* on a much smaller or larger stage the plates are made again, in a size that can be read */
  if (this.scene && this.scene.rule && Math.abs(Math.log(h / this.h)) > 0.16) { r = [this.t, this.tt]; this.load(this.scene, this.v); this.seek(r[0], r[1]); }
  if (!this.on && this.scene) { this.seek(this.t, this.tt); }
};
Stage.prototype.load = function (scene, v) {
  this.svg.textContent = "";
  this.h = this.box.clientHeight || 200;
  if (this.old) { this.box.removeChild(this.old); this.old = null; }
  this.scene = scene;
  this.v = v || 0;
  var c = { v: this.v, stg: this, bg: grp(this.svg), back: grp(this.svg), marks: grp(this.svg), fig: grp(this.svg), front: grp(this.svg), fx: grp(this.svg), tags:
        grp(this.svg), top: grp(this.svg) };
  this.c = c;
  scene.build(c, this.v);
  /* the old photograph: Safari filters only a whole picture, so the past has one of its own, behind the plates */
  if (c.w && c.w.getAttribute("class") === "ph-past") {
    this.old = el("svg", { "class": "stg ph-past", "aria-hidden": "true", focusable: "false", preserveAspectRatio: "xMidYMid slice", viewBox:
        this.svg.getAttribute("viewBox") || "-354 0 708 250" });
    c.w.removeAttribute("class");
    this.old.appendChild(c.w);
    this.box.insertBefore(this.old, this.svg);
  }
  this.T = typeof scene.T === "number" ? scene.T : scene.T[this.v];
  this.tt = 0;
  this.seek(0);
};
/* t stops at the end of the scene; tt runs on, for whatever never stops (running, rolling, waves) */
Stage.prototype.seek = function (t, tt) {
  this.t = t;
  this.tt = tt == null ? t : tt;
  this.scene.frame(this.c, t, this.L, this.tt);
  for (var i = 0; i < this.hooks.length; i++) { this.hooks[i](t, this); }
};
/* wait: seconds in which the figures only breathe, so that the eye arrives first */
Stage.prototype.play = function (t, wait) {
  this.t = this.tt = t || 0;
  this.wait = wait || 0;
  this.last = 0;
  if (this.still) { this.on = false; this.seek(this.T); return; }
  this.on = true;
  this.tick();
};
Stage.prototype.tick = function () {
  var me = this;
  /* the screen it stood on is gone: the clock stops for good */
  if (!this.box.isConnected) { this.stop(); return; }
  if (!this.ro) { this.fit(); }
  if (this.raf || !this.on || document.hidden || !this.scene || !this.seen) { return; }
  this.raf = root.requestAnimationFrame(function (now) {
    var d = me.last ? Math.min(0.05, (now - me.last) / 1000) : 0; me.raf = 0; me.last = now; me.L += d; if (me.wait > 0) { me.wait -= d; d = 0; }
    if (!me.on) { return; }
    /* (a moment that cannot be drawn must not leave the figures half way: then the last picture stands) */
    try { me.seek(Math.min(me.T, me.tt + d), me.tt + d); } catch (e) { me.on = false; if (root.console) { root.console.error(e); } me.seek(me.T); return; }
    me.tick();
  });
};
Stage.prototype.stop = function () {
  this.on = false;
  if (this.ro) { this.ro.disconnect(); }
  if (this.io) { this.io.disconnect(); }
  document.removeEventListener("visibilitychange", this.vis);
};
root.Acts.Stg = { Stage: Stage, E: E, k: k, u: u, mix: mix, pick: pick, alive: alive, walk: walk, run: run, blend: blend, mix3: function (a, b, x) {
  return a.map(function (v, i) { return mix(v, b[i], x); });
}, Tag: Tag, Verb: Verb, pop: pop, puff: puff, Bit: Bit, Burst: Burst, Dust: Dust, HEART: HEART, SPARK: SPARK, tw: tw, esc: esc, CC: CC, GY: GY, SERIF: SERIF };
})(window);
