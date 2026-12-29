/* More sentences that act themselves out (2.47), part 22. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [], u = G.u, E = G.E, LINE = K.C.LINE, GY = T.GY, mix = G.mix, mix2 = T.mix2;
function words(W) { return W.map(copy); }
function near(q, pos) { var d = copy(q.d); d.pos = pos; q.d = d; }
function find(W, l) { var r = -1; W.forEach(function (x, i) { if (x.lemma === l) { r = r < 0 ? i : 99; } }); return r > 98 ? -1 : r; }

/* ---- "laude dignus": the wreath of praise is what somebody has earned; it stands after the equals sign, with a rosette for "worthy" */
SIGN["@worthy"] = Q.B(K.S("M-3.500,2L-6,9.500M3.500,2L6,9.500", "#c1272d", 3.4) + '<circle cy="-2.200" r="6.600" fill="#ffd75e" stroke="' + LINE + '" stroke-width="1.500"/>' + K.S("M-3,-2.200L-.7,.300L3.400,-4.600", "#8e2a25", 2));
Lex.ADJ["@worthy"] = "+@worthy";
/* (a dotted way from the wreath to the head of the one who has earned it) */
function due(h) {
  var b0 = h.build, f0 = h.frame;
  h.build = function (c) { b0(c); c.due = K.grp(c.s.c.fx); };
  h.frame = function (c, t, L, tt) {
    var s, a, v, x0, y0, x1, y1, i, k, d = "", g = [], p;
    f0(c, t, L, tt);
    s = c.s;
    a = s.A;
    v = u(s.q, 1, 1.9);
    if (!a || !a.folk) { return; }
    x0 = s.rx - 26; y0 = GY - 116;
    p = a.top();
    x1 = p[0] + a.wide / 2 + 1; y1 = p[1] + 7;
    for (i = 0; v > 0 && i <= 12 * v; i++) { k = i / 12; g.push([(1 - k) * (1 - k) * x0 + 2 * k * (1 - k) * (x0 + x1) / 2 + k * k * x1, (1 - k) * (1 - k) * y0 + 2 * k * (1 - k) * (Math.min(y0, y1) - 26) + k * k * y1]); }
    g.forEach(function (z, i) { if (i % 2 === 0 && i < 11) { d += '<circle cx="' + K.n(z[0]) + '" cy="' + K.n(z[1]) + '" r="3.300" fill="#e2a93c" stroke="' + LINE + '" stroke-width="1.300"/>'; } });
    if (v >= 1) { d += '<path d="M-7,-5L8,0L-7,5Z" transform="translate(' + K.n(x1 + 2) + " " + K.n(y1 - 2) + ') rotate(146)" fill="#e2a93c" stroke="' + LINE + '" stroke-width="1.500" stroke-linejoin="round"/>'; a.p.eyes = "happy"; a.p.mouth = "open"; a.commit(L); }
    c.due.innerHTML = d;
  };
}
KINDS.push(function (W, J, en) {
  var l = find(W, "laus"), d = find(W, "dignus"), v = find(W, "sum"), V, h;
  if (l < 0 || d < 0 || v < 0 || W[l].r !== "abl" || W[d].r !== "nom" || (J.box || []).length || !J.l.some(function (x) { return x[0] === d && x[1] === l; })) { return null; }
  V = words(W);
  V[l].r = "pred";
  V[l].pl = false;
  V[d].lemma = "@worthy";
  h = stage0(V, { l: J.l.filter(function (x) { return x[1] !== d && x[1] !== l; }).concat([[v, l, ""], [l, d, "adj"]]), box: [] }, en);
  if (!h) { return null; }
  if (!h.model.m.P || h.model.m.P.i !== l) { A.why = "worthy of"; return null; }
  /* each of the two words has the color of its own case */
  h.model.m.P.pc = h.model.m.P.cs = "abl";
  h.model.m.P.all = [l];
  h.model.m.P.of = { all: [d], pc: "nom", cs: "nom" };
  due(h);
  return h;
});

/* ---- "dummodo nē": the page of the condition is crossed out */
KINDS.push(function (W, J, en) {
  var i = find(W, "dummodo"), V;
  if (i < 0 || !W[i + 1] || W[i + 1].lemma !== "nē") { return null; }
  V = words(W);
  V[i + 1].lemma = "nōn";
  return stage0(V, J, en);
});

/* ---- "plūs timet quam pauper": "more" on a plate beside the verb, and the other one on his own page */
Lex.ADV["@plūs"] = "=multus:1";
KINDS.push(function (W, J, en) {
  var i = find(W, "multus"), V;
  if (i < 0 || W[i].r || low(W[i].w) !== "plūs" || find(W, "quam") < 0) { return null; }
  V = words(W);
  V[i].lemma = "@plūs";
  return stage0(V, J, en);
});

/* ---- "ut multa cognōscant" */
KINDS.push(function (W, J, en) {
  var i = find(W, "(cog)nōscō"), V, h;
  if (i < 0 || !/^cog/.test(low(W[i].w)) || !W.some(function (x) { return x.lemma === "ut"; })) { return null; }
  V = words(W);
  V[i].lemma = "cognōscō";
  h = stage0(V, J, en);
  /* (close together, so that they are large enough on their page) */
  if (h && h.pair) { near(h.pair[1].q, [-62, 58]); }
  return h;
});

/* ---- "tam fūrtim ēgit": on tiptoe, a finger on the lips */
A.FX.sneak = { f: function (s) {
  var a = s.A, v = u(s.q, -0.1, 0.3), k = Math.sin(s.L * 4.2), up = Math.max(0, k), dn = Math.max(0, -k);
  if (!a.folk) { return; }
  a.p.x = mix(a.x - 26, a.x + 26, u(s.q, -0.4, 2.6, E.sine));
  a.p.ln = [-6 + 7 * up * v, 3.5 * v + 6 * up * v, 24 * v];
  a.p.lf = [6 + 7 * dn * v, 3.5 * v + 6 * dn * v, 24 * v];
  a.p.bob = (4 + 1.5 * Math.abs(k)) * v;
  a.p.F = mix2([15.5, -23], [7, -57], v);
  a.p.n = mix2([-16, -23], [-24, -40], v);
  a.p.lean = 7 * v;
  a.p.look = [0.9 * Math.sin(s.L * 1.7), 0];
  a.p.mouth = v > 0.4 ? "o" : "flat";
  a.p.brow = -6 * v;
  a.commit(s.L);
  a.done = true;
} };
KINDS.push(function (W, J, en) {
  var i = find(W, "agō"), V;
  if (i < 0 || find(W, "fūrtim") < 0 || J.l.some(function (l) { return l[0] === i && W[l[1]].r === "acc"; })) { return null; }
  V = words(W);
  V[i].deed = "sneak";
  return stage0(V, J, en);
});

/* ---- "tanta fēcit ut": so many and so great things */
KINDS.push(function (W, J, en) {
  var i = find(W, "tantus"), V, h, b0;
  if (i < 0 || W[i].r !== "acc" || low(W[i].w) !== "tanta" || !J.l.some(function (l) { return l[1] === i && l[2] === "" && W[l[0]].r === "verb"; })) { return null; }
  V = words(W);
  V[i].fig = { kind: "thing", art: "res", flag: "a", num: 3, pl: true };
  h = stage0(V, J, en);
  if (h && h.pair && h.pair[0].q.m.O) { h.pair[0].q.m.O.adj.push([i, "tantus", 0]); near(h.pair[0].q, [-78, 30]); }
  if (h && h.pair) {
    b0 = h.build;
    /* (the sign of "so great" stands over them, not on the last of them) */
    h.build = function (c) { b0(c); c.ps[0].c.s.signs.forEach(function (g) { if (g.e && !g.e.folk) { g.up = true; } }); };
  }
  return h;
});

/* ---- "nōn comprehendō quid dīcās", "expōne cūr dubitēs": one who does not understand looks like one who does not know, and to explain is to say */
KINDS.push(function (W, J, en) {
  var c = find(W, "comprehendō"), x = find(W, "expōnō"), n = find(W, "nōn"), i = c < 0 ? x : c, F = A.form, V, h, b0;
  if (i < 0 || W[i].r !== "verb" || !J.l.some(function (l) { return l[0] === i && l[2] === "cl"; }) || !W.some(function (y) { return !y.r && /^(cūr|ubi|unde|quandō|quōmodo)$/.test(y.lemma) || y.lemma === "quis"; })) { return null; }
  if (c >= 0 && (n < 0 || n !== c - 1)) { return null; }
  if (x >= 0 && !/^expōn(e|ite)$/.test(low(W[x].w))) { return null; }
  V = words(W);
  V[i].lemma = c >= 0 ? "nesciō" : "dīcō";
  if (c >= 0) { V[n].lemma = "@nōn"; V[n].sign = "no"; }
  A.form = function (l, w, a, t) { return low(w) === low(W[i].w) ? F(W[i].lemma, w, a, t) : F(l, w, a, t); };
  try { h = stage0(V, J, en); } finally { A.form = F; }
  if (!h || !h.model || !h.model.sub) { return h; }
  /* (whoever hesitates has a sign over the head: it stays below the plates) */
  if (h.model.sub.key === "doubt") { h.model.sub.room = [0.7, 0, 0]; }
  if (c >= 0) {
    /* "nōn" on red before its verb */
    b0 = h.build;
    h.build = function (q) {
      var e;
      b0(q);
      e = (q.extra || []).filter(function (o) { return o.side === 1; })[0];
      if (!e) { return; }
      e.g.remove();
      q.extra[q.extra.indexOf(e)] = Y.noPlate(q.top, Y.clean(W[n].w), e.t0 - 0.6, -1);
      /* (both verbs and their small words fit side by side) */
      q.big = Math.min(q.big, (q.stg.W - 40) / (q.vb.w + 0.86 * q.sub.vb.w + q.extra.reduce(function (z, o) { return z + (o.w + 7) * (o.side < -1 ? 0.86 : 1); }, 0)));
    };
  }
  return h;
});

/* ---- "tantam fidem habet quantam ego": each has a page, and what they have is as great on both */
KINDS.push(function (W, J, en) {
  var t = find(W, "tantus"), k = find(W, "quantus"), M = W.length, o = -1, s = -1, v = -1, V, L, a = {}, b = {}, m1, m2, q1, q2, h, b0, i;
  if (t < 0 || k < 0 || W[t].r !== "acc" || W[k].r !== "acc" || (J.box || []).length || J.l.some(function (l) { return l[2] === "cl"; })) { return null; }
  J.l.forEach(function (l) { if (l[1] === t && l[2] === "adj") { o = l[0]; } });
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } if (i > k && x.lemma === "ego" && x.r === "nom") { s = i; } });
  if (o < 0 || s < 0 || v < 0 || v > 98 || !A.form(W[v].lemma, W[v].w) || !J.l.some(function (l) { return l[0] === v && l[1] === o; })) { return null; }
  V = words(W);
  V[k].lemma = W[o].lemma;
  V[k].tag = "";
  V.push({ w: "", lemma: W[v].lemma, r: "verb" });
  L = J.l.filter(function (l) { return l[1] !== k; }).map(function (l) { return l.slice(); }).concat([[M, s, ""], [M, k, ""]]);
  for (i = 0; i <= M; i++) { (i === s || i === k || i === M ? a : b)[i] = 1; }
  m1 = A.read(V, { l: L, box: [] }, en, { skip: a, w: [v], lem: W[v].lemma, text: W[v].w, f: copy(A.form(W[v].lemma, W[v].w)) });
  m2 = m1 && A.read(V, { l: L, box: [] }, en, { skip: b, w: [M], lem: W[v].lemma, text: "", f: { t: A.form(W[v].lemma, W[v].w).t, p: 1 } });
  if (!m1 || !m2 || !m1.O || !m2.O) { return null; }
  m2.O.adj = [[k, "quantus", 0]];
  q1 = Y.model(m1, V, en);
  q2 = q1 && Y.model(m2, V, en);
  h = q2 ? A.Cards([{ q: q1, pre: [] }, { q: q2, pre: [] }], "same2", V, en) : null;
  if (!h) { return null; }
  h.v[0].cue.length = M;
  h.v[0].la = Y.clean(W.map(function (x) { return x.w; }).join(" "));
  b0 = h.build;
  /* (his "habeō" is not said: no plate for it) */
  h.build = function (c) { b0(c); c.ps[1].vb.root.style.display = "none"; };
  return h;
});
/* ---- a word group without a verb, in the genitive or the dative: what the ending alone says. "Virī avārī": a ribbon leads from him to an empty
   place, something of his; "frātrī meō": an open hand holds a gift out to him. The whole group stands on one plate, and there is no verb. */
Lex.THING["@genus"] = "@genera a";
/* the whole day: one arc, and on it the sun that rises, stands high and goes down */
Lex.THING["@wholeday"] = "@wholeday a";
X["@wholeday"] = ['<path d="M-42,22A42,42 0 0 1 42,22" fill="none" stroke="#b9791f" stroke-width="2.600" stroke-dasharray="6 5" stroke-linecap="round"/>' + K.S("M-54,31H54", LINE, 2.6) +
  [[-42, 22, 0.42], [0, -20, 0.68], [42, 22, 0.42]].map(function (z) { return '<g transform="translate(' + z[0] + " " + z[1] + ") scale(" + z[2] + ')">' + X.dies[0] + "</g>"; }).join(""), 108, 40, 33];
X["@genera"] = [[[-15, -15, '<path d="' + K.star(0, 0, 9, 4) + '" fill="#ffd75e" stroke="' + LINE + '" stroke-width="1.500"/>'], [15, -15, K.P("#8fc7d8", "M-9,0C-5,-7 3,-6 6,-1L10,-5V5L6,1C3,6 -5,7 -9,0Z", 1.5) + '<circle cx="-4" cy="-1.300" r="1.200" fill="' + LINE + '"/>'],
  [-15, 15, K.P("#6fa35a", "M-7,7C-9,-3 -1,-9 8,-8C9,1 3,9 -7,7Z", 1.5) + K.S("M-8,9L3,-3", LINE, 1.4)], [15, 15, K.P("#e2584f", "M0,-4C3,-8 9,-6 8,0C7,6 3,9 0,8C-3,9 -7,6 -8,0C-9,-6 -3,-8 0,-4Z", 1.5) + K.S("M0,-4C0,-7 1,-9 3,-10", LINE, 1.6)]]
  .map(function (z) { return '<g transform="translate(' + z[0] + " " + z[1] + ')"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.700"/>' + z[2] + "</g>"; }).join(""), 62, 30, 30];
Lex.CROWD["@gentium"] = "civis scriptor servus agricola";
SIGN["@soon"] = Q.B(K.S("M-8,0H3", "#2563c9", 2.6).replace("<path", '<path stroke-dasharray="3.200 3"') + K.S("M1.500,-5L7,0L1.500,5", "#2563c9", 2.6));
Lex.ADJ["@soon"] = "+@soon";
/* "such": a hand that points at them, in a round of its own (loose, it would stand behind the empty place) */
SIGN["@such"] = Q.B('<g transform="translate(-9 0)"><path d="M0,-1.500C0,-3.600 2,-3.600 3,-3.600H9C10,-6 13,-6 15,-6H18V6H12C9,6 8,4 8,1H3C1,1 0,0.500 0,-1.500Z" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.700" stroke-linejoin="round"/></g>');
Lex.ADJ["@such"] = "+@such";
/* (she reads: without the cloud, which would hide the empty place) */
A.FX.groupread = { f: function (s) { var k = s.denied; s.denied = true; A.FX.read.f(s); s.denied = k; } };
A.FX.group = { f: function (s) {
  var a = s.A, g = s.play.group, v = u(s.q, -0.2, 0.4);
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  if (g.give) {
    v = u(s.q, 0.5, 1);
    a.p.F = mix2([15.5, -23], [30, -46], v);
    a.p.n = mix2([-16, -23], [18, -40], v);
    a.p.mouth = v > 0.5 ? "open" : "smile";
    a.p.blush = mix(0.42, 0.9, v);
    if (g.cross) { a.p.mouth = "flat"; a.p.browY = 0; a.p.blush = 0.3; }
  } else {
    a.p.n = mix2([-16, -23], [-13, -34], v);
    a.p.mouth = "smile";
  }
} };
function group(W, J, en) {
  var M = W.length, c = "", n = -1, V, L, m, q, h, d, b0, f0, pl, mode = {}, i, w;
  if (M < 2 || M > 3 || (J.box || []).length || !/^\W*(<b>)?(of|to)\b/i.test(en || "")) { return null; }
  for (i = 0; i < M; i++) { if (!/^(gen|dat)$/.test(W[i].r || "") || c && c !== W[i].r) { return null; } c = W[i].r; }
  if (J.l.length !== M - 1 || J.l.some(function (l) { return l[2] !== "adj"; })) { return null; }
  n = J.l[0][0];
  if (J.l.some(function (l) { return l[0] !== n; })) { return null; }
  w = low(W[n].w);
  pl = c === "gen" ? /um$/.test(w) : /(īs|bus)$/.test(w);
  V = words(W);
  d = "group";
  V.forEach(function (x, i) {
    x.r = "nom";
    if (i === n) { return; }
    if (x.lemma === "neuter") { x.lemma = "@app"; pl = true; mode.neither = true; }
    if (x.lemma === "omnis" && !pl) { x.lemma = "ūniversus"; }
    if (x.lemma === "legō" && /^legent/.test(low(x.w))) { x.lemma = "@app"; d = "groupread"; }
    if (x.lemma === "tālis") { x.lemma = "@such"; }
    if (x.lemma === "īrātus") { mode.cross = true; }
    if (x.lemma === "veniō" && /^ventūr/.test(low(x.w))) { x.lemma = "@soon"; }
  });
  if (W[n].lemma === "diēs" && !pl && W.some(function (x) { return x.lemma === "tōtus"; })) { V[n].lemma = "@wholeday"; }
  V[n].lemma = { genus: "@genus", "gēns": "@gentium" }[W[n].lemma] || V[n].lemma;
  V[n].pl = pl;
  mode.give = c === "dat";
  V.push({ w: "", lemma: "maneō", r: "verb", deed: d });
  L = J.l.concat([[M, n, ""]]);
  m = A.read(V, { l: L, box: [] }, "", { skip: {}, w: [M], lem: "maneō", text: "", f: { t: "pr", p: pl ? 6 : 3 } });
  if (!m || !m.S) { A.why = "group: " + A.why; return null; }
  m.S.cs = c;
  q = Y.model(m, V, "");
  if (!q) { A.why = "group: " + A.why; return null; }
  q.group = mode;
  q.V.text = "";
  q.d = copy(q.d);
  q.d.pos = [m.S.owner ? -14 : -56, 0];
  /* (a thing stands before an open sky, not before a tree or a house) */
  if (q.act.kind !== "folk") { q.d.set = V[n].lemma === "@wholeday" ? "ager" : /^(via|equus|trānsitus)$/.test(W[n].lemma) ? "via" : m.S.owner ? "" : "forum"; }
  h = Y.scene(q, en);
  if (!h) { return null; }
  h.v[0].la = Y.clean(W.map(function (x) { return x.w; }).join(" "));
  h.v[0].cue.length = M;
  b0 = h.build;
  f0 = h.frame;
  h.build = function (z) {
    var s, a, g;
    b0(z);
    s = z.s;
    a = s.A;
    if (mode.give) {
      a.x = m.S.owner ? 52 : 66;
      a.f = -1;
      s.own.forEach(function (o) { if (!o.back) { o.w.x = o.x = a.x + ((a.wide || a.w) + (o.w.wide || o.w.w)) / 2 + 6; o.w.f = -1; } });
      z.gift = K.grp(s.c.front, HAND2 + '<g transform="translate(20 -21) scale(.900)">' + X.donum[0] + "</g>");
    } else {
      z.blank = K.grp(s.c.back, '<rect x="-31" y="-31" width="62" height="62" rx="12" fill="#fffaf0" fill-opacity=".78" stroke="' + LINE + '" stroke-width="2.600" stroke-dasharray="7 5" stroke-linecap="round"/>');
      g = K.grp(s.c.front);
      z.rib = [K.el("path", { fill: "none", stroke: "#7a3f00", "stroke-width": 5.4, "stroke-linecap": "round" }, g), K.el("path", { fill: "none", stroke: "#f59a2e", "stroke-width": 2.8, "stroke-linecap": "round" }, g)];
      z.bow = K.grp(g, BOW);
      if (mode.neither) { z.none = K.grp(g, K.S("M-11,-11L11,11M11,-11L-11,11", LINE, 9.5) + K.S("M-11,-11L11,11M11,-11L-11,11", "#c1272d", 5.6)); }
    }
  };
  h.frame = function (z, t, L, tt) {
    var s, a, p, r, v, g, x, wv = 4 * Math.sin(L * 2.2), on, half;
    f0(z, t, L, tt);
    s = z.s;
    a = s.A;
    half = (a.wide || a.w * (a.now ? a.now[2] : 1)) / 2;
    if (mode.give) {
      v = u(t, s.V - 0.4, s.V + 0.7, E.out);
      x = mix(-262, a.x - half - 62, v);
      z.gift.setAttribute("transform", "translate(" + K.n(x) + " " + K.n(GY - 42 + 2 * Math.sin(L * 1.9)) + ")");
      return;
    }
    x = Math.max(74, a.x + half + 62);
    x = Math.min(164, x);
    on = G.pop(t, s.V - 0.3);
    z.blank.setAttribute("transform", "translate(" + K.n(x) + " " + K.n(GY - 58) + ") scale(" + K.n(Math.max(0.001, on)) + ")");
    p = a.folk ? a.pt(12, -42) : W[n].lemma === "equus" ? [a.now[0] + half * 0.42, a.mid()[1] - 2] : [a.now[0] + half * 0.78, a.mid()[1] + 9];
    r = [x - 31, GY - 54];
    v = u(t, s.V, s.V + 0.6);
    g = z.rib[0].parentNode;
    g.style.display = v > 0 ? "" : "none";
    if (v <= 0) { return; }
    t = "M" + K.n(p[0]) + "," + K.n(p[1]) + "Q" + K.n(mix(p[0], r[0], 0.5) + wv) + "," + K.n(Math.max(p[1], r[1]) + 20 - wv) + " " + K.n(mix(p[0], r[0], v)) + "," + K.n(mix(p[1], r[1], v));
    z.rib.forEach(function (e) { e.setAttribute("d", t); });
    on = u(tt, s.V + 0.5, s.V + 0.8, E.back);
    z.bow.setAttribute("transform", "translate(" + K.n(r[0]) + " " + K.n(r[1]) + ") scale(" + K.n(Math.max(0.001, 0.86 * on)) + ")");
    if (z.none) { on = u(tt, s.V + 1, s.V + 1.25, E.back); z.none.setAttribute("transform", "translate(" + K.n(mix(p[0], r[0], 0.5)) + " " + K.n(mix(p[1], r[1], 0.5) + 10) + ") scale(" + K.n(Math.max(0.001, 1.15 * on)) + ")"); }
  };
  return h;
}
var BOW = '<path d="M0,0C-6,-11 -19,-12 -18,-1C-17,8 -6,7 0,0C6,-11 19,-12 18,-1C17,8 6,7 0,0ZM-2,2L-9,17L-4,15L-1,19ZM2,2L9,17L4,15L1,19Z" fill="#f59a2e" stroke="#7a3f00" stroke-width="1.800" stroke-linejoin="round"/><circle r="4" fill="#ffc06a" stroke="#7a3f00" stroke-width="1.600"/>',
  HAND2 = '<path d="M-420,4H-30C-22,-2 -14,-4 -6,-4C-6,-12 4,-16 7,-10C8,-6 5,-3 6,0H40C48,0 48,10 40,11L16,14C8,20 -16,24 -30,19H-420Z" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.400" stroke-dasharray="7 5" stroke-linejoin="round" stroke-linecap="round"/>';
KINDS.push(group);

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
void X;
})(typeof window === "undefined" ? global : window);
