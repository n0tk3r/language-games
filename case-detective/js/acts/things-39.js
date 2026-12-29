/* What chapters 39 and 40 add to the little stage (2.45): the crossing and patience, drawn like those of things.js
   ([drawing, width, how far up, how far down]), and the master and the lady of a house, a woman, a neighbor and a philosopher,
   drawn like those of people.js. */
(function (root) {
"use strict";
var A = root.Acts, K = A && A.Cast, Pic = A && A.Pic; if (!K || !Pic) { return; }
var P = K.P, S = K.S, leaf = K.leaf, star = K.star, C = K.C, LINE = C.LINE, W = K.WHO, X = Pic.X, R = Pic.R, WOOD = "#a8713c", WD = "#6f4524", GOLD = "#e2a93c", TAN = "#edbd92";
/* a bridge over the stream: the way across */
X.transitus = X.transitus || [P("#8fac7c", "M-56,0V-12H-24V0ZM56,0V-12H24V0Z") + P("#4f97ad", "M-26,0V-7C-18,-11 -12,-3 -4,-7C4,-11 12,-3 26,-7V0Z", 1.6) +
  P(WOOD, "M-34,-12C-20,-30 20,-30 34,-12H25C14,-22 -14,-22 -25,-12Z", 2) + S("M-22,-24V-33M0,-29V-38M22,-24V-33M-24,-32C-12,-40 12,-40 24,-32", WD, 2.4), 114, 42, 2];
/* the hourglass that lets things grow */
X.patientia = X.patientia || [Pic.idea(P("#e9f3f2", "M-7,-14H7C7,-7 2,-3 2,0C2,3 7,7 7,14H-7C-7,7 -2,3 -2,0C-2,-3 -7,-7 -7,-14Z", 1.7) + P("#e2b45c", "M-5.500,13C-4,8 4,8 5.500,13Z", 0.8) +
  R(-10, -18, 20, 4.5, WOOD, 1.5, 1.6) + R(-10, 13.5, 20, 4.5, WOOD, 1.5, 1.6) + leaf(12, 3, 24, 0.9) + leaf(-12, 3, -24, 0.9)), 60, 30, 30];

/* one slice of the whole, and the mind: a heart in the head */
X.pars = X.pars || [Pic.idea(Pic.Ci(0, 0, 16, "#e9dcc0", 1.8) + P("#e2a93c", "M0,0L15.200,-5A16,16 0 0 1 8,13.900Z", 1.8) + S("M0,0L-3,-15.700M0,0L-15.500,4", LINE, 1.4)), 60, 30, 30];
X.animus = X.animus || [Pic.idea(P("#f5cda8", "M-9,17V9C-17,4 -17,-15 -1,-16C11,-17 14,-7 13,-3L17,4L12,6V11C12,13 8,13 5,12V17Z", 1.9) +
  '<path d="M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z" transform="translate(-1 -3) scale(.850)" fill="#e2584f" stroke="' + LINE + '" stroke-width="1.700"/>'), 60, 30, 30];
/* a marked place, new things, the end of the road, a way of doing something */
X.locus = X.locus || [P("#a9bf83", "M-40,0C-36,-12 36,-12 40,0Z", 2) + '<ellipse cx="0" cy="-5" rx="22" ry="4.500" fill="none" stroke="#c1272d" stroke-width="3"/>' + S("M0,-5V-46", WD, 4.6) + S("M0,-5V-46", WOOD, 2.4) + P("#c1272d", "M1,-46L25,-38L1,-29Z", 1.8), 82, 48, 3];
X.nova = X.nova || [X.res[0] + '<g transform="translate(20 -20) scale(1.050)">' + Pic.SIGN.novus + "</g>", X.res[1] + 8, X.res[2] + 4, X.res[3]];
X.finis = X.finis || [Pic.idea(S("M-17,13C-10,4 -4,6 4,-1", "#8a6a44", 8) + S("M-17,13C-10,4 -4,6 4,-1", "#ecd9b0", 5) + S("M3,-13L15,5", LINE, 7) + S("M3,-13L15,5", "#c1272d", 4)), 60, 30, 30];
X.end_of_doing = [Pic.idea(S("M-17,13C-10,4 -4,6 4,-1", "#8a6a44", 8) + S("M-17,13C-10,4 -4,6 4,-1", "#ecd9b0", 5) + S("M3,-13L15,5", LINE, 7) + S("M3,-13L15,5", "#c1272d", 4)), 60, 30, 30];
X.modus = X.modus || [Pic.idea(S("M0,16V4C0,-4 -10,-3 -10,-13M0,4C0,-4 10,-3 10,-13", LINE, 6.4) + S("M0,16V4C0,-4 -10,-3 -10,-13", "#c9b48c", 3.4) + S("M0,16V4C0,-4 10,-3 10,-11", "#c1272d", 3.4) + P("#c1272d", "M5,-9L10,-18L15,-9Z", 1.4)), 60, 30, 30];
/* "this": a pointing hand; bronze: two bars and a sheet of it */
X.hoc = [Pic.idea('<g transform="translate(-2 1) scale(1.120)">' + P("#fffaf0", "M-13,-6H-3L0,-9C2,-10 4,-8 3,-6L2,-4H13C16,-4 16,0 13,0H5C7,0 7,4 4,4C6,4 5,8 3,8C4,8 3,11 1,11H-8L-13,9Z", 1.8) + P("#b3202a", "M-19,-7H-13V10H-19Z", 1.6) + "</g>"), 60, 30, 30];
X.aes = [P("#a9672b", "M-34,0L-26,-15H22L32,0Z", 2) + P("#d08a3e", "M-26,-15L-18,-24H28L22,-15Z", 1.7) + P("#8f5522", "M22,-15L28,-24L38,-9L32,0Z", 1.7) + P("#d08a3e", "M-20,-24L-13,-36H20L27,-24Z", 1.9) + P("#eab36a", "M-13,-36L-6,-43H25L20,-36Z", 1.6) + P("#a9672b", "M20,-36L25,-43L33,-31L27,-24Z", 1.6) + S("M-12,-29H8M-18,-8H6", "#fbe0b4", 2.2), 76, 44, 2];
/* alone: one small person, and two empty places */
X["urbs apart"] = X.urbs;
Pic.SIGN.alone = Pic.B('<g fill="none" stroke="#a08c74" stroke-width="1.300" stroke-dasharray="2 1.600"><circle cx="-8.500" cy="-3" r="2.400"/><path d="M-11.500,6V3.500C-11.500,.5 -5.500,.5 -5.500,3.500V6"/><circle cx="8.500" cy="-3" r="2.400"/><path d="M5.500,6V3.500C5.500,.5 11.500,.5 11.500,3.500V6"/></g><circle cy="-4.500" r="3.200" fill="#2f6d80" stroke="#3a2416" stroke-width="1"/><path d="M-4.300,7V3.300C-4.300,-.8 4.300,-.8 4.300,3.300V7Z" fill="#2f6d80" stroke="#3a2416" stroke-width="1"/>', "#fff6dc");
Pic.SIGN.almost = S("M-7,-2.500C-4,-6.500 -2,-6.500 0,-3.500C2,-.5 4,-.5 7,-4.500M-7,4.500C-4,.5 -2,.5 0,3.500C2,6.500 4,6.500 7,2.500", "#fff", 2.2);
/* signs: how many?, just as many, wholly, for the last time */
var DOTS = [[-5, -4], [0, -7], [5, -4], [-5, 2], [5, 2]].map(function (q) { return Pic.Ci(q[0], q[1], 1.9, "#7b181d", 0); }).join("");
Pic.SIGN.howmany = Pic.B('<g transform="translate(-3 1) scale(.900)">' + DOTS + '</g><text x="5" y="8" text-anchor="middle" font-size="14" font-weight="800" fill="#2f6d80" font-family="Georgia,serif">?</text>');
Pic.SIGN.asmany = Pic.B('<g transform="translate(-6 -1) scale(.560)">' + DOTS + '</g><g transform="translate(6 -1) scale(.560)">' + DOTS + "</g>" + S("M-3,6H3M-3,8.800H3", LINE, 1.6));
Pic.SIGN.whole = Pic.Ci(0, 0, 7.500, "#f3c659", 1.6) + Pic.Ci(0, 0, 3.6, "#7b181d", 0);
Pic.SIGN.last = S("M-8,-4V4M-4,-4V4M0,-4V4", "#fff", 1.9) + S("M5,-8V8", "#ff9d8f", 3);

function dye(h, map) {
  var o = {}, k, q;
  for (k in h) { o[k] = h[k]; if (typeof o[k] === "string") { for (q in map) { o[k] = o[k].split(q).join(map[q]); } } }
  return o;
}
function short(c, hi) { return dye(W.puer3.h, { "#3f2817": c, "#7a5535": hi }); }
function knot(c, hi, band) { return dye(W.mater.h, { "#7d4522": c, "#a8683c": hi, "#e2a93c": band }); }
function beard(c, hi) { return dye(W.vir.h, { "#3a2517": c, "#735034": hi }); }
/* whoever is at home here carries the keys at the belt */
var KEYS = S("M10,-31V-26", "#6f4524", 2) + '<circle cx="10" cy="-23" r="4" fill="none" stroke="' + LINE + '" stroke-width="3.600"/><circle cx="10" cy="-23" r="4" fill="none" stroke="' + GOLD + '" stroke-width="1.800"/>' +
  S("M8,-20L6,-11M12,-20L14,-11", LINE, 3.6) + S("M8,-20L6,-11M6,-11L3.500,-11.800M6.600,-14L4.300,-14.700M12,-20L14,-11M14,-11L16.500,-11.800M13.300,-14L15.600,-14.700", GOLD, 1.9);
var HAT = P("#8a5a3a", "M-34,-82C-22,-90 22,-90 34,-82C24,-76 -24,-76 -34,-82Z", 2) + P("#9c6b48", "M-18,-85C-17,-104 17,-104 18,-85C8,-81 -8,-81 -18,-85Z", 2) + S("M-18,-87C-8,-83 8,-83 18,-87", "#e2a93c", 3);
function plus(h, hat) { var o = {}, k; for (k in h) { o[k] = h[k]; } o.hat = hat; return o; }
W.dominus = { h: beard("#4a2f1a", "#7f5a38"), sk: C.SKIN, sl: "#f7e9c8", dress: "pallium", c: "#f7e9c8", c2: "#8a2a20", ears: 1, adult: 1, over: KEYS };
W.dominus2 = { h: short("#59493a", "#8b7863"), sk: TAN, sl: "#f3e3bf", dress: "pallium", c: "#f3e3bf", c2: "#2f5f6d", ears: 1, adult: 1, over: KEYS };
W.domina = { h: knot("#6a3d1c", "#a06d3e", "#c1272d"), sk: C.SKIN, sl: "#fbf1d8", dress: "stola", c: "#8a2a20", c2: GOLD, ears: 1, over: KEYS };
W.domina2 = { h: knot("#3f2717", "#6d4a30", "#e2a93c"), sk: TAN, sl: "#fbf1d8", dress: "stola", c: "#2f5f6d", c2: GOLD, ears: 1, over: KEYS };
W.mulier = { h: knot("#4a2f1a", "#7f5a38", "#7fa650"), sk: C.SKIN, sl: "#f3e6c8", dress: "stola", c: "#6f8f5a", c2: "#f3e6c8", ears: 1 };
W.mulier2 = { h: knot("#a8692e", "#d79a55", "#2f7a86"), sk: C.SKIN, sl: "#f3e6c8", dress: "stola", c: "#c26a45", c2: "#f3e6c8", ears: 1 };
W.vicinus = { h: plus(beard("#93591f", "#cc9148"), HAT), sk: C.SKIN, sl: "#d9c08a", dress: "tunic", c: "#d9c08a", c2: "#5f7a4a", ears: 1, adult: 1 };
W.philosophus = { h: dye(W.magister.h, { "#b9b3a8": "#6b4a35", "#cfc9bd": "#80604a", "#9e988b": "#4d3424", "#f1ede3": "#a88a70" }), sk: C.SKIN, sl: "#cfd8e2", dress: "pallium", c: "#e3e8ee", c2: "#4a5f80", ears: 1, old: 1,
  over: '<path d="' + star(-2, -40, 6, 2.6) + '" fill="#ffd75e" stroke="' + LINE + '" stroke-width="1.200"/>' };
/* full of fear: a ghost in the head */
if (!Pic.SIGN.metus) { Pic.SIGN.metus = Pic.Ci(0, 0, 12.5, "#fffaf0", 1.8) + Pic.T(0, -1, 0.4, X.metus[0]); }
/* the earth as we see it */
if (X.orbis) { X["orbis magnus"] = [Pic.T(0, 0, 2, X.orbis[0]), X.orbis[1] * 2, X.orbis[2] * 2, X.orbis[3] * 2]; }
/* the desire of a thing: the heart that wants it */
X.amor_rei = X.amor_rei || X.amor;
/* a game with dice and a ball, and the games that a whole city comes to see */
if (!X.lusus) {
  X.lusus = [R(-31, -17, 27, 27, "#fffaf0", 5, 2.2) + [[-24, -10], [-11, -10], [-17.5, -3.5], [-24, 3], [-11, 3]].map(function (p) { return Pic.Ci(p[0], p[1], 2.6, "#c1272d", 0); }).join("") +
    R(-8, -34, 22, 22, "#fffaf0", 4.5, 2) + [[-2, -28], [8, -18]].map(function (p) { return Pic.Ci(p[0], p[1], 2.3, "#3d2b1c", 0); }).join("") +
    Pic.Ci(18, -3, 15, "#e2a93c", 2.2) + S("M5,-10Q18,-2 31,-10M5,4Q18,-2 31,4", "#c1272d", 2.6), 68, 36, 14];
}
if (!X.ludi_publici) {
  X.ludi_publici = [S("M-52,-34V-62M0,-44V-70M52,-34V-62", "#6f4524", 2.6) + P("#c1272d", "M-52,-62L-34,-57L-52,-51Z", 1.5) + P("#e2a93c", "M0,-70L18,-65L0,-59Z", 1.5) + P("#c1272d", "M52,-62L70,-57L52,-51Z", 1.5) +
    P("#e9dcc0", "M-72,-22C-72,-54 72,-54 72,-22V-4C72,18 -72,18 -72,-4Z", 2.4) + P("#ecc988", "M-60,-22A60,19 0 1 1 60,-22A60,19 0 1 1 -60,-22Z", 2) +
    S("M-62,0V-6A5,6 0 0 1 -52,-6V4M-42,7V0A5,6 0 0 1 -32,0V9M-20,10V3A5,6 0 0 1 -10,3V11M10,11V3A5,6 0 0 1 20,3V10M32,9V0A5,6 0 0 1 42,0V7M52,4V-6A5,6 0 0 1 62,-6V0", "#8a6a44", 2) +
    (X.equus ? '<g transform="translate(6 -14) scale(.520)">' + X.equus[0] + "</g>" : ""), 146, 72, 14];
}
})(typeof window === "undefined" ? global : window);
