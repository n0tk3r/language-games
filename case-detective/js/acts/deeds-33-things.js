/* More deeds for the little stage (see js/acts/deeds.js, which has the rules): using and enjoying, eating and drinking, building, bearing and
   trying, selling, breaking, hindering, touching, picking, hanging up, decorating, pouring for a god, tiring, recognizing, complaining,
   deciding and attacking. Every deed is a function of the moment s.q alone, and its last picture tells the whole deed. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Bits || !A.FX) { return; }
var K = A.Cast, G = A.Stg, T = A.Bits, FX = A.FX, X = A.Pic.X, SIGN = A.Pic.SIGN, R = A.Pic.R, Ci = A.Pic.Ci, el = K.el, n = K.n, P = K.P, Sv = K.S, C = K.C,
  E = G.E, u = G.u, mix = G.mix, LINE = C.LINE, GY = T.GY, w = T.w, hop = T.hop, mix2 = T.mix2, clamp = T.clamp, happy = T.happy, force = T.force,
  other = T.other, glad = T.glad, pic = T.pic, FAR = [15.5, -23], NEAR = [-16, -23], WOOD = "#a8713c", DARK = "#6f4524", STONE = "#e9dcc0", EDGE = "#b9a987",
  RED = "#c1272d", ROSE = "#d8363f", LG = "#ffd75e", CLIPS = 0;

/* ---------- small helpers */
/* the pose is final: points of the body may be read now */
function set(s, a) { a.commit(s.L); a.done = true; }
/* both hands leave their place at the side */
function hands(p, far, near, v) { p.F = mix2(FAR, far, v); p.n = mix2(NEAR, near, v); }
/* the first of a group walks to x between two moments; the others come along */
function goTo(s, a, x, t0, t1) {
  var v = w(s, t0, t1), z = x - a.off(0);
  a.p.x = mix(a.x, z, v);
  if (v > 0 && v < 1 && Math.abs(z - a.x) > 6) { a.walk(a.p.x - a.x, Math.sin(Math.PI * v)); }
  return v;
}
/* something for everybody's hand (far: the hand behind the body); html may be a function of the figure */
function gear(e, key, html, far) {
  var g = e.gear || (e.gear = {});
  if (!g[key]) {
    g[key] = e.figs.map(function (f) { return new K.Thing("", (far ? f.armF : f.armN).hold1, typeof html === "function" ? html(f) : html); });
  }
  return g[key];
}
function hold(e, key, html, far, x, y, r, z, o) { gear(e, key, html, far).forEach(function (g) { g.at(x || 0, y || 0, r || 0, z == null ? 1 : z, o == null ?
    1 : o); }); }
/* a thing that hides its own picture (the deed draws it), its name plate stays at x */
function veil(b, x) { b.x = x; b.at(x, GY - 40, 0.001, 0, 0); if (b.unblock) { b.unblock(); } }
/* a hole or an edge cut out of a drawing: clip(s, key).d.setAttribute("d", ...), then clip-path = .ref */
function clip(s, key) {
  return s.air.get(key, function () {
    var e = el("clipPath", { id: "deedb" + (++CLIPS) }, s.c.back);
    e.d = el("path", { "clip-rule": "evenodd" }, e);
    e.ref = "url(#" + e.id + ")";
    return e;
  });
}
/* little lights that stay round something that is well done */
var SHINE = '<path d="' + G.SPARK + '" fill="' + C.GOLD + '" stroke="' + C.BRASSD + '" stroke-width="1.400" stroke-linejoin="round"/>';
function shine(s, key, on, list) {
  list.forEach(function (q, i) {
    s.air.pic(key + i, SHINE, q[0], q[1], on * (q[2] || 1.2) * (1 + 0.16 * Math.sin(s.L * 4 + i * 2.1)), 1, 10 * Math.sin(s.L * 2 + i));
  });
}
/* crumbs, chips, drops: they fly up a little and fall. col: the color; from the moment t0 on, again and again while on */
function bits(s, key, on, x, y, col, m, wide, fall) {
  var i, v, h = '<circle r="2.700" fill="' + col + '" stroke="' + LINE + '" stroke-width="1.200"/>';
  for (i = 0; i < m; i++) {
    v = (s.L * 0.9 + i / m) % 1;
    s.air.pic(key + i, h, x + (((i * 5) % m) / Math.max(1, m - 1) - 0.5) * wide * (0.4 + v), y - 14 * v + fall * v * v, 1 - 0.3 * v, on * Math.min(1,
        (1 - v) * 3));
  }
}
/* an eight-pointed flash where something hits */
var FLASH = '<path d="' + K.star(0, 0, 20, 8.5, 8) + '" fill="' + LG + '" stroke="' + C.BRASSD + '" stroke-width="1.900" stroke-linejoin="round"/>';
/* a mallet, held at the lower end of its handle, the head above */
var MALLET = K.stem("M0,8V-20", "#93603a", 3.4) + P("#c79a5e", "M-11,-32H11V-18H-11Z", 2) + Sv("M-11,-28H-7M7,-28H11M-11,-22H-7M7,-22H11", "#8a5a30", 1.6),
  HAMMER = K.stem("M0,10V-26", "#93603a", 3.6) + P("#8d97a6", "M-14,-41H14V-25H-14Z", 2.1) + Sv("M-10,-37H6", "#dfe4ea", 2.2, 0.9);
/* a hand of figure i that lies over a thing in front of the figures */
function grip(s, key, e, i, near, on) {
  var f = e.figs[i], p = near ? f.handN() : f.handF();
  s.air.pic(key, '<circle r="5.300" fill="' + f.C.sk + '" stroke="' + LINE + '" stroke-width="2.200"/>', p[0], p[1], f.sz, on ? 1 : 0);
}
/* tiptoe: heels up, everything a little higher */
function tiptoe(p, v) { p.ln = [-6, 3.5 * v, 24 * v]; p.lf = [6, 3.5 * v, 24 * v]; p.bob = 5 * v; }
/* the back of the near hand goes over the brow */
function wipe(p, v, L) { p.n = mix2(p.n || NEAR, [-14 + 3.5 * Math.sin(L * 5), -80], v); }

/* ---------- ūtor: he works with it, and it helps him */
var THUMB = function (f) { return P(f.C.sk, "M-3.400,-2.500C-3.600,-8 -3,-13.500 .2,-13.500C3.400,-13.500 3.600,-8 3.400,-2.500", 1.9); };
/* a ship: whoever uses it is on board, and it sails */
var HULL2 = P(WOOD, "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    Sv("M-39,-12H41", DARK, 1.8, 0.8) + Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", DARK, 2.6),
  SWELL = '<path d="M-60,3Q-52,-5 -44,3T-28,3T-12,3T4,3T20,3T36,3T52,3T64,1V12H-60Z" fill="#74b3c4"/>' +
    Sv("M-60,3Q-52,-5 -44,3T-28,3T-12,3T4,3T20,3T36,3T52,3T64,1", "#eaf6f4", 2);
function aboard(s, a, b) {
  var g = w(s, -0.45, 0.15), v = w(s, 0.1, 0.5), x = 4 + 14 * w(s, 0.3, 2.4), y = GY + 2 + 2.2 * Math.sin(s.L * 1.7) * v,
    r = 1.8 * Math.sin(s.L * 1.7 + 1) * v, on = s.in(b), x0 = -80 - a.wide / 4;
  b.unblock();
  s.span = [x0 - a.wide / 2 - 6, 108, 134];
  b.at(x, GY + 4, 1.5, 0, 0);
  s.air.pic("mast", X.navis[0], x, y, 1.8 * on, 1, r, s.c.back);
  s.air.pic("hull", HULL2, x, y, 1.8 * on, 1, r, s.c.front);
  s.air.pic("swell", SWELL, x + 3 * Math.sin(s.L * 1.3), GY + 5, 1.5, 0.95 * v, 0, s.c.front);
  s.air.pic("wake", Sv("M-90,-26H-106M-92,-14H-114M-88,-2H-104", "#7b181d", 3), x, y, 1, v);
  /* (at the stern, so that the sail is seen) */
  a.p.x = mix(x0, x - 24, g);
  a.p.y = mix(GY, y - 24, g);
  a.p.s = mix(1, 0.8, g);
  a.p.sky = 34 * 4 * g * (1 - g) * 0.6;
  a.p.sh = g > 0.05 ? 0 : 1;
  a.p.F = mix2(FAR, [37, -58], v);
  a.p.n = mix2(NEAR, [-27, -66 + 4 * Math.sin(s.L * 6)], v);
  a.p.mouth = v > 0.4 ? "open" : "smile";
  set(s, a);
}
FX.use = { pos: [-70, 70], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g, ph, h, q, y, o;
  if (!a.folk) { force(s); other(s); return; }
  if (b && b.o.art === "navis" && b.m === 1) { aboard(s, a, b); return; }
  if (b && (b.folk || b.fl === "g")) {
    /* what stands on the ground: he stands beside it, a hand on it, the thumb up */
    other(s);
    if (!b.folk) { b.at(b.now[0], b.now[1], b.now[2] * 1.2); }
    q = b.folk ? b.pt(8, -47) : [b.x - b.w * 0.6 + 12, GY - 46];
    goTo(s, a, q[0] - 33, -0.25, 0.4);
    g = w(s, 0.35, 0.6);
    v = w(s, 0.6, 0.85, E.back);
    a.p.F = mix2(FAR, [34, (q[1] - GY) / a.figs[0].sz], g);
    a.p.n = mix2(NEAR, [-34, -53], v);
    a.p.nr = 0;
    a.p.mouth = g > 0.5 ? "open" : "smile";
    if (s.q > 0.8) { a.p.eyes = "happy"; }
    hold(a, "thumb", THUMB, false, 0, -1, 0, 1.25 * v, v > 0.3 ? 1 : 0);
    set(s, a);
    grip(s, "lay", a, 0, false, g > 0.5);
    if (b.folk) { if (s.q > 0.7) { happy(b.p, 1); } y = b.top()[1]; } else { y = b.top()[1]; }
    shine(s, "use", w(s, 0.7, 1, E.back), [[b.x - 30, y - 4, 1.1], [b.x + 4, y - 13, 1.5], [b.x + 36, y - 2, 1]]);
    return;
  }
  /* in both hands: to and fro, as one works with a tool */
  ph = Math.sin(s.L * 7) * v;
  a.p.lean = 5 * v + 1.5 * ph;
  a.p.look = [0.7, 0.5 * (1 - w(s, 1.3, 1.6))];
  a.p.mouth = s.q > 1.3 ? "open" : "smile";
  if (s.q > 1.3) { a.p.eyes = "happy"; }
  if (!b) {
    a.p.F = mix2(FAR, [33, -46 - 6 * ph], v);
    hold(a, "tool", MALLET, true, 0, 0, 0, 1, s.T ? 0 : 1);
    a.p.fr = 40 + 24 * ph;
    set(s, a);
    h = a.handF();
  } else {
    T.inHands(s, a, b, b.fl === "h" ? 27 : 35, b.fl === "h" ? -40 : -33, b.fl === "h" ? 1.12 : 1);
    q = b.now;
    b.at(q[0] + 4 * ph, q[1] - 2 * Math.abs(ph), q[2], 9 * ph);
    h = b.mid();
  }
  q = b ? b.w / 2 + 8 : 26;
  s.air.pic("work", Sv("M" + n(q) + ",-15Q" + n(q + 8) + ",0 " + n(q) + ",15M" + n(q + 9) + ",-10Q" + n(q + 14) + ",0 " + n(q + 9) + ",10", "#7b181d", 3),
      h[0], h[1],
    v * (1 + 0.06 * ph), 1);
  g = w(s, 0.9, 1.3, E.back);
  h = [h[0], h[1], h[0] + q + 78, h[1] - 40];
  /* (whose it is may stand at the right: the check mark stays clear of him, between the two or, where there is no room, above) */
  o = (s.own || []).filter(function (o) { return !o.back && o.e === b && o.x > h[0]; })[0];
  if (o) {
    o = o.x - (o.w.wide || o.w.w) / 2 - 30;
    if (o < h[2]) { h[2] = Math.max(h[0] + q - 8, o); if (h[2] > o + 4) { h[3] = 84; } o = 1; } else { o = 0; }
  }
  s.air.stream("good", G.SPARK, C.GOLD, C.BRASSD, 4, w(s, 0.4, 0.7) * (o ? 0 : 1), [h[0] + q, h[1] - 10], [h[2] - 20, h[3] + 6], 16);
  s.air.pic("done", '<g transform="scale(1.900)">' + SIGN.salvus + "</g>", h[2], h[3] + 2 * Math.sin(s.L * 2), g, 1);
  shine(s, "use", g, [[h[2] - (o ? 22 : 30), h[3] - 26, 1], [h[2] + 4, h[3] - 38, 1.4], [h[2] + (o ? 24 : 34), h[3] - (o ? 30 : 20), 1]]);
} };

/* ---------- fruor: he leans back and basks in it */
FX.enjoy = { pos: [-52, 58], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.45), i, h, q, r, d = "";
  if (!a.folk) { force(s, C.GOLD); other(s); return; }
  /* (what the dove of peace is like stands behind it, not on its head) */
  if (b && b.o.art === "pax") { (s.signs || []).forEach(function (g) { if (g.e === b && !g.hand) { g.side = true; } }); }
  if (b && (b.folk || b.fl === "g")) { other(s); q = [b.folk ? b.p.x == null ? b.x : b.p.x : b.x, b.folk ? GY - 60 : b.mid()[1]]; r = (b.wide || b.w) / 2;
      } else {
    q = [clamp(a.x + a.wide / 2 + 62, -20, 100), 98 + 3 * Math.sin(s.L * 1.6)];
    if (b) {
      i = mix(b.fl === "a" ? GY - 66 : GY - 60, q[1], v);
      b.unblock();
      b.at(q[0], i + (b.up - b.dn) / 2, s.in(b) * (1 + 0.12 * v), 3 * Math.sin(s.L * 1.3));
      q[1] = i;
      r = Math.max(b.w, b.up + b.dn) / 2 * 1.1;
    } else {
      s.air.pic("sun", X.dies[0], q[0], q[1], 1.2, 1, s.L * 8);
      r = 34;
    }
  }
  /* the hands behind the head, the back bent to the light */
  a.p.F = mix2(FAR, [25, -73], v);
  a.p.n = mix2(NEAR, [-25, -73], v);
  a.p.fb = v > 0.4 ? -1 : 1;
  a.p.nb = 1;
  a.p.lean = -13 * v + 1.2 * Math.sin(s.L * 1.5) * v;
  a.p.head = 5 * v + 2 * Math.sin(s.L * 1.5) * v;
  a.p.lf = [mix(6, 13, v), 0, 0];
  a.p.blush = mix(0.42, 1, v);
  a.p.eyes = v > 0.5 ? "happy" : "open";
  a.p.mouth = v > 0.8 && s.q > 1.1 ? "open" : "smile";
  set(s, a);
  /* the light falls on him */
  h = (a.p.x == null ? a.x : a.p.x) - 6;
  i = a.wide / 2 + 16;
  s.air.pic("glow", '<path fill="#fff3b0" opacity=".6"/><ellipse rx="' + n(i) + '" ry="11" cx="' + n(h) + '" cy="' + (GY + 4) +
      '" fill="#fff3b0" opacity=".850"/>', 0, 0, 1, v, 0,
    s.c.marks).firstChild.setAttribute("d", "M" + n(q[0] - r * 0.7) + "," + n(q[1] - r * 0.6) + "L" + n(h - i) + "," + (GY + 4) + "H" + n(h + i) + "L" +
        n(q[0] + r * 0.6) +
    "," + n(q[1] + r * 0.7) + "Z");
  for (i = 0; i < 12; i++) {
    h = i * Math.PI / 6 + s.L * 0.25;
    d += "M" + n(Math.cos(h) * (r + 7)) + "," + n(Math.sin(h) * (r + 7)) + "L" + n(Math.cos(h) * (r + (i % 2 ? 14 : 19))) + "," + n(Math.sin(h) * (r +
        (i % 2 ? 14 : 19)));
  }
  s.air.pic("rays", '<path fill="none" stroke="' + C.BRASSD + '" stroke-width="6" stroke-linecap="round"/><path fill="none" stroke="' + LG +
    '" stroke-width="3.400" stroke-linecap="round"/>', q[0], q[1], Math.max(0.001, v), v, 0, b && (b.folk || b.fl === "g") ? s.c.back : s.c.fx);
  s.air.it.rays.firstChild.setAttribute("d", d);
  s.air.it.rays.lastChild.setAttribute("d", d);
} };

/* ---------- vēscor: a bite, and he chews */
function cheeks(e, on) {
  if (!e.puff) {
    e.puff = e.figs.map(function (f) {
      return new K.Thing("", f.top, '<path d="M15,-65C23,-64 24,-52 14,-50.500" fill="' + f.C.sk + '"/>' + Sv("M16.500,-64.500C24,-62 23.500,-52.500 15,-51",
      LINE, 2));
    });
  }
  e.puff.forEach(function (g) { g.at(0, 0, 0, 1, on); });
}
/* food, its middle at (0, 0). A bite is taken out on the side of the mouth; k: how many times he has bitten */
var BITE = [[-1, -0.2, 0], [-1, -0.2, 0.62], [-0.86, -0.16, 0.84]];
function food(s, art, k) {
  var c = clip(s, "bites"), W = art[1] / 2, H = (art[2] + art[3]) / 2, z = Math.min(29 / art[1], 33 / (2 * H)), my = (art[2] - art[3]) / 2, e = "";
  BITE.forEach(function (q, i) {
    var r = Math.max(0.1, W * q[2]), x = q[0] * W, y = q[1] * H - my;
    if (i === k) {
      c.d.setAttribute("d", "M-90,-90H90V90H-90Z" + (k ? "M" + n(x - r) + "," + n(y) + "a" + n(r) + "," + n(r) + " 0 1 0 " + n(2 * r) + ",0a" + n(r) + "," +
      n(r) + " 0 1 0 " +
        n(-2 * r) + ",0Z" : ""));
    }
    if (!i) { return; }
    e += '<g data-b="' + i + '">' + Sv("M" + n(x + r * 0.8) + "," + n(y - r * 0.76) + "A" + n(r * 1.12) + "," + n(r * 1.12) + " 0 0 1 " + n(x + r * 0.8) +
        "," + n(y + r * 0.76),
      "#fff3d6", 5) + Sv("M" + n(x + r * 0.67) + "," + n(y - r * 0.74) + "A" + n(r) + "," + n(r) + " 0 0 1 " + n(x + r * 0.67) + "," + n(y + r * 0.74), LINE,
          2) + "</g>";
  });
  return '<g transform="scale(' + n(z) + ") translate(0 " + n(my) + ')"><g clip-path="' + c.ref + '">' + art[0] + "</g>" + e + "</g>";
}
FX.eat = { pos: [0, 44], f: function (s) {
  var a = s.A, b = s.B, table = b && !b.folk && b.fl === "g", art, k, ph, up, i, h, on;
  if (!a.folk) { force(s); other(s); return; }
  if (b && b.folk) { other(s); }
  art = b && !b.folk && !table ? b.a : X.fructus;
  k = s.q < 0.42 ? 0 : s.q < 1.35 ? 1 : 2;
  /* to the mouth at 0.3 and at 1.25 */
  up = w(s, 0, 0.3) * (1 - w(s, 0.5, 0.75)) + w(s, 1.05, 1.28) * (1 - w(s, 1.45, 1.75));
  on = b && !table ? s.in(b) : w(s, -0.5, -0.2);
  if (table) { a.p.y = GY - 10; }
  ph = s.q > 0.5 && (s.q < 1.1 || s.q > 1.45) ? Math.sin(s.L * 9) : 0;
  a.p.n = mix2([14, -36], [13, -44], up);
  a.p.nr = -8;
  a.p.F = table ? [27, -33] : [17, -27];
  a.p.mouth = up > 0.6 ? "open" : ph ? ph > 0 ? "smile" : "flat" : "smile";
  a.p.eyes = s.q > 0.5 && up < 0.5 ? "happy" : "open";
  a.p.look = [0.5, 0.6];
  a.p.blush = 1;
  a.p.head = 5 * up;
  a.p.each = function (q, i) { if (ph) { q.head = 2 * Math.sin(s.L * 9 + i * 1.7); } };
  if (!a.meal) { a.meal = food(s, art, 0); }
  hold(a, "food", a.meal, false, 4, -11, 0, on, on > 0.02 ? 1 : 0);
  food(s, art, k);
  a.gear.food.forEach(function (g) {
    for (i = 1; i < 3; i++) { g.root.querySelector('[data-b="' + i + '"]').style.display = i === k ? "" : "none"; }
  });
  cheeks(a, ph && s.q > 0.5 ? 1 : 0);
  set(s, a);
  h = a.pt(8, -48);
  bits(s, "crumb", w(s, 0.4, 0.5), h[0], h[1], "#f3dfae", 4, 30, 60);
  if (table) {
    b.at(a.p.x == null ? a.x : a.p.x, GY + 14, Math.max(1.3, a.wide / 82) * s.in(b));
  } else if (b && !b.folk) {
    veil(b, a.x + a.wide / 2 + 6);
  }
} };

/* ---------- bibō: a cup, or a jug and a cup */
function cup(c) {
  return Sv("M8,-8C15,-9 15,2 7,2", LINE, 4.8) + Sv("M8,-8C15,-9 15,2 7,2", "#cf8148", 2.2) + P("#cf8148", "M-9.500,-12H9.500C9.500,0 6,6 4,8H-4C-6,6 " +
  "-9.500,0 -9.500,-12Z", 2) +
    '<ellipse cy="-12" rx="9.500" ry="3" fill="' + c + '" stroke="' + LINE + '" stroke-width="1.700"/>' + Sv("M-7,-3Q0,-1 7,-3", "#8f4d24", 1.6);
}
FX.drink = { pos: [-10, 46], f: function (s) {
  var a = s.A, b = s.B, thing = b && !b.folk, wine = thing && b.o.art === "vinum", jug = thing && !wine && b.fl === "h", pour, v, h, q, g;
  if (!a.folk) { force(s); other(s); return; }
  if (b && !jug && !wine) { other(s); }
  /* first he pours, then the cup goes to the mouth and the head back */
  pour = jug ? w(s, -0.05, 0.25) * (1 - w(s, 0.7, 0.95)) : 0;
  v = jug ? w(s, 0.9, 1.25) : w(s, 0, 0.4);
  g = v > 0.9 ? Math.sin(s.L * 8) : 0;
  a.p.n = mix2(jug ? [8, -35] : [10, -38], [16, -52], v);
  a.p.nr = -66 * v;
  a.p.head = -13 * v + 0.8 * g;
  a.p.lean = -5 * v;
  a.p.eyes = v > 0.6 ? "shut" : "open";
  a.p.mouth = v > 0.6 ? "o" : "smile";
  a.p.look = [0.6, 0.6 * (1 - v)];
  a.p.blush = mix(0.42, 1, v);
  if (jug) { a.p.F = mix2([27, -28], [34, -58], pour); }
  hold(a, "cup", wine ? '<g transform="translate(0 -5) scale(.85)">' + X.vinum[0] + "</g>" : cup("#8cc3d6"), false, 0, 0, 0, wine ? s.in(b) : 1, 1);
  set(s, a);
  if (wine) { veil(b, a.x + a.wide / 2 + 6); }
  if (jug) {
    q = a.handF();
    b.unblock();
    b.at(q[0], q[1] - 2, 0.86 * s.in(b), -82 * pour);
    h = a.handN();
    s.air.pic("water", '<path fill="none" stroke="' + LINE + '" stroke-width="7.400" stroke-linecap="round"/><path fill="none" stroke="#8cc3d6" ' +
        'stroke-width="4.200" stroke-linecap="round"/>',
      0, 0, 1, pour > 0.85 ? 1 : 0);
    g = "M" + n(q[0] - 26) + "," + n(q[1] - 8) + "Q" + n(h[0] + 2) + "," + n(q[1] - 10) + " " + n(h[0] + 1) + "," + n(h[1] - 13);
    s.air.it.water.firstChild.setAttribute("d", g);
    s.air.it.water.lastChild.setAttribute("d", g);
  }
  h = a.pt(14, -54);
  if (v > 0.6) {
    /* a drop that runs beside the cup, and the sound of it */
    q = (s.L * 0.9) % 1;
    s.air.pic("drop", '<path d="M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z" fill="' + (wine ? "#a5303a" : "#8fd0e6") + '" stroke="' + LINE +
        '" stroke-width="1.400"/>', h[0] - 5,
      h[1] + 8 + 26 * q * q, 1, 1 - q * q);
  } else {
    s.air.hide("drop");
  }
  h = a.pt(33, -66);
  s.air.pic("gulp", Sv("M0,-5Q5,0 0,5M8,-9Q16,0 8,9", "#7b181d", 3), h[0], h[1], w(s, jug ? 1.2 : 0.4, jug ? 1.4 : 0.6, E.back) * (1 +
      0.1 * Math.sin(s.L * 8)), 1);
} };

/* ---------- mōlior: it grows out of the ground, layer by layer, while they hammer */
var BLOCK = R(-9, -12, 18, 12, STONE, 1, 1.8) + Sv("M-5,-8H1", EDGE, 1.4);
FX.build = { pos: [-104, 64], f: function (s) {
  var a = s.A, b = s.B, N = 5, i, z, lvl = 0, c, H, W, y, d, x, v, ph, dn, on, done = w(s, 2.05, 2.35), top, q, p;
  if (!a.folk) { force(s); other(s); return; }
  if (b && b.folk) { hands(a.p, [30, -62], [14, -40], w(s, 0, 0.3)); return; }
  if (!b) { b = s.nob || (s.nob = new T.Item(s.c.front, { art: "casa", flag: "g", num: 1, adj: [] }, 1.12)); b.x = 64; }
  /* how high it is: every layer jumps up */
  for (i = 0; i < N; i++) { lvl += u(s.q, 0.12 + i * 0.38, 0.3 + i * 0.38, E.back) / N; }
  z = b.fl === "g" ? 1.22 : 1.3;
  b.stand(s, b.x, 1);
  b.at(b.now[0], b.now[1], z * (1 + 0.05 * Math.sin(Math.PI * done)));
  c = clip(s, "rise");
  W = b.a[1] * (1 + (b.m - 1) * 0.8);
  H = b.a[2] + b.a[3] + 6;
  y = b.a[3] + 3 - H * lvl;
  d = "M" + n(-W) + ",200V" + n(y);
  for (x = -W, i = 0; x < W; x += 13, i++) { d += "H" + n(x + 6.5) + "V" + n(y + (i % 2 ? -5 : 5)); }
  c.d.setAttribute("d", lvl > 0.995 ? "M-300,-300H300V300H-300Z" : d + "H" + n(W + 20) + "V200Z");
  b.root.setAttribute("clip-path", c.ref);
  b.root.style.display = lvl > 0.02 ? "" : "none";
  top = b.top()[1];
  W = b.w * z / 2;
  /* poles, planks and a ladder: it is being built */
  q = Math.min(GY - 62, top + 8);
  on = w(s, -0.3, 0, E.back);
  p = b.x + W * 0.98;
  x = [Math.max(b.x + 14, p - 40), p];
  s.air.pic("poles", Sv("M0,0V" + n(q - GY - 4) + "M" + n(x[1] - x[0]) + ",0V" + n(q - GY - 4) + "M-3," + n((q - GY) * 0.32) + "L" + n(x[1] - x[0] + 3) +
      "," + n((q - GY) * 0.86), LINE, 5.6) +
    Sv("M0,0V" + n(q - GY - 4) + "M" + n(x[1] - x[0]) + ",0V" + n(q - GY - 4) + "M-3," + n((q - GY) * 0.32) + "L" + n(x[1] - x[0] + 3) + "," +
        n((q - GY) * 0.86), "#c79a5e", 2.8) +
    R(-7, (q - GY) * 0.94, x[1] - x[0] + 14, 6, WOOD, 1, 1.8) + R(-7, (q - GY) * 0.46, x[1] - x[0] + 14, 6, WOOD, 1, 1.8), x[0], GY + 9, on, 1, 0, s.c.front);
  s.air.pic("pile", '<g transform="translate(-9 0)">' + BLOCK + '</g><g transform="translate(10 0)">' + BLOCK +
      '</g><g transform="translate(1 -12) rotate(-4)">' + BLOCK + "</g>",
    Math.min(150, b.x + W + 20), GY + 12, on, 1, 0, s.c.front);
  /* one block after the other flies to its place */
  for (i = 0; i < 3; i++) {
    v = u(s.q, 0.1 + i * 0.62, 0.5 + i * 0.62);
    s.air.pic("fly" + i, BLOCK, mix(b.x + W + 20, b.x - W * 0.5 + i * W * 0.4, v), mix(GY, mix(GY, top, (i + 1) / 3.4), v) - 150 * v * (1 - v), 1, v > 0 &&
        v < 1 ? 1 : 0, 200 * v);
  }
  /* the builders */
  goTo(s, a, b.x - W - 30, -0.45, 0);
  v = w(s, -0.3, 0);
  ph = s.tt * 2.1 % 1;
  dn = ph < 0.6 ? E.io(ph / 0.6) : ph < 0.74 ? 1 - E.in((ph - 0.6) / 0.14) : 0;
  on = v * (1 - done);
  a.p.each = (function (walk) {
    return function (q, j, fig) {
      var k = j % 2 ? 1 - dn : dn;
      if (walk) { walk(q, j, fig); }
      q.F = mix2(FAR, [mix(35, 30, k), mix(-37, -66, k)], on);
      q.fr = mix(mix(8, mix(88, 6, k), on), 172, done);
      if (done > 0) { q.F = mix2(q.F, [19, -26], done); }
      q.lean = mix(7, 0, k) * on - 3 * done;
      if (done > 0.3) { wipe(q, done, s.L + j); }
    };
  })(a.p.each);
  a.p.n = mix2(NEAR, [19, -34], on);
  a.p.mouth = done > 0.5 ? "open" : on > 0.4 ? "flat" : "smile";
  a.p.brow = 7 * on;
  if (done > 0.5) { a.p.eyes = "happy"; }
  a.p.blush = mix(0.42, 1, v);
  hold(a, "mallet", MALLET, true, 0, 0, 0, v, v > 0.05 && !s.T ? 1 : 0);
  set(s, a);
  p = a.top();
  s.air.sweat(w(s, 0.4, 0.8), p[0], p[1] + 6);
  s.air.pic("knock", FLASH, b.x - W + 4, GY - 42, 0.62 * on * (ph > 0.7 || ph < 0.1 ? 1 : 0), 1);
  shine(s, "built", w(s, 2.1, 2.4, E.back), [[b.x - W * 0.7, top + 8, 1.2], [b.x - W * 0.1, top - 10, 1.6], [b.x + W * 0.55, top + 2, 1.2]]);
} };

/* ---------- patior: it lies on his back, but he stands */
var RAIN = P("#8d97a3", "M-30,12C-46,12 -46,-9 -29,-9C-27,-28 -4,-31 4,-18C13,-29 34,-21 31,-6C46,-4 45,12 30,12Z", 2.2) + Sv("M-20,-8C-18,-17 -8,-20 -2,-15",
    "#c7ced6", 2.6);
/* "multa": a heap of two rows, not one long row */
function heap(b) {
  var k = b.root.childNodes, m = b.m, sp = b.a[1] * 0.72, dy = (b.a[2] + b.a[3]) * 0.7, low = Math.ceil(m / 2), i, r;
  if (b.heaped) { return; }
  b.heaped = true;
  for (i = 0; i < m; i++) {
    r = i < low ? i - (low - 1) / 2 : i - low - (m - low - 1) / 2;
    k[m - 1 - i].setAttribute("transform", "translate(" + n(r * sp) + " " + n((i < low ? 0.5 : -0.5) * dy) + ")");
  }
  b.w = (b.a[1] + (low - 1) * sp) * b.z;
  b.up += dy / 2 * b.z;
  b.dn += dy / 2 * b.z;
}
FX.bear = { pos: [-34, 44], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35, E.back), i, h, q, k, tr = Math.sin(s.L * 26) * v, d, many = a.m > 1, z;
  if (!a.folk) { force(s); other(s); return; }
  if (b && !b.folk && b.m > 2) {
    heap(b);
    /* (in a panel it comes from behind his back: all of it has room there) */
    if (s.inner) { b.x = -92; s.span = [-34 - 33 * a.figs[0].sz - b.w / 2 - 22, 14, 170]; }
  }
  a.x = b ? many ? -76 : -34 : -52 - a.wide / 8;
  a.p.lean = (many ? 9 : 25) * v + 0.6 * tr;
  a.p.head = (many ? -2 : -15) * v;
  a.p.hy = 2 * v;
  a.p.ln = [-6 - 7 * v, 0, 0];
  a.p.lf = [6 + 5 * v, 0, 0];
  a.p.bob = -(many ? 5.5 : 3.5) * v;
  a.p.F = mix2(FAR, many && b ? [23, -76] : [27, -29], v);
  a.p.n = mix2(NEAR, b ? many ? [-24, -74] : [-33, -47] : [16, -34], v);
  a.p.mouth = v > 0.4 ? "grit" : "smile";
  a.p.brow = 13 * v;
  a.p.look = [0.8, 0.2];
  a.p.blush = mix(0.42, 1, v);
  set(s, a);
  z = a.figs[0].sz;
  q = a.top();
  if (!b) {
    /* rain falls on him alone */
    k = Math.max(1.15, a.wide / 72);
    h = [a.x + 8, Math.max(58, q[1] - 17 * k)];
    d = "";
    for (i = 0; i < 8; i++) {
      q = (s.L * 1.1 + i * 0.37) % 1;
      d += "M" + n((-30 + i * 9 - 6 * q) * k) + "," + n(16 * k + q * (GY - 40 - h[1])) + "l-3,11";
    }
    s.air.pic("drops", '<path fill="none" stroke="#5b93b5" stroke-width="3.400" stroke-linecap="round"/>', h[0], h[1], 1, v, 0,
        s.c.front).firstChild.setAttribute("d", d);
    s.air.pic("rain", RAIN, h[0] + 2 * Math.sin(s.L), h[1] + 1.5 * Math.sin(s.L * 1.7), k * v, 1);
  } else if (b.folk) {
    /* somebody sits on his back and has a good time; on the backs of many: high above them */
    b.f = 1;
    b.p.s = many ? 0.56 : 0.66;
    b.p.x = mix(b.x, many ? a.x + 6 : a.x - 37 * z, v);
    b.p.y = mix(GY, many ? GY - 84 : GY - 34 * z, v) - 60 * v * (1 - v) + 0.6 * tr;
    b.p.sh = v > 0.1 ? 0 : 1;
    b.p.ln = [-5 + 7 * v, 5 * v, 0];
    b.p.lf = [6 + 9 * v, 7 * v, 0];
    b.p.F = mix2(FAR, [31, -64 + 4 * Math.sin(s.L * 6)], v);
    b.p.n = mix2(NEAR, [-19, -35], v);
    b.p.mouth = v > 0.5 ? "open" : "smile";
    b.p.eyes = v > 0.6 ? "happy" : "open";
  } else {
    k = clamp((many ? 66 : 78) / b.w, 0.62, 1.6);
    if (many) { k = Math.min(k, 47 / (b.up + b.dn)); }
    h = many ? [a.x + 8, Math.max(40 + (b.up + b.dn) * k, q[1] + 7)] : [a.x - 33 * z, GY - 50 * z];
    if (v < 0.02) { b.stand(s, b.x, s.in(b)); } else {
      b.unblock();
      b.at(mix(b.x, h[0], v), mix(b.fl === "a" ? GY - 66 : b.fl === "h" ? GY - 34 - b.dn : GY + 6, h[1] - b.dn * k, v) - 70 * v * (1 - v) + tr * 0.6, mix(1,
          k, v) * s.in(b), (many ? -2 : -7) * v);
    }
    if (!many) {
      s.air.pic("weigh", Sv("M-15,-9V3M0,-14V2M15,-9V3", "#7b181d", 3.2), h[0], b.top()[1] - 5 + 2 * Math.sin(s.L * 5), w(s, 0.35, 0.6), 1);
    }
  }
  q = a.top();
  s.air.sweat(w(s, 0.3, 0.6), q[0] + (many ? 0 : 10), q[1] + 16);
  s.air.pic("firm", Sv("M-34,2L-40,12M34,2L40,12M-20,4L-22,15M20,4L22,15", "#7b181d", 3.4), a.x, GY + 1, w(s, 0.5, 0.8, E.back), 0.9, 0, s.c.marks);
} };

/* ---------- experior, cōnor: in vain at first, then it moves */
/* a stone, h: half of its width */
function rock(h) {
  return P("#b9b0a0", "M" + n(-h) + ",21C" + n(-h - 7) + ",4 " + n(-h + 1) + ",-15 " + n(-h * 0.46) + ",-20C" + n(h * 0.05) + ",-25 " + n(h * 0.73) +
  ",-22 " + n(h * 0.95) + ",-6C" + n(h + 4) +
    ",6 " + n(h + 2) + ",19 " + n(h * 0.95) + ",21C" + n(h * 0.54) + ",24 " + n(-h * 0.6) + ",24 " + n(-h) + ",21Z", 2.3) +
    Sv("M" + n(-h * 0.65) + ",-9C" + n(-h * 0.5) + ",-15 " + n(-h * 0.27) + ",-17 " + n(-h * 0.05) + ",-17", "#e0d9cb", 3) +
    Sv("M" + n(h * 0.32) + ",-6l6,8l-4,7M" + n(-h * 0.6) + ",6l8,4", "#8d8474", 2);
}
FX.try = { pos: [-12, 44], f: function (s) {
  var a = s.A, b = s.B, q = s.q, down, strain, rest, spit, up, tr, x, h, k, y;
  if (!a.folk) { force(s); other(s); return; }
  if (b) { b.x = b.folk ? 110 : 22; }
  /* down, strain, up again, wipe the brow, spit in the hands, down, strain */
  down = u(q, -0.1, 0.1) * (1 - u(q, 0.62, 0.8)) + u(q, 1.5, 1.68);
  strain = u(q, 0.08, 0.16) * (1 - u(q, 0.6, 0.66)) + u(q, 1.68, 1.8);
  rest = u(q, 0.72, 0.86) * (1 - u(q, 1.08, 1.2));
  spit = u(q, 1.1, 1.22) * (1 - u(q, 1.44, 1.54));
  up = u(q, 1.95, 2.6, E.sine);
  tr = Math.sin(s.L * 34) * strain;
  a.p.bob = -7 * down + 4 * up;
  a.p.lean = (15 - 7 * up) * down + 0.7 * tr;
  a.p.head = -9 * down;
  a.p.ln = [-6 - 7 * down, 0, 0];
  a.p.lf = [6 + 8 * down, 0, 0];
  a.p.F = mix2(FAR, [31, -24 - 2 * up], down);
  a.p.n = mix2(NEAR, [-22, -22 - 2 * up], down);
  if (rest > 0) { wipe(a.p, rest, s.L); a.p.F = mix2(a.p.F, [19, -34], rest); }
  if (spit > 0) { a.p.F = mix2(a.p.F, [15 + 2 * Math.sin(s.L * 14), -44], spit); a.p.n = mix2(a.p.n, [9 - 2 * Math.sin(s.L * 14), -42], spit); }
  a.p.mouth = strain > 0.5 ? "grit" : spit > 0.5 ? "o" : rest > 0.3 ? "wobble" : "smile";
  a.p.eyes = strain > 0.5 && Math.sin(s.L * 2.3) > 0.4 && up < 1 ? "shut" : "open";
  a.p.brow = 15 * strain - 10 * rest;
  a.p.look = spit > 0.4 ? [0.3, 1] : [0.6, 0.6];
  a.p.blush = 0.42 + 0.58 * Math.max(strain, rest);
  set(s, a);
  /* the stone, or the thing itself */
  x = (a.p.x == null ? a.x : a.p.x) + 7;
  y = GY + 6 - 13 * up + (up > 0.3 ? 0.8 * tr : 0);
  if (b && !b.folk) {
    b.unblock();
    k = clamp(Math.max(58, a.wide * 0.95) / b.w, 0.7, 1.6);
    h = Math.min(1, 62 / ((b.up + b.dn) * k));
    b.at(x + 0.6 * tr, y - b.dn * k * h * (b.fl === "g" ? 0 : 1), k * h * s.in(b), (up > 0.5 ? -4 : 0) + 0.8 * tr);
    k = b.w * k * h / 74;
  } else {
    k = Math.max(1, a.wide * 0.52 / 34);
    s.air.pic("rock", rock(34 * k), x + 0.6 * tr, y - 21 * 0.9, 0.9, 1, ((up > 0.5 ? -4 * up : 0) + 0.8 * tr) / k, s.c.front);
  }
  /* the fingers that hold it */
  a.figs.forEach(function (f, i) { grip(s, "gn" + i, a, i, true, down > 0.85); grip(s, "gf" + i, a, i, false, down > 0.85); });
  h = a.top();
  s.air.sweat(Math.max(strain, rest) * w(s, 0.25, 0.4), h[0], h[1] + 8);
  if (spit > 0.3) {
    h = a.pt(12, -50);
    bits(s, "spit", 1, h[0], h[1], "#8fd0e6", 3, 14, 20);
  } else {
    s.air.hide("spit0"); s.air.hide("spit1"); s.air.hide("spit2");
  }
  /* it is off the ground: its shadow, and marks of the lift */
  s.air.pic("air", '<ellipse rx="34" ry="4.500" fill="#42200c" opacity=".260"/>', x, GY + 7, k * (1 - 0.12 * up), up > 0.05 ? 1 : 0, 0, s.c.marks);
  h = 40 * k;
  s.air.pic("moves", Sv("M" + n(-h) + ",0V-13M" + n(-h - 8) + ",-1V-9M" + n(h) + ",0V-13M" + n(h + 8) + ",-1V-9", "#7b181d", 3), x, GY + 4, 1, up > 0.4 ? 1 :
      0);
} };

/* ---------- vēndō: a stand with an awning, and the money comes */
var COIN = "M-5.500,0a5.500,5.500 0 1 0 11,0a5.500,5.500 0 1 0 -11,0M-1.500,-2.500V2.500";
FX.sell = { pos: [-86, 44], f: function (s) {
  var a = s.A, b = s.B, d = s.D && s.D.folk ? s.D : null, v = w(s, 0, 0.3), W = Math.max(118, a.wide + (s.B && !s.B.folk && s.B.fl !== "g" ? 78 : 54)),
      x = a.x, i, h, q, big = b && !b.folk && b.fl === "g", str = "", y,
      /* (small: in a panel or in a crossed out cloud) */
      small = !!s.inner || s.from === undefined;
  if (!a.folk) { force(s); other(s); return; }
  if (s.D && !d) { s.D.stand(s, s.D.x, s.in(s.D)); }
  x = Math.max(-212 + W / 2, Math.min(a.x, -28 - W / 2));
  if (small) { x = Math.max(-168 + W / 2, x); }
  /* the stand: posts and awning behind him, the counter before him */
  for (i = 0; i < 7; i++) {
    h = -W / 2 + i * W / 7;
    str += P(i % 2 ? "#fffaf0" : RED, "M" + n(h * 0.86) + ",-18H" + n((h + W / 7) * 0.86) + "L" + n(h + W / 7) + ",0Q" + n(h + W / 14) + ",11 " + n(h) +
        ",0Z", 1.8);
  }
  s.air.pic("awning", Sv("M" + n(-W / 2 + 8) + ",60V-4M" + n(W / 2 - 8) + ",60V-4", LINE, 7) + Sv("M" + n(-W / 2 + 8) + ",60V-4M" + n(W / 2 - 8) + ",60V-4",
      "#c79a5e", 3.6) + str, x, 64, 1, 1, 0,
    s.c.back);
  s.air.pic("shop", P(WOOD, "M" + n(-W / 2 + 4) + ",42V0H" + n(W / 2 - 4) + "V42Z") + Sv("M" + n(-W / 2 + 6) + ",14H" + n(W / 2 - 6) + "M" + n(-W / 2 + 6) +
      ",28H" + n(W / 2 - 6), DARK, 1.8) +
    P("#d2a468", "M" + n(-W / 2 - 3) + ",3V-6H" + n(W / 2 + 3) + "V3Z"), x, GY - 38, 1, 1, 0, s.c.front);
  if (b && b.folk) { other(s); }
  if (big) {
    b.x0 = Math.max(b.x, x + W / 2 + b.w / 2 - 4);
    b.stand(s, b.x0, s.in(b));
  } else if (b && !b.folk) {
    b.unblock();
    if (b.root.parentNode !== s.c.fx) { s.c.fx.appendChild(b.root); }
    q = Math.min(1, (small ? 45 : 52) / b.w);
    b.at(x + W / 2 - 7 - b.w * q / 2, GY - 44 - b.dn * q - (b.fl === "a" ? 4 : 0), q * s.in(b));
    b.x = x + W / 2 + 6;
  }
  /* he calls and holds out the hand */
  a.p.x = x - (big || !b ? 0 : 25);
  a.p.F = mix2(FAR, big || !b ? [35, -58] : [37, -60], v);
  a.p.n = [-13, -38];
  a.p.mouth = v > 0.4 ? "open" : "smile";
  a.p.lean = 3 * v;
  if (s.q > 1) { a.p.eyes = "happy"; }
  a.p.blush = mix(0.42, 0.9, v);
  set(s, a);
  h = a.handF();
  /* the money comes from the buyer */
  if (d) {
    d.p.F = mix2(FAR, [35, -52], v);
    d.p.mouth = v > 0.5 ? "open" : "smile";
    set(s, d);
    q = d.handF();
  } else {
    q = [!small ? 158 : big ? Math.min(142, b.x0 + b.w / 2 + 20) : x + W / 2 + 92, 92 + 1.5 * Math.sin(s.L * 2)];
  }
  y = w(s, d ? 0.1 : -0.1, d ? 0.3 : 0.25, E.back);
  if (s.inner) { s.span = [x - W / 2 - 6, d ? 0 : q[0] + 26, 149, 1]; }
  if (!d && !small) {
    s.air.pic("sleeve", Sv("M0,0L80,16", LINE, 15) + Sv("M0,0L80,16", "#edbd92", 10.500) + P("#2f7a86", "M30,-6L34,16L90,28V4Z", 2.2) + Sv("M31,-5L35,15", LG,
    3) +
      '<circle r="8" fill="#edbd92" stroke="' + LINE + '" stroke-width="2.200"/>', q[0] + 9 + 60 * (1 - y), q[1] + 4, 1, 1, 0, s.c.front);
  }
  s.air.pic("purse", X.pecunia[0], q[0] + (d ? -4 : -4 + 60 * (1 - y)), q[1] + 12, 0.78 * y, 1, -28 * v, s.c.fx);
  s.air.stream("coins", COIN, LG, C.BRASSD, 5, w(s, 0.25, 0.45), [q[0] - 14, q[1] + 2], [h[0] + 3, h[1] - 6], 13);
  s.air.pic("mine", '<path d="' + COIN + '" fill="' + LG + '" stroke="' + C.BRASSD + '" stroke-width="1.600"/><path transform="translate(8 -5)" d="' + COIN +
      '" fill="' + LG + '" stroke="' +
    C.BRASSD + '" stroke-width="1.600"/>', h[0] - 2, h[1] - 7, w(s, 0.9, 1.2, E.back), 1);
} };

/* ---------- contundō: one blow, and it bursts */
function link(x, y, r, f) {
  return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' + (f ? Sv("M-10,0H10", LINE, 8.400) + Sv("M-9,0H9", "#aeb6c0", 4.200) :
    '<ellipse rx="11" ry="7.500" fill="none" stroke="' + LINE + '" stroke-width="8.200"/><ellipse rx="11" ry="7.500" fill="none" stroke="#aeb6c0" ' +
    'stroke-width="4"/>') + "</g>";
}
/* half of a chain: its open end at (0, 0), the ring for the wrist far out */
function half(d) {
  return link(-15 * d, 0, 0, 1) + link(-28 * d, 1, 0) + link(-42 * d, 1, 0, 1) + '<g transform="translate(' + -61 * d +
  ' 2)"><circle r="12" fill="none" stroke="' + LINE +
    '" stroke-width="9.600"/><circle r="12" fill="none" stroke="#8d97a6" stroke-width="5.200"/></g>';
}
FX.crush = { pos: [-92, 92], f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.5, -0.05), hit = w(s, 0, 0.2, E.in), z = w(s, 0.18, 0.9, E.out), up = w(s, 0.75, 1.05, E.back), x, y, k, chain, c, h, fl;
  /* (people are not broken: he wins and they give up) */
  if (b && b.folk) { if (a.folk && FX.beat) { b.x = 34; FX.beat.f(s); } else if (!a.folk) { force(s); T.dread(s, b, 0.25, 1); } return; }
  chain = !b || b.o.art === "vinculum";
  x = b ? b.x : 78;
  if (b) { b.stand(s, b.x, s.in(b)); k = b.now; }
  y = b ? b.mid()[1] : GY - 44;
  if (a.folk) {
    goTo(s, a, x - (b && !chain ? Math.max(26, b.w / 2 + (b.fl === "g" ? 10 : 0)) : 40) - 34, -0.55, -0.1);
    a.p.F = mix2(mix2(FAR, [29, -72], v), [36, -42], hit);
    a.p.fr = mix(mix(20, -28, v), 96, hit);
    a.p.n = mix2(NEAR, mix2([14, -70], [24, -40], hit), v);
    a.p.lean = mix(-7 * v, 13, hit) * (1 - up);
    a.p.brow = 13 * v * (1 - up);
    a.p.mouth = up > 0.4 ? "open" : hit > 0.2 ? "shout" : v > 0.4 ? "grit" : "smile";
    if (up > 0) {
      a.p.F = mix2(a.p.F, [25, -76], up);
      a.p.n = mix2(a.p.n, [-25, -76], up);
      a.p.nb = up > 0.4 ? -1 : 1;
      a.p.fr = mix(96, 22 + 5 * Math.sin(s.L * 5), up);
      a.p.sky = hop(s.t, s.V + 0.85, 12);
      if (up > 0.6) { a.p.eyes = "happy"; }
    }
    a.p.blush = mix(0.42, 1, v);
    hold(a, "hammer", HAMMER, true, 0, 0, 0, v, v > 0.03 && !s.T ? 1 : 0);
  } else {
    force(s, "#e2a93c");
  }
  h = 2.2 * Math.sin(s.L * 2.2);
  if (chain) {
    /* the chain lies stretched on the block, then its halves fly apart */
    if (b) { b.at(b.x, y, 0.001, 0, 0); if (b.block) { b.block.style.display = s.in(b) > 0.01 ? "" : "none"; } } else { h = 0; }
    y = GY - 44;
    c = b ? s.in(b) : 1;
    s.air.pic("cl", half(1), x - 1 - 33 * z, y + 2 - 40 * z * (1 - z) + 3 * z, 0.74 * c, 1, -66 * z + h);
    s.air.pic("cr", half(-1), x + 1 + 26 * z, y + 2 - 38 * z - h, 0.74 * c, 1, -31 * z);
    s.air.pic("cm", link(0, 0, 0), x + 2 * z, y + 2 - 66 * z + h, 0.74 * c, 1, 70 * z);
    y -= 2;
  } else {
    /* a thing breaks in two along a jagged line */
    fl = "0,-130L6,-52L-6,-34L6,-16L-5,2L4,16L-2,60L";
    clip(s, "left").d.setAttribute("d", "M" + fl + "-130,60L-130,-130Z");
    clip(s, "right").d.setAttribute("d", "M" + fl + "130,60L130,-130Z");
    if (z > 0) { b.at(b.x, k[1], 0.001, 0, 0); if (b.block) { b.block.style.display = ""; } }
    c = b.z * k[2];
    s.air.pic("pl", '<g clip-path="' + clip(s, "left").ref + '">' + b.a[0] + "</g>", x - 15 * z, k[1] + (b.fl === "g" ? 1 : -6) * z + (b.fl === "g" ? 0 :
        h * z), c, z > 0 ? 1 : 0, -17 * z, s.c.front);
    s.air.pic("pr", '<g clip-path="' + clip(s, "right").ref + '">' + b.a[0] + "</g>", x + 17 * z, k[1] + (b.fl === "g" ? 1 : -8) * z - (b.fl === "g" ? 0 :
        h * z), c, z > 0 ? 1 : 0, 19 * z, s.c.front);
  }
  s.air.pic("flash", FLASH, x, y - (b && b.fl === "g" ? 14 : 2), 1.35 * w(s, 0.12, 0.3, E.back) * (1 + 0.05 * Math.sin(s.L * 9)), 1, 12 * Math.sin(s.L * 1.5));
  bits(s, "chip", w(s, 0.2, 0.3), x, y - 18, chain ? "#aeb6c0" : "#d9c9a4", 6, 96, 44);
} };

/* nothing hinders him: he walks on, right through the empty ring */
function free(s, a, b) {
  var g = u(s.t, s.V - 0.7, s.V + 1.5, G.E.sine), on = w(s, -0.8, -0.5), wd = b.folk ? b.wide : b.w, x0 = -118, x1 = Math.min(120, 200 - wd / 2), x, i, ph = 2.6 * g;
  b.x = x0;
  x = mix(x0, x1, g);
  a.x = -14;
  if (a.folk) {
    a.p.n = NEAR;
  } else {
    a.stand(s, a.x, s.in(a));
    a.unblock();
    a.at(a.x, GY - 62, 1.95 * s.in(a), 0, 1);
    /* (they walk in front of it) */
    if (a.root.parentNode !== s.c.back) { s.c.back.appendChild(a.root); }
  }
  if (b.folk) {
    b.f = 1;
    b.p.x = x;
    b.p.each = function (q, i, fig) { G.walk(q, (ph + i * 0.08 * (1 - g)) * 36 * fig.sz, on, fig.sz); };
    b.p.look = [0.9, 0];
    b.p.mouth = s.q > -0.2 ? "open" : "smile";
    if (s.q > 1.2) { b.p.eyes = "happy"; }
    b.p.blush = mix(0.42, 0.9, g);
  } else {
    b.stand(s, b.x, s.in(b));
    b.unblock();
    b.at(x, b.now[1] - 5 * Math.abs(Math.sin(ph * 6.3)) * on, b.now[2], 3 * Math.sin(ph * 6.3) * on);
  }
  /* the way he came */
  for (i = 0; i < 12; i++) {
    a = x0 + i * 19;
    s.air.pic("step" + i, STEP, a, GY + (i % 2 ? 9 : 3), 1, a < x - wd / 2 + 8 ? 0.75 : 0, 0, s.c.marks);
  }
}
var STEP = '<path d="M-6,0C-6,-2.600 -2,-2.400 1,-2.800C5,-3.200 7,-1.500 7,0C7,1.600 5,3 1,2.600C-2,2.200 -6,2.600 -6,0Z" fill="#6f4a28"/>';

/* ---------- impediō: he wants to go on and cannot */
FX.hinder = { pos: [96, 44], f: function (s) {
  var a = s.A, b = s.B, chain = !a.folk && a.o.art === "vinculum", v = w(s, -0.6, -0.1), g = w(s, 0, 0.25), tug = Math.max(0, Math.sin(s.L * 4.6)) * g, h, q,
      x, y, d, i;
  if (!b) { if (!a.folk) { force(s); } else { hands(a.p, [35, -56], [-31, -56], g); } return; }
  if (a.folk ? a.o.who[0] === "nemo" : a.o.none) { free(s, a, b); return; }
  b.x = -20;
  if (b.folk) {
    b.f = 1;
    x = chain ? 58 : a.folk ? a.x - a.wide / 2 - b.wide / 2 - 24 : (a.fl === "a" ? -34 : a.x - a.w * 0.64 - 66) - b.off(0);
    b.p.x = mix(b.x - (chain ? 6 : 44), x, v) + 4 * tug - (chain ? 0 : 3 * g);
    if (v > 0 && v < 1) { b.walk(b.p.x - b.x + 44, Math.sin(Math.PI * v)); }
    b.p.lean = (chain ? 17 : a.folk ? 8 : 13) * g + 3 * tug;
    b.p.ln = b.p.each ? b.p.ln : [-6 - 8 * g, 0, 10 * g];
    b.p.F = mix2(FAR, [37, -54], g);
    b.p.n = mix2(NEAR, chain ? [28, -46] : [25, -42], g);
    b.p.mouth = g > 0.5 ? "grit" : "smile";
    b.p.brow = -4 + 14 * g;
    b.p.look = [0.9, 0];
    b.p.blush = mix(0.42, 1, g);
    if (!a.folk && !chain && a.fl === "a") { b.p.F = mix2(FAR, [27, -70], g); b.p.lean = 19 * g; b.p.eyes = g > 0.6 ? "shut" : "open"; b.p.skew = 5 * g; }
    set(s, b);
    h = b.top();
    s.air.sweat(w(s, 0.4, 0.7), h[0], h[1] + 8);
  } else {
    /* a pair of feet or another thing that would like to move */
    b.stand(s, b.x, s.in(b));
    x = chain ? 56 : a.folk ? 28 : Math.min(28, a.x - a.w * 0.64 - b.w * 0.58 + (a.fl === "a" ? -22 : 2));
    b.at(b.now[0] + x * v + 5 * tug, b.now[1] + (chain && b.fl === "a" ? 22 : 0), b.now[2] * 1.15, 4 * tug);
    b.unblock();
  }
  if (a.folk) {
    /* they stand in the way with their arms spread */
    a.p.F = mix2(FAR, [37, -58], g);
    a.p.n = mix2(NEAR, [-37, -58], g);
    a.p.brow = 13 * g;
    a.p.mouth = g > 0.5 ? "flat" : "smile";
    a.p.lean = 4 * g;
    a.p.ln = [-6 - 6 * g, 0, 0];
    a.p.lf = [6 + 6 * g, 0, 0];
    a.p.head = 5 * Math.sin(s.L * 5) * w(s, 0.5, 0.7) * (1 - w(s, 1.8, 2.2));
    h = a.pt(42, -57);
    s.air.pic("bump", FLASH, h[0], h[1] - 1, 0.5 * w(s, 0.15, 0.4, E.back) * (1 + 0.2 * tug), 1, 0, s.c.back);
  } else if (chain) {
    /* a ball of iron on a chain at the foot */
    a.x = -66;
    a.at(a.x, GY - 30, 0.001, 0, 0);
    a.unblock();
    h = b.folk ? [b.figs[b.m - 1].q.x + (b.figs[b.m - 1].q.ln[0]) * b.figs[b.m - 1].sz, GY - 7] : [b.now[0] - b.w * 0.3, b.now[1] + b.dn * 0.5];
    x = a.x + 1.5 * tug;
    i = s.in(a);
    s.air.pic("chain", '<path fill="none" stroke="' + LINE + '" stroke-width="7.600" stroke-linecap="round"/><path fill="none" stroke="#aeb6c0" ' +
        'stroke-width="4" stroke-linecap="round" stroke-dasharray="7 6.500"/>',
      0, 0, 1, i > 0.5 ? 1 : 0, 0, s.c.front);
    y = mix(26, 5, g);
    d = "M" + n(x + 20) + "," + n(GY - 14) + "Q" + n((x + h[0]) / 2) + "," + n(GY - 10 + y) + " " + n(h[0]) + "," + n(h[1]);
    s.air.it.chain.firstChild.setAttribute("d", d);
    s.air.it.chain.lastChild.setAttribute("d", d);
    s.air.pic("ball", Ci(0, 0, 23, "#5d6675", 2.4) + '<path d="M-14,-9C-10,-17 -2,-19 4,-18" fill="none" stroke="#a9b2be" stroke-width="4" ' +
        'stroke-linecap="round"/>' + Ci(20, 4, 4.5, "#8d97a6", 2), x,
      GY - 17, 1.08 * i, 1, 5 * tug, s.c.front);
    s.air.pic("cuff", Sv("M-6,0H6", LINE, 9.500) + Sv("M-6,0H6", "#8d97a6", 5.500), h[0], h[1] - 1, i, b.folk ? 1 : 0, 0, s.c.front);
    s.air.pic("tight", Sv("M-9,-5L-15,-12M0,-7V-16M9,-5L15,-12", "#b3202a", 3.2), (x + h[0]) / 2 + 6, GY - 14, w(s, 0.3, 0.6, E.back) * (0.85 + 0.25 * tug), 1);
  } else {
    /* a storm blows in his face, a thing stands in the way */
    a.stand(s, a.x, s.in(a));
    q = a.now;
    a.at(q[0] - 14 * g + 2 * Math.sin(s.L * 5), a.fl === "a" ? mix(q[1], GY - 92, g) : q[1], q[2] * (1 + 0.28 * g), 0);
    if (a.fl === "a") {
      a.unblock();
      h = b.folk ? b.pt(30, -58) : [b.now[0] + b.w / 2 + 6, b.mid()[1]];
      d = "";
      for (i = 0; i < 4; i++) {
        y = [-26, -8, 12, 30][i];
        q = 9 * Math.sin(s.L * 5 + i * 1.8);
        x = a.now[0] - a.w * 0.5 - 8;
        d += "M" + n(x - (i % 2) * 6) + "," + n(GY - 84 + y * 0.8) + "Q" + n((x + h[0]) / 2) + "," + n(GY - 88 + y + q) + " " + n(h[0] + 8 - (i % 2 ? 6 :
            14)) + "," + n(GY - 76 + y * 1.4);
      }
      s.air.pic("blow", '<path fill="none" stroke="#fffaf0" stroke-width="6.500" stroke-linecap="round" opacity=".900"/><path fill="none" ' +
          'stroke="#5b93b5" stroke-width="3" stroke-linecap="round"/>', 0, 0, 1,
        g > 0.02 ? g : 0);
      s.air.it.blow.firstChild.setAttribute("d", d);
      s.air.it.blow.lastChild.setAttribute("d", d);
    } else {
      h = b.folk ? b.pt(38, -54) : [b.now[0] + b.w * 0.55, b.mid()[1]];
      s.air.pic("bump", FLASH, h[0] + 6, h[1], 0.7 * w(s, 0.1, 0.35, E.back) * (1 + 0.12 * tug), 1);
    }
  }
} };

/* ---------- tangō: one finger, and rings go out from the place */
function rings(s, key, on, x, y) {
  var i, v, g = s.air.get(key, function () {
    var a = [], j;
    for (j = 0; j < 3; j++) { a.push(el("circle", { fill: "none", stroke: "#b3202a", "stroke-width": 2.8 }, s.c.fx)); }
    return a;
  });
  for (i = 0; i < 3; i++) {
    v = (s.L * 0.6 + i / 3) % 1;
    g[i].setAttribute("cx", n(x));
    g[i].setAttribute("cy", n(y));
    g[i].setAttribute("r", n(7 + 20 * v));
    g[i].setAttribute("opacity", n(on * (1 - v * 0.85)));
  }
}
FX.touch = { pos: [-104, 78], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0.15, 0.5), p, z, k, y;
  if (!b) { if (!a.folk) { force(s); } else { hands(a.p, [37, -52], [-17, -30], v); } return; }
  other(s);
  if (!a.folk) { force(s); if (b.folk) { b.p.eyes = "wide"; } return; }
  z = a.figs[0].sz;
  if (b.folk) {
    b.p.look = [0.9, 0.1];
    p = b.pt(9, -46);
    if (s.q > 0.5) { b.p.eyes = s.q < 1.3 ? "wide" : "happy"; b.p.mouth = s.q < 1.3 ? "o" : "smile"; }
  } else {
    /* the point where the finger meets the thing; a tree is touched at its trunk */
    k = b.o.art === "arbor" ? 0.06 : b.fl === "a" ? 0.36 : b.o.art === "monumentum" ? 0.24 : 0.36;
    y = b.fl === "g" ? GY - (b.up > 60 ? 50 : b.up * 0.6) : b.mid()[1] + (b.fl === "a" ? 3 : 0);
    p = [b.x - b.w * k, y];
    if (b.o.art === "arbor") {
      /* (she stands before the crown of the tree) */
      if (b.root.parentNode !== s.c.back) { s.c.back.appendChild(b.root); }
      b.at(b.now[0], b.now[1], b.now[2] * 1.3);
    }
    if (b.m > 1) { p[0] = b.x - b.w / 2 + 8; }
    if (b.o.art === "nasus") {
      /* (the face looks at the one who comes, so that the finger meets the nose) */
      if (!b.turned) { b.turned = true; [].forEach.call(b.root.children, function (g) { g.setAttribute("transform", g.getAttribute("transform") +
          " scale(-1 1)"); }); }
      p = [b.x - b.w * 0.36, b.mid()[1] + 5 * b.z];
    }
  }
  goTo(s, a, p[0] - 46 * z, -0.35, 0.3);
  y = (p[1] - GY) / z;
  a.p.F = mix2(FAR, [37, clamp(y + 2, -70, -24)], v);
  a.p.fr = -90;
  a.p.lean = 5 * v;
  a.p.look = [0.9, 0.2];
  a.p.mouth = v > 0.6 ? s.q > 1.3 ? "smile" : "o" : "smile";
  a.p.browY = 3 * v;
  set(s, a);
  /* the hand with one finger out lies over what it touches */
  k = a.handF();
  p = a.figs[0].C.sk;
  s.air.pic("finger", Sv("M2,-1H14", LINE, 7.600) + '<circle r="5.300" fill="' + p + '" stroke="' + LINE + '" stroke-width="2.100"/>' + Sv("M1,-1H14", p,
      3.8), k[0], k[1], z, v > 0.4 ? 1 : 0);
  rings(s, "ring", w(s, 0.45, 0.65), k[0] + 15 * z, k[1] - z);
} };

/* ---------- carpō: from the bush into the hand */
var BUSHES = [[-27, -30], [-8, -45], [13, -46], [31, -31], [-15, -18], [18, -22], [3, -31]];
function bush() {
  return Sv("M-6,4V-12M7,4V-10", LINE, 7) + Sv("M-6,4V-12M7,4V-10", DARK, 3.4) +
    P("#6f9a45", "M-34,2C-48,-4 -50,-22 -38,-29C-40,-46 -20,-56 -8,-50C2,-60 24,-57 27,-46C42,-46 50,-30 42,-19C50,-10 42,2 32,2C20,-3 -20,-3 -34,2Z", 2.2) +
    Sv("M-30,-12q6,-6 11,-1M-20,-39q6,-6 11,-1M4,-12q6,-6 11,-1M24,-40q6,-5 10,0M28,-10q5,-5 9,0", "#4f7d35", 2.2);
}
FX.pick = { pos: [-44, 46], f: function (s) {
  var a = s.A, b = s.B, art, rose, m, i, g, h, q, bend, smell, on, x = b ? b.x : 46, take = [0.35, 0.85, 1.35], hand = 0, k, got = 0;
  if (!a.folk) { force(s); other(s); return; }
  if (b && b.folk) { other(s); }
  if (b && !b.folk && b.fl === "g") { b.stand(s, b.x, s.in(b)); }
  rose = !b || b.folk || b.fl === "g" || b.o.art === "rosa";
  art = rose ? '<g transform="scale(.82)">' + K.bloom(0, 0, 1) + "</g>" : '<g transform="scale(' + n(22 / Math.max(b.a[1], b.a[2] + b.a[3])) +
      ') translate(0 ' + n((b.a[2] - b.a[3]) / 2) + ')">' +
    b.a[0] + "</g>";
  on = b && !b.folk ? s.in(b) : 1;
  goTo(s, a, x - 74, -0.4, 0.05);
  /* down to the bush three times, then the nose goes into the flowers */
  bend = w(s, -0.1, 0.25);
  smell = w(s, 1.75, 2.15);
  take.forEach(function (t) { hand += u(s.q, t - 0.2, t) * (1 - u(s.q, t + 0.02, t + 0.26)); if (s.q > t) { got++; } });
  a.p.lean = 17 * bend - 13 * smell;
  a.p.head = 4 * bend + 5 * smell;
  a.p.look = smell > 0.3 ? [0.3, 0.7] : [0.8, 0.7];
  a.p.F = mix2(FAR, mix2([24, -36], [38, -40], hand), bend);
  a.p.F = mix2(a.p.F, [31, -44], smell);
  a.p.n = mix2(NEAR, mix2([13, -28], [15, -29], smell), bend);
  a.p.nr = 0;
  a.p.eyes = smell > 0.5 ? "happy" : "open";
  a.p.mouth = smell > 0.5 ? "smile" : hand > 0.5 ? "o" : "smile";
  a.p.blush = mix(0.42, 1, smell);
  /* the bunch in the near hand grows */
  m = got;
  hold(a, "bunch", function () {
    return [0, 1, 2].map(function (i) {
      var X0 = [0, -11, 11][i], Y0 = [-31, -23, -23][i];
      return '<g data-i="' + i + '">' + (rose ? K.stem("M" + X0 + "," + (Y0 + 6) + "Q" + X0 * 0.4 + ",-8 " + -X0 * 0.25 + ",9", C.STEM, 2.2) : "") +
          '<g transform="translate(' + X0 + " " + Y0 + ')">' + art +
        "</g></g>";
    }).reverse().join("");
  }, false, 1, 0, 0, 0.86, m ? 1 : 0);
  a.gear.bunch.forEach(function (t) { for (i = 0; i < 3; i++) { t.root.querySelector('[data-i="' + i + '"]').style.display = i < m ? "" : "none"; } });
  set(s, a);
  if (b && !b.folk && b.fl !== "g") { veil(b, x); }
  /* the bush and what is left on it */
  s.air.pic("bush", bush(), x, GY + 5, 1.12 + 0.02 * hand, 1, 0, s.c.front);
  BUSHES.forEach(function (p, i) {
    s.air.pic("bl" + i, art, x + p[0] * 1.12, GY + 5 + p[1] * 1.12, on * 0.94, i < 3 && s.q > take[i] ? 0 : 1, (i * 37) % 30 - 15, s.c.front);
  });
  h = a.handN();
  take.forEach(function (t, i) {
    var v = u(s.q, t, t + 0.24);
    s.air.pic("go" + i, art, mix(x + BUSHES[i][0] * 1.12, h[0], v), mix(GY + 5 + BUSHES[i][1] * 1.12, h[1] - 26, v) - 60 * v * (1 - v), 0.94, v > 0 && v < 1 ?
        1 : 0);
  });
  /* petals drift down */
  q = a.pt(20, -58);
  if (rose) {
    for (i = 0; i < 4; i++) {
      g = (s.L * 0.4 + i / 4) % 1;
      k = i % 2 ? [x - 6 + i * 6, GY - 44] : [q[0] + 6 + i * 4, q[1]];
      s.air.pic("petal" + i, '<path d="M-5,0C-4,-5 4,-5 5,0C3,4 -3,4 -5,0Z" fill="#f0716f" stroke="' + C.REDD + '" stroke-width="1.300"/>', k[0] +
          10 * Math.sin(g * 6 + i), k[1] + 52 * g, 1,
        w(s, 0.35, 0.5) * Math.min(1, (1 - g) * 4, g * 8), 260 * g + i * 70);
    }
  }
} };

/* ---------- suspendō: on a branch, on ribbons */
function tree() {
  return Sv("M66,96C60,60 62,30 58,-6C48,-20 26,-26 -46,-20M60,14C74,2 82,-6 88,-20", LINE, 17) + Sv("M66,96C60,60 62,30 58,-6C48,-20 26,-26 " +
  "-46,-20M60,14C74,2 82,-6 88,-20", "#8a5a34", 12) +
    Sv("M64,80C60,56 62,40 60,20M46,-14C34,-20 20,-21 2,-21", DARK, 1.8) +
    P("#7fa650", "M24,-20C6,-20 2,-40 20,-44C22,-62 52,-66 60,-54C74,-64 98,-54 96,-38C110,-30 104,-12 90,-12C82,-6 68,-8 62,-14C52,-8 32,-10 24,-20Z", 2.3) +
    Sv("M34,-36q6,-6 11,-1M58,-42q6,-6 11,-1M76,-26q6,-6 11,-1", "#4f7d35", 2.2) + K.leaf(-50, -26, 200, 1.1) + K.leaf(-38, -29, -60, 0.9) + K.leaf(-12, -30,
        -50, 1);
}
FX.hang = { pos: [-76, 44], f: function (s) {
  var a = s.A, b = s.B, item = b && !b.folk, m = item ? Math.min(3, b.m) : 1, art = item ? b.a : X.donum, i, v, z, t, h, q, k, x0, y0, sw, X0 = 56,
      Y0 = GY - 88, up, X1, on;
  if (!a.folk) { force(s); other(s); return; }
  if (b && b.folk) { other(s); }
  /* "in arbore": this is the tree, no second one stands there */
  t = s.at && s.at.a && s.at.o.art === "arbor" ? s.at : null;
  if (t) { t.at(X0 + 62, GY, 1, 0, 0); }
  s.air.pic("tree", tree(), X0, Y0, t ? s.in(t) : 1, 1, 0, s.c.back);
  /* the places on the branch: the last one is nearest to him */
  k = Math.min(1, 38 / art[1], 40 / (art[2] + art[3]));
  on = item ? s.in(b) : 1;
  z = a.figs[0].sz;
  X1 = X0 - 30;
  goTo(s, a, X1 - 33 * z, -0.4, 0.05);
  up = 0;
  for (i = 0; i < m; i++) {
    t = i * 0.62;
    v = u(s.q, t, t + 0.42);
    up = Math.max(up, Math.min(v, i === m - 1 ? 1 : 1 - u(s.q, t + 0.5, t + 0.62)));
  }
  tiptoe(a.p, up);
  a.p.F = mix2([26, -44], [31, -71], up);
  a.p.n = mix2([12, -38], [16, -46], up);
  a.p.look = [0.8, -0.9 * up];
  a.p.head = -7 * up;
  a.p.mouth = s.q > 0.5 + (m - 1) * 0.62 ? "open" : "smile";
  if (s.q > 1 + (m - 1) * 0.5) { a.p.eyes = "happy"; }
  set(s, a);
  h = a.handF();
  for (i = 0; i < m; i++) {
    t = i * 0.62;
    v = u(s.q, t, t + 0.42);
    x0 = X1 + (m - 1 - i) * 39;
    y0 = Y0 - 20;
    sw = (7 * Math.sin(s.L * 2 + i * 1.4) + 20 * Math.sin((s.q - t - 0.42) * 7) * Math.max(0, 1 - (s.q - t - 0.42) / 1.6) * (v >= 1 ? 1 : 0)) * v;
    q = i === m - 1 ? 36 : 27 + (i % 2) * 6;
    /* ribbon, bow and gift, all from one point on the branch; before that they are in the hands */
    s.air.pic("rib" + i, '<path fill="none" stroke="' + C.REDD + '" stroke-width="4.600" stroke-linecap="round" d="M0,0V' + q +
        '"/><path fill="none" stroke="#e2584f" stroke-width="2.400" stroke-linecap="round" d="M0,0V' + q +
      '"/><path d="M0,-1C-9,-9 -14,-2 -9,2C-6,4 -2,2 0,0C2,2 6,4 9,2C14,-2 9,-9 0,-1Z" fill="#e2584f" stroke="' + C.REDD +
          '" stroke-width="1.500"/><g transform="translate(0 ' + n(q - 2 + art[2] * k) + ") scale(" + n(k) + ')">' + art[0] +
      "</g>", mix(h[0] + (i ? 4 : 0) - 2, x0, v), mix(h[1] - q * 0.6, y0, v), on * (v > 0 || i === 0 || s.q > t - 0.2 ? 1 : 0), 1, sw, s.c.front);
  }
  if (item) { veil(b, X1 + (m - 1) * 20); }
  shine(s, "hung", w(s, 0.6 + (m - 1) * 0.6, 0.9 + (m - 1) * 0.6, E.back), [[X1 - 14, Y0 + 58, 1], [X1 + (m - 1) * 39 + 26, Y0 + 40, 1.3], [X1 +
      (m - 1) * 20 + 4, Y0 + 72, 1.1]]);
} };

/* ---------- ōrnō: garlands of roses, bit by bit */
function garland(W, H) {
  /* W: half the width, H: how high it hangs; every bit is a group of its own, from left to right */
  var i, m = Math.max(14, Math.round(W / 3.4)), x, y, t, h = "", sag = Math.min(15, H * 0.24), k = W > 46 ? 3 : 2, d = 0;
  function at(t) { return [-W + 2 * W * t, -H + sag * Math.abs(Math.sin(Math.PI * k * t))]; }
  for (i = 0; i <= m; i++) {
    t = i / m;
    x = at(t);
    y = at(Math.min(1, t + 0.02));
    d = Math.atan2(y[1] - x[1], y[0] - x[0]) * 180 / Math.PI;
    h += '<g data-g="1">' + K.leaf(n(x[0]), n(x[1] - 2), n(d - 32 + (i % 2) * 8), 0.85) + K.leaf(n(x[0]), n(x[1] + 2), n(d + 34), 0.85) + "</g>";
  }
  for (i = 0; i <= 2 * k; i++) {
    t = i / (2 * k);
    x = at(t);
    h += '<g data-t="' + n(t) + '">' + K.bloom(n(x[0]), n(x[1]), i % 2 ? 0.52 : 0.68) + "</g>";
  }
  return h;
}
FX.deck = { pos: [-108, 58], f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.05, 0.25), g = u(s.q, 0.2, 1.7, E.lin), W, H, q, e, L1, L2, z, done = w(s, 1.8, 2.1), h, k;
  if (!a.folk) { force(s, C.GOLD); other(s); return; }
  if (!b) { b = s.nob || (s.nob = new T.Item(s.c.back, X.porta ? { art: "porta", flag: "g", num: 1, adj: [] } : { art: "casa", flag: "g", num: 1, adj: [] },
      1.12)); b.x = 58; }
  if (b.folk) {
    /* people get a wreath of roses */
    goTo(s, a, b.x - b.wide / 2 - 44, -0.3, 0.2);
    tiptoe(a.p, v * (1 - done));
    a.p.F = mix2(FAR, [32, -76], v);
    a.p.mouth = s.q > 1 ? "open" : "smile";
    if (!b.roses) {
      b.roses = b.figs.map(function (f) {
        return new K.Thing("", f.top, K.leaf(-25, -82, -60, 1) + K.leaf(-10, -95, -14, 1) + K.leaf(10, -95, 14, 1) + K.leaf(25, -82, 60, 1) + K.bloom(-19,
        -89, 0.6) + K.bloom(0, -95, 0.72) + K.bloom(19, -89, 0.6));
      });
    }
    b.roses.forEach(function (r, i) { q = w(s, 0.45 + i * 0.25, 0.75 + i * 0.25); r.at(0, -24 * (1 - q), 0, 1, q > 0.02 ? Math.min(1, q * 3) : 0); });
    if (s.q > 1) { happy(b.p, 1); }
    shine(s, "deck", w(s, 1.1, 1.4, E.back), [[b.x - b.wide / 2 - 8, GY - 118, 1.1], [b.x + b.wide / 2 + 8, GY - 112, 1.3]]);
    return;
  }
  /* the building a little larger, and behind them */
  z = b.fl === "g" ? clamp(118 / b.w, 1, 1.5) : 1.5;
  z = Math.min(z, 118 / b.up);
  b.stand(s, b.x, s.in(b));
  b.at(b.now[0], b.now[1], b.now[2] * z);
  W = b.w * z / 2;
  k = b.o.art === "porta" ? 0.84 : b.o.art === "forum" || b.o.art === "aedificium" ? 0.62 : 0.7;
  H = b.fl === "g" ? b.up * z * k : (b.up - b.dn) * z / 2 + b.up * z * 0.55;
  z = a.figs[0].sz;
  goTo(s, a, b.x - W * 0.86 - 32 * z, -0.45, 0.1);
  q = b.now;
  e = s.air.pic("garland", garland(W * 0.9 / 1.15, H / 1.15), q[0], q[1], 1.15 * (b.fl === "g" || g > 0 ? 1 : 0), g > 0.005 ? 1 : 0);
  L1 = e.querySelectorAll("[data-g]");
  L2 = e.querySelectorAll("[data-t]");
  [].forEach.call(L1, function (c, i) { c.style.display = i / L1.length < g ? "" : "none"; });
  [].forEach.call(L2, function (c) { c.style.display = +c.getAttribute("data-t") <= g + 0.001 ? "" : "none"; });
  /* tiptoe, the garland's end in the hands */
  tiptoe(a.p, v);
  h = clamp((q[1] - H - GY + 5) / z, -86, -46);
  a.p.F = mix2(FAR, [32, h], v);
  a.p.n = mix2(NEAR, [17, Math.max(h + 8, -49)], v);
  a.p.look = [0.9, -0.7 * v];
  a.p.head = -6 * v;
  a.p.mouth = s.q > 1.5 ? "open" : "smile";
  if (s.q > 1.7) { a.p.eyes = "happy"; }
  a.p.blush = mix(0.42, 0.9, v);
  set(s, a);
  grip(s, "g1", a, 0, false, v > 0.7);
  grip(s, "g2", a, 0, true, v > 0.7);
  k = b.top()[1];
  shine(s, "deck", done, [[q[0] - W * 0.45, k - 9, 1.2], [q[0] + W * 0.2, k - 12, 1.5], [q[0] + W * 0.86, k - 6, 1.3], [q[0] + W + 10, GY - 50, 1.1]]);
} };

/* ---------- lībō: wine for a god, onto the altar */
var ALTAR = P(STONE, "M-20,0V-34H20V0Z", 2.1) + P("#f6ecd2", "M-26,0V-7H26V0ZM-26,-34V-42H26V-34Z", 2.1) + Sv("M-12,-27C-6,-14 6,-14 12,-27", "#7fa650", 4) +
    Sv("M-12,-27C-6,-14 6,-14 12,-27", "#4f7d35", 1.4) + Ci(-12, -27, 2.6, ROSE, 1.2) +
    Ci(12, -27, 2.6, ROSE, 1.2) + Ci(0, -17, 2.6, ROSE, 1.2),
  DISH = function (c) {
    return P(C.BRASS, "M-17,-3C-14,9 14,9 17,-3Z", 2) + '<ellipse cy="-3" rx="17" ry="5" fill="' + c + '" stroke="' + LINE + '" stroke-width="2"/>' +
    Sv("M-9,3Q0,6 9,3", "#fff3c4", 1.7, 0.8);
  };
FX.pour = { pos: [-74, 44], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, -0.2, 0.2), g = w(s, 0.2, 0.5), x, z, h, q, col, jug, i, fl;
  if (!a.folk) { force(s); other(s); if (d) { glad(s, d, 0.8, 1.1); } return; }
  if (b && b.folk) { other(s); }
  x = d ? 2 : 38;
  z = a.figs[0].sz;
  jug = b && !b.folk && b.fl === "h" && b.o.art !== "vinum";
  col = b && !b.folk && b.o.art === "aqua" ? "#8cc3d6" : "#a5303a";
  goTo(s, a, x - 59 * z, -0.5, -0.05);
  s.air.pic("altar", ALTAR, x, GY + 6, 0.98, 1, 0, s.c.back);
  /* the flame leaps when the wine falls into it */
  fl = 0.56 + 0.05 * Math.sin(s.L * 11) + 0.1 * g;
  s.air.pic("fire", X.ignis[0], x + 2, GY - 35 - 25 * fl, fl, 1, 2 * Math.sin(s.L * 7), s.c.back);
  a.p.F = mix2(FAR, [37, -65], v);
  a.p.fr = mix(0, 0, v);
  a.p.n = mix2(NEAR, [12, -43], v);
  a.p.lean = 4 * v;
  a.p.head = 4 * g;
  a.p.look = [0.8, 0.6];
  a.p.eyes = g > 0.5 && s.q > 1.2 ? "shut" : "open";
  a.p.mouth = "smile";
  a.p.browY = 2 * v;
  /* the jug hangs in the other hand */
  if (jug) { a.p.n = [-22, -25]; }
  hold(a, "dish", DISH(col), true, 6, -3, 27 * g, 1.15, 1);
  set(s, a);
  h = a.handF();
  q = [h[0] + 22 * z, h[1] + 5 * z];
  if (jug) {
    h = a.handN();
    b.unblock();
    b.at(h[0], h[1] + (b.o.art === "aqua" ? 0 : 6), 0.8 * s.in(b), 3 * Math.sin(s.L * 1.5));
  } else if (b && !b.folk) {
    if (b.fl === "g") { b.stand(s, b.x, s.in(b)); } else { veil(b, x); }
  }
  s.air.pic("wine", '<path fill="none" stroke="' + LINE + '" stroke-width="7.600" stroke-linecap="round"/><path fill="none" stroke="' + col +
      '" stroke-width="4.600" stroke-linecap="round"/>', 0, 0, 1, g > 0.4 ? 1 : 0);
  i = "M" + n(q[0]) + "," + n(q[1]) + "Q" + n(q[0] + 7) + "," + n(q[1] + 4) + " " + n(q[0] + 7 + Math.sin(s.L * 9)) + "," + n(mix(q[1] + 6, GY - 38,
      clamp((s.q - 0.3) * 4, 0, 1)));
  s.air.it.wine.firstChild.setAttribute("d", i);
  s.air.it.wine.lastChild.setAttribute("d", i);
  bits(s, "drip", w(s, 0.55, 0.7), q[0] + 6, GY - 40, col, 4, 40, 18);
  /* smoke goes up to the god */
  for (i = 0; i < 3; i++) {
    h = (s.L * 0.35 + i / 3) % 1;
    s.air.pic("smoke" + i, '<circle r="9" fill="#fffaf0" stroke="#cbb894" stroke-width="1.500"/>', x + 15 + 26 * h + 5 * Math.sin(h * 7 + i),
        GY - 66 - 46 * h, 0.5 + 0.8 * h, w(s, 0.5, 0.8) * Math.min(0.85, (1 - h) * 2, h * 5), 0, s.c.back);
  }
  if (d) {
    if (d.folk) {
      d.p.F = mix2(FAR, [31, -58], w(s, 0.7, 1.1));
      d.p.n = mix2(NEAR, [-15, -38], w(s, 0.7, 1.1));
      if (s.q > 0.9) { d.p.eyes = "happy"; d.p.mouth = "smile"; }
      q = [d.x, d.top()[1]];
      h = d.wide / 2;
    } else {
      d.stand(s, d.x, s.in(d));
      q = [d.x, d.top()[1]];
      h = d.w / 2;
    }
    shine(s, "god", w(s, 0.9, 1.3, E.back), [[q[0] - h - 4, q[1] + 6, 1.1], [q[0], q[1] - 10, 1.5], [q[0] + h + 4, q[1] + 8, 1.1]]);
  }
} };

/* ---------- fatīgō: it hangs on him until he falls asleep on his feet */
var ZED = '<path d="M-5,-6H5L-5,6H5" fill="none" stroke="#5b3a1e" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>';
FX.tire = { pos: [-60, 82], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.45), g = w(s, 0.35, 0.9), sway = Math.sin(s.L * 1.5) * g, i, h, q, k, z, wp;
  if (!b || !b.folk) { if (!a.folk) { force(s); } else { a.p.lean = 6 * v; } other(s); return; }
  z = b.figs[0].sz;
  b.f = 1;
  b.x = Math.min(82, 112 - b.wide / 2);
  /* he wipes his brow once, then he only leans on the hoe */
  wp = w(s, 0.6, 0.8) * (1 - w(s, 1.5, 1.8));
  b.p.lean = 13 * g + 3.5 * sway;
  b.p.head = 9 * g + 4 * sway;
  b.p.hy = 2.5 * g;
  b.p.bob = -3 * g;
  b.p.F = mix2(FAR, [30, -43], w(s, -0.4, -0.1));
  b.p.fr = -13 * g - 3.5 * sway;
  b.p.n = mix2(NEAR, [20, -48], g);
  if (wp > 0) { wipe(b.p, wp, s.L); }
  b.p.eyes = s.q > 1.6 ? "shut" : "open";
  b.p.blink = 0.62 * g;
  b.p.brow = -11 * g;
  b.p.mouth = s.q > 1.7 ? "o" : g > 0.4 ? "wobble" : "smile";
  b.p.look = [0.4, 0.8 * g];
  b.p.blush = mix(0.42, 0.7, g);
  gear(b, "hoe", K.THING.hoe, true).forEach(function (t) { t.at(1, -9, 180, 1, 1); });
  set(s, b);
  h = b.top();
  if (a.folk) {
    /* somebody talks and talks */
    a.p.F = mix2(FAR, [33, -56 + 6 * Math.sin(s.L * 6)], v);
    a.p.n = mix2(NEAR, [19, -48 - 5 * Math.sin(s.L * 6)], v);
    a.p.mouth = v > 0.4 ? (Math.sin(s.L * 9) > 0 ? "open" : "shout") : "smile";
    q = a.pt(30, -62);
    s.air.waves("talk", v, q[0], q[1], 1);
  } else {
    /* the thing sits on his back and presses */
    a.unblock();
    k = clamp(70 / a.w, 0.7, 1.3);
    q = [b.p.x == null ? b.x : b.p.x, 0];
    q = [b.x + b.off(b.m - 1) - 32 * z + 2.5 * sway, GY - 55 * z - a.dn * k + 3 * Math.abs(Math.sin(s.L * 3)) * v];
    i = s.in(a);
    if (v < 0.01) { a.stand(s, a.x, i); } else {
      a.at(mix(a.x, q[0], v), mix(a.fl === "a" ? GY - 66 : GY - 34 - a.dn, q[1], v) - 90 * v * (1 - v), mix(1, k, v) * i, -8 * v + 2 * sway);
    }
    s.air.pic("weigh", Sv("M-15,-9V3M0,-14V2M15,-9V3", "#7b181d", 3.2), q[0], a.top()[1] - 5 + 2 * Math.sin(s.L * 5), w(s, 0.4, 0.65), 1);
  }
  s.air.sweat(g * (1 - w(s, 1.7, 2)), h[0], h[1] + 10);
  for (i = 0; i < 3; i++) {
    q = (s.L * 0.32 + i / 3) % 1;
    s.air.pic("zed" + i, ZED, Math.min(h[0] + 28, 134) + 28 * q, h[1] + 12 - 40 * q, 0.7 + 0.8 * q, w(s, 1.7, 2) * Math.min(1, q * 5, (1 - q) * 3), -8);
  }
} };

/* ---------- recognōscō: who is that? ... oh, it is he! */
var BANG = P(RED, "M-5,-22H5L3,-4H-3Z", 2.2) + '<circle cy="4.500" r="4.200" fill="' + RED + '" stroke="' + LINE + '" stroke-width="2"/>';
FX.recognize = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.5, -0.15), g = w(s, 0.55, 0.72, E.back), h, th;
  if (s.inner && a.folk) { a.x = Math.max(a.x, -136 - a.off(a.m - 1)); }
  other(s);
  if (!a.folk) { force(s); return; }
  th = v * (1 - w(s, 0.5, 0.62));
  a.p.F = mix2(mix2(FAR, [16, -33], v), [38, -53], g);
  a.p.n = mix2(mix2(NEAR, [8, -48], v), [-22, -46], g);
  a.p.head = 10 * th - 4 * g;
  a.p.lean = 5 * th + 3 * g;
  a.p.look = [0.9, 0.1];
  a.p.brow = 9 * th;
  a.p.browY = 5 * g;
  a.p.eyes = s.q > 0.55 ? "wide" : "open";
  a.p.blink = 0.42 * th;
  a.p.mouth = s.q > 0.55 ? "open" : th > 0.3 ? "flat" : "smile";
  a.p.sky = hop(s.t, s.V + 0.55, 12, 0.4);
  a.p.blush = mix(0.42, 1, g);
  set(s, a);
  /* (in a cloud its sign is at that corner: then in front of him) */
  h = s.inner ? a.pt(38, -92) : a.pt(-26, -92, a.m - 1);
  s.air.pic("bang", BANG, Math.max(h[0] - 9, s.inner ? -158 : -204), Math.max(72, h[1] + 4), 1.25 * g * (1 + 0.07 * Math.sin(s.L * 6)), 1, -14);
  h = a.pt(14, -80);
  s.air.pic("hm", '<text y="8" text-anchor="middle" font-size="30" font-weight="800" font-style="italic" fill="#b3202a" stroke="#fffaf0" ' +
      'stroke-width="4" paint-order="stroke" font-family="Georgia,serif">?</text>',
    h[0] + 28, h[1] - 14 + 2 * Math.sin(s.L * 3), th, 1);
  if (b && b.folk) {
    if (s.q > 1) { happy(b.p, 1); b.p.F = mix2(FAR, [22, -77 + 4 * Math.sin(s.L * 9)], w(s, 1, 1.3)); }
  }
  if (b && !s.inner) {
    h = a.top();
    s.air.think("known", w(s, 0.75, 1.1, E.back), h[0] + (a.m > 1 ? 14 : 18), h[1] + 2, a.f, pic(b), '<g transform="translate(37 21) scale(1.150)">' +
        SIGN.salvus + "</g>");
  }
} };

/* ---------- queror: a black tangle comes out of his mouth */
var TANGLE = "M-22,4C-26,-14 -4,-20 6,-10C18,2 2,16 -10,10C-22,3 -12,-14 4,-13C22,-12 26,6 12,12C-2,18 -20,8 -14,-3C-8,-13 12,-8 12,2C12,10 0,12 " +
    "-4,5C-8,-3 6,-7 9,1M12,12C20,14 26,8 24,2",
  SMALLBOLT = '<path d="M3,-10L-6,2H-1L-4,11L7,-2H1L5,-10Z" fill="' + LG + '" stroke="' + LINE + '" stroke-width="1.700" stroke-linejoin="round"/>';
FX.complain = { pos: [-72, 54], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, 0.15, 0.5, E.back), W = b ? 62 : 44, H = 35, cx, cy, h, e, q, p, sh = Math.sin(s.L * 9);
  if (!a.folk) { force(s, C.REDD); other(s); return; }
  if (b) { if (b.folk) { b.show(0); } else { b.at(0, 0, 0.001, 0, 0); b.unblock(); } }
  /* the hands thrown up, again and again */
  q = 0.5 + 0.5 * Math.sin(s.L * 5);
  a.p.F = mix2(FAR, [35, -62 - 5 * q], v);
  a.p.fb = 1;
  a.p.n = mix2(NEAR, [-34, -62 - 5 * q], v);
  a.p.nb = v > 0.4 ? -1 : 1;
  a.p.brow = 15 * v;
  a.p.mouth = v > 0.4 ? (sh > -0.4 ? "shout" : "open") : "smile";
  a.p.lean = 3 * v;
  a.p.head = 3 * Math.sin(s.L * 5) * v;
  a.p.look = [0.6, -0.5];
  a.p.blush = mix(0.42, 1, v);
  set(s, a);
  h = a.pt(26, -62);
  cx = Math.min(166 - W, h[0] + W + 20);
  cy = 99;
  e = s.air.get("gripe", function () {
    var o = K.grp(s.c.fx, P("#fffaf0", "M" + (-W + 14) + "," + -H + "H" + (W - 14) + "Q" + W + "," + -H + " " + W + "," + (-H + 14) + "V" + (H - 14) + "Q" +
        W + "," + H + " " + (W - 14) + "," + H + "H" + (-W + 32) +
      "L" + (-W - 6) + "," + (H + 20) + "L" + (-W + 12) + "," + H + "Q" + -W + "," + (H - 2) + " " + -W + "," + (H - 14) + "V" + (-H + 14) + "Q" + -W + "," +
          -H + " " + (-W + 14) + "," + -H + "Z", 2.4) +
      '<g data-k="1">' + Sv(TANGLE, "#3a2a26", 3.6) + "</g>" + (b ? '<g data-k="2"></g>' : ""));
    if (b) {
      p = pic(b);
      q = Math.min(52 / p[1], 54 / (p[2] + p[3]));
      o.querySelector('[data-k="2"]').innerHTML = '<g transform="translate(26 ' + n((p[2] - p[3]) / 2 * q) + ") scale(" + n(q) + ')">' + p[0] + "</g>";
    }
    return o;
  });
  e.style.display = g > 0.01 ? "" : "none";
  e.setAttribute("transform", "translate(" + n(cx) + " " + n(cy) + ") scale(" + n(Math.max(0.001, g)) + ")");
  e.querySelector('[data-k="1"]').setAttribute("transform", "translate(" + (b ? -29 : 0) + " 1) rotate(" + n(5 * sh) + ") scale(" + n(1.05 + 0.05 * sh) + ")");
  if (b) { b.now = [cx + 18, cy, 1]; b.x = cx + 18; }
  if (s.inner) { s.span = [a.x - a.wide / 2 - 18, Math.min(170, cx + W + 22), 154]; }
  /* small thunder round the bubble */
  [[W + 11, -6, 1.2], [W * 0.62, -H - 12, 1.2], [W * 0.5, H + 14, 1.1]].forEach(function (p, i) {
    if (cx + p[0] > 166) { p = [0, H + 13, 1.1]; }
    s.air.pic("bolt" + i, SMALLBOLT, cx + p[0], Math.max(48, cy + p[1]), p[2] * w(s, 0.45 + i * 0.12, 0.7 + i * 0.12, E.back) * (1 + 0.12 * Math.sin(s.L * 8 +
        i * 2)), 1, i * 12 - 12);
  });
} };

/* ---------- dēcernō: hands up, and the seal comes down */
var SEAL = '<path d="M-9,8L-13,27L-6,22L-1,28L1,9ZM9,8L13,27L6,22L1,28L-1,9Z" fill="' + RED + '" stroke="' + LINE +
    '" stroke-width="1.900" stroke-linejoin="round"/><path d="M0,-14C5,-15 7,-11 11,-9C15,-6 13,-2 15,2C15,7 11,8 8,12C4,14 1,13 -3,14C-8,14 -10,10 ' +
    '-13,7C-16,2 -13,-1 -14,-5C-12,-10 -8,-10 -5,-13C-3,-14 -2,-14 0,-14Z" fill="' + RED +
    '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/><path d="' + K.star(0, 0, 8, 3.4) + '" fill="#e2584f" stroke="' + C.REDD +
        '" stroke-width="1.300" stroke-linejoin="round"/>',
  STAMP = P(WOOD, "M-5,-8V-24C-13,-28 -11,-42 0,-42C11,-42 13,-28 5,-24V-8Z", 2) + P(C.BRASS, "M-14,0V-9H14V0Z", 2);
/* an open hand */
var PALM = function (f) {
  var d = "M-3.800,-3V-9.500M-.9,-4V-12.500M2.100,-4V-12M4.800,-2V-8.500M4,2L8.500,-2";
  return Sv(d, LINE, 6) + '<circle r="5.300" fill="' + f.C.sk + '" stroke="' + LINE + '" stroke-width="2.100"/>' + Sv(d, f.C.sk, 2.9);
};
FX.decide = { pos: [0, 44], set: "forum", f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), un = w(s, 0.2, 0.75), down = w(s, 1.15, 1.4, E.in), away = w(s, 1.6, 2), m = a.folk ? a.m : 1, x, y, W = 38, H, p,
      q, e, i, sp;
  if (!a.folk) { force(s); other(s); return; }
  if (b) { if (b.folk) { b.show(0); } else { b.at(0, 0, 0.001, 0, 0); b.unblock(); } }
  /* one alone stands left of the scroll, many stand on both sides of it */
  x = m > 1 ? m === 3 ? 26 : 0 : 40;
  sp = m === 2 ? 68 : m === 3 ? 63 : 66;
  a.p.each = function (q, i) {
    var left = m === 1 ? true : m === 2 ? i === 1 : m === 3 ? i > 0 : i > 1, far, to;
    /* where he stands: left of the scroll or right of it (i = 0 and 1 are nearest) */
    far = m === 3 ? (i === 2 ? 56 : 0) : m > 3 ? (i % 2) * 38 : 0;
    to = left ? x - W - sp + 28 - far : x + W + sp - 28 + far;
    q.ddx = to - a.x - a.off(i);
    q.f = left ? 1 : -1;
    q.sky = 3 * Math.abs(Math.sin(s.L * 3 + i)) * w(s, 1.5, 1.7);
    if (m === 3 ? i === 1 : m > 3 && !(i % 2)) { q.n = mix2(NEAR, [-13, -31], v); q.nr = null; }
  };
  /* (the outer hand, so that everybody sees it) */
  a.p.n = mix2(NEAR, [-37, -67 + 2 * Math.sin(s.L * 4)], v);
  a.p.nb = v > 0.4 ? -1 : 1;
  a.p.nr = -10 + 4 * Math.sin(s.L * 4);
  hold(a, "palm", PALM, false, 0, 0, 0, 1, v > 0.6 ? 1 : 0);
  /* (somebody stands behind this one: his raised hand would lie on that face) */
  gear(a, "palm", PALM, false).forEach(function (g, i) { if (m === 3 ? i === 1 : m > 3 && !(i % 2)) { g.root.style.display = "none"; } });
  a.p.F = mix2(FAR, [14, -40], v);
  a.p.mouth = s.q > 1.4 ? "open" : v > 0.5 ? "flat" : "smile";
  a.p.brow = 5 * v * (1 - w(s, 1.4, 1.6));
  if (s.q > 1.6) { a.p.eyes = "happy"; }
  a.p.look = [0.8, -0.1];
  set(s, a);
  /* the scroll unrolls, what was decided is on it */
  y = 66;
  H = mix(12, 96, un);
  e = s.air.get("decree", function () {
    var o = K.grp(s.c.front, '<path data-s="1" fill="#f9eecd" stroke="' + LINE + '" stroke-width="2.200" stroke-linejoin="round"/><g data-s="2"></g><g ' +
        'data-s="3">' + R(-W - 8, -6, 2 * W + 16, 11, C.BRASS, 5, 2) + '</g><g data-s="4">' +
      R(-W - 8, -5, 2 * W + 16, 11, C.BRASS, 5, 2) + "</g>"), z = pic(b), h = "", i, k;
    if (z) {
      k = Math.min(48 / z[1], 34 / (z[2] + z[3]));
      h = '<g transform="translate(0 ' + n(27 + (z[2] - z[3]) / 2 * k) + ") scale(" + n(k) + ')">' + z[0] + "</g>";
    }
    for (i = z ? 0 : -3; i < 2; i++) { h += Sv("M" + (-W + 10) + "," + (56 + i * 9) + "H" + (i === 1 ? 2 : W - 10), "#8a6a44", 2.6); }
    o.querySelector('[data-s="2"]').innerHTML = h;
    return o;
  });
  i = w(s, -0.1, 0.15, E.back);
  e.style.display = i > 0.01 ? "" : "none";
  e.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + n(Math.max(0.001, i)) + ")");
  e.querySelector('[data-s="1"]').setAttribute("d", "M" + -W + ",0V" + n(H) + "H" + W + "V0Z");
  e.querySelector('[data-s="2"]').setAttribute("opacity", n(w(s, 0.6, 0.85)));
  e.querySelector('[data-s="4"]').setAttribute("transform", "translate(0 " + n(H) + ")");
  if (b) { b.now = [x, y + 40, 1]; b.x = x; }
  /* "hoc": the hand points at the decree from below, as soon as something stands on it (beside it are the faces) */
  p = b ? (s.signs || []).filter(function (g) { return g.e === b && g.hand; })[0] : null;
  if (p) {
    b.now[2] = 0.04;
    s.air.pic("hoc", p.g.innerHTML, x, y + H + 25 + 3 * Math.abs(Math.sin(s.L * 3)), 0.82 * w(s, 0.55, 0.85, E.back), 1, -90, s.c.front);
  }
  /* the stamp, and the red seal it leaves */
  p = [x + 17, y + 80];
  s.air.pic("stamp", STAMP, p[0] + 26 * away, p[1] - 44 * (1 - down) - 46 * away, 1.05 * w(s, 0.85, 1.05, E.back), 1 - away, 14 * away);
  s.air.pic("seal", SEAL, p[0], p[1] - 2, 1.05 * (s.q > 1.42 ? 1 + 0.3 * (1 - w(s, 1.42, 1.62)) : 0), 1, -6, s.c.front);
  q = w(s, 1.42, 1.7, E.back);
  s.air.pic("thud", Sv("M-20,-9L-28,-14M20,-9L28,-14M-22,6H-31M22,6H31M0,-19V-28", "#b3202a", 3.2), p[0], p[1], q, s.q > 1.42 ? 1 - 0.25 * w(s, 2, 2.6) : 0);
} };

/* ---------- oppugnō: storm, or a ram */
function waves(x0, x1, y, L, up, low) {
  var d = "M" + n(x0) + "," + low + "V" + n(y), x, i = 0;
  for (x = x0; x < x1 - 4; x += 22, i++) { d += "q5.500," + n(-up - 4 * Math.sin(L * 3 + i * 1.7)) + " 11,0t11,0"; }
  return d + "V" + low + "Z";
}
var RAM = Sv("M-92,0H34", LINE, 19) + Sv("M-92,0H34", "#a8713c", 14.500) + Sv("M-88,-3H20M-70,4H0", "#c79a5e", 2) + Sv("M-62,-8V8M-14,-8V8", DARK, 4) +
    P("#c79a5e", "M30,-12C42,-16 56,-9 58,2C56,12 44,15 34,12C30,6 29,-6 30,-12Z", 2.2) + Sv("M36,-9C24,-18 14,-6 22,2C28,6 34,1 31,-3", LINE, 6.4) +
    Sv("M36,-9C24,-18 14,-6 22,2C28,6 34,1 31,-3", "#fff3d6", 3) + Ci(46, -4, 2, LINE, 0),
  HULL = P(WOOD, "M-44,-14C-47,-24 -43,-29 -37,-29C-37,-20 -32,-16 -26,-15H34C40,-17 42,-20 46,-25C48,-9 38,4 26,6H-26C-36,5 -42,-3 -44,-14Z") +
      Sv("M-41,-6H43", DARK, 1.8, 0.8),
  SHIELD = function () { return '<g transform="scale(.62)">' + X.virtus[0] + "</g>"; };
FX.attack = { pos: [-112, 84], f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.05, 0.3), ship = b && b.o.art === "navis", ph = (s.tt - s.V) * 1.5 % 1, hit, i, h, q, x, y, d, z, r, k, W;
  if (s.tt < s.V) { ph = 0; }
  /* 0 drawn back, 1 at the wall; a hard blow and slowly back again */
  hit = ph < 0.62 ? 1 - E.io(ph / 0.62) : E.in((ph - 0.62) / 0.38);
  if (s.q < 0.3) { hit = 0.6 * w(s, 0, 0.3, E.in); }
  if (!b) { if (!a.folk) { force(s, RED); } else { hands(a.p, [30, -70], [14, -44], v); a.p.mouth = v > 0.4 ? "shout" : "smile"; a.p.brow = 14 * v; } return; }
  other(s);
  if (!b.folk && b.fl === "g") {
    z = clamp(122 / b.w, 1, 1.3);
    if (ship) {
      r = (9 * Math.sin(s.L * 2.4) + 3 * Math.sin(s.L * 5.3)) * v;
      b.at(b.x + 4 * Math.sin(s.L * 2.1) * v, GY - 1 + 5 * Math.sin(s.L * 2.4 + 1) * v, b.now[2] * z, (a.folk ? 0 : 7 * v) + r);
      /* the sea before everything; whoever attacks a ship comes in a boat */
      k = s.inner ? 165 : 330;
      y = s.inner ? 205 : 262;
      s.air.pic("sea", '<path fill="#74b3c4" stroke="#3f7f9e" stroke-width="2"/>', 0, 0, 1, 1, 0, s.c.front).firstChild.setAttribute("d", waves(-k, k, GY - 5,
          s.L, 4 + 8 * v, y));
      s.air.pic("sea2", '<path fill="#5d9fb5" stroke="#3f7f9e" stroke-width="2"/>', 0, 0, 1, 1, 0, s.c.front).firstChild.setAttribute("d", waves(-k, k, GY +
          7, s.L * 1.2 + 2, 3 + 6 * v, y));
      if (b.root.nextSibling !== s.air.it.sea) { s.c.front.insertBefore(b.root, s.air.it.sea); }
    } else {
      b.at(b.now[0] + 1.6 * Math.sin(s.L * 40) * v * (hit > 0.92 || hit < 0.08 && ph < 0.12 ? 1 : 0), b.now[1], b.now[2] * z);
    }
  }
  W = b.folk ? b.wide / 2 : b.w * (z || 1) / 2;
  if (b.folk) { T.dread(s, b, 0.25, 1); }
  if (!a.folk) {
    /* wind and weather: it leaps at the other one and blows */
    a.stand(s, a.x, s.in(a));
    q = a.now;
    x = mix(a.x, b.x - W - a.w * 0.62 - 38, v) + 9 * Math.sin(s.L * 3.4) * v;
    a.unblock();
    a.at(x, a.fl === "a" ? mix(q[1], 92, v) : q[1], q[2] * (1 + 0.3 * v), 5 * Math.sin(s.L * 6) * v);
    h = [x + a.w * 0.62 + 2, a.mid()[1]];
    d = "";
    for (i = 0; i < 5; i++) {
      y = h[1] - 22 + i * 13;
      k = 7 * Math.sin(s.L * 6 + i * 1.7);
      q = i % 2 ? 10 : 0;
      d += "M" + n(h[0] + q) + "," + n(y) + "Q" + n(h[0] + q + 20) + "," + n(y - 6 + k) + " " + n(h[0] + q + 36) + "," + n(y + 3) + "T" + n(h[0] + q + 58) +
          "," + n(y + 5);
    }
    s.air.pic("gust", '<path fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" opacity=".900"/><path fill="none" stroke="#5b93b5" ' +
        'stroke-width="3.200" stroke-linecap="round"/>', 0, 0, 1, v);
    s.air.it.gust.firstChild.setAttribute("d", d);
    s.air.it.gust.lastChild.setAttribute("d", d);
    return;
  }
  a.p.brow = 14 * v;
  a.p.mouth = v > 0.4 ? "shout" : "flat";
  a.p.blush = mix(0.42, 1, v);
  if (b.folk || ship || b.fl !== "g") {
    /* shield before them, the sword high */
    if (ship) {
      a.x = Math.max(s.inner ? -168 + a.wide / 2 + 24 : -190 + a.wide / 2, b.x - W - 46 - a.wide / 2 - 14 * (1 - v));
      k = 3 * Math.sin(s.L * 2 + 1);
      z = Math.max(1.3, (a.wide + 22) / 78);
      a.p.y = GY + 15 - 15 * z + k;
      a.p.sh = 0;
      s.air.pic("boat", HULL, a.x + 4, GY + 5 + k, z, 1, 1.5 * Math.sin(s.L * 2), s.c.front);
      if (s.air.it.boat.nextSibling !== b.root) { s.c.front.insertBefore(s.air.it.boat, b.root); }
    } else {
      goTo(s, a, b.x - W - 68, -0.3, 0.25);
    }
    k = Math.max(0, Math.sin(s.L * 6)) * v;
    a.p.F = mix2(FAR, [mix(30, 37, k), mix(-70, -56, k)], v);
    a.p.fr = mix(10, 74, k * v);
    a.p.n = mix2(NEAR, [15, -34], v);
    a.p.nr = 0;
    a.p.lean = (7 + 4 * k) * v;
    a.p.lf = [6 + 8 * v, 0, 0];
    a.p.ln = [-6 - 7 * v, 0, 10 * v];
    hold(a, "sword", '<g transform="translate(0 -16) scale(.92)">' + X.gladius[0] + "</g>", true, 0, 0, 0, v, v > 0.05 && !s.T ? 1 : 0);
    hold(a, "shield", SHIELD(), false, 2, 0, 0, v, v > 0.05 ? 1 : 0);
    set(s, a);
    h = a.handF();
    s.air.waves("war", v, h[0] + 22, h[1] + 12, 1);
    if (ship) {
      /* spears fly over the water */
      for (i = 0; i < 3; i++) {
        q = (s.L * 0.55 + i / 3) % 1;
        s.air.pic("spear" + i, '<g transform="rotate(90) scale(.62)">' + X.hasta[0] + "</g>", mix(h[0] + 10, b.x + 24, q), mix(GY - 96, GY - 62,
            q) - 120 * q * (1 - q) * 0.5, 1, v * Math.min(1, q * 8, (1 - q) * 8), -34 + 72 * q);
      }
    }
    return;
  }
  /* a ram with a ram's head, straight at the gate */
  goTo(s, a, b.x - W - 58, -0.35, 0.15);
  x = (a.p.x == null ? a.x : a.p.x) + 15 * hit * v - 7 * v;
  a.p.x = x;
  a.p.lean = (6 + 9 * hit) * v;
  a.p.ln = [-6 - 9 * v, 0, 12 * v];
  a.p.lf = [6 + 8 * v, 0, 0];
  a.p.F = mix2(FAR, [27, -29], v);
  a.p.n = mix2(NEAR, [7, -26], v);
  set(s, a);
  h = a.pt(10, -27);
  s.air.pic("ram", RAM, h[0] + 16, h[1], (s.inner ? 0.9 : 1) * w(s, -0.6, -0.3, E.back), 1, 0, s.c.front);
  a.figs.forEach(function (f, i) { grip(s, "fist" + i, a, i, true, v > 0.8); });
  q = [h[0] + 76, h[1]];
  s.air.pic("bang", FLASH, q[0], q[1] - 2, 1.1 * v * (0.55 + 0.45 * (hit > 0.85 ? 1 : ph < 0.25 ? 1 - ph * 2.4 : 0.35)), 1, 14 * Math.sin(s.L));
  bits(s, "stone", w(s, 0.3, 0.45), q[0] + 6, q[1] - 14, STONE, 6, 60, 50);
} };
})(window);
