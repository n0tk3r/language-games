/* An action as a thing (2.45): the round pictures for "legendī", "legendō", "legendum". The rim has the color of the verb's plate.
     Acts.Coin.X["amō"]      what the action is, drawn within a circle of 19
     Acts.Coin.name(verb)    the picture of the action as a noun ("ars legendī"), Pic.X[name]
     Acts.Coin.sign(verb)    the same as a small sign, for the action as an adjective ("librōs legendōs"), Pic.SIGN[name] */
(function (root) {
"use strict";
var A = root.Acts, K = A && A.Cast, Pic = A && A.Pic; if (!K || !Pic) { return; }
var P = K.P, S = K.S, O = K.O, leaf = K.leaf, bloom = K.bloom, star = K.star, C = K.C, LINE = C.LINE, T = Pic.T, R = Pic.R, Ci = Pic.Ci, X = Pic.X,
  RED = "#c1272d", DR = "#7b181d", GOLD = "#e2a93c", LG = "#ffd75e", PAP = "#f6e9c6", WOOD = "#a8713c", WD = "#6f4524", STONE = "#e9dcc0", SEA = "#4f97ad",
  STEEL = "#c3cad3", LEAF = "#7fa650", TEAL = "#2f6d80", RIM = "#8a3a12";
var HEART = "M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z";
function heart(x, y, s, f) { return T(x, y, s, '<path d="' + HEART + '" fill="' + (f || RED) + '" stroke="' + LINE + '" stroke-width="' + (1.7 / s) + '" stroke-linejoin="round"/>'); }
function text(t, x, y, z, f) {
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + z + '" font-weight="800" fill="' + (f || LINE) + '" font-family="Georgia,serif">' + t + "</text>";
}
/* a speech bubble with something in it */
function bubble(x, y, s, d, left, f) {
  return T(x, y, s, P(f || "#fffaf0", left ? "M-12,-10H12C16,-10 16,8 12,8H-2L-10,15L-8,8H-12C-16,8 -16,-10 -12,-10Z" : "M-12,-10H12C16,-10 16,8 12,8H8L10,15L2,8H-12C-16,8 -16,-10 -12,-10Z", 1.8 / s) + d);
}
function hand(x, y, s, r, flip) {
  return '<g transform="translate(' + x + " " + y + ") scale(" + (flip ? -s : s) + " " + s + ") rotate(" + (r || 0) + ')">' +
    P("#f5cda8", "M-14,2C-9,-3 -3,-4 2,-3L10,-6C13,-6 13,-3 10,-2L5,0H13C16,0 16,4 13,4L4,5C-1,8 -8,8 -14,7Z", 1.8 / s) + "</g>";
}
var BOOK = P(PAP, "M0,-7C-5,-11 -13,-10 -17,-8V8C-13,6 -5,5 0,9C5,5 13,6 17,8V-8C13,-10 5,-11 0,-7Z", 1.8) + S("M0,-7V8.500", LINE, 1.7) +
    S("M-13,-4Q-8,-5 -4,-3M-13,0Q-8,-1 -4,1M13,-4Q8,-5 4,-3M13,0Q8,-1 4,1", "#8a6a44", 1.5),
  EYE = P("#fff", "M-10,0Q0,-9 10,0Q0,9 -10,0Z", 1.8) + Ci(0, 0, 3.700, TEAL, 0) + Ci(0, 0, 1.700, LINE, 0),
  EAR = P("#f5cda8", "M-5,-1C-5,-11 9,-12 9,-2C9,4 4,5 4,10C4,15 -4,15 -5,10", 1.8) + S("M-1,-1C-1,-6 5,-6 5,-2C5,1 2,1 1.500,4", LINE, 1.6),
  OWL = P("#a8713c", "M-13,-12L-14,-20L-7,-15H7L14,-20L13,-12C17,2 12,18 0,18C-12,18 -17,2 -13,-12Z", 2) + Ci(-6, -7, 5.500, "#fff", 1.6) + Ci(6, -7, 5.500, "#fff", 1.6) +
    Ci(-6, -7, 2.200, LINE, 0) + Ci(6, -7, 2.200, LINE, 0) + P(GOLD, "M-2.500,-3H2.500L0,2Z", 1.3),
  WAVE = S("M-17,0Q-12.700,-5 -8.500,0T0,0T8.500,0T17,0", SEA, 3), HOUSE = P("#f3dfb2", "M-9,0V-10H9V0Z", 1.7) + P("#b5482f", "M-12,-9L0,-19L12,-9Z", 1.7) + P(WD, "M-3,0V-6H3V0Z", 1.2),
  ROSE = Ci(0, 0, 4.600, RED, 1.4) + S("M-1.800,-.8C-1,-2.600 2,-2 1.500,.2C1.200,1.800 -1.200,1.600 -1,.3", "#ffd9d2", 1.1),
  MOON = P(LG, "M5,-13C-5,-12 -10,-4 -7,4C-4,12 6,14 12,8C3,9 -2,3 0,-4C1,-8 3,-11 5,-13Z", 1.7), GLASS = S("M6,6L15,15", LINE, 6.4) + S("M6,6L15,15", WOOD, 3.2) + Ci(-2, -2, 11, "#dff0f3", 2.2);
var D = {
  "legō": T(0, 6, 0.86, BOOK) + T(0, -10, 0.82, EYE),
  "scrībō": R(-14, -12, 25, 25, WOOD, 2, 1.8) + R(-10.500, -8.500, 18, 18, "#e7c879", 1, 1) + S("M-7.500,-4H3M-7.500,0H1M-7.500,4H-3", WD, 1.7) +
    P(STEEL, "M-1,6L1,1L14,-15L18,-12L5,4Z", 1.6),
  "discō": T(0, -4, 0.66, OWL) + T(0, 11, 0.72, BOOK),
  "sciō": T(0, 1, 0.9, OWL),
  "doceō": R(-17, -14, 25, 20, "#4d6b4a", 2, 1.9) + text("ABC", -4.500, 0, 10.500, "#fffaf0") + S("M16,12L3,1", LINE, 4.4) + S("M16,12L3,1", GOLD, 2.2) + S("M-12,6L-15,15M3,6L6,15", LINE, 2),
  "faciō": T(1, -5, 0.95, '<g transform="rotate(-38)">' + R(-2.500, -4, 5, 24, WOOD, 1.5, 1.7) + R(-10, -12, 20, 9, STEEL, 2, 1.8) + "</g>") + P("#8d97a6", "M-15,10H8L5,16H-12Z", 1.7) +
    S("M-13,5L-17,1M-8,3V-3", GOLD, 2),
  "vītō": P(STONE, "M-10,15C-12,5 -5,1 1,1C8,1 12,7 11,15Z", 1.8) + S("M-17,12C-19,-14 6,-22 14,-7", LINE, 5.4) + S("M-17,12C-19,-14 6,-22 14,-7", GOLD, 3) + P(GOLD, "M7,-7L20,-11L17,2Z", 1.5),
  "vīvō": heart(0, 3, 1.12) + S("M0,-10V-16M-10,-8L-14,-13M10,-8L14,-13M-13,2H-18M13,2H18M-9,12L-13,16M9,12L13,16", GOLD, 2.600),
  "labōrō": S("M-13,-15L8,10", LINE, 5) + S("M-13,-15L8,10", WOOD, 2.6) + P(STEEL, "M3,12L10,5L16,13C13,16 8,16 3,12Z", 1.7) + P("#8fc7d8", "M7,-14C10,-9 11,-6 7.500,-5C4,-6 5,-9 7,-14ZM14,-7C16,-4 17,-1 14.500,-.5C12,-1 12.500,-4 14,-7Z", 1.2) +
    S("M-14,15H2", WD, 2.4),
  "dormiō": T(-4, 0, 0.95, MOON) + text("z", 7, -1, 15) + text("z", 13, -9, 11),
  "pernoctō": T(4, 16, 1.02, HOUSE) + T(-9, -8, 0.62, MOON),
  "redeō": T(7, 15, 0.86, HOUSE) + S("M-14,13C-20,-6 -12,-15 2,-14", LINE, 4.800) + S("M-14,13C-20,-6 -12,-15 2,-14", RED, 2.600) + P(RED, "M0,-20L9,-13L0,-8Z", 1.4),
  "discēdō": P(STONE, "M-17,15V-6C-17,-17 -1,-17 -1,-6V15H-5V-6C-5,-12 -13,-12 -13,-6V15Z", 1.7) + S("M-9,5H9", LINE, 5) + S("M-9,5H9", RED, 2.800) + P(RED, "M8,-1L17,5L8,11Z", 1.5),
  "loquor": bubble(1, -1, 1.12, S("M-9,-5H9M-9,-1H9M-9,3H3", TEAL, 2)),
  "rogō": bubble(1, -1, 1.12, text("?", 0, 5, 18, TEAL)),
  "respondeō": bubble(-5, -7, 0.72, text("?", 0, 5, 17, TEAL), true) + bubble(5, 7, 0.8, S("M-7,-1L-2,4L7,-6", "#3f7a3c", 3.600), false, "#eef6df"),
  "dō": hand(-3, 8, 1.02, 0) + T(2, -5, 0.9, R(-8, -7, 16, 13, RED, 1.5, 1.9) + S("M0,-7V6M-8,-1.500H8", LG, 2.600) + S("M0,-7C-7,-14 -9,-6 0,-7C9,-6 7,-14 0,-7", GOLD, 2.200)),
  "videō": T(0, 0, 1.6, EYE),
  "errō": S("M-13,13C-2,14 -14,2 -4,1S2,-9 -3,-13", WD, 2.6) + S("M6,-8L15,1M15,-8L6,1", LINE, 5.4) + S("M6,-8L15,1M15,-8L6,1", RED, 3.200) + Ci(-13, 13, 2.600, LG, 1.3),
  "nāvigō": P(WOOD, "M-14,5H14C12,12 8,13 0,13C-8,13 -12,12 -14,5Z", 1.8) + S("M0,5V-16", WD, 2.4) + P("#fff6dc", "M-9,-13H9C12,-6 11,-2 9,1H-9C-6,-3 -6,-8 -9,-13Z", 1.7) + S("M-7,-6H10", RED, 2.200) + T(0, 14, 0.95, WAVE),
  "audiō": T(3, 0, 1.12, EAR) + S("M-9,-6Q-13,0 -9,6M-14,-9Q-19,0 -14,9", RED, 2.200),
  "quaerō": GLASS + text("?", -2, 4, 15, TEAL),
  "ambulō": T(-6, 3, 0.95, SHOE(-14)) + T(8, -5, 0.95, SHOE(10)),
  "cēnō": P("#c98a3c", "M-15,1H15C14,10 8,14 0,14C-8,14 -14,10 -15,1Z", 1.9) + O(0, 1, 15, 3.600, "#8a3a12") + S("M-6,-6Q-9,-10 -6,-14M0,-5Q-3,-10 0,-15M6,-6Q3,-10 6,-14", "#8a7a66", 2),
  "bibō": P(GOLD, "M-10,-12H10C10,-1 6,3 2,4V11H7V15H-7V11H-2V4C-6,3 -10,-1 -10,-12Z", 1.9) + O(0, -12, 10, 3, "#8fc7d8"),
  "experior": P("#f3dfb2", "M-16,-15H2V15H-16Z", 1.8) + Ci(-7, -2, 3, LINE, 0) + P(LINE, "M-8.500,-1L-5.500,-1L-4.500,7H-9.500Z", 0) + '<g transform="translate(9 4) rotate(-14)">' +
    Ci(5, 0, 4.600, GOLD, 1.7) + S("M1,0H-10M-10,0V4M-6,0V3.500", LINE, 4.200) + S("M1,0H-10M-10,0V4M-6,0V3.500", GOLD, 2.200) + "</g>",
  "amō": heart(-5, -2, 1.05) + heart(7, 6, 0.78, "#e2584f"),
  "inveniō": GLASS + '<path d="' + star(-2, -2, 7.500, 3.300) + '" fill="' + GOLD + '" stroke="' + LINE + '" stroke-width="1.200"/>',
  "mittō": P(PAP, "M-9,-6H11V8H-9Z", 1.8) + S("M-9,-6L1,2L11,-6", LINE, 1.700) + P("#fff", "M-9,-3C-14,-12 -18,-11 -18,-8C-17,-3 -13,0 -9,1Z", 1.600) + Ci(1, 3, 2.700, RED, 1.200) + S("M-17,6H-12M-18,11H-11", "#8a5a34", 1.900),
  "petō": hand(-5, 8, 0.98, -30) + '<path d="' + star(7, -8, 8.500, 3.800) + '" fill="' + LG + '" stroke="' + LINE + '" stroke-width="1.600"/>',
  "ōrnō": S("M-15,-9C-10,9 10,9 15,-9", LINE, 5) + S("M-15,-9C-10,9 10,9 15,-9", LEAF, 3) + [[-14, -8], [-7.500, 2], [0, 5], [7.500, 2], [14, -8]].map(function (q) { return T(q[0], q[1], 0.92, ROSE); }).join(""),
  "trānseō": T(0, 10, 0.95, WAVE) + T(0, 15, 0.7, WAVE) + S("M-14,3C-10,-14 6,-16 11,-3", LINE, 4.800) + S("M-14,3C-10,-14 6,-16 11,-3", RED, 2.600) + P(RED, "M5,-3L16,-5L13,5Z", 1.4),
  "servō": P("#5f86b0", "M-13,-13C-7,-13 -3,-14 0,-17C3,-14 7,-13 13,-13C14,2 9,12 0,17C-9,12 -14,2 -13,-13Z", 2) + heart(0, 0, 0.95, "#fff6dc"),
  "iuvō": hand(-7, 3, 0.86, -6) + hand(7, -3, 0.86, -6, true),
  "recitō": T(-4, 2, 0.72, Pic.X.liber ? P(PAP, "M-17,-20C-6,-24 6,-16 17,-20V16C6,20 -6,12 -17,16Z", 2.4) + S("M-10,-11Q0,-14 10,-11M-10,-4Q0,-7 10,-4M-10,3Q0,0 10,3", "#8a6a44", 2.4) : "") + T(12, -5, 0.9, Pic.NOTE),
  "mūtō": S("M-12,-3C-10,-15 6,-16 11,-7M12,3C10,15 -6,16 -11,7", LINE, 5) + S("M-12,-3C-10,-15 6,-16 11,-7M12,3C10,15 -6,16 -11,7", TEAL, 2.800) + P(TEAL, "M15,-12L13,-1L5,-7Z", 1.4) + P(TEAL, "M-15,12L-13,1L-5,7Z", 1.4),
  "regō": T(0, 2, 1.12, P(GOLD, "M-13,7L-14,-7L-7,-1L0,-12L7,-1L14,-7L13,7Z", 1.8) + Ci(0, 2.500, 2.300, RED, 1)),
  "laudō": S("M-3,14C-16,8 -16,-8 -6,-15M3,14C16,8 16,-8 6,-15", LINE, 3.200) + S("M-3,14C-16,8 -16,-8 -6,-15M3,14C16,8 16,-8 6,-15", LEAF, 1.700) +
    [[-12, 6, -60], [-14, -2, -40], [-11, -10, -20], [12, 6, 60], [14, -2, 40], [11, -10, 20]].map(function (q) { return leaf(q[0], q[1], q[2], 0.8); }).join("") + '<path d="' + star(0, 0, 6.500, 2.900) + '" fill="' + GOLD + '" stroke="' + LINE + '" stroke-width="1.200"/>',
  "fatīgō": Ci(0, 1, 15, "#f5cda8", 1.9) + S("M-9,-2Q-6,1 -3,-2M3,-2Q6,1 9,-2", LINE, 2.2) + O(0, 8, 3.4, 4.4, "#7b181d") + P("#8fc7d8", "M13,-13C17,-7 18,-3 14,-2C10,-3 10,-7 13,-13Z", 1.4),
  "līberō": S("M-15,14V-2C-15,-13 3,-13 3,-2V14ZM-9,14V-9M-3,14V-9", WD, 2.300) + P("#fff", "M3,-6C6,-12 12,-12 12,-7L18,-9L13,-3C10,1 5,0 3,-6Z", 1.600)
};
function SHOE(r) {
  return '<g transform="rotate(' + r + ')">' + P("#c98a3c", "M-4,-9C-4,-14 5,-14 5,-8C5,-3 3,0 4,5C4,10 -4,10 -4,5C-4,0 -4,-4 -4,-9Z", 1.7) + S("M-4,-7L4.500,-3M4.500,-8L-4,-3M-3.500,3H3.500", RED, 1.700) + "</g>";
}
/* other verbs with the same picture */
var SAME = { "dīcō": "loquor", "nārrō": "loquor", "cernō": "videō", "spectō": "videō", "intellegō": "sciō", "cōnservō": "servō", "dēfendō": "servō", "dōnō": "dō", "dēbeō": "", "cupiō": "petō", "agō": "faciō", "gerō": "faciō",
    "canō": "recitō", "cantō": "recitō", "currō": "ambulō", "eō": "ambulō", "exeō": "discēdō", "fugiō": "discēdō", "beō": "" };
function of(v) { return D[v] ? v : SAME[v] || ""; }
A.Coin = { D: D, of: of, RIM: RIM,
  name: function (v) {
    var k = of(v), z = "coin:" + k;
    if (!k) { return ""; }
    if (!X[z]) { X[z] = ['<circle r="29" fill="' + RIM + '" stroke="' + LINE + '" stroke-width="2.200"/><circle r="26.300" fill="none" stroke="#ffd9a0" stroke-width="1.500" stroke-dasharray="4 3.500"/><circle r="23.500" fill="#fffaf0" stroke="' + LINE +
      '" stroke-width="1.200"/>' + D[k], 60, 30, 30]; }
    return z;
  },
  sign: function (v) {
    var k = of(v), z = "coin:" + k;
    if (!k) { return ""; }
    if (!Pic.SIGN[z]) { Pic.SIGN[z] = '<circle r="13.500" fill="' + RIM + '" stroke="' + LINE + '" stroke-width="1.700"/><circle r="11" fill="#fffaf0"/>' + T(0, 0, 0.56, D[k]); }
    return z;
  }
};
})(typeof window === "undefined" ? global : window);
