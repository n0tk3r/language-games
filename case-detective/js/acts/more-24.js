/* More sentences that act themselves out (2.47), part 24: indirect questions that ask for an amount. "quantum perīculum sit": the danger beside a
   measuring rod with a question mark on it; "quot librōs habeās": books on a shelf, counted one by one, and an empty place that asks for the
   next one; "quam bene currant": stars for how well it is done; "uter veniat": two who may come, now the one, now the other. And word
   groups without a verb, "rosa pulchra", "liber patris": a quiet picture with a plate for each case. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage;
var P = K.P, S = K.S, n = K.n, LINE = K.C.LINE, GY = T ? T.GY : 192, u = G.u, E = G.E, mix = G.mix, TEAL = "#168a86", RED = "#c1272d";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
function mark(r, size) { return '<circle r="' + r + '" fill="' + TEAL + '" stroke="' + LINE + '" stroke-width="2"/><text y="' + n(size * 0.35) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="#fffaf0" font-family="Georgia,serif">?</text>'; }

Lex.ADJ["@quantus"] = "";
Lex.ADJ["@quot"] = "+howmany";
/* how well?: the sign of "bene" with a question mark at its corner */
SIGN.howwell = '<g transform="translate(-3 -1) scale(.900)">' + (SIGN.good || SIGN.bonus || "") + '</g><g transform="translate(8 6) scale(.560)">' + mark(12, 19) + "</g>";

/* ---- the measuring rod: h is how high the slide on it stands (0 to 1) */
var HI = 116, ROD = (function () {
  var h = P("#f3c659", "M-9,0V-" + HI + "H9V0Z", 2.2), i;
  for (i = 1; i < 10; i++) { h += S("M-9," + n(-i * HI / 10) + "H" + (i % 5 ? -2 : 4), LINE, i % 5 ? 1.5 : 2.2); }
  return h + P("#8a5a16", "M-15,0H15V7H-15Z", 2) + '<g transform="translate(0 ' + (-HI - 13) + ')">' + mark(14, 22) + "</g>";
})();
function rod(s, x, from, h, on) {
  var y = GY + 2 - h * HI;
  s.air.pic("rod", ROD, x, GY + 2, on, on > 0.01 ? 1 : 0, 0, s.c.back);
  s.air.pic("line", "", 0, 0, 1, u(on, 0.8, 1), 0, s.c.back).innerHTML = '<path d="M' + n(from) + "," + n(y) + "H" + n(x - 12) + '" fill="none" stroke="' + RED + '" stroke-width="2.600" stroke-dasharray="5 4"/>';
  s.air.pic("slide", P(RED, "M-10,0L-22,-7V7Z", 1.6) + S("M-9,0H9", RED, 4), x, y, on, on > 0.01 ? 1 : 0);
}
/* it grows and shrinks and grows again: nobody has said yet how large it is */
function swell(s) { return s.q < 0 ? 0 : 0.5 - 0.5 * Math.cos(Math.PI * Math.min(3, s.q)); }

/* "quantum perīculum sit": the danger = how much on the rod? */
var DANGER = { pos: [-62, 0], f: function (s) {
  var a = s.A, v = s.in(a), g = swell(s), z = 0.95 + 0.78 * g, y, on = u(s.t, s.AT.P - 0.1, s.AT.P + 0.35, E.back);
  a.stand(s, a.x, v);
  y = GY - 4 - a.dn * z;
  a.at(a.x + 1.4 * Math.sin(s.L * 9) * g, y, v * z);
  s.rodX = 72;
  rod(s, s.rodX, a.x + 8, (GY + 2 - y + a.up * z * 0.8) / HI, on);
  s.air.pic("eq", '<circle r="17" fill="#f3c659" stroke="' + LINE + '" stroke-width="2.200"/>' + S("M-7.500,-4.500H7.500M-7.500,4.500H7.500", LINE, 3.8), 24, GY - 34, u(s.q, 0, 0.35, E.back) * (1 + 0.05 * Math.sin(s.L * 3)), 1);
  s.span = [-126, 100, 150];
} };
/* "quantam pecūniam habeāmus": our purse beside the rod */
var PURSE = { pos: [-98, 16], f: function (s) {
  var a = s.A, b = s.B, v = s.in(b), g = swell(s), z = 0.9 + 0.72 * g, w = u(s.q, -0.1, 0.35, E.back), y = GY + 2 - b.dn * z;
  b.at(b.x, y, v * z);
  a.p.F = T.mix2([15.5, -23], [34, -46], w);
  a.p.look = [0.8, 0.1];
  a.p.mouth = w > 0.5 ? "open" : "smile";
  rod(s, 104, b.x + 6, (GY + 2 - y + b.up * z * 0.96) / HI, u(s.t, s.AT.B - 0.05, s.AT.B + 0.4, E.back));
  s.span = [-154, 130, 150];
} };

/* ---- books on a shelf, one after the other; an empty place asks for the next */
var SHELF = P("#a8713c", "M-92,0H92V9H-92Z", 2) + P("#8a5a16", "M-80,9H-68V34H-80ZM68,9H80V34H68Z", 1.8), PLACE1 = '<rect x="-17" y="-44" width="34" height="42" rx="6" fill="#fffaf0" stroke="' + TEAL + '" stroke-width="2.600" stroke-dasharray="5 4"/>' +
  '<text y="-13" text-anchor="middle" font-size="28" font-weight="800" fill="' + TEAL + '" font-family="Georgia,serif">?</text>';
function shelf(s, x, t0, dt, from) {
  var i, v, p, y = GY - 32;
  s.air.pic("shelf", SHELF, x, y, 1, 1, 0, s.c.back);
  for (i = 0; i < 3; i++) {
    v = u(s.q, t0 + i * dt, t0 + i * dt + 0.35, from ? E.io : E.back);
    p = [x - 63 + 42 * i, y - 21 * 0.86];
    if (from) { s.air.pic("b" + i, X.liber[0], mix(from[0], p[0], v), mix(from[1], p[1], v) - 34 * 4 * v * (1 - v), 0.86, v > 0.01 ? 1 : 0); } else { s.air.pic("b" + i, X.liber[0], p[0], p[1], 0.86 * v, v > 0.01 ? 1 : 0); }
  }
  v = u(s.q, t0 + 3 * dt, t0 + 3 * dt + 0.35, E.back);
  s.air.pic("next", PLACE1, x + 63, y, v * (1 + 0.05 * Math.sin(s.L * 4)), v > 0.01 ? 1 : 0);
}
var BOOKS = { pos: [-112, 32], f: function (s) {
  var a = s.A, b = s.B, w = u(s.q, -0.1, 0.35, E.back);
  b.at(b.x, 0, 0.001, 0, 0);
  a.p.F = T.mix2([15.5, -23], [33, -50], w);
  a.p.look = [0.8, 0];
  a.p.mouth = w > 0.5 ? "open" : "smile";
  shelf(s, b.x, -0.3, 0.6, null);
  s.span = [-146, 132, 146];
} };
/* "quot librōs lēgissem": what has been read goes to the shelf */
var READ = { pos: [-112, 32], f: function (s) {
  var a = s.A, b = s.B, h, k;
  b.at(b.x, 0, 0.001, 0, 0);
  a.p.F = [31, -36];
  a.p.n = [15, -35];
  a.p.look = [Math.sin(s.L * 3.4), 0.7];
  a.p.head = 4;
  a.commit(s.L);
  a.done = true;
  h = a.pt(24, -38);
  k = s.q > 0 && s.q < 2.1 ? (s.q % 0.7) / 0.7 : 1;
  s.air.pic("scroll", X.liber[0], h[0], h[1], 1.02 * Math.min(1, 0.4 + k * 1.6), 1, 0, s.c.front);
  shelf(s, b.x, 0.1, 0.7, h);
  s.span = [-146, 132, 146];
} };
/* "quot amīcōs habeam": friends come to him one by one, and perhaps one more */
var FRIENDS = { pos: [-128, 2], f: function (s) {
  var a = s.A, b = s.B, w = u(s.q, -0.1, 0.35, E.back), g = s.more1, v;
  if (!g) { g = s.more1 = new T.Folk(s.c.back, { who: ["quis"], num: 1, adj: [] }); g.x = b.x + 108; g.f = -1; }
  a.p.F = T.mix2([15.5, -23], [30, -48], w);
  a.p.eyes = w > 0.6 ? "happy" : "open";
  b.p.F = T.mix2([15.5, -23], [22, -72 + 4 * Math.sin(s.L * 7)], w);
  b.p.mouth = "open";
  b.figs.forEach(function (f, i) { v = u(s.q, -0.35 + i * 0.6, i * 0.6 - 0.1); f.root.style.opacity = n(v); });
  v = u(s.q, 1.5, 1.8);
  g.p = { mouth: "flat", look: [0, 0] };
  g.show(v * (0.62 + 0.18 * Math.sin(s.L * 4)));
  if (v > 0) { g.commit(s.L); }
  s.span = [-164, 144, 146];
} };

/* ---- "uter veniat": two may come; now the one takes a step, now the other */
var BOTHWAYS = S("M-22,0H22M-15,-7L-23,0L-15,7M15,-7L23,0L15,7", LINE, 7) + S("M-22,0H22M-15,-7L-23,0L-15,7M15,-7L23,0L15,7", "#f3c659", 3.4) + '<g transform="translate(0 -30)">' + mark(17, 27) + "</g>";
var WHICH = { pos: [0, 0], f: function (s) {
  var two = s.two, on = s.in(s.A), q = s.q, k = q < 0 || q > 2.4 ? -1 : Math.floor(q / 0.6) % 2;
  if (!two) { two = s.two = s.A.o.who.map(function (w, i) { var f = new T.Folk(s.c.fig, { who: [w], num: 1, adj: [] }); f.x0 = i ? 96 : -96; f.f = i ? -1 : 1; f.st = 0; return f; }); }
  s.A.show(0);
  s.A.done = true;
  s.air.pic("ring", '<ellipse rx="30" ry="8" fill="none" stroke="' + RED + '" stroke-width="2.800" stroke-dasharray="6 5"/>', 0, GY + 2, 1, u(q, -0.2, 0.2), 0, s.c.marks);
  two.forEach(function (f, i) {
    /* (a step to the middle and back again within his turn) */
    var z = q < 0 ? 0 : k < 0 ? 0 : k === i ? Math.sin(Math.PI * (q % 0.6) / 0.6) : 0, d = 34 * z, dim = k >= 0 && k !== i ? 0.4 : q > 2.4 ? 0.72 : 1;
    f.p = { mouth: k === i ? "open" : "smile", look: [0.8, 0], x: f.x0 + (i ? -d : d) };
    if (d > 0.5) { f.walk(d, 1); }
    if (k !== i) { f.p.F = [22, -72 + 4 * Math.sin(s.L * 6 + i)]; }
    f.show(on > 0.3 ? dim : 0);
    f.commit(s.L);
  });
  s.air.pic("which", BOTHWAYS, 0, GY - 66, u(q, 0, 0.35, E.back) * (1 + 0.04 * Math.sin(s.L * 3)), 1);
  s.span = [-136, 136, 142];
} };

/* ---- "quam bene currant": they run, and stars say how well */
function star(on) { return '<path d="' + K.star(0, 0, 11, 4.6) + '" fill="' + (on ? "#ffd75e" : "#fffaf0") + '" stroke="' + (on ? LINE : TEAL) + '" stroke-width="' + (on ? 1.8 : 2) + '"' + (on ? "" : ' stroke-dasharray="3.500 2.500"') + "/>"; }
function stars(f0) {
  return function (s) {
    var i, v;
    f0(s);
    for (i = 0; i < 4; i++) {
      v = i < 3 ? u(s.q, 0.3 + i * 0.45, 0.6 + i * 0.45, E.back) : u(s.q, 1.7, 2, E.back);
      s.air.pic("st" + i, i < 3 ? star(true) : mark(12, 19), -128 + 34 * i, GY - 70 + 2 * Math.sin(s.L * 2 + i), 1.3 * v, v > 0.01 ? 1 : 0);
    }
    s.span = [-150, 60 + s.A.wide / 2 + 14, 0];
  };
}

/* ---- the sentence: who asks, sees, explains; and what the question is */
var ASKS = { "rogō": ["quest", "ask2", "say"], "nesciō": ["doubt", "ask2", "think"], "videō": ["see", "ask2", "view"], "expōnō": ["say", "ask2", "say"] };
function asks(W, J, en, e) {
  var cl = J.l.filter(function (l) { return l[2] === "cl"; }), box = (J.box || [])[0], a, b, q = -1, h = -1, V, L, inn = {}, out = {}, f1, f2, m1, m2, q1, q2, o, w, D, pre = [], i, k;
  if (cl.length !== 1 || !box || J.box.length > 1) { return null; }
  a = cl[0][0];
  b = cl[0][1];
  o = ASKS[W[a].lemma];
  if (!o || W[a].r !== "verb" || W[b].r !== "verb") { return null; }
  box.forEach(function (i) { inn[i] = 1; if (/^(quantus|quot|uter|quam)$/.test(W[i].lemma)) { q = q < 0 ? i : 99; } });
  if (q < 0 || q > 98 || inn[a] || !inn[b] || q !== Math.min.apply(null, box)) { return null; }
  for (i = 0; i < W.length; i++) { if (!inn[i]) { out[i] = 1; } }
  w = W[q].lemma;
  V = W.map(copy);
  L = J.l.filter(function (l) { return l[2] !== "cl"; }).map(function (l) { return l.slice(); });
  f1 = A.form(V[a].lemma, V[a].w, null, V[a].tag);
  f2 = A.form(V[b].lemma, V[b].w, null, "subjunctive");
  if (!f1 || !f2 || !f2.sub) { A.why = "amount: form"; return null; }
  L.forEach(function (l) { if (l[1] === q) { h = l[0]; } });
  if (w === "quam") {
    /* "how well": one plate before the verb */
    if (low(W[q + 1].w) !== "bene" || W[b].lemma !== "currō") { return null; }
    V[q].mute = V[q + 1].mute = true;
    pre = [[[q, q + 1], "howwell", 0.1]];
  } else if (w === "uter") {
    if (h !== b || W[b].lemma !== "veniō") { return null; }
    V[q].fig = { kind: "folk", who: ["vir2", "puer3"], num: 1, pl: false };
  } else if (w === "quantus" && W[b].lemma === "sum") {
    V[q].lemma = "@quantus";
    V[b].deed = "exist";
  } else {
    if (W[b].lemma !== "habeō" && W[b].lemma !== "legō" || h < 0 || W[h].r !== "acc") { return null; }
    V[q].lemma = w === "quot" && W[b].lemma === "legō" ? "@quot" : "@quantus";
    V[q].r = "acc";
    if (w === "quot") { V[h].pl = true; }
  }
  m1 = A.read(V, { l: L, box: [] }, e, { skip: inn, w: [a], lem: V[a].lemma, text: V[a].w, f: copy(f1), main: true });
  if (!m1) { A.why = "amount: main: " + A.why; return null; }
  if (m1.O || m1.D || m1.no != null || m1.S && (m1.S.kind !== "folk" || m1.S.own)) { A.why = "amount: main with more"; return null; }
  m2 = A.read(V, { l: L, box: [] }, e, { skip: out, w: [b], lem: V[b].lemma, text: V[b].w, f: copy(f2) });
  if (!m2) { A.why = "amount: " + A.why; return null; }
  if (m2.no != null) { return null; }
  if (w === "quantus" && W[b].lemma === "sum") {
    if (!m2.S || m2.S.art !== "periculum" || !m2.P) { A.why = "amount of what"; return null; }
    D = DANGER;
    k = "gauge";
  } else if (w === "quantus") {
    if (!m2.O || m2.O.art !== "pecunia") { A.why = "amount of what"; return null; }
    D = PURSE;
    k = "gauge";
  } else if (w === "quot") {
    if (!m2.O || m2.O.own || !(m2.O.kind === "folk" ? W[b].lemma === "habeō" : m2.O.art === "liber")) { A.why = "how many what"; return null; }
    if (m2.O.kind === "folk") { m2.O.num = 3; }
    D = m2.O.kind === "folk" ? FRIENDS : W[b].lemma === "legō" ? READ : BOOKS;
    k = "count";
  } else if (w === "uter") { D = WHICH; k = "which"; }
  q1 = Y.model(m1, V, en);
  q2 = q1 && Y.model(m2, V, e);
  if (!q2) { A.why = "amount: " + A.why; return null; }
  q1.act.num = Math.min(2, q1.act.num);
  if (w === "uter") { q2.act.who = ["vir2", "puer3"]; }
  if (D) { q2.d = D; q2.key = k; } else { D = q2.d; q2.d = { set: D.set, pos: D.pos, walk: D.walk, f: stars(D.f) }; }
  if (m2.P) { q2.put = function (put, s) { put(m2.P, "P", { x: 72 }, "nom"); void s; }; }
  q2.V.t = /^(pr|im)$/.test(f2.sub) ? "pr" : "pf";
  q2.inner = true;
  return N.build(q1, q2, o, false, en, V, { pre: pre, kind: o[2] });
}

/* ---- word groups without a verb: "rosa pulchra", "liber patris" */
var R = Q.R, M4 = Q.T, Ci = Q.Ci, B = Q.B, GOLD = "#e2a93c", SEA = "#4d9db0";
Lex.ADJ["@pulcher"] = "+lovely";
Lex.ADJ["@fīrmus"] = "+firm";
Lex.ADJ["@mediocris"] = "+soso";
/* a rose is beautiful by its shine, not by a second rose */
SIGN.lovely = B([[-3, 1.5, 7.5], [5.5, -5, 4.4], [4.5, 6, 3.2]].map(function (q) { return '<path d="' + K.star(q[0], q[1], q[2], q[2] * 0.32, 4) + '" fill="#f3c659" stroke="#8a5a16" stroke-width="1"/>'; }).join(""));
/* and a tree is firm like a pillar, not like a second tree */
SIGN.firm = B(R(-4, -6, 8, 11, "#dfe3e8", 0, 1.5) + S("M-1.200,-4V4M1.600,-4V4", "#9aa4b1", 1.2) + R(-7, -8.500, 14, 3.4, "#b9c1cc", 1, 1.5) + R(-7, 4.600, 14, 3.4, "#b9c1cc", 1, 1.5));
/* neither good nor bad */
SIGN.soso = B(Ci(0, 0, 8.2, "#ffd75e", 1.4) + Ci(-3, -1.8, 1.1, LINE, 0) + Ci(3, -1.8, 1.1, LINE, 0) + S("M-3.500,3.200H3.500", LINE, 1.7));
/* "arma": a shield and a helmet, put away */
X.armor = [Ci(-13, 2, 24, RED, 2.2) + Ci(-13, 2, 18, "none", 2.2).replace(LINE, GOLD) + '<path d="' + K.star(-13, 2, 11, 4.6) + '" fill="#f3c659" stroke="' + LINE + '" stroke-width="1.400"/>' +
  P(RED, "M4,-11C4,-30 34,-32 38,-10L32,-9C28,-20 14,-20 10,-9Z", 2) + P("#b9c1cc", "M2,26V4C2,-16 36,-16 36,4V26H28V10H11V26Z", 2.2) + S("M8,-1C10,-7 15,-9 20,-9", "#eef2f6", 2.4) + S("M2,8H36", "#e2a93c", 3), 78, 28, 27];
/* "mōrēs": what somebody is like: a kind heart, a hand to rely on */
X.ways = [Q.idea('<path d="' + G.HEART + '" transform="translate(0 -1) scale(1.900)" fill="#e2584f" stroke="#8f1d21" stroke-width="1"/>' + S("M-19,-9L-15,-7M19,-9L15,-7M-13,-18L-10.500,-14.500M13,-18L10.500,-14.500M0,-21V-17", GOLD, 2.4)), 60, 30, 30];
X.ways2 = X.fides;
/* "fīnis diēī": the sun goes down */
X.dayend = [Q.idea("", null, "#f8b56a") + Ci(0, 0, 0.01, "none", 0), 60, 30, 30];
/* "pars maris": one piece of the whole sea, taken out */
X.seapart = [P(SEA, "M-84,0V-27C-73,-38 -63,-38 -54,-27C-45,-38 -31,-38 -22,-27V0Z", 2.1) + P(SEA, "M26,0V-27C35,-38 47,-38 56,-27C64,-38 74,-38 84,-27V0Z", 2.1) +
  S("M-72,-13C-65,-19 -58,-19 -51,-13M-44,-15C-39,-20 -34,-20 -29,-15M36,-13C43,-19 50,-19 57,-13M64,-15C69,-20 74,-20 79,-15", "#cfe9ee", 2.6) +
  '<path d="M-22,0V-27C-14,-38 -6,-38 2,-27C10,-38 18,-38 26,-27V0Z" fill="#fff6dc" fill-opacity=".55" stroke="' + LINE + '" stroke-width="1.600" stroke-dasharray="5 4"/>', 172, 74, 2];
var PIECE = P(SEA, "M-24,14V-13C-16,-24 -8,-24 0,-13C8,-24 16,-24 24,-13V14Z", 2.1).replace(LINE, "#b8741a").replace("2.1", "3.4") + S("M-16,1C-11,-5 -5,-5 0,1M4,-1C9,-7 14,-7 18,-1", "#cfe9ee", 2.6);
/* "cōpia librōrum": a heap of them */
X.bookheap = [(function () {
  var h = "", r, c, q = [[5, 0], [4, 20], [3, 39], [2, 57]];
  q.forEach(function (w, k) {
    for (r = 0; r < w[0]; r++) {
      c = (r * 7 + k * 5) % 3;
      h += M4((r - (w[0] - 1) / 2) * 27, -11 - w[1], 1, R(-15, -8, 30, 16, ["#f6ecd2", "#efdcb4", "#fbf3df"][c], 7, 2) + '<ellipse cx="-11" cy="0" rx="4" ry="8" fill="#e2c48c" stroke="' + LINE + '" stroke-width="1.600"/>' +
        S("M-11,-3V3", LINE, 1.4) + S("M3,-8V8", RED, 4), (r + k) % 2 ? 4 : -4);
    }
  });
  return h;
})(), 142, 80, 2];
/* "memoria diērum": what is remembered are days */
X.memdays = [Q.idea(P("#fffaf0", "M-15,-6C-15,-16 -4,-18 1,-14C8,-19 18,-13 15,-5C20,2 14,9 7,7C1,12 -8,10 -9,5C-17,5 -18,-2 -15,-6Z", 1.8) + M4(-6, -4, 0.24, X.dies[0]) + M4(6.5, -3.5, 0.24, X.dies[0]) + Ci(-10, 13, 2.6, "#fffaf0", 1.3) + Ci(-14, 17.5, 1.6, "#fffaf0", 1.2)), 60, 30, 30];
Lex.THING["@memoria"] = "memdays a";
/* "nōmen reī": the board says what the thing is called: RES */
X.board = X.nomen.slice();
X.board[0] = X.nomen[0].replace(/M-17,4L-12,-4[^"]*/, "M-10,4.500V-4.500H-6.500A2.700,2.700 0 0 1 -6.500,0.900H-10M-7.500,0.900L-3.700,4.500M5.500,-4.500H0.500V4.500H5.500M0.500,0H4.500M15,-3C13.500,-5 9.700,-5 9.700,-2.200C9.700,0.300 15.300,-0.300 15.300,2.300C15.300,5.200 11,5.200 9.300,3.200");
Lex.THING["@nōmen"] = "board a n 1";
Lex.THING["@arma"] = "armor a n 1";
Lex.THING["@mōrēs"] = "ways a";
Lex.THING["fīnis diēs"] = "dayend a 1";
Lex.THING["pars mare"] = "seapart g 1";
Lex.THING["cōpia liber"] = "bookheap g 1";
/* what moves in the picture itself */
var MOVES = {
  dayend: function (s, a) {
    var x = a.now[0], y = a.now[1], z = a.now[2] * a.z, v = z > 0.05 ? 1 : 0, w = u(s.q, -0.1, 1.5, E.io);
    s.air.pic("sun", Ci(0, 0, 12, "#ffdc6b", 2) + S("M0,-20V-16M-14,-14L-11.500,-11.500M14,-14L11.500,-11.500M-20,0H-16M20,0H16", "#c8501f", 2.6), x, y + mix(-6, 11, w) * z, z, v);
    s.air.pic("land", P("#7f8f5a", "M-23.500,8C-10,3 10,4 23.500,8A25,25 0 0 1 -23.500,8Z", 1.8), x, y, z, v);
  },
  seapart: function (s, a) {
    var x = a.now[0], y = a.now[1], z = a.now[2] * a.z, w = u(s.q, -0.1, 0.6, E.back);
    s.air.pic("piece", PIECE, x + 2 * z, y - (14 + 34 * w + 2.4 * Math.sin(s.L * 2) * w) * z, z, z > 0.05 ? 1 : 0);
  }
};
/* it stands in the light, large and quiet; an owner stands beside it and neither hides the other */
var SHOW = {
  nest: function (c) {
    var s = c.s, a = s.A, o = s.own[0], w1, w2, l, k;
    s.grow = k = a.folk ? 1 : /^(seapart|bookheap|armor)$/.test(a.o.art) ? 1.12 : a.fl === "g" ? 1.2 : o ? 1.22 : 1.34;
    if (!a.folk && (a.m > 1 || a.o.art === "bookheap")) {
      /* two of them, or a heap: the sign stands at the outer corner */
      s.signs.forEach(function (g) {
        if (g.e !== a || g.hand) { return; }
        g.e = { folk: false, fl: "a", w: a.w, o: a.o, m: a.m, top: function () { var up = a.o.art === "equus" ? 12 : 0; return [a.now[0] + up + Math.max(0, a.w * a.now[2] / 2 - (a.m > 1 ? 38 : 72)), a.top()[1] + 6 - up]; }, mid: function () { return a.mid(); } };
        Object.defineProperty(g.e, "now", { get: function () { return a.now; } });
      });
    }
    /* two things have a table, not the small block for one */
    s.table = !a.folk && a.fl === "h" && a.m > 1 ? Math.max(34, a.w * k * 0.44) : 0;
    if (!o || o.back) { return; }
    w1 = a.folk ? a.wide : Math.max(a.w * k, a.fl === "h" ? 2 * (s.table || 29) : 0);
    w2 = o.w.folk ? o.w.wide : o.w.w;
    l = -(w1 + w2 + 16) / 2;
    o.w.x = o.x = l + w2 / 2;
    o.w.f = 1;
    a.x = l + w2 + 16 + w1 / 2;
  },
  f: function (s) {
    var a = s.A, v = u(s.q, -0.1, 0.5, E.back), k = s.grow || 1, m;
    if (a.folk) { a.p.F = T.mix2([15.5, -23], [22, -76 + 4 * Math.sin(s.L * 8)], v); a.p.mouth = v > 0.3 ? "open" : "smile"; return; }
    a.stand(s, a.x, s.in(a));
    if (s.table && a.block && !a.long) {
      a.long = true;
      m = s.table;
      a.block.innerHTML = P("#e9dcc0", "M" + n(4 - m) + ",0V-30H" + n(m - 4) + "V0Z", 2) + P("#f6ecd2", "M" + n(-m) + ",-30H" + n(m) + "V-37H" + n(-m) + "Z", 2) + S("M" + n(10 - m) + ",-20H" + n(26 - m) + "M" + n(m - 28) + ",-11H" + n(m - 12), "#b9a987", 1.6);
    }
    a.at(a.now[0], a.now[1] + (a.o.art === "praemium" ? 12 : 0) - (a.fl === "h" ? a.dn * (k - 1) : 0) - (a.fl === "g" ? 0 : 3 * Math.abs(Math.sin(s.L * 1.6)) * v), a.now[2] * k * (1 + 0.05 * Math.sin(Math.PI * u(s.q, 0, 0.5))));
    m = a.mid();
    s.air.burst("here", s.V + 0.1, m[0], m[1] - a.up * 0.5 * k);
    if (MOVES[a.o.art]) { MOVES[a.o.art](s, a); }
  }
};
/* The head of the group is there, what goes with it is its sign, an owner stands beside it */
function group(W, J, en) {
  var M = W.length, kid = {}, h = -1, V, L, m, q, z, e = plain(en), of = -1, whole = "";
  if (M < 2 || J.box && J.box.length || W.some(function (x) { return !x.lemma || x.r && !/^(nom|gen)$/.test(x.r); })) { return null; }
  if (J.l.length !== M - 1 || J.l.some(function (l) { kid[l[1]] = 1; return l[2] !== "adj" && l[2] !== "of"; })) { return null; }
  W.forEach(function (x, i) { if (!kid[i]) { h = h < 0 ? i : -2; } });
  if (h < 0 || W[h].r === "gen") { return null; }
  V = W.map(copy);
  L = J.l.map(function (l) { return l.slice(); });
  V[h].r = "nom";
  if (V[h].pl == null) { V[h].pl = low(W[h].w) !== low(W[h].lemma) && /(ī|ae|ēs|a)$/.test(low(W[h].w)); }
  L.forEach(function (l) {
    var x = V[l[1]], w = low(x.w);
    if (l[2] === "of") {
      of = l[1];
      if (x.pl == null) { x.pl = /um$/.test(w); }
      if (w === "eārum") { x.fig = { kind: "folk", who: ["puella", "puella2"], num: 2, pl: true }; }
      if (W[h].lemma === "arma") { V[h].lemma = "@arma"; }
      if (W[h].lemma === "nōmen" && x.lemma === "rēs") { V[h].lemma = "@nōmen"; }
      if (W[h].lemma === "memoria" && x.lemma === "diēs") { V[h].lemma = "@memoria"; }
    } else if (x.lemma === "pulcher" && W[l[0]].lemma === "rosa") { x.lemma = "@pulcher"; } else if (x.lemma === "fīrmus" && W[l[0]].lemma === "arbor") { x.lemma = "@fīrmus"; } else if (x.lemma === "mediocris") { x.lemma = "@mediocris"; }
  });
  if (V[h].lemma === "mōrēs") { V[h].lemma = "@mōrēs"; V[h].pl = true; }
  /* one rich man */
  if (of >= 0 && low(W[of].w) === "dīvitis") { V[of].w = "dīves"; }
  /* the whole and what is taken of it are one picture with two tags */
  if (of >= 0 && Lex.THING[W[h].lemma + " " + W[of].lemma]) {
    whole = W[h].lemma + " " + W[of].lemma;
    if (L.some(function (l) { return l[0] === of; })) { return null; }
    V[h].lemma = whole;
    V[h].pl = false;
    V[of].mute = true;
    V[of].r = "";
    V[of].lemma = "ō";
    L = L.filter(function (l) { return l[1] !== of; });
  }
  L.push([M, h, ""]);
  V.push({ w: "est", lemma: "sum", r: "verb", deed: "exist" });
  m = A.read(V, { l: L, box: [] }, "there is " + e, { skip: {}, w: [M], lem: "sum", text: "", f: { t: "pr", p: V[h].pl ? 6 : 3 } });
  if (of >= 0) { V[of].w = W[of].w; }
  if (!m) { A.why = "group: " + A.why; return null; }
  if (!m.S || m.O || m.D || m.P || m.no != null) { A.why = "group with more"; return null; }
  q = Y.model(m, V, en);
  if (!q) { A.why = "group: " + A.why; return null; }
  q.V.text = "";
  q.d = SHOW;
  q.key = "group";
  if (whole) { m.S.of = { all: [of], pc: "gen", cs: "gen" }; }
  z = Y.scene(q, en);
  if (!z) { return null; }
  z.v[0].la = Y.clean(W.map(function (x) { return x.w; }).join(" "));
  z.v[0].cue.length = M;
  if (whole) { z.v[0].cue[of] = z.v[0].cue[h] + 0.4; }
  return z;
}

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why;
  if (h || !W || !J || !J.l) { return h; }
  A.why = "";
  h = asks(W, J, en, plain(en).toLowerCase()) || group(W, J, en);
  if (h) { return h; }
  A.why = A.why || why;
  return null;
};
})(typeof window === "undefined" ? global : window);
