/* More sentences that act themselves out (2.47), part 11: six that said something else when they were drawn by themselves.
   They have a scene already, so these stand before the older stage; every other sentence goes on to it untouched. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, FX = A.FX, stage0 = A.stage, GY = T.GY, E = G.E, mix = G.mix, n = K.n, P = K.P, Sv = K.S, C = K.C, LINE = C.LINE,
  RED = "#c1272d", GOLD = "#e2a93c", CREAM = "#fffaf0", WOOD = "#a8713c", F0 = [15.5, -23], N0 = [-16, -23];
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function w(s, a, b, e) { return G.u(s.q, a, b, e); }
function mix2(a, b, x) { return [mix(a[0], b[0], x), mix(a[1], b[1], x)]; }
function grp(par, html) { var g = document.createElementNS("http://www.w3.org/2000/svg", "g"); if (html) { g.innerHTML = html; } par.appendChild(g); return g; }
function hide(e) { if (e && !e.folk) { e.at(e.x, GY - 40, 0.001, 0); e.set1 = true; } }
/* only the outline of a thing: where it is missing, or where it belongs */
function outline(svg, fill, line) {
  return '<g stroke-dasharray="4.500 3.200">' + svg.replace(/ opacity="[^"]*"/g, "").replace(/fill="(?!none)[^"]*"/g, 'fill="' + fill + '"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="' + line + '"') + "</g>";
}
/* the tags stand where the words are in this picture: spot = {B: x} or {B: function (s) → x} */
function tags(h, spot) {
  var b0 = h.build;
  h.build = function (c) {
    b0(c);
    (c.row || []).forEach(function (r) { var z = spot[r.name]; if (z != null) { r.e = typeof z === "function" ? { get x() { return z(c.s); } } : { x: z }; } });
  };
  return h;
}

/* ---- "Puer sine librō nōn erit", "Nē sine librīs sīmus": in the cloud he has none, and that is crossed out; he himself gets his book */
FX.withbook = { pos: [84, 84], nest: function (c, q) {
  var s = c.s, g = s.zg = grp(s.c.sg, '<path d="' + G.puff(q.act.num > 1 ? 82 : 70, 54, 14) + '" fill="' + CREAM + '" stroke="' + LINE + '" stroke-width="2.400"/>'), i, z = q.act.num > 1 ? 0.66 : 0.74;
  s.za = T.make(g, { kind: "folk", who: q.act.who, num: q.act.num, adj: [], all: [] }, z);
  s.zb = [];
  s.A.dx = 56;
  s.A.wide += 12 * (q.act.num - 1);
  for (i = 0; i < q.act.num; i++) { s.zb.push(grp(g, outline(X.liber[0], "#f3ead6", RED))); }
  s.zx = grp(g, [[LINE, 11], [RED, 7]].map(function (k) { return Sv("M-64,-45L-41,-29M41,29L64,45M64,-45L41,-29M-41,29L-64,45", k[0], k[1]); }).join(""));
}, f: function (s) {
  var a = s.A, m = a.m, z = s.za, cx = -98, cy = 108, v = s.in({ t0: s.AT.B }), g = w(s, 0.55, 1.05, E.back), i, h, bk;
  hide(s.B);
  a.x = m > 1 ? 92 : 84;
  a.f = 1;
  a.p.F = [32, -40];
  a.p.n = [15, -39];
  a.p.nb = 1;
  a.p.mouth = g > 0.5 ? "open" : s.t > s.AT.B ? "flat" : "smile";
  a.p.eyes = g > 0.9 ? "happy" : "open";
  a.p.brow = s.t > s.AT.B && g < 0.5 ? -12 : 0;
  a.p.look = g > 0.5 ? [0.6, 0.4] : [-0.6, 0.2];
  a.p.sky = T.hop(s.t, s.V + 1, 8);
  a.commit(s.L);
  a.done = true;
  for (i = 0; i < m; i++) {
    h = a.pt(23, -42, i);
    s.air.pic("gap" + i, outline(X.liber[0], "none", "#8a6a44"), h[0], h[1], 0.95, s.t > s.AT.B ? 0.9 * (1 - w(s, 0.5, 0.7)) : 0, 0, s.c.front);
    s.air.pic("book" + i, X.liber[0], h[0], h[1] - 70 * (1 - w(s, 0.55, 1, E.out)), 0.95 * Math.max(0.001, g), g > 0.02 ? 1 : 0, 3 * Math.sin(s.L * 1.6 + i), s.c.front);
  }
  s.air.burst("glad", s.V + 1, a.x, GY - 124);
  /* (his hands are empty, and beside him is only the outline of what is missing) */
  z.x = m > 1 ? -27 : -22;
  z.f = 1;
  z.p = { y: 43, sh: 0, mouth: "frown", brow: -14, look: [0.8, 0.5], F: [24, -34], n: [-24, -34], nb: -1, fb: 1 };
  z.commit(s.L);
  s.zb.forEach(function (b, i) { bk = m > 1 ? [36 + 6 * i, -14 + 29 * i] : [33, 8]; b.setAttribute("transform", "translate(" + bk[0] + " " + bk[1] + ") scale(" + (m > 1 ? 0.62 : 0.84) + ")"); });
  s.zg.setAttribute("transform", "translate(" + cx + " " + n(cy + 1.5 * Math.sin(s.L * 1.5)) + ") scale(" + n(Math.max(0.001, v)) + ")");
  s.zx.setAttribute("transform", "scale(" + n(Math.max(0.001, w(s, 0, 0.3, E.back))) + ")");
} };

/* ---- "Poēta sub portā puerōs docet": a wide gate stands open, and they are under its arch */
var ARCH = P("#d9cdb4", "M-182,4V-138H-168V-148H-146V-138H-128V-148H-106V-138H-88V-148H-66V-138H-48V-148H-26V-138H-11V-148H11V-138H26V-148H48V-138H66V-148H88V-138H106V-148H128V-138H146V-148H168V-138H182V4H128V-86C128,-142 -128,-142 -128,-86V4Z", 2.6) +
    Sv("M-172,-118H-150M-140,-100H-122M-176,-84H-150M-160,-62H-138M-176,-40H-152M-156,-18H-136M172,-118H150M140,-100H122M176,-84H150M160,-62H138M176,-40H152M156,-18H136M-92,-131H-74M74,-131H92", "#9b8a68", 2) +
    Sv("M-136,2V-87C-136,-150 136,-150 136,-87V2", "#b3a27e", 2.4),
  LEAF = P("#8a5a30", "M-127,4V-86C-124,-98 -114,-108 -104,-113V-4Z", 2.2) + Sv("M-119,-94V0M-111,-103V-2", "#5a3a1e", 1.6) + Sv("M-127,-24L-104,-28M-127,-70L-104,-76", "#4a4a50", 3);
FX.undergate = { set: "via", pos: [-62, 48], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), g = s.in(s.at || { t0: 0 });
  if (s.at && s.at.a) { s.at.x = 150; s.at.at(150, GY, 0.001); }
  s.air.pic("arch", ARCH + LEAF + '<g transform="scale(-1 1)">' + LEAF + "</g>", 0, GY + 2, Math.max(0.001, g), 1, 0, s.c.back);
  a.x = -62;
  b.x = 48;
  T.inHands(s, a, { fl: "h", w: 30, at: function () {} , unblock: null, t0: 0 }, 22, -36);
  a.done = false;
  a.p.n = [2, -36];
  a.p.nb = 1;
  a.p.F = mix2(F0, [34, -60 + 4 * Math.sin(s.L * 3) * v], v);
  a.p.mouth = v > 0.3 ? (Math.sin(s.L * 8) > -0.2 ? "open" : "o") : "smile";
  a.p.browY = 2 * v;
  a.commit(s.L);
  a.done = true;
  g = a.handN();
  s.air.pic("scroll", X.liber[0], g[0] + 3, g[1] - 3, 0.72, 1, -4, s.c.front);
  s.air.waves("snd", v, a.x + 32, GY - 74, 1);
  b.p.look = [0.8, -0.3];
  b.p.F = mix2(F0, [19, -76], w(s, 0.8, 1.1));
  b.p.eyes = s.q > 0.9 ? "happy" : "wide";
  b.p.mouth = s.q > 0.9 ? "open" : "o";
  s.air.burst("idea", s.V + 0.8, b.x, b.top()[1] - 2);
} };

/* ---- "Quidque locum suum habet": four different things, and each goes to the one place that has its shape */
var HOME = ["liber", "corona", "malleus", "speculum"], FROM = [2, 0, 3, 1], HUE = ["#2f6d80", "#2f7a4a", "#b3202a", "#a8721e"], NX = [-126, -42, 42, 126];
Lex.THING["@quidque"] = "res a n";
FX.ownplace = { set: "ludus", f: function (s) {
  var d = P(WOOD, "M-176,-46H176V46H-176Z", 2.6), i, k, x0, y0, x, y, v, a, sz, up;
  HOME.forEach(function (z, i) {
    a = X[z];
    d += P("#f1e2c4", "M" + (NX[i] - 36) + ",-39H" + (NX[i] + 36) + "V39H" + (NX[i] - 36) + "Z", 2) + '<g transform="translate(' + NX[i] + " " + n((a[2] - a[3]) / 2 * 1.02) + ') scale(1.020)">' + outline(a[0], "#d8c39a", HUE[i]) + "</g>";
  });
  hide(s.A);
  hide(s.B);
  s.air.pic("rack", d, 0, 104, Math.max(0.001, s.in({ t0: s.AT.B })), 1, 0, s.c.back);
  HOME.forEach(function (z, i) {
    a = X[z];
    k = FROM[i];
    x0 = NX[k];
    up = (a[2] - a[3]) / 2;
    y0 = GY - a[3] * 0.92 + 2;
    v = w(s, 0.1 + 0.28 * i, 0.75 + 0.28 * i, E.io);
    x = mix(x0, NX[i], v);
    y = mix(y0, 104 + up * 1.02, v) - 16 * Math.sin(Math.PI * v);
    sz = mix(0.92, 1.02, v) * G.pop(s.t, s.AT.A + 0.12 * k);
    /* the way it went stays to be seen */
    s.air.pic("way" + i, '<path fill="none" stroke="' + HUE[i] + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 7.500" d="M' + x0 + "," + (GY - 6) + "Q" + n((x0 + NX[i]) / 2) + "," + (GY - 26) + " " + NX[i] + ',156"/>' +
      '<path d="M-6.500,5L0,-7L6.500,5Z" transform="translate(' + NX[i] + ' 155)" fill="' + HUE[i] + '" stroke="' + CREAM + '" stroke-width="1.200"/><circle cx="' + x0 + '" cy="' + (GY - 6) + '" r="4" fill="' + HUE[i] + '"/>', 0, 0, 1, 0.9 * w(s, 0.5 + 0.28 * i, 0.8 + 0.28 * i), 0, s.c.marks);
    s.air.pic("th" + i, a[0], x, y, Math.max(0.001, sz), 1, 0, s.c.front);
    s.air.burst("in" + i, s.V + 0.75 + 0.28 * i, NX[i], 62);
  });
} };

/* ---- "Puella pedem in aquā tenet": she sits on the bank, and one foot hangs into the water */
FX.footin = { set: "hortus", pos: [-52, 0], f: function (s) {
  var a = s.A, v = w(s, -0.05, 0.3), e0, ex = -34, top = GY - 34, sea = GY - 21, r;
  hide(s.B);
  a.x = -52;
  a.f = 1;
  s.sea = false;
  s.air.pic("water0", P("#8cc6d3", "M" + (ex - 16) + "," + sea + "H420V60H" + (ex - 16) + "Z", 0.01).replace(/V60H/, "V260H"), 0, 0, 1, 1, 0, s.c.back);
  s.air.pic("bank", P("#c9b184", "M-420,260V" + top + "H" + (ex - 6) + "C" + (ex + 4) + "," + top + " " + (ex + 3) + "," + (top + 14) + " " + (ex - 1) + "," + (top + 24) + "C" + (ex + 5) + "," + (top + 42) + " " + (ex - 5) + "," + (top + 60) + " " + (ex - 2) + ",260Z", 2.2) +
    P("#8fb35c", "M-420," + (top + 9) + "V" + (top - 3) + "H" + (ex - 8) + "C" + (ex + 4) + "," + (top - 3) + " " + (ex + 6) + "," + (top + 8) + " " + (ex - 4) + "," + (top + 9) + "Q" + (ex - 14) + "," + (top + 4) + " " + (ex - 24) + "," + (top + 9) + "T" + (ex - 44) + "," + (top + 9) + "T" + (ex - 64) + "," + (top + 9) + "T" + (ex - 84) + "," + (top + 9) + "T" + (ex - 104) + "," + (top + 9) + "Z", 2) +
    Sv("M" + (ex - 40) + "," + (top + 30) + "h14M" + (ex - 86) + "," + (top + 24) + "h18M" + (ex - 130) + "," + (top + 34) + "h12", "#9c855a", 2), 0, 0, 1, 1, 0, s.c.back);
  s.air.pic("tuft", Sv("M-6,0C-7,-8 -10,-12 -14,-15M0,0V-19M6,0C7,-8 10,-13 14,-14", "#5f8a3a", 3), -150, top - 1, 1, 1, 0, s.c.back);
  FX.sit.f(s);
  s.air.hide("bench");
  e0 = a.p.each;
  a.p.each = function (q, i, fig) {
    var c = fig.C;
    e0(q, i, fig);
    if (fig.wet) { return; }
    fig.wet = 1;
    /* the other leg is drawn up under her clothes */
    fig.lap.innerHTML = Sv("M29,-25L34,7", LINE, 10.6) + Sv("M29,-25L34,7", c.sk, 6.4) + P(c.sk, "M29.500,6C28,12 30,13.500 34,13.500H45C49,13.500 48,8.500 43,7.500L38.500,5H30Z", 1.9) + Sv("M42.500,9.500L45.500,10.500", LINE, 1.2, 0.6) +
      P(c.c, "M-17,-37C-20,-30 -21,-19 -13,-18.500H15C22,-17 29,-15 36,-14C40,-20 38,-31.500 31,-33C24,-35 17,-36 12,-39Z") + Sv("M-12,-19.300H15C22,-18 29,-16 35.500,-15", c.c2, 2.6, 0.9) + Sv("M-4,-27Q10,-23.500 21,-26.500", LINE, 1.3, 0.4);
  };
  a.p.y = GY - 20 + 10 * (1 - v);
  a.p.n = mix2(N0, [-20, -20], v);
  a.p.nb = -1;
  a.p.F = mix2(F0, [25, -35], v);
  a.p.look = [0.8, 0.7];
  a.p.head = 5 * v;
  r = [a.x + 38 * a.figs[0].sz, sea];
  s.wet = r[0];
  /* the water in front lets the foot be seen; rings go out from it */
  s.air.pic("water1", '<path d="M0,0Q12,-5 24,0T48,0T72,0T96,0T120,0T144,0T168,0T192,0T216,0T240,0T264,0T288,0T312,0T336,0T360,0T384,0T408,0T432,0V80H0Z" fill="#5fa9bd" opacity=".42"/>' +
    Sv("M0,0Q12,-5 24,0T48,0T72,0T96,0T120,0T144,0T168,0T192,0T216,0T240,0T264,0T288,0T312,0T336,0T360,0T384,0T408,0T432,0", "#eaf6f4", 3), ex + 2, sea + 1.2 * Math.sin(s.L * 1.6), 1, 1, 0, s.c.front);
  [0, 1, 2].forEach(function (i) {
    var z = (s.L * 0.4 + i / 3) % 1;
    s.air.pic("ring" + i, '<ellipse rx="26" ry="6" fill="none" stroke="#fffaf0" stroke-width="2.200"/>', r[0] + 6, sea + 2, 0.35 + 1.15 * z, v * (1 - z), 0, s.c.front);
  });
  s.air.pic("fish", X.piscis[0], 140 + 10 * Math.sin(s.L * 0.8), GY + 1, 0.6, 0.55, 0, s.c.back);
} };

/* ---- "Nihil est quod nōn videās": he sees all there is; what he does not see is the empty ring */
var EYE = P(CREAM, "M-15,0Q0,-14 15,0Q0,14 -15,0Z", 2) + '<circle r="5" fill="#3b2a1a"/><circle cx="-1.600" cy="-1.600" r="1.500" fill="#fff"/>',
  SEEN = [["dies", -62, 74, 0.72], ["arbor", 12, 132, 0.68], ["casa", 92, 122, 0.86], ["equus", -24, 200, 0.78], ["donum", 62, 184, 0.92]];
FX.seeall = { set: "hortus", pos: [-150, 150], nest: function () {}, f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), x0, y0, bx = 158, by = GY - 34, g;
  a.x = -152;
  a.f = 1;
  a.p.F = mix2(F0, [20, -76], v);
  a.p.fb = 1;
  a.p.eyes = v > 0.3 ? "wide" : "open";
  a.p.look = [0.9, 0.5 * Math.sin(s.L * 1.7)];
  a.p.mouth = v > 0.5 ? "open" : "smile";
  x0 = a.x + 26;
  y0 = GY - 70;
  SEEN.forEach(function (z, i) {
    var p = X[z[0]], my = z[2] - (p[2] - p[3]) / 2 * z[3], g = w(s, 0.1 + 0.16 * i, 0.5 + 0.16 * i), r = Math.max(p[1], p[2] + p[3]) / 2 * z[3] + 5, d = Math.hypot(z[1] - x0, my - y0), k = Math.max(0, 1 - r / d);
    s.air.pic("glow" + i, '<circle r="' + n(r) + '" fill="#fff3b0" stroke="' + GOLD + '" stroke-width="2.400" opacity=".85"/>', z[1], my, Math.max(0.001, g), 1, 0, s.c.back);
    s.air.pic("ray" + i, '<path fill="none" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 8" d="M0,0L' + n((z[1] - x0) * k) + "," + n((my - y0) * k) + '"/>', x0, y0, 1, g, 0, s.c.marks);
    s.air.pic("it" + i, p[0], z[1], z[2], z[3] * G.pop(s.t, 0.1 + 0.1 * i), 1, 0, s.c.back);
    s.air.pic("eye" + i, EYE, z[1] + r * 0.72, my - r * 0.72, 0.72 * Math.max(0.001, w(s, 0.4 + 0.16 * i, 0.65 + 0.16 * i, E.back)), 1, 0, s.c.front);
  });
  /* nothing: a ring with nothing in it, and the only eye that is crossed out */
  g = s.in({ t0: s.AT.B });
  hide(b);
  s.air.pic("none", '<circle r="28" fill="#fffaf0" stroke="#8a8078" stroke-width="3" stroke-dasharray="7 6"/>', bx, by, Math.max(0.001, g), 1, 6 * Math.sin(s.L), s.c.back);
  s.air.pic("blind", '<g transform="scale(1.150)">' + EYE + "</g>" + Sv("M-16,-15L16,15", LINE, 8) + Sv("M-16,-15L16,15", RED, 4.6), bx, by - 46, Math.max(0.001, w(s, 1.1, 1.4, E.back)), 1, 0, s.c.front);
} };

/* ---- which sentence: by all of its words, in their order */
function act(W, J, en, set, tune, spot) {
  var V = W.map(copy), h;
  set(V);
  h = stage0(V, J, en);
  if (!h || !h.model) { return null; }
  if (tune) { tune(h.model); h = Y.scene(h.model, en); }
  return h && spot ? tags(h, spot) : h;
}
function books(v, o) {
  return function (W, J, en) {
    return act(W, J, en, function (V) { V[v].deed = "withbook"; V[o].job = "O"; }, function (q) { q.m.O.cs = q.m.O.pc = "abl"; }, { B: -98 });
  };
}
var MINE = {
  "puer sine librō nōn erit": books(4, 2),
  "nē sine librīs sīmus": books(3, 2),
  "poēta sub portā puerōs docet": function (W, J, en) { return act(W, J, en, function (V) { V[4].deed = "undergate"; }, null, { at: 150 }); },
  "quidque locum suum habet": function (W, J, en) { return act(W, J, en, function (V) { V[0].lemma = "@quidque"; V[3].deed = "ownplace"; }, null, { A: -84, B: 84 }); },
  "puella pedem in aquā tenet": function (W, J, en) { return act(W, J, en, function (V) { V[4].deed = "footin"; }, null, { A: -74, B: function (s) { return (s.wet || -10) + 6; }, at: 118 }); },
  "nihil est quod nōn videās": function (W, J, en) {
    return act(W, J, en, function () {}, function (q) { q.d = FX.seeall; q.m.more = []; q.put = function (put) { put({ all: [1], cs: "verb" }, "est", { x: 142 }, "conj", 0.5); }; }, { "B+": 104, B: 178 });
  }
};
A.stage = function (W, J, en) {
  var k = W && J && J.l && W.length < 6 ? MINE[W.map(function (x) { return low(x.w); }).join(" ")] : null, h = k ? k(W, J, en) : null;
  return h || stage0(W, J, en);
};
})(typeof window === "undefined" ? global : window);
