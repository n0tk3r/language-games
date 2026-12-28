/* The scenes, first half. Every scene: the words for the parchment (js/lines.js works out their lines), and what the
   figures do, as a function of time. */
(function (root) {
"use strict";
if (!root.Acts || !root.Acts.Stg || !root.Acts.Sets) { return; }
var K = root.Acts.Cast, G = root.Acts.Stg, B = root.Acts.Sets, el = K.el, grp = K.grp, n = K.n, k = G.k, u = G.u, mix = G.mix, pick = G.pick, E = G.E, C = K.C,
  GY = G.GY;
var AD = 1.26, CH = 1.1, PY = 216;
var SC = root.Acts.list = [];
/* a name plate that comes in at its word's moment */
function plate(c, text, cs, o) { return new G.Tag((o && o.par) || c.tags, text, cs, o); }
function hop(t, t0, h, d) { var v = (t - t0) / (d || 0.5); return v <= 0 || v >= 1 ? 0 : 4 * h * v * (1 - v); }
/* turning round: never thinner than half a figure, and over in a tenth of a second */
function turn(t, t0, a, b) { var x = mix(a, b, u(t, t0, t0 + 0.14, E.lin)); return Math.abs(x) < 0.5 ? (x < 0 ? -0.5 : 0.5) : x; }
function local(f, x, y) { return [(x - f.x) * f.f / f.s, (y - f.y) / f.s]; }
function mix2(a, b, x) { return [mix(a[0], b[0], x), mix(a[1], b[1], x)]; }
root.Acts.ScH = { turn: turn, AD: AD, CH: CH, PY: PY, plate: plate, hop: hop, local: local, mix2: mix2 };

/* ---------- chapter 2: who gives, who receives */
SC.push({
  id: "dat", ch: 2, T: 6.8, name: "Giving",
  v: [
    { la: "Poēta puellae rosās dat", sw: "Poēt<b>a</b> puell<b>ae</b>", idea: "The endings tell you who gives and who receives.", cue: [0.9, 3.0, 2.3, 0.15], act: 3.7 },
    { sw: "Poēt<b>ae</b> puell<b>a</b>", idea: "Same places, new endings: now the girl gives.", en: "The girl gives roses to the poet.", cue: [3.0, 0.9, 2.3, 0.15], act: 3.7,
      w: [["Poētae", "dat", "", 0], ["puella", "nom", "", 1], ["rosās", "acc", "", 2], ["dat", "verb", "", 3]] }
  ],
  build: function (c, v){
  c.bg.innerHTML = B.SET.hortus();
  c.rb = new K.Thing("rosae", c.back);
  c.a = new K.Figure("poeta", c.fig);
  c.b = new K.Figure("puella", c.fig);
  c.rf = new K.Thing("rosae", c.front);
  c.ta = plate(c, v ? "Poēt<b>ae</b>" : "Poēt<b>a</b>", v ? "dat" : "nom");
  c.tb = plate(c, v ? "puell<b>a</b>" : "puell<b>ae</b>", v ? "nom" : "dat");
  c.tr = plate(c, "rosās", "acc", { string: 13, px: 17 });
  c.vb = new G.Verb(c.top, "dat");
  c.h = new G.Burst(c.fx, "spark", 6, 44);
},
frame: function (c, t, L){
  var v = c.v, d = v ? -1 : 1, g = v ? c.b : c.a, r = v ? c.a : c.b, sg = v ? CH : AD, sr = v ? AD : CH, x0 = v ? 158 : -158, x1 = v ? 42 : -40,
    gx = k(t, [[0.7, x0], [2.05, x1]]), rx = v ? -66 : 68, mx = v ? -10 : 12, my = GY - 52, w = u(t, 0.7, 1) * (1 - u(t, 1.8, 2.1)), p, q, tk = 4.35, h, pos,
    hid = [-13, -31], up = [28, -43];
  p = { x: gx, y: GY, s: sg, f: d, look: [0.9, 0.1], turn: 1.5 };
  p.F = k(t, [[2.15, hid], [2.6, [25, -33]], [2.95, up], [3.45, up], [4.1, local(p, mx, my)], [tk + 0.1, local(p, mx, my)], [tk + 0.7, [16, -23]]]);
  p.n = k(t, [[3.4, [-16, -23]], [4.1, [12, -34]], [tk + 0.2, [12, -34]], [tk + 0.8, [-16, -23]]]);
  p.fb = t < 2.3 ? -1 : 1;
  p.nb = 1;
  p.lean = k(t, [[3.4, 0], [4.1, 7], [tk + 0.2, 7], [tk + 0.7, 0]]);
  p.mouth = pick(t, [[0, "smile"], [2.4, "open"], [3.2, "smile"], [3.7, "open"], [tk + 0.4, "smile"]]);
  p.browY = k(t, [[2.3, 0], [2.6, 3], [5, 3], [5.4, 0]]);
  p.eyes = t > 5.15 ? "happy" : "open";
  p.blush = k(t, [[2.4, 0.42], [3.2, 0.85]]);
  p.sky = hop(t, 5.25, 9) + hop(t, 5.8, 6);
  p.y -= p.sky;
  G.alive(p, L, 1);
  G.walk(p, Math.abs(gx - x0), w, sg);
  if (t < 2.15) { p.F = hid; }
  g.pose(p);
  q = { x: rx, y: GY, s: sr, f: -d, look: [k(t, [[1.4, 0.2], [1.8, 0.9]]), k(t, [[4.6, 0], [4.9, 0.8]])], turn: 1.5 };
  q.eyes = t < 2.6 ? "open" : t < 4.3 ? "wide" : t < 4.95 ? "open" : t < 5.7 ? "shut" : "happy";
  q.mouth = pick(t, [[0, "flat"], [1.8, "smile"], [2.6, "o"], [3.4, "open"], [tk + 0.4, "smile"]]);
  q.browY = k(t, [[2.5, 0], [2.7, 4], [4.2, 4], [4.8, 0]]);
  q.blush = k(t, [[2.6, 0.42], [3.4, 1]]);
  h = k(t, [[5.35, [25, -38]], [5.95, [30, -25]]]);
  q.F = k(t, [[2.55, [15.5, -23]], [2.85, [15, -46]], [3.55, [15, -46]], [4.15, local(q, mx, my)], [tk + 0.1, local(q, mx, my)], [tk + 0.75, [25, -38]]]);
  if (t > 5.3) { q.F = h; }
  q.n = k(t, [[2.55, [-16, -23]], [2.85, [-5, -46]], [3.55, [-5, -46]], [4.15, [14, -40]], [tk + 0.75, [18, -32]], [5.35, [18, -32]], [5.95, [21, -22]]]);
  q.nb = 1;
  q.fb = 1;
  q.head = k(t, [[tk + 0.5, 0], [tk + 0.95, 9], [5.5, 9], [5.9, -3]]);
  q.sky = hop(t, 2.6, 5, 0.35) + hop(t, 6, 6);
  q.y -= q.sky;
  q.lean = k(t, [[3.5, 0], [4.1, 5], [tk + 0.6, 0]]);
  G.alive(q, L, 2.3);
  r.pose(q);
  pos = mix2(g.handF(), r.handF(), u(t, tk - 0.1, tk + 0.12));
  if (t < 2.32) { c.rb.at(pos[0], pos[1], -d * 28, 1.02); c.rf.at(0, 0, 0, 1, 0); }
  else { c.rb.at(0, 0, 0, 1, 0); c.rf.at(pos[0], pos[1], d * k(t, [[2.32, -28], [2.95, 6], [4, 10], [tk + 0.7, -20]]), k(t, [[2.32, 1.02], [2.95, 1.12]])); }
  c.tr.at(pos[0], Math.min(pos[1] + 31, PY - 28), t < 2.75 ? 0 : E.el(Math.min(1, (t - 2.75) / 0.7)), 1, 3 * Math.sin(L * 2.2));
  c.ta.at(c.a.q.x, PY, G.pop(t, v ? 3.0 : 0.9));
  c.tb.at(c.b.q.x, PY, G.pop(t, v ? 0.9 : 3.0));
  c.vb.at(0, 31, G.pop(t, 3.7, [tk]));
  c.h.at(t, 5.1, rx, GY - 92 * sr, 1);
}
});

/* ---------- chapter 3: the anger of the man */
SC.push({
  id: "ira", ch: 3, T: 7, name: "Whose?",
  v: [{ la: "Īra virī puerōs terret", idea: "Not the man, but his anger does the frightening.", cue: [1.5, 2.45, 4.1, 0.15], act: 3.55 }],
  build: function (c){
  c.bg.innerHTML = B.SET.vicus();
  c.dark = el("rect", { x: -400, y: -10, width: 800, height: 280, fill: "#5b1420", opacity: 0 }, c.bg);
  c.a = new K.Figure("vir", c.fig);
  c.b1 = new K.Figure("puer3", c.fig);
  c.b2 = new K.Figure("puer", c.fig);
  c.ball = new K.Thing("pila", c.fig);
  c.rib0 = el("path", { fill: "none", stroke: "#7a3f00", "stroke-width": 5.6, "stroke-linecap": "round" }, c.front);
  c.rib = el("path", { fill: "none", stroke: "#f59a2e", "stroke-width": 2.8, "stroke-linecap": "round" }, c.front);
  c.bow = grp(c.front, '<path d="M0,0C-6,-11 -19,-12 -18,-1C-17,8 -6,7 0,0C6,-11 19,-12 18,-1C17,8 6,7 0,0ZM-2,2L-9,17L-4,15L-1,19ZM2,2L9,17L4,15L1,19Z" fill="#f59a2e" stroke="#7a3f00" stroke-width="1.800" stroke-linejoin="round"/><circle r="4" fill="#ffc06a" stroke="#7a3f00" stroke-width="1.600"/>');
  c.cl = grp(c.front, '<path d="' + G.puff(50, 33, 12) + '" fill="#7d1620" stroke="' + C.LINE + '" stroke-width="2.4"/><path d="' + G.puff(45, 28, 12) +
    '" fill="#cf3a32" transform="translate(-1 -2)"/><path d="M-30,-16C-24,-26 -10,-29 -2,-27" stroke="#f08a78" stroke-width="4" stroke-linecap="round" fill="none"/>');
  c.face = grp(c.cl, '<path d="M-23,-12L-3,-4C-4,5 -20,6 -23,-12ZM25,-12L5,-4C6,5 22,6 25,-12Z" fill="#fff6d8" stroke="' + C.LINE +
    '" stroke-width="2" stroke-linejoin="round"/><circle cx="-9.500" cy="-2.300" r="2.900" fill="#1c110b"/><circle cx="11.500" cy="-2.300" r="2.900" fill="#1c110b"/><path d="M-27,-16L-2,-6M29,-16L4,-6" stroke="' +
    C.LINE + '" stroke-width="4" stroke-linecap="round"/>');
  c.m0 = grp(c.cl, '<path d="M-10,15Q1,7 12,15" stroke="' + C.LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  c.m1 = grp(c.cl, '<path d="M-17,9Q1,2 19,9Q19,26 1,27Q-17,26 -17,9Z" fill="#3d0b10" stroke="' + C.LINE +
    '" stroke-width="2.200"/><path d="M-13,8.500L-9,15L-5,7L-1,14L3,6.500L7,14L11,7.500L14,14L16,9Z" fill="#fff6d8"/>');
  c.bolt = grp(c.front, '<path d="M0,0L-7,13H-1L-6,27L9,9H2L7,0Z" fill="' + C.GOLD + '" stroke="' + C.LINE +
    '" stroke-width="1.800" stroke-linejoin="round"/>');
  c.bolt2 = c.bolt.cloneNode(true);
  c.front.appendChild(c.bolt2);
  c.front.appendChild(c.bow);
  c.wav = [];
  for (var i = 0; i < 3; i++) { c.wav.push(el("path", { fill: "none", stroke: "#b3202a", "stroke-width": 3.6, "stroke-linecap": "round" }, c.front)); }
  c.puffs = [];
  for (i = 0; i < 4; i++) { c.puffs.push(el("circle", { r: 6, fill: "#cf3a32", stroke: "#7d1620", "stroke-width": 1.6 }, c.fx)); }
  c.ti = plate(c, "Īra", "nom", { string: 8 });
  c.tv = plate(c, "virī", "gen");
  c.tp = plate(c, "puerōs", "acc");
  c.vb = new G.Verb(c.top, "terret");
},
frame: function (c, t, L){
  var ax = -132, p, q, i, a = u(t, 0.7, 1.6), R = 3.55, cx, cy, s, roar = u(t, R - 0.12, R + 0.1) * (1 - u(t, 5.1, 5.6)), h, sh = Math.sin(L * 46),
    hold = u(t, R, R + 0.3), d, wv;
  c.dark.setAttribute("opacity", n(0.24 * u(t, 1.4, 2.6)));
  p = { x: ax + a * sh * 0.5 * (1 - u(t, 5.6, 6.4)), y: GY, s: AD, f: 1, look: [0.6, 0.1], brow: 22 * a, browY: -2.5 * a, mouth: t < 0.8 ? "flat" : "grit",
    blush: mix(0.42, 1, a), n: [mix(-16, -18, a), mix(-23, -30, a)], F: [mix(15.500, 19, a), mix(-23, -30, a)], lean: 3 * a, ln: [mix(-6, -9, a), 0, 0], lf:
    [mix(6, 9, a), 0, 0], sq: 0.02 * a * Math.sin(L * 9), turn: 1, blink: 0.34 * a };
  G.alive(p, L, 0.4);
  c.a.pose(p);
  h = c.a.world([0, -92]);
  cx = k(t, [[1.3, h[0] + 4], [2.35, -40, E.out], [R - 0.5, -46], [R, 18, E.in], [4.9, 12], [5.6, -14]]);
  cy = k(t, [[1.3, h[1] - 8], [2.35, 74, E.out], [R - 0.5, 68], [R, 84, E.in], [4.9, 82], [5.6, 76]]) + 2.4 * Math.sin(L * 2.1);
  s = k(t, [[1.3, 0.05], [2.35, 0.94, E.back], [R - 0.5, 0.88], [R, 1.2, E.back], [4.9, 1.16], [5.6, 1]]);
  c.cl.style.display = c.rib.style.display = c.rib0.style.display = t < 1.3 ? "none" : "";
  c.cl.setAttribute("transform", "translate(" + n(cx + roar * sh * 1.5) + " " + n(cy + roar * Math.cos(L * 39) * 1.2) + ") rotate(" +
    n(k(t, [[R - 0.5, 0], [R - 0.1, -9], [R + 0.1, 7], [5, 5], [5.6, 0]])) + ") scale(" + n(s) + ")");
  c.m0.style.display = roar > 0.4 ? "none" : "";
  c.m1.style.display = roar > 0.4 ? "" : "none";
  /* the ribbon says whose anger it is: it stays tied to the man */
  d = u(t, 2.35, 2.95);
  q = [h[0] + 10, h[1] + 62];
  wv = 5 * Math.sin(L * 2.4);
  d = "M" + n(q[0]) + "," + n(q[1]) + "Q" + n(mix(q[0], cx, 0.3) + wv) + "," + n(q[1] + 4 - wv) + " " + n(mix(q[0], cx - 30 * s, d)) + "," +
    n(mix(q[1], cy + 18 * s, d));
  c.rib.setAttribute("d", d);
  c.rib0.setAttribute("d", d);
  c.bow.setAttribute("transform", "translate(" + n(cx - 30 * s) + " " + n(cy + 18 * s) + ") rotate(-24) scale(" + n(Math.max(0.001, G.pop(t, 2.9))) + ")");
  if (t < 2.35) { c.rib.style.display = c.rib0.style.display = "none"; }
  for (i = 0; i < 4; i++) {
    s = (t - 0.9 - i * 0.16) / 0.9;
    c.puffs[i].style.display = s > 0 && s < 1 ? "" : "none";
    c.puffs[i].setAttribute("transform", "translate(" + n(h[0] + (i % 2 ? 9 : -9) * (0.4 + s)) + " " + n(h[1] - 4 - 24 * s) + ") scale(" + n(0.4 + s * 0.9) +
      ")");
    c.puffs[i].setAttribute("opacity", n(1 - s));
  }
  [c.bolt, c.bolt2].forEach(function (b, j) {
    var o = roar > 0.2 && (Math.floor(L * 7) + j) % 3 !== 0 ? 1 : 0;
    b.setAttribute("transform", "translate(" + n(cx + (j ? 34 : -22)) + " " + n(cy + 32) + ") rotate(" + (j ? -24 : 14) + ")");
    b.setAttribute("opacity", o);
  });
  for (i = 0; i < 3; i++) {
    s = ((L * 1.9 + i / 3) % 1);
    wv = 20 + s * 26;
    c.wav[i].setAttribute("d", "M" + n(cx + 44 + s * 30) + "," + n(cy + 4 - wv * 0.55) + "Q" + n(cx + 54 + s * 36) + "," + n(cy + 8) + " " +
      n(cx + 40 + s * 28) + "," + n(cy + 12 + wv * 0.55));
    c.wav[i].setAttribute("opacity", n(roar * (1 - s)));
  }
  /* the boys play ball until the anger roars at them */
  [[c.b2, 88, -1, 0], [c.b1, 176, -1, 1]].forEach(function (b, j) {
    var f = j ? -1 : k(t, [[2.12, 1], [2.32, -1]]), cat = 1 - u(t, 2.1, 2.45),
      z = { x: b[1] - 6 * j + k(t, [[R, 0], [R + 0.45, j ? -2 : 28, E.out]]), y: GY, s: CH, f: f, look: [t < 2.2 ? 0.7 : 0.9, t < 2.2 ? 0.2 : -0.6] },
      ph = (t * 0.9 + (j ? 0.5 : 0)) % 1, fear = hold;
    z.eyes = t < 2.2 ? "open" : "wide";
    z.mouth = t < 2.2 ? "smile" : t < R ? "o" : t < 5.2 ? "shout" : "wobble";
    z.brow = -16 * u(t, 2.2, 2.6);
    z.browY = 3 * u(t, 2.2, 2.6);
    z.n = mix2(mix2([-14, -26], j ? [10, -58] : [6, -62], fear), [14, -40 - 8 * Math.max(0, Math.sin(ph * 6.28))], cat);
    z.F = mix2(mix2([17, -28], j ? [22, -60] : [19, -64], fear), [20, -42 - 8 * Math.max(0, Math.sin(ph * 6.28))], cat);
    z.lean = -9 * fear;
    z.head = -4 * fear;
    z.sky = hop(t, R + 0.02 + j * 0.05, 17, 0.55);
    z.y -= z.sky;
    var air = Math.min(1, z.sky / 12);
    z.ln = [-6 - 2 * fear - 3 * air, 4 * air, 20 * air];
    z.lf = [6 + fear + 3 * air, 8 * air, -10 * air];
    z.x += fear * (z.sky < 1 ? sh * 0.9 : 0);
    z.blush = 0.42 * (1 - fear * 0.6);
    z.skew = 5 * fear;
    G.alive(z, L, 3 + j);
    b[0].pose(z);
  });
  s = (t * 0.9) % 1;
  i = Math.floor(t * 0.9) % 2;
  if (t < 2.2) {
    c.ball.at(mix(116, 150, i ? 1 - s : s), GY - 50 - 60 * s * (1 - s), t * 200, 1);
  } else {
    s = t - 2.2;
    c.ball.at(133 + Math.min(62, s * 26), GY - 7 - Math.abs(Math.cos(Math.min(s, 1.1) * 4.6)) * 36 * Math.max(0, 1 - s / 1.1), s * 190 > 460 ? 460 : s * 190,
      1);
  }
  c.tv.at(ax, PY, G.pop(t, 2.45));
  c.ti.at(cx - 2, cy + 56, G.pop(t, 1.95));
  c.tp.at(144, PY, G.pop(t, 4.1));
  c.vb.at(k(t, [[R, 70], [R + 0.3, 84, E.out]]), 31, G.pop(t, R));
}
});

/* ---------- chapter 4: sum works like an equals sign */
SC.push({
  id: "sunt", ch: 4, T: 7.8, name: "To be",
  v: [{ la: "Agricolae sunt poētae", idea: "<i>Sunt</i> works like an equals sign.", cue: [0.7, 3.7, 4.3], act: 3.7 }],
  build: function (c){
  c.bg.innerHTML = B.SET.ager() + B.sheaf(-206, 196, 1.25) + B.sheaf(196, 198, 1.3) + B.sheaf(228, 192, 1.05);
  c.f = [new K.Figure("agricola", c.fig), new K.Figure("agricola2", c.fig)];
  c.hoe = [];
  c.wr = [];
  c.got = [];
  c.std = [];
  c.f.forEach(function (f, i) {
    c.hoe.push(new K.Thing("hoe", f.armF.hold1)); c.std.push(new K.Thing("hoe", c.back));
    c.wr.push(new K.Thing("wreath", f.top)); c.got.push(new K.Thing(i ? "scroll" : "lyra", i ? f.armN.hold1 : f.armN.hold0));
  });
  c.got[1].root.innerHTML = '<path d="M-3,-15C6,-18 14,-15 23,-15V13C14,13 6,10 -3,13Z" fill="#f6e9c6" stroke="' + C.LINE +
    '" stroke-width="2" stroke-linejoin="round"/><path d="M3,-10H18M3,-5H16M3,0H18M3,5H13" stroke="#8a6a44" stroke-width="1.500" stroke-linecap="round"/><rect x="-5.500" y="-17" width="5" height="32" rx="2.500" fill="#e2a93c" stroke="' +
    C.LINE + '" stroke-width="1.700"/><rect x="21" y="-17" width="5" height="32" rx="2.500" fill="#e2a93c" stroke="' + C.LINE + '" stroke-width="1.700"/>';
  c.ta = plate(c, "Agricolae", "nom");
  c.tp = plate(c, "poētae", "nom");
  c.eq = grp(c.tags, '<circle r="13.500" fill="#f3c659" stroke="' + C.LINE + '" stroke-width="2"/><path d="M-6,-3.400H6M-6,3.400H6" stroke="' + C.LINE +
    '" stroke-width="3.200" stroke-linecap="round"/>');
  c.brk = el("path", { d: "M-118,196V202H118V196", fill: "none", stroke: "#fffaf0", "stroke-width": 3.4, "stroke-linecap": "round", "stroke-linejoin": "round",
    opacity: 0 }, c.marks);
  c.vb = new G.Verb(c.top, "sunt");
  c.note = [];
  for (var i = 0; i < 4; i++) {
    c.note.push(el("path", { d: "M0,0V-14L8,-17V-3M0,-10L8,-13", fill: "none", stroke: "#7b181d", "stroke-width": 2.4, "stroke-linejoin": "round",
      "stroke-linecap": "round" }, c.fx));
    el("title", {}, c.note[i]);
  }
},
frame: function (c, t, L, tt){
  var A = 2.75, i;
  c.f.forEach(function (f, i) {
    var a = A + i * 0.75, x = i ? 80 : -80, w = 1 - u(t, 2.1, 2.45), ph = (Math.min(t, 2.45) * 0.85 + i * 0.45) % 1,
      dn = ph < 0.55 ? E.io(ph / 0.55) : ph < 0.68 ? 1 - E.in((ph - 0.55) / 0.13) : 0, p, on = t > a, m = u(t, a + 0.15, a + 0.6), q = {}, pl;
    p = { x: x, y: GY - 2, s: AD, f: i ? turn(t, 2.22, 1, -1) : 1, lean: mix(0, mix(12, -4, dn), w), look: [0.4, mix(-0.4, 0.7 - dn * 0.6, w)], mouth: t < 2.4 ?
      "flat" : on ? "open" : "o" };
    p.F = mix2([19, -36], [mix(31, 19, dn), mix(-34, -66, dn)], w);
    p.n = mix2([-15, -24], [mix(19, 5, dn), mix(-27, -52, dn)], w);
    p.fr = mix(4, mix(84, -6, dn), w);
    p.fb = 1;
    p.nb = 1;
    p.browY = k(t, [[2.3, 0], [2.6, 4], [4, 3], [4.6, 0]]);
    p.eyes = t > 5 && i ? "open" : t > a + 0.4 ? "happy" : "open";
    if (!i) {
      /* the lyre: held in the near hand, the far hand plucks it */
      pl = Math.sin(tt * 7.5);
      p.F = mix2(p.F, [25 + 3 * pl, -40 - 3 * pl], m);
      p.n = mix2(p.n, [12, -26], m);
      p.nr = mix(0, 10, m);
      p.head = m * 6 * Math.sin(tt * 1.9);
    } else {
      p.n = mix2(p.n, [6, -37], m);
      p.F = mix2(p.F, k(tt % 3.2, [[0, [27, -58]], [1.1, [30, -44]], [2, [29, -62]], [3.2, [27, -58]]]), m);
      p.nr = 0;
      p.head = m * 4 * Math.sin(tt * 1.6 + 1);
      if (t > a + 0.6) { p.eyes = "open"; p.look = [0.8, -0.2]; p.mouth = Math.sin(tt * 6) > -0.2 ? "open" : "o"; }
    }
    if (!i && t > 5.2) { p.mouth = "smile"; }
    G.alive(p, L, i * 1.7);
    f.pose(p);
    /* the hoe stays beside him and the hat stays on: he is a farmer and a poet */
    c.hoe[i].at(0, 0, 0, 1, t < 2.45 ? 1 : 0);
    q = f.handF();
    pl = u(t, 2.45, 2.95);
    c.std[i].at(mix(q[0], x + (i ? 50 : -46), pl), mix(q[1], GY - 34, pl), mix(i ? -4 : 4, i ? 9 : -9, pl), AD, t < 2.45 ? 0 : 1);
    c.got[i].at(i ? 0 : 6, i ? 0 : -9, 0, on ? Math.max(0.01, E.back(u(t, a + 0.15, a + 0.6, E.lin))) * (i ? 1.12 : 1.22) : 0.01, t > a + 0.15 ? 1 : 0, 1);
    c.wr[i].at(0, -24 - 50 * (1 - E.bounce(u(t, a + 0.1, a + 0.85, E.lin))), 0, 0.78, u(t, a + 0.1, a + 0.25));
  });
  i = k(t, [[3.6, 0], [4.0, 1, E.out]]);
  var wa = c.ta.w, wp = c.tp.w, tot = wa + wp + 40, ax = mix(0, -tot / 2 + wa / 2, i);
  c.ta.at(ax, PY, G.pop(t, 0.7));
  c.tp.at(tot / 2 - wp / 2, PY, G.pop(t, 4.3));
  i = G.pop(t, 3.95);
  c.eq.setAttribute("transform", "translate(" + n(-tot / 2 + wa + 20) + " " + PY + ") scale(" + n(Math.max(0.001, i * (1 + 0.07 * Math.sin(tt * 3)))) + ")");
  c.vb.at(0, 31, G.pop(t, 3.7));
  c.brk.setAttribute("opacity", n(u(t, 4.6, 5)));
  c.note.forEach(function (o, j) {
    var s = (tt * 0.42 + j / 4) % 1, on = u(t, 3.6, 4) * Math.sin(Math.PI * s);
    o.setAttribute("transform", "translate(" + n(-34 + 22 * Math.sin(s * 5 + j * 2)) + " " + n(112 - 74 * s) + ") rotate(" + n(12 * Math.sin(s * 6 + j)) + ")");
    o.setAttribute("opacity", n(on));
  });
}
});

/* ---------- chapter 5: one deed at three times */
function cart(par) {
  var g = grp(par), i, s = "";
  g.setAttribute("class", "fig");
  g.rope = el("path", { fill: "none", stroke: C.LINE, "stroke-width": 5 }, g);
  g.rope2 = el("path", { fill: "none", stroke: "#c99c5e", "stroke-width": 2.4 }, g);
  g.load = grp(g, [[-40, -44, 1], [-14, -46, 1.08], [13, -46, 1.08], [40, -44, 1], [-27, -66, 1], [0, -70, 1.08], [27, -66, 1], [-10, -88, 0.95],
    [14, -88, 0.95]].map(function (q) { return B.sheaf(q[0], q[1] + 4, q[2]); }).join(""));
  g.bed = grp(g, K.P("#a8713c", "M-64,-50H64L58,-28H-58Z", 2.4) + K.S("M-61,-39H61", "#6f4524", 1.8, 0.8) +
    K.S("M-40,-50L-37,-28M-13,-50L-12,-28M13,-50L12,-28M40,-50L37,-28", "#6f4524", 1.6, 0.6));
  function wheel() {
    for (s = "", i = 0; i < 6; i++) {
      s += '<path d="M0,-19V19" stroke="' + C.LINE + '" stroke-width="5.500" transform="rotate(' + i * 30 +
        ')"/><path d="M0,-18V18" stroke="#c08a4e" stroke-width="2.500" transform="rotate(' + i * 30 + ')"/>';
    }
    return '<circle r="22" fill="#5a3a20" fill-opacity=".18" stroke="' + C.LINE +
      '" stroke-width="8.500"/><circle r="22" fill="none" stroke="#a8713c" stroke-width="4.500"/>' + s + '<circle r="6" fill="#c08a4e" stroke="' + C.LINE +
      '" stroke-width="2"/>';
  }
  g.w1 = grp(g, wheel());
  g.w2 = grp(g, wheel());
  return g;
}
var TENSE = [["iuvā<b>ba</b>nt", "Fīliī"], ["iuvant", "Fīliī"], ["iuvā<b>bu</b>nt", "Fīliī"]];
SC.push({
  id: "iuv", ch: 5, T: 6.4, name: "When?", time: 1,
  v: [["iuvābant", "", "It was going on in the past, like an old photograph that moves."],
      ["iuvant", "Our sons are helping the farmer.", "It is going on right now, in full color."],
      ["iuvābunt", "Our sons will help the farmer.", "It has not happened yet. It is only a sketch so far."]].map(function (q, i){
  return { la: i ? "" : "Fīliī nostrī agricolam iuvābant", sw: TENSE[i][0], idea: q[2], en: q[1], cue: [1.7, 2.1, 0.8, 0.15], act: 2.75,
    w: [["Fīliī", "nom", "", 0], ["nostrī", "nom", "describes fīliī", 1], ["agricolam", "acc", "", 2], [q[0], "verb", "", 3]] };
}),
build: function (c, v){
  var i;
  if (v === 2) {
    var gl = "M-400,0";
    for (i = -20; i <= 20; i++) { gl += "M" + i * 20 + ",0V250"; }
    for (i = 0; i <= 12; i++) { gl += "M-400," + i * 20 + "H400"; }
    el("rect", { x: -400, y: -10, width: 800, height: 280, fill: "#fbf5e2" }, c.bg);
    c.grid = el("path", { "class": "grid",  d: gl, stroke: "#9db3cf", "stroke-width": 0.8, opacity: 0.6 });
  }
  c.w = grp(c.bg);
  c.w.setAttribute("class", v === 0 ? "ph-past" : v === 2 ? "ph-next" : "");
  c.w.innerHTML = B.SET.ager();
  if (c.grid) { c.w.appendChild(c.grid); }
  c.road = grp(c.w);
  el("path", { d: "M-400,184Q0,180 400,184V206Q0,203 -400,206Z", fill: "#e2c58c" }, c.road);
  el("path", { d: "M-400,204Q0,201 400,204V206Q0,203 -400,206Z", fill: "#a87c40", opacity: 0.6 }, c.road);
  c.far = grp(c.w);
  c.w.insertBefore(c.far, c.road);
  c.far.innerHTML = [0, 1, 2, 3, 4, 5].map(function (q) {
    var x = -470 + q * 240;
    return B.bush(x, 178, 1.05, "#7f9a52") + K.S("M" + (x + 96) + ",180V158M" + (x + 124) + ",180V158M" + (x + 152) + ",180V158M" + (x + 88) + ",164H" +
      (x + 160) + "M" + (x + 88) + ",172H" + (x + 160), "#8a6238", 3.6);
  }).join("");
  c.st = grp(c.road);
  c.st.innerHTML = B.stones([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (q) {
    return [-420 + q * 80 + (q % 3) * 11, 190 + (q % 3) * 4, 5 + (q % 3) * 1.5];
  }), "#b88f50") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (q) {
    return B.tuft(-400 + q * 80 + (q % 3) * 13, 176, 0.75, "#7f8f45") + B.tuft(-380 + q * 80 + (q % 3) * 12, 240, 1.1, "#8a7a3a");
  }).join("");
  c.pa = [new K.Figure("mater", c.w), new K.Figure("vir", c.w)];
  c.f = new K.Figure("agricola", c.w);
  c.ct = cart(c.w);
  c.b1 = new K.Figure("puer3", c.w);
  c.b2 = new K.Figure("puer", c.w);
  c.dust = new G.Dust(c.w, 5, "#f3dfb0");
  c.sw = [];
  for (i = 0; i < 3; i++) { c.sw.push(el("path", { d: "M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z", fill: "#8fd0e6", stroke: C.LINE, "stroke-width": 1.4 }, c.w)); }
  if (v === 0) {
    /* an old photograph: paper frame and corners */
    c.fr = grp(c.marks);
    c.fit = function () {
      var W = c.st0 = c.st, w = c.stg.W / 2;
      c.fr.innerHTML = '<path fill-rule="evenodd" fill="#fdf6e3" d="M-400,-10H400V260H-400ZM' + n(-w + 11) + ",9V241H" + n(w - 11) + 'V9Z"/><rect x="' +
        n(-w + 11) + '" y="9" width="' + n(2 * w - 22) + '" height="232" fill="none" stroke="#7a5a34" stroke-opacity=".5" stroke-width="1.500"/>' +
        [[-1, 0], [1, 0], [-1, 1], [1, 1]].map(function (q) {
        return '<path d="M0,0H34L0,34Z" fill="#6d4a2c" transform="translate(' + n(q[0] * (w - 3)) + " " + (q[1] ? 247 : 3) + ") scale(" + -q[0] + " " +
          (q[1] ? -1 : 1) + ')"/>';
      }).join("");
    };
  }
  c.tf = plate(c, "Fīliī nostrī", "nom");
  c.ta = plate(c, "agricolam", "acc");
  c.vb = new G.Verb(c.top, TENSE[v][0]);
  c.ht = [0, 1, 2].map(function () { return new G.Bit(c.w, G.HEART, "#e2584f", C.REDD); });
},
frame: function (c, t, L, tt){
  var v = c.v, gv = 2.75, tg = t, go = 2.75, sp = 44, ds;
  if (!v) { /* the past: it was going on already when the picture begins */ t += 5; tt += 5; }
  ds = tt < go ? 0 : sp * (tt - go - 0.5 * (1 - Math.exp(-(tt - go) * 2)));
  var am = u(t, go, go + 0.5), x0 = -22, strain = u(t, 0.5, 0.9) * (1 - u(t, go - 0.1, go + 0.4)), p, i,
    bx = k(t, [[1.3, -c.stg.W / 2 - 60], [2.45, -118, E.out]]), run = u(t, 1.3, 1.4) * (1 - u(t, 2.2, 2.5)), jig = strain * Math.sin(L * 17) * 0.8, w = c.stg.W;
  if (c.fit && c.w0 !== w) { c.w0 = w; c.fit(); }
  c.st.setAttribute("transform", "translate(" + n(-(ds % 240)) + " 0)");
  c.far.setAttribute("transform", "translate(" + n(-(ds * 0.55 % 240)) + " 0)");
  /* the parents ("our" sons): they wave, and a heart flies to the boys when nostrī comes */
  c.pa.forEach(function (f, j) {
    p = { x: j ? 161 : 186, y: 178, s: 0.62, f: -1, F: [19, -64 - 7 * Math.sin(L * 7 + j) * u(tg, 1.9, 2.2)], n: [-15, -24], look: [0.8, 0], eyes: tg > 2 ?
      "happy" : "open", mouth: tg > 1.9 ? "open" : "smile", sh: 0 };
    p.F = mix2([15, -24], p.F, u(tg, 1.8, 2.2));
    f.pose(G.alive(p, L, j * 2));
  });
  c.ct.setAttribute("transform", "translate(" + n(x0 + jig) + " " + n(GY + 2 - 0.8 * am * Math.abs(Math.sin(ds * 0.13))) + ")");
  c.ct.w1.setAttribute("transform", "translate(-36 -23) rotate(" + n(ds / 22 * 57.3) + ")");
  c.ct.w2.setAttribute("transform", "translate(36 -23) rotate(" + n(ds / 22 * 57.3 + 14) + ")");
  p = { x: 104 + 1.5 * strain, y: GY, s: 1.2, f: 1, lean: mix(4, 13, strain) - 3 * am, n: [-27, -37], F: [-12, -36], nb: -1, fb: -1, brow: 12 * strain, look:
    [t > 1.6 && t < 3.3 ? -1 : 0.4, 0.1], turn: t > 1.6 && t < 3.3 ? -4 : 1, mouth: strain > 0.3 && t < 2.6 ? "grit" : t < 3.4 && t > 2.6 ? "o" : t > 3.3 ?
    "open" : "flat", blush: mix(0.42, 1, strain), eyes: t > 3.3 ? "happy" : t > 2.4 ? "wide" : "open", browY: k(t, [[2.4, 0], [2.7, 4], [3.6, 0]]) };
  G.alive(p, L, 0.7);
  i = [[-13 - 1.5 * Math.sin(L * 9) * strain, 0, 0], [10, 0, 0]];
  G.walk(p, ds, am, 1.2);
  p.ln = G.mix3(i[0], p.ln, am);
  p.lf = G.mix3(i[1], p.lf, am);
  c.f.pose(p);
  p = c.f.handN();
  i = "M56," + (-40) + "L" + n(p[0] - x0 - jig) + "," + n(p[1] - GY - 2);
  c.ct.rope.setAttribute("d", i);
  c.ct.rope2.setAttribute("d", i);
  [c.b2, c.b1].forEach(function (f, j) {
    var q = { x: bx - (j ? 42 : 0), y: GY + (j ? -3 : 0), s: j ? 1.04 : 1.08, f: 1, look: [0.9, 0], mouth: t > 3.4 ? "open" : t > 2.4 ? "grit" : "open", brow:
        t > 2.4 && t < 3.4 ? 9 : 0, eyes: t > 4.2 ? "happy" : "open" },
      psh = u(t, 2.2, 2.6), z = {}, i;
    for (i in q) { z[i] = q[i]; }
    if (psh < 1) { G.run(z, Math.min(t, 2.6) * 14 + j * 1.4, 1 - u(t, 2.25, 2.6)); }
    if (psh > 0) {
      q.lean = 15;
      q.n = [27, -42];
      q.F = [29, -50];
      q.nb = 1;
      q.fb = 1;
      G.alive(q, L, j);
      q.ln = [-14, 0, 0];
      q.lf = [4, 0, 0];
      if (am > 0) { q = G.blend(q, (function () { var w = {}, i; for (i in q) { w[i] = q[i]; } return G.walk(w, ds + j * 9, 1, 1.06); }()), am); }
    }
    q = G.blend(z, q, psh);
    f.pose(q);
  });
  c.dust.at(L, -90, GY + 2, -1, am * 0.8 + run * 0.6);
  c.sw.forEach(function (e, j) {
    var s = (L * 1.3 + j / 3) % 1;
    e.setAttribute("transform", "translate(" + n(104 + (j - 1) * 42 + (j - 1) * 12 * s) + " " + n(92 - 14 * s + 26 * s * s) + ") rotate(" + (j - 1) * 24 + ")");
    e.setAttribute("opacity", n(strain * (1 - s)));
    e.style.display = strain > 0.02 && j !== 1 ? "" : "none";
  });
  c.tf.at(bx - 8, PY + 4, G.pop(tg, 1.7));
  c.ta.at(108, PY + 4, G.pop(tg, 0.8));
  c.vb.at(0, 36, G.pop(tg, gv));
  c.ht.forEach(function (o, j) {
    var s = u(tg, 2.0 + j * 0.16, 3.2 + j * 0.16, E.sine);
    o.at(mix(172, bx - 16, s), mix(108, 82, s) - 150 * s * (1 - s), 1.5 - j * 0.3, tg > 2 + j * 0.16 && s < 1 ? Math.min(1, s * 8, (1 - s) * 8) : 0,
      14 * Math.sin(s * 9 + j));
  });
}
});
})(window);
