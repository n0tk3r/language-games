/* More sentences that act themselves out (2.47), part 13. A phrase that hangs on a noun ("vīta in agrō", "carmen dē Trōiā", "via ad montem") is one
   picture with it, and the phrase has a plate of its own in the color of its case. A second name for the same person ("puellam fīliam poētae") is a
   second plate under the same figure. "dē amīcitiā audiēs": somebody tells of it, and what he tells of stands in his bubble. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, stage0 = A.stage, FX = A.FX, P = K.P, S = K.S, R = Q.R, Ci = Q.Ci, C = K.C, LINE = C.LINE, GY = T.GY, u = G.u, E = G.E, n = K.n,
  WD = "#6f4524", WOOD = "#a8713c", GOLD = "#e2a93c", LEAF = "#7fa650", PAP = "#f6e9c6", STONE = "#e9dcc0", SKIN = "#f5cda8";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
function put(x, y, s, d) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + d + "</g>"; }
function num(a, b) { return a - b; }

/* ---------- pictures */
/* Troy: the walls with their towers, and the horse of wood in front of the gate */
var TROY = P("#e3cfa6", "M-50,0V-44H-43V-39H-37V-44H-30V-32H-23V-37H-15V-32H-7V-37H1V-32H9V-37H17V-32H25V-37H30V-44H37V-39H43V-44H50V0Z", 2) + P("#8a5a34", "M-44,0V-15C-44,-24 -30,-24 -30,-15V0Z", 1.6) + S("M-46,-30H-39M36,-28H44M38,-14H46M-26,-26H-19", "#b99c68", 1.7) +
    P(WOOD, "M-13,-14V-33C-13,-39 -6,-40 0,-39L9,-39L14,-55L19,-60L21,-55L31,-47L29,-41L22,-43L21,-28V-14H15V-25H-6V-14Z", 2) + S("M-13,-33C-20,-32 -20,-24 -18,-19", WD, 3.4) + S("M14,-54L9,-43M-4,-38V-26M4,-38V-26M12,-37V-26", WD, 1.6) + S("M22,-51H22.100", LINE, 2.8) +
    R(-19, -14, 46, 5, "#8a5a34", 1, 1.7) + Ci(-11, -5, 5.5, "#d9b27a", 1.8) + Ci(19, -5, 5.5, "#d9b27a", 1.8) + S("M-11,-5H-10.900M19,-5H19.100", WD, 2.6);
if (!X.Troia) { X.Troia = [TROY, 104, 62, 2]; }
/* an open roll: lines, or what it is about */
var ROLL = P(PAP, "M-27,-26C-10,-31 10,-21 27,-26V20C10,25 -10,15 -27,20Z", 2), RODS = R(-32, -31, 8, 56, GOLD, 3, 1.9) + R(24, -31, 8, 56, GOLD, 3, 1.9),
  NOTE = '<path d="M0,0V-14L8,-17V-3M0,-10L8,-13" fill="none" stroke="#7b181d" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-2.600" cy="0" rx="3.300" ry="2.500" fill="#7b181d"/><ellipse cx="5.400" cy="-3" rx="3.300" ry="2.500" fill="#7b181d"/>';
X.libertroia = [ROLL + put(0, 8, 0.44, X.Troia[0]) + S("M-17,14Q0,11 17,14", "#8a6a44", 1.7) + RODS, 66, 32, 27];
X.carmentroia = [ROLL + put(0, 8, 0.44, X.Troia[0]) + S("M-17,14Q0,11 17,14", "#8a6a44", 1.7) + RODS + put(36, -32, 1.05, NOTE) + put(20, -44, 0.8, NOTE), 72, 48, 27];
/* life in the field: the furrows, the hut, the sun, and the farmer who is glad of it */
X.vitagri = ['<circle r="45" fill="' + GOLD + '" stroke="' + LINE + '" stroke-width="2.200"/><circle r="40" fill="#cfe6ee" stroke="' + LINE + '" stroke-width="1.200"/>' + Ci(17, -24, 6.5, "#ffd75e", 1.6) + S("M17,-34V-37M27,-24H30M24,-31L26.500,-33.500M10,-31L7.500,-33.500", "#e2a93c", 2.2) +
    '<path d="M-40,1C-20,-7 16,-7 40,1A40,40 0 0 1 -40,1Z" fill="#a9bf83" stroke="' + LINE + '" stroke-width="1.500"/><path d="M-34,21C-14,10 14,10 34,21A40,40 0 0 1 -34,21Z" fill="#b98a55" stroke="' + LINE + '" stroke-width="1.400"/>' + S("M-22,20L-26,29M-9,15L-13,37M4,14L3,39M17,16L20,34", "#7d5630", 1.8) +
    R(-31, -14, 21, 16, "#f3e0b8", 0, 1.7) + P("#c8653f", "M-35,-13L-20.500,-26L-6,-13Z", 1.7) + R(-23.5, -7, 6, 9, WD, 2, 1.2) +
    S("M23,17V7M30,15V6", LEAF, 2.4) + P("#ffd75e", "M23,8C19,5 20,0 23,-3C26,0 27,5 23,8ZM30,7C26,4 27,-1 30,-4C33,-1 34,4 30,7Z", 1.2) +
    P("#b3202a", "M-1,19C-1,4 3,-1 7,-1C11,-1 15,4 15,19Z", 1.7) + S("M0,6L-7,-2M14,6L18,-2", SKIN, 3.4) + Ci(7, -8, 7, SKIN, 1.7) + S("M4.500,-9V-8.600M9.500,-9V-8.600", LINE, 1.9) + S("M4,-5.600Q7,-2.800 10,-5.600", LINE, 1.4) + P("#d9b25c", "M-4,-11.500H18L12.500,-13.500C12,-19 2,-19 1.500,-13.500Z", 1.5), 92, 45, 45];
/* a road that leads to the mountain */
/* (narrow where it is far away, broad in front; stones lie on it) */
function mid(t) { return [-34 + 78 * t + 40 * Math.sqrt(t) * Math.sin(t * 5.8), -48 + 47 * Math.pow(t, 1.1), 6 + 34 * t]; }
var ROAD = (function () {
  var l = [], r = [], i, q;
  for (i = 0; i <= 24; i++) { q = mid(i / 24); l.push(n(q[0] - q[2] / 2) + "," + n(q[1])); r.unshift(n(q[0] + q[2] / 2) + "," + n(q[1])); }
  return "M" + l.concat(r).join("L") + "Z";
})();
X.viamons = [P("#a9bf83", "M-78,0C-78,-40 -50,-52 -18,-51C34,-50 76,-34 78,0Z", 2) + put(-36, -46, 0.74, X.mons[0]) + P("#ecd9ae", ROAD, 2) + [[0.2, 1], [0.42, -1], [0.6, 1], [0.74, -1.3], [0.9, 0.9]].map(function (z) {
  var q = mid(z[0]);
  return put(n(q[0] + z[1] * q[2] * 0.2), n(q[1]), n(0.4 + 0.8 * z[0]), P("#a59a8c", "M-5,3L-3.500,-2L.500,-3.500L4.500,-1.500L5,3Z", 1.6));
}).join("") + P("#7fa650", "M-66,-5L-60,-25L-54,-5ZM-53,-2L-48,-18L-43,-2ZM60,-8L64,-24L68,-8Z", 1.7), 112, 54, 2];

/* ---------- a noun and the phrase that belongs to it: [the noun, the small word, the other noun]: their one picture */
function round(d, x, y, r, z) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff6dc" stroke="' + LINE + '" stroke-width="2.200"/>' + put(x, y, z, d); }
X.consbellum = [X.consilium[0] + round(X.bellum[0], 27, -24, 21, 0.62), 84, 45, 30];
var PAIRS = { "vīta in ager": "vitagri a", "cōnsilium dē bellum": "consbellum a n", "liber dē Trōia": "libertroia h", "carmen dē Trōia": "carmentroia h n", "via ad mōns": "viamons g" };
function joined(W, J, en) {
  var h = -1, j = -1, p = -1, V, L, z, o, cs, v = -1, m, r;
  if ((J.box || []).length || W.filter(function (x) { return x.r === "verb"; }).length !== 1) { return null; }
  J.l.forEach(function (l) {
    var x = W[l[1]], q;
    if (x.r !== "abl" && x.r !== "acc" || W[l[0]].r === "abl") { return; }
    q = J.l.filter(function (k) { return k[0] === l[1]; });
    if (q.length !== 1 || W[q[0][1]].r || !/^(in|dē|ad)$/.test(low(W[q[0][1]].w))) { return; }
    /* "dē Trōiā carmen scrīpsit": it goes with the poem */
    if (W[l[0]].r === "verb") { if (W[l[0]].lemma === "scrībō") { J.l.forEach(function (k) { if (k[0] === l[0] && W[k[1]].r === "acc" && PAIRS[W[k[1]].lemma + " " + low(W[q[0][1]].w) + " " + x.lemma]) { h = k[1]; } }); } } else { h = l[0]; }
    j = l[1];
    p = q[0][1];
  });
  if (h < 0 || j < 0 || !(z = PAIRS[W[h].lemma + " " + low(W[p].w) + " " + W[j].lemma])) { return null; }
  V = W.map(copy);
  cs = W[j].r;
  V[h].lemma = "@" + z;
  V[h].pl = W[h].lemma === "liber" && low(W[h].w) === "librī";
  Lex.THING["@" + z] = z;
  /* (the two words are on the plate below) */
  [j, p].forEach(function (i) { V[i].lemma = "ō"; V[i].r = ""; });
  L = J.l.filter(function (l) { return l[1] !== j && l[1] !== p; });
  W.forEach(function (x, i) { if (x.r === "verb") { v = i; } });
  if (W[v].lemma === "scrībō") { V[v].deed = "writeof"; }
  o = stage0(V, { l: L, box: [] }, en);
  if (!o || !o.model) { return null; }
  m = o.model.m;
  r = [m.S, m.O].filter(function (q) { return q && q.i === h; })[0];
  if (!r) { return null; }
  r.of = { all: [p, j].sort(num), pc: cs, cs: cs };
  o.v[0].cue = Y.times(o.model).cue;
  /* (life in the field and the road to the mountain are out in the country) */
  if (/^(vitagri|viamons)/.test(z)) { o.model.d = copy(o.model.d); o.model.d.set = "ager"; }
  return o;
}
/* he writes, and what it is about is seen on the sheet; several books stand there one beside the other */
FX.writeof = { set: "ludus", pos: [-58, 44], f: function (s) {
  var b = s.B, e, q, i, v;
  if (b && b.m > 1) { s.A.x = -152; b.x = -62; }
  FX.write.f(s);
  if (!b || b.folk) { return; }
  if (b.m > 1) {
    /* one roll after the other comes on the shelf */
    s.air.pic("shelf", R(28, -112, 7, 116, WOOD, 1, 2) + R(171, -112, 7, 116, WOOD, 1, 2) + R(24, -4, 158, 8, WOOD, 1, 2) + R(24, -60, 158, 7, WOOD, 1, 2) + R(24, -116, 158, 7, WOOD, 1, 2), 0, GY + 2, 1, 1, 0, s.c.back);
    for (i = 0; i < 4; i++) {
      v = u(s.q, 0.35 + 0.45 * i, 0.7 + 0.45 * i, E.back);
      s.air.pic("roll" + i, b.a[0], i % 2 ? 135 : 71, (i < 2 ? GY - 77 : GY - 21) + 4 * (1 - v), 0.72 * v, 1, 0, s.c.front);
    }
    b.now = [103, GY - 88, 1];
    b.x = 103;
  }
  e = s.air.it.sheet;
  if (e && e.ic && !e.own) { e.own = true; e.ic.setAttribute("transform", "translate(0 -14.500)"); q = b.o.art === "carmentroia"; e.ic.innerHTML = put(q ? -8 : 0, 0, q ? 0.43 : 0.5, X.Troia[0]) + (q ? put(22, -5, 1, NOTE) : ""); }
} };

/* ---------- a second name for the same person */
function again(W, J, en) {
  var a = J.l.filter(function (l) { var h = W[l[0]], x = W[l[1]]; return l[2] === "adj" && h.r && h.r === x.r && /^(nom|acc)$/.test(x.r) && Lex.WHO[h.lemma] && Lex.WHO[x.lemma] && Lex.ADJ[x.lemma] === undefined; }), h, j, v = -1, skip = {}, L, V, f, m, q, o, more, k, z;
  if (a.length !== 1 || (J.box || []).length || !/,/.test(plain(en))) { return null; }
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } });
  if (v < 0 || v > 98) { return null; }
  h = a[0][0];
  j = a[0][1];
  more = [j];
  V = W.map(copy);
  L = [];
  J.l.forEach(function (l) {
    if (l === a[0]) { return; }
    if (l[0] === j) {
      if (l[2] === "of") { L.push([h, l[1], "of"]); } else { more.push(l[1]); }
      return;
    }
    L.push(l.slice());
  });
  more.forEach(function (i) { skip[i] = 1; });
  /* (a Roman man, a farmer: he looks like what he is called) */
  if (/^(amīcus|fīlius)$/.test(W[h].lemma) && /^(vir|agricola)$/.test(W[j].lemma)) { V[h].lemma = W[j].lemma === "vir" ? "cīvis" : W[j].lemma; }
  f = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  if (!f) { return null; }
  m = A.read(V, { l: L, box: [] }, plain(en), { skip: skip, w: [v], lem: W[v].lemma, text: W[v].w, f: f });
  if (!m) { A.why = "again: " + A.why; return null; }
  o = [m.S, m.O].filter(function (z) { return z && z.i === h; })[0];
  if (!o) { return null; }
  more.forEach(function (i) { if (i !== j && Lex.ADJ[W[i].lemma] !== undefined) { o.adj.push([i, W[i].lemma, 0]); } });
  o.also = { all: more.sort(num), cs: W[j].r };
  q = Y.model(m, V, plain(en));
  if (!q) { return null; }
  if (q.key === "see") {
    /* (the two plates stand under him, and not under the one who sees him) */
    q.d = copy(q.d);
    q.d.pos = [-160, 52];
  }
  if (q.key === "have" && q.act === o && o.poss) {
    /* (both plates stand under the sons, and not under the one whose sons they are) */
    q.put = function (put, s) { s.A.x = -40; s.B.x = 100; s.own.forEach(function (z) { if (z.k === "A" && z.w.extra) { z.w.x = z.x = -180; } }); };
  }
  return Y.scene(q, en);
}

/* ---------- to hear about it: somebody tells of it */
function teller(s, x) {
  var e = s.told;
  if (!e) { e = s.told = new T.Folk(s.c.fig, { who: ["umbra"], num: 1, adj: [] }); }
  e.x = x;
  e.f = -1;
  e.p = { mouth: Math.sin(s.L * 9) > -0.2 ? "open" : "o", look: [0.8, 0], F: [30, -54 + 4 * Math.sin(s.L * 4)], n: [-14, -30], lean: 3 };
  e.show(1);
  e.commit(s.L);
  return e;
}
function bubble(w, h) {
  return "M" + (w - 12) + ",-" + h + "H-" + (w - 12) + "Q-" + w + ",-" + h + " -" + w + ",-" + (h - 12) + "V" + (h - 12) + "Q-" + w + "," + h + " -" + (w - 12) + "," + h + "H" + (w - 12) + "Q" + w + "," + h + " " + w + "," + (h - 12) + "V4L" + (w + 20) + ",0L" + w + ",-14V-" + (h - 12) + "Q" + w + ",-" + h + " " + (w - 12) + ",-" + h + "Z";
}
FX.hearof = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.35), on = u(s.q, -0.35, 0.05, E.back), z, cx = 4, cy = 104, W = 70, g, k, w;
  a.x = -122;
  a.p.F = T.mix2([15.5, -23], [27, -64], v);
  a.p.fb = 1;
  a.p.head = 7 * v;
  a.p.lean = 5 * v;
  a.p.look = [0.8, -0.2];
  if (s.q > 1.4) { a.p.eyes = "happy"; }
  teller(s, 134);
  z = T.pic(b);
  w = (b.o.adj || []).length ? -11 : 0;
  g = s.air.get("told", function () {
    var o = K.grp(s.c.fx);
    k = Math.min(112 / z[1], 78 / (z[2] + z[3]));
    o.innerHTML = '<path d="' + bubble(W, 47) + '" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.400" stroke-linejoin="round"/>' + put(w, n((z[2] - z[3]) / 2 * k), n(k), z[0]);
    return o;
  });
  g.style.display = on > 0.01 ? "" : "none";
  g.setAttribute("transform", "translate(" + cx + " " + cy + ") scale(" + n(Math.max(0.001, on)) + ")");
  s.cloudAt = [cx, cy, on];
} };
function told(W, J, en) {
  var v = -1, o = -1, p = -1, c = -1, V, L, m, q, m2, q2, i, s1 = {}, s2 = {}, h, b0, f0, f;
  if ((J.box || []).length || !/\bhears?\b.*\babout\b/i.test(plain(en))) { return null; }
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } });
  if (v < 0 || v > 98 || W[v].lemma !== "audiō") { return null; }
  J.l.forEach(function (l) { if (W[l[1]].r === "abl" && l[0] === v) { J.l.forEach(function (k) { if (k[0] === l[1] && low(W[k[1]].w) === "dē") { o = l[1]; p = k[1]; } }); } });
  if (o < 0) { return null; }
  V = W.map(copy);
  L = J.l.map(function (l) { return l.slice(); });
  L.forEach(function (l) { if (l[0] === o && l[2] === "adj" && W[l[1]].r === "abl" && Lex.VERB[W[l[1]].lemma]) { c = l[1]; } });
  f = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  if (!f || f.pass) { return null; }
  if (c < 0) {
    /* "dē amīcitiā audiēs", "dē cīvibus fortibus audit" */
    V[v].deed = "hearof";
    V[o].r = "acc";
    V[o].pl = /(īs|bus)$/.test(low(W[o].w));
    m = A.read(V, { l: L.filter(function (l) { return l[1] !== p; }), box: [] }, plain(en), (s1[p] = 1, { skip: s1, w: [v], lem: "audiō", text: W[v].w, f: f }));
    if (!m || !m.O) { return null; }
    m.O.all = m.O.all.concat(p).sort(num);
    m.O.cs = "abl";
    q = Y.model(m, V, plain(en));
    return q ? Y.scene(q, en) : null;
  }
  /* "dē nautā dōnum exspectante audīmus": what he does stands in the bubble */
  if (!/nte$/.test(low(W[c].w))) { return null; }
  for (i = 0; i < W.length; i++) { if (i !== v) { s1[i] = 1; } }
  s2[v] = 1;
  m = A.read(V, { l: [], box: [] }, plain(en), { skip: s1, w: [v], lem: "audiō", text: W[v].w, f: copy(f), main: true });
  q = m && Y.model(m, V, plain(en));
  if (!q) { return null; }
  V[o].r = "nom";
  V[o].pl = false;
  V[c].r = "verb";
  L = L.filter(function (l) { return l[0] !== v && !(l[0] === o && l[1] === c); }).concat([[c, o, ""]]);
  m2 = A.read(V, { l: L, box: [] }, plain(en), { skip: s2, w: [c], lem: W[c].lemma, text: W[c].w, f: { t: "pr", p: 3 } });
  if (!m2 || !m2.S) { A.why = "told: " + A.why; return null; }
  m2.S.cs = "abl";
  q2 = Y.model(m2, V, plain(en));
  if (!q2) { return null; }
  q2.inner = true;
  h = N.build(q, q2, ["hear", "ear", 1], false, en, V, { w: 100, x: 8 });
  if (!h) { return null; }
  b0 = h.build;
  h.build = function (c) {
    var e;
    b0(c);
    e = c.s.nest.p.firstChild;
    e.setAttribute("d", bubble(100, 66));
    e.setAttribute("stroke", LINE);
    e.setAttribute("stroke-width", 2.4);
    e.setAttribute("fill", "#fffaf0");
  };
  f0 = h.frame;
  h.frame = function (c, t, L, tt) { f0(c, t, L, tt); c.s.air.waves("snd", 0, 0, 0, -1); teller(c.s, 172); };
  return h;
}

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [again, joined, told];

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    A.why = "";
    h = KINDS[i](W, J, en);
    if (h) { return h; }
    if (A.why && /^(again|told)/.test(A.why)) { why = A.why; }
  }
  A.why = why;
  return null;
};
})(typeof window === "undefined" ? global : window);
