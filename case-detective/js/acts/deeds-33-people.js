/* Case Detective: more deeds for the little stage (see deeds.js), for the verbs of chapters 33 to 40 that are done to somebody or for
   somebody: encourage, follow, command, obey, serve, trust, forgive, spare, persuade, harm, marry, smile at, promise, hold close,
   respect, marvel at. Every deed is made from s.q, s.t and s.L alone, and its last picture tells the whole story. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Bits || !A.FX) { return; }
var K = A.Cast, G = A.Stg, T = A.Bits, Pic = A.Pic, X = Pic.X, FX = A.FX, WHO = K.WHO, el = K.el, grp = K.grp, n = K.n, P = K.P, Sv = K.S, C = K.C, E = G.E,
  u = G.u, mix = G.mix, LINE = C.LINE, GY = T.GY, hop = T.hop, mix2 = T.mix2, clamp = T.clamp, w = T.w, happy = T.happy, other = T.other, force = T.force,
  glad = T.glad, pic = T.pic, F0 = [15.5, -23], N0 = [-16, -23],
  /* a lifted hand beside the head: straight up it would be behind the hair */
  UPF = [31, -69], UPN = [-31, -69];
var GOLD = "#e2a93c", LG = "#ffd75e", WD = "#6f4524";

/* ---------- helpers */
/* a hand ("F" in front, "n" at the back) goes from where it is to a point */
function hand(p, k, to, v) { p[k] = mix2(p[k] || (k === "F" ? F0 : N0), to, v); }
/* the same for a point of the picture: where the hand must be so that it touches it */
function reach(e, x, y) {
  var p = e.p, z = e.figs[0].sz * (p.s || 1), f = p.f == null ? e.f : p.f, r = (p.lean || 0) * Math.PI / 180,
    a = (x - (p.x == null ? e.x : p.x) - e.off(0) - (p.ddx || 0)) / (f * z), b = (y - (p.y == null ? e.y : p.y) + (p.sky || 0)) / z + 27 + (p.bob || 0);
  return [a * Math.cos(r) + b * Math.sin(r), b * Math.cos(r) - a * Math.sin(r) - 27];
}
/* one thing more for every single figure of a group */
function also(e, f) { var g = e.p.each; e.p.each = g ? function (q, i, fig) { g(q, i, fig); f(q, i, fig); } : f; }
function wide(e) { return e.wide || e.w; }
function dirOf(a, b) { return b && b.x < a.x ? -1 : 1; }
/* the place of a beside b (who stands at bx), with a gap between them */
function beside(a, b, bx, gap) { return bx - dirOf(a, b) * (wide(a) / 2 + wide(b) / 2 + gap); }
function go(e, x, v) {
  e.p.x = mix(e.x, x, v);
  if (v > 0 && v < 1 && Math.abs(x - e.x) > 3) { e.walk(e.p.x - e.x, Math.sin(Math.PI * v)); }
}
/* inside a cloud everything stays between -170 and 170: who is wide stands a little nearer to the middle */
function fit(s) {
  if (!s.inner) { return; }
  [s.A, s.B, s.D].forEach(function (e) { var m = e ? Math.max(0, 162 - wide(e) / 2) : 0; if (e) { e.x = clamp(e.x, -m, m); } });
}
/* in a group everybody has the arm free that points away from the others: the last one the back arm, the first one the front arm */
function last(e, i) { return i === e.m - 1; }
/* the hand at the brow: as a salute, or to look far away */
function brow(e, v) {
  also(e, function (q, i) {
    if (last(e, i)) {
      hand(q, "n", [-22, -75], v);
      if (v > 0.3) { q.nb = -1; }
    } else if (!i) {
      hand(q, "F", [27, -74], v);
    }
  });
}
/* in a cloud or a bubble the plate of the verb lies over the upper edge: a small bubble stays below it */
function under(s) { return s.inner === true ? 46 : 0; }
function nobody(e) { return e.folk ? e.o.who[0] === "nemo" : !!e.o.none; }
/* the pose is ready: now its points can be read */
function set(s, e) { e.commit(s.L); e.done = true; }
/* he looks unhappy (x = 1) */
function gloom(p, x) {
  if (x > 0.4) { p.mouth = "frown"; }
  p.head = (p.head || 0) - 9 * x;
  p.look = [mix(0.8, 0.1, x), 0.9 * x];
  p.brow = -15 * x;
  p.hy = 2 * x;
  p.lean = (p.lean || 0) + 3 * x;
}
/* little stars that twinkle round a point and stay */
var STAR4 = '<path d="' + G.SPARK + '" fill="' + LG + '" stroke="' + C.BRASSD + '" stroke-width="1.300" stroke-linejoin="round"/>';
function glints(s, key, x, y, at, on) {
  var m = s.inner ? 160 : 200;
  at.forEach(function (q, i) {
    s.air.pic(key + i, STAR4, clamp(x + q[0], -m, m), y + q[1], (q[2] || 1) * (0.86 + 0.22 * Math.sin(s.L * 3.4 + i * 2.1)) * on, 1, 9 * Math.sin(s.L * 1.7 +
        i));
  });
}
/* short rays all round a point */
function rays(s, key, x, y, r0, r1, m, on, par) {
  var d = "", i, c, z;
  if (!s.air.it[key]) {
    for (i = 0; i < m; i++) {
      c = Math.cos(i / m * 2 * Math.PI);
      z = Math.sin(i / m * 2 * Math.PI);
      d += "M" + n(r0 * c) + "," + n(r0 * z) + "L" + n((i % 2 ? r1 : r1 * 0.86) * c) + "," + n((i % 2 ? r1 : r1 * 0.86) * z);
    }
  }
  s.air.pic(key, Sv(d, GOLD, 3.2), x, y, on * (1 + 0.04 * Math.sin(s.L * 4)), 1, 10 * Math.sin(s.L * 0.6), par);
}
/* a dotted way through the air from p to q, as far as v */
function way(s, key, p, q, up, v, col) {
  var e = s.air.get(key, function () {
      return el("path", { fill: "none", stroke: col || GOLD, "stroke-width": 4.4, "stroke-linecap": "round", "stroke-dasharray": "0.1 9" }, s.c.fx);
    }), d = "", i, t;
  for (i = 0; i <= 16; i++) { t = i / 16 * v; d += (i ? "L" : "M") + n(mix(p[0], q[0], t)) + "," + n(mix(p[1], q[1], t) - 4 * up * t * (1 - t)); }
  e.setAttribute("d", d);
  e.style.display = v > 0.02 ? "" : "none";
}
/* what lies on a figure and moves with it: part is "top" (on the head) or "up" (on the body, behind everything) */
function worn(s, key, e, part, html, v, tr) {
  e.figs.forEach(function (f, i) {
    var g = s.air.get(key + i, function () { var o = grp(f[part], html); if (part === "up") { f.up.insertBefore(o, f.up.firstChild); } return o; });
    g.style.display = v > 0.01 ? "" : "none";
    g.setAttribute("opacity", n(clamp(v, 0, 1)));
    g.setAttribute("transform", tr || "");
  });
}
function soldier(e) { return e.folk && /^(miles|dux|hostis|caesar)/.test(e.o.who[0]); }
/* clothes that end above the knee */
function legsFree(fig) { return /^(tunic|clavi)$/.test(WHO[fig.who].dress); }
var BANG = ['<path d="M-5.500,-21Q0,-24 5.500,-21L3,3.500Q0,5 -3,3.500Z" fill="#c1272d" stroke="' + C.REDD +
    '" stroke-width="1.600" stroke-linejoin="round"/>' +
      '<circle cy="12.500" r="4.600" fill="#c1272d" stroke="' + C.REDD + '" stroke-width="1.600"/>', 26, 24, 18];
var SACK = P("#c79a5e", "M-16,26C-21,14 -15,5 -6,3L-4,-2H4L6,3C15,5 21,14 16,26C8,29 -8,29 -16,26Z", 2) + Sv("M-6,3H6", "#7a4a22", 3) +
      Sv("M-9,12C-11,17 -10,20 -9,23M8,11C10,16 10,20 9,23", "#8a5a30", 1.5);
var CLOUD = "M-24,14C-37,14 -37,-4 -23,-6C-22,-21 -3,-25 4,-14C12,-23 28,-16 26,-4C38,-3 36,14 24,14Z";
var STICK = K.stem("M0,15V-46", "#a8713c", 5) + Sv("M-1,-12L1,-20M1,-34L-1,-39", WD, 1.6);

/* ---------- encouraging: the one lets his head hang, the other calls to him with his fist up, and he takes heart */
FX.cheer = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, 0.65, 0.95, E.back), beat = Math.sin(s.L * 7), h;
  fit(s);
  other(s);
  if (!a.folk) {
    force(s);
  } else {
    a.p.lean = 9 * v;
    hand(a.p, "F", [33 - 1.5 * beat, -64 - 5 * beat], v);
    also(a, function (q, i) { hand(q, "n", last(a, i) ? [-29, -50 - 5 * beat] : [-18, -34], v); q.nb = v > 0.3 ? -1 : 1; });
    a.p.mouth = v > 0.4 ? (Math.sin(s.L * 7 + 1) > -0.6 ? "shout" : "open") : "smile";
    a.p.browY = 2 * v;
    set(s, a);
    h = a.pt(27, -88);
    s.air.say("eia", w(s, 0.1, 0.45, E.back), h[0], h[1], a.f, "Eia!");
  }
  if (!b) { return; }
  if (!b.folk) { glad(s, b, 0.7, 1); return; }
  if (g < 0.5) {
    gloom(b.p, 1 - g);
  } else {
    b.p.mouth = "open";
    b.p.brow = 7;
    b.p.blush = 0.9;
    b.p.lean = -3;
  }
  b.p.sq = -0.03 * g;
  b.p.sky = (b.p.sky || 0) + hop(s.t, s.V + 0.75, 13) + hop(s.t, s.V + 1.35, 8);
  /* the last of a group lifts the outer hand, so that no face is covered */
  also(b, function (q, i) {
    var z = b.m > 1 && last(b, i);
    hand(q, z ? "n" : "F", z ? [-31, -68 + 3 * beat] : [31, -68 + 3 * beat], g);
    hand(q, z ? "F" : "n", z ? [17, -33] : [-19, -35], g);
    if (g > 0.3) { q.nb = -1; }
  });
  h = [b.x, b.top()[1]];
  glints(s, "vim", h[0], h[1], [[-wide(b) / 2 - 8, 6, 1.2], [-13, -11, 1], [15, -12, 1.25], [wide(b) / 2 + 8, 8, 1]], g);
} };

/* ---------- following: one behind the other, in step, and the footprints between them */
var FOOT = '<path d="M-6,0C-6,-2.600 -2,-2.400 1,-2.800C5,-3.200 7,-1.500 7,0C7,1.600 5,3 1,2.600C-2,2.200 -6,2.600 -6,0Z" fill="#6f4a28"/>';
FX.follow = { set: "via", pos: [-60, 60], f: function (s) {
  var a = s.A, b = s.B, g = u(s.t, s.V - 0.3, s.V + 1.9, E.sine), on = u(s.t, s.V - 0.4, s.V - 0.1), aw = wide(a), bw = b ? wide(b) : 0, half, gap, slide, ax,
      bx, i, x, y, lead = false,
    sky = b && !b.folk && /^(stella|luna|sol|dies)/.test(b.o.art), ph = 1.75 * g;
  fit(s);
  function step(q, i, fig) { G.walk(q, (ph + i * 0.08 * (1 - g)) * 36 * fig.sz, on, fig.sz); }
  if (!b) {
    /* nobody is named: somebody walks ahead of them all the same (a.o.lead: who that is, otherwise a gray shadow) */
    if (!a.folk) { force(s); return; }
    b = s.led || (s.led = T.make(s.c.fig, a.o.lead || { kind: "folk", who: ["umbra"], num: 1, adj: [], all: [] }));
    b.x = a.x + 1;
    b.p = { mouth: "smile", look: [0.8, 0] };
    bw = wide(b);
    lead = true;
  }
  gap = clamp((sky ? 325 : 290) - aw - bw, 22, sky ? 96 : 62);
  half = (aw + bw + gap) / 2;
  slide = clamp(168 - half, 0, 40);
  ax = aw / 2 - half + mix(-slide, slide * 0.8, g);
  bx = half - bw / 2 + mix(-slide, slide * 0.8, g);
  a.f = 1;
  if (a.folk) {
    a.p.x = ax;
    also(a, step);
    hand(a.p, "F", sky ? [17, -30] : [31, -47], on);
    /* the hand over the eyes */
    if (sky) { brow(a, on); }
    a.p.look = sky ? [0.7, -1] : [1, 0];
    a.p.lean = sky ? -2 : 4 * on;
    a.p.head = sky ? -6 * on : 0;
    a.p.mouth = on > 0.5 ? "open" : "smile";
  } else {
    a.stand(s, ax, s.in(a));
    a.unblock();
    a.at(ax, a.now[1] - 4 * Math.abs(Math.sin(ph * 6.3)), a.now[2], 3 * Math.sin(ph * 6.3));
  }
  if (b.folk) {
    b.f = 1;
    b.p.x = bx;
    also(b, step);
    b.p.look = [0.9, 0];
  } else {
    y = sky ? 88 + 3 * Math.sin(s.L * 1.6) - 26 * Math.sin(Math.PI * g) * 0.4 : b.fl === "g" ? GY +
        6 - 5 * Math.abs(Math.sin(ph * 6.3)) : b.fl === "h" ? GY - 58 : GY - 72 +
      3 * Math.sin(s.L * 2);
    b.unblock();
    b.at(bx, y, s.in(b), sky ? 5 * Math.sin(s.L * 1.3) : 2 * Math.sin(ph * 6.3));
    if (sky) {
      /* the star draws a tail of light behind it */
      for (i = 0; i < 4; i++) { s.air.pic("tail" + i, STAR4, bx - bw / 2 - 12 - i * 15, y + 3 + i * i * 1.1, (1.15 - i * 0.22) * on, 1 - i * 0.18, s.L * 20 +
          i * 30); }
    }
  }
  if (lead) {
    set(s, b);
    b.done = false;
    s.span = [ax - aw / 2 - 8, bx + bw / 2 + 8, 0];
  }
  if (s.sea || s.deck || !sky && !b.folk && b.fl !== "g") { return; }
  /* the prints of those who go in front; whoever comes after them steps into them */
  for (i = 0; i < 16; i++) {
    x = -150 + i * 19;
    y = sky ? ax - aw / 2 + 6 : bx - bw / 2 + 8;
    s.air.pic("print" + i, FOOT, x, GY + (i % 2 ? 9 : 3), 1, x < y && x > ax - aw / 2 - 40 ? 0.75 * u(y - x, 0, 12) * on * u(x, ax - aw / 2 - 40, ax - 8) : 0,
        0,
      s.c.marks);
  }
} };

/* ---------- commanding: he points the way, and the other one stands to attention */
FX.order = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.22, E.back), g = w(s, 0.55, 0.7), h;
  fit(s);
  other(s);
  if (!a.folk) {
    force(s, "#b3202a");
  } else {
    hand(a.p, "F", [39, -54], v);
    hand(a.p, "n", [-19, -35], v);
    a.p.nb = v > 0.3 ? -1 : 1;
    a.p.sq = -0.03 * v;
    a.p.lean = -2 * v;
    a.p.brow = 9 * v;
    a.p.mouth = v > 0.4 ? (s.q < 1.6 && Math.sin(s.L * 9) < -0.3 ? "o" : "open") : "flat";
    set(s, a);
    h = a.pt(27, -84);
    s.air.say("bang", w(s, 0.1, 0.4, E.back), h[0], h[1], a.f, "", BANG);
  }
  if (!b || !b.folk || b.glass) { return; }
  if (nobody(a)) { calm(b, w(s, 0.45, 0.75)); } else { attention(s, b, g, 0.55); }
} };
/* "nobody can force us": they fold their arms and do not move */
function calm(b, g) {
  hand(b.p, "n", [10, -41], g);
  hand(b.p, "F", [-5, -37], g);
  b.p.lean = -3 * g;
  b.p.sq = -0.02 * g;
  if (g > 0.5) { b.p.eyes = "happy"; b.p.mouth = "smile"; }
}
/* heels together, back straight, hand to the brow */
function attention(s, b, g, t0) {
  if (g > 0.2) {
    b.p.mouth = "flat";
    b.p.brow = 5;
    b.p.look = [1, 0];
    b.p.eyes = s.q < t0 + 0.7 ? "wide" : "open";
  }
  b.p.lean = -4 * g;
  b.p.sq = -0.035 * g;
  b.p.ln = [mix(-6, -3.5, g), 0, 0];
  b.p.lf = [mix(6, 3.5, g), 0, 0];
  b.p.sky = (b.p.sky || 0) + hop(s.t, s.V + t0, 8, 0.28);
  hand(b.p, "n", [-14, -21], g);
  hand(b.p, "F", [14, -21], g);
  brow(b, g);
  [-1, 1].forEach(function (d) {
    s.air.pic("heels" + d, Sv("M0,-4L" + 9 * d + ",-9M0,2H" + 11 * d, C.REDD, 3), b.x + d * (wide(b) / 2 - 3), GY, 1, w(s, t0 + 0.2, t0 +
        0.3) * (1 - 0.35 * w(s, 1.4, 2)));
  });
}

/* ---------- obeying: the other one points, and he bows and does it at once */
FX.obey = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0.05, 0.35), c = w(s, -0.45, -0.15, E.back), g = w(s, 0.55, 0.8), up = w(s, 0.8, 1.1), nod = Math.sin(s.L * 4.4), h, q, d;
  fit(s);
  other(s);
  if (!a.folk) { force(s); return; }
  if (b && !b.folk) {
    /* (the thing gives the order) */
    h = b.top();
    s.air.say("bang", w(s, -0.35, 0, E.back), h[0] - 8, h[1] + (b.fl === "a" ? 16 + under(s) * 0.6 : 2), dirOf(b, a), "", BANG);
  }
  if (b && !b.folk && b.fl !== "a") {
    /* a law: he stands before it, his hand lifted to the oath, and nods */
    go(a, beside(a, b, b.x, 78), w(s, -0.5, 0.05));
    b.at(b.now[0], b.now[1], b.now[2] * (b.fl === "g" && b.m < 2 && b.w < 80 ? 1.3 : 1));
    hand(a.p, "F", UPF, v);
    hand(a.p, "n", [5, -44], v);
    a.p.head = (3 + 5 * nod) * v;
    a.p.lean = 3 * v;
    a.p.look = [0.8, 0];
    a.p.eyes = s.q > 1.2 ? "happy" : "open";
    rays(s, "law", b.now[0], b.mid()[1], Math.max(b.w, b.up + b.dn) * 0.65 + 8, Math.max(b.w, b.up + b.dn) * 0.65 + 20, 14, w(s, 0.3, 0.7), s.c.back);
    return;
  }
  d = dirOf(a, b);
  if (b && b.folk) {
    hand(b.p, "F", [36, -38], c);
    hand(b.p, "n", [-19, -35], c);
    b.p.nb = c > 0.3 ? -1 : 1;
    b.p.brow = 6 * c * (1 - up);
    b.p.mouth = c > 0.4 && s.q < 1.1 ? "open" : "smile";
    set(s, b);
    h = b.pt(26, -84);
    s.air.say("bang", w(s, -0.35, 0, E.back), h[0], h[1] + under(s), b.f, "", BANG);
    b.done = true;
  }
  if (!b) { s.air.pic("bang", BANG[0], a.x + wide(a) / 2 + 48, GY - 108 + 2 * Math.sin(s.L * 2), 1.15 * w(s, -0.35, 0, E.back), 1, 6); }
  /* the sack that is to be carried */
  h = [a.x + d * (wide(a) / 2 + 20), GY - 27];
  a.p.lean = 17 * v - 3 * up + 1.5 * nod * up;
  a.p.head = (6 + 3 * nod) * v;
  a.p.look = [0.8, -0.3 * v];
  if (v > 0.5) { a.p.eyes = "happy"; a.p.mouth = "smile"; }
  hand(a.p, "n", [6, -45], v);
  a.p.F = mix2(mix2(F0, [24, -24], g), [31, -56], up);
  set(s, a);
  q = a.handF();
  s.air.pic("task", SACK, mix(h[0], q[0], g), mix(h[1], q[1], g), 1, 1, 0, s.c.front);
} };

/* ---------- serving: on one knee, with a full tray */
var TRAY = P("#d9a441", "M-31,0H31L26,6H-26Z", 2) + Sv("M-24,3H24", "#8a5a16", 1.3) +
      P("#c8653f", "M8,0C0,-9 3,-19 11,-22V-28H19V-22C27,-19 30,-9 22,0Z", 2) + Sv("M20,-26C29,-27 30,-19 25,-16", LINE, 2.4) +
      Sv("M4.500,-12Q15,-8 25.500,-12", "#f6ecd2", 2) + P(C.RED, "M-24,0C-29,-6 -26,-12 -20,-10C-14,-12 -11,-6 -16,0Z", 1.8) + Sv("M-20,-10L-18,-15", WD, 2) +
      P("#e0a23c", "M-10,0C-12,-6 -8,-10 -4,-9C1,-9 1,-3 -2,0Z", 1.7);
function kneel(a, v) {
  also(a, function (q, i, fig) {
    if (legsFree(fig)) {
      q.bob = -11 * v;
      q.ln = [mix(-6, -23, v), 0, 58 * v];
      q.lf = [mix(6, 13, v), 0, 0];
    } else {
      q.bob = -5 * v;
    }
  });
  if (legsFree(a.figs[0])) { a.p.bob = -11 * v; } else { a.p.bob = -5 * v; }
}
FX.serve = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0.05, 0.45), c = w(s, -0.6, 0), g = w(s, 0.6, 0.95), q;
  fit(s);
  other(s);
  if (!a.folk) { force(s); if (b && b.folk) { glad(s, b, 0.6, 0.9); } return; }
  go(a, b ? beside(a, b, b.x, b.folk ? 56 : b.fl === "a" ? 50 : 34) : a.x, c);
  kneel(a, v);
  a.p.lean = 7 * v;
  a.p.head = 3 * v;
  if (b && !b.folk && b.fl === "g") {
    /* for his country: with the standard in his hand */
    hand(a.p, "n", [6, -45], v);
    hand(a.p, "F", [36, -42], v);
    a.p.look = [0.8, -0.4];
    a.p.mouth = v > 0.5 ? "open" : "smile";
    set(s, a);
    q = a.handF();
    s.air.pic("flag", X.signum[0], q[0], q[1], 1.05, 1, a.f * 9, s.c.front);
    glints(s, "glow", b.now[0], b.top()[1], [[-b.w * 0.36, 2, 1.1], [0, -12, 1.3], [b.w * 0.36, 2, 1.1]], g);
    return;
  }
  a.p.F = mix2([33, -36], [38, -46], v);
  hand(a.p, "n", [6, -44], v);
  a.p.look = [0.8, -0.7 * v];
  if (s.q > 0.5) { a.p.mouth = "open"; }
  set(s, a);
  q = a.handF();
  s.air.pic("tray", TRAY, q[0] + a.f * 9, q[1] - 9, 1, 1, 0, s.c.front);
  if (!b) { return; }
  if (!b.folk) {
    /* an idea is his master */
    b.unblock();
    b.at(b.now[0], b.now[1] - 6 * g, b.now[2] * (1 + 0.35 * g + 0.04 * Math.sin(s.L * 5) * g), 3 * Math.sin(s.L * 3) * g);
    return;
  }
  happy(b.p, g);
  if (g > 0.3) { b.p.mouth = "open"; }
  hand(b.p, "F", [29, -58], g);
  b.p.lean = 3 * g;
  s.air.burst("glad", s.V + 0.7, b.x, b.top()[1] - 2);
} };

/* ---------- trusting: his hand on his heart, and a bond goes over to the other */
FX.trust = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.3, 1.05), o = w(s, 0.95, 1.25), p, q, m, e, d, i, t, shared;
  fit(s);
  other(s);
  if (!a.folk) { force(s); return; }
  if (b && nobody(b)) {
    /* there is nobody whom he trusts: he keeps his arms folded, and no bond goes over */
    hand(a.p, "n", [9, -40], v);
    hand(a.p, "F", [-7, -37], v);
    a.p.brow = 12 * v;
    a.p.mouth = v > 0.4 ? "frown" : "flat";
    a.p.lean = -5 * v;
    a.p.head = 9 * Math.sin((s.q - 0.4) * 8) * w(s, 0.4, 0.55) * (1 - w(s, 1.7, 2.1));
    return;
  }
  hand(a.p, "n", [6, -45], v);
  a.p.blush = mix(0.42, 0.8, v);
  a.p.head = 3 * v;
  if (s.q > 1.2) { a.p.eyes = "happy"; }
  if (!b) { return; }
  if (b.folk) {
    hand(b.p, "F", UPF, w(s, 0.15, 0.5));
    hand(b.p, "n", [6, -45], w(s, 0.15, 0.5));
    if (s.q > 1.3) { b.p.eyes = "happy"; }
    set(s, b);
  } else if (b.fl === "a") {
    /* (his face, whose word it is, stays free) */
    shared = (s.own || []).some(function (z) { return z.e === b && z.w && z.w.folk; });
    b.at(b.now[0] - (shared ? 16 * a.f : 0), b.now[1], b.now[2] * (1 + 0.08 * o), 3 * Math.sin(s.L * 2) * o);
    b.unblock();
  }
  set(s, a);
  p = a.pt(12, -44);
  q = b.folk ? b.pt(12, -44) : [b.now[0] - a.f * (b.w / 2 * b.now[2] - 2), b.mid()[1]];
  e = s.air.get("bond", function () {
    var o = grp(s.c.fx);
    return [el("path", { fill: "none", stroke: LINE, "stroke-width": 7, "stroke-linecap": "round" }, o), el("path", { fill: "none", stroke: LG,
        "stroke-width": 3.6,
      "stroke-linecap": "round" }, o)];
  });
  d = "";
  for (i = 0; i <= 20; i++) {
    t = i / 20 * g;
    d += (i ? "L" : "M") + n(mix(p[0], q[0], t)) + "," + n(mix(p[1], q[1], t) + 14 * 4 * t * (1 - t) +
        2.4 * Math.sin(s.L * 2.4 - t * 7) * Math.sin(Math.PI * t));
  }
  e.forEach(function (x) { x.setAttribute("d", d); x.style.display = g > 0.02 ? "" : "none"; });
  m = mix(0, 0.5, w(s, 0.4, 1.05));
  s.air.pic("faith", X.fides[0], mix(p[0], q[0], m), mix(p[1], q[1], m) + 14 * 4 * m * (1 - m) - 4, (0.6 + 0.52 * o) * w(s, 0.3, 0.55), 1,
      3 * Math.sin(s.L * 1.8) * o);
  if (b.folk) { return; }
  p = [[-b.w / 2 - 3, -b.up * 0.8, 1], [0, -b.up - 12, 1]];
  if (!shared) { p.push([b.w / 2 + 5, -b.up * 0.7, 1.2]); }
  glints(s, "sure", b.now[0], b.mid()[1], p, o);
} };

/* ---------- forgiving: the jug is broken, the cloud of guilt hangs over him; the other wipes it away */
var SHARDS = P("#c8653f", "M-20,4C-26,-4 -24,-12 -16,-15L-12,-9L-7,-13L-4,-4L1,4Z", 1.9) + Sv("M-21,-6L-6,-6", "#f6ecd2", 2) + P("#c8653f",
    "M4,4L8,-6L15,-3L18,4Z", 1.8) +
      P("#d97a52", "M22,4L25,-3L31,4Z", 1.7) + P("#c8653f", "M-31,4L-29,-2L-25,4Z", 1.6);
/* he who has done it: his head hangs, and then (r = 1) he is relieved */
function sorry(s, b, r) {
  gloom(b.p, 1 - r);
  if (r > 0.5) { b.p.mouth = "smile"; b.p.eyes = s.q > 1.3 ? "happy" : "open"; b.p.blush = 0.9; b.p.look = [0.9, 0]; }
  b.p.sq = -0.05 * Math.sin(Math.PI * w(s, 0.8, 1.5));
  hand(b.p, "n", [-6, -33], 1 - r);
  hand(b.p, "F", [8, -32], 1 - r);
}
FX.forgive = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), c = w(s, 0.35, 0.95), r = w(s, 0.7, 1), t = w(s, 0.95, 1.3), bx, d, h, q, x;
  fit(s);
  if (!b) {
    /* nobody is named: open arms */
    if (!a.folk) { force(s); return; }
    hand(a.p, "F", [36, -58], v);
    hand(a.p, "n", [-34, -58], v);
    if (v > 0.5) { a.p.eyes = "happy"; a.p.blush = 0.9; }
    return;
  }
  d = dirOf(a, b);
  if (!b.folk || !a.folk) {
    other(s);
    if (!a.folk) { force(s); if (b.folk) { gloom(b.p, 1 - r); if (r > 0.5) { happy(b.p, 1); } } return; }
    /* a fault: he waves it away */
    hand(a.p, "F", [mix(34, 31, c), mix(-50, -69, c)], v);
    hand(a.p, "n", [-26, -56], v);
    if (r > 0.5) { happy(a.p, 1); a.p.mouth = "smile"; }
    if (s.D && s.D.folk) { sorry(s, s.D, r); }
    b.unblock();
    b.at(b.now[0] + d * 26 * c, b.now[1] - 24 * c, b.now[2] * (1 - 0.3 * c), 12 * c, 1 - 0.55 * c);
    s.air.pic("wisp", Sv("M0,-16C-14,-12 -14,4 -2,8M-14,-20C-34,-12 -34,10 -16,16", "#8d97a6", 3.2), b.now[0] - d * 34, b.mid()[1], c, 0.9);
    return;
  }
  bx = b.x - d * 40;
  b.p.x = bx;
  if (s.inner) { s.span = [bx - 58 - wide(b) / 2 - wide(a), bx + 60 + wide(b) / 2, s.inner === true ? 152 : 144]; }
  go(a, beside(a, b, bx, 24), w(s, -0.1, 0.45));
  sorry(s, b, r);
  set(s, b);
  a.p.lean = 5 * v;
  hand(a.p, "n", [-24, -58], v * (1 - t));
  hand(a.p, "n", [-18, -34], t);
  hand(a.p, "F", [mix(33, 36, c), mix(-60, -69, Math.sin(Math.PI * c))], v);
  if (t > 0) { h = b.pt(9, -50); a.p.F = mix2(a.p.F, reach(a, h[0], h[1]), t); }
  if (s.q > 0.2) { a.p.mouth = "smile"; a.p.eyes = s.q > 1.1 ? "happy" : "open"; a.p.blush = 0.8; }
  h = b.top();
  q = 1 - 0.24 * c;
  x = [mix(h[0], bx + d * (wide(b) / 2 + 40), c), mix(h[1] - 24, h[1] - 16, c) - 8 * Math.sin(Math.PI * c)];
  s.air.pic("guilt", P("#a8adb3", CLOUD, 2.1) + '<g transform="translate(1 -1) scale(.520)">' + X.culpa[0] + "</g>", clamp(x[0], -146, 146), Math.max(63,
      x[1]) +
    1.5 * Math.sin(s.L * 1.8), q * u(s.t, 0.2, 0.5), 1 - 0.3 * c, 10 * d * c, s.c.fx);
  s.air.pic("wisp", Sv("M0,-9H-16M4,0H-20M0,9H-14", "#8d97a6", 2.4), clamp(x[0], -146, 146) - d * 27 * q,
    Math.max(63, x[1]), d * c || 0.001, c > 0.05 ? 0.9 : 0);
  s.air.pic("jug", SHARDS, clamp(bx + d * (wide(b) / 2 + 24), -136, 136), GY + (s.inner ? -3 : 4), 1.05, 1, 0, s.c.front);
  glints(s, "light", bx, h[1], [[-d * 16, -8, 1], [d * 4, -14, 1.2]], r);
} };

/* ---------- sparing: he had already lifted the stick, and he lets it drop */
FX.spare = { f: function (s) {
  var a = s.A, b = s.B, up = u(s.t, 0.3, 0.7), v = w(s, 0.1, 0.45), r = w(s, 0.5, 0.8), d, tool, h, z, sign;
  fit(s);
  if (!b) {
    if (!a.folk) { force(s); return; }
    hand(a.p, "F", [36, -42], v);
    hand(a.p, "n", [-32, -42], v);
    a.p.head = 9 * Math.sin((s.q - 0.4) * 9) * w(s, 0.4, 0.55) * (1 - w(s, 1.6, 2));
    if (v > 0.5) { a.p.eyes = "happy"; }
    return;
  }
  other(s);
  if (!a.folk) { force(s); return; }
  d = dirOf(a, b);
  /* (on a small page they stand nearer to each other) */
  if (s.inner === 2 && b.folk && d > 0) { b.x = Math.min(b.x, a.x + 132 + wide(b) / 2); }
  tool = soldier(a) ? X.gladius[0] : STICK;
  a.p.brow = 13 * up * (1 - v);
  a.p.mouth = v < 0.4 ? "flat" : "smile";
  /* he shakes his head: no, he will not do it */
  a.p.head = 11 * Math.sin((s.q - 0.4) * 9) * w(s, 0.4, 0.55) * (1 - w(s, 1.6, 2));
  go(a, a.x + d * 20, u(s.t, 0.3, 0.9));
  a.p.F = mix2(mix2(mix2(F0, UPF, up), [35, -45], v), [36, -39], r);
  hand(a.p, "n", [-28, -40], r);
  if (s.q > 1.9) { a.p.eyes = "happy"; }
  set(s, a);
  drop(s, tool, a.handF(), (a.p.x == null ? a.x : a.p.x) + a.off(0) + d * 60, d, up, v);
  h = a.pt(25, -80);
  s.air.say("no", w(s, 0.6, 0.95, E.back), h[0], h[1] + under(s), a.f, "", ['<g transform="translate(-4 7) rotate(38) scale(.8)">' + tool + "</g>" +
    Sv("M-20,-18L20,18", "#fffaf0", 9) + Sv("M-20,-18L20,18", C.RED, 5), 50, 24, 24]);
  if (s.inner && b.folk) {
    /* (a sign beside the head needs room too) */
    sign = s.signs && s.signs.some(function (g) { return g.e === b && !g.hand; });
    s.span = [a.x - wide(a) / 2 - 6, b.x + wide(b) / 2 + (sign ? 34 : 6), 0];
  }
  if (!b.folk) {
    /* a town, a book: it trembles while the stick is over it, and then a light is on it */
    z = up * (1 - w(s, 0.4, 0.7));
    b.at(b.now[0] + 1.6 * Math.sin(s.L * 36) * z, b.now[1], b.now[2], 1.2 * Math.sin(s.L * 29) * z);
    h = b.top();
    glints(s, "safe", b.now[0], h[1], [[-b.w * 0.3 - 6, -8, 1], [b.w * 0.04, -18, 1.2], [b.w * 0.36 + 6, -6, 1]], w(s, 1, 1.3));
    return;
  }
  if (r < 0.5) {
    b.p.eyes = up > 0.3 ? "wide" : "open";
    b.p.mouth = up > 0.4 ? "wobble" : "smile";
    b.p.brow = -15 * up;
    b.p.lean = -6 * up;
    b.p.F = mix2(F0, UPF, up);
    b.p.n = mix2(N0, UPN, up);
    b.p.nb = up > 0.3 ? -1 : 1;
    b.p.ddx = 0.8 * Math.sin(s.L * 36) * up;
  } else {
    r = w(s, 0.7, 1);
    b.p.F = mix2(UPF, [15, -33], r);
    b.p.n = mix2(UPN, [6, -45], r);
    b.p.nb = r > 0.4 ? 1 : -1;
    b.p.brow = -4;
    b.p.mouth = s.q < 1.3 ? "o" : "open";
    b.p.eyes = s.q < 1.3 ? "shut" : "happy";
    b.p.blush = 0.95;
    b.p.sq = 0.03 * Math.sin(Math.PI * w(s, 0.8, 1.5));
    b.p.lean = 2;
  }
  /* he breathes again */
  h = b.pt(20, -57);
  s.air.pic("phew", P("#fffaf0", "M-9,6C-16,6 -16,-3 -9,-4C-8,-11 3,-11 5,-5C13,-7 15,5 7,6Z", 1.6), h[0] - d * 22 * w(s, 0.9, 1.5), h[1] - 8 * w(s, 0.9,
      1.5), 0.9 * w(s, 0.85, 1.2),
    1 - w(s, 1.7, 2.4));
} };
/* the weapon: lifted in the hand (h), let go, and then it lies on the ground at x */
function drop(s, tool, h, x, d, up, v) {
  var l = w(s, 0.45, 0.95, E.lin), i = E.bounce(l);
  if (l <= 0) {
    s.air.pic("weapon", tool, h[0], h[1] - 2, 1, up, d * mix(20, 82, v), s.c.front);
  } else {
    s.air.pic("weapon", tool, mix(x - d * 24, x - d * 12, l), mix(GY - 48, GY + 7, i), 1, 1, d * (mix(82, 91, l) - (l < 1 ? 14 * Math.sin(l * 9) : 0)),
        s.c.front);
  }
  s.air.pic("clank", Sv("M-37,-6L-44,-11M-20,-10L-23,-17M20,-10L23,-17M37,-6L44,-11", C.REDD, 2.8), x, GY + 3, w(s, 0.62, 0.78), 1 - 0.4 * w(s, 1.4, 2));
}
/* ---------- persuading: no, no; but the plan goes over into his head, and then: yes */
FX.persuade = { f: function (s) {
  /* (he who is persuaded is a dative; a thing beside him is what he is persuaded of) */
  var a = s.A, b = s.D && !(s.B && s.B.folk) ? s.D : s.B, it = b === s.B ? null : s.B, v = w(s, -0.2, 0.15), g = w(s, 0.35, 1.1),
    y = w(s, 1.1, 1.35), talk = Math.sin(s.L * 9), d = dirOf(a, b), p, q, x;
  fit(s);
  other(s);
  if (!a.folk) {
    force(s);
  } else {
    hand(a.p, "F", [32, -55 + 4 * Math.sin(s.L * 4)], v);
    hand(a.p, "n", [19, -42 - 4 * Math.sin(s.L * 4)], v);
    a.p.lean = 6 * v;
    a.p.mouth = v > 0.3 ? (talk > -0.2 ? "open" : "o") : "smile";
    a.p.browY = 2 * v;
    set(s, a);
  }
  if (!b) { return; }
  if (!b.folk) { b.stand(s, b.x, s.in(b)); glad(s, b, 1.1, 1.4); return; }
  if (y < 0.5) {
    b.p.n = [9, -40];
    b.p.F = [-7, -37];
    b.p.mouth = "frown";
    b.p.brow = 12;
    b.p.head = 10 * Math.sin(s.t * 7) * u(s.t, 0.5, 0.8) * (1 - w(s, 0.5, 0.9));
    b.p.lean = -4;
  } else {
    b.p.F = mix2([-7, -37], [32, -64], w(s, 1.2, 1.5));
    b.p.n = mix2([9, -40], [-17, -26], w(s, 1.2, 1.5));
    happy(b.p, 1);
    b.p.head = 7 * Math.sin(s.L * 5) + 2;
    b.p.lean = 3;
  }
  set(s, b);
  p = a.folk ? a.pt(30, -66) : a.mid();
  q = it ? [b.x - d * (wide(b) / 2 + 20), GY - 84] : [b.x, Math.max(s.inner ? 62 : 50, b.top()[1] - 9)];
  way(s, "road", [p[0] + d * 8, p[1] - 6], [q[0] - d * 28, q[1] + 2], 12, w(s, 0.35, 1.1), "#a8721e");
  x = mix(0.8, 0.66, g) * w(s, 0.1, 0.4, E.back);
  if (it) {
    /* the thing itself goes over to him */
    it.unblock();
    it.at(mix(it.now[0], q[0], g), mix(it.now[1], q[1], g), mix(it.now[2], 0.72, g), 0);
    rays(s, "light", q[0], q[1], it.w * 0.36 + 5, it.w * 0.36 + 13, 14, y, s.c.back);
    return;
  }
  rays(s, "light", q[0], q[1], 22, 28, 14, y);
  s.air.pic("plan", X.consilium[0], mix(p[0], q[0], g), mix(p[1], q[1], g) - 12 * 4 * g * (1 - g), x, 1, -14 * Math.sin(Math.PI * g) * d);
} };

/* ---------- harming: it storms at him, and he has a plaster and sees stars; people kick somebody's basket over */
function strip(r) {
  return '<g transform="translate(-9 -85) rotate(' + r + ')"><rect x="-10" y="-4.200" width="20" height="8.400" rx="4" fill="#f3d7a4" stroke="' + LINE +
    '" stroke-width="1.700"/><rect x="-3.600" y="-3.400" width="7.200" height="6.800" fill="#fffaf0"/></g>';
}
var PLASTER = strip(-24) + strip(58);
var BASKET = P("#c79a5e", "M-19,0L-24,-22H24L19,0Z", 2) + Sv("M-22,-15H22M-20.500,-8H20.500", "#7a4a22", 1.8) + Sv("M-12,-22L-10,0M0,-22V0M12,-22L10,0",
    "#7a4a22", 1.5) +
      P("#e0bb82", "M-26,-26H26V-20H-26Z", 1.9);
var APPLE = P("#d8453c", "M0,-5C-3,-8 -9,-7 -8.500,0C-8,7 -4,9 0,7.500C4,9 8,7 8.500,0C9,-7 3,-8 0,-5Z", 1.7) + Sv("M0,-5L2,-9", WD, 2);
var CRACK = '<path d="M0,0L6,-9L-2,-15L6,-25L0,-33L5,-42" fill="none" stroke="' + LINE +
    '" stroke-width="3.200" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M6,-9L14,-13M-2,-15L-10,-20M6,-25L14,-30" fill="none" stroke="' + LINE + '" stroke-width="2.200" stroke-linecap="round"/>';
function dizzy(s, x, y, rx, on) {
  var i, t;
  for (i = 0; i < 4; i++) {
    t = s.L * 2.2 + i * Math.PI / 2;
    s.air.pic("dizzy" + i, '<path d="' + K.star(0, 0, 7, 3) + '" fill="' + LG + '" stroke="' + LINE + '" stroke-width="1.500" stroke-linejoin="round"/>', x +
        rx * Math.cos(t),
      y + 6 * Math.sin(t), (1 + 0.2 * Math.sin(t)) * on, 1, 20 * Math.sin(t));
  }
}
/* what falls down first: the flag of the state, a tower of the city */
var LOOSE = { civitas: ["translate(-46 0)", -74], urbs: ["translate(-52 0)", -17] };
/* a building is damaged: something of it falls, and smoke goes up */
function ruin(s, b, g) {
  var z = LOOSE[b.o.art], f = w(s, 0.3, 0.8, E.bounce), i, t;
  if (z && b.m < 2) {
    if (b.loose == null) { b.loose = b.root.querySelector('[transform^="' + z[0] + '"]') || 0; if (b.loose) { b.loose0 = b.loose.getAttribute("transform"); } }
    if (b.loose) { b.loose.setAttribute("transform", b.loose0.replace(z[0], z[0] + " rotate(" + n(z[1] * f) + ")")); }
  }
  for (i = 0; i < 4; i++) {
    t = (s.L * 0.3 + i / 4) % 1;
    s.air.pic("smoke" + i, P("#a9a298", CLOUD, 2.6), b.now[0] + b.w * (i % 2 ? 0.24 : 0.08) + 12 * t, b.top()[1] + 14 - 42 * t, (0.28 + 0.42 * t) * g,
      0.85 * Math.min(1, t * 6) * Math.min(1, (1 - t) * 2.5));
  }
}
/* the storm pours down on them: they stand in a puddle */
function rain(s, b, d, on) {
  var i, t, h = wide(b) / 2 + 14, top = s.inner ? 62 : 54;
  s.air.pic("puddle", '<ellipse rx="' + n(h) + '" ry="8" fill="#8cc3d6" stroke="' + LINE + '" stroke-width="1.700"/>' + Sv("M" + n(-h * 0.6) + ",1Q" +
    n(-h * 0.4) + ",-3 " + n(-h * 0.15) + ",0M" + n(h * 0.2) + ",3Q" + n(h * 0.4) + ",0 " + n(h * 0.6) + ",2", "#fffaf0", 1.8),
    b.x + d * 6, GY + 4, on, 1, 0, s.c.marks);
  for (i = 0; i < 14; i++) {
    t = (s.L * 1.3 + i * 0.37) % 1;
    s.air.pic("rain" + i, Sv("M0,-7L" + d * 3 + ",7", "#3f8fae", 3), b.x + (((i * 5) % 14) / 13 - 0.5) * 2 * h + d * 14 * (t - 0.5), mix(top, GY - 2, t), 1,
      on * 0.9 * Math.min(1, t * 8, (1 - t) * 8));
  }
}
FX.harm = { f: function (s) {
  /* (he who is harmed is a dative) */
  var a = s.A, b = s.B || s.D, hit = w(s, -0.1, 0.25, E.in), g = w(s, 0.25, 0.5, E.back), j = Math.sin(s.L * 34) * w(s, 0.2, 0.3) * (1 - 0.8 * w(s, 1, 1.6)),
      d = dirOf(a, b), x, y, i, kick, q;
  fit(s);
  if (b && !b.folk) { b.stand(s, b.x, s.in(b)); }
  if (!b) {
    if (!a.folk) { force(s, "#b3202a"); return; }
    kick = w(s, -0.12, 0.08);
    a.p.lean = -12 * kick;
    a.p.brow = 14 * kick;
    a.p.mouth = kick > 0.4 ? "grit" : "flat";
    a.p.lf = [mix(6, 23, kick), 15 * kick, -24 * kick];
    hand(a.p, "F", [23, -58], kick);
    hand(a.p, "n", [-27, -52], kick);
    s.air.burst("hit", s.V + 0.02, a.x + a.f * 38, GY - 18, "spark", 0);
    return;
  }
  if (!a.folk) {
    /* it storms at him, again and again */
    a.stand(s, a.x, s.in(a));
    a.unblock();
    y = b.folk ? GY - 84 : clamp(b.top()[1] - a.dn - 8, 74, 120);
    x = b.x - d * (b.folk ? wide(b) / 2 + a.w * 0.44 + 10 : b.w * 0.2);
    i = hit - 0.16 * Math.abs(Math.sin(s.L * 3)) * w(s, 0.3, 0.6);
    q = b.folk ? 1.14 : 0.94;
    /* (over a building it keeps clear of the plate of the verb) */
    if (!b.folk && a.fl !== "g") { y = Math.max(y, 56 + a.up * q); }
    a.at(mix(a.now[0], x, i), mix(a.now[1], a.fl === "g" ? a.now[1] : y, hit), a.now[2] * mix(1, q, hit), 5 * Math.sin(s.L * 9) * hit);
    s.air.pic("rush", Sv("M0,-14H-26M-6,0H-40M0,14H-26", C.REDD, 3.2), a.now[0] - d * (a.w / 2 * a.now[2] + 7), a.mid()[1], d * hit || 0.001, 0.8 * hit);
  } else {
    x = b.folk ? b.x - d * (wide(b) / 2 + wide(a) / 2 + 58) : beside(a, b, b.x, 12);
    go(a, x, w(s, -0.8, -0.2));
    kick = w(s, -0.12, 0.08) * (1 - 0.2 * w(s, 0.5, 0.8));
    a.p.lean = -12 * kick;
    a.p.brow = 14;
    a.p.mouth = kick > 0.4 ? "grit" : "flat";
    a.p.lf = [mix(6, 23, kick), 15 * kick, -24 * kick];
    hand(a.p, "F", [23, -58], kick);
    hand(a.p, "n", [-27, -52], kick);
  }
  if (!b.folk) {
    b.at(b.now[0] + j * 2.2, b.now[1], b.now[2], j * 1.1);
    if (b.fl === "g") { ruin(s, b, g); }
    q = b.fl === "g" ? [b.now[0], GY + 5] : [b.now[0], b.mid()[1] + b.w * 0.3];
    if (b.fl === "g") {
      s.air.pic("crack1", CRACK, q[0] - b.w * 0.24, q[1], 0.72 * g * Math.min(1, b.up / 62), 1, 0, s.c.fx);
      s.air.pic("crack2", CRACK, q[0] + b.w * 0.27, q[1], 0.66 * g * Math.min(1, b.up / 62), 1, 6, s.c.fx);
      s.air.pic("chips", P("#e9dcc0", "M-34,2L-30,-6L-22,-5L-20,2ZM-12,3L-8,-3L-2,3ZM24,2L27,-6L36,-4L38,2Z", 1.6), q[0], q[1] + 4, g, 1, 0, s.c.fx);
    } else {
      s.air.pic("crack1", CRACK, q[0], q[1], 0.9 * g, 1);
    }
    s.air.burst("hit", s.V + 0.2, b.now[0] - d * b.w * 0.3, b.mid()[1], "spark", 0);
    return;
  }
  b.p.ddx = d * 7 * g + j * 1.6;
  b.p.lean = -8 * g;
  b.p.brow = -16 * g;
  if (hit > 0.7) { b.p.eyes = s.q < 0.9 ? "wide" : "open"; b.p.mouth = s.q < 0.7 ? "o" : "wobble"; b.p.look = [0.3, 0.5]; }
  if (!a.folk) {
    hand(b.p, "F", [17, -56], g);
    hand(b.p, "n", [-15, -36], g);
    if (a.o.art === "tempestas") { rain(s, b, d, g); } else { worn(s, "plaster", b, "top", PLASTER, g); }
    dizzy(s, b.x + d * 9, b.top()[1] - 2, wide(b) / 2 + 2, g);
    s.air.burst("hit", s.V + 0.2, b.x - d * wide(b) / 2, GY - 84, "spark", 0);
    return;
  }
  /* his basket: it tips over, and the apples roll away */
  hand(b.p, "F", [20, -62], g);
  hand(b.p, "n", [-20, -62], g);
  b.p.nb = g > 0.3 ? -1 : 1;
  if (s.q > 0.7) { b.p.mouth = "frown"; b.p.look = [0.7, 0.9]; }
  x = b.x - d * (wide(b) / 2 + 22);
  i = w(s, 0, 0.4, E.out);
  s.air.pic("apples0", APPLE + '<g transform="translate(-9 5)">' + APPLE + '</g><g transform="translate(9 5)">' + APPLE + "</g>", x, GY - 26, 1,
      i > 0.05 ? 0 : 1, 0, s.c.front);
  [[-34, 1], [-14, 6], [40, 3], [58, 7]].forEach(function (z, k) {
    var t = w(s, 0.02 + k * 0.05, 0.6 + k * 0.1, E.out);
    s.air.pic("apple" + k, APPLE, x + d * z[0] * t, mix(GY - 24, GY - 5 + z[1], E.bounce(clamp(t * 1.1, 0, 1))), 1, i > 0.05 ? 1 : 0,
        350 * t * (z[0] < 0 ? -1 : 1), s.c.fx);
  });
  s.air.pic("basket", BASKET, x + d * 2 * i, GY + 3 - 21 * i - hop(s.t, s.V, 12, 0.4), 1, 1, d * 104 * i, s.c.front);
  s.air.burst("hit", s.V + 0.02, x - d * 18, GY - 12, "spark", 0);
} };

/* ---------- marrying: hand in hand under the garland, the bride in her veil of red and gold */
var VEIL = P("#e8692f", "M-30,-58C-35,-88 -20,-103 0,-103C20,-103 35,-88 30,-58C27,-64 25,-75 20,-82C10,-91 -10,-91 -20,-82C-25,-75 -27,-64 -30,-58Z") +
      Sv("M-24,-72C-25,-84 -15,-94 0,-95.500", "#f7a35c", 2.4) +
          Sv("M-27,-64C-24,-74 -22,-78 -18.500,-81.500C-9,-88.500 9,-88.500 18.500,-81.500C22,-78 24,-74 27,-64", "#ffd75e", 1.8),
  VEIL2 = P("#d95a26", "M-26,-74C-34,-52 -36,-32 -34,-14Q-20,-9 -6,-13L6,-13Q20,-9 32,-14C34,-32 32,-52 26,-74Z") +
      Sv("M-29,-46C-31,-34 -31,-26 -30,-17M28,-46C29,-34 29,-26 28,-17",
    "#f7a35c", 1.8);
function garland() {
  var h = Sv("M-96,132C-98,60 -72,0 0,0C72,0 98,60 96,132", LINE, 8) + Sv("M-96,132C-98,60 -72,0 0,0C72,0 98,60 96,132", "#5f8f4f", 4.4), i, t, x, y;
  for (i = 0; i <= 18; i++) {
    t = (i / 18 - 0.5) * 2;
    x = 96 * Math.sin(t * Math.PI / 2);
    y = 132 * (1 - Math.cos(t * Math.PI / 2));
    h += K.leaf(n(x), n(y), n(t * 74 + (i % 2 ? 40 : -40)), 1.05);
  }
  for (i = 0; i <= 6; i++) {
    t = (i / 6 - 0.5) * 1.62;
    x = 96 * Math.sin(t * Math.PI / 2);
    y = 132 * (1 - Math.cos(t * Math.PI / 2));
    h += i % 2 ? K.bloom(n(x), n(y), 0.72) : '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="6" fill="#fffaf0" stroke="' + LINE +
        '" stroke-width="1.700"/><circle cx="' + n(x) + '" cy="' +
      n(y) + '" r="2.200" fill="' + GOLD + '"/>';
  }
  return h;
}
FX.marry = { set: "hortus", pos: [-62, 62], f: function (s) {
  var a = s.A, b = s.B, c = w(s, -0.6, 0), v = w(s, 0, 0.4), g = w(s, 0.35, 0.7), o = u(s.t, s.V - 0.9, s.V - 0.3, E.back), i, t, h, mid, wd, d;
  fit(s);
  if (!a.folk) { force(s); other(s); return; }
  wd = b && b.folk ? wide(a) + wide(b) : wide(a);
  d = Math.max(1, (wd + 66) / 192);
  s.air.pic("arch", garland(), 0, GY + 4 - 134, 1, 1, 0, s.c.back).setAttribute("transform", "translate(0 " + n(GY + 4 - 137 * Math.max(0.001, o)) +
      ") scale(" + n(d) + " " +
    n(Math.max(0.001, o)) + ")");
  if (b && b.folk) {
    mid = (wide(a) - wide(b)) / 2;
    a.p.x = mix(-31, -11, c) - wide(a) / 2 + mid;
    b.p.x = mix(31, 11, c) + wide(b) / 2 + mid;
    if (c > 0 && c < 1) { a.walk(20 * c, Math.sin(Math.PI * c)); b.walk(20 * c, Math.sin(Math.PI * c)); }
    hand(a.p, "F", reach(a, mid, GY - 46), w(s, -0.2, 0.15));
    hand(b.p, "F", reach(b, mid, GY - 46), w(s, -0.2, 0.15));
    b.p.blush = mix(0.42, 1, g);
    if (s.q > 1.2) { b.p.eyes = "happy"; }
  } else {
    if (b) { other(s); }
    mid = 0;
    hand(a.p, "F", [7, -46], v);
    hand(a.p, "n", [2, -44], v);
  }
  a.p.blush = mix(0.42, 1, g);
  if (s.q > 0.7) { a.p.eyes = "happy"; }
  /* the veil comes down on her head */
  worn(s, "veil", a, "top", VEIL, u(s.q, -0.1, 0.1), "translate(0 " + n(-26 * (1 - v)) + ")");
  worn(s, "veilb", a, "up", VEIL2, u(s.q, 0.15, 0.4), "");
  for (i = 0; i < 3; i++) {
    t = (s.L * 0.22 + i / 3) % 1;
    s.air.pic("love" + i, '<path d="' + G.HEART + '" fill="#e2584f" stroke="' + C.REDD + '" stroke-width="1"/>', mid + 3 * Math.sin(s.L * 2 + i * 2),
        GY - 60 - 62 * t,
      (1.05 + 0.45 * t) * g, Math.min(1, t * 6, (1 - t) * 4), 10 * Math.sin(s.L * 2 + i));
  }
  for (i = 0; i < 9; i++) {
    t = (s.L * 0.16 + i * 0.37) % 1;
    h = (i * 47 % 170 - 85) * d;
    s.air.pic("petal" + i, '<path d="M0,-5C5,-4 5,3 0,5C-5,3 -5,-4 0,-5Z" fill="' + (i % 3 ? "#ef8f86" : "#fffaf0") + '" stroke="' + C.REDD +
        '" stroke-width="1"/>', h + 8 *
      Math.sin(s.L * 1.5 + i), mix(66, GY + 6, t), 1.05 * g, Math.min(1, t * 8, (1 - t) * 6), s.L * 50 + i * 40, s.c.back);
  }
} };

/* ---------- smiling at somebody: a small sun goes up between them */
var SUN = Sv([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var c = Math.cos(i * Math.PI / 4), z = Math.sin(i * Math.PI / 4);
      return "M" + n(20 * c) + "," + n(20 * z) + "L" + n((i % 2 ? 26 : 29) * c) + "," + n((i % 2 ? 26 : 29) * z);
    }).join(""), GOLD, 4), SUNF = '<circle r="15" fill="' + LG + '" stroke="' + C.BRASSD + '" stroke-width="2"/>' +
        Sv("M-7,-2q2.500,-3.500 5,0M2,-2q2.500,-3.500 5,0M-6,4Q0,10 6,4", "#8a5a16", 2);
FX.smileat = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), g = w(s, 0.7, 1), o = w(s, 0.2, 0.75, E.back), d = dirOf(a, b), x, y, p, m;
  fit(s);
  other(s);
  if (a.folk) {
    go(a, b ? a.x + d * 26 : a.x, w(s, -0.4, 0.1));
    a.p.lean = 10 * v;
    a.p.head = 5 * v;
    a.p.blush = mix(0.42, 1, v);
    if (v > 0.4) { a.p.eyes = "happy"; }
    hand(a.p, "n", [-6, -31], v);
    hand(a.p, "F", [9, -30], v);
    set(s, a);
    p = a.pt(28, -66);
  } else {
    a.stand(s, a.x, s.in(a));
    a.unblock();
    a.at(a.now[0] + d * 34 * v, a.now[1] - 8 * v - hop(s.t, s.V, 10), a.now[2] * (1 + 0.2 * v), 7 * d * v + 3 * Math.sin(s.L * 2));
    /* even Fortune can smile */
    s.air.pic("grin", '<circle r="17" fill="#fff6dc" stroke="' + LINE + '" stroke-width="1.600"/>' +
        Sv("M-10,-3q3.500,-5 7,0M3,-3q3.500,-5 7,0M-8,5Q0,13 8,5", LINE, 2.4) +
      '<circle cx="-11.500" cy="4" r="2.600" fill="#e9705f" opacity=".7"/><circle cx="11.500" cy="4" r="2.600" fill="#e9705f" opacity=".7"/>', a.now[0],
          a.now[1], 0.74 * a.now[2] * a.z * v, 1,
      7 * d * v + 3 * Math.sin(s.L * 2));
    p = [a.now[0] + d * a.w * 0.6, a.mid()[1]];
  }
  if (!b) { x = p[0] + d * 56; y = 96; } else {
    if (b.folk) {
      if (g < 0.5) { b.p.mouth = "flat"; b.p.look = [0.5, 0.5]; } else { b.p.eyes = "happy"; b.p.mouth = s.q < 1.7 ? "open" : "smile"; }
      b.p.blush = mix(0.35, 1, g);
      b.p.lean = 5 * g;
      b.p.sky = (b.p.sky || 0) + hop(s.t, s.V + 0.75, 8);
      hand(b.p, "n", [6, -45], g);
      set(s, b);
      m = b.pt(28, -66);
    } else {
      glad(s, b, 0.7, 1);
      m = [b.now[0] - d * b.w * 0.6, b.mid()[1]];
    }
    x = (p[0] + m[0]) / 2;
    y = Math.min(p[1], m[1]) + 2;
  }
  y = mix(y + 30, y, o) + 1.5 * Math.sin(s.L * 2);
  s.air.pic("sun", SUN, x, y, 0.95 * o, 1, s.L * 16);
  s.air.pic("sunf", SUNF, x, y, 0.95 * o, 1);
  s.air.pic("warm1", Sv("M0,-14Q6,0 0,14M9,-10Q14,0 9,10", "#e58a3c", 3.2), x + 30, y, o * (1 + 0.08 * Math.sin(s.L * 4)), 0.9 * o);
  s.air.pic("warm2", Sv("M0,-14Q-6,0 0,14M-9,-10Q-14,0 -9,10", "#e58a3c", 3.2), x - 30, y, o * (1 + 0.08 * Math.sin(s.L * 4)), 0.9 * o);
} };

/* ---------- promising: one hand up, the other on the heart, and what is promised in the bubble */
FX.promise = { pos: [-50, 60], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.3), c = Math.sin(s.L * 13), g = w(s, 0.6, 0.85), h, q;
  fit(s);
  if (!a.folk) { force(s); other(s); return; }
  hand(a.p, "F", UPF, v);
  hand(a.p, "n", [6, -45], v);
  a.p.mouth = v > 0.3 ? (s.q < 1.6 && Math.sin(s.L * 9) < -0.2 ? "o" : "open") : "smile";
  a.p.sq = -0.02 * v;
  a.p.brow = 3 * v;
  set(s, a);
  h = a.pt(34, -78);
  if (b) { if (b.folk) { b.show(0); } else { b.unblock(); b.at(0, 0, 0.001, 0, 0); } }
  q = s.air.say("word", w(s, 0.15, 0.5, E.back), h[0], h[1] + 10, a.f, "", b ? pic(b) : X.fides);
  if (b) { b.now = [q[0], q[1], 1]; }
  if (!d) { return; }
  if (!d.folk) { d.stand(s, d.x, s.in(d)); glad(s, d, 0.7, 1); return; }
  hand(d.p, "F", [21 + 4 * c, -48], g);
  hand(d.p, "n", [12 - 4 * c, -46], g);
  if (g > 0.4) { happy(d.p, 1); d.p.eyes = s.q > 1.3 ? "happy" : "wide"; }
  d.p.lean = 4 * g;
  also(d, function (q, i) { q.sky = (q.sky || 0) + g * 5 * Math.abs(Math.sin(s.L * 4.4 + i)); });
} };

/* ---------- holding close and warm */
FX.hug = { pos: [-60, 60], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.45), c = w(s, -0.5, 0), g = w(s, 0.6, 0.85), rock = Math.sin(s.L * 1.7) * w(s, 0.6, 1), h, x, za, zb, y;
  fit(s);
  if (!a.folk) {
    /* hope or friendship keeps him warm: it nestles against him */
    other(s);
    if (!b) { force(s); return; }
    a.stand(s, a.x, s.in(a));
    a.unblock();
    h = w(s, -0.2, 0.5);
    y = dirOf(a, b);
    if (!b.folk) {
      /* a heart or a mind: it droops, then it feels the warmth, rises and glows */
      b.at(b.now[0], b.now[1] + 9 * (1 - g), b.now[2] * (1 + 0.08 * g), 13 * y * (1 - g) + 3 * rock);
      a.at(mix(a.now[0], b.now[0] - y * (b.w / 2 + a.w * 0.34), h), mix(a.now[1], b.now[1], h) - 14 * Math.sin(Math.PI * h), a.now[2], 5 * rock);
      x = (a.now[0] - y * a.w / 2 + b.now[0] + y * b.w / 2) / 2;
      rays(s, "warm", b.now[0], b.mid()[1], b.w / 2 + 6, b.w / 2 + 19, 18, g, s.c.back);
      hearts2(s, x, b.top()[1] + 2, (wide(a) + wide(b)) / 2 - 4, g);
      return;
    }
    a.at(mix(a.now[0], b.x - y * (wide(b) / 2 + a.w * 0.3), h), mix(a.now[1], GY - 50, h) - 14 * Math.sin(Math.PI * h), a.now[2], 5 * rock);
    gloom(b.p, 1 - g);
    if (g > 0.5) { b.p.eyes = "happy"; b.p.mouth = "smile"; b.p.blush = 1; b.p.head = 5; }
    b.p.lean = 4 * v - rock;
    hand(b.p, "F", [30, -36], v);
    hand(b.p, "n", [12, -36], v);
    hearts2(s, (b.x - y * a.w * 0.3), b.top()[1] + 4, wide(b) / 2 + a.w * 0.3 + 8, g);
    return;
  }
  if (!b) {
    /* arms round himself */
    hand(a.p, "n", [9, -42], v);
    hand(a.p, "F", [-6, -38], v);
    if (v > 0.5) { a.p.eyes = "happy"; a.p.blush = 1; }
    hearts2(s, a.x, a.top()[1] + 4, wide(a) / 2 + 8, g);
    return;
  }
  if (!b.folk) {
    /* something dear: both arms round it, his cheek against it */
    a.p.x = 0;
    a.p.F = [27, -34];
    a.p.n = [2, -33];
    a.p.head = 7 * v + 2 * rock;
    a.p.lean = 2 * rock;
    if (v > 0.5) { a.p.eyes = "happy"; }
    a.p.blush = mix(0.42, 1, v);
    set(s, a);
    za = Math.min(1, 46 / b.w) * (b.fl === "g" ? 1 : 1.05);
    h = a.pt(15, -38);
    y = h[1] + (b.fl === "a" ? 0 : b.fl === "g" ? b.up * za / 2 : (b.up - b.dn) / 2 * za) + 2;
    x = [mix(Math.min(b.x, 70), h[0], w(s, -0.1, 0.35)), mix(GY - 66, y, w(s, -0.1, 0.35))];
    b.unblock();
    b.at(x[0], x[1], mix(1, za, w(s, -0.1, 0.35)) * s.in(b), 4 * rock);
    /* the hands lie on it */
    h = [x[0], x[1] + (b.fl === "a" ? 0 : b.fl === "g" ? -b.up * za / 2 : (b.dn - b.up) * za / 2)];
    y = '<circle r="6.200" fill="' + WHO[a.figs[0].who].sk + '" stroke="' + LINE + '" stroke-width="2.300"/>';
    s.air.pic("handl", y, h[0] - b.w * za * 0.4, h[1] + 9, w(s, 0.25, 0.4), 1);
    s.air.pic("handr", y, h[0] + b.w * za * 0.4, h[1] + 5, w(s, 0.25, 0.4), 1);
    hearts2(s, a.p.x, a.top()[1] + 4, wide(a) / 2 + 12, g);
    return;
  }
  za = a.figs[0].sz;
  zb = b.figs[0].sz;
  x = 26.5 * (za + zb);
  h = (wide(a) - wide(b)) / 2;
  /* (the first of a group stands nearest) */
  a.p.x = mix(h - wide(a) / 2 - 34, h - x / 2 - (wide(a) - 52 * za) / 2, c);
  b.p.x = mix(h + wide(b) / 2 + 14, h + x / 2 + (wide(b) - 52 * zb) / 2, c);
  if (c > 0 && c < 1) { a.walk(a.p.x + 90, Math.sin(Math.PI * c)); }
  a.p.lean = 9 * v + rock;
  a.p.head = 6 * v;
  if (v > 0.5) { a.p.eyes = "happy"; }
  a.p.blush = mix(0.42, 1, v);
  gloom(b.p, 1 - g);
  if (g > 0.5) { b.p.eyes = "happy"; b.p.mouth = "smile"; b.p.blush = 1; }
  b.p.lean = 7 * v - rock;
  hand(b.p, "F", [27, -40], v);
  set(s, b);
  y = b.pt(-3, -44);
  hand(a.p, "F", reach(a, y[0], y[1] - 3), v);
  hand(a.p, "n", [19, -36], v);
  h = [a.p.x - wide(a) / 2, b.p.x + wide(b) / 2];
  hearts2(s, (h[0] + h[1]) / 2, Math.min(a.top()[1], b.top()[1]) + 4, (h[1] - h[0]) / 2 + 6, g);
} };
/* hearts on both sides of the heads: h2 is half of what the two take up */
function hearts2(s, x, y, h2, on) {
  [[-1, 14, 2], [1, 2, 2.4], [1, 36, 1.4]].forEach(function (q, i) {
    s.air.pic("dear" + i, '<path d="' + G.HEART + '" fill="#e2584f" stroke="' + C.REDD + '" stroke-width="1"/>', x + q[0] * (h2 + (i === 2 ? 16 : 4)), y +
        q[1] + 2.5 * Math.sin(s.L * 2.2 + i * 2),
      q[2] * on * (1 + 0.07 * Math.sin(s.L * 5 + i)), 1, q[0] * 14);
  });
}

/* ---------- respecting: a deep bow, and a laurel over the one who is honored */
FX.respect = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.45), g = w(s, 0.4, 0.8, E.back), d = dirOf(a, b), h;
  fit(s);
  other(s);
  if (a.folk) {
    go(a, b ? Math.min(a.x * d + 34, beside(a, b, b.x, 40) * d) * d : a.x, w(s, -0.5, 0));
    a.p.lean = 26 * v + 1.2 * Math.sin(s.L * 1.8) * v;
    a.p.head = 12 * v;
    a.p.look = [0.5, 0.8 * v];
    hand(a.p, "n", [7, -45], v);
    hand(a.p, "F", [4, -27], v);
    if (v > 0.6) { a.p.eyes = "shut"; }
  } else {
    a.stand(s, a.x, s.in(a));
    a.at(a.now[0], a.now[1] + 8 * v, a.now[2] * (1 - 0.1 * v), 20 * d * v);
  }
  if (!b) { return; }
  if (b.folk) {
    b.p.sq = -0.035 * g;
    b.p.lean = -2 * g;
    b.p.blush = 0.8;
    hand(b.p, "F", [20, -36], g);
    hand(b.p, "n", [-19, -35], g);
    if (g > 0.3) { b.p.nb = -1; }
  }
  h = b.folk ? [b.x, b.top()[1]] : b.top();
  s.air.pic("laurel", X.corona[0] + Sv("M-33,-12L-39,-15M-20,-26L-24,-31M0,-29V-35M20,-26L24,-31M33,-12L39,-15", GOLD, 3.2), h[0], Math.max(74, h[1] +
      3) - 14 * (1 - g) +
    1.5 * Math.sin(s.L * 2), 0.95 * g, 1);
} };

/* ---------- marveling: eyes and mouth wide open, and a light round the wonder */
/* a wheel of light; behind what stands on the ground only its upper half */
function halo(half) {
  var d = "", i, t, m = half ? 9 : 16;
  for (i = 0; i < m; i++) {
    t = half ? -Math.PI * (0.05 + 0.9 * i / (m - 1)) : i / m * 2 * Math.PI;
    d += "M0,0L" + n(100 * Math.cos(t - 0.09)) + "," + n(100 * Math.sin(t - 0.09)) + "L" + n(100 * Math.cos(t + 0.09)) + "," + n(100 * Math.sin(t + 0.09)) +
        "Z";
  }
  return '<path d="' + d + (half ? "M-66,0A66,66 0 0 1 66,0Z" : "M-58,0A58,58 0 1 1 58,0A58,58 0 1 1 -58,0Z") + '" fill="#fff0b0"/>';
}
FX.marvel = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, -0.15, 0.4), x, y, r, half;
  fit(s);
  other(s);
  if (!a.folk) { force(s); } else {
    a.p.eyes = v > 0.2 ? "wide" : "open";
    a.p.mouth = v > 0.3 ? (s.q > 1.1 && s.q < 1.9 ? "open" : "o") : "smile";
    a.p.browY = 6 * v;
    a.p.look = [0.9, b && !b.folk && b.fl !== "g" ? -0.3 : 0];
    a.p.lean = -4 * v;
    a.p.sky = (a.p.sky || 0) + hop(s.t, s.V, 9, 0.4);
    a.p.blush = mix(0.42, 1, v);
    also(a, function (q, i) {
      hand(q, "F", i ? [13, -45] : [27, -60], v);
      hand(q, "n", last(a, i) ? [-21, -60] : [5, -42], v);
      if (v > 0.3 && last(a, i)) { q.nb = -1; }
    });
  }
  if (!b) { x = a.x; y = a.folk ? a.top()[1] : a.now[1]; glints(s, "wow", x, y, [[-44, 4, 1.1], [-20, -14, 1], [22, -14, 1.2], [46, 4, 1]], g); return; }
  x = b.folk ? b.x : b.now[0];
  half = !b.folk && b.fl === "g";
  y = b.folk ? GY - 58 : half ? GY + 5 : b.mid()[1];
  r = Math.max(b.folk ? 62 : 0, wide(b) / 2 + (half ? 24 : 12), half ? b.up + 22 : 0);
  r = Math.min(r, (s.inner ? 170 : 206) - Math.abs(x));
  s.air.pic("halo", halo(half), x, y, r / 100 * g * (1 + 0.03 * Math.sin(s.L * 3)), 0.8, half ? 2.4 * Math.sin(s.L * 0.9) : s.L * 7, s.c.back);
  if (b.folk) {
    b.p.mouth = v > 0.5 ? "open" : "smile";
    if (s.q > 0.8) { b.p.eyes = "happy"; }
    hand(b.p, "F", [20, -35], v);
    hand(b.p, "n", [-20, -35], v);
    b.p.nb = v > 0.3 ? -1 : 1;
  } else {
    b.at(b.now[0], b.now[1] - hop(s.t, s.V + 0.1, 6), b.now[2] * (1 + 0.05 * g));
  }
  y = b.top()[1];
  if (half) { r = Math.min(r, b.w / 2 + 14); }
  glints(s, "wow", x, y, [[-r + 12, 12, 1.2], [-r * 0.4, -12, 1], [r * 0.36, -13, 1.35], [r - 14, 10, 1.1], [-r + 6, 54, 0.9], [r - 6, 52, 1]], g);
} };
})(window);
