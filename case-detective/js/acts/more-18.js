/* More sentences that act themselves out (2.47), part 18: from one place to another, keeping away from a place, and ferō. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
function find(W, lem, r) { var i; for (i = 0; i < W.length; i++) { if (W[i].lemma === lem && (!r || W[i].r === r)) { return i; } } return -1; }
/* the lemmas of the words that have a case or are verbs, in the order of the alphabet */
function has(W, list) { return W.filter(function (x) { return x.r; }).map(function (x) { return x.lemma + "/" + x.r; }).sort().join(" ") === list.split(" ").sort().join(" "); }

/* ---- the forms of ferō and its family that the table does not know: "ferret", "adferrētur", "cōnfert" */
var form0 = A.form, SUBJ = "m s t mus tis nt".split(" "), SUBP = "r ris tur mur minī ntur".split(" ");
A.form = function (lem, f, more, tag) {
  var r = form0.apply(A, arguments), w, m, i;
  if (r || !/^(ad|cōn)?ferō$/.test(lem)) { return r; }
  w = low(f);
  m = /^(ad|cōn)?ferr([eē])(m|s|t|mus|tis|nt|r|ris|tur|mur|minī|ntur)$/.exec(w);
  if (m && (m[1] || "") + "ferō" === lem) {
    if ((i = SUBJ.indexOf(m[3])) >= 0) { return { t: "im", p: i + 1, sub: "im" }; }
    return { t: "im", p: SUBP.indexOf(m[3]) + 1, pass: true, sub: "im" };
  }
  return lem === "cōnferō" && w === "cōnfert" ? { t: "pr", p: 3 } : null;
};


/* ---- new deeds */
var FX = A.FX, P = K.P, Sv = K.S, C = K.C, u = G.u, E = G.E, mix = G.mix, mix2 = T.mix2, GY = T.GY, LINE = C.LINE, F0 = [15.5, -23], N0 = [-16, -23], n = K.n;
function w(s, a, b, e) { return u(s.q, a, b, e); }
function deed(name, o) { if (!FX[name]) { FX[name] = o; } }
/* the sea with nothing on it, for a way that begins and ends at a coast */
A.Sets.SET.sea18 = function () { return A.Sets.SET.mare(); };
Lex.PLACE["@Italia"] = ["sea18", "italia"];
Lex.PLACE["@aqua"] = ["sea18", "lacus"];
/* a meadow without a road: who is kept off the road or the fields does not stand on them */
A.Sets.SET.lea18 = function () { return A.Sets.SET.via().replace(/<path d="M-400,(183|210)Q0,[^>]*>/g, ""); };
Lex.PLACE["@via"] = ["lea18", "via"];
Lex.PLACE["@ager"] = ["lea18", "ager"];
var HULL = P("#a8713c", "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") + Sv("M-39,-12H41", "#6f4524", 1.8, 0.8) +
  Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6);
/* the water in front: a band of waves that hides what is below it */
function water(s, y) {
  var d = "M-440,0", i;
  for (i = 0; i < 22; i++) { d += "q10,-7 20,0t20,0"; }
  s.air.pic("water", '<path d="' + d + 'V120H-440Z" fill="#6dabbf"/><path d="' + d + '" fill="none" stroke="#e9f6f4" stroke-width="3"/>' +
    Sv("M-190,26q9,-5 18,0q9,5 18,0M-70,44q9,-5 18,0q9,5 18,0M36,24q9,-5 18,0q9,5 18,0M150,42q9,-5 18,0q9,5 18,0M-150,58q9,-5 18,0M90,60q9,-5 18,0", "#e9f6f4", 2.2, 0.7), 8 * Math.sin(s.L * 1.1), y, 1, 1, 0, s.c.front);
}
/* from the one coast to the other */
deed("crossing", { walk: true, f: function (s) {
  var a = s.A, x0 = -46, x1 = 46, g = u(s.t, s.V - 0.6, s.V + 1.9, E.sine), x = mix(x0, x1, g), y = GY + 10 + 2.5 * Math.sin(s.L * 1.7), r = 2 * Math.sin(s.L * 1.7 + 1), z = 1.34,
    land = '<path d="M-74,14C-66,-6 -44,-12 0,-12C44,-12 66,-6 74,14C70,22 -70,22 -74,14Z" fill="#ecd49a" stroke="#fffaf0" stroke-width="3"/><path d="M-54,1C-40,-9 40,-9 54,1C30,5 -30,5 -54,1Z" fill="#a9bf80"/>', d = "", i;
  s.from.x = -150;
  s.to.x = 150;
  s.air.pic("land0", land, s.from.x, GY - 2, 1, 1, 0, s.c.marks);
  s.air.pic("land1", land, s.to.x, GY - 2, 1, 1, 0, s.c.marks);
  s.from.at(s.from.x, GY - 4, 0.92);
  s.to.at(s.to.x, GY - 4, 0.92);
  /* the way it has gone */
  for (i = 0; i * 9 < x - 38 + 104; i++) { d += "M" + n(-104 + i * 9) + ",0h.1"; }
  s.air.pic("way", '<path fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>', 0, GY + 16, 1, g > 0.02 ? 0.95 : 0, 0, s.c.back).firstChild.setAttribute("d", d);
  s.air.pic("mast", X.navis[0], x, y, z, 1, r, s.c.back);
  if (a.folk) { a.f = 1; a.p.x = x + 8; a.p.s = 0.74; a.p.y = y - 15; a.p.sh = 0; a.p.F = [24, -72 + 3 * Math.sin(s.L * 6)]; a.p.eyes = s.q > 1.6 ? "happy" : "open"; a.p.mouth = "open"; }
  s.air.pic("hull", HULL, x, y, z, 1, r, s.c.front);
  s.air.pic("foam", Sv("M-52,0Q-42,-6 -32,0T-12,0T8,0T28,0T48,0", "#fff", 3.4), x + 4 * Math.sin(s.L * 2), y + 5, 1, 0.9, 0, s.c.front);
  s.air.burst("glad", s.V + 1.9, s.to.x, GY - 74);
} });
/* out of the ship, into the water */
var DROPS = '<path d="M-26,0C-30,-18 -22,-30 -30,-40C-14,-32 -14,-16 -10,-4ZM-8,-2C-10,-24 -2,-40 -4,-54C8,-38 8,-20 6,-2ZM12,-4C16,-18 26,-26 32,-38C36,-22 30,-8 26,0Z" fill="#bfe3ee" stroke="#fffaf0" stroke-width="2"/>';
deed("overboard", { walk: true, f: function (s) {
  var a = s.A, sx = -112, y = GY + 4 + 2.5 * Math.sin(s.L * 1.7), r = 2 * Math.sin(s.L * 1.7 + 1), z = 1.75, top = GY - 4, last = Math.max(1, a.m - 1);
  s.from.x = sx;
  s.from.show(0);
  s.to.x = 176;
  s.to.show(0);
  s.air.pic("mast", X.navis[0], sx, y, z, 1, r, s.c.back);
  if (a.folk) {
    a.f = 1;
    a.x = mix(sx + 14, 74, w(s, 0.2, 0.9));
    a.p.x = a.x;
    a.p.y = 0;
    a.p.sh = 0;
    a.p.each = function (q, i) {
      var t0 = 0.05 + 0.4 * i, g = u(s.q, t0, t0 + 0.75), v = u(s.q, t0 + 1, t0 + 1.4, E.back), x0 = sx + 34 - 42 * i, x1 = mix(116, 30, i / last), X0, Y0;
      if (v > 0) {
        X0 = x1;
        Y0 = mix(top + 96, top + 46, v) + 2.5 * Math.sin(s.L * 2.2 + i * 2);
        q.rot = 4 * Math.sin(s.L * 1.8 + i);
        q.F = [27, -76 + 5 * Math.sin(s.L * 7 + i)];
        q.n = [-25, -74 + 5 * Math.sin(s.L * 7 + i + 1)];
        q.nb = -1;
        q.mouth = "o";
        q.eyes = "wide";
      } else {
        X0 = mix(x0, x1 - 30, g);
        Y0 = mix(y - 20, top + 60, g * g) - 22 * 4 * g * (1 - g);
        q.rot = 150 * g;
        q.o = g >= 1 ? 0 : 1;
        if (g > 0) { q.mouth = "shout"; q.eyes = "wide"; q.F = [25, -74]; q.n = [-25, -72]; q.nb = -1; }
      }
      q.ddx = X0 - a.off(i) - a.p.x;
      q.sky = -Y0;
    };
    for (var i = 0; i < a.m; i++) {
      var t1 = 0.05 + 0.4 * i + 0.68, k = u(s.q, t1, t1 + 0.5), sc = Math.sin(Math.PI * Math.min(1, k * 1.05));
      s.air.pic("drops" + i, DROPS, mix(116, 30, i / last), top + 4, k > 0 && k < 1 ? 0.4 + 0.9 * sc : 0, k > 0 && k < 1 ? 1 : 0, 0, s.c.front);
      s.air.pic("ring" + i, '<ellipse rx="34" ry="6" fill="none" stroke="#fffaf0" stroke-width="2.600"/>', mix(116, 30, i / last), top + 12, 1 + 0.08 * Math.sin(s.L * 2.4 + i), k >= 0.5 ? 0.9 : 0, 0, s.c.fx);
    }
  }
  s.air.pic("hull", HULL, sx, y, z, 1, r, s.c.front);
  water(s, top);
} });
/* hope stays with them: it could go away, but it does not */
deed("abide", { pos: [-26, 84], nest: function () { return; }, f: function (s) {
  var a = s.A, b = s.B, v = w(s, -0.1, 0.3), g = w(s, 0.2, 0.7), k = w(s, 0.8, 1.1, E.back), y, gx = -158, h = "", i;
  if (a.folk || !b) { return; }
  a.stand(s, a.x, s.in(a));
  y = a.now[1];
  for (i = 0; i < 10; i++) { h += "M" + n(40 * Math.cos(i * Math.PI / 5)) + "," + n(40 * Math.sin(i * Math.PI / 5)) + "L" + n(49 * Math.cos(i * Math.PI / 5)) + "," + n(49 * Math.sin(i * Math.PI / 5)); }
  s.air.pic("rays", Sv(h, "#e2a93c", 4), a.x, y, 1 + 0.04 * Math.sin(s.L * 3), w(s, 1, 1.4), 10 * s.L, s.c.marks);
  if (s.neg) {
    s.air.pic("path", Sv("M0,0H" + n(gx + 34 - a.x + 42), "#7b181d", 3.4).replace("/>", ' stroke-dasharray="2 8"/>'), a.x - 42, y, 1, g * 0.8, 0, s.c.marks);
    s.air.pic("ghost", '<g opacity=".5">' + X[a.o.art][0] + "</g>", mix(a.x - 40, gx, g), y, 0.95 * (g > 0.02 ? 1 : 0), 1, 0, s.c.back);
    s.air.pic("cross", Sv("M-24,-24L24,24M24,-24L-24,24", LINE, 11) + Sv("M-24,-24L24,24M24,-24L-24,24", "#c1272d", 7), gx, y, k, 0.92);
  }
  if (b.folk) {
    b.f = -1;
    b.p.F = mix2(F0, [27, -58], v);
    b.p.look = [0.9, -0.2];
    if (s.q > 1) { b.p.eyes = "happy"; b.p.mouth = "open"; b.p.blush = 1; }
  } else { b.stand(s, b.x, s.in(b)); }
} });
/* hope comes to them and shines, and they stand up straight again */
deed("hearten", { pos: [-92, 52], f: function (s) {
  var a = s.A, b = s.B, g = w(s, 0, 0.7, E.io), h = "", i, x, y;
  if (a.folk || !b || !b.folk) { return; }
  a.stand(s, a.x, s.in(a));
  x = mix(a.x, b.x - b.wide / 2 - 34, g);
  y = a.now[1] - 14 * Math.sin(Math.PI * g);
  a.at(x, y, 1);
  for (i = 0; i < 10; i++) { h += "M" + n(40 * Math.cos(i * Math.PI / 5)) + "," + n(40 * Math.sin(i * Math.PI / 5)) + "L" + n(49 * Math.cos(i * Math.PI / 5)) + "," + n(49 * Math.sin(i * Math.PI / 5)); }
  s.air.pic("rays", Sv(h, "#e2a93c", 4), x, y, 0.9 + 0.04 * Math.sin(s.L * 3), w(s, 0.6, 0.9), 10 * s.L, s.c.marks);
  b.f = -1;
  b.p.look = [0.8, -0.1];
  if (s.q > 0.7) {
    b.p.eyes = "happy"; b.p.mouth = "open"; b.p.blush = 1;
    b.p.F = [22, -76 + 4 * Math.sin(s.L * 7)];
  } else { b.p.mouth = "frown"; b.p.brow = -13; b.p.head = 5; }
} });
/* on the back of an elephant */
deed("ridden", { walk: true, pos: [-70, -70], f: function (s) {
  var a = s.A, b = s.B, g = u(s.t, s.V - 0.1, s.V + 2.2, E.sine), x = mix(-52, 44, g), go = g > 0 && g < 1 ? 1 : 0, z = 1.38, y = GY + 8 - Math.abs(2.4 * Math.sin(s.L * 6)) * go, up = u(s.t, b.t0, b.t0 + 0.5);
  if (a.folk || !b || !b.folk) { return; }
  a.x = x;
  a.at(x, y, z / 1.12, go * 1.2 * Math.sin(s.L * 6));
  b.f = 1;
  b.z = 0.54;
  b.wide = 96;
  b.x = x - 22;
  b.p.x = b.x;
  b.p.s = 0.54;
  b.p.y = mix(y - 122, y - 71, u(s.t, b.t0, b.t0 + 0.45, E.in)) - 2 * Math.abs(Math.sin(s.L * 6 + 1)) * go;
  b.p.o = up > 0.05 || b.t0 < 0.35 ? 1 : 0;
  b.p.sh = 0;
  b.p.sky = 0;
  b.p.each = function (q, i) { q.sky = i % 2 ? -2 : 0; if (s.q > 0.6 && i % 2 === 0) { q.F = [22, -76 + 4 * Math.sin(s.L * 8 + i)]; q.eyes = "happy"; } q.mouth = s.q > 0.2 ? "open" : "smile"; };
  s.air.dust(go * 0.8, x - 60, GY + 12, -1);
} });
/* in a litter, on the shoulders of others (nobody says who they are) */
var POSTS = Sv("M-42,0V-78M42,0V-78", LINE, 6.4) + Sv("M-42,0V-78M42,0V-78", "#a8713c", 3.6) + P("#f6ecd2", "M-40,-76H40V-2H-40Z", 0, 0.5) + P("#c1272d", "M-41,-76C-26,-60 -34,-34 -41,-22ZM41,-76C26,-60 34,-34 41,-22Z", 1.8),
  ROOF = P("#b3202a", "M-52,-74L-36,-88H36L52,-74Z", 2.2) + Sv("M-50,-74H50", "#e2a93c", 3.4), SEAT = Sv("M-36,14V22M36,14V22", LINE, 4.4) + P("#c98d4f", "M-46,-16H46V15H-46Z", 2.2) + Sv("M-46,-10H46M-46,9H46", "#e2a93c", 2.2),
  POLE = Sv("M-112,0H112", LINE, 8) + Sv("M-112,0H112", "#a8713c", 4.6);
deed("litter", { walk: true, pos: [0, 0], f: function (s) {
  var a = s.A, b = s.B, m = s.play.m, z = s.rear || (s.rear = new T.Folk(s.c.fig, { kind: "folk", who: a.o.who, num: 1, adj: [], all: [] })), g = u(s.t, s.V - 0.2, s.V + 2, E.sine), x = mix(-56, 56, g), go = g > 0 && g < 1 ? 1 : 0,
    y = GY - 50 - 1.5 * Math.sin(s.L * 9) * go, k = 0.88;
  if (!a.folk || !b || !b.folk) { return; }
  if (s.at && s.at.a) { s.at.at(0, GY, 1, 0, 0); s.at.x = 0; }
  if (m.at && m.at.lem === "urbs") {
    s.air.pic("houses0", X.urbsin[0], -96, GY - 12, 1.36, 1, 0, s.c.marks);
    s.air.pic("houses1", X.urbsin[0], 84, GY - 12, 1.36, 1, 0, s.c.marks);
  }
  [[a, 78], [z, -78]].forEach(function (q, i) {
    var e = q[0];
    if (i) { e.p = { mouth: "smile", look: [0.8, 0] }; }
    e.f = 1;
    e.x = e.p.x = x + q[1];
    e.p.s = 0.8;
    e.p.F = [16, -55];
    e.p.n = [-9, -54];
    if (go) { e.walk(x + 56, 1); }
  });
  z.commit(s.L);
  s.air.pic("posts", POSTS, x, y - 2, k, 1, 0, s.c.back);
  b.f = 1;
  b.x = b.p.x = x;
  b.p.s = 0.6;
  b.p.y = y + 12;
  b.p.sh = 0;
  b.p.sky = 0;
  b.p.F = [24, -60 + 3 * Math.sin(s.L * 5)];
  b.p.mouth = s.q > 0.6 ? "open" : "smile";
  s.air.pic("pole", POLE, x, y, 0.94, 1, 0, s.c.front);
  s.air.pic("seat", SEAT, x, y, k, 1, 0, s.c.front);
  s.air.pic("roof", ROOF, x, y - 2, k, 1, 0, s.c.front);
  s.air.dust(go * 0.6, x - 100, GY + 2, -1);
} });
/* a child on the back of an older one */
deed("piggyback", { walk: true, pos: [0, 0], f: function (s) {
  var a = s.A, b = s.B, j = u(s.q, -0.15, 0.3), g = u(s.q, 0.35, 2.1, E.sine), x = mix(-56, 58, g), go = g > 0 && g < 1 ? 1 : 0, bob = Math.abs(2 * Math.sin(s.L * 8)) * go;
  if (!a.folk || !b || !b.folk) { return; }
  a.f = 1;
  a.x = a.p.x = x;
  a.p.s = 0.96;
  b.p.s = 0.76;
  a.p.lean = 9 * j;
  a.p.F = mix2(F0, [20, -40], j);
  a.p.n = mix2(N0, [-7, -36], j);
  a.p.nb = -1;
  if (go) { a.walk(x + 56, 1); }
  a.p.mouth = s.q > 0.3 ? "open" : "smile";
  b.f = 1;
  b.x = b.p.x = mix(x - 54, x - 33, j);
  b.p.y = GY - 45 * j - 20 * 4 * j * (1 - j) - bob;
  b.p.sh = j > 0.05 ? 0 : 1;
  b.p.lean = 7 * j;
  b.p.head = -5 * j;
  b.p.F = mix2(F0, [27, -30], j);
  b.p.n = mix2(N0, [24, -32], j);
  if (j > 0) { b.p.lf = [mix(6, 19, j), mix(0, 9, j), -14 * j]; b.p.ln = [mix(-6, 12, j), mix(0, 6, j), -14 * j]; }
  if (s.q > 0.5) { b.p.eyes = "happy"; b.p.mouth = "open"; b.p.blush = 1; }
  /* his arm over the shoulder, his leg at the side, where the other one holds it */
  var k = K.WHO[b.o.who[0]], arm = "M-25,-67C-17,-69 -6,-61 3,-46", leg = "M-24,-40C-12,-43 0,-42 5,-37L8,-24";
  s.air.pic("holds", Sv(leg, LINE, 9.6) + Sv(leg, k.sk, 5.6) + P(k.shoe || k.sk, "M4,-25C3,-19 4,-18 7,-18H14C16,-18 15,-22 11,-23L11,-25Z", 1.7) + Sv(arm, LINE, 11) + Sv(arm, k.sl, 7) +
    '<circle cx="4" cy="-44" r="4.200" fill="' + k.sk + '" stroke="' + LINE + '" stroke-width="1.900"/>', x, GY - bob, 1, j > 0.85 ? 1 : 0, 0, s.c.front);
  s.air.dust(go * 0.7, x - 24, GY + 2, -1);
} });
/* two books side by side: are they the same? */
deed("collate", { pos: [-122, 74], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.4), k, i, d = 50, y;
  if (!b || b.folk || !a.folk) { FX.compare.f(s); return; }
  b.at(b.x, GY - 60, 1, 0, 0);
  b.unblock();
  if (!s.pair) { s.pair = [0, 1].map(function () { var o = new T.Item(s.c.front, { art: b.o.art, flag: b.o.flag, num: 1, adj: [] }, 1.12); o.t0 = b.t0; return o; }); }
  for (i = 0; i < 2; i++) { k = s.pair[i]; k.stand(s, b.x + (i ? d : -d) * mix(1.15, 1, v), s.in(k)); }
  y = k.now[1];
  a.p.F = mix2(F0, [34, -58], v);
  a.p.n = mix2(N0, [9, -50], v);
  a.p.look = [0.9, 0.2 + 0.5 * Math.sin(s.L * 2.2)];
  a.p.head = 4 * Math.sin(s.L * 2.2) * v;
  a.p.mouth = "flat";
  s.air.pic("versus", Sv("M-24,0H24M-16,-8L-25,0L-16,8M16,-8L25,0L16,8", "#fffaf0", 9) + Sv("M-24,0H24M-16,-8L-25,0L-16,8M16,-8L25,0L16,8", "#2f6d80", 4.6), b.x, y, 0.98 * w(s, 0.2, 0.5, E.back) * (1 + 0.05 * Math.sin(s.L * 4)), 1);
  s.air.pic("same", '<circle r="17" fill="#f3c659" stroke="' + LINE + '" stroke-width="2.200"/><text y="9" text-anchor="middle" font-size="26" font-weight="800" fill="#7b181d" font-family="Georgia,serif">?</text>', b.x, y - 46 + 2 * Math.sin(s.L * 1.8), w(s, 0.5, 0.8, E.back), 1);
} });
/* away from more than one field */
deed("keepoff2", { pos: [-28, 122], f: function (s) {
  FX.keepoff.f(s);
  if (s.from && !s.from.folk) { s.air.pic("second", X[s.from.o.art][0], s.from.x - 26, GY - 30, 1.02, 1, 0, s.c.marks); }
} });

/* one kind of sentence after the other: each function gives a scene, or null */
/* (FIRST: before the older stage is asked, where that one would show less) */
var KINDS = [], FIRST = [];
function again(W, J, en, f) { var V = W.map(copy); f(V); return stage0(V, { l: J.l.map(function (l) { return l.slice(); }), box: J.box }, en); }

/* "viā prohibet", "agrīs prohibet": he stands between them and the road */
KINDS.push(function (W, J, en) {
  var v = find(W, "prohibeō", "verb"), p = -1;
  W.forEach(function (x, i) { if (x.r === "sep" && /^(via|ager)$/.test(x.lemma)) { p = i; } });
  if (v < 0 || p < 0 || W.filter(function (x) { return x.r === "acc"; }).length !== 1 || J.box && J.box.length) { return null; }
  return again(W, J, en, function (V) { V[p].job = "from"; V[p].lemma = "@" + V[p].lemma; if (/(īs|ibus)$/.test(low(V[p].w))) { V[v].deed = "keepoff2"; } });
});

/* one verb, and exactly these words with it: [the words, the deed, what else is turned] */
[["Graecia/from Italia/acc nāvigō/verb", "crossing", function (V) { V[find(V, "Italia")].lemma = "@Italia"; }],
  ["nauta/nom nāvis/from aqua/acc cadō/verb", "overboard", function (V) { V[find(V, "aqua")].lemma = "@aqua"; }],
  ["spēs/nom vir/acc relinquō/verb", "abide"],
  ["elephantus/nom multus/acc ferō/verb", "ridden"],
  ["cōnsul/nom urbs/acc ferō/verb", "litter"],
  ["puer/nom frāter/abl ferō/verb", "piggyback"],
  ["magister/nom liber/acc cōnferō/verb", "collate"]
].forEach(function (z) {
  FIRST.push(function (W, J, en) {
    var v;
    if (!has(W, z[0]) || J.box && J.box.length) { return null; }
    v = W.map(function (x) { return x.r; }).indexOf("verb");
    if (z[1] === "abide" && !W.some(function (x) { return x.lemma === "nōn"; })) { return null; }
    return again(W, J, en, function (V) { V[v].deed = z[1]; if (z[2]) { z[2](V); } });
  });
});

/* "Spēs," inquit pater, "nōs iuvat": what he says stands in his bubble */
KINDS.push(function (W, J, en) {
  var v = find(W, "inquit", "verb"), b = -1, o = -1, s1 = {}, s2 = {}, m1, m2, q1, q2, f, e = plain(en), L, V;
  if (v < 0 || J.box && J.box.length) { return null; }
  J.l.forEach(function (l) { if (l[2] === "cl") { b = b < 0 && l[0] === v ? l[1] : -2; } else if (l[0] === v) { o = o < 0 ? l[1] : -2; } });
  if (b < 0 || o < 0 || W[b].r !== "verb" || W[o].r !== "nom" || J.l.some(function (l) { return l[0] === o || l[1] === o && l[0] !== v; })) { return null; }
  W.forEach(function (x, i) { (i === v || i === o ? s2 : s1)[i] = 1; });
  f = A.form(W[b].lemma, W[b].w, null, W[b].tag);
  if (!f || f.imp) { return null; }
  L = J.l.filter(function (l) { return l[2] !== "cl"; });
  m1 = A.read(W, { l: L, box: [] }, e, { skip: s1, w: [v], lem: "dīcō", text: W[v].w, f: { t: "pr", p: 3 }, main: true });
  if (!m1 || !m1.S || m1.S.kind !== "folk") { return null; }
  /* "nōs": the one who speaks, and his son or daughter */
  V = W.map(copy);
  V.forEach(function (x, i) {
    x.w = String(x.w).replace(/[“”"‘’]/g, "");
    if (s2[i] || x.lemma !== "ego") { return; }
    V[b].deed = W[b].lemma === "iuvō" && W.some(function (y) { return y.lemma === "spēs" && y.r === "nom"; }) ? "hearten" : V[b].deed;
    x.fig = { kind: "folk", who: [m1.S.who[0]].concat(/^nō/.test(low(x.w)) ? ["filius"] : []), num: /^nō/.test(low(x.w)) ? 2 : 1 };
  });
  m2 = A.read(V, { l: L, box: [] }, e, { skip: s2, w: [b], lem: W[b].lemma, text: W[b].w, f: copy(f) });
  if (!m2 || m2.no != null) { return null; }
  q1 = Y.model(m1, W, e);
  q2 = q1 && Y.model(m2, V, e);
  if (!q2) { return null; }
  q2.inner = true;
  return N.build(q1, q2, ["say", "", 1], false, en, W);
});

A.stage = function (W, J, en) {
  var h, why, i;
  if (W && J && J.l) { for (i = 0; i < FIRST.length; i++) { h = FIRST[i](W, J, en); if (h) { return h; } } }
  h = stage0(W, J, en);
  why = A.why;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    h = KINDS[i](W, J, en, plain(en).toLowerCase());
    if (h) { return h; }
  }
  A.why = why;
  return null;
};
})(typeof window === "undefined" ? global : window);
