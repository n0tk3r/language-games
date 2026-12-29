/* More sentences that act themselves out (2.47), part 17: the passive, what something is done with, and kinds of things. "Poēta iūdex appellātus
   est" (somebody hangs the new name on him), "Puerī frūctibus satiantur" (the fruit is the tool), "Multa genera rosārum" (roses of several
   colors), "Manus poētārum" (a band, not a hand), "Ā magistrō scrībere iubēris" (who is ordered has the plate of the nominative). */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var Lex = A.Lex, K = A.Cast, Q = A.Pic, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
function find(W, f) { var r = -1; W.forEach(function (x, i) { if (r < 0 && f(x, i)) { r = i; } }); return r; }
function lem(W, l, r) { return find(W, function (x) { return x.lemma === l && (r == null || x.r === r); }); }
function links(J) { return J.l.map(function (l) { return l.slice(); }); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [];

/* "Cūr miserī vidēminī?": only the ending says who they are; what they seem to be is their sign */
KINDS.push(function (W, J, en) {
  var v = lem(W, "videor", "verb"), p, V;
  if (v < 0 || !/(ris|minī)$/.test(low(W[v].w))) { return null; }
  p = J.l.filter(function (l) { return l[0] === v; });
  if (p.length !== 1 || W[p[0][1]].r !== "nom" || Lex.ADJ[W[p[0][1]].lemma] === undefined) { return null; }
  V = W.map(copy);
  V[p[0][1]].r = "pred";
  V[v].deed = "be";
  return stage0(V, { l: links(J), box: [] }, en);
});

/* "Poēta iūdex appellātus est": who gives him the name is not said */
KINDS.push(function (W, J, en) {
  var v = lem(W, "appellō", "verb"), o, V, h, b0;
  if (v < 0 || !/(tus|ta|tī|tae) (est|sunt)$/.test(low(W[v].w))) { return null; }
  o = J.l.filter(function (l) { return l[0] === v && W[l[1]].r === "nom"; });
  if (o.length !== 2 || J.l.length !== 2) { return null; }
  V = W.map(copy);
  V[v].deed = "name";
  V[o[1][1]].aside = "eq";
  V[o[1][1]].called = 1;
  h = stage0(V, { l: links(J), box: [] }, en);
  if (!h) { return null; }
  /* the new name stands in the same case as the one who has it: its plate is blue as well */
  b0 = h.build;
  h.build = function (c) {
    b0(c);
    (c.extra || []).forEach(function (x) { var r = x.g.querySelector("rect"); if (r) { r.setAttribute("fill", "#2563c9"); } });
  };
  return h;
});

/* "Puerī frūctibus satiantur": the fruit fills them */
KINDS.push(function (W, J, en) {
  var v = lem(W, "satiō", "verb"), t = lem(W, "frūctus", "abl"), V;
  if (v < 0 || t < 0) { return null; }
  V = W.map(copy);
  V[t].job = "T";
  V[v].deed = "sated";
  return stage0(V, { l: links(J), box: [] }, en);
});

/* "Manus poētārum carmen scrībit": here "manus" is a band of people */
KINDS.push(function (W, J, en, e) {
  var i = lem(W, "manus", "nom"), V;
  if (i < 0 || !/\bband of\b/.test(e)) { return null; }
  V = W.map(copy);
  V[i].lemma = "turba";
  return stage0(V, { l: links(J), box: [] }, e.replace(/\bband\b/g, "crowd"));
});

/* "Puella plūs sapientiae quam pecūniae habet": both hang on "plūs" */
KINDS.push(function (W, J, en) {
  var a = find(W, function (x) { return low(x.w) === "plūs" && x.r === "acc"; }), o, V, h, m, k;
  if (a < 0 || lem(W, "quam") < 0) { return null; }
  o = J.l.filter(function (l) { return l[0] === a && l[2] === "of" && W[l[1]].r === "gen"; });
  if (o.length !== 2) { return null; }
  V = W.map(copy);
  o.forEach(function (l) { V[l[1]].r = "whole"; });
  h = stage0(V, { l: links(J), box: [] }, en);
  if (!h || !h.pair) { return h; }
  /* what there is more of keeps the plate of the genitive */
  m = h.pair[0].q.m.O;
  k = h.pair[1].q.m.O;
  if (m && k) { m.all = [a]; m.of = { all: [o[0][1]] }; k.cs = "gen"; }
  return h;
});

/* ---- new pictures */
var P = K.P, S = K.S, n = K.n, G = A.Stg, T = A.Bits, FX = A.FX, LINE = K.C.LINE, GY = T.GY, u = G.u, E = G.E, mix = G.mix, Ci = Q.Ci, R = Q.R, idea = Q.idea,
  RED = "#c1272d", GOLD = "#e2a93c", LG = "#ffd75e", WOOD = "#a8713c", WD = "#6f4524", SKIN = "#f5cda8", CREAM = "#fffaf0", LEAF = "#7fa650";
function put(x, y, s, d, r) { return '<g transform="translate(' + n(x) + " " + n(y) + ") scale(" + s + ")" + (r ? " rotate(" + n(r) + ")" : "") + '">' + d + "</g>"; }
var HEART = "M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z";
/* honesty: a hand that lies on the heart */
X.probitas = X.probitas || [idea('<path d="' + HEART + '" transform="translate(0 1) scale(1.900)" fill="#e2584f" stroke="' + LINE + '" stroke-width="1" stroke-linejoin="round"/>' +
  P(SKIN, "M20,17L8,9C2,8 -4,5 -8,1C-10,-1 -8,-4 -5,-2.500L-1,0L-7,-6C-9,-8 -6,-11 -4,-9L2,-3L-2,-10C-3,-12.500 .5,-14 2,-11.500L6,-4.500L5,-10C5,-12.500 8,-12.500 8.500,-10.500L11,-2C12,2 14,5 24,10Z", 1.8)), 60, 30, 30];
/* a game: the board with its pieces, and a die */
X.tabula = X.tabula || [R(-25, -22, 46, 42, "#d9a866", 3, 2.2) + R(-20, -17, 36, 32, "#fff3d6", 0, 1.4) + S("M-8,-17V15M4,-17V15M-20,-6.300H16M-20,4.300H16", "#a8713c", 1.5) + Ci(-14, -11.500, 3.900, RED, 1.4) + Ci(10, -11.500, 3.900, "#4f97ad", 1.4) +
  Ci(-2, -1, 3.900, RED, 1.4) + Ci(-14, 9.500, 3.900, "#4f97ad", 1.4) + '<g transform="translate(17 14) rotate(14)">' + R(-9, -9, 18, 18, CREAM, 3, 1.9) + S("M-4,-4V-3.900M4,4V4.100M0,0V.100M4,-4V-3.900M-4,4V4.100", LINE, 3.4) + "</g>", 58, 24, 26];
/* a rose of one color or another */
var ROSE = { red: ["#d8323a", "#a81e2a", "#f0757a"], white: ["#fffaf0", "#d8c9a8", "#ffffff"], gold: ["#f3c03c", "#c98a1c", "#ffe08a"], pink: ["#f3a0a6", "#d4636f", "#ffd0d2"] };
function rose(c) {
  c = ROSE[c];
  return S("M0,34C2,20 -1,12 0,2", LINE, 5) + S("M0,34C2,20 -1,12 0,2", "#5f8a42", 2.6) + P(LEAF, "M0,20C8,20 13,15 14,9C7,8 1,12 0,20ZM0,27C-8,27 -13,22 -14,16C-7,15 -1,19 0,27Z", 1.5) +
    P(c[0], "M0,8C-12,8 -16,-2 -12,-9C-9,-14 -4,-15 0,-14C4,-15 9,-14 12,-9C16,-2 12,8 0,8Z", 1.9) + P(c[2], "M-7,-7C-7,-12 7,-12 7,-7C7,-1 -7,-1 -7,-7Z", 1.3) + S("M-3.500,-7.500C-3,-10 4,-9.500 3,-6.500C2.500,-4.500 -1,-4.500 -1,-6.500M-11.500,-4C-8,3 8,3 11.500,-4", c[1], 1.6);
}
/* four bunches, each of its own kind; then all of them in one */
FX.mixkinds = { pos: [-166, 34], f: function (s) {
  var a = s.A, b = s.B, c = ["red", "gold", "white", "pink"], g = u(s.q, 0.15, 1.6, E.io), i, k, j, r, x0, y0, x1, y1, on, y = GY - 42, ORD = [4, 0, 9, 7, 2, 11, 5, 10, 1, 8, 3, 6];
  if (!b) { return; }
  b.x = 34;
  b.stand(s, 34, 0);
  b.at(34, y, 0, 0);
  if (a.folk && a !== b) { a.f = 1; a.p.F = [mix(15.5, 36, u(s.q, 0, 0.35)), mix(-23, -56 + 5 * Math.sin(s.L * 7) * (1 - g), u(s.q, 0, 0.35))]; a.p.lean = 5 * u(s.q, 0, 0.35); a.p.look = [0.8, 0]; }
  for (i = 0; i < 12; i++) {
    k = Math.floor(i / 3);
    j = i % 3;
    r = ORD[i];
    on = u(s.t, s.AT.B - 0.2 + 0.2 * k, s.AT.B + 0.2 + 0.2 * k, E.back);
    x0 = -82 + k * 78 + (j - 1) * 18;
    y0 = y + (j === 1 ? -10 : 3);
    x1 = 34 + (r - 5.5) * 15;
    y1 = y - 14 * Math.cos((r - 5.5) * 0.27) + (r % 2 ? 13 : -11);
    s.air.pic("rose" + i, rose(c[k]), mix(x0, x1, g), mix(y0, y1, g) - 34 * Math.sin(Math.PI * g) * (0.5 + 0.2 * j) + 1.1 * Math.sin(s.L * 1.8 + i), 1.1 * on, 1, mix((j - 1) * 13, (r - 5.5) * 6, g), r % 2 ? s.c.front : s.c.fig);
  }
  s.air.burst("mixed", s.V + 1.6, 34, y - 46);
} };
/* the nations of the world: groups of people round the globe, each in clothes of its own */
function folk(c, c2, hat, k) {
  return P(c, "M-9,0C-9,-14 -6,-20 0,-20C6,-20 9,-14 9,0Z", 2) + S("M-8.300,-5H8.300", c2, 2.6) + Ci(0, -27, 8, SKIN, 2) + S("M-3,-27V-26M3,-27V-26M-2.500,-22.700Q0,-20.800 2.500,-22.700", LINE, 1.5) + hat.replace(/HAIR/g, k);
}
var HATS = [
  P("HAIR", "M-8.500,-27C-9,-38 9,-38 8.500,-27C4,-31 -4,-31 -8.500,-27Z", 1.6) + S("M-8,-31.500H8", GOLD, 2.6),
  P("HAIR", "M-8.500,-26C-12,-16 -8,-18 -7,-26ZM8.500,-26C12,-16 8,-18 7,-26Z", 1.4) + P("#8a5a34", "M-10,-29C-9,-42 9,-42 10,-29Z", 1.8) + S("M-10,-29.500H10", "#e9dcc0", 3.4),
  P("#2f7a4a", "M-9,-30C-9,-38 -4,-43 3,-44C8,-44 8,-39 6,-38C9,-36 9,-32 9,-30Z", 1.8) + P("HAIR", "M-8.500,-26C-9,-31 9,-31 8.500,-26C4,-29.500 -4,-29.500 -8.500,-26Z", 1.3),
  P(CREAM, "M-10,-20C-13,-40 13,-40 10,-20L7,-24C8,-32 -8,-32 -7,-24Z", 1.7) + S("M-8.500,-30.500H8.500", RED, 2.4)
], ROBE = [["#c1272d", GOLD, "#6b3d1c"], ["#4f7f56", "#e9dcc0", "#c98a3c"], ["#3f7f9e", LG, "#3a2517"], ["#d9923c", CREAM, "#3a2517"]];
function nation(i) {
  var c = ROBE[i], h = HATS[i];
  return S("M-21,2V-50", WD, 3) + P(c[0], "M-20,-50C-14,-54 -8,-46 -1,-50V-37C-8,-33 -14,-41 -20,-37Z", 1.6) + S("M-19,-43.500C-13,-47 -8,-40 -2,-43.500", c[1], 2.4) + put(-11, 1, 0.92, folk(c[0], c[1], h, c[2])) + put(13, 1, 0.92, folk(c[0], c[1], h, c[2])) + put(1, 6, 1, folk(c[0], c[1], h, c[2]));
}
FX.peoples = { pos: [0, 0], f: function (s) {
  var a = s.A, i, r = 55, cy = GY - 38, t0 = Math.min(s.AT.A, s.AT.at), z = u(s.t, t0 - 0.35, t0 + 0.1, E.back), g, an;
  a.stand(s, 0, 0);
  a.x = 74;
  if (s.at && s.at.a) { s.at.stand(s, -74, 0); s.at.x = -74; }
  s.air.pic("globe", X.orbis[0], 0, cy, r / 18 * z, 1, 0, s.c.marks);
  for (i = 0; i < 4; i++) {
    an = [-66, -22, 22, 66][i] * Math.PI / 180;
    g = u(s.t, s.AT.A + 0.1 + 0.2 * i, s.AT.A + 0.5 + 0.2 * i, E.back);
    s.air.pic("gens" + i, nation(i), (r - 3) * Math.sin(an), cy - (r - 3) * Math.cos(an), 0.94 * g * (1 + 0.03 * Math.sin(s.L * 3 + i * 1.6)), 1, an * 180 / Math.PI * 0.8, s.c.fig);
  }
} };
Lex.THING["@probitas"] = "probitas a";
Lex.THING["@tabula"] = "tabula h";
Lex.THING["@rosae"] = "rosa h";
Lex.THING["@gentes"] = "res a";

/* the fruit is the tool: it comes over to them, they eat, and they have had enough */
FX.sated = { pos: [-112, 92], f: function (s) {
  var a = s.A, b = s.B, z = Object.create(s), i, h, g, v;
  a.stand(s, a.x, s.in(a));
  z.A = b;
  z.B = null;
  FX.eat.f(z);
  for (i = 0; i < b.m; i++) {
    g = u(s.q, -0.75 + 0.12 * i, -0.3 + 0.12 * i, E.io);
    h = b.pt(14, -38, i);
    s.air.pic("over" + i, X.fructus[0], mix(a.now[0], h[0], g), mix(a.now[1] - 6, h[1], g) - 52 * Math.sin(Math.PI * g), mix(1, 0.72, g), g > 0.01 && g < 0.98 ? 1 : 0, 160 * g);
  }
  v = u(s.q, 1.7, 2);
  if (v > 0) { b.p.F = [mix(17, 7, v), mix(-27, -31 + 2.5 * Math.sin(s.L * 6), v)]; b.p.eyes = "happy"; b.p.mouth = "open"; b.p.lean = -3 * v; b.commit(s.L); }
  s.air.burst("glad", s.V + 1.75, b.x, GY - 122);
} };
/* the city a little nearer, so that the danger that bounces off stays in the picture */
FX.savecity = { pos: [-120, 76], f: FX.save.f };

/* what was written in the book: the page lies open, and on it stands nobody knows what */
var BOOK = P("#8e2a25", "M-76,-50C-50,-60 -16,-58 0,-48C16,-58 50,-60 76,-50V44C50,35 16,37 0,47C-16,37 -50,35 -76,44Z", 2.6) + P("#fdf3d8", "M0,-44C-16,-54 -48,-55 -70,-47V37C-48,30 -16,32 0,41Z", 1.8) + P("#fdf3d8", "M0,-44C16,-54 48,-55 70,-47V37C48,30 16,32 0,41Z", 1.8) +
  S("M0,-44V41", "#a8834c", 1.8);
FX.inbook = { pos: [-118, 34], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, -0.1, 0.3), g = u(s.q, 0.15, 1.3), x = 34, y = GY - 62, i, q, h = "", px, py, t0 = Math.min(s.AT.B, s.AT.at), z = u(s.t, t0 - 0.35, t0 + 0.1, E.back);
  if (!b) { return; }
  s.air.pic("book", BOOK, x, y, 1.12 * z, 1, 0, s.c.back);
  b.stand(s, x + 40, s.in(b));
  b.unblock();
  b.x = x + 40;
  b.at(x + 40, y - 6, 1.02 * s.in(b) * (1 + 0.05 * Math.sin(s.L * 3)), 0);
  if (s.at && s.at.a) { s.at.stand(s, x - 40, 0); s.at.x = x - 40; }
  for (i = 0; i < 5; i++) { q = u(g, i / 5, (i + 1) / 5); if (q > 0) { h += "M-59," + (-33 + i * 13.5) + "q" + n(12 * q) + ",-4 " + n(24 * q) + ",-3t" + n(22 * q) + ",2"; px = -59 + 46 * q; py = -34 + i * 13.5; } }
  s.air.get("written", function () { return K.el("path", { fill: "none", stroke: "#7b181d", "stroke-width": 2.6, "stroke-linecap": "round" }, s.c.front); });
  s.air.it.written.setAttribute("d", h || "M0,0");
  s.air.it.written.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") scale(1.12)");
  if (a.folk) {
    a.f = 1;
    a.p.F = [mix(15.5, 38, v), mix(-23, -56 + 2 * Math.sin(s.L * 14) * (g < 1 ? 1 : 0), v)];
    a.p.lean = 5 * v;
    a.p.look = [0.8, 0.1];
  }
  if (px == null) { px = -59; py = -34; }
  s.air.pic("pen", P("#fffaf0", "M0,0L6,-14C12,-30 24,-38 34,-40C32,-26 24,-14 8,-10Z", 1.6) + S("M0,0L24,-30", LINE, 1.3), x + 1.12 * px, y + 1.12 * py, u(s.q, -0.05, 0.12), s.q < 1.5 ? 1 : 0, 6 * Math.sin(s.L * 16));
} };

/* "Multa genera rosārum miscentur": the kinds are what one sees */
KINDS.push(function (W, J, en) {
  var v = lem(W, "misceō", "verb"), g = lem(W, "genus", "nom"), o = lem(W, "rosa", "gen"), V, h, m;
  if (v < 0 || g < 0 || o < 0) { return null; }
  V = W.map(copy);
  V[g].lemma = "@rosae";
  V[g].pl = true;
  V[v].deed = "mixkinds";
  V[o].lemma = "@app";
  h = stage0(V, { l: links(J).filter(function (l) { return l[1] !== o; }).concat([[g, o, "adj"]]), box: [] }, en);
  m = h && h.model && h.model.m.S;
  if (m) { m.all = m.all.filter(function (i) { return i !== o; }); m.of = { all: [o] }; }
  return h;
});

/* "In mundō sunt multae gentēs" */
KINDS.push(function (W, J, en) {
  var v = lem(W, "sum", "verb"), g = lem(W, "gēns", "nom"), V;
  if (v < 0 || g < 0 || lem(W, "mundus", "abl") < 0) { return null; }
  V = W.map(copy);
  V[g].lemma = "@gentes";
  V[g].pl = true;
  V[v].deed = "peoples";
  return stage0(V, { l: links(J), box: [] }, en);
});

/* "Fīlius lūdum et frūctum amat": the game, not the school */
KINDS.push(function (W, J, en, e) {
  var i = lem(W, "lūdus", "acc"), V;
  if (i < 0 || !/\bgame\b/.test(e) || lem(W, "amō", "verb") < 0) { return null; }
  V = W.map(copy);
  V[i].lemma = "@tabula";
  return stage0(V, { l: links(J), box: [] }, en);
});

/* "Urbs probitāte cīvium servātur": what saves it */
KINDS.push(function (W, J, en) {
  var i = lem(W, "probitās", "abl"), V;
  if (i < 0 || lem(W, "servō", "verb") < 0) { return null; }
  V = W.map(copy);
  V[i].lemma = "@probitas";
  V[lem(W, "servō", "verb")].deed = "savecity";
  V[i].job = "T";
  return stage0(V, { l: links(J), box: [] }, en);
});

/* "Quid in librō scrīptum est?": two words, one verb; the book is the place */
KINDS.push(function (W, J, en) {
  var i = lem(W, "liber", "abl"), v = lem(W, "scrībō", "verb"), s = lem(W, "sum", "verb"), V;
  if (i < 0 || v < 0 || s < 0 || low(W[v].w) !== "scrīptum") { return null; }
  V = W.map(copy);
  V[i].lemma = "libellus";
  V[v].deed = "inbook";
  return stage0(V, { l: links(J).filter(function (l) { return l[1] !== s; }), box: [] }, en);
});

/* "Ā magistrō scrībere iubēris", "Puer ā mātre legere iussus est": he who is ordered stands in the light and hears it */
KINDS.push(function (W, J, en, e) {
  var v = lem(W, "iubeō", "verb"), c, i, s1 = {}, s2 = {}, f, g, m1, m2, q1, q2, L, h, f0;
  if (v < 0 || W.some(function (x) { return x.r === "voc"; })) { return null; }
  c = J.l.filter(function (l) { return l[2] === "cl"; });
  if (c.length !== 1 || c[0][0] !== v) { return null; }
  i = c[0][1];
  f = A.form("iubeō", W[v].w);
  g = N.infin(W[i].lemma, W[i].w);
  if (!f || !f.pass || !g || g.pass || J.l.some(function (l) { return l[0] === i; }) || !W.some(function (x) { return x.r === "agent"; })) { return null; }
  L = links(J).filter(function (l) { return l[2] !== "cl"; });
  s1[i] = 1;
  W.forEach(function (x, k) { if (k !== i) { s2[k] = 1; } });
  m1 = A.read(W, { l: L, box: [] }, en, { skip: s1, w: [v], lem: "iubeō", text: W[v].w, f: copy(f), main: true });
  if (!m1 || !m1.A || m1.no != null) { return null; }
  q1 = Y.model(m1, W, e);
  if (!q1 || !q1.pat) { return null; }
  g.p = f.p;
  m2 = A.read(W.map(copy), { l: [], box: [] }, en, { skip: s2, w: [i], lem: W[i].lemma, text: W[i].w, f: g });
  if (!m2) { return null; }
  m2.S = N.same(q1.pat, []);
  q2 = Y.model(m2, W, e);
  if (!q2) { return null; }
  q2.inner = true;
  h = N.build(q1, q2, ["order", "must", 1], false, en, W, { kind: "say", hear: true, x: 0, w: 108 });
  if (!h) { return null; }
  /* the verb is said of him who stands in the light: its plate hangs over him */
  f0 = h.frame;
  h.frame = function (c, t, L, tt) {
    var z = Math.min(c.big, 0.9 * 132 / c.vb.w), w = Math.max(212, c.stg.W / 2) - 7, r;
    f0(c, t, L, tt);
    r = Math.min(w - c.vb.w * z * Math.max(1, G.pop(t, c.s.V)) / 2, c.s.B.x);
    c.vb.at(r, 29, z * G.pop(t, c.s.V));
  };
  return h;
});

/* "Dōnum patrī mittī potest": the gift can be sent, and to whom */
KINDS.push(function (W, J, en, e) {
  var v = lem(W, "possum", "verb"), c = J.l.filter(function (l) { return l[2] === "cl"; }), i, f, g, L, m, q;
  if (v < 0 || c.length !== 1 || c[0][0] !== v || !W.some(function (x) { return x.r === "dat"; })) { return null; }
  i = c[0][1];
  if (W[i].lemma !== "mittō") { return null; }
  f = A.form("possum", W[v].w, null, W[v].tag);
  g = N.infin("mittō", W[i].w);
  if (!f || !g || !g.pass) { return null; }
  f = copy(f);
  f.pass = true;
  L = links(J).filter(function (l) { return l[2] !== "cl"; }).map(function (l) { return l[0] === v ? [i, l[1], l[2]] : l; });
  m = A.read(W, { l: L, box: [] }, en, { skip: {}, w: [i, v], lem: "mittō", text: W[i].w + " " + W[v].w, f: f });
  if (!m || !m.S || !m.D) { return null; }
  m.more.push([[], "arm"]);
  q = Y.model(m, W, e);
  return q ? Y.scene(q, en) : null;
});

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    A.why = "";
    h = KINDS[i](W, J, en, plain(en).toLowerCase());
    if (h) { return h; }
    if (A.why) { why = "17: " + A.why; }
  }
  A.why = why;
  return null;
};
void SIGN; void WOOD;
})(typeof window === "undefined" ? global : window);
