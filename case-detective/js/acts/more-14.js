/* More sentences that act themselves out (2.47), part 14: where somebody or something is, and the way it goes. "post portam" (behind the
   gate), "post virginēs" (behind the girls), "inter duās urbēs", "in flūmine", "dē caelō", "ex igne", "per fenestram", "ex casā". Each of
   them has a place of its own here, and a small deed that shows what the preposition says. And six short sentences of chapters 1 and 2. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards || !A.FX || !A.Bits || !A.Sets) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, B = A.Sets, X = Q.X, FX = A.FX, SET = B.SET, stage0 = A.stage;
var P = K.P, S = K.S, n = K.n, LINE = K.C.LINE, GY = T.GY, E = G.E, u = G.u, mix = G.mix, mix2 = T.mix2, F0 = [15.5, -23], N0 = [-16, -23],
  STONE = "#e9dcc0", SD = "#b9a987", WOOD = "#a8713c", WD = "#6f4524", LG = "#ffd75e", FIRE = "#e2682c", CREAM = "#fffaf0", SEA = "#4f97ad", FOAM = "#eaf6f4", IRON = "#8d97a6";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function w(s, a, b, e) { return u(s.q, a, b, e); }

/* ---------- the pictures */
/* a flame that stands on the ground, drawn up from (0, 0) */
var FLAME = P(FIRE, "M0,-6C-24,-6 -28,-30 -13,-42C-13,-35 -8,-35 -7,-40C-8,-55 2,-65 7,-70C6,-55 27,-45 22,-24C20,-13 12,-6 0,-6Z", 2) + P(LG, "M1,-8C-12,-8 -13,-23 -3,-33C-2,-26 5,-30 5,-37C14,-27 15,-10 1,-8Z", 1.5),
  LOGS = S("M-28,-2L24,-9M28,-2L-24,-9", LINE, 11) + S("M-28,-2L24,-9M28,-2L-24,-9", "#8a5a30", 7) + S("M-20,-3.500L-8,-5M20,-3.500L8,-5", "#c98a4c", 1.6);
X.focus14 = [FLAME + LOGS, 66, 70, 4];
/* a smith's hearth: stone below, fire above */
X.hearth14 = [P(STONE, "M-34,0V-26H34V0Z", 2.2) + S("M-34,-13H34M-12,-26V-13M14,-26V-13M-22,-13V0M2,-13V0M24,-13V0", SD, 1.7) + '<g transform="translate(0 -20) scale(.9)">' + FLAME + LOGS + "</g>" + P("#f6ecd2", "M-38,-22H38V-29H-38Z", 2), 76, 84, 2];
/* a bar of iron, held at its right end; the other end glows */
X.bar14 = [S("M-66,0H8", LINE, 11) + S("M-66,0H8", IRON, 7) + S("M-34,-1.600H4", "#dfe5ec", 1.8) + S("M-66,0H-44", FIRE, 7) + S("M-66,0H-54", LG, 4.4), 76, 7, 7];
/* the dove of peace on a post beside the road */
X.goal14 = [S("M0,0V-34", LINE, 8) + S("M0,0V-34", WOOD, 4.600) + P("#a9bf83", "M-22,0C-14,-8 14,-8 22,0Z", 1.8) + '<g transform="translate(0 -58)">' + X.pax[0] + "</g>", 64, 88, 2];
/* drops of water */
var DROP = "M0,-9C5,-1 6.500,2 6.500,5C6.500,9.500 3.500,12 0,12C-3.500,12 -6.500,9.500 -6.500,5C-6.500,2 -5,-1 0,-9Z";
function drop(x, y, z) { return '<g transform="translate(' + x + " " + y + ") scale(" + z + ')">' + P("#6db7d6", DROP, 1.9) + S("M-2.500,3C-3,6 -1.500,8 .5,8.500", "#fff", 1.6, 0.9) + "</g>"; }
X.drops14 = [drop(-16, 2, 1.1) + drop(2, -6, 1.35) + drop(19, 4, 1), 54, 20, 18];
X.cloud14 = [P("#dfe6ea", "M-84,22C-112,22 -112,-10 -84,-12C-86,-34 -50,-44 -34,-28C-22,-46 22,-46 32,-28C50,-42 86,-32 82,-10C112,-8 110,22 84,22Z", 2.4) + S("M-70,12C-50,17 -30,17 -14,12M10,14C30,18 52,17 68,11", "#b4c2cb", 2.4), 200, 44, 24];
/* a wall with an open window, and the shutters on both sides */
X.window14 = [P("#f0dcb4", "M-50,0V-92H50V0Z", 2.2) + P("#c8653f", "M-56,-90L-48,-102H48L56,-90Z", 2) + S("M-46,-14H-34M46,-10H32M-46,-80H-38", "#cdb384", 1.8) + P("#a7d6ea", "M-20,-32V-80H20V-32Z", 2) + P("#7fae6a", "M-20,-42C-10,-50 4,-40 20,-47V-32H-20Z", 0.01) +
  P(WOOD, "M-20,-32L-38,-27V-86L-20,-80Z", 1.9) + P(WOOD, "M20,-32L38,-27V-86L20,-80Z", 1.9) + S("M-24,-46L-34,-44M-24,-62L-34,-63M24,-46L34,-44M24,-62L34,-63", WD, 2) + P(STONE, "M-26,-32H26V-26H-26Z", 1.8), 112, 102, 2];
/* a house with a large open window */
X.cottage14 = [P("#f0dcb4", "M-50,0V-96H50V0Z", 2.2) + P("#c8653f", "M-62,-94L-46,-122H46L62,-94Z", 2.2) + S("M-40,-97L-34,-119M-20,-97L-17,-119M0,-97V-119M20,-97L17,-119M40,-97L34,-119", "#a34a2a", 1.8) + P("#5b3a24", "M-31,-44V-88H31V-44Z", 2), 124, 122, 2];
/* a plowed field, wide enough to stand in */
X.field14 = [P("#a87c4a", "M-152,0L-94,-46H94L152,0Z", 2.2) + S("M-118,-3L-73,-43M-80,-3L-50,-43M-40,-3L-25,-43M0,-3V-43M40,-3L25,-43M80,-3L50,-43M118,-3L73,-43", "#7a5630", 2.2), 304, 46, 2];
/* a spot of ground with a little flag at its end */
X.spot14 = ['<ellipse cx="0" cy="-7" rx="92" ry="17" fill="#d9c79c" stroke="' + LINE + '" stroke-width="2.200"/><ellipse cx="0" cy="-8" rx="74" ry="11.500" fill="none" stroke="#a8946a" stroke-width="2.200" stroke-dasharray="7 6"/>' + S("M76,-9V-66", LINE, 5) + S("M76,-9V-66", WD, 2.6) +
  P("#c1272d", "M77.500,-66C88,-71 94,-60 104,-64V-46C94,-42 88,-53 77.500,-48Z", 1.8), 188, 70, 10];

/* the corner where one has to stand: two walls, and the pieces of a jug on the floor */
X.poena14 = [P("#b98a5a", "M-60,-3H22L56,13H-46Z", 2.2) + P("#ead6ae", "M-60,-3V-100H22V-3Z", 2.2) + P("#cbb083", "M22,-3V-100L56,-112V13Z", 2.2) +
  S("M-60,-22H22M-60,-41H22M-60,-60H22M-60,-79H22M-34,-3V-22M2,-3V-22M-46,-22V-41M-10,-22V-41M-34,-41V-60M2,-41V-60M-46,-60V-79M-10,-60V-79M-34,-79V-100M2,-79V-100", "#cdb384", 1.7) +
  S("M22,-22L56,-12M22,-41L56,-37M22,-60L56,-62M22,-79L56,-87M39,5V-17M34,-20V-39M43,-39V-61M34,-61V-82M43,-84V-107", "#a98d60", 1.7), 116, 112, 13];
X.shards14 = [P("#c8653f", "M-13,0L-10,-13L-2,-9L2,-14L6,0Z", 1.8) + P("#c8653f", "M9,1L12,-9L20,-4L19,1Z", 1.8) + P("#e08a5e", "M-24,1L-21,-6L-15,-5L-17,1Z", 1.8) + S("M-9,-5L3,-5", "#f0dcb4", 1.8), 46, 14, 2];
/* the tablet with what somebody owes: coins in two rows, a line, and what is left */
function coin(x, y) { return Q.Ci(x, y, 8, "#e2a93c", 1.9) + Q.Ci(x, y, 4.6, "#f3c659", 1); }
var OWED = P(WOOD, "M-64,62V-62H64V62Z", 2.4) + P("#f6ecd2", "M-54,53V-53H54V53Z", 1.8) + coin(-32, -37) + coin(-10, -37) + coin(12, -37) + coin(-32, -14) + coin(-10, -14) + S("M-44,4H44", LINE, 2.8) + S("M-40,25H-26M-40,32H-26", LINE, 3.4);

/* ---------- the land behind */
/* a broad river between its two banks */
SET.flumen14 = function () {
  var q = "", i;
  for (i = 0; i < 22; i++) { q += "M" + (-392 + i * 37) + "," + (158 + (i * 13) % 44) + "q8,-4 17,0"; }
  return B.sky("#bfe0e8", "#fdf0cd", "#e6efdc") + B.cloud(-120, 36, 0.95) + B.cloud(110, 28, 1.1) + B.cloud(300, 46, 0.85) + B.p("M-400,132Q-240,96 -70,124Q90,92 240,122Q330,106 400,120V170H-400Z", "#c6d6b4") +
    B.cypress(-196, 144, 62, "#8fac7c") + B.cypress(-178, 144, 48, "#86a473") + B.pine(178, 146, 76, "#9ab57f") + B.cypress(-300, 144, 58, "#86a473") + B.pine(310, 146, 70, "#9cb782") +
    B.p("M-400,142Q-150,134 60,142T400,140V156H-400Z", "#9dbb78") + B.r(-400, 149, 800, 78, "#7dbccc") + B.p("M-400,149Q-150,144 60,150T400,148V155Q200,150 60,156T-400,155Z", "#c9b074") + B.s(q, FOAM, 2, 0.8) +
    B.p("M-400,212Q-220,203 -40,211T400,207V262H-400Z", "#93ad68") + B.p("M-400,212Q-220,203 -40,211T400,207V213Q180,208 -40,217T-400,218Z", "#c9b074") + B.tuft(-206, 218, 1.6, "#6f8a45") + B.tuft(204, 216, 1.6, "#6f8a45") + B.tuft(-150, 240, 1, "#6f8a45") + B.tuft(150, 242, 1, "#6f8a45");
};
/* a field under a gray sky */
SET.imber14 = function () { return SET.ager({ sky: ["#9fb3c0", "#e6e8dc", "#c6d2d4"], noCloud: true }); };

/* ---------- words that are places here */
[["@urbes14", "urbs g", ["via", "urbs"]], ["@flumen14", "flumen g n", ["flumen14", ""]], ["@caelum14", "cloud14 a n", ["imber14", "cloud14"]], ["@aqua14", "drops14 a"], ["@hearth14", "hearth14 g", ["vicus", "hearth14"]], ["@ignis14", "focus14 g", ["via", "focus14"]],
  ["@bar14", "bar14 h n"], ["@poena14", "poena14 g"], ["@pax14", "goal14 g", ["via", "goal14"]], ["@fenestra14", "window14 g", ["vicus", "window14"]], ["@locus14", "spot14 g", ["ager", "spot14"]], ["@ager14", "field14 g", ["ager", "field14"]], ["@casa14", "cottage14 g", ["portus", "cottage14"]]].forEach(function (x) { Lex.THING[x[0]] = x[1]; if (x[2]) { Lex.PLACE[x[0]] = x[2]; } });

/* ---------- the deeds */
/* "post virginēs errat": the girls go ahead in a row, and she strays along behind their backs */
FX.after14 = { set: "via", pos: [-104, 0], f: function (s) {
  var a = s.A, b = s.to, v = w(s, -0.2, 0.2), g = u(s.t, s.V - 0.4, s.V + 2.6, E.sine), th = (s.tt - s.V + 0.2) * 1.5, x = 26 * Math.sin(th) * v, h;
  if (!a.folk || !b || !b.folk) { return; }
  b.f = 1;
  b.p.x = mix(66, 98, g);
  /* (one before the other, with both faces free) */
  b.p.each = function (q, i, fig) { G.walk(q, 34 * g + i * 7, g > 0 && g < 1 ? 1 : 0, fig.sz); q.ddx = 0.4 * b.off(i); };
  b.p.mouth = "smile";
  b.p.look = [0.9, 0];
  a.p.x = a.x + x + 10 * g;
  a.p.y = GY - 5 * v * Math.sin(th * 2);
  a.p.f = v > 0.1 && Math.cos(th) < 0 ? -1 : 1;
  a.walk(x * 1.6, v);
  a.p.look = [Math.sin(s.L * 3), -0.2];
  a.p.mouth = v > 0.4 ? "wobble" : "smile";
  a.p.brow = -12 * v;
  a.p.F = mix2(F0, [17, -64], v);
  a.commit(s.L);
  a.done = true;
  h = a.top();
  s.air.say("lost", w(s, 0.1, 0.5, E.back), h[0], h[1] + 6, -1, "?");
  s.air.pic("path", S("M-66,6C-44,-14 -26,24 -4,4S36,-12 58,6", "#7b181d", 3.2).replace("/>", ' stroke-dasharray="2 9"/>'), a.x + 8, GY + 6, 1, 0.75 * v, 0, s.c.marks);
} };
/* "post portam manēbant": the wall with its gate is in front, and they look over it */
FX.gate14 = { pos: [0, 0], f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), g = T.clamp((s.tt - s.V) / 3.2, 0, 1), h = Math.PI * (1 - g), i, d = "M-404,20V-46", c = "";
  s.at.x = 0;
  s.at.show(0);
  a.p.each = function (q, i) { q.ddx = (i ? -1 : 1) * 80 * (a.f || 1) - a.off(i); q.f = i ? 1 : -1; q.look = [0.5 * Math.sin(s.L * 1.3 + i * 2), 0]; };
  a.p.y = GY - 4;
  a.p.mouth = "smile";
  a.p.F = mix2(F0, [18, -34], v);
  s.air.pic("sunway", X.dies[0], 158 * Math.cos(h), GY - 46 - 70 * Math.sin(h), 0.72 * v, 1, s.L * 14, s.c.back);
  for (i = 0; i < 40; i++) { d += "h12v-9h8v9"; }
  for (i = -9; i <= 9; i++) { c += "M" + (i * 40 + 8) + ",-30h14M" + (i * 40 - 12) + ",-14h14M" + (i * 40 + 6) + ",2h14"; }
  s.air.pic("wall", P(STONE, d + "V20Z", 2.2) + S(c, SD, 1.8) + P(STONE, "M-44,20V-88H44V20Z", 2.4) + P("#7a4a26", "M-27,14V-38C-27,-74 27,-74 27,-38V14Z", 2.2) + S("M0,14V-64M-27,-34H27M-27,-8H27", WD, 2.4) + Q.Ci(-7, -20, 2.6, "#e2a93c", 1.2) + Q.Ci(7, -20, 2.6, "#e2a93c", 1.2) +
    P(STONE, "M-49,-88V-101H-33V-95H-20V-101H-7V-95H7V-101H20V-95H33V-101H49V-88Z", 2.2) + S("M-38,-78H-28M28,-78H38M-38,-30H-32M32,-46H39", SD, 1.8), 0, GY - 2, 1, 1, 0, s.c.front);
} };
/* "in agrō", "in illō locō remanēbunt": the place lies under their feet */
FX.staythere14 = { pos: [0, 0], f: function (s) {
  var a = s.A, field = s.at.o.art === "field14", i, c;
  FX.stay.f(s);
  s.at.x = 0;
  s.at.at(0, GY + (field ? 16 : 12), s.in(s.at) / s.at.z, 0);
  a.p.y = GY + (field ? 0 : 2);
  if (!field) { return; }
  /* ears of corn before their feet */
  c = "";
  for (i = -4; i <= 4; i++) { if (i) { c += '<g transform="translate(' + i * 31 + " " + (i % 2 ? 1 : 8) + ') scale(.900)">' + S("M0,0V-20M0,-7L-6,-14M0,-7L6,-14", "#6f8f3f", 3.2) + S("M0,-19V-29", "#c99b3f", 5) + "</g>"; } }
  s.air.pic("corn", c, 0, GY + 5, s.in(s.at), 1, 0, s.c.front);
} };
/* "Amor lībertātis cīvitātem ad pācem dūcet": the love goes ahead with a rope, and the state comes after it */
FX.guide14 = { set: "via", pos: [-38, -140], f: function (s) {
  var a = s.A, b = s.B, g = u(s.t, s.V - 0.2, s.V + 2.2, E.sine), dx = 76 * g, on = g > 0 && g < 1 ? 1 : 0, x, y, p, q;
  if (!b || a.folk || b.folk) { return; }
  b.stand(s, b.x, s.in(b));
  b.at(b.x + dx, GY + 6 - 2 * Math.abs(Math.sin(s.L * 7)) * on, 0.92 * b.now[2], 0);
  a.stand(s, a.x, s.in(a));
  x = a.x + dx + 10 * w(s, -0.2, 0.2);
  y = GY - 88 + 3 * Math.sin(s.L * 2);
  a.at(x, y, 1.12 * a.now[2], 7 * w(s, -0.2, 0.2) * on);
  p = [x - 24, y + 22];
  q = [b.now[0] + 34, GY - 34];
  s.rope14 = s.rope14 || [0, 1].map(function (i) { return K.el("path", { fill: "none", stroke: i ? "#d8bd84" : LINE, "stroke-width": i ? 2.6 : 5.2, "stroke-linecap": "round" }, s.c.fx); });
  s.rope14.forEach(function (e) {
    e.setAttribute("d", "M" + n(p[0]) + "," + n(p[1]) + "Q" + n((p[0] + q[0]) / 2) + "," + n(Math.max(p[1], q[1]) + 14 - 9 * on) + " " + n(q[0]) + "," + n(q[1]));
    e.setAttribute("opacity", n(w(s, -0.35, -0.1)));
  });
  s.air.dust(on * 0.7, b.now[0] - 50, GY + 2, -1);
  if (s.to && !s.to.folk) { s.to.x = 156; s.air.burst("glad", s.V + 2.1, 156, GY - 112); }
} };
/* "inter duās urbēs errābant": a city on the left, a city on the right, and they walk to and fro */
FX.between14 = { pos: [0, 0], f: function (s) {
  var a = s.A, v = w(s, -0.2, 0.2), th = (s.tt - s.V + 0.2) * 1.15, x = 40 * Math.sin(th) * v, c = s.in(s.at);
  /* (the plate of the place always stands at the right of theirs) */
  s.at.x = 72;
  s.at.show(0);
  s.air.pic("left", X.urbs[0], -151, GY - 6, 0.94 * c, 1, 0, s.c.back);
  s.air.pic("right", X.urbs[0], 151, GY - 6, 0.94 * c, 1, 0, s.c.back);
  a.p.x = x;
  a.p.y = GY + 3 - 5 * v * Math.sin(th * 2);
  a.p.f = v > 0.1 && Math.cos(th) < 0 ? -1 : 1;
  a.walk(x * 1.3, v);
  a.p.look = [Math.sin(s.L * 3), -0.2];
  a.p.mouth = v > 0.4 ? "wobble" : "smile";
  a.p.brow = -12 * v;
  a.p.F = mix2(F0, [17, -64], v);
  a.commit(s.L);
  a.done = true;
  s.air.say("lost", w(s, 0.1, 0.5, E.back), a.top()[0] + 8, a.top()[1] + 8, 1, "?");
  s.air.pic("path", S("M-98,4C-70,-12 -50,20 -20,3S40,-12 60,4S88,10 100,0", "#7b181d", 3.2).replace("/>", ' stroke-dasharray="2 9"/>'), 0, GY + 6, 1, 0.75 * v, 0, s.c.marks);
} };
/* "nāvēs in flūmine stant": the ships lie at anchor */
FX.anchor14 = { pos: [0, 0], f: function (s) {
  var a = s.A, v = w(s, 0, 0.4), r = 1.6 * Math.sin(s.L * 1.5), y = GY + 5 + 1.5 * Math.sin(s.L * 1.7), h;
  if (a.folk) { return; }
  a.stand(s, 0, s.in(a));
  h = a.now[2] * 1.62;
  a.at(0, y, h, r * 0.5);
  /* (a rope from each to a post on the bank) */
  [-1, 1].forEach(function (d) {
    var x0 = d * (a.w / 2 * 1.62 - 12), x1 = d * 172, q = "M" + n(x0) + "," + (GY - 30) + "Q" + n((x0 + x1) / 2 - d * 6) + "," + (GY + 14) + " " + n(x1) + "," + (GY + 2);
    s.air.pic("post" + d, S("M0,24V0", LINE, 11) + S("M0,24V1", WOOD, 7) + '<ellipse cx="0" cy="0" rx="5.500" ry="2.600" fill="#d8bd84" stroke="' + LINE + '" stroke-width="1.700"/>', x1, GY - 2, 1, 1, 0, s.c.front);
    s.air.pic("line" + d, S(q, LINE, 4.6) + S(q, "#d8bd84", 2.4) + S("M" + n(x1 - 5) + "," + (GY + 1) + "H" + n(x1 + 5) + "M" + n(x1 - 5) + "," + (GY + 5) + "H" + n(x1 + 5), "#d8bd84", 2.4), 0, 0, 1, v, 0, s.c.front);
  });
  s.air.pic("wet", '<path d="M-148,8V2Q-136,-6 -124,2T-100,2T-76,2T-52,2T-28,2T-4,2T20,2T44,2T68,2T92,2T116,2T148,2V8Z" fill="#7dbccc"/>' + S("M-148,2Q-136,-6 -124,2T-100,2T-76,2T-52,2T-28,2T-4,2T20,2T44,2T68,2T92,2T116,2T148,2", FOAM, 2.8), 2 * Math.sin(s.L * 1.6), GY + 2, h > 0.1 ? 1 : 0, 1, 0, s.c.front);
} };
/* "aqua dē caelō cadit": rain out of a cloud, and a puddle under it */
FX.rain14 = { pos: [0, 0], f: function (s) {
  var a = s.A, g = w(s, 0, 0.55, E.in), v = w(s, 0.3, 0.8), i, k, x, y;
  s.from.x = 0;
  s.from.at(2 * Math.sin(s.L * 0.9), 92, 0.8 * s.in(s.from), 0);
  a.x = 0;
  y = mix(132, GY - 8, g);
  a.at(0, y + 1.5 * Math.sin(s.L * 2.2) * (1 - g), s.in(a) * (1 - 0.3 * w(s, 0.45, 0.6)), 0, 1 - w(s, 0.5, 0.65));
  for (i = 0; i < 18; i++) {
    k = (s.L * 1.25 + i * 0.381) % 1;
    x = -76 + i * 9;
    s.air.pic("d" + i, P("#6db7d6", DROP, 2), x, mix(116, GY + 2, k), 0.74, v * Math.min(1, k * 8, (1 - k) * 8), 0, s.c.front);
  }
  s.air.pic("pool", '<ellipse rx="84" ry="9" fill="#6db7d6" stroke="' + LINE + '" stroke-width="2"/>' + S("M-46,-1Q-34,-5 -22,-1M12,2Q24,-2 36,2", "#fff", 2, 0.9), 0, GY + 6, 0.2 + 0.8 * w(s, 0.5, 2.2), w(s, 0.45, 0.6), 0, s.c.marks);
  for (i = 0; i < 6; i++) {
    k = w(s, 0.5, 1.05);
    s.air.pic("up" + i, P("#6db7d6", DROP, 2), (i - 2.5) * 22 * k, GY - 2 - 30 * 4 * k * (1 - k) * (i % 2 ? 1 : 0.7), 0.55, k > 0.01 && k < 0.99 ? 1 : 0, (i - 2.5) * 16, s.c.front);
  }
} };
/* "ferrum ex igne tollit": the end of the bar lies in the fire, and he lifts it out */
FX.outfire14 = { pos: [4, -90], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.8, E.io), h, f = 1 + 0.05 * Math.sin(s.L * 11);
  if (!a.folk || !b || b.folk) { return; }
  s.from.at(-136, GY - 2, 1.02, 0);
  a.f = -1;
  a.p.x = mix(a.x, a.x + 52, v);
  a.p.F = mix2([30, -40], [31, -52], v);
  a.p.n = mix2([14, -36], [16, -45], v);
  a.p.lean = mix(5, -4, v);
  a.p.look = [0.8, -0.3];
  a.p.mouth = v > 0.05 && v < 0.95 ? "grit" : v >= 0.95 ? "open" : "smile";
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  b.unblock();
  b.at(h[0] + 2, h[1], s.in(b) * 1.02, mix(4, 30, v));
  s.air.pic("glow", '<circle r="30" fill="#ffb347" opacity=".35"/>', -136, GY - 60, f, 1, 0, s.c.back);
  s.air.burst("spark", s.V + 0.3, -112, GY - 66);
} };
/* "oculōs ab igne āvertit": he looks into the fire, and then away from it */
FX.averteyes14 = { pos: [6, -60], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.55, E.io), e, z, x, y;
  if (!a.folk || !b || b.folk) { return; }
  s.from.at(-136, GY - 2, 1.15 + 0.03 * Math.sin(s.L * 9), 0);
  a.p.f = v > 0.5 ? 1 : -1;
  a.p.n = mix2(N0, [-30, -60], w(s, 0.45, 0.8));
  a.p.nb = -1;
  a.p.head = 5 * v;
  a.p.look = [0.9, 0];
  a.p.eyes = "open";
  a.p.mouth = v > 0.6 ? "flat" : "o";
  a.commit(s.L);
  a.done = true;
  z = 0.6 * s.in(b);
  x = mix(-62, 96, v);
  y = mix(104, 98, v) - 34 * 4 * v * (1 - v);
  b.at(x, y, z, 0);
  e = a.pt(10, -72);
  /* the line of his eyes */
  s.look14 = s.look14 || K.el("path", { fill: "none", stroke: "#b3202a", "stroke-width": 3, "stroke-linecap": "round", "stroke-dasharray": "1 8" }, s.c.fx);
  s.look14.setAttribute("d", v > 0.5 ? "M" + n(e[0] + 10) + "," + n(e[1] + 8) + "L176," + n(e[1] + 14) : "M" + n(e[0] - 10) + "," + n(e[1] + 8) + "L-112," + n(e[1] + 20));
  s.look14.setAttribute("stroke-dashoffset", n(-(s.L * 14) % 9));
  s.look14.setAttribute("opacity", n(0.85 * (v > 0.5 ? w(s, 0.55, 0.9) : (b.t0 == null ? 1 : u(s.t, b.t0, b.t0 + 0.3)) * (1 - w(s, 0, 0.15)))));
} };
/* "ex casā audīrī potest": somebody at the window of the cottage hears the sea */
FX.fromhouse14 = { pos: [-128, 104], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), k;
  if (!b || b.folk || !a.folk) { return; }
  s.from.at(-128, GY - 2, 1.02 / 1.35 * 1.0, 0);
  s.from.x = -128;
  a.x = -128;
  a.f = 1;
  a.p.s = 0.8;
  a.p.y = GY - 4;
  a.p.sh = 0;
  a.p.F = mix2([10, -30], [31, -62], v);
  a.p.fb = 1;
  a.p.n = [-9, -30];
  a.p.head = 5 * v;
  s.air.pic("sill", P("#f0dcb4", "M-48,-2V-44H48V-2Z", 0.01) + S("M-50,-2V-44M50,-44V-2M-50,-1H50", LINE, 2.4) + P("#f6ecd2", "M-38,-41H38V-49H-38Z", 2) + S("M-36,-14H-24M20,-24H34M-6,-30H8", "#cdb384", 1.8), -128, GY - 2, 1.02, 1, 0, s.c.front);
  b.stand(s, 112, s.in(b));
  b.at(112, GY + 4 + 1.5 * Math.sin(s.L * 2.4), 1.28 * b.now[2], 0);
  k = GY - 62;
  s.air.waves("snd", w(s, -0.6, -0.2), 38, k + 8, -1);
  s.air.waves("snd2", w(s, -0.3, 0.1), -10, k - 2, -1);
} };
/* "per fenestram audiēbātur": the notes fly through the open window to whoever listens */
FX.through14 = { pos: [118, -122], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), on = w(s, -0.5, -0.1), i, k, x;
  if (!b || b.folk || !a.folk) { return; }
  s.at.x = 0;
  s.at.at(0, GY - 2, s.in(s.at) * 1.22 / s.at.z, 0);
  b.stand(s, b.x, s.in(b));
  a.f = -1;
  a.p.F = mix2(F0, [27, -64], v);
  a.p.fb = 1;
  a.p.head = 7 * v;
  a.p.lean = 5 * v;
  for (i = 0; i < 4; i++) {
    k = (s.L * 0.36 + i / 4) % 1;
    x = mix(b.x + 24, 84, k);
    s.air.pic("note" + i, Q.NOTE, x, mix(GY - 66, GY - 60, k) + 3 * Math.sin(k * 14 + i), 1.3, on * Math.min(1, k * 7, (1 - k) * 7), 8 * Math.sin(k * 9 + i));
  }
} };
/* "valēre": a state that is strong */
FX.strong14 = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.45, E.back);
  if (a.folk) { return; }
  a.stand(s, a.x, s.in(a));
  a.at(a.now[0], a.now[1], a.now[2] * (1 + 0.14 * v));
  s.air.pic("arm", X.vis[0], a.x, a.top()[1] - 20, 0.8 * v, v > 0.02 ? 1 : 0);
} };

/* "nihil mē terret": one thing after the other comes to frighten him, he only smiles, and nothing is left of it */
FX.brave14 = { pos: [-96, 84], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0, 0.35), h, x, y;
  if (a.folk || !b || !b.folk) { return; }
  a.stand(s, a.x, s.in(a));
  x = a.x;
  y = GY - 66;
  a.at(x, y, 1.42 * a.now[2], 0);
  b.f = -1;
  ["periculum", "metus", "tempestas"].forEach(function (k, i) {
    var t0 = -0.1 + i * 0.95, on = w(s, t0, t0 + 0.25, E.back), off = w(s, t0 + 0.62, t0 + 0.86), z = 1.05 * on * (1 + 0.5 * w(s, t0 + 0.2, t0 + 0.5)), q = x + 26 * w(s, t0 + 0.2, t0 + 0.5);
    s.air.pic("bad" + i, X[k][0], q, y + 4 + (X[k][2] - X[k][3]) / 2 * z, z, 1 - off, 3 * Math.sin(s.L * 14) * on, s.c.front);
    s.air.pic("no" + i, S("M-24,-22L24,22M24,-22L-24,22", CREAM, 9) + S("M-24,-22L24,22M24,-22L-24,22", "#c1272d", 6), q, y, 1.1 * w(s, t0 + 0.42, t0 + 0.58, E.back), 1 - off, 0, s.c.front);
  });
  b.p.F = mix2(F0, [20, -36], v);
  b.p.n = mix2(N0, [-20, -36], v);
  b.p.nb = v > 0.3 ? -1 : 1;
  b.p.lean = -3 * v;
  b.p.brow = 7 * v;
  b.p.look = [0.9, 0];
  b.p.mouth = s.q > 2.6 ? "open" : "smile";
  b.p.eyes = s.q > 2.7 ? "happy" : "open";
  h = b.top();
  s.air.burst("glad", s.V + 2.8, b.x, h[1] - 6);
} };
/* "nihil dēbeō": the tablet with his debts; every row is struck out, and under the line nothing is left */
FX.oweless14 = { pos: [-88, 78], f: function (s) {
  var a = s.A, b = s.B, v = w(s, 0.9, 1.3), y = GY - 66, x, c;
  if (!a.folk || !b || b.folk) { return; }
  b.x = 78;
  x = b.x;
  c = u(s.t, 0.15, 0.5, E.back);
  s.air.pic("tablet", OWED, x, y, 1.02 * c, 1, 0, s.c.back);
  b.at(x + 10, y + 29, 0.74 * s.in(b) * (1 + 0.12 * Math.sin(Math.PI * w(s, 1, 1.5))), 0);
  [[-37, 0, -44, 26], [-14, 0.4, -44, 4]].forEach(function (r, i) {
    var k = w(s, r[1], r[1] + 0.35), q = "M" + r[2] + ",0H" + n(mix(r[2] + 1, r[3], k));
    s.air.pic("paid" + i, "<g></g>", x, y + r[0] * 1.02, 1.02, k > 0.02 ? 1 : 0, 0, s.c.front);
    s.paid14 = s.paid14 || [];
    s.paid14[i] = s.paid14[i] || [0, 1].map(function (j) { return K.el("path", { fill: "none", stroke: j ? "#c1272d" : CREAM, "stroke-width": j ? 4.4 : 7.6, "stroke-linecap": "round" }, s.c.front); });
    s.paid14[i].forEach(function (e) { e.setAttribute("d", q); e.setAttribute("transform", "translate(" + n(x) + " " + n(y + r[0] * 1.02) + ")"); e.setAttribute("opacity", k > 0.02 ? 1 : 0); });
  });
  a.p.F = mix2(mix2(F0, [30, -56], w(s, -0.2, 0.1)), [27, -50], v);
  a.p.fb = 1;
  a.p.n = mix2(N0, [-27, -50], v);
  a.p.nb = v > 0.3 ? -1 : 1;
  a.p.look = [0.9, 0];
  a.p.mouth = v > 0.5 ? "open" : "smile";
  a.p.eyes = v > 0.9 ? "happy" : "open";
} };
/* "poenam īrae vidēmus": a boy who was angry has to stand in the corner */
FX.corner14 = { pos: [-124, 52], f: function (s) {
  var b = s.B, z, q;
  FX.see.f(s);
  if (!b || b.folk) { return; }
  z = b.now[2];
  s.own.forEach(function (o) { if (o.e === b && !o.back) { o.x = 164; } });
  s.kid14 = s.kid14 || new K.Figure("puer3", s.c.front);
  q = { x: b.now[0] - 17 * z, y: GY + 1, f: 1, s: 0.74 * z, F: [9, -32], n: [-13, -28], head: 10, lean: 3, mouth: "frown", eyes: "sad", brow: 14, look: [0.5, 0.7] };
  G.alive(q, s.L, 5);
  s.kid14.pose(q);
  s.kid14.root.setAttribute("opacity", z > 0.05 ? 1 : 0);
  s.air.pic("shards", X.shards14[0], b.now[0] - 46 * z, GY + 7, 0.9 * z, 1, 0, s.c.front);
} };
/* "salvē, ō patria": he waves to his country */
FX.hailland14 = { pos: [-84, 84], f: function (s) {
  var b = s.B, k = 1 + 0.05 * Math.sin(Math.PI * w(s, 0.5, 1.1));
  FX.hail.f(s);
  if (!b || b.folk) { return; }
  b.stand(s, b.x, s.in(b));
  b.at(b.now[0], b.now[1], b.now[2] * 1.2 * k, 0);
  s.air.burst("glad", s.V + 0.7, b.x, b.top()[1] - 6);
} };

/* ---------- the sentences. turn: [the word, what is another way about it]; join: [child, new head]; cut: joins that go;
   links: all the joins; put: a word more that is not written (the deed of a cry) */
function turned(W, J, z) {
  var V = W.map(copy);
  if (z.put) { V.push(copy(z.put)); }
  (z.turn || []).forEach(function (t) { var k; for (k in t[1]) { V[t[0]][k] = t[1][k]; } });
  if (z.links) { return { W: V, J: { box: [], l: z.links } }; }
  return { W: V, J: { box: J.box, l: J.l.filter(function (l) { return !(z.cut || []).some(function (i) { return l[1] === i; }); }).map(function (l) { var h = (z.join || []).filter(function (j) { return j[0] === l[1]; })[0]; return h ? [h[1], l[1], l[2]] : l.slice(); }) } };
}
/* a plate that stands beside its picture, and not in the row under the feet */
function lifted(h, name, x, y) {
  var f0 = h.frame;
  h.frame = function (c, t, L, tt) {
    f0(c, t, L, tt);
    (c.row || []).forEach(function (r) { if (r.name === name) { r.g.at(x, y, G.pop(t, r.t0)); } else if (r.name === "A") { r.g.at(0, T.PY + 2, G.pop(t, r.t0)); } });
  };
  return h;
}
/* a cry: nobody says who calls, so his tag goes; the word of the bubble is no verb, so its plate goes too */
function cry(h, k, la, hide) {
  var b0 = h.build;
  h.build = function (c) {
    b0(c);
    if (hide) { c.vb.none = true; }
    c.row = (c.row || []).filter(function (r) { var t; if (!/^[-(]/.test(r.text || "")) { return true; } t = r.g && (r.g.root || r.g.g); if (t) { t.remove(); } return false; });
  };
  h.v[0].cue[k - 1] = h.v[0].cue[k];
  if (hide) { h.v[0].cue.length = k + 1; }
  h.v[0].la = la;
  return h;
}
var LIST = {
  "nihil mē terret": { turn: [[0, { r: "nom" }], [1, { r: "acc" }], [2, { deed: "brave14" }]], links: [[2, 0, ""], [2, 1, ""]] },
  "nihil dēbeō": { turn: [[1, { deed: "oweless14" }]], links: [[1, 0, ""]] },
  "fāma puellae est magna": { turn: [[2, { lemma: "sum" }], [3, { r: "pred", tag: "" }]], links: [[2, 0, ""], [0, 1, "of"], [2, 3, ""]], end: function (h) {
    /* (the fame grows: the girl stands farther to the left, so that her face stays free) */
    var b0 = h.build;
    h.build = function (c) { b0(c); c.s.A.x += 13; c.s.own.forEach(function (o) { o.w.x = o.x = o.x - 15; }); };
    return h;
  } },
  "poenam īrae saepe vidēmus": { turn: [[0, { lemma: "@poena14" }], [3, { deed: "corner14" }]] },
  "salvē ō patria": { turn: [[0, { form: { t: "pr", p: 1 }, deed: "hailland14" }], [1, { r: "", mute: true }], [2, { w: "Ō patria", job: "O", pl: false }]], links: [[0, 2, ""]], end: function (h) { return cry(h, 2, "Salvē Ō patria"); } },
  "ō poēta": { put: { w: "Ō", lemma: "salveō", r: "verb", form: { t: "pr", p: 1 }, deed: "hail" }, turn: [[0, { r: "", mute: true }], [1, { w: "Ō poēta", job: "O", pl: false }]], links: [[2, 1, ""]], end: function (h) { return cry(h, 1, "Ō poēta", true); } },
  "puella post virginēs errat": { turn: [[2, { job: "to" }], [3, { deed: "after14" }]] },
  "puerī post portam manēbant": { turn: [[2, { job: "at" }], [3, { deed: "gate14" }]] },
  "illī in agrō remanēbunt": { turn: [[2, { lemma: "@ager14", job: "at" }], [3, { lemma: "remaneō", deed: "staythere14" }]] },
  "nautae in illō locō remanēbunt": { turn: [[3, { lemma: "@locus14", job: "at" }], [4, { lemma: "remaneō", deed: "staythere14" }]] },
  "nautae inter duās urbēs errābant": { turn: [[3, { lemma: "@urbes14", job: "at" }], [4, { deed: "between14" }]] },
  "nāvēs in flūmine stant": { turn: [[2, { lemma: "@flumen14", job: "at" }], [3, { deed: "anchor14" }]] },
  "aqua dē caelō cadit": { turn: [[0, { lemma: "@aqua14" }], [2, { lemma: "@caelum14", job: "from" }], [3, { deed: "rain14" }]], end: function (h) { return lifted(h, "from", 0, 91); } },
  "vir ferrum ex igne tollit": { turn: [[1, { lemma: "@bar14" }], [3, { lemma: "@hearth14", job: "from" }], [4, { deed: "outfire14" }]] },
  "puer oculōs ab igne āvertit": { turn: [[3, { lemma: "@ignis14", job: "from" }], [4, { deed: "averteyes14", form: { t: "pr", p: 3 } }]] },
  "mare ex casā audīrī potest": { turn: [[2, { lemma: "@casa14", job: "from" }], [4, { deed: "fromhouse14" }]], join: [[2, 4]] },
  "carmen per fenestram audiēbātur": { turn: [[2, { lemma: "@fenestra14", job: "at" }], [3, { deed: "through14" }]] },
  /* two pages: first the victory, then the peace */
  "post victōriam pāx erat": { turn: [[3, { deed: "exist" }]] },
  /* the heart with the broken chain is the love of freedom: "lībertātis" stands beside it in its own color */
  "amor lībertātis cīvitātem ad pācem dūcet": { turn: [[0, { lemma: "@amor_libertatis" }], [1, { lemma: "ō", r: "", mute: true }], [4, { lemma: "@pax14", job: "to" }], [5, { deed: "guide14" }]], cut: [1], end: function (h) {
    if (!h.model || h.pair) { return null; }
    var o = { i: 1, all: [1], cs: "gen", adj: [] };
    h.model.put = function (put, s) { put(o, "gen14", s.A, "gen", s.AT.A + 0.35); };
    h.v[0].cue[1] = h.v[0].cue[0] + 0.35;
    return h;
  } },
  /* two pages: where there is no peace, the state cannot be strong */
  "sine pāce cīvitās valēre nōn potest": { turn: [[3, { lemma: "ō", r: "", mute: true, tag: "" }], [5, { lemma: "valeō", w: "valet", deed: "strong14" }]], join: [[1, 5]], cut: [3], end: function (h) {
    if (!h.pair || !h.pair[1]) { return null; }
    h.pair[1].q.V.text = "valēre potest";
    h.pair[1].pre.push([[], "arm", 0.25]);
    h.v[0].cue[3] = h.v[0].cue[5];
    h.v[0].la = "Sine pāce cīvitās valēre nōn potest";
    return h;
  } }
};

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, z, t;
  if (h || !W || !J || !J.l) { return h; }
  z = W.map(function (x) { return low(x.w); }).join(" ");
  z = Object.prototype.hasOwnProperty.call(LIST, z) ? LIST[z] : null;
  if (!z) { return h; }
  t = turned(W, J, z);
  A.why = "";
  h = stage0(t.W, t.J, en);
  if (h && z.end) { h = z.end(h); }
  if (!h) { A.why = A.why || why; }
  return h || null;
};
})(typeof window === "undefined" ? global : window);
