/* The deeds that only chapters 39 and 40 ask for (2.45): to change something, and to explain it. Written like those of deeds.js. */
(function (root) {
"use strict";
var A = root.Acts, T = A && A.Bits, FX = A && A.FX, K = A && A.Cast, G = A && A.Stg; if (!T || !FX || !K || !G) { return; }
var Sv = K.S, C = K.C, LINE = C.LINE, E = G.E, u = G.u, mix = G.mix, P = K.P, S = K.S, n = K.n, GY = T.GY;
function w(s, a, b, e) { return u(s.q, a, b, e); }
function mix2(a, b, x) { return [mix(a[0], b[0], x), mix(a[1], b[1], x)]; }
/* two arrows that run round in a circle */
var TURN = Sv("M-27,-6A28,28 0 0 1 22,-17M27,6A28,28 0 0 1 -22,17", LINE, 7.5) + Sv("M-27,-6A28,28 0 0 1 22,-17M27,6A28,28 0 0 1 -22,17", "#e2a93c", 4) +
  P("#e2a93c", "M15,-24L30,-20L22,-7Z", 1.8) + P("#e2a93c", "M-15,24L-30,20L-22,7Z", 1.8);
FX.change = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), t = w(s, 0.35, 1.25), m;
  if (a.folk) {
    a.p.F = mix2([15.5, -23], [30, -58 + 4 * Math.sin(s.L * 6) * (1 - t)], v);
    a.p.n = mix2([-16, -23], [8, -50], v);
    a.p.look = [0.8, -0.1];
    a.p.mouth = t > 0.9 ? "open" : "smile";
    a.p.eyes = t > 0.95 ? "happy" : "open";
  } else { a.stand(s, a.x, s.in(a)); }
  if (!b || b.folk) { return; }
  /* it turns once about itself, and comes round as something new */
  b.sx0 = b.sx0 || b.sx;
  b.sx = b.sx0 * Math.max(0.04, Math.abs(Math.cos(Math.PI * t)));
  b.stand(s, b.x, s.in(b));
  m = b.mid();
  s.air.pic("turn", TURN, m[0], m[1], Math.max(0.9, Math.min(1.5, (b.up + b.dn) / 44)) * v * (1 - w(s, 1.25, 1.6)), 1, 330 * w(s, 0.2, 1.4));
  s.air.burst("new", s.V + 1.2, m[0], b.top()[1]);
  s.air.pic("fresh", A.Pic.SIGN.novus, m[0] + b.w / 2 + 4, b.top()[1] + 4, 1.3 * w(s, 1.15, 1.5, E.back), 1);
} };
/* a tangled thread, and the same thread in good order */
var KNOT = "M-20,3C-14,-14 2,-16 6,-4C9,8 -9,12 -11,1C-12,-10 12,-14 17,-3C21,8 4,13 -1,4C-5,-4 10,-10 20,-6";
FX.explain = { f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.3), t = w(s, 0.9, 1.2), h, q, z;
  if (!a.folk) { return; }
  a.p.F = mix2([15.5, -23], [34, -56 + 4 * Math.sin(s.L * 4)], v);
  a.p.mouth = v > 0.3 ? (Math.sin(s.L * 9) > -0.2 ? "open" : "o") : "smile";
  a.p.lean = 3 * v;
  a.p.look = [0.8, 0];
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -72);
  if (b) { if (b.folk) { b.p.look = [0.5, 0]; } else if (!b.set) { b.stand(s, b.x, s.in(b)); } }
  q = s.air.say("clear", w(s, 0.1, 0.45, E.back), h[0], h[1] + 2, a.f, "", ["", 60, 30, 30]);
  z = w(s, 0.15, 0.5, E.back);
  s.air.pic("knot", Sv(KNOT, C.REDD, 2.6), q[0], q[1], 0.95 * z * (1 - t), 1, 8 * Math.sin(s.L * 9) * (1 - t));
  s.air.pic("order", Sv("M-18,-10H8M-18,-1H8M-18,8H2", LINE, 2.8) + Sv("M9,7L13,11L21,0", "#2f7a4a", 3.6), q[0], q[1], t, 1);
  if (d && d.folk) {
    d.p.look = [0.8, -0.2];
    d.p.eyes = t > 0.8 ? "happy" : "wide";
    d.p.mouth = t > 0.8 ? "open" : "o";
    s.air.pic("bulb", A.Pic.SIGN.sapiens, d.x + 26, d.top()[1] + 2, 1.3 * w(s, 1.25, 1.55, E.back), 1);
    s.air.burst("got", s.V + 1.3, d.x, d.top()[1] - 2);
  }
} };
/* chained to a bad thing, and the chain breaks */
FX.unchain = { pos: [-120, 20], f: function (s) {
  var a = s.A, b = s.B, k = s.T, v = u(s.q, 0, 0.35, E.back), go = u(s.q, 0.5, 0.85), i, h = "", x, y, x1, z;
  if (!b || !b.folk || !k) {
    FX.free.f(s);
    /* "urbem metū līberat": the bad thing keeps watch beside the cage, and goes away when it opens */
    if (b && k) { s.loose = [b.x + (b.wide || b.w) / 2 + 48 + 22 * go, GY - 62 + 2.6 * Math.sin(s.L * 1.8) - 10 * go, Math.max(s.in(k), s.in(b)), 14 * go, 1 - 0.5 * go]; }
    return;
  }
  if (a.folk) { a.p.F = mix2([15.5, -23], [36, -50], v); if (s.q > 1) { a.p.eyes = "happy"; } } else { a.stand(s, a.x, s.in(a)); a.at(a.now[0] + 8 * v * (1 - go), a.now[1], a.now[2] * (1 + 0.08 * v)); s.air.burst("law", s.V + 0.1, a.x + 34, GY - 74, "spark"); }
  z = Math.min(170, b.x + (b.wide || b.w) / 2 + 62);
  k.x = z;
  s.loose = [z + 14 * go, mix(GY - 66 + 2.6 * Math.sin(s.L * 1.8), GY - 24, go * go), Math.max(s.in(k), s.in(b)), 26 * go, 1 - 0.45 * go];
  k.now = s.loose.slice(0, 3);
  x = b.p.x == null ? b.x : b.p.x;
  y = GY - 34;
  x1 = k.now[0] - 26;
  for (i = 0; i < 6; i++) { h += '<ellipse cx="' + n(mix(x + 16, x1, (i + 0.5) / 6) + (i < 3 ? -7 : 7) * go) + '" cy="' + n(mix(y, k.now[1], (i + 0.5) / 6) + 5 * Math.sin(Math.PI * (i + 0.5) / 6) + 34 * go * go) + '" rx="7" ry="' + (i % 2 ? 2.6 : 4.6) + '" fill="none" stroke="#5b6470" stroke-width="3"/>'; }
  for (i = 0; i < 21; i++) { s.air.hide("chain" + i); }
  s.air.pic("chain" + Math.round(go * 20), h, 0, 0, 1, 1 - 0.75 * go, 0, s.c.front);
  if (go < 0.4) { b.p.mouth = "frown"; b.p.brow = -13; b.p.F = [19, -36]; b.p.n = [-4, -36]; b.p.lean = 4; } else { b.p.mouth = "open"; b.p.eyes = "happy"; b.p.F = [23, -77]; b.p.n = [-23, -77]; b.p.nb = -1; b.p.sky = 14 * Math.max(0, Math.sin(Math.PI * u(s.t, s.V + 0.8, s.V + 1.3))) + 10 * Math.max(0, Math.sin(Math.PI * u(s.t, s.V + 1.4, s.V + 1.8))); }
  s.air.burst("open", s.V + 0.6, b.x + 30, GY - 60);
} };
/* the one gives the words, and the other says them */
FX.through = { pos: [-110, 40], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.35, E.back), i, r, h, g = u(s.q, 0.7, 1);
  if (!b || !b.folk) { return; }
  if (a.folk) { a.p.F = mix2([15.5, -23], [33, -58], v); a.p.mouth = s.q > 0 && s.q < 1 ? "open" : "smile"; } else { a.stand(s, a.x, s.in(a)); }
  for (i = 0; i < 4; i++) {
    r = s.q > 0 ? (s.L * 0.5 + i / 4) % 1 : 0;
    s.air.pic("ray" + i, '<path d="' + K.star(0, 0, 6, 2.4) + '" fill="#e2a93c" stroke="#8a5a16" stroke-width="1"/>', mix(a.x + 34, b.x - 20, r), mix(GY - 76, GY - 84, r) - 16 * Math.sin(Math.PI * r), 1 + 0.3 * Math.sin(Math.PI * r), s.q > 0 ? Math.sin(Math.PI * r) : 0);
  }
  b.p.look = s.q < 0.7 ? [-0.8, -0.2] : [0.8, 0];
  if (s.q > 0.7) { b.p.F = mix2([15.5, -23], [30, -50], g); b.p.mouth = Math.sin(s.L * 9) > -0.2 ? "open" : "smile"; }
  h = '<path d="M-22,17L-38,32L-6,19" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200" stroke-linejoin="round"/><rect x="-34" y="-20" width="68" height="40" rx="10" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/><path d="M-24,17L-30,24L-8,17Z" fill="#fffaf0"/>' +
    S("M-22,-8H22M-22,0H22M-22,8H8", "#b3202a", 3) + '<path d="' + K.star(24, 10, 7, 2.8) + '" fill="#e2a93c" stroke="#8a5a16" stroke-width="1"/>';
  s.air.pic("say", h, b.x + 66, GY - 116, G.pop(s.t, s.V + 0.85), 1);
} };
/* a thing is moved: he leans on it, and it slides away */
FX.shove = { pos: [-70, 6], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, -0.2, 0.2), g = u(s.q, 0.25, 1.5), x;
  if (!b || !a.folk) { FX.delight.f(s); return; }
  if (s.stone == null) { s.stone = b.x; }
  x = s.stone + 92 * g;
  b.stand(s, x, s.in(b));
  if (b.fl === "h") { b.unblock(); b.at(x, GY + 4 - 1.7 * b.dn, 1.7 * s.in(b), 7 * Math.sin(Math.PI * 3 * g)); }
  a.p.x = mix(a.x, s.stone - (b.w * b.now[2]) / 2 - 30, v) + 92 * g;
  a.p.F = mix2([15.5, -23], [32, -34], v);
  a.p.n = mix2([-16, -23], [26, -28], v);
  a.p.lean = 13 * v * (1 - u(s.q, 1.5, 1.8));
  a.p.mouth = s.q > 1.6 ? "open" : v > 0.5 ? "grit" : "flat";
  if (g > 0 && g < 1) { a.walk(92 * g, 1); }
  s.air.dust(g > 0 && g < 0.98 ? 0.7 : 0, x - (b.w * b.now[2]) / 2, GY + 2, -1);
} };
/* to feel: it is there in the breast, and the hand goes to it */
FX.feel = { f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), k = 1 + 0.09 * Math.sin(s.L * 5) * v, p, sad = b && /^(dolor|ira|metus|cura)$/.test(b.o.art || "");
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  a.p.F = mix2([15.5, -23], [7, -47], v);
  a.p.n = mix2([-16, -23], [2, -42], v);
  a.p.head = 6 * v;
  a.p.look = [0.4, 0.7];
  a.p.mouth = sad ? "flat" : "smile";
  a.p.brow = sad ? 7 * v : 0;
  a.p.eyes = v > 0.6 ? (sad ? "sad" : "happy") : "open";
  a.commit(s.L);
  a.done = true;
  if (!b || b.folk) { return; }
  p = a.pt(6, -46);
  b.at(mix(b.x, p[0] + 40, v), mix(GY - 60, p[1] - 22, v) + b.up * 0.3, 0.95 * k * s.in(b));
  s.air.pic("felt", Sv("M-13,8Q-5,1 3,-2", LINE, 5) + Sv("M-13,8Q-5,1 3,-2", "#c1272d", 2.8) + P("#c1272d", "M-20,13L-9,10L-15,1Z", 1.4), p[0] + 14, p[1] - 8, 1.1 * w(s, 0.35, 0.7, E.back), 1);
} };
/* to owe: he has it from the other one, and the debt stands */
FX.owe = { pos: [-104, -52], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.45), g = w(s, 0.5, 1.2), p, x0, x1;
  if (!a.folk || !d || !b || b.folk) { return; }
  a.p.F = mix2([15.5, -23], [30, -50], v);
  a.p.n = mix2([-16, -23], [5, -46], w(s, 0.9, 1.3));
  a.p.head = 9 * w(s, 1, 1.4);
  a.p.look = [0.8, 0.1];
  a.p.eyes = s.q > 1.2 ? "happy" : "open";
  a.commit(s.L);
  a.done = true;
  if (d.folk) { d.p.F = mix2([15.5, -23], [28, -46], v * (1 - w(s, 1.1, 1.6))); d.p.look = [0.8, 0]; d.p.mouth = "smile"; if (s.q > 1) { d.p.eyes = "happy"; } }
  p = a.pt(33, -56);
  b.at(mix(d.x - 40, p[0] + b.w * 0.36, v), p[1] - 6, 0.95 * s.in(b));
  x0 = d.x - 24;
  x1 = p[0] + b.w * 0.8;
  if (x0 - x1 > 20) {
    s.air.pic("came", Sv("M" + n(x0 - (x0 + x1) / 2) + ",4Q0,-30 " + n(x1 + 8 - (x0 + x1) / 2) + ",-2", "#2f6d80", 3.4).replace("/>", ' stroke-dasharray="7 6"/>') + P("#2f6d80", "M" + n(x1 - (x0 + x1) / 2) + ",4L" + n(x1 + 5 - (x0 + x1) / 2) + ",-10L" + n(x1 + 14 - (x0 + x1) / 2) + ",0Z", 1.4),
      (x0 + x1) / 2, GY - 86, g > 0 ? 1 : 0, g);
  }
} };
/* over the sea from one city to the other */
FX.voyage = { set: "mare", f: function (s) {
  var a = s.A, g = u(s.t, s.go, s.V + 2, E.sine), x = mix(-46, 44, g), y = GY + 8 + 2.500 * Math.sin(s.L * 1.7), r = 2 * Math.sin(s.L * 1.7 + 1), z = 1.5;
  [s.from, s.to].forEach(function (e, i) { if (e && !e.folk) { e.x = i ? 158 : -158; } });
  s.air.pic("mast", A.Pic.X.navis[0], x, y, z, 1, r, s.c.back);
  if (a.folk) { a.p.x = x + 8; a.p.y = y - 17; a.p.sh = 0; a.p.F = [24, -72]; a.p.eyes = s.q > 0.8 ? "happy" : "open"; a.p.mouth = "open"; }
  s.air.pic("hull", P("#a8713c", "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    Sv("M-39,-12H41", "#6f4524", 1.8, 0.8) + Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6), x, y, z, 1, r, s.c.front);
  s.air.pic("foam", Sv("M-74,0Q-58,-8 -42,0T-10,0T22,0T54,0T80,0", "#fff", 4), x + 6 * Math.sin(s.L * 2), y + 4, 1, 0.9, 0, s.c.front);
} };
})(typeof window === "undefined" ? global : window);
