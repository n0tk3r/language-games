/* More sentences that act themselves out (2.47), part 23. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [];
var SUB = { sim: 1, "sīs": 2, sit: 3, "sīmus": 4, "sītis": 5, sint: 6, essem: 1, "essēs": 2, esset: 3, "essēmus": 4, "essētis": 5, essent: 6 };

var GY = T.GY, u = G.u, n = K.n, grp = K.grp, el = K.el, P = K.P, LINE = K.C.LINE, REDD = K.C.REDD;
/* they stay (the sun goes over them), and the place has a pin with a question mark (as "ubi sint" has it in stage.js) */
A.FX.staywhere = { f: function (s) {
  var a = s.A, x = a.x - (a.wide || a.w) / 2 - 30, q = s.q - 0.7;
  A.FX.stay.f(s);
  s.span = [x - 26, a.x + 118, 0];
  s.air.pic("ring", '<ellipse rx="22" ry="6" fill="none" stroke="' + REDD + '" stroke-width="2.600" stroke-dasharray="5 5"/>', x, GY + 2, 1, u(q, 0, 0.3), 0, s.c.marks);
  s.air.pic("pin", P("#c1272d", "M0,0C-4,-15 -21,-27 -21,-46A21,21 0 0 1 21,-46C21,-27 4,-15 0,0Z", 2.2) + '<circle cy="-46" r="14.500" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.800"/>' +
    K.S("M-5.500,-50C-6,-57.500 6.500,-57.500 6,-50C5.500,-46 0,-46 0,-41.500M0,-36.500V-36.400", LINE, 3.6), x, GY + 1 - 24 * (1 - u(q, 0, 0.35, G.E.back)) - 3 * Math.abs(Math.sin(s.L * 2.4)), 1.12, u(q, 0, 0.15), 0, s.c.front);
} };
/* the same in one half of a cloud: the sun goes a shorter way */
A.FX.stayhalf = { f: function (s) {
  var a = s.A, h = Math.PI * (1 - Math.max(0, Math.min(1, (s.tt - s.V) / 3.2)));
  A.FX.stay.f(s);
  if (s.air.it.sunway) { s.air.pic("sunway", "", a.x + 50 * Math.cos(h), GY - 58 - 58 * Math.sin(h), 0.6 * u(s.q, 0, 0.3), 1, s.L * 14, s.c.back); }
} };

/* he goes away, and waves back: a short way, so that he stays large */
A.FX.leavehalf = { pos: [0, 0], walk: true, f: function (s) {
  var a = s.A, g = u(s.q, 0.1, 1.7), x = G.mix(-34, 38, g);
  s.span = [-66, 72, 0];
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x + 34, 1); }
  a.p.n = [-22, -74 + 5 * Math.sin(s.L * 9)];
  a.p.nb = -1;
  a.p.look = [-0.8, 0];
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - 14, GY + 2, -1);
} };

/* "quid factūrus sīs", "quandō ventūra esset": one verb in two words. What is asked is still to come, seen from the one who asks: it is a
   sketch in his bubble or his cloud (the photograph around it says that he asked long ago) */
KINDS.push(function (W, J, en) {
  var v = -1, z, f, V, form0 = A.form, build0 = N.build;
  W.forEach(function (x, i) {
    var m = x.r === "verb" && /subjunctive/.test(x.tag || "") && /^(\S+)ūr(?:us|a|um|ī|ae) (\S+)$/.exec(low(x.w));
    if (m && SUB[m[2]] && Lex.VERB[x.lemma] && Lex.VERB[x.lemma].q === m[1]) { v = v < 0 ? i : 99; f = { t: "fu", p: SUB[m[2]], sub: "fu" }; }
  });
  if (v < 0 || v > 98) { return null; }
  V = W.map(copy);
  /* "nobody knows": the empty outline of one who would know it */
  z = V.filter(function (x, i) { return i < v && x.lemma === "nēmō" && x.r === "nom"; })[0];
  if (z) { z.fig = { kind: "folk", who: ["nemo"], num: 1 }; }
  /* "quid āctūra esset": what she would do */
  if (V[v].lemma === "agō" && V.some(function (x) { return x.lemma === "quis" && x.r === "acc"; })) { V[v].deed = Lex.VERB["faciō"].deed; }
  /* "ubi mānsūrī essēmus": a pin with a question mark, where they do not know yet */
  if (V[v].deed == null && Lex.VERB[V[v].lemma].deed === "stay" && V.some(function (x) { return x.lemma === "ubi"; })) { V[v].deed = "staywhere"; }
  try {
    A.form = function (lem, text) { return text === W[v].w ? copy(f) : form0.apply(A, arguments); };
    N.build = function (q1, q2) { q2.V.t = "fu"; return build0.apply(N, arguments); };
    return stage0(V, J, en);
  } finally { A.form = form0; N.build = build0; }
});

/* ---- "utrum maneās an discēdās", "utrum rīdeat an timeat", "utrum amīcus sit an hostis": two answers to one question. Whoever asks or
   wonders stands at the left; both answers are in the one bubble or cloud, each in its half, and between them the road forks */
var WONDER = { "rogō": ["quest", "ask2", "say"], "quaerō": ["quest", "ask2", "say"], "nesciō": ["doubt", "ask2", "think"], "dubitō": ["doubt", "ask2", "think"] }, CLIP = 0, HALF = 77, HW = 160, BX = 48, UP = 13;
function groups(par) { var c = { v: 0, stg: { W: 424, h: 250 } }; ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) { c[k] = par ? grp(par) : document.createElementNS("http://www.w3.org/2000/svg", "g"); }); return c; }
/* one half: a small play of its own */
function half(par, k, one) {
  var q = one.q, h = one.h, g = grp(par), c, cl = el("clipPath", { id: "utrum" + (++CLIP) }, g), tm = { AT: h.AT, V: h.V, go: h.go, neg: false, cue: h.cue, fix: q.fix }, y, x = k ? HALF : -HALF, r;
  el("path", { d: "M" + (x - HALF + 9) + "," + (GY - 124) + "H" + (x + HALF - 9) + "V" + (GY + 14) + "H" + (x - HALF + 9) + "Z" }, cl);
  g.setAttribute("clip-path", "url(#utrum" + CLIP + ")");
  y = grp(g);
  if (!q.fix) { c = groups(); Y.build(c, q, tm); tm.fix = q.fix = Y.tidy(c, tm); }
  c = groups(y);
  Y.build(c, q, tm);
  r = one.room || (one.room = N.room(c, q, h, HALF - 13, 104, 0.42));
  /* (both of them equally large, so that nobody thinks of a man and a boy) */
  return { c: c, g: y, x: x + r[1] * Math.min(1, 0.8 / r[0]), z: Math.min(0.8, r[0]) };
}
/* "is he a friend, or an enemy?": he stands in the middle, and what he may be at his sides */
function side(par, k, one) {
  var q = one.q, h = one.h, g = grp(par), c = groups(g), s, d = k ? 1 : -1;
  Y.build(c, q, { AT: h.AT, V: h.V, go: h.go, neg: false, cue: h.cue, fix: { own: {}, sign: {} } });
  s = c.s;
  s.A.x = 0;
  s.eqx = 53 * d;
  s.rx = 106 * d;
  s.R.suit.f = s.R.both.f = -d;
  return { c: c, g: g, x: 0, z: 0.82 };
}
/* nobody knows yet: he himself keeps a straight face, an enemy looks like one, and now the one side is faint, now the other (on: both are there) */
function mien(z, k, q, on) {
  var s = z.c.s, a = s.A, b = s.R.both, v = Math.max(0, Math.min(1, 0.5 + 1.4 * Math.sin(q * 1.5))) * (k ? -1 : 1) + (k ? 1 : 0), o = 1 - 0.62 * on * v;
  s.air.pic("whether", SIGN.ask2, s.eqx, GY - 101, 1.05 * s.pop(s.V + 0.2), 1);
  if (k) { a.show(0); }
  a.p = { mouth: "flat", look: [q % 2.4 < 1.2 ? -0.8 : 0.8, 0], x: 0 };
  a.commit(s.L);
  if (k && s.q > 1.3) { b.p = { mouth: "flat", brow: 14, look: [-0.8, 0], x: s.rx, F: [18, -34], n: [-18, -34] }; b.commit(s.L); }
  [s.R.suit, b, s.R.go].forEach(function (f) { f.figs.forEach(function (g) { if (on > 0) { g.root.style.opacity = n(o); } }); });
  ["eq", "whether"].forEach(function (g) { if (s.air.it[g]) { s.air.it[g].style.opacity = n(o); } });
}
KINDS.push(function (W, J, en, e) {
  var a = -1, b = -1, v = [], M = W.length, L = J.l.map(function (l) { return l.slice(); }), V = W.map(copy), o, f0, f, m, q1, q2, two, h, main, d0, nest0, t2, i, b0, fr0, one;
  W.forEach(function (x, i) { if (x.r === "verb") { v.push(i); } if (!x.r && low(x.w) === "utrum") { a = i; } if (!x.r && low(x.w) === "an") { b = i; } });
  main = v[0];
  o = v.length && WONDER[W[main].lemma];
  if (!o || a !== main + 1 || b < a || main !== 0 || v.length < 2 || v.length > 3) { return null; }
  one = v.length === 2;
  if (one ? W[v[1]].lemma !== "sum" || v[1] > b : v[1] > b || v[2] < b) { return null; }
  L = L.filter(function (l) { return l[2] !== "cl"; });
  function no(w) { A.why = "whether: " + w + ": " + A.why; return null; }
  f0 = A.form(W[main].lemma, W[main].w);
  if (!f0) { return no("main form"); }
  function skip(test) { var s = {}, i; for (i = 0; i < V.length; i++) { if (!test(i)) { s[i] = 1; } } return s; }
  m = A.read(V, { l: L, box: [] }, e, { skip: skip(function (i) { return i === main; }), w: [main], lem: W[main].lemma, text: W[main].w, f: f0, main: true });
  if (!m) { return no("main"); }
  q1 = Y.model(m, V, e);
  if (!q1) { return no("main"); }
  /* the two answers */
  two = [[a, b], [b, M]].map(function (z, k) {
    var j = one ? v[1] : v[k + 1], q, m, s = skip(function (i) { return i > z[0] && i < z[1] || i === j; });
    f = A.form(W[j].lemma, W[j].w, null, W[j].tag);
    if (!f) { return null; }
    if (Lex.VERB[W[j].lemma].deed === "stay") { V[j].deed = "stayhalf"; }
    if (Lex.VERB[W[j].lemma].deed === "leave") { V[j].deed = "leavehalf"; }
    m = A.read(V, { l: L, box: [] }, e, { skip: s, w: [j], lem: W[j].lemma, text: W[j].w, f: { t: "pr", p: f.p } });
    /* (a noun with "to be" is what he is, not who he is) */
    if (m && one && m.S && !m.P) { m.P = m.S; m.S = null; }
    q = m && Y.model(m, V, e);
    if (!q) { return null; }
    q.inner = 2;
    q.tight = true;
    m = Y.times(q);
    return m && { q: q, h: m };
  });
  if (!two[0] || !two[1]) { return no("answer"); }
  if (one && two.some(function (z) { return !z.q.act.end || !z.q.m.P || z.q.m.P.kind !== "folk"; })) { A.why = "is what"; return no("answer"); }
  if (two[1].q.act.end && two[0].q.act.end) { two[1].q.act.who = two[0].q.act.who; }
  t2 = two[0].h.V + 1.5;
  /* both of them as one play in the cloud */
  q2 = { m: { more: [], verb: two[0].q.V }, V: { w: [v[1]], text: W[v[1]].w, t: "pr", p: two[0].q.V.p, lem: W[v[1]].lemma, deed: "whether" }, act: { kind: "folk", who: two[0].q.act.who, num: 1, adj: [], all: [], hid: true }, pat: null, rec: null, tool: null,
    hid: true, key: "whether", words: V, inner: true, room: [1, 0, 0], fix: { own: {}, sign: {} } };
  q2.d = { pos: [0, 0], nest: function (c) {
    var s = c.s;
    s.halves = two.map(function (z, k) { return (one ? side : half)(s.c.fig, k, z); });
    s.fork = grp(s.c.fx, one ? "" : '<path d="M0,-108V-84M0,-36V0" fill="none" stroke="#b59a6a" stroke-width="2.200" stroke-dasharray="5 5"/><g transform="translate(0 -60) scale(1.450)">' + SIGN.either + "</g>");
  }, f: function (s) {
    s.A.show(0);
    s.halves.forEach(function (z, k) {
      var t0 = k ? t2 : 0;
      Y.frame(z.c, Math.max(0, s.t - t0), s.L, Math.max(0, s.tt - t0));
      if (one) { mien(z, k, s.L, u(s.t, t2 + two[1].h.V + 1.6, t2 + two[1].h.V + 2)); }
      z.g.style.display = s.t >= t0 - 0.01 ? "" : "none";
      z.g.setAttribute("transform", "translate(" + n(z.x) + " " + n(GY - UP - GY * z.z) + ") scale(" + n(z.z) + ")");
      z.c.row.forEach(function (r) { r.at.x = z.x + r.x * z.z; });
    });
    s.fork.setAttribute("transform", "translate(0 " + GY + ") scale(" + n(Math.max(0.001, G.pop(s.t, t2 - 0.5))) + ")");
  } };
  h = N.build(q1, q2, o, false, en, V, { kind: o[2], x: BX, w: HW });
  if (!h) { return no("scene"); }
  h.T += t2 + two[1].h.V - q2h();
  function q2h() { return Y.times(q2).V; }
  /* when each word has its moment */
  m = h.v[0].act - q2h();
  h.v[0].cue = W.map(function (x, i) { return i === main ? h.v[0].cue[main] : i === a ? m + 0.1 : i === b ? m + t2 - 0.4 : m + (i < b ? two[0].h.cue[i] : t2 + two[1].h.cue[i]); });
  h.v[0].act = m + t2 + two[1].h.V;
  d0 = q1.d;
  nest0 = d0.nest;
  d0.nest = function (c, q, tm) {
    var s = c.s;
    nest0(c, q, tm);
    s.A.x = s.A.x0 = -172;
    /* the name plates of both halves */
    s.nest.c.s.halves.forEach(function (z, k) {
      z.c.row.forEach(function (r) {
        if (one && k && r.dash) { r.at = {}; return; }
        r.at = { x: z.x };
        c.sub.row.push({ text: r.text, cs: r.cs, dash: r.dash, t0: Math.max(0.05, r.t0) + (k ? t2 : 0), e: r.at });
      });
    });
    c.sub.vb.root.remove();
    c.sub.vb.none = true;
    c.sub.vb.at = function () {};
  };
  b0 = h.build;
  h.build = function (c) {
    b0(c);
    c.heads = [[[a, "ask2"], one ? -1 : v[1]], [[b, "either"], one ? -1 : v[2]]].map(function (z, k) {
      return { w: Y.wordPlate(c.top, V, [[z[0][0]], z[0][1]], -1, 0), t: m + (k ? t2 - 0.4 : 0.1), v: z[1] < 0 ? null : new G.Verb(c.top, G.esc(Y.clean(W[z[1]].w))), tv: m + (k ? t2 : 0) + two[k].h.V };
    });
    /* (the one verb stands over him, between the two small words) */
    if (one) { c.mid = new G.Verb(c.top, G.esc(Y.clean(W[v[1]].w))); }
  };
  fr0 = h.frame;
  h.frame = function (c, t, L, tt) {
    var w = c.stg.W / 2, y = c.sub.top, k, big, l, r, x, z = Math.min(c.big, (c.stg.W - 20) / c.vb.w), x1, x2, H = c.heads, w1, w2;
    fr0(c, t, L, tt);
    big = 0.86 * c.big;
    w1 = H[0].w.w + 6 + (H[0].v ? H[0].v.w : 0);
    w2 = H[1].w.w + (H[1].v ? 6 + H[1].v.w : 0);
    /* (clear of the first verb and of the sign at the corner) */
    l = Math.max(BX - HW + 26, Math.max(c.s.A.x, c.vb.w * z / 2 + 7 - w) + c.vb.w * z / 2 + 7);
    r = w - 7;
    k = Math.min(big, (r - l - 10) / (w1 + w2));
    x1 = Math.max(l, BX - HALF - w1 * k / 2);
    x2 = Math.min(r - w2 * k, BX + HALF - w2 * k / 2);
    if (x1 + w1 * k + 10 > x2) { x = x1 + w1 * k + 10 - x2; x2 = Math.min(r - w2 * k, x2 + x / 2); x1 = Math.min(x1, x2 - 10 - w1 * k); }
    if (c.mid) {
      k = Math.min(big, (r - l - 14) / (w1 + w2 + c.mid.w));
      x1 = Math.max(l, Math.min(BX - 86 - w1 * k / 2, BX - c.mid.w * k / 2 - 7 - w1 * k));
      x2 = Math.min(r - w2 * k, Math.max(BX + 86 - w2 * k / 2, BX + c.mid.w * k / 2 + 7));
      c.mid.at((x1 + w1 * k + x2) / 2, y, k * G.pop(t, m + two[0].h.V));
    }
    [[H[0], x1], [H[1], x2]].forEach(function (q) {
      q[0].w.g.setAttribute("transform", "translate(" + n(q[1] + q[0].w.w * k / 2) + " " + y + ") scale(" + n(Math.max(0.001, k * G.pop(t, q[0].t))) + ")");
      if (q[0].v) { q[0].v.at(q[1] + (q[0].w.w + 6 + q[0].v.w / 2) * k, y, k * G.pop(t, q[0].tv)); }
    });
  };
  return h;
});

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    h = KINDS[i](W, J, en, plain(en).toLowerCase());
    if (h) { return h; }
  }
  A.why = why;
  return null;
};
void G; void Lex; void K; void T; void X; void SIGN; void low; void copy;
})(typeof window === "undefined" ? global : window);
