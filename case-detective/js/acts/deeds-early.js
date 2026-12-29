/* The deeds that the sentences of chapters 2 to 32 still lacked (2.47): to throw, to join, to feed, to mix, to put down, to keep away, to thank …
   Written like those of deeds.js: A does it, B is what it is done to, D is the one it is done for, T the tool, s.from and s.to the places. */
(function (root) {
"use strict";
var A = root.Acts, T = A && A.Bits, FX = A && A.FX, K = A && A.Cast, G = A && A.Stg, Q = A && A.Pic; if (!T || !FX || !K || !G || !Q) { return; }
var Sv = K.S, C = K.C, LINE = C.LINE, E = G.E, u = G.u, mix = G.mix, P = K.P, n = K.n, GY = T.GY, X = Q.X, SIGN = Q.SIGN, F0 = [15.5, -23], N0 = [-16, -23],
  RED = "#c1272d", GOLD = "#e2a93c", CREAM = "#fffaf0", GREEN = "#2f7a4a", BLUE = "#2f6d80";
function w(s, a, b, e) { return u(s.q, a, b, e); }
function mix2(a, b, x) { return [mix(a[0], b[0], x), mix(a[1], b[1], x)]; }
function half(o) { return (o.wide || o.w || 60) / 2; }
function idle(s, o) { if (o && !o.folk && !o.set) { o.stand(s, o.x, s.in(o)); } }
function add(o) { var k; for (k in o) { FX[k] = FX[k] || o[k]; } }
function reach(a, v, x, y) { a.p.F = mix2(F0, [x == null ? 34 : x, y == null ? -52 : y], v); }
function pleased(o, s, a) { if (o.folk && s.q > a) { o.p.eyes = "happy"; o.p.mouth = "open"; o.p.blush = 1; } }
var LINK = Sv("M-13,0A7,7 0 0 1 -6,-7H-2M-13,0A7,7 0 0 0 -6,7H-2M13,0A7,7 0 0 0 6,-7H2M13,0A7,7 0 0 1 6,7H2M-6,0H6", LINE, 6.4) + Sv("M-13,0A7,7 0 0 1 -6,-7H-2M-13,0A7,7 0 0 0 -6,7H-2M13,0A7,7 0 0 0 6,-7H2M13,0A7,7 0 0 1 6,7H2M-6,0H6", GOLD, 3.4),
  SWIRL = Sv("M-30,-6A31,31 0 0 1 24,-19M30,6A31,31 0 0 1 -24,19", LINE, 7.5) + Sv("M-30,-6A31,31 0 0 1 24,-19M30,6A31,31 0 0 1 -24,19", GOLD, 4) + P(GOLD, "M17,-26L33,-22L25,-8Z", 1.8) + P(GOLD, "M-17,26L-33,22L-25,8Z", 1.8),
  PUSH = Sv("M0,0H-26M-4,-17H-34M-4,17H-30", CREAM, 5.4) + Sv("M0,0H-26M-4,-17H-34M-4,17H-30", RED, 2.8),
  STOP = '<circle r="15" fill="#c1272d" stroke="' + LINE + '" stroke-width="2.200"/><rect x="-9" y="-3" width="18" height="6" rx="1.500" fill="#fffaf0"/>';
add({
  driveout: FX.expel, driveoff: FX.expel, squeeze: FX.touch,
  /* a heap of money bags lies low in her arms and leaves her face free */
  hoard: { pos: [-34, 36], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.1, 0.35);
    if (!b) { return; }
    if (!a.folk || b.folk) { FX.have.f(s); return; }
    a.p.mouth = v > 0.5 ? "open" : "smile";
    a.p.blush = mix(0.42, 0.9, v);
    T.inHands(s, a, b, 42, -20 - 3 * v, 0.9);
    s.air.burst("own", s.V + 0.2, b.now[0], b.top()[1]);
  } },
  /* a whole people lives: the house and the tree stand free beside them */
  liveall: { pos: [30], f: function (s) {
    var a = s.A, v = w(s, 0, 1.1), left = a.x - half(a);
    if (!a.folk) { FX.live.f(s); return; }
    reach(a, w(s, 0, 0.3), 30, -44);
    if (s.q > 0.6) { a.p.eyes = "happy"; a.p.mouth = "open"; a.p.blush = 1; }
    s.own.forEach(function (o) { if (o.w && o.w.folk) { left = Math.min(left, o.w.x - half(o.w)); } });
    s.air.pic("home", X.casa[0], Math.max(-178, left - 30), GY - 2, 1.05, 1, 0, s.c.back);
    s.air.pic("tree", Sv("M0,0V-26", "#6f4524", 7) + P("#7fa650", "M0,-78C24,-76 34,-54 24,-36C14,-24 -14,-24 -24,-36C-34,-54 -24,-76 0,-78Z") + Q.Ci(-9, -52, 4, RED, 1.4) + Q.Ci(9, -60, 4, RED, 1.4) + Q.Ci(8, -40, 4, RED, 1.4),
      a.x + half(a) + 34, GY + 2, 0.3 + 0.7 * v, 1, 1.6 * Math.sin(s.L * 1.4), s.c.back);
  } },
  /* right in front of it: the door or the table is behind, and who stands there is nearer to us */
  before: { f: function (s) {
    var a = s.A, o = s.at && s.at.a ? s.at : null;
    a.x = o && a.folk ? 8 : 0;
    FX.stand.f(s);
    if (o) { o.at(0, GY - (a.folk ? 12 : 16), (a.folk ? 1.15 : 1.24) * s.in(o)); }
    if (a.folk) { a.p.y = GY + 6; }
  } },
  /* what he throws flies away in an arc */
  "throw": { pos: [-104, -40], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.3, 0.05), g = w(s, 0.1, 0.95), h, x1 = 118, x, y;
    if (!b) { return; }
    if (a.folk) {
      a.p.F = mix2(mix2(F0, [-10, -78], v), [38, -62], w(s, 0.02, 0.16));
      a.p.lean = -9 * v * (1 - w(s, 0.02, 0.16)) + 11 * w(s, 0.02, 0.2);
      a.p.look = [0.8, -0.2];
      a.p.mouth = s.q > 0 && s.q < 1 ? "grit" : "smile";
      a.commit(s.L);
      a.done = true;
      h = a.handF();
    } else { a.stand(s, a.x, s.in(a)); h = [a.x + 20, GY - 70]; }
    b.stand(s, b.x, s.in(b));
    b.unblock();
    x = g > 0 ? mix(h[0], x1, g) : h[0];
    y = g > 0 ? mix(h[1], GY - 20, g) - 74 * 4 * g * (1 - g) * 0.8 : h[1];
    b.at(x, y, b.now[2], 372 * g);
    if (g > 0.04 && g < 0.98) { s.air.pic("fly", Sv("M0,0H-22M-3,-10H-26M-3,10H-24", CREAM, 5) + Sv("M0,0H-22M-3,-10H-26M-3,10H-24", RED, 2.4), x - 20, y, 1, 0.9, mix(-40, 42, g)); } else { s.air.pic("fly", "", 0, 0, 1, 0); }
    s.air.burst("land", s.V + 0.95, x1, GY - 22, "spark");
  } },
  /* two that were apart are linked */
  join: { f: function (s) {
    var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.35), g = w(s, 0.35, 0.95), x;
    if (!b) { return; }
    if (a.folk) { reach(a, v, 36, -54); a.p.look = [0.8, 0]; pleased(a, s, 1); } else { a.stand(s, a.x, s.in(a)); }
    if (d) {
      idle(s, d);
      x = d.x - half(d) - half(b) - 6;
      if (b.folk) { b.f = 1; b.p.x = mix(b.x, x, g); if (g > 0 && g < 1) { b.walk(x - b.x, 1); } b.p.F = mix2(F0, [26, -40], w(s, 0.8, 1.1)); } else { b.stand(s, b.x, s.in(b)); b.at(mix(b.x, x, g), b.now[1], b.now[2]); }
      if (d.folk) { d.p.F = mix2(F0, [26, -40], w(s, 0.8, 1.1)); pleased(d, s, 1.1); }
      pleased(b, s, 1.1);
      s.air.pic("link", LINK, (x + half(b) + d.x - half(d)) / 2, GY - 122, 1.5 * w(s, 0.95, 1.25, E.back), 1);
      s.air.burst("joined", s.V + 1, (x + half(b) + d.x - half(d)) / 2, GY - 120);
    } else {
      idle(s, b);
      if (!b.folk) { b.at(b.x, b.now[1] - 8 * g, b.now[2] * (1 + 0.08 * Math.sin(Math.PI * g))); }
      s.air.pic("link", LINK, b.x, (b.folk ? GY - 128 : b.now[1] - b.up - 18), 1.6 * w(s, 0.6, 0.95, E.back), 1);
      s.air.burst("joined", s.V + 0.75, b.x, b.folk ? GY - 128 : b.now[1] - b.up - 18);
    }
  } },
  /* it streams from the one to the other, and the other one grows */
  feed: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.4, 1.3), i, r, y0, y1, k;
    if (!b) { return; }
    if (a.folk) { reach(a, v, 34, -58); a.p.look = [0.7, 0]; y0 = GY - 62; } else { a.stand(s, a.x, s.in(a)); y0 = a.mid()[1]; }
    if (b.folk) {
      b.p.F = mix2(F0, [21, -76], g); b.p.n = mix2(N0, [-21, -76], g); b.p.nb = -1;
      if (s.q > 0.7) { b.p.eyes = "happy"; b.p.mouth = "open"; b.p.blush = 1; }
      y1 = GY - 70;
    } else {
      k = b.sx0 = b.sx0 || b.sx;
      b.sx = k * mix(0.78, 1.16, g);
      b.stand(s, b.x, s.in(b) * mix(0.78, 1.16, g));
      b.sx = k;
      y1 = b.mid()[1];
    }
    for (i = 0; i < 4; i++) {
      r = s.q > 0.1 ? (s.L * 0.42 + i / 4) % 1 : 0;
      s.air.pic("food" + i, P("#e8b25a", "M-8,3C-10,-6 10,-6 8,3C6,6 -6,6 -8,3Z", 1.5) + Sv("M-3.500,-2.500L-2,.5M1,-3L2.500,0", "#9a6a2a", 1.2), mix(a.x + half(a) * 0.8, b.x - half(b) * 0.7, r), mix(y0, y1, r) - 26 * Math.sin(Math.PI * r), 1.05, s.q > 0.1 ? Math.min(1, 3 * Math.sin(Math.PI * r)) : 0, 40 * r);
    }
    s.air.pic("up", Sv("M0,10V-9M-7,-3L0,-10L7,-3", CREAM, 7) + Sv("M0,10V-9M-7,-3L0,-10L7,-3", GREEN, 3.8), b.x + half(b) + 12, y1 - 6 - 7 * g, 1.1 * w(s, 0.9, 1.2, E.back), 1);
  } },
  /* he has enough: the bowl fills to the brim */
  fill: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.3, 1.2), x, y, i, r, y0;
    if (!b) { return; }
    if (a.folk) { reach(a, v); y0 = GY - 60; } else { a.stand(s, a.x, s.in(a)); y0 = a.mid()[1]; }
    if (b.folk) { b.p.F = mix2(F0, [8, -34], v); b.p.n = mix2(N0, [-6, -34], v); if (s.q > 1.1) { b.p.eyes = "happy"; b.p.mouth = "smile"; b.p.blush = 1; } }
    x = b.x + half(b) + 26;
    y = GY - 58;
    s.air.pic("bowl", '<path d="M-17,-20C-16,8 -9,14 0,14C9,14 16,8 17,-20Z" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/><path d="M' + n(-16.6 + 5 * (1 - g)) + "," + n(12 - 28 * g) + "C-12,11 -7,13 0,13C7,13 12,11 " + n(16.6 - 5 * (1 - g)) + "," + n(12 - 28 * g) + 'Z" fill="' + GOLD + '"/>' + P("#c9854a", "M-6,14H6L8,20H-8Z", 1.8) + Sv("M-17,-20H17", LINE, 2.6), x, y, 1.15 * v, 1);
    for (i = 0; i < 3; i++) { r = s.q > 0.2 && s.q < 1.3 ? (s.L * 0.55 + i / 3) % 1 : 0; s.air.pic("drop" + i, '<circle r="5" fill="#e2a93c" stroke="#7a4d10" stroke-width="1.400"/>', mix(a.x + half(a) * 0.6, x, r), mix(y0, y - 26, r) - 40 * Math.sin(Math.PI * r), 1, r ? Math.min(1, 3 * Math.sin(Math.PI * r)) : 0); }
    s.air.pic("ok", Sv("M-8,0L-2,6L9,-7", CREAM, 8) + Sv("M-8,0L-2,6L9,-7", GREEN, 4.4), x, y - 38, w(s, 1.2, 1.45, E.back), 1);
  } },
  /* the door stands open, and he may come in */
  letin: { pos: [-112, 92], walk: true, f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.2, 0.2), g = w(s, 0.25, 1.25), x, d = 34;
    if (!b) { return; }
    /* "in urbem": the city lies behind the one who opens the door */
    if (s.to && !s.to.folk) { s.to.x = -142; a.x = -106; }
    s.air.pic("door", P("#c9854a", "M-40,0V-128H40V0H28V-116H-28V0Z", 2.2) + Sv("M-34,-122H34M-34,-4V-116M34,-4V-116", "#8a5a34", 1.6), d, GY + 3, 1, w(s, -0.8, -0.4), 0, s.c.back);
    s.air.pic("leaf", P("#a8713c", "M0,0V-114L" + n(-54 * v - 4) + "," + n(-114 + 9 * v) + "V" + n(10 * v) + "Z", 2.2) + '<circle cx="' + n(-46 * v - 1) + '" cy="-52" r="3" fill="' + GOLD + '" stroke="' + LINE + '" stroke-width="1.400"/>', d - 28, GY + 3, 1, w(s, -0.8, -0.4), 0, s.c.back);
    if (a.folk) { reach(a, v, 35, -62); a.p.look = [0.8, 0]; a.p.mouth = s.q > 0 ? "open" : "smile"; } else { a.stand(s, a.x, s.in(a)); }
    x = mix(138, s.to ? -14 : -28, g);
    if (b.folk) { b.f = -1; b.p.x = x; if (g > 0 && g < 1) { b.walk(x - b.x, 1); } pleased(b, s, 1.1); } else { b.stand(s, x, s.in(b)); }
    s.air.pic("way", P(GREEN, "M20,-8H-6V-17L-24,0L-6,17V8H20Z", 2), d + 2, s.inner ? GY - 146 : GY - 92, 0.95 * w(s, 0, 0.25, E.back), 1, 0, s.inner ? null : s.c.back);
  } },
  /* rubbed out: what stood there is gone */
  wipe: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, 0.3, 1.25), x, y, z;
    if (!b) { return; }
    idle(s, b);
    y = b.folk ? GY - 50 : b.mid()[1];
    x = b.x + (b.folk ? 20 : b.w * 0.34) * Math.sin(s.L * 11) * (g > 0 && g < 1 ? 1 : 0.2);
    if (a.folk) { reach(a, v, 36, -54); a.p.look = [0.8, 0]; a.p.mouth = g > 0 && g < 1 ? "grit" : "flat"; a.p.x = a.x + 10 * v; }
    z = b.root || b.g;
    if (z && z.setAttribute) { z.setAttribute("opacity", n(1 - 0.86 * g)); }
    s.air.pic("sponge", P("#e9c46a", "M-17,8C-21,-6 -12,-14 0,-12C12,-15 21,-6 17,8C10,13 -10,13 -17,8Z", 2) + '<circle cx="-7" cy="-2" r="2.400" fill="#b98a34"/><circle cx="4" cy="3" r="2" fill="#b98a34"/><circle cx="8" cy="-5" r="1.700" fill="#b98a34"/>', x, y + 6 * Math.sin(s.L * 7), 1.1 * v * (1 - w(s, 1.4, 1.7)), 1, 10 * Math.sin(s.L * 11));
    s.air.dust(g > 0.05 && g < 0.95 ? 0.6 : 0, b.x, y + 16, 1);
    s.air.pic("gone", Sv("M-20,-20L20,20M20,-20L-20,20", CREAM, 9) + Sv("M-20,-20L20,20M20,-20L-20,20", RED, 5), b.x, y, 1.1 * w(s, 1.3, 1.6, E.back), 0.9);
  } },
  /* the water runs on and on */
  flow: { f: function (s) {
    var a = s.A, i, r, x0, x1, v = w(s, 0, 0.3), y;
    a.stand(s, a.x, s.in(a));
    y = GY - 6;
    x0 = a.x - (a.folk ? 30 : a.w * 0.42);
    x1 = s.to ? s.to.x || 150 : a.x + a.w * 0.62 + 40;
    for (i = 0; i < 5; i++) {
      r = (s.L * 0.4 + i / 5) % 1;
      s.air.pic("wave" + i, Sv("M-15,2Q-8,-6 0,1T15,0", CREAM, 5) + Sv("M-15,2Q-8,-6 0,1T15,0", "#2f8fb0", 2.8), mix(x0, x1, r), y - (i % 2 ? 0 : 9) + 2 * Math.sin(s.L * 5 + i), 1.05, v * Math.min(1, 3 * Math.sin(Math.PI * r)));
    }
    s.air.pic("run", P("#2f8fb0", "M-26,-7H8V-17L28,0L8,17V7H-26Z", 2), a.x + 8 * Math.sin(s.L * 3), GY - (a.up || 60) - 26, 1 * w(s, 0.2, 0.5, E.back), 1);
  } },
  /* the one goes into the other */
  mix: { pos: [0, 0], f: function (s) {
    var b = s.B || s.A, k = s.T, v = w(s, -0.2, 0.35), g = w(s, 0.2, 1.4), y;
    b.x = k ? mix(-84, -13, v) : 0;
    b.stand(s, b.x, s.in(b));
    y = b.mid()[1];
    if (k) { k.stand(s, mix(84, 13, v), s.in(k)); k.at(mix(84, 13, v), k.now[1] + 0, k.now[2]); }
    s.air.pic("swirl", SWIRL, 0, Math.min(y, GY - 60), 1.5 * w(s, 0.1, 0.5, E.back), 1, 300 * g + 12 * Math.sin(s.L * 2));
  } },
  /* he keeps the one away from the other: he stands between them */
  keepoff: { pos: [-28, 122], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.1, 0.25), g = w(s, -0.2, 0.35), r = w(s, 0.45, 1), x;
    if (!b) { return; }
    x = mix(mix(150, 96, g), 142, r);
    if (a.folk) { a.f = 1; a.p.F = mix2(F0, [40, -60], v); a.p.n = mix2(N0, [-30, -58], v); a.p.lean = 6 * v; a.p.brow = 8 * v; a.p.mouth = s.q > 0.2 && s.q < 1 ? "open" : "flat"; } else { a.stand(s, a.x, s.in(a)); }
    if (b.folk) { b.f = -1; b.p.x = x; if (r > 0 && r < 1) { b.walk(x - 96, 1); } b.p.mouth = r > 0.3 ? "o" : "flat"; b.p.eyes = r > 0.2 ? "wide" : "open"; b.p.n = mix2(N0, [-10, -52], r); } else { b.stand(s, x, s.in(b)); }
    if (s.from && s.from.folk) { s.from.p.eyes = s.q > 0.9 ? "happy" : "open"; }
    s.air.pic("stop", STOP, a.x + 50, GY - 74, 1.15 * w(s, 0.15, 0.45, E.back), 1);
    s.air.burst("halt", s.V + 0.4, a.x + 52, GY - 74, "spark");
  } },
  /* it is inside: the thing opens and shows what it holds */
  contain: { pos: [-64, 74], f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.4), g = w(s, 0.3, 1), y;
    if (!b) { return; }
    /* kept in there by somebody: it goes in, and it stays */
    if (a.folk) {
      reach(a, v, 34, -50);
      b.stand(s, b.x, s.in(b));
      if (s.at && s.at.x != null && !b.folk) { b.at(mix(b.now[0], s.at.x, g), mix(b.now[1], b.now[1] + 6, g), b.now[2] * mix(1, 0.8, g)); }
      return;
    }
    a.stand(s, a.x, s.in(a));
    y = a.mid()[1];
    b.stand(s, b.x, s.in(b) * mix(0.4, 1, g));
    b.at(mix(a.x, b.x, g), mix(y, b.now[1], g), b.now[2]);
    s.air.pic("in", '<path d="M-20,0L62,-60H238V60H62Z" fill="#fff3cf" fill-opacity=".85" stroke="#e2a93c" stroke-width="3" stroke-dasharray="7 5" stroke-linejoin="round"/>', a.x + 12, y - 4, 0.86, v * 0.9, 0, s.c.back);
  } },
  /* pulled out, and safe */
  rescue: { pos: [-20, -118], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.2, 0.2), g = w(s, 0.3, 1.1), d, x1, x0, hull = false;
    if (!b) { return; }
    d = s.from && s.from.x > a.x ? 1 : -1;
    x0 = s.from ? s.from.x + (d < 0 ? 16 : -16) : b.x;
    /* out of a ship: they stand in it first, and it stays to be seen */
    if (s.from && s.from.o && s.from.o.art === "navis" && b.folk && b.m > 1) {
      a.x = 104;
      x0 = s.from.x = -132;
      s.from.stand(s, s.from.x, 1.36 * s.in(s.from));
      hull = g < 0.5;
    }
    x1 = a.x + d * (half(a) + half(b) + 2);
    if (a.folk) { a.f = d; a.p.x = a.x + d * 14 * v * (1 - g); a.p.F = mix2(F0, [40, -44], v); a.p.n = mix2(N0, [22, -40], v); a.p.lean = 13 * v * (1 - g) - 3 * g; a.p.mouth = g > 0 && g < 1 ? "grit" : "smile"; pleased(a, s, 1.2); } else { a.stand(s, a.x, s.in(a)); }
    if (b.folk) {
      b.f = -d;
      b.p.x = mix(x0, x1, g);
      b.p.y = mix(GY + 16, GY, g) - 22 * Math.sin(Math.PI * g);
      b.p.F = mix2([22, -80], [28, -48], g);
      b.p.n = mix2([-22, -80], N0, g);
      b.p.eyes = g < 0.6 ? "wide" : "open";
      b.p.mouth = g < 0.6 ? "o" : "smile";
      pleased(b, s, 1.2);
      s.air.sweat(s.q < 0.4 ? w(s, -0.8, -0.5) : 0, b.p.x, GY - 100);
    } else { b.stand(s, mix(x0, x1, g), s.in(b)); b.at(mix(x0, x1, g), b.now[1] - 24 * Math.sin(Math.PI * g), b.now[2]); }
    if (hull) { s.air.pic("hull", P("#a8713c", "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") + Sv("M-39,-12H41", "#6f4524", 1.8, 0.8), s.from.now[0], s.from.now[1], s.from.now[2], s.in(s.from), 0, s.c.front); }
    s.air.burst("safe", s.V + 1.15, x1, GY - 112);
  } },
  /* "ex aquā excipere": he stands in the water, his feet under it, and afterwards beside it on dry land */
  takeout: { pos: [26, -118], f: function (s) {
    var b = s.B, g = w(s, 0.3, 1.1), x;
    FX.rescue.f(s);
    if (!b || !b.folk || !s.from || s.from.o.art !== "lacus") { return; }
    x = s.from.x + (s.from.x > s.A.x ? -16 : 16);
    b.p.y = mix(GY - 5, GY, g) - 22 * Math.sin(Math.PI * g);
    b.p.sh = g > 0.6 ? 1 : 0;
    s.air.sweat(s.q < 0.4 ? w(s, -0.8, -0.5) : 0, b.p.x, GY - 121);
    s.air.pic("wade", '<ellipse rx="27" ry="9.500" fill="#4f97ad"/>' + Sv("M-21,-4C-12,-9 12,-9 21,-4M-15,3C-8,6 8,6 15,3", "#cfe9ee", 2), x, GY - 10, 1, 1 - w(s, 0.35, 0.6), 0, s.c.front);
  } },
  /* a load that lies on the shoulders */
  weigh: { pos: [-104, 30], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.1, 0.45), g = w(s, 0.45, 0.8), h, k = s.T || a;
    if (!b) { return; }
    if (b.folk) {
      b.p.lean = 15 * g; b.p.skew = 6 * g; b.p.head = 12 * g; b.p.y = GY + 5 * g;
      b.p.brow = -12 * g; b.p.mouth = g > 0.4 ? "frown" : "flat"; b.p.eyes = g > 0.6 ? "shut" : "wide";
      b.p.F = mix2(F0, [20, -70], g); b.p.n = mix2(N0, [-14, -74], g);
      b.commit(s.L);
      b.done = true;
      h = b.top();
    } else { b.stand(s, b.x, s.in(b)); h = b.top(); }
    if (k && !k.folk) {
      k.stand(s, k.x, s.in(k));
      k.at(mix(k.x, h[0] - 4, v), mix(k.now[1], h[1] - k.dn * k.now[2] + 3, v) - 34 * Math.sin(Math.PI * v), k.now[2] * mix(1, 1.18, v) + 0.02 * Math.sin(s.L * 5) * g);
    } else if (a.folk) { reach(a, v, 36, -64); }
    s.air.sweat(g, h[0] + 20, h[1] + 18);
    s.air.pic("load", Sv("M0,-14V10M-8,2L0,11L8,2", CREAM, 7) + Sv("M0,-14V10M-8,2L0,11L8,2", RED, 3.8), h[0] + 52, h[1] + 10 + 5 * Math.sin(s.L * 4), 1.1 * g, 1);
  } },
  /* it is turned round, to look the other way */
  turn: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.35, 1.05), k, y, d;
    if (!b) { return; }
    /* what it turns to stands free, on the other side of it */
    if (s.to && !s.to.folk && !b.folk) { b.x = 28; s.to.x = 140; }
    d = s.to && s.to.x > b.x ? 1 : -1;
    if (a.folk) { reach(a, v, 37, -52); a.p.n = mix2(N0, [24, -44], v); a.p.lean = 9 * v * (1 - g); a.p.look = [0.8, 0]; a.p.mouth = g > 0 && g < 1 ? "grit" : "smile"; }
    if (b.folk) { b.f = g < 0.5 ? -d : d; y = GY - 132; } else {
      b.stand(s, b.x, s.in(b));
      k = Math.cos(Math.PI * (1 - g)) * (d < 0 ? -1 : 1);
      b.flip = k;
      if (b.root) { b.at(b.x, b.now[1] - 5 * Math.sin(Math.PI * g) - (s.inner && b.o.art === "navis" ? 15 : 0), b.now[2]); }
      T.pic && 0;
      y = b.now[1] - b.up * b.now[2] - 16;
      turned(b, k);
    }
    s.air.pic("round", Sv("M-26,8C-24,-16 20,-18 24,0", LINE, 7.5) + Sv("M-26,8C-24,-16 20,-18 24,0", GOLD, 4) + P(GOLD, "M14,-3L34,-5L25,12Z", 1.8), b.x, Math.max(y, 34), 1.15 * w(s, 0.1, 0.4, E.back), 1, 0);
  } },
  /* the leaves of the gate swing open */
  openup: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.35, 1.05, E.io), q, x, z, i, r;
    if (!b) { return; }
    b.stand(s, b.x, s.in(b));
    if (a.folk) { a.p.x = a.x + 10 * v; reach(a, v, 40, -50); a.p.n = mix2(N0, [28, -44], v); a.p.lean = 9 * v * (1 - g); a.p.mouth = g > 0 && g < 1 ? "grit" : "open"; if (g > 0.95) { a.p.eyes = "happy"; } }
    if (b.folk || b.o.art !== "porta") { return; }
    z = b.now[2] * b.z;
    for (q = 0; q < b.m; q++) {
      x = b.now[0] + (q - (b.m - 1) / 2) * b.a[1] * 0.74 * z;
      s.air.pic("way" + q, P("#cfe6ee", "M-18,0V-32C-18,-54 18,-54 18,-32V0Z", 2) + P("#8fb35f", "M-17,-1V-14C-8,-20 8,-20 17,-14V-1Z", 0) + P("#f0dcae", "M-7,-1L-3,-16H3L7,-1Z", 0), x, b.now[1], z, g > 0.02 ? 1 : 0, 0, s.c.front);
      [-1, 1].forEach(function (d) {
        s.air.pic("leaf" + q + d, '<g transform="translate(' + 18 * d + ' 0)"><g data-l="1">' + P("#7a4a26", "M0,0V-32C0,-42 " + -9 * d + ",-48 " + -18 * d + ",-48V0Z", 2) + "</g></g>", x, b.now[1], z, g > 0.02 ? 1 : 0, 0, s.c.front)
          .querySelector("[data-l]").setAttribute("transform", "scale(" + n(mix(1, -0.55, g)) + " 1)");
      });
    }
    for (i = 0; i < 5; i++) { r = (-90 + (i - 2) * 26) * Math.PI / 180; s.air.pic("ray" + i, Sv("M0,-12V-24", "#ffd75e", 4), b.x + 34 * Math.cos(r) * b.now[2], b.top()[1] + 8, 1, g > 0.9 ? 1 : 0, (i - 2) * 26); }
  } },
  /* a hand on the shoulder: this one goes nowhere now */
  seize: { pos: [-66, 48], f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.35, 0.75);
    if (!b) { return; }
    idle(s, b);
    if (a.folk) { a.p.x = a.x + Math.max(0, b.x - a.x - 80) * v; reach(a, v, 47, -58); a.p.n = mix2(N0, [-24, -40], v); a.p.lean = 5 * v; a.p.brow = 9 * v; a.p.mouth = g > 0.1 ? "open" : "flat"; }
    if (b.folk) { b.p.brow = -15 * g; b.p.mouth = g > 0.4 ? "frown" : "flat"; b.p.F = mix2(F0, [8, -38], g); b.p.n = mix2(N0, [-7, -38], g); b.p.nb = 1; b.p.head = 7 * g; b.p.lean = 2.5 * Math.sin(s.L * 7) * g * (1 - w(s, 1.4, 2.2)); }
    s.air.pic("held", Sv("M-9,-12L-15,-20M0,-15V-25M9,-12L15,-20", CREAM, 7) + Sv("M-9,-12L-15,-20M0,-15V-25M9,-12L15,-20", RED, 3.4), b.x, b.folk ? b.top()[1] - 2 : b.mid()[1] - 30, w(s, 0.4, 0.7, E.back) * (1 - w(s, 1.5, 2)), 1);
  } },
  /* he lays it down */
  put: { pos: [-96, -50], f: function (s) {
    var a = s.A, b = s.B, v = w(s, -0.2, 0.1), g = w(s, 0.2, 0.95), h, x1 = s.at && s.at.x != null && s.at.a ? s.at.x : 60, y1;
    if (!b) { return; }
    if (a.folk) { a.p.x = mix(a.x, x1 - half(a) - (s.at && s.at.a ? s.at.w * (s.at.z || 1) / 2 : 30) - 4, w(s, -0.5, 0.2)); reach(a, v, 36, -58); a.p.n = mix2(N0, [27, -50], v); a.p.lean = 8 * g * (1 - w(s, 1, 1.3)); a.commit(s.L); a.done = true; h = a.handF(); } else { a.stand(s, a.x, s.in(a)); h = [a.x, GY - 60]; }
    b.stand(s, b.x, s.in(b));
    b.unblock();
    y1 = GY - (s.at && s.at.a ? 47 : 4) - b.dn * b.now[2];
    b.at(mix(h[0] + 14, x1, g), mix(h[1] - 6, y1, g) - 12 * Math.sin(Math.PI * g), b.now[2]);
    s.air.pic("down", Sv("M0,-14V10M-8,2L0,11L8,2", CREAM, 7) + Sv("M0,-14V10M-8,2L0,11L8,2", BLUE, 3.8), x1, y1 - b.up * b.now[2] - 18 + 4 * Math.sin(s.L * 4), 1.1 * w(s, 0.95, 1.2, E.back), 1);
  } },
  /* the one makes room, and the other one comes forward */
  yield: { pos: [-20, 0], f: function (s) {
    var a = s.A, d = s.D, v = w(s, 0.1, 0.8), k = w(s, 0.5, 1.2);
    if (a.folk) { a.p.x = a.x - 34 * v; a.p.head = 10 * v; a.p.F = mix2(F0, [-6, -40], v); a.p.lean = -6 * v; } else {
      a.stand(s, a.x, s.in(a));
      a.at(mix(a.x, -112, v), a.now[1] + 26 * v, a.now[2] * mix(1.1, 0.72, v), -9 * v);
    }
    if (!d && a.folk) {
      /* (nobody is named: he steps back with his hands up, and the arrow behind him stays) */
      a.p.F = mix2(F0, [25, -66], v);
      a.p.n = mix2(N0, [-24, -66], v);
      a.p.nb = -1;
      a.p.brow = -14 * v;
      a.p.mouth = v > 0.4 ? "flat" : "smile";
      s.span = [a.x - 126, a.x + 34, 0];
      s.air.pic("room", P(GOLD, "M22,-7H-6V-17L-26,0L-6,17V7H22Z", 2), a.x - 92 + 4 * Math.sin(s.L * 3), GY - 34, 1.1 * w(s, 0.05, 0.3, E.back), 1);
      return;
    }
    if (!d) { return; }
    if (d.folk) { d.p.x = d.x - 26 * k; pleased(d, s, 1); } else {
      d.stand(s, d.x, s.in(d));
      d.at(mix(d.x, 24, k), d.now[1] - 6 * k, d.now[2] * mix(1, 1.4, k));
      s.air.burst("reign", s.V + 1, 24, d.now[1] - 40);
    }
    s.air.pic("room", P(GOLD, "M22,-7H-6V-17L-26,0L-6,17V7H22Z", 2), -44, GY - 118, w(s, 0.05, 0.3, E.back) * (1 - w(s, 1.5, 1.8)), 1);
  } },
  /* he comes to the end of it */
  complete: { pos: [-140, 0], walk: true, f: function (s) {
    var a = s.A, b = s.B, g = w(s, -0.3, 1), x;
    if (b) { b.x = 26; b.stand(s, 26, s.in(b)); }
    x = mix(-140, 116, g);
    if (a.folk) { a.f = 1; a.p.x = x; if (g > 0 && g < 1) { a.walk(x - a.x, 1.3); } if (s.q > 1) { a.p.F = [23, -80]; a.p.n = [-23, -80]; a.p.nb = -1; a.p.eyes = "happy"; a.p.mouth = "open"; } } else { a.stand(s, x, s.in(a)); }
    s.air.pic("goal", X.meta ? X.meta[0] : "", 158, GY + 2, 0.95, w(s, -0.9, -0.6), 0, s.c.back);
    s.air.burst("there", s.V + 1, 118, GY - 120);
  } },
  /* what was hard or angry becomes gentle */
  soften: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.5, 1.2), i, r, y;
    if (!b) { return; }
    if (a.folk) { reach(a, v); } else { a.stand(s, a.x, s.in(a)); a.at(a.now[0] + 8 * v, a.now[1], a.now[2] * (1 + 0.06 * Math.sin(s.L * 5) * v)); }
    if (b.folk) { b.p.brow = mix(16, 0, g); b.p.mouth = g < 0.5 ? "frown" : "smile"; b.p.F = mix2([10, -44], F0, g); b.p.n = mix2([-8, -44], N0, g); pleased(b, s, 1.2); y = GY - 70; } else {
      b.stand(s, b.x, s.in(b));
      b.at(b.x + 4 * Math.sin(s.L * 24) * (1 - g), b.now[1] + 10 * g, b.now[2] * mix(1.22, 0.8, g), 4 * Math.sin(s.L * 19) * (1 - g));
      y = b.now[1];
    }
    for (i = 0; i < 3; i++) { r = s.q > 0.1 ? (s.L * 0.45 + i / 3) % 1 : 0; s.air.pic("soft" + i, '<path d="M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z" fill="#e2584f" stroke="' + LINE + '" stroke-width="1.500"/>', mix(a.x + half(a), b.x - half(b), r), y - 6 - 18 * Math.sin(Math.PI * r), 0.95, r ? Math.min(1, 3 * Math.sin(Math.PI * r)) : 0); }
    s.air.pic("calm", Sv("M-16,0Q-8,-8 0,0T16,0", CREAM, 7) + Sv("M-16,0Q-8,-8 0,0T16,0", GREEN, 3.8), b.x, (b.folk ? GY - 132 : y - b.up * b.now[2] - 14), 1.15 * w(s, 1.1, 1.4, E.back), 1);
  } },
  /* less and less of it, until nothing is left */
  spend: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.3), g = w(s, 0.3, 1.3), i, r;
    if (!b) { return; }
    if (a.folk) { reach(a, v, 36, -50); a.p.mouth = "open"; }
    b.stand(s, b.x, s.in(b));
    b.at(b.x, b.now[1], b.now[2] * mix(1.15, 0.3, g));
    for (i = 0; i < 5; i++) { r = Math.max(0, Math.min(1, (g * 1.4 - i * 0.16) / 0.5)); s.air.pic("coin" + i, '<circle r="6.500" fill="#e2a93c" stroke="#7a4d10" stroke-width="1.700"/><circle r="3.400" fill="none" stroke="#7a4d10" stroke-width="1"/>', b.x + 12 + 70 * r, b.mid()[1] - 60 * r + 90 * r * r - (i % 2) * 12, 1, r > 0 && r < 1 ? 1 - r * 0.6 : 0); }
    s.air.pic("none", Sv("M-11,-11L11,11M11,-11L-11,11", CREAM, 8) + Sv("M-11,-11L11,11M11,-11L-11,11", RED, 4.4), b.x + (s.inner ? 0 : 34), b.mid()[1] - (s.inner ? 2 : 22), (s.inner ? 1.7 : 1) * w(s, 1.3, 1.6, E.back), 1);
  } },
  /* this way or that way? */
  doubt: { f: function (s) {
    var a = s.A, v = w(s, 0, 0.4), h;
    idle(s, s.B);
    if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
    a.p.F = mix2(F0, [9, -57], v);
    a.p.n = mix2(N0, [2, -40], v);
    a.p.head = 7 * Math.sin(s.L * 1.6) * v;
    a.p.look = [0.9 * Math.sin(s.L * 1.6), -0.5];
    a.p.mouth = "flat";
    a.p.browY = 3 * v;
    a.commit(s.L);
    a.done = true;
    h = a.top();
    s.air.pic("ways", Sv("M-34,0H-12M34,0H12M-26,-8L-35,0L-26,8M26,-8L35,0L26,8", CREAM, 8.5) + Sv("M-34,0H-12M34,0H12M-26,-8L-35,0L-26,8M26,-8L35,0L26,8", BLUE, 4.6) + '<text x="0" y="9" text-anchor="middle" font-size="27" font-weight="800" fill="#c1272d" stroke="#fffaf0" stroke-width="5" paint-order="stroke" font-family="Georgia,serif">?</text>', h[0], h[1] - 20, 1.05 * w(s, 0.2, 0.5, E.back), 1, 3 * Math.sin(s.L * 1.6));
  } },
  /* it hurts, and the heart is heavy */
  grieve: { f: function (s) {
    var a = s.A, b = s.D || s.B, v = w(s, 0, 0.4), h, i, r, e = a.folk ? a : b && b.folk ? b : null, k = a.folk ? null : a;
    if (k) { k.stand(s, k.x, s.in(k)); k.at(k.x, k.now[1], k.now[2] * (1 + 0.09 * Math.max(0, Math.sin(s.L * 6)) * v)); s.air.waves("ache", v, k.x + k.w / 2 + 2, k.mid()[1], 1, RED); s.air.pic("ouch", '<path d="' + K.star(0, 0, 17, 8, 8) + '" fill="#c1272d" stroke="' + LINE + '" stroke-width="1.700"/><path d="' + K.star(0, 0, 9, 4, 8) + '" fill="#ffd75e"/>', k.x - k.w * 0.36, k.mid()[1] - k.up * 0.7, (0.9 + 0.2 * Math.sin(s.L * 6)) * v, 1); }
    /* ("digitus meus dolet": whose finger it is, he feels it) */
    if (k && v > 0.3) { (s.own || []).forEach(function (o) { if (o.e === k && o.w && o.w.folk) { o.w.p.brow = -13; o.w.p.mouth = "frown"; o.w.p.eyes = "sad"; } }); }
    if (!e) { return; }
    e.p.F = mix2(F0, [7, -46], v);
    e.p.n = mix2(N0, [-2, -44], v);
    e.p.head = 9 * v;
    e.p.brow = -13 * v;
    e.p.mouth = v > 0.4 ? "frown" : "flat";
    e.p.eyes = v > 0.6 ? "sad" : "open";
    e.commit(s.L);
    e.done = true;
    h = e.top();
    for (i = 0; i < 2; i++) { r = s.q > 0.4 ? (s.L * 0.6 + i / 2) % 1 : 0; s.air.pic("tear" + i, P("#8fd0e6", "M0,-6C3,-1 4,1 4,3A4,4 0 0 1 -4,3C-4,1 -3,-1 0,-6Z", 1.4), h[0] + (i ? -13 : 15), h[1] + 34 + 30 * r, 1, r ? 1 - r : 0); }
    if (!k) { s.air.pic("broken", Q.MARK && Q.MARK.unloved || SIGN.tristis || "", h[0] + 40, h[1] + 4, 1.5 * w(s, 0.3, 0.6, E.back), 1); }
  } },
  /* side by side: which is which? */
  compare: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.4), y;
    if (!b) { return; }
    idle(s, b);
    if (a.folk) { a.p.F = mix2(F0, [33, -56], v); a.p.n = mix2(N0, [-30, -56], v); a.p.look = [0.8 * Math.sin(s.L * 2.4), 0]; a.p.head = 4 * Math.sin(s.L * 2.4); a.p.mouth = "flat"; }
    y = b.folk ? GY - 134 : b.now[1] - b.up * b.now[2] - 16;
    s.air.pic("versus", Sv("M-26,0H26M-18,-8L-27,0L-18,8M18,-8L27,0L18,8", CREAM, 8) + Sv("M-26,0H26M-18,-8L-27,0L-18,8M18,-8L27,0L18,8", BLUE, 4.4), b.x, Math.max(30, y), 1.1 * w(s, 0.2, 0.5, E.back) * (1 + 0.05 * Math.sin(s.L * 4)), 1);
  } },
  /* a hand that waves, and the word: hello, or goodbye */
  hail: { pos: [-70, 70], f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.3), h, t = "", bye;
    (s.play.words || []).forEach(function (x) { if (x.r === "verb") { t = String(x.w).replace(/<[^>]*>/g, "").replace(/[.,!?]/g, ""); bye = x.lemma === "valeō"; } });
    a.p.F = mix2(F0, [27 + 7 * Math.sin(s.L * 9), -80], v);
    a.p.mouth = s.q > 0.1 ? "open" : "smile";
    a.p.eyes = s.q > 0.6 ? "happy" : "open";
    if (bye) { a.p.x = a.x - 26 * w(s, 0.9, 1.7); }
    a.commit(s.L);
    a.done = true;
    h = a.pt(12, -96);
    s.air.pic("word", '<path d="M-26,15L-34,29L-10,18" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200" stroke-linejoin="round"/><rect x="-42" y="-19" width="84" height="37" rx="12" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/><path d="M-28,15L-31,23L-12,15Z" fill="#fffaf0"/><text x="0" y="6" text-anchor="middle" font-size="18" font-weight="800" fill="#7b181d" font-family="Georgia,serif">' + t + "!</text>", h[0] + 46, h[1] - 6, w(s, 0.1, 0.45, E.back), 1);
    if (b && b.folk) { b.f = -1; b.p.F = mix2(F0, [25 + 6 * Math.sin(s.L * 9 + 1), -78], w(s, 0.7, 1)); if (s.q > 0.7) { b.p.eyes = "happy"; b.p.mouth = "open"; } b.p.look = [0.5, 0]; }
  } },
  /* he becomes so: the sign comes to him with a spark */
  render: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.5, 1.1), i, r;
    if (!b) { return; }
    idle(s, b);
    if (a.folk) { reach(a, v, 35, -60); } else { a.stand(s, a.x, s.in(a)); a.at(a.now[0] + 8 * v, a.now[1], a.now[2] * (1 + 0.05 * Math.sin(s.L * 5) * v)); }
    for (i = 0; i < 4; i++) { r = s.q > 0.1 && s.q < 1.5 ? (s.L * 0.5 + i / 4) % 1 : 0; s.air.pic("dust" + i, '<path d="' + K.star(0, 0, 8, 3) + '" fill="#ffd75e" stroke="#a8721e" stroke-width="1.200"/>', mix(a.x + half(a) * 0.8, b.x - half(b) * 0.6, r), GY - 70 - 34 * Math.sin(Math.PI * r), 1, r ? Math.min(1, 3 * Math.sin(Math.PI * r)) : 0, 200 * r); }
    if (b.folk) { if (g < 0.5) { b.p.mouth = "flat"; b.p.eyes = "open"; b.p.brow = -4; } else { pleased(b, s, 0.6); b.p.F = mix2(F0, [23, -77], g); b.p.n = mix2(N0, [-23, -77], g); b.p.nb = -1; } }
    s.air.burst("now", s.V + 0.9, b.x, b.folk ? GY - 116 : b.mid()[1] - 30);
  } },
  /* chosen: hands go up, and he wears the wreath */
  elect: { pos: [-90, 74], f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.5, 1), h;
    if (!b) { return; }
    if (a.folk) { a.p.F = mix2(F0, [20, -88 + 3 * Math.sin(s.L * 7)], v); a.p.mouth = v > 0.4 ? "open" : "smile"; } else { a.stand(s, a.x, s.in(a)); }
    if (!b.folk) { idle(s, b); return; }
    b.p.y = GY - 13 * g;
    pleased(b, s, 0.8);
    b.commit(s.L);
    b.done = true;
    s.air.pic("step", P("#e9dcc0", "M" + n(-half(b) - 10) + ",0V-13H" + n(half(b) + 10) + "V0Z", 2), b.x, GY + 3, 1, w(s, 0.4, 0.6), 0, s.c.back);
    h = b.top();
    if (b.m > 1) {
      /* (a wreath for each of them) */
      b.figs.forEach(function (f, i) { var k = b.pt(0, -98, i); s.air.pic("wreath" + i, X.corona ? X.corona[0] : "", k[0], mix(k[1] - 50, k[1] + 1, g), 0.62 * w(s, 0.35, 0.6), 1); });
    } else { s.air.pic("wreath", X.corona ? X.corona[0] : "", b.x, mix(h[1] - 60, h[1] - 14, g), 0.85 * w(s, 0.35, 0.6), 1); }
    s.air.burst("chosen", s.V + 0.95, b.x, h[1] - 8);
  } },
  /* he turns round and goes another way */
  shun: { pos: [-20, 116], walk: true, f: function (s) {
    var a = s.A, b = s.B, g = w(s, -0.5, 0), r = w(s, 0.25, 1.2), h;
    if (!b) { return; }
    idle(s, b);
    if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
    a.p.x = mix(mix(-64, -14, g), -118, r);
    a.f = r > 0 ? -1 : 1;
    if (g > 0 && g < 1) { a.walk(50, 1); }
    if (r > 0 && r < 1) { a.walk(-104, 1); }
    a.p.mouth = s.q > 0 ? "flat" : "smile";
    a.p.eyes = s.q > -0.1 && s.q < 0.4 ? "wide" : "open";
    if (b.folk) { b.p.mouth = Math.sin(s.L * 6) > 0 ? "open" : "smile"; b.f = -1; }
    s.air.pic("detour", Sv("M22,14C24,-14 -8,-18 -20,0", LINE, 7.5) + Sv("M22,14C24,-14 -8,-18 -20,0", GOLD, 4) + P(GOLD, "M-12,-5L-29,-3L-20,12Z", 1.8), -14, GY - 128, 1.15 * w(s, 0.2, 0.5, E.back), 1);
    h = a.top();
    s.air.sweat(s.q > 0 && s.q < 0.5 ? 1 : 0, h[0], h[1] + 8);
  } },
  /* he gives the one a name: a tag that he hangs on him */
  name: { f: function (s) {
    var a = s.A, b = s.B, v = w(s, 0, 0.35), g = w(s, 0.35, 0.9), h, y, t = "", z;
    if (!b) { return; }
    idle(s, b);
    if (a.folk) { reach(a, v, 35, -58); a.p.look = [0.8, 0]; a.p.mouth = s.q > 0 && s.q < 1.5 ? (Math.sin(s.L * 9) > -0.2 ? "open" : "o") : "smile"; a.commit(s.L); a.done = true; h = a.pt(20, -78); } else { a.stand(s, a.x, s.in(a)); h = [a.x, GY - 80]; }
    y = b.folk ? GY - 40 : b.mid()[1];
    if (b.folk) { b.p.look = [-0.5, 0.2]; pleased(b, s, 1); }
    (s.play.words || []).forEach(function (x) { if (x.called) { t = String(x.w).replace(/<[^>]*>/g, "").replace(/[.,!?]/g, ""); } });
    z = t ? Math.max(24, 5.2 * t.length + 8) : 24;
    s.air.pic("tag", Sv("M" + n(-z * 0.6) + ",-9Q0,-26 " + n(z * 0.6) + ",-9", "#6f4524", 2.4) + '<rect x="' + n(-z) + '" y="-11" width="' + n(2 * z) + '" height="24" rx="4" fill="#fbeed2" stroke="' + LINE + '" stroke-width="2.200"/>' + (t ? '<text x="0" y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#7b181d" font-family="Georgia,serif">' + t + "</text>" : Sv("M-13,-1H13M-13,6H5", RED, 2.6)), mix(h[0] + 14, b.x, g), mix(h[1], y, g) - 34 * Math.sin(Math.PI * g), 1.15 * v, 1, 200 * g * (1 - g) * 0.2);
    s.air.burst("named", s.V + 0.9, b.x, y - 18);
  } },
  /* a bow, a hand on the heart, and the word */
  thank: { pos: [-70, 0], f: function (s) {
    var a = s.A, d = s.D || s.B, v = w(s, 0, 0.4), h, t = w(s, 0.1, 0.45, E.back);
    if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
    a.p.F = mix2(F0, [6, -47], v);
    a.p.head = 10 * v * (1 - 0.6 * w(s, 0.9, 1.3));
    a.p.lean = 8 * v * (1 - 0.6 * w(s, 0.9, 1.3));
    a.p.mouth = s.q > 0.1 && s.q < 1.6 ? (Math.sin(s.L * 9) > -0.2 ? "open" : "smile") : "smile";
    a.p.eyes = s.q > 0.5 ? "happy" : "open";
    a.commit(s.L);
    a.done = true;
    h = a.pt(16, -84);
    s.air.pic("thanks", '<path d="M-34,16L-44,30L-18,19" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200" stroke-linejoin="round"/><rect x="-46" y="-19" width="92" height="38" rx="12" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/><path d="M-37,16L-41,24L-20,16Z" fill="#fffaf0"/><text x="0" y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#7b181d" font-family="Georgia,serif">Grātiās!</text>', h[0] + 48, h[1] - 21, t, 1);
    if (d && d.folk) { d.p.look = [-0.6, 0]; if (s.q > 0.6) { d.p.eyes = "happy"; d.p.mouth = "smile"; d.p.blush = 1; } d.p.n = mix2(N0, [-6, -42], w(s, 0.7, 1)); s.air.pic("heart", '<path d="M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z" fill="#e2584f" stroke="' + LINE + '" stroke-width="1.500"/>', mix(a.x + 24, d.x - 14, w(s, 0.4, 1)), GY - 62 - 24 * Math.sin(Math.PI * w(s, 0.4, 1)), 1.5 * w(s, 0.35, 0.5), 1); }
  } }
});
/* a picture turned about its own middle, like a leaf: k from -1 to 1 */
function turned(b, k) {
  var g = b.turn || b.root || b.g, t;
  if (!g || !g.getAttribute) { return; }
  t = (g.getAttribute("transform") || "").replace(/ scale\([-0-9.]+ 1\)$/, "");
  g.setAttribute("transform", t + " scale(" + n(Math.abs(k) < 0.06 ? 0.06 : k) + " 1)");
}
FX.seem = FX.be;
})(typeof window === "undefined" ? global : window);
