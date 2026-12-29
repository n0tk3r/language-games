/* Case Detective: sentences with two verbs (chapters 33 to 40). Two panels side by side: at the left what is told first (if,
   when, because, who), at the right what comes of it; the sign between them says how they hang together. What is a fact stands
   on a card (the past as an old photograph, the future as a sketch), what is only thought of stands in a cloud, and "nisi" crosses
   its panel out. A goal (ut, nē, a supine) hangs in a cloud over the one who acts; what somebody asks for or commands stands in
   his bubble, between him and the one who is to do it; an indirect question has a question mark at its corner.
     Acts.pair(words, joins, english)   a scene for js/acts/host.js, or null (see stage.js) */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Play || !A.Nest || !A.Bits) { return; }
var K = A.Cast, G = A.Stg, T = A.Bits, Y = A.Play, N = A.Nest, SIGN = A.Pic.SIGN, C = K.C, grp = K.grp, el = K.el, n = K.n, Sv = K.S, P = K.P, E = G.E, u = G.u,
  LINE = C.LINE, GY = T.GY, PY = T.PY, FX = A.FX, VERB = A.Lex.VERB, MARK = N.MARK;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function no(why) { A.why = "pair: " + why; return null; }

/* ---------- "sī possumus", "sī vīs": he can, he wants to, and no more is said */
function sigil(s, name, x, y) { s.air.pic(name, MARK[name] || SIGN[name] || "", x, y + 2 * Math.sin(s.L * 1.8), (name === "heart" || name === "unloved" ? 1.05 : 1.7) * s.pop(s.V + 0.1), 1); }
FX.can = { f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.35, E.back);
  a.p.F = T.mix2([15.5, -23], [25, -68 + 3 * Math.sin(s.L * 6)], v);
  a.p.n = T.mix2([-16, -23], [-25, -66 + 3 * Math.sin(s.L * 6)], v);
  a.p.mouth = "open";
  a.p.brow = 5 * v;
  sigil(s, "arm", a.x, GY - 132);
} };
FX.wish = { f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.35, E.back);
  a.p.F = T.mix2([15.5, -23], [14, -52], v);
  a.p.n = T.mix2([-16, -23], [8, -50], v);
  a.p.look = [0.6, -0.8];
  a.p.head = -5 * v;
  a.p.blush = 0.5 + 0.5 * v;
  a.p.mouth = "open";
  sigil(s, s.more ? "prefer" : "heart", a.x, GY - 132);
} };

/* he is wise: the owl of the wise beside his head */
FX.wise = { f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.35, E.back);
  if (!a.folk) { a.stand(s, a.x, 1); }
  if (a.folk) { a.p.F = T.mix2([15.5, -23], [9, -54], v); a.p.n = T.mix2([-16, -23], [6, -36], v); a.p.look = [0.5, -0.8]; a.p.head = -4 * v; if (s.q > 0.9) { a.p.F = [22, -76]; a.p.mouth = "open"; a.p.eyes = "happy"; } }
  s.air.pic("wise", SIGN.sapiens, a.x + (a.folk ? a.wide / 2 + 14 : 40), GY - 112 + 2 * Math.sin(s.L * 1.8), 2.1 * s.pop(s.V + 0.15), 1);
  s.air.burst("glad", s.V + 0.9, a.x, GY - 122);
} };
/* "in urbe": it all comes up inside the walls, one after the other */
function within(s, e) {
  var c = s.at, X = A.Pic.X, i, k = e.root.childNodes, m = e.m, x = 0, on = s.in(c), v, d, h = "", y = GY - 72, z = Math.min(1.12, 158 / e.w), W;
  c.at(x, GY, 1, 0, 0);
  s.air.pic("in", X.urbsin[0], x, GY - 4, 1.9 * on, 1, 0, s.c.back);
  s.air.pic("walls", X.urbsfront[0], x, GY + 6, 1.9 * on, 1, 0, s.c.front);
  e.at(x, y, z, 0, 1);
  e.x = x;
  for (i = 0; i < k.length; i++) {
    d = k[i].at0 = k[i].at0 || /translate\((\S+)/.exec(k[i].getAttribute("transform"))[1];
    v = u(s.q, -0.15 + 0.22 * (m - 1 - i), 0.3 + 0.22 * (m - 1 - i), E.back);
    k[i].setAttribute("transform", "translate(" + d + " " + n(48 * (1 - v) - 2.5 * Math.sin(s.L * 2.2 + i * 1.3)) + ")");
    k[i].setAttribute("opacity", n(Math.min(1, v * 4)));
  }
  W = e.w * z / 2 + 8;
  for (i = 0; i < 7; i++) {
    d = (205 + i * 21.7) * Math.PI / 180;
    h += "M" + n(W * Math.cos(d)) + "," + n(38 * Math.sin(d)) + "L" + n((W + 11) * Math.cos(d)) + "," + n(50 * Math.sin(d));
  }
  s.air.pic("rays", Sv(h, "#e2a93c", 4), x, y, 1 + 0.03 * Math.sin(s.L * 3), u(s.q, 0.8, 1.2), 0, s.c.marks);
  s.air.burst("glad", s.V + 0.8, x, y - 26);
}
/* it happens, it is done: from an outline to the thing itself */
FX.happen = { f: function (s) {
  var a = s.A, b = s.B, e = b || a, v = u(s.q, 0, 0.8, E.back), i, h = "";
  if (a !== e && a.folk) { a.p.F = T.mix2([15.5, -23], [28, -56], v); }
  if (e.folk) { e.p.s = 0.7 + 0.3 * v; return; }
  if (!b && s.at && s.at.a && s.at.o.art === "urbs") { within(s, e); return; }
  e.stand(s, e.x, 1);
  e.at(e.now[0], e.now[1], e.now[2] * (0.55 + 0.45 * v), 0, 0.35 + 0.65 * Math.min(1, v));
  for (i = 0; i < 10; i++) { h += "M" + n(44 * Math.cos(i * Math.PI / 5)) + "," + n(44 * Math.sin(i * Math.PI / 5)) + "L" + n(54 * Math.cos(i * Math.PI / 5)) + "," + n(54 * Math.sin(i * Math.PI / 5)); }
  h = Sv(h, "#e2a93c", 4);
  s.air.pic("rays", h, e.mid()[0], e.mid()[1], (0.8 + 0.2 * v) * Math.max(0.9, e.w * e.now[2] / 70), u(s.q, 0.5, 0.9), 12 * s.L, s.c.marks);
  s.air.burst("glad", s.V + 0.7, e.now[0], e.top()[1]);
} };

/* the doctor cares for him: a cup of medicine, and he is well again */
FX.heal = { pos: [-52, 58], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.4), g = u(s.q, 0.7, 1.1), x;
  if (!b || !b.folk || !a.folk) { FX.help.f(s); return; }
  if (a.m > 1 && b.m > 1 && b.x > 0) { b.x = Math.max(b.x, 80); }
  a.p.F = T.mix2([15.5, -23], [37, -52], v);
  a.p.n = T.mix2([-16, -23], [24, -46], v);
  a.p.lean = 5 * v;
  a.p.mouth = "smile";
  b.p.eyes = g > 0.5 ? "happy" : "shut";
  b.p.mouth = g > 0.5 ? "open" : "frown";
  b.p.head = 9 * (1 - g);
  b.p.lean = 5 * (1 - g);
  b.p.brow = -12 * (1 - g);
  b.p.F = T.mix2([10, -34], [22, -76 + 4 * Math.sin(s.L * 8)], g);
  a.commit(s.L);
  a.done = true;
  x = a.pt(41, -54);
  s.air.pic("cup", A.Pic.X.remedium[0], x[0] + 4, x[1] - 4 + 2 * Math.sin(s.L * 2), 0.62 * s.pop(s.V - 0.1), 1);
  s.air.pic("ill", A.Pic.X.morbus[0], b.x + (b.m > 1 ? 34 : 30), GY - 128 - 22 * g, 0.42 * (1 - g), 1 - g);
  s.air.burst("glad", s.V + 1, b.x, GY - 122);
} };
/* "as the poet writes": what comes after it is what he says */
SIGN.as = '<circle r="12" fill="#f3c659" stroke="' + LINE + '" stroke-width="1.800"/><path d="M0,-4.200V-4.100M0,4.200V4.300" stroke="#8e2a25" stroke-width="5.600" stroke-linecap="round"/>';
SIGN.but = '<circle r="12" fill="#f3c659" stroke="' + LINE + '" stroke-width="1.800"/><path d="M0,-8.500V-3M0,3V8.500" stroke="#8e2a25" stroke-width="3.600" stroke-linecap="round"/><path d="M-8.500,0H7M3.500,-3.800L7.800,0L3.500,3.800" fill="none" stroke="' + LINE +
  '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>';

SIGN.and = '<circle r="12" fill="#f3c659" stroke="' + LINE + '" stroke-width="1.800"/><path d="M0,-6.500V6.500M-6.500,0H6.500" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>';

/* ---------- what the small words mean: [kind, the sign between the panels] */
var CONJ = { "sī": ["if", "so"], nisi: ["unless", "so"], "etsī": ["even", "but"], quamquam: ["even", "but"], cum: ["when", "when"], quoniam: ["why", "because"], quod: ["why", "because"],
  quia: ["why", "because"], dum: ["when", "when"], postquam: ["when", "when"], dummodo: ["if", "so"], ut: ["ut"], "nē": ["ne"], ubi: ["ask"], unde: ["ask"], "quō": ["ask"], "cūr": ["ask"], "quandō": ["ask"],
  "quōmodo": ["ask"], num: ["ask"], an: ["ask"] };
/* the small words between two sentences that stand side by side (2.46) */
var JOINT = { et: ["and", "and"], atque: ["and", "and"], ac: ["and", "and"], neque: ["and", "and"], sed: ["and", "but"], at: ["and", "but"], autem: ["and", "but"], tamen: ["and", "but"], "vērum": ["and", "but"],
  nam: ["why", "because"], enim: ["why", "because"], igitur: ["and", "so"], itaque: ["and", "so"], "ergō": ["and", "so"] };
/* a verb that only helps another one: its sign stands at the corner of the panel */
var HELP = { possum: "arm", "volō": "heart", "nōlō": "unloved", "mālō": "prefer", "cupiō": "heart", "dēbeō": "must", "audeō": "fortis", "soleō": "habit", "incipiō": "start", "coepī": "start", "cōnor": "try" };
/* who asks, commands, warns: [the pose, the sign on the bubble] */
var BID = { "imperō": ["order", "must"], "iubeō": ["order", "must"], "rogō": ["beg", "beg"], "ōrō": ["beg", "beg"], "petō": ["beg", "beg"], "hortor": ["cheer", "must"], "moneō": ["warn", "must"],
  "persuādeō": ["say", "heart"], "dīcō": ["order", "must"], "dēcernō": ["order", "must"], "precor": ["beg", "beg"], "permittō": ["say", "may"], "cūrō": ["want", "goal"], "quaerō": ["beg", "beg"] };
var ASKS = { "rogō": ["quest", "ask2", "say"], "quaerō": ["quest", "ask2", "say"], "nesciō": ["doubt", "ask2", "think"], "sciō": ["know", "ask2", "think"], "dīcō": ["say", "ask2", "say"], "nārrō": ["say", "ask2", "say"],
  "intellegō": ["know", "ask2", "think"], "audiō": ["hear", "ask2", "view"], "videō": ["see", "ask2", "view"], "mīror": ["doubt", "ask2", "think"], "cōgitō": ["think", "ask2", "think"] };
var FEARS = /^(timeō|metuō|vereor)$/, GO = /^(come|run|sail|goout|goin|leave|return|send|send2|stroll|rise|flee|cross|drag|lead)$/;

function copy(o) { var r = {}, k; for (k in o) { r[k] = o[k]; } return r; }
function fig(o) { var r = {}; ["kind", "who", "num", "pl", "art", "flag", "fem", "none", "crowd"].forEach(function (k) { if (o[k] != null) { r[k] = o[k]; } }); return r; }
function isF(who) { return /^(puella|filia|mater|femina|soror|regina|illa|amica|magistra|discipula|virgo|dea|serva|uxor)/.test(who); }

A.pair = function (words, joins, en) {
  var L = joins.l, M = words.length, W = words.map(copy), cl = [], links = [], kid = {}, par = {}, F = [], mod = {}, i, k, a, b, sub, main, cw = -1, conj = null, was = A.why, set2 = {}, box, f1, f2, m1, m2, q1, q2,
    e = low(String(en || "").replace(/<[^>]*>/g, "")), rel = -1, ante = -1, x, o, deny1 = false, deny2 = false, ask = false, pre = [], so, rest = null;
  if (joins.doubt && joins.doubt.length) { return no("doubt"); }
  L.forEach(function (l) { (l[2] === "cl" ? cl : links).push(l.slice()); });
  /* "... sed puer illās nōn amat": what stands after the last word of the first sentence belongs to the second one */
  function joint() {
    var a = tree(mod[main] != null ? mod[main] : main, {}), b = tree(mod[sub] != null ? mod[sub] : sub, {}), i, last = -1, first = M, c;
    a[main] = b[sub] = 1;
    for (i = 0; i < M; i++) { if (a[i]) { last = i; } if (b[i] && i < first) { first = i; } }
    if (last > first) { return; }
    rest = [];
    for (i = last + 1; i < M; i++) {
      if (b[i]) { continue; }
      c = !W[i].r && par[i] == null && JOINT[W[i].lemma];
      if (c && cw < 0) { cw = i; conj = c; }
      rest.push(i);
    }
  }
  function finite(j) { return W[j] && W[j].r === "verb" && !/infinitive|supine|gerund|participle/.test(W[j].tag || ""); }
  for (i = 0; i < M; i++) { if (finite(i)) { F.push(i); } }
  /* "dormīre poterimus": one deed with a helper */
  cl = cl.filter(function (l) {
    if (/infinitive/.test(W[l[1]].tag || "") && HELP[W[l[0]].lemma] && F.length > 1) { mod[l[0]] = l[1]; return false; }
    return true;
  });
  links.forEach(function (l) { if (mod[l[0]] != null) { l[0] = mod[l[0]]; } });
  links.forEach(function (l) { (kid[l[0]] = kid[l[0]] || []).push(l[1]); par[l[1]] = l[0]; });
  function tree(j, s) { if (s[j]) { return s; } s[j] = 1; (kid[j] || []).forEach(function (z) { tree(z, s); }); return s; }
  for (i = 0; i < M; i++) { if (!W[i].r && par[i] == null && CONJ[W[i].lemma.toLowerCase()] && cw < 0) { cw = i; conj = CONJ[W[i].lemma.toLowerCase()]; } }
  if (F.length === 1 && !(cl.length === 1 && /supine/.test(W[cl[0][1]].tag || "") && conj !== null)) { x = solo(); if (x) { return x; } }
  if (F.length === 1 && cl.length === 1 && /supine/.test(W[cl[0][1]].tag || "")) {
    /* "vīsum veniunt" */
    main = F[0];
    sub = cl[0][1];
    conj = ["goal"];
    W[sub].r = "verb";
  } else {
    if (F.length !== 2) { return no(F.length + " verbs, " + was); }
    x = cl.filter(function (l) { return F.indexOf(l[0]) >= 0 && F.indexOf(l[1]) >= 0; });
    if (cl.length > x.length) { return no("more clauses"); }
    F.forEach(function (j) {
      (kid[j] || []).concat(kid[mod[j]] || []).forEach(function (z) { if (W[z].lemma === "quī" && W[z].r) { rel = z; sub = j; } });
      /* (2.47) "cuius agrōs vidēmus": the relative word belongs to a noun of its clause */
      if (rel < 0) { (kid[j] || []).forEach(function (z) { L.forEach(function (l) { if (l[0] === z && l[2] === "of" && W[l[1]].lemma === "quī") { rel = l[1]; sub = j; } }); }); }
    });
    if (x.length) { main = x[0][0]; sub = x[0][1]; } else if (rel >= 0) { main = F[0] === sub ? F[1] : F[0]; } else { main = F[0]; sub = F[1]; if (!conj) { conj = ["and"]; joint(); } }
    if (rel >= 0 && !conj) { conj = ["rel"]; L.forEach(function (l) { if (l[1] === rel && l[2] === "adj") { ante = l[0]; } }); }
  }
  if (A.why && /^pair: (licet|ought|seen|participle|eyes)/.test(A.why) && F.length === 1) { return null; }
  /* the words of the second half */
  box = (joins.box || [])[0];
  if ((joins.box || []).length > 1) { return no("boxes"); }
  if (box) { box.forEach(function (j) { set2[j] = 1; }); } else {
    tree(mod[sub] != null ? mod[sub] : sub, set2);
    set2[sub] = 1;
    if (rel >= 0) { for (i = rel; i <= sub; i++) { set2[i] = 1; } }
    if (conj && conj[0] === "goal") { delete set2[main]; }
    if (rest) { rest.forEach(function (j) { set2[j] = 1; }); }
  }
  if (!conj) {
    for (i = 0; i < M; i++) { if (set2[i] && /^(quis|quid)$/.test(W[i].lemma)) { conj = ["ask"]; } }
    if (!conj) { return no("no conjunction"); }
  }
  function set(s) { var r = {}, i; for (i = 0; i < M; i++) { if (!!set2[i] !== (s === 2) || i === cw) { r[i] = 1; } } return r; }
  function verb(j) {
    var h = mod[j], v = { w: h == null ? [j] : [h, j], lem: W[h == null ? j : h].lemma, f: A.form(W[j].lemma, W[j].w, null, W[j].tag), help: h == null ? "" : HELP[W[j].lemma] };
    v.text = v.w.slice().sort(function (p, q) { return p - q; }).map(function (z) { return W[z].w; }).join(" ");
    if (h != null) { W[h].r = "verb"; }
    if (h == null && /^(possum|volō|mālō)$/.test(v.lem)) { W[j].deed = v.lem === "possum" ? "can" : "wish"; }
    if (v.f) { v.f = copy(v.f); }
    return v;
  }
  function read(s, v, big) { return A.read(W, { l: links, box: [] }, e, { skip: set(s), w: v.w, lem: v.lem, text: v.text, f: v.f, main: big }); }
  f1 = verb(main);
  f2 = verb(sub);
  if (conj[0] === "goal" && !f2.f) { f2.f = { t: "fu", p: 0 }; }
  if (!f1.f || !f2.f) { return no("form " + (f1.f ? f2.text : f1.text)); }
  if (conj && conj[0] === "ut" && !f2.f.sub && f2.f.t === "fu" && f2.f.p === 1 && cw > main && !/\bas\b/.test(e)) { f2.f.sub = "pr"; }
  if (f1.f.sub === "pr" && !/^(sī|nisi)$/.test(cw < 0 ? "" : W[cw].lemma) && /^\W*(let|may)\b/.test(e)) { f1.f = { t: "fu", p: f1.f.p, pass: f1.f.pass }; W[main].let = true; }
  if (conj && conj[0] === "ut" && !f2.f.sub) { conj = /\b(when|as soon as)\b/.test(e) ? ["when", "when"] : ["as", "as"]; }
  if (/ū$/.test(low(W[sub].w)) && /supine/.test(W[sub].tag || "")) { return no("supine in -ū"); }
  /* ---- who asks, commands, wonders, fears: he stands outside, the rest is in his bubble */
  k = conj[0];
  x = W[main].lemma;
  so = words.some(function (w) { return /^(tam|ita|sīc|adeō|tantus|tālis|tot)$/i.test(w.lemma); });
  if (k === "ask" || (k === "ut" || k === "ne") && !so && (BID[x] || FEARS.test(x)) || k === "ask" && ASKS[x]) {
    o = k === "ask" ? ASKS[x] : FEARS.test(x) ? ["fear", "metus", "think"] : (BID[x] || []).concat(x === "cūrō" || !BID[x] ? "think" : "say");
    if (!o || !o.length) { return no("asks " + x); }
    m1 = read(1, f1, true);
    if (!m1) { return no("main: " + A.why); }
    if (m1.no != null && k === "ask") { return no("does not ask"); }
    if (m1.from && !m1.O) { m1.O = m1.from; m1.O.cs = "abl"; m1.from = null; }
    if (m1.A && !m1.O && !f1.f.pass) { m1.O = m1.A; m1.O.cs = "abl"; m1.A = null; }
    if (m1.P || m1.A || m1.C || m1.T || m1.at || m1.to || m1.from || m1.about || m1.N || m1.K || m1.ask || (m1.O && m1.D)) { return no("main with more"); }
    if (m1.S && (m1.S.kind !== "folk" || m1.S.own || m1.S.none)) { return no("main subject"); }
    x = m1.O || m1.D;
    if (x && (x.kind !== "folk" || x.none)) { return no("listener"); }
    m2 = read(2, f2);
    if (!m2) { return no("second: " + A.why); }
    q1 = Y.model(m1, words, en);
    if (!q1) { return no(A.why); }
    herd(q1, e);
    if (m2.no != null) { if (k === "ne") { return no("denied twice"); } deny2 = m2.no; m2.no = null; }
    q2 = Y.model(m2, words, e);
    if (!q2) { return no(A.why); }
    if (/^(ut|ne)$/.test(k)) { if (!same(q2, x ? x : null)) { herd(q2, e, q1); } } else { herd(q2, e, null, x); others(q2, q1); }
    tie(m2, q2, m1, q1);
    q2.inner = true;
    q1.act.num = Math.min(2, q1.act.num);
    if (x) { x.num = Math.min(2, x.num); }
    q2.V.t = k === "ask" ? (/^(pr|im)$/.test(f2.f.sub || f2.f.t) ? "pr" : "pf") : "fu";
    if (cw >= 0) { pre.push([[cw], k === "ne" && !FEARS.test(W[main].lemma) ? "no" : k === "ask" ? "ask2" : "", 0.1]); }
    if (deny2 !== false) { pre.push([[deny2], "no", 0.1]); }
    return N.build(q1, q2, o, FEARS.test(W[main].lemma) ? k === "ut" : k === "ne" || deny2 !== false, en, words, { pre: pre, help: f2.help, kind: o[2], hear: !!x, x: x ? (q1.act.num > 1 ? 10 : 0) - (x.num > 1 ? 10 : 0) : null, w: x ? q1.act.num > 1 || x.num > 1 ? 98 : 108 : null });
  }
  /* ---- "nēmō est quī": one picture */
  if (k === "rel" || k === "ask") { x = W[main].lemma === "sum" && one(); if (x) { return x; } }
  /* ---- the two halves */
  if (ante >= 0 && k === "rel") {
    m1 = read(1, f1);
    if (!m1) { return no("main: " + A.why); }
    o = ["S", "O", "D", "P", "A", "C", "T", "about"].map(function (z) { return m1[z]; }).filter(function (z) { return z && z.i === ante; })[0];
    x = W[ante].lemma;
    /* (2.47) "urbs in quā vīvimus": the place itself once more; "in agrō quem amat": the field */
    if (A.Lex.PLACE[x] && (kid[rel] || []).some(function (z) { return !W[z].r; })) { W[rel].lemma = x; } else if (!o) {
      if (!A.Lex.THING[x] || !["at", "to", "from"].some(function (z) { return m1[z] && m1[z].i === ante; })) { return no("whose clause"); }
      W[rel].lemma = x;
    } else { W[rel].fig = fig(o); }
  } else if (rel >= 0) {
    x = /s$/.test(W[rel].w) && 0 || /^(quae|quam)$/.test(low(W[rel].w)) ? "illa" : "ille";
    W[rel].fig = { kind: "folk", who: [x, x + "2"], num: f2.f.p > 3 && W[rel].r === "nom" ? 2 : 1 };
    m1 = read(1, f1);
  } else { m1 = read(1, f1); }
  if (!m1) { return no("main: " + A.why); }
  m2 = read(2, f2);
  if (!m2) { return no("second: " + A.why); }
  /* a goal over the head of the one who goes */
  x = (k === "ut" || k === "ne") && f2.f.sub && !so;
  if (k === "goal" || x) {
    if (m1.no != null) { return no("no goal"); }
    q1 = Y.model(m1, words, e);
    if (!q1) { return no(A.why); }
    herd(q1, e);
    if (m2.no != null) { deny2 = m2.no; m2.no = null; }
    if (k === "goal") { f2.f.p = m2.verb.p = q1.V.p; if (q1.pat && q1.pat.kind === "folk" && /^(send|lead|call)$/.test(q1.key)) { m2.S = N.same(q1.pat, []); } else { m2.S = N.same(q1.act, []); } }
    q2 = Y.model(m2, words, e);
    if (!q2) { return no(A.why); }
    herd(q2, e, q1);
    tie(m2, q2, m1, q1);
    q2.V.t = "fu";
    if (cw >= 0) { pre.push([[cw], k === "ne" ? "no" : "", 0.1]); }
    if (deny2 !== false) { pre.push([[deny2], "no", 0.1]); }
    if (!q1.pat && !q1.rec && !q1.tool && !m1.at && !m1.from && !m1.C && !q1.act.own && q1.act.num < 3 && q1.key !== "be") {
      q2.inner = true;
      return N.build(q1, q2, ["goal", "goal", 0], k === "ne" || deny2 !== false, en, words, { pre: pre, help: f2.help, kind: "think", deed: q1.d });
    }
    return cards([{ q: q1 }, { q: q2, style: "cloud", pre: pre, deny: k === "ne" || deny2 !== false }], "goal", words, en);
  }
  /* "Sī pecūniam habuissem, dedissem": what he would have given was named before */
  if (m1.verb.deed === "give" && !m1.O && !m1.verb.pass && m2.O && m2.O.kind === "thing") { m1.O = copy(m2.O); m1.O.all = []; m1.O.own = null; }
  if (m1.no != null) { deny1 = m1.no; m1.no = null; }
  if (m2.no != null) { if (k === "unless") { return no("denied twice"); } deny2 = m2.no; m2.no = null; }
  if (rest) { refer(m2, m1); }
  q1 = Y.model(m1, words, e);
  if (!q1) { return no(A.why); }
  q2 = Y.model(m2, words, e);
  if (!q2) { return no(A.why); }
  x = [herd(q1, e, null, null, true), herd(q2, e, null, null, true)];
  if (x[0]) { herd(q1, e, x[1] ? null : q2); }
  if (x[1]) { herd(q2, e, x[0] && !/^and$/.test(k) ? null : q1); }
  tie(m2, q2, m1, q1);
  tie(m1, q1, m2, q2);
  o = [{ q: q2, pre: [], help: f2.help }, { q: q1, pre: [], help: f1.help }];
  if (/^(ut|and)$/.test(k)) { o.reverse(); }
  if (cw >= 0) { o[/^(ut|and)$/.test(k) ? 1 : 0].pre.push([[cw], k === "unless" ? "no" : "", 0.1]); }
  [[o[0].q === q1 ? 0 : 1, deny1], [o[0].q === q2 ? 0 : 1, deny2]].forEach(function (z) { if (z[1] !== false) { o[z[0]].deny = true; o[z[0]].pre.push([[z[1]], "no", 0.25]); } });
  if (k === "unless") { o[0].deny = true; }
  /* what is only thought of */
  [[q1, f1.f], [q2, f2.f]].forEach(function (z, i) {
    var p = o[o[0].q === z[0] ? 0 : 1], s = z[1].sub;
    if (s && /^(if|unless)$/.test(k)) {
      p.style = "cloud";
      x = W[cw].lemma === "dummodo" && /^(im|pp)$/.test(s) && /^(im|pf|pp)$/.test(f1.f.t);
      z[0].V.t = s === "pr" || s === "pf" ? "fu" : s === "im" && !x ? "pr" : "pf";
      if ((s === "im" || s === "pp") && p === o[0] && !x) { p.sign = "unreal"; }
    } else if (s) { z[0].V.t = s === "pr" ? "pr" : "pf"; }
  });
  /* "... tamen manet": and yet */
  if (!/^(ut|and)$/.test(k)) { W.forEach(function (y, i) { if (y.lemma === "tamen" && !set2[i]) { o[1].pre.push([[i], "", 0.2]); } }); }
  x = k === "when" && /\b(since|because)\b/.test(e) ? "because" : k === "when" && /\b(although|though)\b/.test(e) ? "but" : conj[1] || (k === "ut" ? "so" : k === "rel" ? "same2" : "and");
  return cards(o, x, words, en);

  /* ---------- one verb and more than one deed: participles, gerundives, "licet", "in my eyes" */
  function solo() {
    var v = F[0], p = -1, h, s = {}, all = {}, j, c, f, m, z, d = -1, lm = W[v].lemma, l1;
    function but(s) { var r = {}, i; for (i = 0; i < M; i++) { if (!s[i]) { r[i] = 1; } } return r; }
    function rd(s, w, text, lem, f, big, l) { return A.read(W, { l: l || links, box: [] }, e, { skip: but(s), w: w, lem: lem, text: text, f: f, main: big }); }
    function outside(j, f, w) {
      /* the dative stands outside like a subject */
      var q, m;
      s = tree(j, {});
      s[v] = 1;
      W[j].r = "nom";
      f = copy(f);
      f.p = PRON(j);
      m = A.read(W, { l: links, box: [] }, e, { skip: but(s), w: [v], lem: lm, text: w ? W[v].w : "", f: f, main: true });
      W[j].r = "dat";
      if (!m || !m.S) { return null; }
      if (m.S.kind === "self") { m.S.kind = "folk"; m.S.who = /\bshe\b/.test(e) ? ["illa"] : ["ille"]; m.S.num = 1; }
      if (m.S.kind !== "folk") { return null; }
      m.S.cs = "dat";
      m.S.num = PRON(j) > 3 ? 2 : 1;
      q = Y.model(m, words, en);
      if (q && !w) { q.V.w = []; q.V.text = ""; }
      return q;
    }
    for (j = 0; j < M; j++) {
      all[j] = 1;
      if (W[j].r === "dat" && d < 0 && (par[j] === v || /nd/.test(low((W[par[j]] || W[j]).w)))) { d = j; }
      if (W[j].r && W[j].r !== "verb" && VERB[W[j].lemma] && par[j] != null && /^describes/.test(W[j].tag || "")) { p = j; }
    }
    /* "licet tibi abīre" */
    if (cl.length === 1 && /infinitive/.test(W[cl[0][1]].tag || "")) {
      j = cl[0][1];
      if (/^(licet|oportet)$/.test(lm) && d >= 0) {
        f = { t: /b/.test(low(W[v].w)) ? "im" : "pr", p: PRON(d) };
        q1 = outside(d, f, true);
        if (!q1) { return null; }
        tree(j, z = {});
        for (i = 0; i < M; i++) { if (!s[i] && i !== v) { z[i] = 1; } }
        c = N.infin(W[j].lemma, W[j].w);
        if (!c) { return null; }
        c.p = f.p;
        W[j].r = "verb";
        m = rd(z, [j], W[j].w, W[j].lemma, c, false);
        if (!m) { return no("licet: " + A.why); }
        m.S = N.same(q1.act, []);
        q2 = Y.model(m, words, en);
        if (!q2) { return null; }
        q2.inner = true;
        return N.build(q1, q2, lm === "licet" ? ["may", "may", 0] : ["ought", "must", 0], false, en, words);
      }
      if (HELP[lm] && A.why !== "") {
        /* "somnus senem recreāre potest": what cannot stand there and think of it does it */
        f = A.form(lm, W[v].w, null, W[v].tag);
        if (!f) { return null; }
        /* "vēritās scīrī dēbet": it is known, it does not know */
        c = A.form(W[j].lemma, W[j].w, null, "infinitive");
        if (c && c.inf && c.pass) { f = copy(f); f.pass = true; }
        links.forEach(function (l) { if (l[0] === v) { l[0] = j; } });
        W[j].r = "verb";
        z = [j, v].sort(function (a, b) { return a - b; }).map(function (i) { return W[i].w; }).join(" ");
        m = rd(all, [j, v], z, W[j].lemma, f, false);
        if (!m || !m.S || m.S.kind === "folk" && !m.S.none) { return null; }
        m.more.push([[], HELP[lm]]);
        q1 = Y.model(m, words, en);
        return q1 ? Y.scene(q1, en) : null;
      }
      return null;
    }
    if (cl.length) { return null; }
    if (p >= 0) {
      h = par[p];
      /* "ab eō missum": whoever did it belongs to the participle */
      links.forEach(function (l) { if (l[0] === v && /^(agent|abl)$/.test(W[l[1]].r || "") && /^after (ā|ab)$/.test(W[l[1]].tag || "") && Math.abs(l[1] - p) < 3) { l[0] = p; (kid[p] = kid[p] || []).push(l[1]); W[l[1]].r = "agent"; } });
      tree(p, s);
      l1 = low(W[p].w);
      /* "nōbīs hortandī sunt" */
      if (/nd(us|a|um|ī|ae|ōs|ās|ō|īs|am)$/.test(l1)) {
        if (lm !== "sum" || d < 0 || W[h].r !== "nom") { return null; }
        q1 = outside(d, copy(A.form("sum", W[v].w)), true);
        if (!q1) { return null; }
        z = tree(h, {});
        tree(p, z);
        W[p].r = "verb";
        W[h].r = "acc";
        W[h].pl = A.form("sum", W[v].w).p > 3;
        links = links.filter(function (l) { return !(l[0] === h && l[1] === p) && !(l[0] === v && l[1] === h); });
        links.push([p, h, ""]);
        m = rd(z, [p], W[p].w, W[p].lemma, { t: "pr", p: PRON(d) }, false);
        W[h].r = "nom";
        if (!m || !m.O) { return no("ought: " + A.why); }
        m.O.cs = "nom";
        m.S = N.same(q1.act, []);
        q2 = Y.model(m, words, en);
        if (!q2) { return null; }
        q2.inner = true;
        return N.build(q1, q2, ["ought", "must", 0], false, en, words);
      }
      f = /n(s|tem|tis|tī|tēs|tia|tium|tibus|te)$/.test(l1) ? { t: "pr", p: 3 } : /ūr(us|a|um|ī|ae|ōs|ās|am|ō|īs)$/.test(l1) ? { t: "fu", p: 3 } : { t: "pf", p: 3, pass: !VERB[W[p].lemma].dep && !VERB[W[p].lemma].semi };
      W[p].r = "verb";
      if (/^(videō|audiō|spectō|cernō)$/.test(lm) && W[h].r === "acc" && f.t === "pr") {
        /* "nāvēs proficīscentēs videō": what he sees or hears */
        c = {};
        tree(h, z = {});
        tree(p, z);
        for (i = 0; i < M; i++) { if (!z[i]) { c[i] = 1; } }
        m = rd(c, [v], W[v].w, lm, copy(A.form(lm, W[v].w)), true);
        if (!m || m.O || m.D || (m.S && m.S.kind !== "folk")) { return null; }
        q1 = Y.model(m, words, en);
        if (!q1) { return null; }
        W[h].r = "nom";
        x = low(W[h].w);
        W[h].pl = /^(mē|tē|sē)$/.test(x) ? false : /(ās|ōs|ēs|ūs|īs|a)$/.test(x);
        f.p = W[h].pl ? 6 : 3;
        links = links.filter(function (l) { return !(l[0] === h && l[1] === p) && !(l[1] === h); });
        links.push([p, h, ""]);
        m = rd(z, [p], W[p].w, W[p].lemma, f, false);
        W[h].r = "acc";
        if (!m || !m.S) { return no("seen: " + A.why); }
        m.S.cs = "acc";
        q2 = Y.model(m, words, e);
        if (!q2) { return null; }
        herd(q1, e);
        q2.inner = true;
        return N.build(q1, q2, N.OUT[lm] || ["see", "eye", 1], false, en, words);
      }
      c = {};
      for (i = 0; i < M; i++) { if (!s[i]) { c[i] = 1; } }
      links = links.filter(function (l) { return !(l[0] === h && l[1] === p); });
      m = rd(c, [v], W[v].w, lm, copy(A.form(lm, W[v].w, null, W[v].tag)), false);
      if (!m) { return no("participle: " + A.why); }
      o = ["S", "O", "D", "A", "C"].map(function (k) { return m[k]; }).filter(function (z) { return z && z.i === h; })[0];
      if (!o || o.none) { return null; }
      f.p = o.num > 1 ? 6 : 3;
      z = rd(s, [p], W[p].w, W[p].lemma, f, false);
      if (!z) { return no("participle: " + A.why); }
      x = { i: -1, lem: "", r: "nom", cs: "nom", kind: o.kind, who: o.who, num: o.num, art: o.art, flag: o.flag, pl: o.pl, fem: o.fem, adj: [], all: [], prep: "" };
      if (z.S) { return null; }
      z.S = x;
      if (z.no != null || m.no != null) { return null; }
      q1 = Y.model(m, words, e);
      if (!q1) { return null; }
      q2 = Y.model(z, words, e);
      if (!q2) { return null; }
      herd(q1, e);
      tie(z, q2, m, q1);
      if (q2.act.lem === "is" && q1.act.end && q2.act.who && q2.act.who[0] === q1.act.who[0]) { q2.act.who = q2.act.who.map(plain); }
      if (f.t === "fu") { return cards([{ q: q1 }, { q: q2 }], "so", words, en); }
      if (f.t === "pr") { q2.V.t = q1.V.t; } else if (q1.V.t === "pr") { q2.V.t = "pf"; }
      /* "monitus tamen cucurrit": and yet */
      return cards([{ q: q2 }, { q: q1, pre: W.map(function (y, i) { return y.lemma === "tamen" ? [[i], "", 0.1] : null; }).filter(Boolean) }], W[h].r === "nom" ? tied(f.t === "pr" ? "when" : "so") : "same2", words, en);
    }
    /* "pater mihi rēx est": in my eyes */
    if (lm === "sum" && d >= 0 && /^for whom/.test(W[d].tag || "")) {
      f = copy(A.form("sum", W[v].w));
      q1 = outside(d, f, false);
      if (!q1) { return null; }
      c = {};
      for (i = 0; i < M; i++) { if (!s[i] || i === v) { c[i] = 1; } }
      links = links.filter(function (l) { return l[1] !== d; });
      m = rd(c, [v], W[v].w, lm, f, false);
      if (!m) { return no("eyes: " + A.why); }
      z = m.no;
      if (z != null) { m.no = null; }
      if (W[d].lemma === "suī") { m.S = N.same(q1.act, []); m.S.end = true; }
      q2 = Y.model(m, words, e);
      if (!q2) { return null; }
      if (W[d].lemma !== "suī") { herd(q2, e); }
      q2.inner = true;
      return N.build(q1, q2, ["think", "eye", 1], z != null, en, words, { pre: z != null ? [[[z], "no", 0.1]] : [] });
    }
    return null;
    function PRON(d) { return { "mihi": 1, "tibi": 2, "nōbīs": 4, "vōbīs": 5 }[low(W[d].w)] || (/(īs|ibus|ābus)$/.test(low(W[d].w)) ? 6 : 3); }
  }
  /* "Mātrem amat, eī pāret": his mother is "eī", so she is not the one who obeys */
  function meant(q, o) {
    return [q.m.O, q.m.D, q.m.C].some(function (z) {
      var w;
      if (!z || z.kind !== "folk" || !/^(is|īdem)$/.test(z.lem) || z.num > 1 !== o.num > 1) { return false; }
      w = low(words[z.i].w);
      return /^(eī|eīs|eōrum)$/.test(w) || /^(eam|eās|eā)$/.test(w) === isF(o.who[0]);
    });
  }
  /* somebody whom the other half names is the same one here: the subject that only the ending tells */
  function herd(q, e, from, not, ask) {
    var act = q.act.end ? q.act : q.V.pass && q.pat && q.pat.end ? q.pat : null, o, z, p = q.V.p;
    if (!act || (p !== 3 && p !== 6)) { return ask ? false : true; }
    /* "difficile est": it, not he */
    if (p === 3 && q.key === "be" && q.m.P && q.m.P.isAdj && /\bit (is|was|were|will)\b/.test(e)) { act.kind = "thing"; act.art = "res"; act.flag = "a"; act.num = 1; return ask ? false : true; }
    if (ask) { return true; }
    if (from) {
      for (z = 0; z < 3; z++) {
        o = [from.V.pass ? from.pat : from.act, from.V.pass ? from.act : from.pat, from.rec][z];
        if (o && o.kind === "folk" && !o.end && !o.hid && !o.none && !/^(ego|tu)/.test(o.who[0]) && o.num > 1 === (p === 6) && !(q.pat && q.pat !== act && q.pat.who && q.pat.who[0] === o.who[0]) && !meant(q, o)) {
          act.who = o.who;
          act.num = o.num;
          act.fem = o.fem;
          return true;
        }
        if (z === 0 && o && o.kind === "thing" && !o.none && o.num > 1 === (p === 6) && !(q.pat && q.pat !== act && q.pat.art === o.art)) {
          act.kind = "thing";
          ["art", "flag", "num", "pl", "lem"].forEach(function (k) { act[k] = o[k]; });
          return true;
        }
      }
      if (from.act.end && from.act.who[0] !== "ego" && from.V.p === p) { act.who = from.act.who; return true; }
    }
    if (p === 3 && /\bshe\b/.test(e) && !/\bhe\b/.test(e) || p === 6 && not && not.who && isF(not.who[0])) { act.who = ["illa", "illa2"]; }
    return false;
  }
  /* "She asks whom he serves", "he tells us why they are coming": other people than the one who asks */
  function others(q, q0) {
    var act = q.act.end ? q.act : q.V.pass && q.pat && q.pat.end ? q.pat : null;
    if (!act || act.kind !== "folk" || q.V.p !== 3 && q.V.p !== 6) { return; }
    if (q.V.p === 3 && /\bshe\b.*\bhe\b/.test(e)) { act.who = ["ille"]; }
    if (q.V.p === 3 && /\bhe\b.*\bshe\b/.test(e)) { act.who = ["illa"]; }
    if (q0.act.who && q0.act.who[0] === act.who[0]) { act.who = act.who.map(plain); }
  }
  function plain(z) { return { ille: "vir2", ille2: "civis2", illa: "femina2", illa2: "femina" }[z] || z; }
  /* the one who is asked does it */
  function same(q, o) {
    var act = q.act.end ? q.act : q.V.pass && q.pat && q.pat.end ? q.pat : null;
    if (!act || !o || !(q.V.p === 3 && o.num === 1 || q.V.p === 6 && o.num > 1)) { return false; }
    act.who = o.who;
    act.num = o.num;
    return true;
  }
  /* "eum", "eī": the one whom the other half names */
  /* how a participle hangs together with its sentence: the English says it */
  function tied(s) { return /\b(although|though)\b/.test(e) ? "but" : /\b(since|because)\b/.test(e) ? "because" : /^if\b/.test(e) ? "so" : s; }
  /* "Rēx poētam laudat: hic carmina scrībit": the latter is the poet; "puer illās nōn amat": the roses; "fīliam eius videō": the king's */
  function refer(m, m0) {
    var all = ["S", "O", "D", "A", "C", "T"].map(function (k) { return m0[k]; }).filter(function (o) { return o && o.i >= 0 && !o.none && !/^(ego|tu)/.test((o.who || [""])[0]) && !/^(hic|ille|is|īdem)$/.test(o.lem); });
    all.sort(function (a, b) { return a.i - b.i; });
    function kind(o) {
      var w = low(W[o.i].w), l = o.lem;
      return o.kind === "folk" ? isF(o.who[0]) ? "f" : "m" : /(ae|ās|ārum|am|ā)$/.test(w) || /a$/.test(l) ? "f" : /um$/.test(l) || /men$|us$/.test(l) && /(a|men|us)$/.test(w) ? "n" : /us$/.test(l) ? "m" : "";
    }
    function meantBy(o) {
      var w = low(W[o.i].w), g = /^(illam|eam|hanc|illās|eās|hās|illae|eae|hae|illārum|eārum|hārum|eandem)$/.test(w) ? "f" : /^(ille|is|hic|īdem|illum|eum|hunc|illōs|eōs|hōs|illī|eī|hī|illōrum|eōrum)$/.test(w) && !(o.cs === "dat") ? "m" :
          /^(illud|id|hoc)$/.test(w) ? "n" : /^(illa|ea|haec)$/.test(w) ? o.num > 1 ? "n" : "f" : "", c = all.filter(function (z) { return (z.num > 1) === (o.num > 1) && (!g || !kind(z) || kind(z) === g); });
      return /\blatter\b/.test(e) && /^(hic|haec|hoc)/.test(W[o.i].lemma) ? c[c.length - 1] : c[0];
    }
    ["S", "O", "D", "about", "C", "A"].forEach(function (k) {
      var o = m[k], c;
      if (!o) { return; }
      [o, o.own].forEach(function (z) {
        if (!z || !(z.i >= 0) || !/^(hic|ille|is|īdem)$/.test(z.lem)) { return; }
        c = meantBy(z);
        if (!c) { return; }
        ["kind", "who", "art", "flag", "num", "pl", "fem"].forEach(function (y) { z[y] = c[y]; });
        z.known = true;
      });
    });
    /* "aliī culpant": (him) */
    if (/\((him|her|it|them)\)/.test(e) && !m.O && m0.O) { m.O = copy(m0.O); m.O.i = -1; m.O.all = []; m.O.own = null; }
    /* "Ille scrībit, hic discit": two people, not one and the same */
    if (m.S && m0.S && !m.S.known && m.S.kind === "folk" && m0.S.kind === "folk" && m.S.i >= 0 && m0.S.i >= 0 && m.S.who[0] === m0.S.who[0] && (/^(hic|ille|alius|alter)$/.test(m.S.lem) || (m.S.adj || []).some(function (d) { return /^(hic|ille|alius|alter)$/.test(d[1]); }))) {
      m.S.who = m.S.who.map(function (z) { return { vir: "civis2", vir2: "civis3", civis: "vir2", puer: "puer3", puella: "puella3", nauta: "nauta2", femina: "femina2" }[z] || plain(z); });
    }
  }
  function tie(m, q, m0, q0) {
    [["O", "pat"], ["D", "rec"], ["about", "pat"], ["S", "act"], ["C", ""], ["A", "act"]].forEach(function (z) {
      var o = m[z[0]], w, f, c;
      if (!o || !/^(is|īdem)$/.test(o.lem) || o.kind !== "folk") { return; }
      w = low(words[o.i].w);
      f = /^(eam|eās|eā|ea|eae|eārum)$/.test(w) ? 1 : /^(eum|eōs|is|eō|eōrum)$/.test(w) ? -1 : 0;
      c = [q0.V.pass ? q0.pat : q0.act, q0.V.pass ? q0.act : q0.pat, q0.rec].filter(function (p) {
        return p && p.kind === "folk" && !p.hid && !p.end && !p.none && !/^(ego|tu|quis)/.test(p.who[0]) && (p.num > 1) === (o.num > 1) && (!f || (f > 0) === isF(p.who[0])) &&
          !(q.act !== o && q.act.who && q.act.who[0] === p.who[0]);
      })[0];
      if (c) { o.who = c.who; o.num = c.num; }
    });
  }
  /* "Nēmō est quī sciat", "Sunt quī negent", "Quid est quod metuās" */
  function one() {
    var s = -1, l, r = {}, more = [], S, w;
    for (i = 0; i < M; i++) {
      if (set2[i] || i === main) { continue; }
      l = W[i].lemma;
      if (/^(nēmō|nihil|quis|quid|sōlus|ūnus)$/.test(l) && s < 0) { s = i; } else if (!W[i].r) { more.push(i); } else if (i === ante && s < 0 && A.Lex.THING[l] && !(kid[i] || []).some(function (z) { return z !== rel; })) { s = i; } else { return null; }
    }
    w = low(W[rel].w);
    l = s < 0 ? "" : W[s].lemma;
    r = l === "nēmō" ? { kind: "folk", who: ["nemo"], num: 1, none: true } : l === "nihil" ? { kind: "thing", art: "nihil", flag: "a", num: 1, none: true } :
      l === "quis" && !/^quid$/i.test(low(W[s].w)) ? { kind: "folk", who: ["quis"], num: 1 } : l === "quis" || l === "quid" ? { kind: "thing", art: "quid", flag: "a", num: 1 } :
      l ? { kind: "folk", who: /a$/.test(low(W[s].w)) ? ["illa"] : ["ille"], num: 1 } :
      /^(quae|quās|quōrum)$/.test(w) && /\bthings\b/.test(e) ? { kind: "thing", art: "res", flag: "a", num: 2, pl: true } :
      f1.f.p === 6 ? { kind: "folk", who: /^(quae|quās)$/.test(w) ? ["femina", "femina2"] : ["civis2", "vir2"], num: 2, pl: true } : { kind: "folk", who: ["civis2"], num: 1 };
    if (s >= 0 && s === ante && A.Lex.THING[l]) {
      /* "sunt urbēs quās vīderit": the noun itself */
      W[rel].lemma = W[s].lemma;
      W[rel].w = W[s].w;
    } else { W[rel].fig = r; }
    S = read(2, f2);
    if (!S) { return no("one: " + A.why); }
    o = ["S", "O", "D", "A", "about"].map(function (z) { return S[z]; }).filter(function (z) { return z && z.i === rel; })[0];
    if (!o) { return no("whose"); }
    if (s >= 0) { o.also = { all: [s], cs: "nom" }; }
    if (/^(sōlus|ūnus)$/.test(l)) { o.adj.push([s, "sōlus", 0]); }
    S.more.push([[main].concat(more).sort(function (p, q) { return p - q; }), ""]);
    if (f2.f.sub) { S.verb.t = /^(pr|im)$/.test(f2.f.sub) ? (f1.f.t === "pr" ? "pr" : "im") : "pf"; }
    S = Y.model(S, words, e);
    return S ? Y.scene(S, en) : no(A.why);
  }
};

/* ---------- two panels on the pages of an open book */
var CX = 107, HW = 98, BY = 114, FL = 174, ID = 0;
function cards(ps, link, words, en) {
  var S, LA = words.map(function (w) { return w.w; }).join(" ").replace(/[.!?]\s*$/, ""), cue = words.map(function () { return 0.15; }), t0 = 0.2;
  if (ps.some(function (p) {
    p.q.inner = 2;
    p.q.tight = true;
    p.h = Y.times(p.q);
    return !p.h;
  })) { return no(A.why); }
  ps.forEach(function (p, i) {
    p.x = i ? CX : -CX;
    p.t0 = t0;
    p.style = p.style || "card";
    /* "so that all follow": him who spoke before */
    if (p.q.key === "follow" && !p.q.pat && p.q.act.kind === "folk") { p.q.act.lead = ps[1 - i].q.act; }
    p.look = p.q.V.t === "pr" ? 1 : /^(fu|fp)$/.test(p.q.V.t) || p.q.V.imp ? 2 : 0;
    parts(p.q).forEach(function (z) { z.forEach(function (i) { cue[i] = t0 + p.h.cue[i]; }); });
    (p.pre || []).forEach(function (x) { x[0].forEach(function (i) { cue[i] = t0 + x[2]; }); });
    t0 += p.h.V + 1.7;
  });
  S = { id: "s" + Y.hash(LA), rule: true, T: ps[1].t0 + ps[1].h.T, neg: false, model: ps[0].q, pair: ps, link: link, v: [{ la: LA, en: en, cue: cue, act: ps[1].t0 + ps[1].h.V }] };
  S.build = function (c) { build(c, ps, link, words); };
  S.frame = function (c, t, L, tt) { frame(c, ps, t, L, tt); };
  return S;
}
/* the words of a half, one list for each phrase */
function parts(q) {
  var m = q.m, r = [q.V.w];
  [m.S, m.O, m.D, m.P, m.A, m.C, m.T, m.at, m.to, m.from, m.about, m.N, m.K, m.ship].forEach(function (z) {
    if (z) { r.push(z.all.concat(z.own ? z.own.all : [], z.of ? z.of.all : [])); }
  });
  m.more.forEach(function (x) { r.push(x[0]); });
  return r;
}
function book() {
  var h = '<rect x="-400" y="-10" width="800" height="270" fill="#b78a58"/>', i;
  for (i = 0; i < 5; i++) { h += Sv("M-400," + (12 + i * 54) + "H400", "#96693c", 1.6, 0.6); }
  h += P("#8e2a25", "M-218,6H218V203H-218Z", 2.4);
  h += P("#f7ecd0", "M0,14C-14,7 -60,8 -212,9V196C-60,195 -14,195 0,201Z", 1.8) + P("#f7ecd0", "M0,14C14,7 60,8 212,9V196C60,195 14,195 0,201Z", 1.8);
  return h + '<path d="M0,14C-10,9 -20,9 -30,9V196C-20,196 -10,197 0,201C10,197 20,196 30,196V9C20,9 10,9 0,14Z" fill="#c9a86c" opacity=".28"/>' + Sv("M0,14V201", "#a8834c", 1.6);
}
function build(c, ps, link, words) {
  var g, row = [], z, px, W, tot = 0;
  c.w = grp(c.bg, book());
  g = c.fig;
  c.ps = ps.map(function (p) {
    var b = { p: p }, d, cc = { v: 0, stg: { W: 424, h: 250 } }, tm, y, cid, look = p.look, IW = HW - 8;
    b.p0 = grp(g);
    d = p.style === "cloud" ? G.puff(HW + 2, 68, 13) : "M-" + (HW - 5) + ",-65H" + (HW - 5) + "Q" + HW + ",-65 " + HW + ",-60V60Q" + HW + ",65 " + (HW - 5) + ",65H-" + (HW - 5) + "Q-" + HW +
      ",65 -" + HW + ",60V-60Q-" + HW + ",-65 -" + (HW - 5) + ",-65Z";
    b.p0.innerHTML = '<path d="' + d + '" fill="' + (p.style === "cloud" ? "#fffaf0" : "#fffdf2") + '" stroke="' + (p.style === "cloud" ? LINE : "#a8713c") + '" stroke-width="' +
      (p.style === "cloud" ? 2.4 : 3.2) + '" stroke-linejoin="round"/>' + (p.style === "cloud" ? IW = HW - 17 : 0, look === 0 ? N.photo(IW) : look === 2 ? N.paper(IW) : "");
    z = el("clipPath", { id: "pane" + (++ID) }, b.p0);
    el("path", { d: look !== 1 ? "M-" + IW + ",-65H" + IW + "V57H-" + IW + "Z" : d }, z);
    cid = "url(#pane" + ID + ")";
    z = grp(b.p0);
    z.setAttribute("clip-path", cid);
    if (p.q.key === "sail") { grp(z, N.wave()); }
    if (p.deny) { b.cross = grp(z, Sv("M-74,-47L74,47M74,-47L-74,47", LINE, 15) + Sv("M-74,-47L74,47M74,-47L-74,47", "#c1272d", 9.5)); }
    b.in0 = grp(z);
    ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) { cc[k] = grp(b.in0); });
    tm = { AT: p.h.AT, V: p.h.V, go: p.h.go, neg: false, cue: p.h.cue, fix: p.fix };
    if (!p.fix) {
      y = { v: 0, stg: cc.stg };
      ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) { y[k] = document.createElementNS("http://www.w3.org/2000/svg", "g"); });
      Y.build(y, p.q, tm);
      tm.fix = p.fix = Y.tidy(y, tm);
    }
    Y.build(cc, p.q, tm);
    /* (the sign between the pages lies over their inner edges) */
    if (!p.room) { p.room = N.room(cc, p.q, p.h, IW - 9, 108, 0.42); }
    b.z = p.room[0];
    b.x = p.room[1] + (p.x < 0 ? -7 : 7);
    z = p.help || p.sign;
    if (z && (MARK[z] || SIGN[z])) { b.mark = grp(b.p0, MARK[z] || SIGN[z]); }
    [b.mark, b.cross].forEach(function (g) {
      [].forEach.call(g ? g.querySelectorAll("*") : [], function (e) { ["fill", "stroke"].forEach(function (k) { if (e.getAttribute(k)) { e.style[k] = e.getAttribute(k); } }); });
    });
    b.c = cc;
    cc.row.forEach(function (r) { row.push({ text: r.text, cs: r.cs, dash: r.dash, t0: r.t0 + p.t0, inn: r, b: b }); });
    /* the verb at the head of the page, with its small words */
    b.vb = new G.Verb(c.top, G.esc(Y.clean(p.q.V.text)) + (p.q.V.imp || p.q.V.let ? "!" : ""));
    b.ex = (p.pre || []).map(function (x) {
      return x[1] === "no" ? Y.noPlate(c.top, Y.clean(words[x[0][0]].w), p.t0 + x[2], -1) : Y.wordPlate(c.top, words, x, -1, p.t0 + x[2]);
    }).concat(p.q.m.more.map(function (x) { return Y.wordPlate(c.top, words, x, 1, p.t0 + p.h.V + 0.25); }));
    return b;
  });
  c.link = grp(c.fx, SIGN[link] || SIGN.so || MARK.must);
  z = Math.max(1, 0.62 / (c.stg.h / 250 || 1));
  px = Math.min(25, 17.5 * z);
  W = Math.max(424, Math.min(560, c.stg.W - 18));
  function lay(p) {
    tot = 0;
    row.forEach(function (r) {
      r.g = new G.Tag(c.tags, r.text, r.cs, { px: p });
      tot += r.g.w + 6;
      if (r.dash) {
        r.g.box.setAttribute("fill", "#fffaf0");
        r.g.box.setAttribute("stroke", "#2563c9");
        r.g.box.setAttribute("stroke-dasharray", "5 3");
        r.g.box.setAttribute("stroke-width", 2.2);
        r.g.t.setAttribute("fill", "#2563c9");
      }
    });
  }
  lay(px);
  if (tot > W) { c.tags.textContent = ""; lay(Math.max(12, px * W / tot)); }
  c.row = row;
  c.big = Math.min(1.25, z);
}
function frame(c, ps, t, L, tt) {
  var z;
  c.ps.forEach(function (b) {
    var p = b.p, on = u(t, p.t0 - 0.2, p.t0 + 0.25, E.back), q = t - p.t0 - p.h.V, tw, z, l, r, sum;
    b.p0.style.display = on > 0.01 ? "" : "none";
    b.p0.setAttribute("transform", "translate(" + n(p.x) + " " + n(BY + (p.style === "cloud" ? 1.2 * Math.sin(L * 1.5 + p.x) : 0)) + ") scale(" + n(Math.max(0.001, on)) + ")");
    b.in0.setAttribute("transform", "translate(" + n(b.x) + " " + n(FL - (p.q.key === "lie" || p.q.key === "fall" ? 15 : N.low0(p.q) ? 9 : p.look === 1 ? 0 : 6) - BY - GY * b.z) + ") scale(" + n(b.z) + ")");
    Y.frame(b.c, Math.max(0, Math.min(p.h.T, t - p.t0)), L, Math.max(0, tt - p.t0));
    if (b.cross) { z = u(q, 0.8, 1.05, E.back); b.cross.setAttribute("transform", "scale(" + n(Math.max(0.001, z)) + ")"); b.cross.setAttribute("opacity", 0.75); }
    if (b.mark) { b.mark.setAttribute("transform", "translate(" + n(8 - HW) + " -52) scale(" + n(Math.max(0.001, 1.25 * G.pop(t, p.t0 + 0.3))) + ")"); }
    /* the head of the page: small words, the verb, more small words, all within the page */
    sum = b.vb.w;
    b.ex.forEach(function (o) { sum += o.w + 6; });
    z = Math.min(c.big, 208 / sum);
    l = p.x - sum * z / 2;
    b.ex.filter(function (o) { return o.side < 0; }).forEach(function (o) { put(o, l + o.w * z / 2); l += (o.w + 6) * z; });
    b.vb.at(l + b.vb.w * z / 2, 29, z * G.pop(t, p.t0 + p.h.V));
    l += (b.vb.w + 6) * z;
    b.ex.filter(function (o) { return o.side > 0; }).forEach(function (o) { put(o, l + o.w * z / 2); l += (o.w + 6) * z; });
    function put(o, x) { o.g.setAttribute("transform", "translate(" + n(x) + " 29) scale(" + n(Math.max(0.001, z * G.pop(t, o.t0))) + ")"); }
  });
  c.link.setAttribute("transform", "translate(0 " + BY + ") scale(" + n(Math.max(0.001, 1.5 * G.pop(t, c.ps[1].p.t0 - 0.5))) + ")");
  c.row.forEach(function (r) { r.x = r.b.p.x + r.b.x + r.inn.x * r.b.z; });
  /* (2.47) "cuius": a plate that has not come yet takes no room from the others, and each page keeps to its own half */
  if (c.row.some(function (r) { return r.cs === "gen" && /^(cuius|quōrum|quārum)$/.test(r.text); })) {
    z = c.row.map(function (r) { return { x: r.b.p.x < 0 ? Math.min(r.x, -12) : Math.max(r.x, 12), g: { w: r.g.w * u(t, r.t0 - 0.45, r.t0 - 0.05) } }; });
    Y.settle(z, c.stg.W / 2 - 14);
    c.row.forEach(function (r, i) { r.x = z[i].x; });
  } else { Y.settle(c.row, c.stg.W / 2 - 14); }
  c.row.forEach(function (r) { r.g.at(r.x, PY + 6, G.pop(t, r.t0)); });
}
A.Cards = cards;
})(window);
