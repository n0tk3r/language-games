/* More sentences that act themselves out (2.47), part 15: pronouns, whose it is, and what lies on or in something. "Amor tuī", "timor nostrī" (what
   others feel for you, or about us: an arrow leads from them to the genitive), "ūnus nostrum", "nēmō vestrum", "quīnque dē cīvibus" (the rest of
   the group stands behind), "nōbīs amīcus" (friendly to somebody: dative), "librum discipulī suī" (two ribbons: the book, its pupil, his king),
   "in genū magistrī", "in cornū", "in dextrā manū". */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, FX = A.FX, stage0 = A.stage;
var S = K.S, P = K.P, n = K.n, u = G.u, mix = G.mix, mix2 = T.mix2, E = G.E, C = K.C, LINE = C.LINE, GY = T.GY, RN = [-16, -23], RF = [15.5, -23];
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
function words(W) { return W.map(copy); }
function said(W) { return W.map(function (x) { return low(x.w); }).join(" "); }
function folk(who, num, more) { var o = { kind: "folk", who: who.split(" "), num: num, pl: num > 1, adj: [], all: [] }, k; for (k in more || {}) { o[k] = more[k]; } return o; }
function group(who, num) { return { kind: "folk", who: who.split(" "), num: num, pl: true }; }
/* after the picture is built: something more for it */
function after(h, build, frame) {
  var b0 = h && h.build, f0 = h && h.frame;
  if (!h) { return null; }
  if (build) { h.build = function (c) { b0(c); build(c, c.s); }; }
  if (frame) { h.frame = function (c, t, L, tt) { f0(c, t, L, tt); frame(c, c.s, t); }; }
  return h;
}

/* ---- "Amor tuī magnus est", "Timor nostrī magnus est": the others and what they feel; the arrow says for whom, or of whom. It is great */
function frameArt(w) {
  return '<rect x="' + n(-w / 2) + '" y="-138" width="' + w + '" height="146" rx="14" fill="#fffaf0" fill-opacity=".62" stroke="' + C.BRASSD + '" stroke-width="2.600" stroke-dasharray="9 5"/>';
}
function feeling(love) {
  return { pos: [love ? -162 : -143, love ? 42 : 44], set: love ? "hortus" : "vicus", f: function (s) {
    var a = s.A, b = s.B, t = s.t, L = s.L, on = u(t, s.AT.I, s.AT.I + 0.4, E.back), to = u(t, s.AT.B, s.AT.B + 0.5), hx = love ? -50 : -62, hy = GY - 72, g = u(s.q, 0.75, 1.25), big = u(s.q, 1.15, 1.6, E.back),
      z = (love ? 1 : 0.95) * on * (1 + 0.36 * big) * (1 + 0.04 * Math.sin(L * 5)), bx = b.x - b.wide / 2 + 4, j, sx = love ? 168 : 175, x0 = hx + (love ? 26 : 20) + 10 * big;
    if (a.dx > 38) { a.dx = b.dx = 38; a.wide -= 6; if (b.m > 1) { b.wide -= 6; } }
    a.p.s = b.p.s = 0.93;
    s.air.pic("unit", frameArt(love ? 290 : 304), love ? -62 : -54, GY - 1, 1, u(t, 0, 0.3), 0, s.c.back);
    a.f = 1;
    b.f = -1;
    if (love) {
      a.p.n = mix2(RN, [5, -44], on);
      a.p.F = mix2(RF, [13, -45], on);
      a.p.blush = 0.42 + 0.5 * on;
      a.p.head = 4 * Math.sin(L * 1.6) * on;
      if (s.q > 0.6) { a.p.eyes = "happy"; }
      b.p.blush = 0.42 + 0.5 * to;
      if (to > 0.8) { b.p.eyes = "happy"; b.p.mouth = "open"; b.p.F = mix2(RF, [20, -72], to); }
    } else {
      j = Math.sin(L * 40) * on * 0.8;
      a.p.eyes = on > 0.3 ? "wide" : "open";
      a.p.mouth = on > 0.4 ? "wobble" : "smile";
      a.p.n = mix2(RN, [-3, -58], on);
      a.p.F = mix2(RF, [17, -60], on);
      a.p.brow = -16 * on;
      a.p.browY = 3 * on;
      a.p.lean = -3 * on;
      a.p.ddx = j;
      a.p.blush = 0.42 - 0.3 * on;
      /* the hands on the hips: whom one is afraid of */
      b.p.n = mix2(RN, [-14, -36], to);
      b.p.F = mix2(RF, [14, -36], to);
      b.p.nb = to > 0.3 ? -1 : 1;
      b.p.brow = 11 * to;
      b.p.mouth = to > 0.3 ? "flat" : "smile";
    }
    /* from them, over the feeling, to the one whom it is about */
    if (love) { s.air.stream("from", G.HEART, "#e2584f", C.REDD, 2, on, [a.x + a.wide / 2 + 5, GY - 60], [hx - 14, hy], 16); }
    s.air.pic("arrow", S("M0,0H" + n(Math.max(0.1, (bx - x0 - 9) * to)), "#7a3f00", 7) + S("M0,0H" + n(Math.max(0.1, (bx - x0 - 9) * to)), "#f59a2e", 4), x0, hy, 1, to > 0.03 ? 1 : 0);
    var ar = s.air.get("arrow");
    ar.innerHTML = S("M0,0H" + n(Math.max(0.1, (bx - x0 - 9) * to)), "#7a3f00", 7) + S("M0,0H" + n(Math.max(0.1, (bx - x0 - 9) * to)), "#f59a2e", 4) +
      '<path d="M' + n((bx - x0 - 11) * to) + ',-8l12,8l-12,8Z" fill="#f59a2e" stroke="#7a3f00" stroke-width="1.800" stroke-linejoin="round"/>';
    s.air.pic("idea", X[love ? "amor" : "metus"][0], hx, hy + 2 * Math.sin(L * 1.8), z, on > 0.01 ? 1 : 0);
    /* it is great */
    s.air.pic("eq", '<circle r="17" fill="#f3c659" stroke="' + LINE + '" stroke-width="2.200"/>' + S("M-7.500,-4.500H7.500M-7.500,4.500H7.500", LINE, 3.8), love ? 109 : 122, hy, u(s.q, 0, 0.35, E.back) * (1 + 0.05 * Math.sin(L * 3)), 1);
    s.air.pic("great", '<g transform="scale(2.200)">' + SIGN.big + "</g>", sx, hy + 2 * Math.sin(L * 1.8), G.pop(t, s.AT.P), 1);
    s.air.pic("came", SIGN.big, mix(sx, hx + 28, g), mix(hy, hy - 28, g) - 40 * 4 * g * (1 - g), mix(2.2, 1.1, g), g > 0.01 ? 1 : 0);
    s.air.burst("glad", s.V + 1.2, hx, hy - 34);
  } };
}
function felt(W, J, en) {
  var m = /^(amor|timor) (tuī|nostrī) magnus est$/.exec(said(W)), love, q, V;
  if (!m || W[1].r !== "gen") { return null; }
  love = m[1] === "amor";
  V = { w: [3], text: W[3].w, lem: "sum", deed: "be", t: "pr", p: 3, pass: false, imp: false };
  q = { m: { more: [], verb: V, no: null }, V: V, d: feeling(love), act: folk(love ? "civis femina2" : "vir2 femina", 2), pat: folk(m[2] === "tuī" ? "tu" : "ego ego2", m[2] === "tuī" ? 1 : 2, { all: [1], cs: "gen" }),
    rec: null, tool: null, hid: false, key: "feel", words: W, put: function (put, s) {
      s.idea = { x: love ? -50 : -62 };
      s.great = { x: love ? 168 : 175 };
      put({ all: [0], cs: "nom" }, "I", s.idea);
      put({ all: [2], cs: "nom" }, "P", s.great);
    } };
  return Y.scene(q, plain(en), { AT: { A: 0.2, I: 0.45, B: 1.15, P: 1.85 }, V: 2.5, go: 2, neg: false, cue: [0.45, 1.15, 1.85, 2.5], T: 6 });
}

/* ---- "ūnus nostrum", "nēmō vestrum", "quīnque dē cīvibus" */
function some(W, J, en) {
  var t = said(W), V, m, q, o;
  if (/^(ūnus nostrum viam inveniet|nēmō vestrum errat)$/.test(t)) {
    V = words(W);
    o = /vestrum/.test(t);
    V[1].fig = group(o ? "tu2 tu tu3" : "ego2 ego3", o ? 3 : 2);
    V[1].lemma = "@of";
  } else if (/^quīnque dē cīvibus fugiunt$/.test(t)) {
    V = words(W);
    V[0].lemma = "trēs";
    V[2].fig = group("civis2 femina civis", 3);
  } else { return null; }
  m = A.read(V, J, en);
  if (!m || !m.S || !m.S.own) { return null; }
  if (V[0].lemma === "trēs") {
    m.S.who = ["civis", "femina2", "civis3", "vir2", "civis2"];
    m.S.num = 5;
    m.S.adj = [[0, "quīnque", 0]];
  }
  if (V[0].lemma === "ūnus") { m.S.who = ["ego"]; m.S.own.num = 2; m.S.own.who = ["ego2", "ego3"]; }
  if (o) { m.S.own.num = 3; }
  q = Y.model(m, V, plain(en));
  if (!q) { return null; }
  if (o) { q.d = { set: "via", pos: [74, 0], f: FX.stray.f }; }
  if (V[0].lemma === "trēs") { q.d = { set: "via", pos: [22, 0], f: function (s) { FX.flee.f(s); s.A.p.x -= 8 + 34 * (1 - u(s.q, -0.1, 0.5)); } }; /* (one crowd at first: the five are some of the citizens) */ }
  return after(Y.scene(q, plain(en)), function (c, s) {
    var w = s.own[0], a = s.A;
    if (o) { w.x = w.w.x = -132; }
    if (a.m === 5) { a.dx = 28; a.wide = 172; w.w.dx = 31; w.w.wide = 112; w.x = w.w.x = -146; s.signs.forEach(function (g) { if (g.e === a) { g.side = false; g.up = true; } }); }
  }, o ? function (c, s) {
    /* every one of you is on the right way */
    var w = s.own[0].w, v = u(s.q, 0.6, 1, E.back);
    w.figs.forEach(function (f, i) { var h = w.pt(0, -100, i); s.air.pic("ok" + i, S("M-6,0L-1.500,5L7,-6", "#fffaf0", 7.5) + S("M-6,0L-1.500,5L7,-6", "#2f7a4a", 4), h[0], h[1] - 12, v, 1); });
  } : null);
}

/* ---- "Cōnsul nōbīs amīcus est", "Frāter meus mihi amīcus est": friendly to somebody (see "Rēx nautīs amīcus est") */
function friendly(W, J, en) {
  var V, L, p = -1, v = -1, d = -1;
  if (J.box && J.box.length || !/\b(is|are) friendly to\b/i.test(plain(en))) { return null; }
  W.forEach(function (x, i) { if (x.lemma === "amīcus" && x.r === "pred") { p = i; } if (x.lemma === "sum" && x.r === "verb") { v = i; } if (x.lemma === "ego" && x.r === "dat") { d = i; } });
  if (p < 0 || v < 0 || d < 0) { return null; }
  V = words(W);
  V[p].lemma = "fidēlis";
  L = J.l.map(function (l) { return l[1] === d ? [v, d, ""] : l.slice(); });
  return stage0(V, { l: L, box: [] }, en);
}

/* ---- "librum discipulī suī", "dōna amīcōrum suōrum": a second ribbon leads from the owner to the one whose he is, low in front of the thing */
/* (what threatens hangs over the gifts, not over the friends whose they are; those who save them stand clear of the shield) */
function shelter(s) {
  var a = s.A, b = s.B, hit = u(s.q, -0.7, 0.3, E.in), back = u(s.q, 0.3, 1.1, E.out), v = u(s.q, -0.05, 0.35), h;
  s.air.pic("harm", X.periculum[0], mix(mix(b.x - 26, b.x + 2, hit), b.x + 150, back), mix(mix(52, b.top()[1] - 24, hit), 40, back), 0.95 * u(s.t, s.V - 1, s.V - 0.7), 1 - back, 8 * Math.sin(s.L * 20) * hit * (1 - back));
  a.p.x -= 24 * u(s.q, -0.4, 0.2);
  a.p.F = mix2(RF, [40, -48], v);
  a.commit(s.L);
  h = a.handF();
  s.air.pic("shield", X.virtus[0], h[0] + 4, h[1], 0.72 * v, 1, 0, s.c.front);
}
var BOW = '<path d="M0,0C-6,-11 -19,-12 -18,-1C-17,8 -6,7 0,0C6,-11 19,-12 18,-1C17,8 6,7 0,0ZM-2,2L-9,17L-4,15L-1,19ZM2,2L9,17L4,15L1,19Z" fill="#f59a2e" stroke="#7a3f00" stroke-width="1.800" stroke-linejoin="round"/><circle r="4" fill="#ffc06a" stroke="#7a3f00" stroke-width="1.600"/>';
function twofold(W, J, en) {
  var V, i = -1, k = -1, h;
  if (J.box && J.box.length) { return null; }
  J.l.forEach(function (l) { if (l[2] === "adj" && W[l[1]].lemma === "suus" && W[l[1]].r === "gen" && W[l[0]].r === "gen" && Lex.WHO[W[l[0]].lemma]) { i = l[1]; k = l[0]; } });
  if (i < 0 || !J.l.some(function (l) { return l[1] === k && l[2] === "of" && W[l[0]].r === "acc"; })) { return null; }
  V = words(W);
  V[i].lemma = "@app";
  h = stage0(V, J, en);
  return after(h, function (c, s) {
    var o = s.own.filter(function (o) { return o.k === "B" && !o.back; })[0], g;
    if (!o || !s.A.folk || !s.B || s.B.folk) { return; }
    s.B.x = o.w.m > 1 ? 44 : 60;
    o.x = o.w.x = o.w.m > 1 ? 152 : 164;
    g = K.grp(s.c.sg);
    s.his = { o: o, g: g, a: K.el("path", { fill: "none", stroke: "#7a3f00", "stroke-width": 5.4, "stroke-linecap": "round" }, g), b: K.el("path", { fill: "none", stroke: "#f59a2e", "stroke-width": 2.8, "stroke-linecap": "round" }, g), bow: K.grp(g, BOW) };
  }, function (c, s, t) {
    var z = s.his, p, q, v, t0, d = "", j, x, y, e;
    if (!z) { return; }
    t0 = (z.o.w.t0 || 0) + 0.7;
    v = u(t, t0, t0 + 0.6);
    z.g.style.display = v > 0 ? "" : "none";
    p = s.A.pt(4, -34);
    q = z.o.w.pt(-2, -27);
    for (j = 0; j <= 20; j++) {
      e = j / 20 * v;
      x = mix(p[0], q[0], e);
      y = mix(p[1], q[1], e) + (GY - 6 - Math.max(p[1], q[1])) * 4 * e * (1 - e) * 1.05 + 2 * Math.sin(s.L * 2 + e * 6) * e * (1 - e) * 4;
      d += (j ? "L" : "M") + n(x) + "," + n(y);
    }
    z.a.setAttribute("d", d);
    z.b.setAttribute("d", d);
    z.bow.setAttribute("transform", "translate(" + n(q[0]) + " " + n(q[1]) + ") scale(" + n(Math.max(0.001, 0.72 * G.pop(t, t0 + 0.5))) + ")");
    if (s.air.it.harm && s.air.it.shield) { shelter(s); }
  });
}

/* ---- "Maneō nam ante vēnistī" */
function before(W, J, en) {
  var V;
  if (said(W) !== "maneō nam ante vēnistī") { return null; }
  V = words(W);
  V[2].sign = "back";
  return stage0(V, J, en);
}

/* ---- "Nihil in cornū est": a great horn, and nobody finds anything in it */
X.cornuvas = [P(C.BRASS, "M-40,-9C-26,4 8,6 24,-16C36,-34 38,-58 38,-76L-8,-76C-8,-58 -14,-38 -26,-28C-34,-22 -44,-20 -52,-24C-50,-18 -46,-13 -40,-9Z", 2.4) +
  S("M-30,-10C-8,2 16,-6 26,-30C31,-42 32,-54 32.500,-62", "#fff3c4", 2.4, 0.75) + S("M-19,-34C-10,-26 -2,-14 0,-4M-2,-56C10,-50 22,-44 33,-40", "#8a5a1e", 3.2) +
  '<ellipse cx="15" cy="-76" rx="24.500" ry="8.500" fill="#4a2f1a" stroke="' + LINE + '" stroke-width="2.400"/><ellipse cx="15" cy="-74.500" rx="17" ry="5" fill="#2c1a0e"/>', 96, 86, 4];
Lex.PLACE["@horn"] = ["hortus", "cornuvas"];
var RING = '<circle r="15" fill="#fffaf0" fill-opacity=".32" stroke="#fffaf0" stroke-width="5"/><circle r="15" fill="none" stroke="' + LINE + '" stroke-width="2.400" stroke-dasharray="5 4"/>';
/* the word "nihil" is a ring of dashes with nothing in it: it sinks into the horn. The horn is turned over and shaken: nothing comes out */
function empty(s) {
  var h = s.at, a = s.A, z = 1.3, v = u(s.q, 0, 0.5, E.io) * (1 - u(s.q, 1.9, 2.5, E.io)), k = u(s.q, 0.5, 0.6) * (1 - u(s.q, 1.7, 1.9)), r = (148 * v + 7 * Math.sin(s.L * 26) * k) * Math.PI / 180, cx = -4, cy = GY - 62 - 6 * v,
    on = s.in(h), i = u(s.t, a.t0 + 0.5, a.t0 + 1, E.io), p, m;
  if (!h || !h.a) { return; }
  /* a point of the horn (in its own measure) on the stage */
  function at(x, y) { x *= z; y = (y + 42) * z; return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]; }
  p = at(0, 0);
  h.x = cx;
  h.at(p[0], p[1], on, r * 180 / Math.PI);
  a.stand(s, cx, 0);
  a.now = [cx - 40, a.now[1], 1];
  a.show(0);
  p = at(15, -103);
  m = at(13, -45);
  s.air.pic("ring", RING, mix(p[0], m[0], i), mix(p[1], m[1], i), 1.15 * s.in(a), 1);
  s.air.pic("shade", '<ellipse rx="52" ry="7" fill="#5b3a1e" fill-opacity=".2"/>', cx + 6, GY + 3, on, 1, 0, s.c.back);
  [-1, 1].forEach(function (d) { s.air.pic("shake" + d, S("M0,-15Q" + 8 * d + ",0 0,15M" + 10 * d + ",-9Q" + 15 * d + ",0 " + 10 * d + ",9", LINE, 2.6), cx + 74 * d, cy + 8, 1, k * (0.6 + 0.4 * Math.sin(s.L * 26))); });
}
function hollow(W, J, en) {
  var V, m, q;
  if (said(W) !== "nihil in cornū est") { return null; }
  V = words(W);
  V[2].lemma = "@horn";
  m = A.read(V, J, en);
  q = m && Y.model(m, V, plain(en));
  if (!q) { return null; }
  q.d = { f: empty };
  return Y.scene(q, plain(en));
}

/* ---- "Liber in genū magistrī est": the teacher sits, and it lies on his knee */
function onKnee(s) {
  var a = s.A, b = s.B, z = Object.create(s), v = u(s.t, s.AT.at, s.AT.at + 0.5, E.io), p, r;
  z.q = 9;
  z.V = -9;
  a.p.s = 1.2;
  FX.sit.f(z);
  a.p.y = GY - 2;
  a.p.head = 3 * Math.sin(s.L * 1.1) + 5 * u(s.q, 0, 0.4);
  a.p.eyes = "open";
  a.p.look = [0.9, 0.9];
  a.p.n = [2, -40];
  a.p.F = mix2([30, -36], [36, -52], v);
  if (s.q > 0.5) { a.p.eyes = "happy"; a.p.blush = 0.8; }
  s.air.pic("bench", "", a.x - 4, GY + 2, 1.2, 1, 0, s.c.back);
  a.commit(s.L);
  a.done = true;
  p = a.pt(27, -35);
  r = [p[0] + 15, p[1] - 17];
  /* the knee in the color of its case */
  s.air.pic("knee", '<ellipse rx="22" ry="15" fill="none" stroke="#0f7280" stroke-width="3" stroke-dasharray="6 5"/>', p[0] - 2, p[1] + 3, u(s.t, s.AT.at, s.AT.at + 0.35, E.back) * (1 + 0.04 * Math.sin(s.L * 4)), 1, 0, s.c.fig);
  b.unblock();
  b.at(mix(p[0] + 92, r[0], v), mix(GY - 96, r[1], v) - 30 * 4 * v * (1 - v), mix(1.12, 0.84, v) * s.in(b), 8 + 6 * v + 2 * Math.sin(s.L * 1.4));
  b.unblock();
  s.knee.x = p[0] - 6;
  s.air.burst("on", s.V + 0.1, r[0] + 26, r[1] - 14);
}
function lap(W, J, en) {
  var V, q;
  if (said(W) !== "liber in genū magistrī est") { return null; }
  V = { w: [4], text: W[4].w, lem: "sum", deed: "be", t: "pr", p: 3, pass: false, imp: false };
  q = { m: { more: [], verb: V, no: null }, V: V, d: { set: "ludus", pos: [-62, 80], f: onKnee }, act: folk("magister", 1, { all: [3], cs: "gen" }), pat: { kind: "thing", art: "liber", flag: "h", num: 1, adj: [], all: [0], cs: "nom" },
    rec: null, tool: null, hid: false, key: "knee", words: W, put: function (put, s) {
      s.knee = { x: 20 };
      put({ all: [1, 2], cs: "abl" }, "at", s.knee);
      put({ all: [3], cs: "gen" }, "own", s.A);
    } };
  return Y.scene(q, plain(en), { AT: { A: 0.2, B: 0.45, at: 1.05, own: 1.65 }, V: 2.3, go: 2, neg: false, cue: [0.45, 1.05, 1.05, 1.65, 2.3], T: 5.4 });
}

/* ---- "in dextrā manū tenet", "in sinistrā manū tenet": one's own two hands as one sees them, the one that is meant is lit */
Lex.PLACE["@hand"] = ["hortus", ""];
var PALM = "M-9,16C-13,6 -16,0 -14,-3C-11,-5 -9,-1 -7,2L-8,-12C-8,-16 -3.500,-16 -3,-12L-2,-3L-1,-15C0,-19 4,-18 4,-14L4,-3L6.500,-12C8,-16 12,-14 11,-10L9,0L13,-4C16,-6 18,-3 16,0C12,6 11,11 8,16Z";
function pair(right) {
  function hand(x, f, lit) { return '<g transform="translate(' + x + " 1) scale(" + f + ' 1)" opacity="' + (lit ? 1 : 0.55) + '">' + P(lit ? "#f5cda8" : "#efe6d2", PALM, lit ? 2.1 : 1.6) + S("M-6.500,-12.200H-5M.500,-15.200H2M7.700,-10.500L9,-10M-12.300,-1.300L-11.300,-2.300", "#b98a6a", 1.6) + "</g>"; }
  return '<rect x="-44" y="-27" width="88" height="52" rx="13" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/><circle cx="' + (right ? 21 : -21) + '" cy="0" r="22" fill="#ffd75e" stroke="#0f7280" stroke-width="2.600"/>' + hand(-21, 1, !right) + hand(21, -1, right);
}
function holding(right) {
  return { pos: [right ? 24 : -24, 0], f: function (s) {
    var a = s.A, b = s.B, v = u(s.q, -0.1, 0.35), on = u(s.t, s.AT.at, s.AT.at + 0.35, E.back), d = right ? -1 : 1, h, z = b.o.art === "cornu", x, y;
    a.x = right ? 30 : -30;
    a.f = 1;
    a.p.s = 1.08;
    a.p.look = [d, 0.2 * v];
    a.p.turn = right ? -2.5 * v + 1.5 * (1 - v) : 3;
    if (right) { a.p.n = mix2(RN, [-31, -46], v); a.p.nb = 1; a.p.F = RF; } else { a.p.F = mix2(RF, [31, -46], v); a.p.n = RN; }
    a.p.mouth = v > 0.5 ? "open" : "smile";
    a.p.blush = mix(0.42, 0.9, v);
    if (s.q > 0.7) { a.p.eyes = "happy"; }
    a.commit(s.L);
    a.done = true;
    h = right ? a.handN() : a.handF();
    /* it comes from the block of stone into the hand */
    b.stand(s, d * 128, s.in(b));
    x = b.now[0];
    y = b.now[1];
    b.at(mix(x, h[0] + d * (z ? 12 : 17), v), mix(y, h[1] - (z ? 8 : 6), v) - 14 * 4 * v * (1 - v), 1.1 * s.in(b), d * 3 * Math.sin(s.L * 1.6) * v);
    s.air.pic("fist", '<circle r="' + n(5.3 * 1.08 * a.figs[0].sz) + '" fill="' + a.figs[0].C.sk + '" stroke="' + LINE + '" stroke-width="2.200"/>', h[0], h[1], v > 0.8 ? 1 : 0, 1);
    /* which hand: a ring round it, and the picture of both */
    s.air.pic("both", pair(right), d * 134, GY - 128 + 2 * Math.sin(s.L * 1.7), 1.1 * on, 1);
    s.air.pic("ring", '<circle r="13" fill="none" stroke="#0f7280" stroke-width="3.200" stroke-dasharray="6 4"/>', h[0], h[1], on * (1 + 0.06 * Math.sin(s.L * 5)), 1);
    if (s.hand) { s.hand.x = d * 134; }
    s.air.burst("own", s.V + 0.35, h[0] + d * 12, h[1] - 34);
  } };
}
function inHand(W, J, en) {
  var t = said(W), right = /^puella librum in dextrā manū tenet$/.test(t), V, m, q;
  if (!right && t !== "poēta cornū in sinistrā manū tenet") { return null; }
  V = words(W);
  V[4].lemma = "@hand";
  m = A.read(V, J, en);
  q = m && Y.model(m, V, plain(en));
  if (!q) { return null; }
  q.d = holding(right);
  return after(Y.scene(q, plain(en)), function (c, s) {
    s.hand = { x: 0 };
    c.row.forEach(function (r) { if (r.name === "at") { r.e = s.hand; } });
  });
}

var KINDS = [felt, some, friendly, twofold, before, hollow, lap, inHand];

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    h = KINDS[i](W, J, en);
    if (h) { return h; }
  }
  A.why = why;
  return null;
};
void N;
})(typeof window === "undefined" ? global : window);
