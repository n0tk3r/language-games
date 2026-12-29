/* Case Detective: a stage that puts a sentence together by itself. Acts.read (words.js) says who does what to whom; here
   people and things take their places and one deed moves them. One rule for every idea of the grammar:
     the endings say who acts and who is acted on; a ribbon ties a thing to its owner (genitive); sum is an equals sign;
     a light follows the subject of a passive verb; what is denied (nōn) stands crossed out in a cloud; the past is an old
     photograph that moves, the future a sketch; cum is hand in hand, the tool of an ablative is in the hand.
     This file has the people (Folk), the things (Item), what hangs in the air (Air) and every deed (Acts.FX, Acts.Bits);
     js/acts/stage.js puts them together to a scene. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Cast || !A.Stg || !A.Sets || !A.Pic || !A.read) { return; }
var K = A.Cast, G = A.Stg, B = A.Sets, X = A.Pic.X, SIGN = A.Pic.SIGN, WHO = K.WHO, el = K.el, grp = K.grp, n = K.n, P = K.P, Sv = K.S, C = K.C, E = G.E,
  k = G.k, u = G.u, mix = G.mix, LINE = C.LINE, GY = 192, PY = 220, FX = {};
function hop(t, t0, h, d) { var v = (t - t0) / (d || 0.5); return v <= 0 || v >= 1 ? 0 : 4 * h * v * (1 - v); }
function mix2(a, b, x) { return [mix(a[0], b[0], x), mix(a[1], b[1], x)]; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
var LEXA = A.Lex.ADJ;

/* ---------- people. One pose for all of a group; everybody has a little time of his own */
function size(w) { return /^(puer|puella|filius|filia|discipul)/.test(w) ? 1.05 : /^(ego|tu|amic|adulesc)/.test(w) ? 1.12 : 1.18; }
function Folk(par, o, z) {
  var me = this, i, m = o.num || 1, w;
  z = z || 1;
  this.folk = true;
  this.o = o;
  this.par = par;
  this.figs = [];
  this.m = m;
  this.p = {};
  this.x = 0;
  this.y = GY;
  this.f = 1;
  this.z = z;
  this.dx = m > 3 ? 33 : m > 2 ? 37 : 44;
  for (i = m - 1; i >= 0; i--) { w = o.who[i % o.who.length]; if (!WHO[w]) { w = "ille"; } this.figs[i] = new K.Figure(w, par); this.figs[i].sz = size(w) * z; }
  this.stern = !!WHO[o.who[0]].stern;
  this.wide = (m - 1) * this.dx + 52 * this.figs[0].sz;
  if (o.who[0] === "quis") {
    this.ask = grp(this.figs[0].head,
      '<text x="1" y="-57" text-anchor="middle" font-size="34" font-weight="800" fill="#fffaf0" font-family="Georgia,serif">?</text>');
  }
  this.seed = me.figs[0].who.length;
}
Folk.prototype.off = function (i) { return (i - (this.m - 1) / 2) * this.dx * this.z * (this.f < 0 ? 1 : -1); };
/* the first of a group stands in front, nearest to what the group does */
Folk.prototype.commit = function (L) {
  var me = this, p = this.p, i, q, j;
  if (this.ask) { this.ask.setAttribute("transform", "scale(" + ((p.f == null ? this.f : p.f) < 0 ? -1 : 1) + " 1)"); }
  for (i = this.m - 1; i >= 0; i--) {
    q = {};
    for (j in p) { q[j] = p[j]; }
    if (p.each) { p.each(q, i, this.figs[i]); }
    q.x = (p.x == null ? this.x : p.x) + this.off(i) + (q.ddx || 0);
    q.y = (p.y == null ? this.y : p.y) - (i % 2 ? 4 : 0) - (q.sky || 0);
    q.f = (p.f == null ? this.f : p.f);
    q.s = this.figs[i].sz * (p.s || 1);
    if (q.look && q.f < 0) { q.look = [q.look[0], q.look[1]]; }
    if (me.stern && !q.brow) { q.brow = 11; if (!p.mouth || p.mouth === "smile") { q.mouth = "flat"; } }
    q.turn = q.turn == null ? 1.5 : q.turn;
    G.alive(q, L, this.seed + i * 1.7);
    this.figs[i].pose(q);
  }
};
Folk.prototype.pt = function (x, y, i) { if (!this.figs[0].q) { this.commit(0); } return this.figs[i || 0].world([x, y]); };
Folk.prototype.handF = function () { this.pt(0, 0); return this.figs[0].handF(); };
Folk.prototype.handN = function () { this.pt(0, 0); return this.figs[0].handN(); };
Folk.prototype.mid = function () { return this.pt(0, -46); };
Folk.prototype.top = function () { var h = this.pt(0, WHO[this.figs[0].who].h.hat ? -108 : -98); return h; };
Folk.prototype.show = function (o) {
  this.figs.forEach(function (f) { f.root.style.display = o <= 0 ? "none" : ""; f.root.style.opacity = o >= 1 ? "" : n(o); });
};
Folk.prototype.walk = function (dist, amt) {
  /* (whoever comes along takes over the same step, so each figure brings its own size) */
  this.p.each = function (q, i, fig) { G.walk(q, Math.abs(dist) + i * 7, amt, fig.sz); };
};

/* ---------- things. o.num of them; z: how large */
function Item(par, o, z) {
  var a = X[o.art] || X.res, m = Math.min(4, o.num || 1), i, g, sp, me = this;
  this.o = o;
  this.a = a;
  this.m = m;
  this.root = grp(par);
  this.fl = o.flag || "a";
  this.z = (z || 1);
  this.sx = 1;
  this.x = 0;
  this.y = 0;
  (o.adj || []).forEach(function (d) {
    var q = LEXA[d[1]];
    if (q === "big") { me.z *= d[2] === 2 ? 1.45 : 1.24; }
    if (q === "huge") { me.z *= 1.45; }
    if (q === "small") { me.z *= 0.7; }
    if (q === "long") { me.sx = 1.35; }
    if (q === "short") { me.sx = 0.72; }
  });
  sp = this.fl === "h" ? Math.min(26, a[1] * 0.62) : a[1] * 0.74;
  if (m > 2) { sp *= 0.86; }
  if (this.fl === "g" && m > 1) { this.z *= m > 2 ? 0.62 : 0.74; }
  if (this.fl === "a" && m > 2) { this.z *= 0.72; }
  for (i = m - 1; i >= 0; i--) {
    /* "multa": several different things */
    g = grp(this.root, i && X[o.art + (i + 1)] ? X[o.art + (i + 1)][0] : a[0]);
    g.setAttribute("transform", "translate(" + n((i - (m - 1) / 2) * sp) + " " +
      (this.fl === "h" ? n(-Math.abs(i % 2) * 7) : o.art === "piscis" ? (i % 2 ? -15 : 12) : 0) + ")");
  }
  this.w = (a[1] + (m - 1) * sp) * this.z * this.sx;
  this.up = a[2] * this.z;
  this.dn = a[3] * this.z;
  this.now = [0, 0, 1];
}
Item.prototype.at = function (x, y, s, r, o) {
  s = s == null ? 1 : s;
  this.now = [x, y, s];
  this.set1 = true;
  this.root.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(r || 0) + ") scale(" + n(Math.max(0.001, s * this.z * this.sx)) + " " +
    n(Math.max(0.001, s * this.z)) + ")");
  this.root.style.display = o === 0 || s <= 0.01 ? "none" : "";
  this.root.setAttribute("opacity", o == null ? 1 : n(o));
  return this;
};
Item.prototype.mid = function () { return [this.now[0], this.now[1] + (this.dn - this.up) / 2 * this.now[2] + (this.fl === "g" ? 0 : 0)]; };
Item.prototype.top = function () { return [this.now[0], this.now[1] - this.up * this.now[2]]; };
Item.prototype.show = function (o) { this.root.style.display = o <= 0 ? "none" : ""; };
/* standing by itself: carried things lie on a block of stone, ideas float */
Item.prototype.stand = function (s, x, pop) {
  var y = (this.fl === "g" ? GY + 6 : this.fl === "h" ? GY - 34 - this.dn : GY - (this.o.art === "piscis" ? 26 : 66) +
      2.6 * Math.sin(s.L * 1.8 + x)) - (this.lift || 0);
  if (this.fl === "h" && !this.block) {
    this.block = grp(s.c.back, P("#e9dcc0", "M-25,0V-30H25V0Z", 2) + P("#f6ecd2", "M-29,-30H29V-37H-29Z", 2) + Sv("M-18,-20H-6M4,-11H16", "#b9a987", 1.6));
  }
  if (this.block) { this.block.setAttribute("transform", "translate(" + n(x) + " " + (GY + 4) + ")"); this.block.style.display = pop > 0.01 ? "" : "none"; }
  this.x = x;
  return this.at(x, y, pop, 0, 1);
};
Item.prototype.unblock = function () { if (this.block) { this.block.style.display = "none"; } };

function make(par, o, z) { return o.kind === "folk" ? new Folk(par, o, z) : new Item(par, o, z); }

/* ---------- signs in the air. Everything is made when it is first asked for */
function Air(s) { this.s = s; this.it = {}; }
Air.prototype.get = function (key, f) { return this.it[key] || (this.it[key] = f()); };
Air.prototype.hide = function (key) { if (this.it[key]) { this.it[key].style.display = "none"; } };
/* small things that travel in an arc from p to q */
Air.prototype.stream = function (key, d, fill, line, m, on, p, q, up) {
  var g = this.s.c.fx, L = this.s.L,
    b = this.get(key, function () { var a = [], i; for (i = 0; i < m; i++) { a.push(new G.Bit(g, d, fill, line)); } return a; });
  b.forEach(function (x, i) {
    var v = (L * 0.55 + i / m) % 1, h = on * Math.min(1, v * 6, (1 - v) * 6);
    x.at(mix(p[0], q[0], v), mix(p[1], q[1], v) - (up == null ? 26 : up) * 4 * v * (1 - v), 1.35, h, 10 * Math.sin(v * 9 + i));
  });
};
Air.prototype.hearts = function (on, p, q, up) { this.stream("hearts", G.HEART, "#e2584f", C.REDD, 4, on, p, q, up); };
Air.prototype.burst = function (key, t0, x, y, kind, up) {
  var g = this.s.c.fx;
  this.get(key, function () { return new G.Burst(g, kind || "spark", 7, 40); }).at(this.s.t, t0, x, y, up == null ? 1 : up);
};
/* rings of sound or light from a point, towards dir (1 right, -1 left) */
Air.prototype.waves = function (key, on, x, y, dir, col) {
  var g = this.s.c.fx, L = this.s.L,
    b = this.get(key, function () {
      var a = [], i;
      for (i = 0; i < 3; i++) { a.push(el("path", { fill: "none", stroke: col || "#b3202a", "stroke-width": 3.2, "stroke-linecap": "round" }, g)); }
      return a;
    });
  b.forEach(function (e, i) {
    var v = (L * 1.1 + i / 3) % 1, r = 8 + v * 26;
    e.setAttribute("d", "M" + n(x + dir * (v * 30)) + "," + n(y - r * 0.6) + "Q" + n(x + dir * (v * 30 + r * 0.55)) + "," + n(y) + " " + n(x + dir * (v * 30)) +
      "," + n(y + r * 0.6));
    e.setAttribute("opacity", n(on * Math.min(1, v * 5) * (1 - v)));
  });
};
/* a dotted line of sight */
Air.prototype.sight = function (on, p, q, col) {
  var g = this.s.c.fx,
    e = this.get("sight", function () {
      return el("path", { fill: "none", stroke: col || "#b3202a", "stroke-width": 3, "stroke-linecap": "round", "stroke-dasharray": "1 8" }, g);
    }),
    a = mix2(p, q, on);
  e.setAttribute("d", "M" + n(p[0]) + "," + n(p[1]) + "L" + n(a[0]) + "," + n(a[1]));
  e.setAttribute("stroke-dashoffset", n(-(this.s.L * 14) % 9));
  e.setAttribute("opacity", on > 0.02 ? 0.85 : 0);
};
/* a speech bubble: words, or a picture */
Air.prototype.say = function (key, on, x, y, dir, what, pic) {
  var g = this.s.c.fx,
    b = this.get(key, function () {
      var o = grp(g), w = pic ? 58 : G.tw(what, 20, "italic 800 PXpx \"Alegreya Variable\",Alegreya,Georgia,serif") + 26, h = pic ? 52 : 34, i;
      o.w = w;
      o.h = h;
      o.innerHTML = '<path data-b="1" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200" stroke-linejoin="round"/>' +
        (pic ? '<g data-p="1"></g>' :
        '<text y="6.500" text-anchor="middle" font-size="20" font-weight="800" font-style="italic" fill="#b3202a" font-family="\'Alegreya Variable\',Alegreya,Georgia,serif">' +
        G.esc(what) + "</text>");
      if (pic) {
        i = o.querySelector("[data-p]");
        i.innerHTML = pic[0];
        var q = Math.min(48 / pic[1], 42 / (pic[2] + pic[3]));
        i.setAttribute("transform", "translate(0 " + n((pic[2] - pic[3]) / 2 * q) + ") scale(" + n(q) + ")");
      }
      return o;
    }),
    w2 = b.w / 2, h2 = b.h / 2, cx = clamp(x + dir * (w2 + 12), -210 + w2, 210 - w2), cy = clamp(y - h2 - 12, 52 + h2, 190),
    tx = clamp(x + dir * 4 - cx, -w2 + 4, w2 - 4), by = h2;
  if (!b.d || b.dd !== dir) {
    b.dd = dir;
    b.firstChild.setAttribute("d", "M" + n(-w2 + 12) + "," + -h2 + "H" + n(w2 - 12) + "Q" + n(w2) + "," + -h2 + " " + n(w2) + "," + n(-h2 + 12) + "V" +
      n(h2 - 12) + "Q" + n(w2) + "," + h2 + " " + n(w2 - 12) + "," + h2 + (dir < 0 ? "H" + n(w2 - 14) + "L" + n(w2 - 6) + "," + n(by + 13) + "L" + n(w2 - 28) +
      "," + h2 : "H" + n(-w2 + 28) + "L" + n(-w2 + 6) + "," + n(by + 13) + "L" + n(-w2 + 14) + "," + h2) + "H" + n(-w2 + 12) + "Q" + n(-w2) + "," + h2 + " " +
      n(-w2) + "," + n(h2 - 12) + "V" + n(-h2 + 12) + "Q" + n(-w2) + "," + -h2 + " " + n(-w2 + 12) + "," + -h2 + "Z");
  }
  b.style.display = on > 0.01 ? "" : "none";
  b.setAttribute("transform", "translate(" + n(cx) + " " + n(cy) + ") scale(" + n(Math.max(0.001, on)) + ")");
  return [cx, cy, w2, h2, tx];
};
/* a cloud of thought with a picture in it */
Air.prototype.think = function (key, on, x, y, dir, pic, more) {
  if (this.s.pass && key !== "read") { return [x, y]; }
  var g = this.s.c.fx, z = this.s.cloud ? 1.42 : 1,
    b = this.get(key, function () {
      var o = grp(g), q = pic ? Math.min(66 / pic[1], 50 / (pic[2] + pic[3])) : 1;
      o.innerHTML = '<circle data-d="1" r="4.500" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.700"/><circle data-d="2" r="7" fill="#fffaf0" stroke="' +
        LINE + '" stroke-width="1.900"/><g data-c="1"><path d="' + G.puff(46, 33, 11) + '" fill="#fffaf0" stroke="' + LINE +
        '" stroke-width="2"/><g transform="translate(0 ' + n(pic ? (pic[2] - pic[3]) / 2 * q : 0) + ") scale(" + n(q) + ')">' + (pic ? pic[0] : "") + "</g>" +
        (more || "") + "</g>";
      return o;
    }),
    cx = clamp(x + dir * (z > 1 ? 88 : 58), -150, 150), cy = z > 1 ? 104 : clamp(y - 34, 88, 150), d = b.querySelectorAll("[data-d]");
  b.style.display = on > 0.01 ? "" : "none";
  b.lastChild.setAttribute("transform", "translate(" + n(cx) + " " + n(cy + 1.6 * Math.sin(this.s.L * 1.7)) + ") scale(" + n(Math.max(0.001, on * z)) + ")");
  d[0].setAttribute("cx", n(mix(x, cx, 0.1)));
  d[0].setAttribute("cy", n(mix(y, cy, 0.1) - 4));
  d[1].setAttribute("cx", n(mix(x, cx, z > 1 ? 0.2 : 0.3)));
  d[1].setAttribute("cy", n(mix(y, cy, 0.3) - 6));
  this.s.cloudAt = [cx, cy, on];
  return [cx, cy];
};
/* a picture anywhere */
Air.prototype.pic = function (key, html, x, y, sc, o, r, par) {
  var g = par || this.s.c.fx, b = this.get(key, function () { return grp(g, html); });
  b.style.display = o === 0 || sc <= 0.01 ? "none" : "";
  b.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(r || 0) + ") scale(" + n(Math.max(0.001, sc)) + ")");
  b.setAttribute("opacity", o == null ? 1 : n(o));
  return b;
};
Air.prototype.sweat = function (on, x, y) {
  var L = this.s.L, i, v;
  for (i = 0; i < 2; i++) {
    v = (L * 1.3 + i / 2) % 1;
    this.pic("sw" + i, '<path d="M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z" fill="#8fd0e6" stroke="' + LINE + '" stroke-width="1.400"/>', x + (i ? 24 : -24) +
      (i ? 9 : -9) * v, y - 12 * v + 22 * v * v, 1, on * (1 - v), i ? 24 : -24);
  }
};
/* a road of dust */
Air.prototype.dust = function (on, x, y, dir) {
  var g = this.s.c.marks;
  this.get("dust", function () { return new G.Dust(g, 5, "#f3dfb0"); }).at(this.s.L, x, y, dir, on);
};

/* ---------- the deeds. s.q: seconds since the verb; s.A who does it, s.B whom or what it touches, s.D who receives. Every deed sets poses and
   the places of the things; the actor may be a thing or an idea too (the danger frightens the boy). */
var POINT = [38, -52], UP = [22, -77], HEART = [13, -45], SHOUT = [17, -57];
function w(s, a, b, e) { return u(s.q, a, b, e); }
/* an idea or a thing that acts: it leaps towards the other one and sends out rings */
function force(s, col) {
  var a = s.A, dir = s.B && s.B.x < a.x ? -1 : 1, v = w(s, -0.15, 0.35, E.back), y;
  a.stand(s, a.x, s.in(a));
  y = a.now;
  a.at(y[0] + dir * 26 * v, y[1] - hop(s.t, s.V - 0.15, 14), y[2] * (1 + 0.1 * v + 0.03 * Math.sin(s.L * 6) * v), 4 * Math.sin(s.L * 5) * v);
  if (a.block && v > 0.02) { a.block.style.display = "none"; }
  s.air.waves("force", v, a.now[0] + dir * (a.w / 2 + 4), a.mid()[1], dir, col || "#d98a2b");
}
function other(s) { var b = s.B; if (b && !b.folk && !b.set) { b.stand(s, b.x, s.in(b)); } }
function happy(p, x) { if (x > 0.3) { p.eyes = "happy"; p.mouth = "open"; } p.blush = mix(0.42, 1, x); }
function dance(s, e, t0) { e.p.sky = hop(s.t, t0, 11) + hop(s.t, t0 + 0.6, 8); }
function glad(s, e, a, b) {
  var x = u(s.q, a, b);
  if (e.folk) {
    happy(e.p, x);
    dance(s, e, s.V + a + 0.1);
    s.air.burst("glad", s.V + a + 0.1, e.x, e.top()[1] - 2);
  } else {
    s.air.burst("glad", s.V + a, e.now[0], e.top()[1]);
  }
}
/* what A holds in both hands in front of him */
function inHands(s, e, thing, x, y, sc) {
  var a = e.p, f = e.f, m = e.figs[0], fl = thing.fl, r = (sc || 1); x = x == null ? 24 : x; y = y == null ? -42 : y;
  /* what floats keeps clear of the face */
  if (fl === "a") { x = Math.max(x, 10 + thing.w * 0.4 * r / m.sz); }
  /* (a row of five or more is broad: it is held lower and further out, clear of the face) */
  if (fl === "h" && thing.o && thing.o.num > 4) { x = 14 + thing.w * 0.34; y += 22; r *= 0.86; }
  a.F = [Math.min(x, 30) + 7, y + 2]; a.n = [Math.min(x, 30) - 9, y + 3]; e.commit(s.L); e.done = true;
  var h = e.pt(x, y), k0 = fl === "h" ? 1 : fl === "g" ? 0.55 : 0.8; if (fl === "g") { h[1] += 8; } if (fl === "a") { h[1] -= 13; }
  thing.unblock && thing.unblock(); thing.at(h[0], h[1], k0 * r * s.in(thing), f * 3 * Math.sin(s.L * 1.6)); return m;
}
/* the picture of somebody or something for a cloud or a bubble: as many as there are */
function pic(e) {
  var i, h = "", q, sp;
  if (!e) { return null; }
  if (e.m < 2) { return e.folk ? face(e.o.who[0]) : e.a; }
  if (!e.pic) {
    sp = e.folk ? 36 : e.a[1] * 0.78;
    for (i = e.m - 1; i >= 0; i--) {
      q = e.folk ? face(e.o.who[i % e.o.who.length])[0] : (i && X[e.o.art + (i + 1)] || e.a)[0];
      h += '<g transform="translate(' + n((i - (e.m - 1) / 2) * sp) + " " + (i % 2 ? -4 : 0) + ')">' + q + "</g>";
    }
    q = e.folk ? [0, 62, 62, 45] : e.a;
    e.pic = [h, q[1] + (e.m - 1) * sp, q[2], q[3]];
  }
  return e.pic;
}
/* the head of a figure as a small picture (for clouds and bubbles) */
var FACE = {}, WORK = null;
function face(who) {
  if (!FACE[who]) {
    WORK = WORK || document.createElementNS("http://www.w3.org/2000/svg", "svg");
    var g = grp(WORK), f = new K.Figure(who, g);
    f.pose({ x: 0, y: 0, s: 1, sh: 0, turn: 0 });
    FACE[who] = ['<g transform="translate(0 42)">' + g.innerHTML + "</g>", 62, 60, 45];
    WORK.textContent = "";
  }
  return FACE[who];
}
A.face = face;

/* somebody more, whom no word names: a gray shadow, or the boy in white. He stands behind the others */
function guest(s, who, x, f) {
  var e = s.guest, g;
  if (!e) {
    g = grp(s.c.fig);
    s.c.fig.insertBefore(g, s.c.fig.firstChild);
    e = s.guest = new Folk(g, { who: [who], num: 1, adj: [] });
  }
  e.x = x;
  e.f = f;
  e.p = { mouth: "smile", look: [0.8, 0] };
  return e;
}
/* the victors: a wreath on every head (whoever has a hat or a crown keeps it) */
function laurels(e, v) {
  e.figs.forEach(function (f) {
    if (f.C.h.hat) { return; }
    f.wreath = f.wreath || grp(f.top, K.WREATH);
    f.wreath.style.display = v > 0.02 ? "" : "none";
    f.wreath.setAttribute("transform", "translate(0 " + n(-24 * (1 - v)) + ")");
    f.wreath.setAttribute("opacity", n(clamp(v * 1.5, 0, 1)));
  });
}
/* what the beaten have dropped: a round shield and a sword */
function dropped(s, x, d, t0) {
  var v = w(s, t0, t0 + 0.35, E.in), on = v > 0.02 ? 1 : 0, Ci = A.Pic.Ci;
  s.air.pic("sword", X.gladius[0], x + d * 4, mix(GY - 62, GY - 6, v), 1, on, d * (20 + 60 * v), s.c.front);
  s.air.pic("round", Ci(0, 0, 18, "#c98a3c", 2.2) + Ci(0, 0, 12.5, "#8e4a2a", 1.7) + Ci(0, 0, 4.5, "#f3c659", 1.7), x + d * 6,
    mix(GY - 80, GY - 18, v), 1, on, 0, s.c.front);
}

FX.praise = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), h;
  other(s);
  if (!a.folk) {
    force(s);
  } else {
    a.p.F = mix2([15.5, -23], [21 + 5 * Math.sin(s.L * 13) * v, -60], v);
    a.p.n = mix2([-16, -23], [11 - 5 * Math.sin(s.L * 13) * v, -58], v);
    a.p.mouth = v > 0.4 ? "open" : "smile";
    a.p.eyes = s.q > 1.1 ? "happy" : "open";
    a.p.lean = 3 * v;
    a.commit(s.L);
    a.done = true;
    h = a.pt(16, -72);
    s.air.say("bene", w(s, 0.15, 0.5, E.back), h[0], h[1], a.f, "Bene!");
  }
  if (b) { glad(s, b, 0.55, 0.9); }
} };
FX.blame = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  other(s);
  if (!a.folk) {
    force(s, "#b3202a");
  } else {
    a.p.F = mix2([15.5, -23], [36, -50 + 3 * Math.sin(s.L * 11) * v], v);
    a.p.n = mix2([-16, -23], [-19, -34], v);
    a.p.brow = 18 * v;
    a.p.mouth = v > 0.4 ? "shout" : "flat";
    a.p.lean = 6 * v;
    a.commit(s.L);
    a.done = true;
    h = a.pt(16, -72);
    s.air.say("male", w(s, 0.15, 0.5, E.back), h[0], h[1], a.f, "Male!");
  }
  if (b) { sad(s, b, 0.5); }
} };
function sad(s, b, t0) {
  var v = w(s, t0, t0 + 0.4);
  if (b.folk) {
    b.p.mouth = v > 0.4 ? "frown" : b.p.mouth;
    b.p.head = -7 * v;
    b.p.look = [0.2, 0.8 * v];
    b.p.brow = -14 * v;
    b.p.lean = -3 * v;
    b.p.hy = 1.5 * v;
  }
}
FX.love = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), p, q;
  other(s);
  if (a.folk) {
    a.p.n = mix2([-16, -23], [5, -44], v);
    a.p.F = mix2([15.5, -23], HEART, v);
    happy(a.p, v);
    a.p.mouth = "smile";
    a.p.head = 5 * v * Math.sin(s.L * 1.6);
    a.p.lean = 3 * v;
  } else {
    a.stand(s, a.x, s.in(a));
  }
  if (b) {
    p = a.folk ? [a.x + a.f * 22, GY - 66] : a.mid();
    q = b.folk ? [b.x - 16 * (b.x > a.x ? 1 : -1), GY - 74] : b.mid();
    s.air.hearts(v, p, [q[0] - (b.x > a.x ? 1 : -1) * (b.folk ? 8 : b.w / 2), q[1]], 24);
    if (b.folk) { b.p.blush = mix(0.42, 1, w(s, 0.8, 1.3)); b.p.eyes = s.q > 1.3 ? "happy" : "open"; }
  }
} };
FX.hate = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), h;
  other(s);
  if (a.folk) {
    a.p.n = mix2([-16, -23], [9, -40], v);
    a.p.F = mix2([15.5, -23], [-7, -37], v);
    a.p.brow = 18 * v;
    a.p.mouth = v > 0.4 ? "frown" : "flat";
    a.p.lean = -5 * v;
    a.p.look = [0.9, 0];
    a.commit(s.L);
    a.done = true;
    h = a.pt(18, -82);
    s.air.pic("scowl", X.ira[0], h[0] + a.f * 22, h[1] - 14 + 2 * Math.sin(s.L * 5), 0.85 * w(s, 0.1, 0.5, E.back), 1, 3 * Math.sin(s.L * 16) * v);
  }
  if (b) { sad(s, b, 0.6); }
} };
/* "ē nāve": they stand in the ship, on the water, and the land lies across from them */
function aboard(s) {
  var a = s.A, b = s.B, y = GY + 10 + 3 * Math.sin(s.L * 1.7), r = 2 * Math.sin(s.L * 1.7 + 1), x = a.x = -104, i, d = "M-430,2";
  if (!s.inner) { s.air.pic("sea", B.SET.mare(), 0, 0, 1, 1, 0, s.c.marks); }
  s.from.at(x, y, 1, 0, 0);
  s.air.pic("mast", X.navis[0], x - 6, y, 2, 1, r, s.c.back);
  a.p.y = y - 26;
  a.p.sh = 0;
  s.air.pic("hull", P("#a8713c",
    "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    Sv("M-39,-12H41", "#6f4524", 1.8, 0.8) + Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6), x - 6, y, 2, 1, r, s.c.front);
  for (i = 0; i < 21; i++) { d += "q10,-8 20,0t20,0"; }
  s.air.pic("foam", Sv(d, "#5c9fb1", 7) + Sv(d, "#eaf6f4", 3.2), 4 * Math.sin(s.L * 1.2), y + 5, 1, 1, 0, s.c.front);
  if (b && !b.folk && b.fl === "g") {
    /* (hills behind the beach) */
    if (!s.inner) {
      s.air.pic("coast", P("#8fac7c", "M8,176C22,146 52,148 72,136C96,118 128,118 146,134C168,126 196,132 214,148L240,152V180H8Z", 2) +
        Sv("M58,160C72,150 88,150 98,156M142,150C154,144 170,146 180,154", "#b9cd9d", 3) + Sv("M118,132V118M166,140V124", "#6f4524", 4) +
        P("#7fa650", "M118,96C132,98 132,122 118,122C104,122 104,98 118,96ZM166,104C179,106 179,129 166,129C153,129 153,106 166,104Z", 2), 0, 0, 1, s.in(b), 0,
        s.c.marks);
    }
    b.x = 112;
    b.at(112, GY - 10, s.in(b));
  }
}
FX.see = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), p, q;
  other(s);
  if (a.folk && s.from && !s.from.folk && s.from.o.art === "navis") { aboard(s); }
  if (!a.folk) { force(s); return; }
  a.p.F = mix2([15.5, -23], [20, -76], v);
  a.p.fb = 1;
  a.p.eyes = v > 0.3 ? "wide" : "open";
  a.p.look = [0.9, b && !b.folk ? 0.2 : 0];
  a.p.lean = 5 * v;
  a.p.mouth = v > 0.5 ? "o" : "smile";
  if (s.q > 1.5) { a.p.mouth = "smile"; }
  if (b) {
    p = [a.x + a.f * 30, GY - 70 * a.figs[0].sz];
    q = b.folk ? [b.x - a.f * 30, GY - 68] : [b.mid()[0] - a.f * (b.w / 2 + 6), b.mid()[1]];
    s.air.sight(w(s, 0.1, 0.6), p, q);
    s.air.burst("seen", s.V + 0.6, b.x, b.top()[1]);
  }
} };
FX.hear = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), d;
  other(s);
  if (!a.folk) { force(s); return; }
  d = b ? (b.x > a.x ? 1 : -1) : 1;
  a.p.F = mix2([15.5, -23], [27, -64], v);
  a.p.fb = 1;
  a.p.head = 7 * v;
  a.p.lean = 5 * v;
  a.p.eyes = s.q > 1.4 ? "happy" : "open";
  a.p.look = [0.7, -0.2];
  if (b) {
    if (b.folk) {
      b.p.mouth = Math.sin(s.L * 9) > -0.2 ? "open" : "o";
      b.p.F = [24, -48 - 6 * Math.sin(s.L * 3)];
      s.air.waves("snd", w(s, -0.6, -0.2), b.x - d * 34, GY - 68, -d);
    } else {
      b.at(b.now[0], b.now[1], b.now[2] * (1 + 0.04 * Math.sin(s.L * 9)), 0);
      s.air.waves("snd", w(s, -0.6, -0.2), b.x - d * (b.w / 2 + 6), b.mid()[1], -d);
    }
  }
} };
function dread(s, b, t0, d) {
  var v = w(s, t0, t0 + 0.25), j = Math.sin(s.L * 40) * v;
  b.p.eyes = v > 0.3 ? "wide" : "open";
  b.p.mouth = v > 0.4 ? (Math.sin(s.L * 3) > 0 ? "o" : "wobble") : "smile";
  b.p.n = mix2([-16, -23], [-3, -60], v);
  b.p.F = mix2([15.5, -23], [17, -62], v);
  b.p.brow = -16 * v;
  b.p.browY = 3 * v;
  b.p.lean = -9 * v;
  b.p.ddx = d * 16 * v + j * 0.9;
  b.p.sky = hop(s.t, s.V + t0, 15, 0.45);
  b.p.skew = 4 * v;
  b.p.blush = 0.42 - 0.3 * v;
}
FX.scare = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3, E.back);
  other(s);
  if (!a.folk) {
    force(s, "#b3202a");
  } else {
    a.p.n = mix2([-16, -23], [-14, -76], v);
    a.p.F = mix2([15.5, -23], [27, -74], v);
    a.p.nb = -1;
    a.p.brow = 20 * v;
    a.p.mouth = v > 0.4 ? "shout" : "flat";
    a.p.lean = 9 * v;
    a.p.s = 1 + 0.07 * v;
    s.air.waves("roar", v, a.x + a.f * 40, GY - 70, a.f);
  }
  if (b && b.folk) { dread(s, b, 0.15, b.x > a.x ? 1 : -1); }
} };
FX.fear = { f: function (s) {
  var a = s.A, b = s.B;
  other(s);
  if (!a.folk) { force(s); return; }
  if (!b && s.D && !s.pass) { afraidFor(s, a, s.D); return; }
  if (b && (b.folk ? b.o.who[0] === "nemo" : b.o.none)) { fearless(s, a); return; }
  dread(s, a, 0, b && b.x < a.x ? 1 : -1);
  if (b) {
    if (b.folk) {
      b.p.n = [-20, -36];
      b.p.F = [20, -36];
      b.p.brow = 14;
      b.p.mouth = "flat";
      b.p.s = 1.06;
    } else {
      b.at(b.now[0], b.now[1], b.now[2] * (1 + 0.09 * w(s, 0, 0.3) * (1 + 0.4 * Math.sin(s.L * 6))));
    }
    s.air.waves("fear", w(s, 0, 0.3), b.x + (b.x > a.x ? -1 : 1) * ((b.wide || b.w) / 2 + 6), b.folk ? GY - 70 : b.mid()[1], b.x > a.x ? -1 : 1,
      "#6b4a7a".replace("6b4a7a", "7b181d"));
  }
} };
/* there is nothing and nobody that he fears: he stands there bravely, and the fear is crossed out */
function fearless(s, a) {
  var v = w(s, 0, 0.35), h;
  a.p.F = mix2([15.5, -23], [20, -36], v);
  a.p.n = mix2([-16, -23], [-20, -36], v);
  a.p.nb = v > 0.3 ? -1 : 1;
  a.p.lean = -3 * v;
  a.p.sq = -0.03 * v;
  a.p.brow = 7 * v;
  a.p.mouth = s.q > 0.9 ? "open" : "smile";
  h = a.top();
  if (!s.inner) {
    s.air.think("brave", w(s, 0.15, 0.55, E.back), h[0] + (a.m > 1 ? 8 : 14), h[1] + 2, a.f, X.metus,
      Sv("M-23,-19L23,19M23,-19L-23,19", "#fffaf0", 7.5) + Sv("M-23,-19L23,19M23,-19L-23,19", C.RED, 5));
  }
}
/* "tibi metuō": a storm comes up behind the other one, who knows nothing of it; he sees it and is worried about him */
function afraidFor(s, a, b) {
  var v = w(s, 0, 0.3), g = w(s, 0.7, 1.05), c = w(s, -0.35, 0.5, E.io), d = b.x < a.x ? -1 : 1, x, y, p;
  if (b.folk) {
    b.p.mouth = "smile";
    b.p.eyes = "happy";
    b.p.head = 4 * Math.sin(s.L * 2.4);
  } else {
    b.stand(s, b.x, s.in(b));
  }
  x = b.x + d * mix(130, 54, c);
  y = Math.max(70, b.top()[1] - 24) + 2 * Math.sin(s.L * 2);
  x = clamp(x, s.inner ? -150 : -190, s.inner ? 150 : 190);
  s.air.pic("danger", X.periculum[0], x, y, 1.3 * w(s, -0.35, 0.05) * (1 + 0.04 * Math.sin(s.L * 6)), 1, 3 * Math.sin(s.L * 5), s.c.back);
  a.p.eyes = v > 0.3 ? "wide" : "open";
  a.p.brow = -17 * v;
  a.p.browY = 3 * v;
  a.p.mouth = v > 0.4 ? s.q < 0.8 ? "o" : "wobble" : "smile";
  a.p.look = [1, mix(-0.5 * v, 0, g)];
  a.p.lean = 7 * v;
  a.p.n = mix2([-16, -23], [9, -58], v);
  a.p.F = mix2([15.5, -23], [37, -57], g);
  a.p.sky = hop(s.t, s.V, 10, 0.4);
  a.p.blush = 0.42 - 0.3 * v;
  a.commit(s.L);
  a.done = true;
  p = a.pt(30, -70);
  s.air.sight(w(s, 0.1, 0.55), p, [x - d * 42, y + 6], C.REDD);
  p = a.top();
  s.air.sweat(w(s, 0.5, 0.8), p[0], p[1] + 14);
}
FX.call = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g;
  other(s);
  if (!a.folk) { force(s); if (b && b.folk) { glad(s, b, 0.7, 1); } return; }
  a.p.F = mix2([15.5, -23], SHOUT, v);
  a.p.n = mix2([-16, -23], [2, -56], v);
  a.p.mouth = v > 0.3 ? "shout" : "smile";
  a.p.lean = 6 * v;
  if (s.inner === 2 && a.m > 1) {
    /* two on a page: the sound starts before the first of them, and dark, so that a sketch shows it too */
    g = a.x + a.f * (a.wide / 2 + 14);
    s.span = [a.x - a.wide / 2 - 30, g + 44, 0];
    s.air.waves("snd", v, g, GY - 66, a.f, LINE);
    a.p.eyes = "happy";
  } else {
    s.air.waves("snd", v * (s.q < 2.4 ? 1 : 0.6), a.x + a.f * 36, GY - 66, a.f);
  }
  if (b && b.folk) {
    g = w(s, 0.55, 0.7);
    b.p.f = g < 0.5 ? -b.f : b.f;
    b.p.mouth = s.q > 0.7 ? "open" : "smile";
    var d = w(s, 1, 1.9);
    b.p.x = b.x - (b.x > a.x ? 1 : -1) * 26 * d;
    if (d > 0 && d < 1) { b.walk(26 * d, Math.sin(Math.PI * d)); }
    b.p.F = mix2([15.5, -23], [21, -76 + 4 * Math.sin(s.L * 9)], w(s, 0.7, 1));
  }
} };
FX.warn = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  other(s);
  if (!a.folk) {
    force(s);
  } else {
    a.p.F = mix2([15.5, -23], [21, -78 + 2 * Math.sin(s.L * 8) * v], v);
    a.p.browY = 3 * v;
    a.p.mouth = v > 0.4 ? (Math.sin(s.L * 7) > -0.3 ? "open" : "o") : "flat";
    a.p.lean = 5 * v;
    a.commit(s.L);
    a.done = true;
    h = a.pt(20, -86);
    s.air.say("cave", w(s, 0.1, 0.45, E.back), h[0], h[1] + 4, a.f, "!", X.periculum);
  }
  if (b && b.folk) {
    b.p.eyes = s.q > 0.5 ? "wide" : "open";
    b.p.mouth = s.q > 0.6 ? "o" : "smile";
    b.p.browY = 3 * w(s, 0.5, 0.8);
    b.p.sky = hop(s.t, s.V + 0.5, 6, 0.35);
    b.p.n = mix2([-16, -23], [-2, -46], w(s, 0.5, 0.9));
  }
} };
FX.teach = { set: "ludus", f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), x = 0, y = GY - 78;
  other(s);
  if (!a.folk) {
    force(s);
  } else {
    a.p.F = mix2([15.5, -23], [33, -58 + 4 * Math.sin(s.L * 3) * v], v);
    a.p.mouth = v > 0.3 ? (Math.sin(s.L * 8) > -0.2 ? "open" : "o") : "smile";
    a.p.browY = 2 * v;
    if (!s.nest) { s.air.pic("board", A.Pic.R(-27, -24, 54, 44, "#6b4a30", 3, 2.2) + Sv("M-18,6L-11,-12L-4,6M-15.500,0H-6.500M3,-12V6M3,-12C11,-13 11,-4 3,-3C13,-4 13,6 3,6",
      "#fff6dc", 2.6) + Sv("M-20,20L-25,60M20,20L25,60", "#6f4524", 3.4), x, y + 6, w(s, -0.4, 0, E.back) * 1.05, 1, 0, s.c.back); }
  }
  if (b && b.folk) {
    b.p.look = [0.8, -0.3];
    b.p.F = mix2([15.5, -23], [19, -79], w(s, 0.8, 1.1));
    b.p.eyes = s.q > 0.9 ? "happy" : "wide";
    b.p.mouth = s.q > 0.9 ? "open" : "o";
    s.air.burst("idea", s.V + 0.8, b.x, b.top()[1] - 2);
  }
} };
FX.help = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0.1, 0.6), load, y, go, alone = !b && a.folk;
  other(s);
  if (alone) {
    /* nobody is named who is helped: a shadow, and for "help!" the one who calls for it */
    b = guest(s, /^(tu|quis)/.test(a.o.who[0]) ? "ego" : "umbra", 66, -1);
    a.x = -48 - 22 * (a.m - 1);
    /* (a "who?" is mostly crossed out: a little smaller, so that the cross can be seen) */
    y = a.o.who[0] === "quis" ? 26 : 0;
    s.span = [a.x - a.wide / 2 - 4 - y, 102 + y, 0];
  }
  if (!a.folk) {
    /* an idea or a thing brings help: it comes over and he brightens */
    a.stand(s, a.x, s.in(a));
    go = w(s, 0, 0.7);
    if (b && !b.folk) {
      /* what droops and is dull gets up and shines as soon as the help is there */
      y = w(s, 0.6, 1.1, E.back);
      v = u(s.q, 0.6, 1);
      a.at(mix(a.now[0], b.x - 92, go), mix(a.now[1], GY - 62, go) - 26 * 4 * go * (1 - go), a.now[2], 0);
      s.air.pic("rays", Sv("M0,-41V-53M29,-29L37.500,-37.500M41,0H53M29,29L37.500,37.500M0,41V53M-29,29L-37.500,37.500" +
        "M-41,0H-53M-29,-29L-37.500,-37.500", "#e2a93c", 5), b.x - 14,
        b.fl === "g" ? GY - b.up * 0.6 : GY - 84, 0.6 + 0.6 * v, v, 8 * Math.sin(s.L * 0.9), s.c.back);
      /* (a city or a temple stays on the ground) */
      b.at(b.x - 14 * v, b.fl === "g" ? b.now[1] : mix(b.now[1] + 14, GY - 84, y), b.now[2] * mix(0.84, b.fl === "g" ? 1.08 : 1.18, y), (b.fl === "g" ? 4 : 20) * (1 - y), mix(0.5, 1, v));
      s.air.hearts(v, [a.now[0] + 12, a.now[1] - 26], [b.now[0] - 20, b.now[1] - 22], 14);
      s.air.burst("glad", s.V + 0.8, b.now[0], b.top()[1]);
    } else if (b) {
      y = a.now;
      /* (a statue or a temple comes over on the ground) */
      a.at(mix(y[0], b.x - (b.x > a.x ? 1 : -1) * ((b.folk ? a.fl === "g" ? (b.wide || b.w) / 2 + 8 : 44 : b.w / 2 + 14) + a.w * 0.36), go), a.fl === "g" ? y[1] - hop(s.t, s.V, 10) : mix(y[1], GY - 76, go) - 26 * 4 * go * (1 - go), y[2], 0);
      if (a.block && go > 0) { a.block.style.display = "none"; }
      if (s.q < 0.75) { b.p.mouth = "frown"; b.p.brow = -14; b.p.head = -6; b.p.look = [0.2, 0.6]; } else { glad(s, b, 0.75, 1); }
    }
    return;
  }
  if (!b || !b.folk) {
    a.p.F = mix2([15.5, -23], [30, -52], v);
    a.p.n = mix2([-16, -23], [20, -40], v);
    a.p.lean = 10 * v;
    if (b) { glad(s, b, 0.8, 1.1); s.air.hearts(v * 0.9, [a.x + a.f * 26, GY - 66], [b.x - a.f * (b.w / 2), b.mid()[1]], 16); }
    return;
  }
  /* somebody carries too much; the helper takes hold on the other side */
  go = w(s, 0, 0.6);
  /* (two pairs: the ones in front of them stand nearer to each other) */
  var d = b.x > a.x ? 1 : -1, bx = b.x, nb = !alone && b.m > 1 ? Math.abs(b.off(0)) : 0, na = alone ? 22 * (a.m - 1) : a.m > 1 ? Math.abs(a.off(0)) : 0,
    ax = mix(a.x, bx - d * (96 + na + nb), go), lift = w(s, 0.65, 1);
  a.p.x = ax;
  if (go > 0 && go < 1) { a.walk(ax - a.x, Math.sin(Math.PI * go)); }
  load = [bx - d * (46 + nb), GY - 40 - 17 * lift + (lift < 0.1 ? 1.2 * Math.sin(s.L * 24) : 0)];
  b.p.f = b.f;
  b.p.F = [30, -34 - 13 * lift];
  b.p.n = [20, -28 - 13 * lift];
  b.p.lean = 9 - 5 * lift;
  if (lift < 0.5) { b.p.mouth = "grit"; b.p.brow = 13; b.p.blush = 1; } else { b.p.mouth = "open"; b.p.eyes = "happy"; }
  s.air.sweat(1 - lift, bx, GY - 96);
  if (go > 0.95) { a.p.F = [30, -34 - 13 * lift]; a.p.n = [20, -28 - 13 * lift]; a.p.lean = 6; a.p.mouth = "smile"; if (s.q > 1.3) { a.p.eyes = "happy"; } }
  s.air.pic("load", P("#c79a5e", "M-24,18C-30,2 -22,-14 -8,-15L-4,-21H6L9,-15C22,-13 30,2 24,18C10,22 -10,22 -24,18Z") + Sv("M-9,-14H10", "#7a4a22", 3) +
    Sv("M-15,-3C-17,4 -16,9 -14,13M12,-4C15,3 15,8 13,13", "#8a5a30", 1.6), load[0], load[1], 1, 1);
  s.air.burst("glad", s.V + 1.05, load[0], load[1] - 26);
  if (alone) { b.commit(s.L); }
} };
FX.save = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.05, 0.35), d = b && b.x < a.x ? -1 : 1, bx, by, cx, hit, m;
  other(s);
  if (!b) { return; }
  bx = b.x;
  by = b.folk ? GY - 60 : b.mid()[1];
  hit = w(s, -0.7, 0.3, E.in);
  var back = w(s, 0.3, 1.1, E.out);
  cx = [mix(mix(bx + d * 96, bx + d * 40, hit), bx + d * 150, back), mix(mix(58, by - 40, hit), 40, back)];
  s.air.pic("harm", X.periculum[0], clamp(cx[0], -205, 205), cx[1], 0.95 * u(s.t, s.V - 1, s.V - 0.7), 1 - back, 8 * Math.sin(s.L * 20) * hit * (1 - back));
  s.air.get("dome", function () {
    return el("path", { fill: "#ffe9a0", "fill-opacity": 0.28, stroke: "#e2a93c", "stroke-width": 4, "stroke-linecap": "round" }, s.c.front);
  });
  m = s.air.it.dome;
  var rw = Math.max(44, (b.wide || b.w) / 2 + 14), rh = b.folk ? 128 : Math.max(70, GY - b.top()[1] + 18);
  m.setAttribute("d", "M" + n(bx - rw) + "," + GY + "C" + n(bx - rw) + "," + n(GY - rh * 1.3) + " " + n(bx + rw) + "," + n(GY - rh * 1.3) + " " + n(bx + rw) +
    "," + GY);
  m.setAttribute("opacity", n(v * (0.75 + 0.25 * Math.sin(s.L * 4))));
  s.air.burst("hit", s.V + 0.3, bx + d * 34, by - 40, "spark", 0);
  if (a.folk) {
    a.p.F = mix2([15.5, -23], [31, -62], v);
    a.p.n = mix2([-16, -23], [18, -46], v);
    a.p.lean = 9 * v;
    a.p.x = mix(a.x, bx - d * ((b.wide || b.w) / 2 + 48), w(s, -0.4, 0.2));
    if (v > 0 && s.q < 0.2) { a.walk(a.p.x - a.x, 0.8); }
    a.p.brow = 10 * v * (1 - back);
    a.p.mouth = s.q > 0.9 ? "open" : "grit";
    a.commit(s.L);
    a.done = true;
    m = a.handF();
    s.air.pic("shield", X.virtus[0], m[0], m[1], 0.72 * v, 1, 0, s.c.front);
  } else {
    force(s, "#e2a93c");
  }
  if (b.folk) {
    if (s.q < 0.35 && s.q > -0.8) { b.p.eyes = "wide"; b.p.mouth = "o"; b.p.n = [-3, -56]; b.p.look = [-0.6, -0.8]; }
    if (s.q > 0.6) { happy(b.p, 1); }
  }
} };
FX.guard = FX.save;
FX.give = { pos: [-112, 104], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v, g, p, q, h;
  if (!b) { return; }
  if (!a.folk) {
    force(s);
    if (d && d.folk) {
      v = w(s, 0.1, 0.8);
      p = a.mid();
      q = d.folk ? [d.x - d.f * -26, GY - 58] : d.mid();
      b.at(mix(p[0], q[0], v), mix(p[1], q[1], v) - 80 * v * (1 - v), 0.85 * s.in(b));
      glad(s, d, 0.8, 1.1);
    } else if (d && !d.folk && !s.pass) {
      /* "amīcitia fideī locum dat": it goes over to the other thing */
      v = w(s, 0.1, 0.9);
      d.stand(s, d.x, s.in(d));
      b.at(mix(a.x + 62, d.x - 58, v), GY - 34 - 70 * v * (1 - v), 0.8 * s.in(b));
    } else {
      b.stand(s, b.x, s.in(b));
    }
    return;
  }
  if (b.folk && !d) {
    /* somebody is handed over: pushed away from the one, and the other takes hold of him */
    d = guest(s, a.o.end && /^ill/.test(a.o.who[0]) ? "ego" : "umbra", 96, -1);
    a.x = -76 - 22 * (a.m - 1);
    s.span = [a.x - a.wide / 2 - 4, 130, 0];
    v = w(s, 0, 0.35);
    g = w(s, 0.1, 1);
    p = -30;
    b.p.f = 1;
    b.p.x = mix(p, 40, g);
    if (g > 0 && g < 1) { b.walk(b.p.x - p, Math.sin(Math.PI * g)); }
    b.p.F = [15, -36];
    b.p.n = [5, -34];
    b.p.mouth = "frown";
    b.p.brow = -14;
    b.p.head = 7;
    b.p.look = [0.3, 0.8];
    a.p.F = mix2([15.5, -23], [38, -50], v);
    a.p.n = mix2([-16, -23], [31, -44], v);
    a.p.lean = 8 * v;
    a.p.mouth = "open";
    d.p.F = mix2([15.5, -23], [36, -48], w(s, 0.5, 0.9));
    d.p.n = mix2([-16, -23], [-22, -76], w(s, 0.9, 1.2));
    d.p.nb = -1;
    if (s.q > 0.9) { happy(d.p, 1); }
    d.commit(s.L);
    return;
  }
  if (b.folk) {
    /* somebody is given: led over */
    b.p.x = mix(a.x + 50, d ? (a.x + d.x) / 2 : 40, w(s, 0, 0.9));
    a.p.F = mix2([15.5, -23], POINT, w(s, 0, 0.4));
    if (d) { glad(s, d, 1, 1.3); }
    return;
  }
  g = w(s, 0.55, 0.95);
  v = w(s, 0, 0.5);
  if (!d && s.inner === 2 && a.o.end && (a.m > 1 || /^(ego|tu)/.test(a.o.who[0]))) {
    /* on a page: somebody takes it. What "they" hand over comes to the boy in white */
    d = guest(s, /^ill/.test(a.o.who[0]) ? "ego" : "umbra", 64, -1);
    a.x = -64 - 22 * (a.m - 1);
    s.span = [a.x - a.wide / 2 - 4, 100, 0];
  }
  if (d && d.folk) {
    var mx = (a.x + d.x) / 2, gap = Math.abs(d.x - a.x), step = Math.max(0, gap / 2 - 52), ax = a.x + (d.x > a.x ? 1 : -1) * step * v,
      dx = d.x - (d.x > a.x ? 1 : -1) * step * w(s, 0.1, 0.6);
    a.p.x = ax;
    d.p.x = dx;
    if (v > 0 && v < 1) { a.walk(ax - a.x, Math.sin(Math.PI * v)); d.walk(dx - d.x, Math.sin(Math.PI * v)); }
    a.p.lean = 6 * v * (1 - g);
    d.p.F = mix2([15.5, -23], [32, -40], v);
    d.p.n = mix2([-16, -23], [17, -35], w(s, 0.2, 0.6));
    d.p.mouth = s.q > 0.3 ? "open" : "smile";
    d.commit(s.L);
    d.done = true;
    q = d.pt(28 + Math.max(0, b.w - 40) / 4, -38);
    /* (what is tall is held lower, so that the face stays free) */
    q[1] += b.fl === "h" ? clamp(d.pt(0, -60)[1] + b.up - q[1], 0, 20) : 0;
    inHands(s, a, b, 24 + 7 * v, -44, 1);
    p = b.now;
    a.done = false;
    if (g > 0) { a.p.F = mix2(a.p.F, [18, -26], g); a.p.n = mix2(a.p.n, [-14, -24], g); }
    b.at(mix(p[0], q[0], g), mix(p[1], q[1] - (b.fl === "a" ? 22 : 0), g) - 8 * Math.sin(Math.PI * g), p[2], 0);
    if (s.q > 1) { happy(d.p, 1); d.done = false; s.air.burst("glad", s.V + 1, d.p.x, GY - 128); }
    if (s.q > 1.2) { a.p.eyes = "happy"; }
    if (d === s.guest) { d.commit(s.L); }
    return;
  }
  if (d) {
    d.stand && d.stand(s, d.x, s.in(d));
    g = w(s, 0.3, 1.1);
    inHands(s, a, b, 26, -46);
    p = b.now;
    q = [d.mid()[0], d.top()[1] - 6];
    b.at(mix(p[0], q[0], g), mix(p[1], q[1] - 6, g) - 40 * 4 * g * (1 - g) * 0.5, p[2] * mix(1, 0.8, g));
    glad(s, d, 1.1, 1.4);
    return;
  }
  /* nobody is named who gets it: he holds it out */
  a.p.lean = 7 * v;
  a.p.mouth = v > 0.5 ? "open" : "smile";
  inHands(s, a, b, 24 + 8 * v, -44 - 6 * v);
  s.air.burst("gift", s.V + 0.4, b.now[0], b.top()[1]);
} };
FX.show = { pos: [-112, 104], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.4);
  if (!b) { return; }
  if (d) { b.x = 0; }
  if (!b.folk) { b.stand(s, d ? 4 : b.x, s.in(b)); }
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], POINT, v);
  a.p.mouth = v > 0.4 ? "open" : "smile";
  a.p.lean = 4 * v;
  s.air.burst("show", s.V + 0.3, b.x, b.top()[1]);
  if (d && d.folk) { d.p.eyes = v > 0.4 ? "wide" : "open"; d.p.mouth = v > 0.5 ? "o" : "smile"; d.p.look = [0.8, 0.2]; }
} };
FX.send = { pos: [-120, 112], f: function (s) {
  var a = s.A, b = s.B, d = s.D || (s.to && s.to.folk ? s.to : null), v = w(s, 0.1, 0.45), g = w(s, 0.35, 1.5, E.io), p, q, x;
  if (!b) { return; }
  if (!a.folk) { force(s); other(s); return; }
  if (b.folk || b.fl === "g") {
    a.p.F = mix2([15.5, -23], POINT, v);
    a.p.mouth = v > 0.3 ? "open" : "smile";
    p = -34;
    q = s.to ? s.to.x - (s.to.folk ? 62 : 70) - (b.folk ? b.wide / 2 - 24 : 0) : d ? d.x - 66 : 118;
    q = Math.max(p + 26, q);
    x = mix(p, q, g);
    if (b.folk) { b.p.f = 1; b.p.x = x; if (g > 0 && g < 1) { b.walk(x - p, 1); } } else { b.stand(s, x, s.in(b)); b.x = 112; }
    s.air.dust(g > 0 && g < 1 && b.a !== X.navis ? 0.8 : 0, x - (b.wide || b.w) / 2, GY + 2, -1);
    return;
  }
  a.p.lean = 9 * v * (1 - g);
  inHands(s, a, b, 25 + 6 * v, -44 - 8 * v);
  p = b.now;
  q = d ? (d.folk ? [d.x - 32, GY - 54] : [d.x, d.top()[1] - 10]) : s.to ? [s.to.x - 6, GY - s.to.up - 6] : [128, GY - 104 + 3 * Math.sin(s.L * 2)];
  if (d && !d.folk) { d.stand(s, d.x, s.in(d)); }
  var fly = !d && !s.to;
  if (g > 0) {
    a.p.F = mix2(a.p.F, [28, -72], Math.min(1, g * 4));
    a.done = false;
    b.at(mix(p[0], q[0], g), mix(p[1], q[1], g) - 46 * 4 * g * (1 - g), p[2] * (d ? 1 : 1 - 0.2 * g), 14 * Math.sin(g * 6.3));
    s.air.pic("wing", '<path d="M0,0C-10,-16 -26,-18 -34,-12C-28,-10 -30,-6 -34,-3C-28,-2 -28,3 -31,6C-20,8 -8,6 0,0Z" fill="#fffaf0" stroke="' + LINE +
      '" stroke-width="1.800"/>', b.now[0] - 13, b.now[1] - 6, 0.9 * Math.min(1, g * 5), g < 1 || fly ? 1 : 0,
      (g < 1 ? 22 : 9) * Math.sin(s.L * (g < 1 ? 22 : 7)));
  }
  if (d && d.folk && g > 0.9) { d.p.F = [31, -47]; d.p.n = [18, -42]; glad(s, d, 1.5, 1.8); } else if (d && d.folk) { d.p.look = [0.8, -0.6]; }
} };
FX.have = { pos: [-34, 36], f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.1, 0.35), h;
  if (!b) { return; }
  if (!a.folk) { a.stand(s, a.x, s.in(a)); other(s); s.air.hearts(0, [0, 0], [0, 0]); s.air.sight(v, a.mid(), b.folk ? b.mid() : b.mid(), "#a8721e"); return; }
  if (b.folk) {
    a.p.F = mix2([15.5, -23], [30, -46], v);
    if (s.fear) { dread(s, b, 0.3, 1); a.p.brow = 12 * v; a.p.mouth = "flat"; return; }
    b.p.F = mix2([15.5, -23], [27, -40], v);
    if (v > 0.6) { a.p.eyes = "happy"; b.p.eyes = "happy"; }
    a.p.blush = b.p.blush = mix(0.42, 1, v);
    s.air.burst("own", s.V + 0.3, (a.x + b.x) / 2, GY - 112, "heart");
    return;
  }
  if (b.fl === "g") {
    b.stand(s, b.x, s.in(b));
    a.p.F = mix2([15.5, -23], [34, -44], v);
    a.p.n = mix2([-16, -23], [-18, -35], v);
    a.p.eyes = v > 0.6 ? "happy" : "open";
    s.air.burst("own", s.V + 0.3, b.x, b.top()[1]);
    return;
  }
  a.p.mouth = v > 0.5 ? "open" : "smile";
  a.p.blush = mix(0.42, 0.9, v);
  if (s.at && s.at.a && b.fl === "h") {
    /* at home: the house stands free at the left, and what they have lies low in their arms */
    s.at.x = -132;
    s.at.at(s.at.x, GY - 8, s.in(s.at));
    a.x = 6;
    inHands(s, a, b, 14 + b.w * 0.34, -22 - 3 * v, 0.92);
    s.air.burst("own", s.V + 0.2, b.now[0], b.top()[1]);
    return;
  }
  if (b.o.art === "gloria") { inHands(s, a, b, 36, -26 - 3 * v); } else { inHands(s, a, b, 23, -40 - 4 * v); }
  s.air.burst("own", s.V + 0.2, b.now[0], b.top()[1]);
} };
/* a horse is held by the rein, and looks at the one who holds it */
FX.hold = { pos: FX.have.pos, f: function (s) {
  var a = s.A, b = s.B, h, m, d;
  FX.have.f(s);
  if (!b || b.folk || !a.folk || b.m > 1 || b.o.art !== "equus") { return; }
  b.root.setAttribute("transform", b.root.getAttribute("transform") + " scale(-1 1)");
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  m = [b.now[0] - 37 * b.z * b.now[2], b.now[1] - 49 * b.z * b.now[2]];
  d = "M" + n(h[0]) + "," + n(h[1]) + "Q" + n((h[0] + m[0]) / 2) + "," + n(Math.max(h[1], m[1]) + 12) + " " + n(m[0]) + "," + n(m[1]);
  s.air.pic("rein", "", 0, 0, 1, w(s, 0, 0.3), 0, s.c.front).innerHTML = Sv(d, LINE, 5) + Sv(d, "#d9a25f", 2.6);
} };
FX.take = { f: function (s) {
  var a = s.A, b = s.B, go = w(s, -0.1, 0.55), v = w(s, 0.55, 0.85), d, x, p, q;
  if (!b) { return; }
  if (!a.folk) { force(s); if (b.folk) { dread(s, b, 0.3, 1); } else { other(s); } return; }
  if (s.inner === 2 && b.folk) {
    /* on a page both end up in the middle, the wide cloak too */
    b.x = 40;
    a.x = -84;
    s.span = [-116, 52 + b.wide / 2 + 14, 0];
  }
  d = b.x > a.x ? 1 : -1;
  x = b.x - d * ((b.folk ? b.wide / 2 : b.fl === "g" ? b.w / 2 : 20) + 40);
  a.p.x = mix(a.x, x, go);
  a.p.lean = 8 * Math.sin(Math.PI * go);
  if (go > 0 && go < 1) { a.walk(a.p.x - a.x, 1); }
  if (b.folk) {
    a.p.F = mix2([15.5, -23], [31, -46], v);
    a.p.brow = 12 * v;
    if (s.q > 0.6) { b.p.eyes = "wide"; b.p.mouth = "o"; b.p.lean = -7; b.p.F = [20, -50]; s.air.burst("got", s.V + 0.6, b.x - d * 24, GY - 90, "spark", 0); }
    return;
  }
  if (b.fl === "g") {
    b.stand(s, b.x, s.in(b));
    a.p.F = mix2([15.5, -23], [24, -72], v);
    a.p.mouth = v > 0.4 ? "open" : "smile";
    s.air.pic("flag", A.Pic.FLAG, b.x, b.top()[1] + 4, 1.25 * w(s, 0.7, 1, E.back), 1);
    s.air.burst("got", s.V + 0.9, b.x, b.top()[1] - 24);
    return;
  }
  b.stand(s, b.x, s.in(b));
  if (v > 0) {
    p = b.now;
    a.p.mouth = "open";
    q = a;
    inHands(s, a, b, 25, -42 - 14 * v);
    q = b.now;
    b.at(mix(p[0], q[0], v), mix(p[1], q[1], v), q[2]);
    s.air.burst("got", s.V + 0.85, b.now[0], b.top()[1]);
  }
} };
FX.find = { f: function (s) {
  var a = s.A, b = s.B, look = u(s.t, 0.3, 0.7) * (1 - w(s, -0.1, 0.1)), v = w(s, 0, 0.3, E.back), sc;
  if (!a.folk) { force(s); other(s); return; }
  a.p.F = look > 0 ? mix2([15.5, -23], [20, -76], look) : mix2([15.5, -23], POINT, w(s, 0, 0.3));
  a.p.look = [Math.sin(s.L * 3) * look + 0.8 * (1 - look), 0];
  a.p.head = 6 * Math.sin(s.L * 3) * look;
  if (s.q > 0) { a.p.eyes = s.q < 0.9 ? "wide" : "happy"; a.p.mouth = "open"; a.p.sky = hop(s.t, s.V, 10, 0.4); }
  if (!b) { return; }
  if (b.folk) {
    b.show(s.q > -0.02 ? 1 : 0);
    b.p.s = Math.max(0.05, s.q > 0 ? v : 0.05);
    b.p.mouth = "open";
  } else {
    b.stand(s, b.x, Math.max(0, Math.min(1.1, v)));
    if (b.block) { b.block.style.display = ""; }
  }
  s.air.pic("bush", B.bush(0, 0, b.folk ? 2.4 : 1.7, "#7fa650", 1, "#c1272d"), b.x + 78 * w(s, -0.1, 0.35), GY + 6, 1, 1 - w(s, 0.5, 0.8), 0, s.c.front);
  s.air.burst("found", s.V + 0.15, b.x, b.folk ? GY - 118 : b.top()[1]);
} };
FX.seek = { cloud: true, f: function (s) {
  /* (he walks to and fro, and the cloud hangs where his face never comes; an owner at the right needs room too) */
  var a = s.A, b = s.B, v = w(s, -0.2, 0.2), far = s.inner ? 16 : s.own && s.own.some(function (o) { return o.e === s.Bv && !o.back; }) ? 20 : 32,
    x = far * Math.sin((s.tt - s.V) * 1.1) * v, dir = Math.cos((s.tt - s.V) * 1.1) >= 0 ? 1 : -1, h;
  if (!a.folk) { return; }
  a.p.x = a.x + x;
  a.p.f = v > 0.1 ? dir : a.f;
  a.p.F = mix2([15.5, -23], [20, -76], v);
  a.p.look = [0.9 * Math.sin(s.L * 4), 0];
  a.p.head = 5 * Math.sin(s.L * 4) * v;
  a.p.mouth = "flat";
  a.walk(x, v * 0.9);
  h = [a.p.x, GY - 104 * a.figs[0].sz];
  if (b) { s.air.think("wish", w(s, 0, 0.35, E.back), a.x + Math.abs(a.off(0)) + 29 * a.figs[0].sz + far - 10, h[1], 1, pic(b)); }
} };
/* "litterīs studet": not a letter but literature. A box of scrolls stands there, and everybody bends over a scroll of his own */
function bookish(s, d) {
  var a = s.A, v = w(s, -0.15, 0.25, E.back), x = d === s.D ? d.x : a.x + a.wide / 2 + 92;
  if (d.unblock) { d.unblock(); }
  /* (what is wished for hangs in a cloud otherwise: its place and its name plate are at the box) */
  if (s.cloud) { s.cloudAt = [x, GY - 40, 1]; } else { d.at(x, GY - 24, 1, 0, 0); }
  s.span = [x - 54, x + 54, 80];
  s.air.pic("libri", X.libri[0], x, GY + 3, 1.08 * s.in(d), 1, 0, s.c.back);
  a.p.n = mix2([-16, -23], [13, -31], v);
  a.p.F = mix2([15.5, -23], [31, -32], v);
  a.p.nr = 0;
  a.p.lean = 7 * v;
  a.p.head = 9 * v;
  a.p.look = v > 0.3 ? [0.35 + 0.5 * Math.sin(s.L * 3.2), 0.85] : [0.8, 0];
  a.p.browY = 2 * v;
  a.p.blush = mix(0.42, 0.9, v);
  a.p.mouth = s.q > 1 ? "open" : "smile";
  a.book = a.book || a.figs.map(function (f) { return new K.Thing("", f.armN.hold0, X.liber[0]); });
  a.book.forEach(function (g) { g.at(10, 2, 3 * Math.sin(s.L * 1.6), Math.max(0.01, 0.9 * v), v > 0.02 ? 1 : 0); });
  a.commit(s.L);
  a.done = true;
}
FX.long = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), h;
  if (!a.folk) { return; }
  h = b || s.D;
  if (h && !h.folk && h.o.cs === "dat" && /^litterae?$/.test(h.o.lem)) { bookish(s, h); return; }
  a.p.n = mix2([-16, -23], [8, -50], v);
  a.p.F = mix2([15.5, -23], [14, -52], v);
  a.p.look = [0.5, -0.9 * v];
  a.p.head = -5 * v;
  a.p.eyes = "open";
  a.p.blush = mix(0.42, 1, v);
  a.commit(s.L);
  a.done = true;
  h = a.top();
  if (b) {
    s.air.think("wish", w(s, 0, 0.35, E.back), h[0] + 6, h[1] - 2, 1, pic(b), '<path d="' + G.HEART +
      '" transform="translate(36 -22) scale(1.7)" fill="#e2584f" stroke="' + C.REDD + '" stroke-width="1"/>' +
      /* "mālō": the other thing is wanted less */
      (s.more ? '<path d="' + G.HEART + '" transform="translate(53 -6) scale(.900)" fill="#d9d3c4" stroke="' + LINE + '" stroke-width="1.800"/>' : ""));
  }
} };
FX.await = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h, tap = Math.max(0, Math.sin(s.L * 9)) * v;
  if (!a.folk) { return; }
  a.p.n = mix2([-16, -23], [-19, -35], v);
  a.p.F = mix2([15.5, -23], [19, -35], v);
  a.p.nb = -1;
  a.p.lf = [8, 0, -16 * tap];
  a.p.look = [0.9, 0];
  a.p.mouth = v > 0.3 ? "flat" : "smile";
  a.commit(s.L);
  a.done = true;
  h = a.top();
  if (b) { s.air.think("wish", w(s, 0, 0.35, E.back), h[0] + 4, h[1], 1, pic(b)); }
  s.air.pic("sand", X.tempus[0], a.x + (s.pass ? a.wide / 2 + 22 : 126), GY - 26, 1 * w(s, 0.2, 0.6, E.back), 1, s.q > 0.6 ?
    180 * Math.floor(((s.tt - s.V) % 6) / 3) +
    180 * u((s.tt - s.V) % 3, 2.6, 3) : 0);
} };
/* writing and reading: a big sheet on a stand, and the lines appear on it */
FX.write = { set: "ludus", pos: [-58, 44], f: function (s) {
  /* (beside the cloud of what it is for there is only room for a tablet in the hand) */
  var a = s.A, b = s.B, v = w(s, -0.1, 0.25), g = u(s.q, 0.2, 1.9, E.lin), i, l, y, d = s.D, h, N = 4, t, k = s.nest && !b ? 0.5 : 1;
  if (!a.folk) { force(s); other(s); return; }
  if (b) { if (b.folk) { b.show(0); } else { b.at(0, 0, 0.001, 0, 0); b.unblock(); } }
  var e = s.air.get("sheet", function () {
      var o = grp(k < 1 ? s.c.front : s.c.back, (k < 1 ? "" : Sv("M-26,40L-32,96M26,40L32,96M0,40V92", "#6f4524", 4)) + P("#a8713c", "M-38,-48H38V42H-38Z") +
          P("#f9eecd", "M-32,-42H32V36H-32Z", 1.6));
      o.ln = [];
      for (i = 0; i < N; i++) { o.ln.push(el("path", { fill: "none", stroke: C.REDD, "stroke-width": 2.6, "stroke-linecap": "round" }, o)); }
      if (b && b.a !== X.verbum) {
        o.ic = grp(o, b.folk ? pic(b)[0] : b.a[0]);
        var z = pic(b), q = Math.min(26 / z[1], 22 / (z[2] + z[3]));
        o.ic.setAttribute("transform", "translate(0 " + n(-27 + (z[2] - z[3]) / 2 * q) + ") scale(" + n(q) + ")");
      }
      return o;
    }),
    sx = k < 1 ? a.x + 44 : (b ? b.x : 44) + 4, sy = GY - (k < 1 ? 48 : 88);
  e.setAttribute("transform", "translate(" + sx + " " + sy + ")" + (k < 1 ? " scale(" + k + ")" : ""));
  b && (b.now = [sx, sy + 20, 1]);
  for (i = 0; i < N; i++) {
    l = clamp(g * N - i, 0, 1);
    y = -9 + i * 12;
    t = "M-25," + y;
    for (var x = 0; x < 50 * l * (i === N - 1 ? 0.6 : 1); x += 5) { t += "q2.500," + (x % 10 ? 4 : -4) + " 5,0"; }
    e.ln[i].setAttribute("d", l > 0 ? t : "");
  }
  i = Math.min(N - 1, Math.floor(g * N));
  l = clamp(g * N - i, 0, 1);
  h = [sx + (-25 + 50 * l) * k, sy + (-9 + i * 12) * k];
  if (g >= 1) { h = [sx - 8 * k, sy + 20 * k]; }
  if (k < 1) { a.p.n = [15, -30]; }
  a.p.F = mix2([15.5, -23], [(h[0] - 8 - a.x) / a.figs[0].sz * 0.72 + 6, (h[1] + 8 - GY) / a.figs[0].sz], v);
  a.p.lean = 5 * v;
  a.p.look = [0.9, 0.2];
  a.p.mouth = "smile";
  a.commit(s.L);
  a.done = true;
  if (s.inner) { s.span = [a.x - a.wide / 2 - 8, sx + 42, 140]; }
  h = a.handF();
  s.air.pic("quill", P("#fffaf0", "M0,0C4,-10 12,-22 24,-28C24,-16 14,-6 3,-1Z", 1.7) + Sv("M0,0L18,-22", "#b9a987", 1.4), h[0], h[1], 1.1, v, 0, s.c.front);
  if (g >= 1) { a.p.eyes = "happy"; }
  if (d && d.folk) { d.p.look = [0.8, -0.1]; if (s.q > 1.9) { happy(d.p, 1); } }
} };
FX.read = { pos: [-10, 60], f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.1, 0.3), h, k, L = s.L;
  if (!a.folk) { force(s); other(s); return; }
  a.p.look = [Math.sin(L * 3.4) * v, 0.75 * v];
  a.p.head = 4 * v;
  a.p.mouth = s.D || s.C ? (Math.sin(L * 8) > 0 ? "open" : "smile") : s.q > 1.2 ? "o" : "smile";
  a.p.browY = 2 * v;
  var t = b && b.o.art !== "fabula" && (b.fl === "h" || b.o.art === "verbum") ? b : null;
  if (b && !t) { if (b.folk) { b.show(0); } else { b.at(0, 0, 0.001, 0, 0); } }
  if (t) {
    /* (two books on a page: lower and farther out, below the face) */
    inHands(s, a, t, s.inner && t.m > 1 ? 32 : 24, (s.inner ? t.m > 1 ? -26 : -38 : -46) - 2 * v, s.inner && t.m > 1 ? 0.95 : 1.1);
  } else {
    /* (in a group lower, so that no chin is behind it) */
    h = s.inner ? 9 : a.m > 1 ? 15 : 0;
    a.p.F = [31, -44 + h];
    a.p.n = [15, -43 + h];
    a.commit(L);
    a.done = true;
    h = a.pt(24, -46 + h);
    s.air.pic("scroll", X.liber[0], h[0], h[1], 1.1, 1, 0, s.c.front);
  }
  /* a poem read aloud to somebody goes over to them as music */
  if (t && b.o.art === "carmen" && s.D && s.D.folk && !s.nest && !s.denied) {
    s.air.stream("notes", "M-2.600,3.500A3.300,2.500 0 1 0 1,2V-9L7,-11V-6L2.500,-4.500V3.500Z", C.REDD, "none", 4, w(s, 0.1, 0.5), [t.now[0] + a.f * 30, GY - 74], [s.D.x - a.f * 40, GY - 82], 12);
    s.D.p.eyes = s.q > 0.8 ? "happy" : "open";
    return;
  }
  /* (a cloud inside a cloud or beside a large one would hide the face) */
  if (s.nest || s.denied || s.inner && (t || !b)) { return; }
  h = a.top();
  /* (not over the face of the one who owns the book) */
  k = a.f > 0 && !(s.own || []).some(function (o) { return o.w && o.w.folk; });
  s.air.think("read", w(s, 0.5, 0.9, E.back), k ? Math.max(h[0], a.pt(0, -72)[0] + 31 * a.figs[0].sz - 4) : h[0], h[1], a.f, !t && b ? pic(b) : X.fabula, "");
  if (s.D && s.D.folk) { s.D.p.eyes = s.q > 0.8 ? "happy" : "open"; }
} };
/* (a poem sounds like music, names that are announced do not) */
FX.recite = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), h;
  if (!a.folk) { force(s); other(s); return; }
  a.p.mouth = v > 0.3 ? (Math.sin(s.L * 7) > -0.3 ? "open" : "o") : "smile";
  a.p.head = 4 * Math.sin(s.L * 1.8) * v;
  a.p.eyes = "open";
  a.p.look = [0.7, -0.2];
  a.p.F = mix2([15.5, -23], [30, -64 + 5 * Math.sin(s.L * 2.2)], v);
  a.p.n = mix2([-16, -23], [10, -41], v);
  a.commit(s.L);
  a.done = true;
  h = a.handN();
  if (b && b.fl === "h") {
    b.unblock();
    b.at(h[0], h[1] - 6, 0.85 * s.in(b));
  } else {
    if (b) { b.at(0, 0, 0.001, 0, 0); }
    s.air.pic("scroll", X.liber[0], h[0], h[1] - 6, 0.85, 1, 0, s.c.front);
  }
  h = a.pt(22, -66);
  if (b && b.o.lem === "nōmen") {
    s.air.stream("notes", "M-2,-7Q5,0 -2,7", "none", C.REDD, 4, v, h, [h[0] + a.f * 90, h[1] - 6], 0);
  } else { s.air.stream("notes", "M-2.600,3.500A3.300,2.500 0 1 0 1,2V-9L7,-11V-6L2.500,-4.500V3.500Z", C.REDD, "none", 4, v, h, [h[0] + a.f * 110, h[1] - 14], 12); }
  if (s.D && s.D.folk && s.q > 0.7) { s.D.p.eyes = "happy"; }
} };
FX.say = { f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.3), h;
  if (!a.folk) { force(s); other(s); return; }
  a.p.F = mix2([15.5, -23], [30, -54 + 4 * Math.sin(s.L * 4)], v);
  a.p.mouth = v > 0.3 ? (Math.sin(s.L * 9) > -0.2 ? "open" : "o") : "smile";
  a.p.lean = 3 * v;
  if (b && !b.folk && b.o.art === "culpa") {
    /* her own fault: she is sorry */
    a.p.brow = -16 * v;
    a.p.mouth = v > 0.4 ? Math.sin(s.L * 9) > 0.2 ? "o" : "wobble" : "flat";
    a.p.look = [0.3, 0.7 * v];
    a.p.head = 7 * v;
    a.p.F = mix2([15.5, -23], [13, -45], v);
  }
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -72);
  if (b) {
    b.unblock && b.unblock();
    if (!b.folk) { b.at(0, 0, 0.001, 0, 0); } else { b.show(0); }
    h = s.air.say("talk", w(s, 0.1, 0.5, E.back), h[0], h[1] + 4, a.f, "", pic(b));
    /* (the hand of "haec" stands beside the bubble, and a sign comes with it) */
    b.now = [h[0], h[1], b.folk ? 1 : w(s, 0.1, 0.5) > 0.15 ? Math.min(1, 40 / b.w) : 0];
  } else {
    s.air.waves("snd", v, h[0] + 16, h[1] + 16, a.f);
  }
  if (d && d.folk) {
    d.p.F = mix2([15.5, -23], [26, -64], w(s, 0.3, 0.6));
    d.p.head = 5 * w(s, 0.3, 0.6);
    if (s.q > 1.1) { d.p.eyes = "happy"; d.p.mouth = "open"; }
  }
} };
FX.tell = FX.say;
FX.ask = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  other(s);
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [27, -48], v);
  a.p.n = mix2([-16, -23], [-22, -44], v);
  a.p.nb = -1;
  a.p.browY = 4 * v;
  a.p.head = 7 * v;
  a.p.mouth = v > 0.3 ? "o" : "smile";
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -72);
  s.air.say("ask", w(s, 0.1, 0.45, E.back), h[0], h[1], a.f, "?");
  if (b && b.folk) { b.p.F = mix2([15.5, -23], [6, -48], w(s, 0.6, 0.9)); b.p.look = [0.2, -0.8]; }
} };
FX.learn = { set: "ludus", f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, 0.3, 1.1), h, y;
  if (!a.folk) { return; }
  a.p.look = [0.8, -0.3];
  a.p.eyes = s.q > 1.2 ? "happy" : v > 0.3 ? "wide" : "open";
  a.p.mouth = s.q > 1.1 ? "open" : "o";
  a.p.F = mix2([15.5, -23], s.q > 1.1 ? UP : [12, -52], v);
  a.commit(s.L);
  a.done = true;
  h = a.top();
  if (b) {
    if (b.folk) { return; }
    b.stand(s, b.x, s.in(b));
    s.air.get("gho", function () { return grp(s.c.fx, b.a[0]); }).setAttribute("transform", "translate(" + n(mix(b.mid()[0], h[0], g)) + " " +
      n(mix(b.mid()[1], h[1] + 6, g) - 36 * 4 * g * (1 - g)) + ") scale(" + n(mix(0.9, 0.3, g)) + ")");
    s.air.it.gho.style.display = g > 0.01 && g < 0.99 ? "" : "none";
  }
  s.air.pic("bulb", SIGN.sapiens, h[0] + 30, h[1] + 2, 1.3 * w(s, 1.05, 1.35, E.back), 1);
  s.air.burst("got", s.V + 1.1, h[0], h[1]);
} };
FX.know = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  if (!a.folk) { return; }
  if (s.neg) {
    a.p.F = mix2([15.5, -23], [9, -54], v);
    a.p.mouth = "flat";
    a.p.browY = 3 * v;
    a.p.look = [0.6, -0.8 * v];
    a.p.head = -5 * v;
  } else {
    a.p.F = mix2([15.5, -23], [20, -78], v);
    a.p.eyes = s.q > 0.5 ? "happy" : "open";
    a.p.mouth = v > 0.5 ? "open" : "smile";
  }
  a.commit(s.L);
  a.done = true;
  h = a.top();
  /* "vēritās scītur": the truth is in the light, and whoever knows it nods */
  if (s.pass) { if (!s.neg) { s.air.pic("known", SIGN.salvus, h[0] + a.f * 30, h[1] + 2, 1.15 * w(s, 0.1, 0.45, E.back)); } return; }
  s.air.think("know", w(s, 0, 0.35, E.back), h[0] + 8, h[1], a.f, b ? pic(b) : X.liber, s.neg ? "" : '<g transform="translate(33 20) scale(1.050)">' +
    SIGN.salvus + "</g>");
} };
FX.think = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [9, -54], v);
  a.p.n = mix2([-16, -23], [6, -36], v);
  a.p.look = [0.5, -0.9 * v];
  a.p.head = -5 * v;
  a.p.mouth = "flat";
  a.commit(s.L);
  a.done = true;
  h = a.top();
  var dots = "";
  /* (as strokes, so that a sketch in blue has them too) */
  if (!b) { dots = Sv("M-16,0H-15.9M0,0H0.1M16,0H16.1", "#8a5a34", 10); }
  s.air.think("think", w(s, 0, 0.35, E.back), h[0] + 6, h[1], a.f, b ? pic(b) : null, dots);
} };
/* "trēs annōs", "duōs diēs": one after the other passes, and the line under them grows with it */
function lasting(s, b) {
  var m = b.m, i, k = b.root.childNodes, x, r, g = w(s, 0.3, 0.6 + 0.5 * m, E.io), d;
  if (s.at && s.at.a) { b.x = Math.max(b.x, 200 - b.w / 2); b.lift = 16; }
  b.stand(s, b.x, s.in(b));
  b.at(b.now[0], b.now[1], b.now[2]);
  for (i = 0; i < k.length && m > 1; i++) {
    /* (the last child is the first of the row) */
    d = k[i].at0 = k[i].at0 || /translate\((\S+)/.exec(k[i].getAttribute("transform"))[1];
    r = m - 1 - i;
    k[i].setAttribute("transform", "translate(" + d + " " + n(-hop(s.q, 0.3 + 0.5 * r, 13, 0.5) / b.z) + ")");
  }
  x = b.w / 2 - 4;
  r = b.now[1] + b.dn + 9;
  d = "M" + n(-x) + ",0H" + n(-x + 2 * x * g);
  s.air.pic("lasts", '<path fill="none" stroke="' + LINE + '" stroke-width="7" stroke-linecap="round"/><path fill="none" stroke="' + C.REDD +
    '" stroke-width="3.600" stroke-linecap="round"/><path fill="none" stroke="' + LINE + '" stroke-width="3.400" stroke-linecap="round"/>', b.x, r, 1,
    g > 0.01 ? 1 : 0);
  h3(s.air.it.lasts.childNodes, d, "M" + n(-x) + ",-6V6" + (g > 0.98 ? "M" + n(x) + ",-6V6" : ""));
}
function h3(k, d, e) { k[0].setAttribute("d", d); k[1].setAttribute("d", d); k[2].setAttribute("d", e); }
/* staying: the sun goes over, and they are still there */
FX.stay = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), g = ((s.tt - s.V) / 3.2), h, time = s.B && !s.B.folk && /^(annus|dies)$/.test(s.B.o.art);
  if (time) { lasting(s, s.B); } else { other(s); }
  if (!a.folk) {
    a.stand(s, a.x, s.in(a));
  } else {
    a.p.n = mix2([-16, -23], [-18, -34], v);
    a.p.F = mix2([15.5, -23], [18, -34], v);
    a.p.nb = -1;
    a.p.mouth = "smile";
  }
  g = clamp(g, 0, 1);
  h = Math.PI * (1 - g);
  /* (where days and years are told, one more sun would be one day too many) */
  if (!time) { s.air.pic("sunway", X.dies[0], a.x + (s.inner === 2 ? 72 : 98) * Math.cos(h), GY - 66 - (s.at && s.at.a && s.at.x > 120 ? 62 * g : 0) - 64 * Math.sin(h), 0.72 * v, 1, s.L * 14, s.c.back); }
  if (s.wall) { return; }
  s.air.pic("pegs", Sv("M-34,2L-40,12M34,2L40,12M-20,4L-22,15M20,4L22,15", "#7b181d", 3.4), a.x, GY + 1, w(s, 0.1, 0.4, E.back), 0.9, 0, s.c.marks);
} };
FX.stand = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), gate = s.at && s.at.a && s.at.o.art === "porta" && a.folk;
  other(s);
  if (gate) {
    /* before the gate: the gate is behind them, and they stand nearer to us */
    s.at.at(0, GY - 14, 1.24 * s.in(s.at));
    a.x = a.m > 1 ? 0 : 12;
    a.p.y = GY + 5;
    /* (two or more: the door is seen between them) */
    if (a.m > 1) { a.p.each = function (q, i) { q.ddx = a.off(i) * (a.m === 2 ? 1.1 : 0.7); }; }
  }
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  a.p.sky = hop(s.t, s.V, 6, 0.35);
  a.p.n = mix2([-16, -23], [-17, -21], v);
  a.p.F = mix2([15.5, -23], [17, -21], v);
  a.p.ln = [-7, 0, 0];
  a.p.lf = [7, 0, 0];
  if (s.sea && !s.deck) {
    a.p.y = GY + 14;
    a.p.sh = 0;
    s.air.pic("wade", '<path d="M-90,30V4Q-79,-6 -68,4T-46,4T-24,4T-2,4T20,4T42,4T64,4T90,4V30Z" fill="#74b3c4"/>' +
      Sv("M-90,4Q-79,-6 -68,4T-46,4T-24,4T-2,4T20,4T42,4T64,4T90,4", "#eaf6f4", 3), a.x + 3 * Math.sin(s.L * 1.6), GY - 6, 0.86, 1, 0, s.c.front);
    return;
  }
  if (s.wall) { return; }
  s.air.pic("pegs", Sv("M-34,2L-40,12M34,2L40,12M-20,4L-22,15M20,4L22,15", "#7b181d", 3.4), a.x, GY + 1, w(s, 0.1, 0.4, E.back), 0.9, 0, s.c.marks);
} };
FX.live = { f: function (s) {
  var a = s.A, v = w(s, 0, 1.1);
  if (!a.folk) { a.stand(s, a.x, s.in(a)); } else { a.p.F = mix2([15.5, -23], [30, -44], w(s, 0, 0.3)); if (s.q > 0.6) { happy(a.p, 1); } }
  if (!s.at && s.A.folk) { s.air.pic("home", X.casa[0], a.x - 88, GY - 2, 1.05, 1, 0, s.c.back); }
  if (s.sea || s.wall) { return; }
  s.air.pic("tree", X.silva[0].split("</g><g").length ? Sv("M0,0V-26", "#6f4524", 7) +
    P("#7fa650", "M0,-78C24,-76 34,-54 24,-36C14,-24 -14,-24 -24,-36C-34,-54 -24,-76 0,-78Z") + A.Pic.Ci(-9, -52, 4, "#c1272d", 1.4) +
    A.Pic.Ci(9, -60, 4, "#c1272d", 1.4) + A.Pic.Ci(8, -40, 4, "#c1272d", 1.4) : "", a.x + 66, GY + 2, 0.3 + 0.7 * v, 1, 1.6 * Math.sin(s.L * 1.4), s.c.back);
} };
/* coming and going. Whoever comes with them walks beside them */
/* "eō" is no coming: into the gate, out of the gate, or away and no more is said. (s.play: the whole sentence, see build in stage.js) */
function goes(s) {
  var q = s.play, m;
  if (!q || !s.A.folk || s.nest || !/^(eō|peregrīnor)$/.test(q.V.lem)) { return ""; }
  m = q.m;
  return s.to ? (m.to && m.to.prep === "in" ? "goin" : "to") : s.from ? (m.from && /^(ē|ex)$/.test(m.from.prep) ? "goout" : "") : "go";
}
FX.come = { set: "via", pos: [0, 100], walk: true, f: function (s) {
  var way = goes(s);
  if (FX[way]) { FX[way].f(s); return; }
  /* (inside a bubble towards the one who speaks) */
  var a = s.A, back = s.inner === true && !s.from && !s.to && a.folk, x0 = back ? 262 : s.from ? s.from.x + 20 : -262, x1 = a.x,
    g = u(s.t, s.go, s.V + 0.9, E.sine), foe = a.folk && /^(hostis|fur)/.exec(a.o.who[0]), x, h;
  if (s.to) {
    /* (whoever comes to somebody stops before he covers him, a group too) */
    x1 = s.to.x - (!s.to.folk ? 62 : a.folk ? Math.max(66, (s.to.wide + a.wide) / 2 + (s.to.m + a.m > 2 ? 12 : 5)) : 66) - (foe && s.to.folk ? 26 : 0);
    if (way === "to" && !s.to.folk) { x1 -= (a.m - 1) * a.dx / 2; }
  }
  x = mix(x0, x1, g);
  if (!a.folk) { a.stand(s, a.x, 1); a.at(x, a.now[1], 1); return; }
  if (back) { a.p.f = a.f = -1; }
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - x0, Math.min(1, g * 8, (1 - g) * 8)); }
  a.p.mouth = "open";
  if (g >= 1) { a.p.F = [21, -76 + 5 * Math.sin(s.L * 9)]; a.p.eyes = "happy"; }
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x + (back ? 14 : -14), GY + 2, back ? 1 : -1);
  if (s.to && s.to.folk && g > 0.6) { s.to.p.F = [21, -74 + 4 * Math.sin(s.L * 8)]; s.to.p.eyes = "happy"; }
  if (!foe) { return; }
  /* an enemy does not greet, he comes with his sword; a thief comes on tiptoe */
  a.p.eyes = "open";
  a.p.brow = 14;
  if (s.to && s.to.folk) { delete s.to.p.F; s.to.p.eyes = "wide"; s.to.p.mouth = "o"; }
  if (foe[0] === "fur") {
    a.p.mouth = "flat";
    a.p.F = [12, -58];
    a.p.look = [Math.sin(s.L * 2.2) > 0 ? 0.95 : -0.95, 0];
    a.p.lean = 6;
    return;
  }
  a.p.mouth = "shout";
  a.p.F = [27, -68 + 3 * Math.sin(s.L * 6)];
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("blade", X.gladius[0], h[0] + a.f * 4, h[1] - 14, 0.95, 1, a.f * (14 + 5 * Math.sin(s.L * 6)), s.c.front);
} };
FX.leave = { set: "via", pos: [-60, -150], walk: true, f: function (s) {
  var a = s.A, q = s.play, page = s.inner === 2 && !s.to && !s.from, x0 = page ? -74 : a.x, g = w(s, 0.1, 1.7),
    x = mix(x0 - (s.nest ? 24 : 0), s.nest ? x0 + 8 : s.to ? s.to.x - 58 : page ? 74 : 150, g);
  /* "ex urbe proficīscitur": out of the open gate */
  if (q && q.V.lem === "proficīscor" && a.folk && s.from && !s.to && !s.nest && q.m.from && /^(ē|ex)$/.test(q.m.from.prep)) { FX.goout.f(s); return; }
  other(s);
  /* (the whole way fits on a page of the book, so that he stands at its edge in the end) */
  if (page) { q = (a.wide || a.w) / 2 + 4; s.span = [x0 - q, 74 + q, 0]; }
  if (!a.folk) { a.stand(s, a.x, 1); a.at(x, a.now[1], 1 - 0.3 * g); return; }
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - x0, 1); }
  a.p.n = [-22, -74 + 5 * Math.sin(s.L * 9)];
  a.p.nb = -1;
  a.p.look = [-0.8 * (1 - g), 0];
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - 14, GY + 2, -1);
} };
FX.leave2 = { pos: [30, -112], f: function (s) {
  var a = s.A, b = s.B, g = w(s, 0.1, 1.5), x = mix(a.x, 150, g);
  if (b && !b.folk) { b.stand(s, b.x, s.in(b)); }
  if (!a.folk) { return; }
  a.f = 1;
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - a.x, 1); }
  a.p.mouth = "flat";
  if (b && b.folk) {
    b.f = 1;
    b.p.F = mix2([15.5, -23], [34, -56], w(s, 0.3, 0.7));
    b.p.mouth = s.q > 0.4 ? "frown" : "smile";
    b.p.brow = -14 * w(s, 0.3, 0.7);
  }
  s.air.pic("tear", '<path d="M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z" fill="#8fd0e6" stroke="' + LINE + '" stroke-width="1.400"/>', b ? b.x + 14 : 0, GY - 70 +
    20 * ((s.L * 0.8) % 1), 1, b && b.folk && s.q > 0.8 ? 1 - (s.L * 0.8) % 1 : 0);
} };
/* a horse at full speed: the front legs reach out while the hind legs push off, then all four come together. The first two lines
   of its drawing are the legs, the third is the tail */
function gallop(e, ph, v) {
  var d = "", o, x, t = Math.sin(ph * 0.5);
  [[-20, -1, 0], [-11, -1, 0.7], [12, 1, 0.5], [20, 1, 0]].forEach(function (q) {
    o = 0.5 + 0.5 * Math.sin(ph - q[2]);
    x = q[0];
    d += "M" + n(x) + ",-26L" + n(x + v * q[1] * mix(q[1] > 0 ? 9 : 2, 12, o)) + "," + n(mix(-14, mix(-15, -19, o), v)) + "L" +
      n(x + v * q[1] * mix(q[1] > 0 ? -1 : -7, 25, o)) + "," + n(mix(-2, mix(-5, -8, o), v));
  });
  [].forEach.call(e.root.childNodes, function (g) {
    var p = g.querySelectorAll("path");
    p[0].setAttribute("d", d);
    p[1].setAttribute("d", d);
    p[2].setAttribute("d", v > 0.5 ? "M-26,-38C-36,-46 -46," + n(-42 + 5 * t) + " -56," + n(-40 - 6 * t) : "M-26,-38C-36,-36 -36,-22 -33,-16");
  });
}
FX.run = { set: "via", walk: true, f: function (s) {
  var a = s.A, v = u(s.t, s.go, s.go + 0.2), x = mix(s.nest ? -262 : -150, s.nest ? a.x : s.to ? s.to.x - 70 : 60, u(s.t, s.go, s.V + 1.5, E.sine)), on = 1;
  if (!a.folk) {
    a.stand(s, x, 1);
    if (/^equus/.test(a.o.art)) {
      gallop(a, s.tt * 11, v);
      a.at(x, a.now[1] - (5 + 4 * Math.sin(s.tt * 11)) * v, 1, 4 * Math.cos(s.tt * 11) * v);
    } else {
      a.at(x, a.now[1] - 4 * Math.abs(Math.sin(s.L * 9)), 1);
    }
    s.air.dust(1, x - a.w / 2, GY + 4, -1);
    s.air.pic("speed", Sv("M0,0H-30M-6,-18H-40M-2,-36H-28", "#fffaf0", 3), x - a.w / 2 - 6, GY - 24, 1, 0.9 * v); return; }
  a.p.x = x;
  a.p.each = function (q, i) { q.n = q.F = undefined; delete q.n; delete q.F; G.run(q, s.tt * 12 + i * 1.6, v * on); };
  a.p.mouth = "open";
  s.air.dust(v, x - 20, GY + 2, -1);
  s.air.pic("speed", Sv("M0,0H-30M-6,-18H-40M-2,-36H-28", "#fffaf0", 3), x - 40, GY - 28, 1, 0.8 * v);
} };
FX.flee = { set: "via", pos: [-28, -142], f: function (s) {
  var a = s.A, b = s.B || s.from, v = w(s, -0.1, 0.15), x = mix(s.nest ? -262 : a.x, s.nest ? a.x : 118, w(s, -0.1, 1.5));
  if (b && !b.folk && !b.set) {
    b.stand(s, b.x, s.in(b));
    b.at(b.now[0] + 14 * w(s, 0, 0.4), b.now[1], b.now[2] * (1 + 0.06 * Math.sin(s.L * 7)));
    s.air.waves("fear", v, b.x + b.w / 2 + 14, b.mid()[1], 1, "#7b181d");
  }
  if (b && b.folk) { b.f = 1; b.p.brow = 14; b.p.F = [32, -56]; b.p.mouth = "shout"; }
  if (!a.folk) { a.stand(s, x, 1); return; }
  a.f = 1;
  a.p.x = x;
  a.p.each = function (q, i) { delete q.n; delete q.F; G.run(q, s.tt * 13 + i * 1.6, v); };
  a.p.eyes = "wide";
  a.p.mouth = v > 0.5 ? "shout" : "o";
  a.p.look = [-0.9, 0];
  a.p.brow = -14;
  s.air.dust(v, x - 20, GY + 2, -1);
  s.air.sweat(v, x, GY - 100);
} };
FX.stray = { set: "via", f: function (s) {
  var a = s.A, v = w(s, -0.2, 0.2), th = (s.tt - s.V + 0.2) * 0.9, x = 78 * Math.sin(th) * v, h, d = Math.cos(th) >= 0 ? 1 : -1;
  if (!a.folk) { return; }
  a.p.x = a.x + x;
  a.p.y = GY - 6 * v * Math.sin(th * 2);
  a.p.f = v > 0.1 ? d : 1;
  a.walk(x * 1.2, v);
  a.p.look = [Math.sin(s.L * 3), -0.2];
  a.p.mouth = v > 0.4 ? "wobble" : "smile";
  a.p.brow = -12 * v;
  a.p.F = mix2([15.5, -23], [17, -64], v);
  a.commit(s.L);
  a.done = true;
  h = a.top();
  s.air.say("lost", w(s, 0.1, 0.5, E.back), h[0], h[1] + 4, 1, "?");
  s.air.pic("path", Sv("M-150,8C-110,-14 -70,26 -30,6S50,-16 80,8S130,20 156,2", "#7b181d", 3.2).replace("/>", ' stroke-dasharray="2 9"/>'), a.x, GY + 6, 1,
    0.75 * v, 0, s.c.marks);
} };
FX.sail = { set: "mare", f: function (s) {
  if (!s.A.folk && s.A.o.art === "navis") { sails(s, s.A); return; }
  var a = s.A, g = u(s.t, s.go, s.V + 2, E.sine), x = mix(s.from ? 0 : -60, s.to ? 4 : 44, g), y = GY + 6 + 3 * Math.sin(s.L * 1.7),
    r = 2 * Math.sin(s.L * 1.7 + 1);
  s.air.pic("mast", X.navis[0], x, y, 1.85, 1, r, s.c.back);
  if (a.folk) { a.p.x = x + 10; a.p.y = y - 20; a.p.sh = 0; a.p.F = [24, -72]; a.p.eyes = s.q > 0.8 ? "happy" : "open"; a.p.mouth = "open"; }
  s.air.pic("hull", P("#a8713c",
    "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    Sv("M-39,-12H41", "#6f4524", 1.8, 0.8) + Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6), x, y, 1.85, 1, r, s.c.front);
  /* (the others, who do not sail, stand on the shore) */
  s.own.forEach(function (o) { if (o.k === "A" && !o.back && o.w.folk) { s.air.pic("shore", P("#e8d3a0", "M-400,-14C-300,-20 -60,-22 0,-16C22,-13 34,-4 26,6C10,18 -60,22 -400,24Z", 2) + Sv("M-90,6H-74M-46,-4H-34M-20,8H-8", "#c9ad72", 2), o.w.x + (o.w.wide || 60) / 2, GY - 10, 1, 1, 0, s.c.marks); } });
  if (s.ship) { s.ship.x = x + 12; s.ship.now = [x - 74, y - 84, 1]; }
  s.air.pic("foam", Sv("M-90,0Q-70,-9 -50,0T-10,0T30,0T70,0T100,0", "#fff", 4), x + 6 * Math.sin(s.L * 2), y + 4, 1, 0.9, 0, s.c.front);
} };
/* the ship itself sails: one ship on the water */
function sails(s, a) {
  var g = u(s.t, s.go, s.V + 2, E.sine), x = mix(-40, s.to ? 4 : 30, g), y = GY - 6 + 3 * Math.sin(s.L * 1.7);
  a.stand(s, x, s.in(a));
  a.at(x, y, 1.5 * s.in(a), 2 * Math.sin(s.L * 1.7 + 1));
  a.x = x;
  s.air.pic("foam", Sv("M-90,0Q-70,-9 -50,0T-10,0T30,0T70,0T100,0", "#fff", 4), x + 6 * Math.sin(s.L * 2), y + 4, 0.8, 0.9 * s.in(a), 0, s.c.front);
}
function sweep(s, a, v) {
  var k = Math.sin(s.tt * 3.4), h;
  a.p.lean = 5 * v + 3 * k * v;
  a.p.F = mix2([15.5, -23], [29 + 5 * k, -41], v);
  a.p.n = mix2([-16, -23], [15 + 3 * k, -30], v);
  a.p.mouth = "smile";
  a.p.look = [0.6, 0.6];
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("broom", Sv("M-7,-26L4,17", LINE, 6) + Sv("M-7,-26L4,17", "#a8713c", 3.4) + P("#e3bd62", "M-2,16L10,13L24,36C14,42 4,43 -5,43Z", 1.9) +
    Sv("M3,23L5,40M8,21L15,38", "#a87f2c", 1.4) + Sv("M-1,20L11,16", "#a34a2a", 3.2), h[0], h[1], 0.96 * v, 1, -13 * k, s.c.front);
  s.air.pic("dust", '<circle cx="0" cy="-4" r="4" fill="#d9bf8f" opacity=".8"/><circle cx="10" cy="-9" r="3" fill="#d9bf8f" opacity=".7"/><circle cx="19" cy="-4" r="2.200" fill="#d9bf8f" opacity=".6"/>',
    h[0] + 40 + 6 * k, GY - 2, k > 0.2 ? v * k : 0, 0.9);
  if (s.inner) { s.span = [a.x - a.wide / 2 - 14, a.x + 80, 146]; }
}
FX.work = { f: function (s) {
  var a = s.A, v = u(s.t, 0.2, 0.6), ph = (s.tt * 0.85) % 1, dn = ph < 0.55 ? E.io(ph / 0.55) : ph < 0.68 ? 1 - E.in((ph - 0.55) / 0.13) : 0;
  if (!a.folk) { force(s); return; }
  /* (in the cottage there is no field to dig: a broom) */
  if (s.play && s.play.m.at && s.play.m.at.lem === "@casa") { sweep(s, a, v); return; }
  a.p.lean = mix(12, -4, dn) * v;
  a.p.F = mix2([19, -36], [mix(31, 19, dn), mix(-34, -66, dn)], v);
  a.p.n = mix2([-15, -24], [mix(19, 5, dn), mix(-27, -52, dn)], v);
  a.p.fr = mix(84, -6, dn);
  a.p.mouth = dn > 0.5 ? "grit" : "o";
  a.p.blush = 0.9;
  a.p.brow = 6;
  if (!a.hoes) { a.hoes = a.figs.map(function (f) { return new K.Thing("hoe", f.armF.hold1); }); }
  a.hoes.forEach(function (h) { h.at(0, 0, 0, 1, 1); });
  /* (the hoe reaches far to the front, and high up) */
  if (s.inner) { s.span = [a.x - a.wide / 2 - 14, a.x + Math.max(108, Math.abs(a.off(0)) + 101), 146]; }
  s.air.sweat(w(s, 0, 0.3), a.x, GY - 108);
  s.air.pic("soil", P("#8a5a34", "M-44,4C-40,-8 -20,-14 0,-13C22,-14 40,-8 44,4Z") + Sv("M-22,-4H-14M8,-6H16", "#5f3b20", 2.2), a.x + 62, GY + 3, 0.95, 1, 0,
    s.c.back);
  if (ph > 0.66 && ph < 0.95) {
    s.air.pic("clod", '<circle cx="-8" cy="-4" r="4" fill="#8a5a34" stroke="' + LINE +
      '" stroke-width="1.400"/><circle cx="8" cy="-8" r="3" fill="#8a5a34" stroke="' + LINE + '" stroke-width="1.400"/>', a.x + 60,
      GY - 10 - 90 * (ph - 0.66) * (1 - (ph - 0.66) * 3), 1, 1 - (ph - 0.66) * 3);
  } else {
    s.air.pic("clod", "", 0, 0, 0, 0);
  }
} };
FX.dine = { f: function (s) {
  var a = s.A, v = u(s.t, 0.2, 0.5), ph = (s.L * 0.7) % 1, up = Math.sin(Math.PI * clamp(ph * 1.6, 0, 1)), h;
  if (!a.folk) { return; }
  a.p.y = GY - 10;
  a.p.F = mix2([22, -36], [12, -57], up * v);
  a.p.n = [-12, -36];
  a.p.mouth = up > 0.8 ? "o" : "smile";
  a.p.eyes = s.q > 0.7 ? "happy" : "open";
  a.p.blush = 0.9;
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("bite", X.fructus[0], h[0] + 2, h[1] - 8, 0.5, 1, 0, s.c.front);
  s.air.pic("table", X.cena[0], a.x, GY + 14, Math.max(1.45, a.wide / 74), 1, 0, s.c.front);
} };
FX.laugh = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.25), h;
  other(s);
  if (!a.folk) { return; }
  a.p.each = function (q, i) { q.bob = v * 2.4 * Math.abs(Math.sin(s.L * 11 + i)); };
  happy(a.p, v);
  a.p.head = -8 * v;
  a.p.lean = -4 * v;
  a.p.n = mix2([-16, -23], [4, -36], v);
  a.p.F = mix2([15.5, -23], [12, -34], v);
  a.commit(s.L);
  a.done = true;
  h = a.top();
  /* (with several: not across the face of the one behind) */
  (a.m > 1 ? [1] : [-1, 1]).forEach(function (d) {
    s.air.pic("ha" + d, Sv("M0,0L" + d * 11 + ",-9M" + d * 3 + ",12L" + d * 16 + ",9M" + d * -5 + ",-9L" + d * 1 + ",-21", "#b3202a", 3.4), h[0] + d * 34,
      h[1] + 16, v * (1 + 0.12 * Math.sin(s.L * 22)), v);
  });
} };
FX.rejoice = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.25);
  other(s);
  if (!a.folk) { force(s); return; }
  happy(a.p, v);
  a.p.each = function (q, i) { q.sky = v * (a.m > 2 ? 5 : 15) * Math.abs(Math.sin(s.L * 4.6 + i * 0.8)); };
  a.p.F = mix2([15.5, -23], [23, -77], v);
  a.p.n = mix2([-16, -23], [-23, -77], v);
  a.p.nb = -1;
  s.air.burst("joy", s.V + 0.15, a.x, GY - 128);
  s.air.burst("joy2", s.V + 1.1, a.x, GY - 128);
} };
FX.delight = { f: function (s) {
  /* (with "placet" the one who is pleased is a dative) */
  var a = s.A, b = s.B || s.D, v = w(s, 0, 0.3), g = w(s, 0.4, 0.7), p, q, t;
  if (a.folk) { a.p.F = mix2([15.5, -23], [30, -58], v); a.p.mouth = v > 0.4 ? "open" : "smile"; } else { force(s, "#e2584f"); }
  /* (his face, whose words they are, stays free) */
  if (!a.folk && !s.inner && a.x < 0 && (s.own || []).some(function (z) { return z.e === a && z.w && z.w.folk; })) { a.at(a.now[0] + 18 * (1 - v), a.now[1], a.now[2]); }
  if (!b) { return; }
  if (b.folk) {
    p = a.folk ? [a.x + a.f * 30, GY - 70] : [a.now[0], a.mid()[1]];
    /* (the hearts end beside a group, not on the face of the first) */
    q = [b.x - (b.x > a.x ? 1 : -1) * (b.m > 1 ? b.wide / 2 + 5 : 26), GY - 80];
    happy(b.p, g);
    b.p.each = function (z, i) { z.sky = w(s, 0.4, 0.6) * 8 * Math.abs(Math.sin(s.L * 4.4 + i)); };
    if (b.o.who[0] === "nemo") {
      /* nobody: the joy is dotted too, there is no real heart */
      b.p.n = mix2([-16, -23], [-31, -69], g);
      b.p.F = mix2([15.5, -23], [31, -69], g);
      b.p.nb = g > 0.3 ? -1 : 1;
      s.air.pic("noheart", '<path d="' + G.HEART + '" fill="#fffaf0" fill-opacity=".6" stroke="' + C.REDD +
        '" stroke-width="1.100" stroke-dasharray="1.800 1.500"/>', b.x, b.top()[1] - 16, 2.5 * g * (1 + 0.06 * Math.sin(s.L * 5)), 1);
      return;
    }
    s.air.hearts(v, p, q, 18);
    b.p.n = mix2([-16, -23], [4, -44], g);
    b.p.F = mix2([15.5, -23], HEART, g);
  } else {
    b.stand(s, b.x, s.in(b));
    if (!a.folk && b.fl === "a") {
      /* a heart or a mind is moved: it leaps up and beats */
      g = w(s, 0.1, 0.4);
      t = Math.pow(Math.abs(Math.sin(s.L * 3)), 6);
      p = b.now;
      b.at(p[0], p[1] - g * (9 + 13 * Math.abs(Math.sin(s.L * 3 + 0.9))), p[2] * (1 + g * (0.1 + 0.16 * t)), 7 * Math.sin(s.L * 3) * g);
      q = b.w / 2 + 9;
      s.air.pic("beat", Sv("M-" + n(q) + ",-17Q-" + n(q + 9) + ",0 -" + n(q) + ",17M" + n(q) + ",-17Q" + n(q + 9) + ",0 " + n(q) + ",17M-" + n(q + 11) +
        ",-25Q-" + n(q + 25) + ",0 -" + n(q + 11) + ",25M" + n(q + 11) + ",-25Q" + n(q + 25) + ",0 " + n(q + 11) + ",25", "#b3202a", 3.2), b.now[0], b.mid()[1],
        g * (1 + 0.1 * t), 0.9);
      s.air.pic("leapt", Sv("M-17,-9V5M0,-6V12M17,-9V5", "#b3202a", 3), b.now[0], GY - 28, g, 0.8);
    }
  }
} };
FX.move = FX.delight;
FX.well = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), f = 3 * Math.sin(s.L * 5) * v;
  if (!a.folk) { a.stand(s, a.x, s.in(a)); s.air.burst("joy", s.V + 0.2, a.x, a.top()[1]); return; }
  a.p.F = mix2([15.5, -23], [27, -72 + f], v);
  a.p.fb = -1;
  a.p.n = mix2([-16, -23], [-27, -72 + f], v);
  a.p.nb = 1;
  a.p.mouth = v > 0.4 ? "open" : "smile";
  a.p.eyes = s.q > 0.8 ? "happy" : "open";
  a.p.blush = 0.9;
  s.air.burst("joy", s.V + 0.2, a.x, GY - 126);
} };
FX.greet = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3);
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [23, -76 + 5 * Math.sin(s.L * 9)], v);
  a.p.mouth = "open";
  a.p.eyes = v > 0.5 ? "happy" : "open";
} };
FX.hush = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), h;
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [7, -56], v);
  a.p.mouth = "flat";
  a.p.look = [0.6, 0];
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -72);
  var p = s.air.say("hush", w(s, 0.1, 0.45, E.back), h[0], h[1], a.f, "…");
  s.air.pic("strike", Sv("M-22,14L22,-14", "#b3202a", 5), p[0], p[1], w(s, 0.6, 0.9, E.back), 1);
} };
FX.lead = { set: "via", pos: [40, -44], f: function (s) {
  var a = s.A, b = s.B, g = u(s.t, s.V - 0.2, s.V + 2.2, E.sine), dx = mix(0, s.to ? s.to.folk ? 34 : 46 : 70, g), on = g > 0 && g < 1 ? 1 : 0, p;
  if (!a.folk) { force(s); other(s); return; }
  if (!b) {
    /* nobody is named who is led: he walks ahead, and somebody comes after him */
    b = guest(s, "umbra", a.x - (a.wide || a.w) / 2 - 34, 1);
    b.wide = b.w = 60;
  }
  a.f = 1;
  a.p.x = a.x + dx;
  a.walk(dx, on);
  a.p.n = [-26, -40];
  a.p.nb = -1;
  a.p.F = [25, -70];
  a.p.look = [-0.5 + g, 0];
  a.p.mouth = "open";
  s.air.dust(on * 0.7, b.x + dx - 24, GY + 2, -1);
  if (b.folk) {
    b.f = 1;
    b.p.x = b.x + dx;
    b.walk(dx + 9, on);
    b.p.F = [27, -41];
    b.p.mouth = "smile";
  } else {
    b.unblock();
    b.at(b.x + dx - 6, b.fl === "g" ? GY + 6 : GY - 20 - b.dn, s.in(b), 1.5 * Math.sin(s.L * 9) * on);
    a.commit(s.L);
    a.done = true;
    p = a.handN();
    s.air.pic("rope", Sv("M0,0L-40,8", LINE, 5) + Sv("M0,0L-40,8", "#d8bd84", 2.6), p[0], p[1], 1, 1);
  }
} };
FX.drag = FX.lead;
FX.free = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), go = w(s, 0.45, 0.8), i;
  other(s);
  if (a.folk) {
    a.p.x = mix(a.x, b ? b.x - (b.x > a.x ? 1 : -1) * ((b.wide || b.w) / 2 + 60) : a.x, w(s, -0.3, 0.3));
    a.p.F = mix2([15.5, -23], [36, -50], v);
    a.p.lean = 7 * v * (1 - go);
    if (s.q > 1) { a.p.eyes = "happy"; }
  } else {
    force(s, "#e2a93c");
  }
  if (!b) { return; }
  var ww = (b.wide || b.w) / 2 + 12, bars = "";
  for (i = -2; i <= 2; i++) { bars += "M" + n(i * ww / 2) + ",0V-116"; }
  s.air.pic("bars", Sv(bars + "M" + n(-ww - 4) + ",-116H" + n(ww + 4) + "M" + n(-ww - 4) + ",0H" + n(ww + 4), LINE, 7) +
    Sv(bars + "M" + n(-ww - 4) + ",-116H" + n(ww + 4) + "M" + n(-ww - 4) + ",0H" + n(ww + 4), "#8d97a6", 3.4), b.x, GY + 4 - 150 * go, 1, 1 - go, 10 * go,
    s.c.front);
  if (b.folk) {
    if (go < 0.4) {
      b.p.mouth = "frown";
      b.p.brow = -13;
      b.p.F = [13, -44];
      b.p.n = [-9, -44];
    } else {
      happy(b.p, 1);
      b.p.F = [23, -77];
      b.p.n = [-23, -77];
      b.p.nb = -1;
      b.p.sky = hop(s.t, s.V + 0.8, 14) + hop(s.t, s.V + 1.4, 10);
    }
  }
  s.air.burst("open", s.V + 0.6, b.x, GY - 124);
} };
FX.rule = { set: "forum", f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), h;
  other(s);
  if (!a.folk) { force(s); if (b && b.folk) { b.p.head = 8 * v; } return; }
  a.p.y = GY - 16;
  s.air.pic("dais", P("#e9dcc0", "M-44,0V-9H-36V-17H36V-9H44V0Z") + Sv("M-36,-9H36", "#b9a987", 1.6), a.x, GY + 5, 1, 1, 0, s.c.back);
  a.p.F = mix2([15.5, -23], [29, -58], v);
  a.p.lean = 2 * v;
  a.p.mouth = v > 0.4 ? "open" : "smile";
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("scepter", K.stem("M0,22V-34", "#e2a93c", 3) + A.Pic.Ci(0, -38, 5.5, "#e2a93c", 1.9), h[0], h[1], 1, 1, 6 * v, s.c.front);
  if (b && b.folk) {
    b.p.lean = 13 * w(s, 0.3, 0.7);
    b.p.head = 9 * w(s, 0.3, 0.7);
    b.p.F = mix2([15.5, -23], HEART, w(s, 0.3, 0.7));
    b.p.look = [0.4, 0.6];
  } else if (b) {
    s.air.sight(v, [a.x + 34, GY - 80], [b.x - b.w / 2 - 4, b.mid()[1]], "#e2a93c");
    s.air.burst("rule", s.V + 0.4, b.x, b.top()[1]);
  }
} };
FX.beat = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.1, 0.2, E.back), d, g = w(s, 0.2, 0.65, E.in), h,
    lead = a.folk && (!b || b.folk || s.inner === 2), many = b && b.folk ? b.m - 1 : 0, st;
  if (b && b.folk) {
    /* (whoever falls needs room for his whole length) */
    d = b.x > a.x ? 1 : -1;
    b.x = d * Math.min(Math.abs(b.x), 46 - 20 * many);
    a.x = d * (s.inner ? -58 : Math.min(-Math.abs(a.x), -112));
    st = many > 1 ? 50 : 76;
    s.span = d > 0 ? [-98, 184 + st * many, 0] : [-184 - st * many, 98, 0];
  }
  if (b && b.fl === "a" && s.inner === 2) { a.x = -56; b.x = 58; s.span = [-88 - 22 * ((a.m || 1) - 1), 112, 0]; }
  if (lead) { laurels(a, w(s, 0.7, 1.1, E.back)); s.span = s.span || [a.x - a.wide / 2 - 8, a.x + a.wide / 2 + 8, 0]; s.span[2] = 132; }
  if (a.folk) {
    a.p.x = mix(a.x, b ? b.x - (b.x > a.x ? 1 : -1) * (b.folk ? s.inner ? 74 : 86 : 104) : a.x, w(s, -0.4, 0.1));
    a.p.F = mix2([15.5, -23], s.q < 0.35 ? [37, -52] : [21, -78], v);
    a.p.lean = 9 * v * (1 - w(s, 0.4, 0.7));
    a.p.brow = 13 * v * (1 - g);
    a.p.mouth = v > 0.4 ? "shout" : "flat";
    if (s.q > 0.7) { a.p.mouth = "open"; a.p.eyes = "happy"; a.p.sky = hop(s.t, s.V + 0.8, 9); }
  } else {
    force(s, "#e2a93c");
  }
  if (!b) {
    /* nobody is named who is beaten: he has run away, his shield and his sword lie there */
    if (a.folk) {
      d = a.x + a.wide / 2 + 26;
      dropped(s, d, 1, 0.15);
      s.span[1] = d + 48;
      s.air.burst("hit", s.V + 0.1, d - 6, GY - 70, "spark", 0);
    }
    return;
  }
  d = b.x > a.x ? 1 : -1;
  if (b.folk) {
    /* (a page ends just below the ground: there they lie a little higher) */
    h = s.inner ? 22 : 4;
    if (many) { b.p.each = function (q, i) { q.y = GY - (h + 28 * i) * g; q.ddx = (d * (20 + st * i) + b.off(0) - b.off(i)) * g; }; }
    b.p.rot = -78 * g;
    b.p.y = GY - h * g;
    b.p.ddx = d * 20 * g;
    b.p.eyes = g > 0.6 ? "shut" : "wide";
    b.p.mouth = g > 0.3 ? "wobble" : "o";
    b.p.sh = g > 0.4 ? 0 : 1;
  } else {
    b.stand(s, b.x, s.in(b));
    if (b.fl === "a" && s.inner === 2) {
      /* on a page it stays large and whole */
      b.at(b.x, mix(b.now[1], GY - 8 - b.dn * 1.3, g), b.now[2] * (1 + 0.3 * g), d * 16 * g, 1);
    } else if (b.fl === "a") {
      b.at(b.now[0], mix(b.now[1], GY + 6 - b.dn * 0.74, g), b.now[2] * (1 - 0.26 * g), d * 24 * g, 1 - 0.35 * w(s, 0.7, 1.2));
    } else {
      b.at(b.now[0], b.now[1] + (b.fl === "g" ? 2 : 10) * g, b.now[2] * (1 - 0.12 * g), d * (b.fl === "g" ? (b.m > 1 ? 4 : 9) : 24) * g);
    }
    if (b.fl === "g") { s.air.pic("flag", A.Pic.FLAG, b.x, b.top()[1] + 6, 1.2 * w(s, 0.7, 1, E.back), 1); }
  }
  s.air.burst("hit", s.V + 0.15, b.x - d * 26, GY - 74, "spark", 0);
  s.air.pic("won", X.gloria[0], a.x + (a.folk ? (b.x - d * 104 - a.x) - d * (a.wide / 2 + 20) : 0), GY - 122 - 16 * (1 - w(s, 0.7, 1.1)), a.folk && !lead ?
    0.9 * w(s, 0.7, 1.1, E.back) : 0, 1);
} };
FX.fall = { f: function (s) {
  var a = s.A, g = w(s, 0, 0.5, E.in);
  if (!a.folk) { a.stand(s, a.x, 1); a.at(a.x, mix(70, GY + (a.fl === "g" ? 6 : -a.dn), E.bounce(clamp(s.q / 0.9, 0, 1))), 1, 30 * g); a.unblock(); return; }
  a.p.rot = 80 * g;
  a.p.sky = 0;
  a.p.y = GY - 4 * g;
  a.p.ddx = -14 * g;
  a.p.eyes = g > 0.8 ? "shut" : g > 0 ? "wide" : "open";
  a.p.mouth = g > 0 ? "shout" : "smile";
  a.p.F = mix2([15.5, -23], [28, -66], g);
  a.p.sh = g > 0.5 ? 0 : 1;
  s.air.dust(w(s, 0.4, 0.5) * (1 - w(s, 0.9, 1.4)), a.x, GY + 2, 1);
} };
FX.rise = { f: function (s) {
  var a = s.A, g = w(s, 0, 0.7, E.back);
  if (!a.folk) { a.stand(s, a.x, 1); a.at(a.x, mix(GY + 20, a.now[1], g), mix(0.4, 1, g)); return; }
  a.p.rot = -78 * (1 - g);
  a.p.eyes = g < 0.3 ? "shut" : "open";
  a.p.mouth = "smile";
  a.p.sh = g > 0.5 ? 1 : 0;
  if (s.q > 0.8) { a.p.F = [23, -77]; a.p.n = [-23, -77]; a.p.nb = -1; }
} };
FX.lie = { f: function (s) {
  var a = s.A, i, v, st;
  if (!a.folk) { a.stand(s, a.x, 1); if (a.fl !== "g") { a.unblock(); a.at(a.x, GY + 6 - a.dn * 0.8, 1, -16 + 3 * Math.sin(s.L * 1.5)); } return; }
  a.p.rot = -82;
  a.p.y = GY - 6;
  a.p.ddx = 44;
  /* two or more: each lies free beside the one before him, with head and body */
  st = a.m > 2 ? 72 : 84;
  a.p.each = function (q, i) { q.sky = 32 * i; q.ddx = 44 + (a.m > 1 ? st * ((a.m - 1) / 2 - i) - a.off(i) + (s.inner ? 0 : s.at && s.at.x < a.x ? st * 0.7 : 0) : 0); };
  /* (on a page: the whole of him above the lower edge) */
  if (s.inner === 2) { a.p.y -= 11; }
  if (s.inner && a.m > 1) {
    s.span = [a.x - st / 2 * (a.m - 1) - 74, a.x + st / 2 * (a.m - 1) + 52, 70 + 34 * (a.m - 1)];
  }
  a.p.eyes = "shut";
  a.p.mouth = "smile";
  a.p.sh = 0;
  for (i = 0; i < 3; i++) {
    v = (s.L * 0.35 + i / 3) % 1;
    s.air.pic("z" + i, '<path d="M-5,-6H5L-5,6H5" fill="none" stroke="#5b3a1e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
      a.m > 1 ? a.x + st * ((a.m - 1) / 2 - i % a.m) + (s.inner ? 0 : s.at && s.at.x < a.x ? st * 0.7 : 0) - 20 + 14 * v : a.x - 46 + 20 * v,
      a.m > 1 ? GY - 58 - 32 * (i % a.m) - 26 * v : GY - 60 - 50 * v, 0.6 + v, Math.sin(Math.PI * v));
  }
} };
FX.lose = { f: function (s) {
  var a = s.A, b = s.B, g = w(s, 0, 0.9, E.in), p;
  if (!a.folk || !b) { other(s); return; }
  if (b.folk) {
    b.p.x = b.x + 60 * g;
    b.show(1 - 0.85 * g);
  } else {
    inHands(s, a, b);
    p = b.now;
    a.done = false;
    b.at(p[0] - a.f * 92 * g, mix(p[1], GY - 4, g), p[2] * (1 - 0.35 * g), -120 * g, 1 - 0.45 * w(s, 0.7, 1.2));
  }
  if (s.q > 0.5) { a.p.n = [-3, -60]; a.p.F = [17, -62]; a.p.mouth = "frown"; a.p.brow = -16; a.p.eyes = "wide"; }
} };
FX.lift = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.5, E.back);
  if (!a.folk || !b || b.folk) { force(s); other(s); return; }
  a.p.F = mix2([28, -34], [18, -78], v);
  a.p.n = mix2([14, -30], [-14, -78], v);
  a.p.nb = v > 0.4 ? -1 : 1;
  a.p.mouth = v < 0.9 ? "grit" : "open";
  a.commit(s.L);
  a.done = true;
  b.unblock();
  b.at(mix(a.x + 34, a.x, v), mix(GY - 34, GY - 104 - b.dn, v), 0.9);
} };
FX.spurn = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35);
  other(s);
  if (!a.folk) { return; }
  if (b && !b.folk && !s.pass && /^(hic|ille|iste|is|quis|quī)$/.test(b.o.lem)) { deny(s, a, b, v); return; }
  a.p.f = v > 0.5 ? -a.f : a.f;
  a.p.n = mix2([-16, -23], [9, -40], v);
  a.p.F = mix2([15.5, -23], [-7, -37], v);
  a.p.head = -8 * v;
  a.p.eyes = v > 0.6 ? "shut" : "open";
  a.p.mouth = "flat";
  if (b) { sad(s, b, 0.5); }
} };
/* "this" is something that was said: he says no to it, and it stands crossed out in his bubble */
function deny(s, a, b, v) {
  var g = w(s, 0.1, 0.45, E.back), z = w(s, 0.2, 0.35) * (1 - w(s, 2.2, 2.6)), q = pic(b), m = (q[3] - q[2]) / 2, r = (q[2] + q[3]) * 0.44, h,
    /* (without the disc round it, so that it is large enough to be seen) */
    t = b.m > 1 ? q[0] : q[0].replace(/^(<circle [^>]*>){2}/, ""), z1 = t === q[0] ? 1 : 1.6, d = "M" + n(-r) + "," + n(m - r) + "L" + n(r) + "," + n(m + r) + "M" + n(r) + "," + n(m - r) + "L" + n(-r) + "," + n(m + r);
  /* a hand held against it, and the head shaken */
  a.p.F = mix2([15.5, -23], [34, -50], v);
  a.p.n = mix2([-16, -23], [-17, -34], v);
  a.p.head = 11 * Math.sin((s.q - 0.2) * 9) * z - 3 * v;
  a.p.lean = -4 * v;
  a.p.brow = 13 * v;
  a.p.mouth = v < 0.4 ? "flat" : Math.sin(s.L * 9) > -0.2 && s.q < 2 ? "open" : "frown";
  a.commit(s.L);
  a.done = true;
  h = a.pt(25, -82);
  s.air.say("no", g, h[0], h[1], a.f, "", ['<g transform="scale(' + z1 + ')">' + t + "</g>" + Sv(d, "#fffaf0", 9) + Sv(d, C.RED, 5.5),
    q[1], q[2], q[3]]);
}
FX.dodge = { pos: [-20, 132], f: function (s) {
  var a = s.A, b = s.B, g = w(s, -0.25, 0.75, E.sine), v = w(s, 0, 0.3), x, y;
  if (!a.folk || !b) { return; }
  x = mix(b.x, -150, g);
  if (b.folk) {
    b.p.x = mix(b.x, b.x - 50, g);
    b.p.F = mix2([15.5, -23], [28, -52], g);
  } else {
    b.stand(s, b.x, s.in(b));
    y = b.now;
    if (g > 0) { b.unblock(); }
    b.at(x, b.fl === "g" ? GY + 6 : y[1] + (b.fl === "h" ? 20 * g : 0), y[2] * (b.fl === "g" ? 1 - 0.2 * g : 1), -14 * Math.sin(Math.PI * g));
  }
  a.p.ddx = (b.folk ? -70 : 66) * w(s, 0, 0.7);
  a.p.f = b.folk ? 1 : s.q > 0.75 ? -1 : 1;
  a.p.sky = hop(s.t, s.V, b.folk ? 10 : 34, 0.7);
  a.p.lean = -10 * Math.sin(Math.PI * w(s, 0, 0.7));
  a.p.eyes = s.q < 0.9 ? "wide" : "happy";
  a.p.mouth = s.q < 0.9 ? "o" : "open";
  a.p.n = mix2([-16, -23], [-24, -60], v * (1 - w(s, 1, 1.3)));
  a.p.nb = -1;
  a.p.F = mix2([15.5, -23], [22, -60], v * (1 - w(s, 1, 1.3)));
} };
/* a dinner is cooked: the ladle goes round in the pot over the fire, then the table is laid */
var POT = '<ellipse cy="3" rx="27" ry="5" fill="' + C.SHD + '" opacity=".17"/><g transform="translate(0 -1) scale(.62)">' + X.ignis[0] + "</g>" +
  Sv("M-21,2L-13,-26M21,2L13,-26", LINE, 5.6) + Sv("M-21,1L-13,-26M21,1L13,-26", "#8d97a6", 2.4) +
  P("#6d6a70", "M-23,-46C-30,-24 -17,-13 0,-13C17,-13 30,-24 23,-46Z", 2.2) + Sv("M-19,-36C-20,-29 -17,-24 -13,-21", "#a9a7ad", 2.4) +
  '<ellipse cy="-46" rx="24" ry="6.500" fill="#6d6a70" stroke="' + LINE + '" stroke-width="2.200"/><ellipse cy="-46" rx="19" ry="4" fill="#d98a3c"/>',
  LADLE = K.stem("M0,2V-31", "#93603a", 3.4) + P("#c79a5e", "M-7,0C-7,9 7,9 7,0Z", 1.9);
function cook(s, v, g) {
  var a = s.A, b = s.B, z = a.figs[0].sz, x, h, ph = s.L * 5, on = w(s, 0.62, 0.85), i, k;
  a.f = b.x > a.x ? 1 : -1;
  x = b.x - a.f * (b.w / 2 + 28);
  a.p.x = x - a.f * (44 + a.wide / 2 - 26);
  a.p.F = mix2([15.5, -23], mix2([34 + 5 * Math.cos(ph), -56 + 2.5 * Math.sin(ph)], [25, -72], on), v);
  a.p.n = mix2([-16, -23], mix2([-17, -33], [-22, -66], on), v);
  a.p.nb = -1;
  a.p.lean = 6 * v * (1 - on);
  a.p.look = on > 0.5 ? [0.8, -0.1] : [0.8, 0.6];
  a.p.mouth = "smile";
  if (on > 0.5) { happy(a.p, 1); }
  a.commit(s.L);
  a.done = true;
  s.air.pic("pot", POT, x, GY + 5, G.pop(s.t, s.V - 0.75), 1, 0, s.c.back);
  h = a.handF();
  /* (in the pot it hangs down from the hand, in the end he holds it up) */
  s.air.pic("ladle", LADLE, h[0] + a.f * mix(0, 7, on), h[1] + mix(28, -28, on), z, v, a.f * mix(6 * Math.cos(ph), 196, on), s.c.front);
  grip2(s, a, h);
  for (i = 0; i < 3; i++) {
    k = (s.L * 0.4 + i / 3) % 1;
    s.air.pic("steam" + i, Sv("M0,0C-6,-6 6,-10 0,-16", "#fffaf0", 6) + Sv("M0,0C-6,-6 6,-10 0,-16", "#b9a987", 2.6), x + (i - 1) * 13, GY - 50 - 22 * k,
      0.7 + 0.4 * k, v * Math.min(1, k * 5, (1 - k) * 3));
  }
  b.stand(s, b.x, g);
  s.air.burst("made", s.V + 0.85, b.x, b.top()[1]);
}
/* the hand lies over what it holds */
function grip2(s, a, h) {
  s.air.pic("grip", '<circle r="5.300" fill="' + a.figs[0].C.sk + '" stroke="' + LINE + '" stroke-width="2.200"/>', h[0], h[1], a.figs[0].sz, 1, 0, s.c.front);
}
FX.make = { f: function (s) {
  var a = s.A, b = s.B, v = u(s.t, s.V - 0.5, s.V - 0.2), g = w(s, 0.7, 1.05, E.back), ph = Math.abs(Math.sin(s.L * 7)), h;
  if (!b) { return; }
  if (!a.folk) { force(s); if (b.folk) { return; } b.stand(s, b.x, g); return; }
  if (b.o.art === "cena") { cook(s, v, g); return; }
  a.p.x = mix(a.x, b.x - (b.x > a.x ? 1 : -1) * ((b.wide || b.w) / 2 + 56), 0.7);
  if (s.q < 0.9) {
    a.p.F = mix2([15.5, -23], [31, mix(-34, -66, ph)], v);
    a.p.n = mix2([-16, -23], [24, -34], v);
    a.p.lean = 7 * v;
    a.p.brow = 8;
    a.p.mouth = "flat";
    a.commit(s.L);
    a.done = true;
    h = a.handF();
    s.air.pic("tool", K.stem("M0,12V-12", "#93603a", 3) + P("#8d97a6", "M-9,-20H9V-11H-9Z", 1.8), h[0], h[1], 1, v, mix(80, 0, ph), s.c.front);
  } else {
    s.air.hide("tool");
    a.p.F = [30, -60];
    happy(a.p, 1);
  }
  if (b.folk) { b.show(g > 0.02 ? 1 : 0); b.p.s = Math.max(0.05, g); } else { b.stand(s, b.x, g); if (b.block) { b.block.style.display = ""; } }
  s.air.stream("chips", G.SPARK, C.GOLD, C.BRASSD, 4, v * (1 - w(s, 0.7, 0.9)), [b.x - 6, GY - 44], [b.x + 34, GY - 70], 20);
  s.air.burst("made", s.V + 0.85, b.x, b.folk ? GY - 120 : b.top()[1]);
} };
/* carrying: it goes with them */
FX.carry = { walk: true, pos: [-100, -76], f: function (s) {
  var a = s.A, b = s.B, x0 = s.from ? s.from.x + 40 : a.x, x1 = s.to ? s.to.x - 76 : 66, g = u(s.t, s.V - 0.3, s.V + 1.5, E.sine), x = mix(x0, x1, g), h;
  if (!a.folk || !b || b.folk) { force(s); other(s); return; }
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - x0, 1); }
  a.p.mouth = "smile";
  h = a.x;
  a.x = x;
  inHands(s, a, b);
  a.x = h;
  b.x = x + 34;
  if (b.block && s.t < b.t0 + 0.1) { b.block.style.display = "none"; }
  if (g > 0.98) { a.p.eyes = "happy"; }
} };
FX.wage = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), h;
  if (!a.folk || !b || b.folk) { other(s); return; }
  b.stand(s, b.x, s.in(b));
  b.at(b.now[0], b.now[1], b.now[2] * (1.15 + 0.06 * Math.sin(s.L * 8) * v), 5 * Math.sin(s.L * 9) * v);
  a.p.F = mix2([15.5, -23], [25, -74], v);
  a.p.brow = 14 * v;
  a.p.mouth = v > 0.4 ? "shout" : "flat";
  a.p.lean = 7 * v;
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("blade", X.gladius[0], h[0], h[1] - 14, 0.95, 1, 18 + 9 * Math.sin(s.L * 6) * v, s.c.front);
  s.air.waves("war", v, b.x - b.w / 2 - 8, b.mid()[1], -1);
} };
/* fighting: blows of the sword */
FX.fight = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), b = Math.max(0, Math.sin(s.L * 6)) * v, h;
  other(s);
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [mix(20, 36, b), mix(-78, -46, b)], v);
  a.p.n = mix2([-16, -23], [16, -36], v);
  a.p.brow = 14 * v;
  a.p.mouth = v > 0.4 ? "shout" : "flat";
  a.p.lean = 4 * v + 6 * b;
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("blade", X.gladius[0], h[0] + a.f * (4 + 6 * b), h[1] - 14 + 10 * b, 0.95, 1, a.f * (12 + 62 * b), s.c.front);
  s.air.waves("war", v, h[0] + a.f * 26, h[1] + 4, a.f);
} };
/* envy: he looks askance at the other, who has what he would like to have */
FX.envy = { f: function (s) {
  var a = s.A, b = s.D || s.B, v = w(s, 0, 0.35), h;
  if (!a.folk || !b || !b.folk) { return; }
  a.p.n = mix2([-16, -23], [9, -40], v);
  a.p.F = mix2([15.5, -23], [-7, -37], v);
  a.p.brow = 15 * v;
  a.p.mouth = v > 0.4 ? "frown" : "flat";
  a.p.look = [0.9, -0.2];
  b.p.F = mix2([15.5, -23], [22, -76], w(s, -0.3, 0));
  b.p.eyes = "happy";
  b.p.mouth = "open";
  h = b.top();
  s.air.pic("has", X.gloria[0], h[0], h[1] - 20 + 2 * Math.sin(s.L * 2), 0.62 * w(s, -0.4, 0, E.back), 1);
  h = a.top();
  s.air.think("wish", w(s, 0.2, 0.6, E.back), h[0] + 4, h[1], a.f, X.gloria);
} };
/* a gate stands open */
FX.open = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.9, E.io), z, x, q;
  a.stand(s, a.x, s.in(a));
  z = a.now[2] * a.z;
  for (q = 0; q < a.m; q++) {
    x = a.now[0] + (q - (a.m - 1) / 2) * a.a[1] * 0.74 * z;
    s.air.pic("way" + q, P("#cfe6ee", "M-18,0V-32C-18,-54 18,-54 18,-32V0Z", 2) + P("#8fb35f", "M-17,-1V-14C-8,-20 8,-20 17,-14V-1Z", 0) +
      P("#f0dcae", "M-7,-1L-3,-16H3L7,-1Z", 0), x, a.now[1], z, v > 0.02 ? 1 : 0, 0, s.c.front);
    [-1, 1].forEach(function (d) {
      s.air.pic("leaf" + q + d, '<g transform="translate(' + 18 * d + ' 0)"><g data-l="1">' +
        P("#7a4a26", "M0,0V-32C0,-42 " + -9 * d + ",-48 " + -18 * d + ",-48V0Z", 2) + "</g></g>", x, a.now[1], z, v > 0.02 ? 1 : 0, 0, s.c.front)
        .querySelector("[data-l]").setAttribute("transform", "scale(" + n(mix(1, -0.55, v)) + " 1)");
    });
  }
  s.air.burst("glad", s.V + 0.9, a.now[0], a.top()[1]);
} };
A.FX = FX;
A.Bits = { Folk: Folk, Item: Item, make: make, inHands: inHands, Air: Air, face: face, hop: hop, mix2: mix2, clamp: clamp, happy: happy, w: w, GY: GY, PY: PY,
  force: force, other: other, glad: glad, dance: dance, dread: dread, pic: pic, POINT: POINT, UP: UP, HEART: HEART, SHOUT: SHOUT };
})(window);
