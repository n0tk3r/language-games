/* More pictures for the little stage: what the sentences of chapters 2 to 32 still lacked (2.47). The same three kinds as in things.js:
   h carried in the hands, g standing on the ground, a an idea that floats. [drawing, width, how far up, how far down]. */
(function (root) {
"use strict";
var A = root.Acts, K = A && A.Cast, Q = A && A.Pic; if (!K || !Q) { return; }
var P = K.P, S = K.S, leaf = K.leaf, star = K.star, LINE = K.C.LINE, R = Q.R, T = Q.T, Ci = Q.Ci, idea = Q.idea, B = Q.B, X = Q.X, SIGN = Q.SIGN,
  RED = "#c1272d", DR = "#7b181d", GOLD = "#e2a93c", LG = "#ffd75e", WOOD = "#a8713c", WD = "#6f4524", STONE = "#e9dcc0", SD = "#b9a987", SKIN = "#f5cda8", LIP = "#d9505a",
  HAIR = "#8a5a34", HEART = "M0,8C-12,0 -10,-8.500 -4.700,-8.500C-2,-8.500 -.6,-6.500 0,-5C.6,-6.500 2,-8.500 4.700,-8.500C10,-8.500 12,0 0,8Z";
function heart(x, y, s, f) { return '<path d="' + HEART + '" transform="translate(' + x + " " + y + ") scale(" + s + ')" fill="' + (f || "#e2584f") + '" stroke="' + LINE + '" stroke-width="' + (1.7 / s).toFixed(2) + '" stroke-linejoin="round"/>'; }
function el(x, y, a, b, f, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" stroke="' + LINE + '" stroke-width="' + (w || 1.6) + '"/>'; }
function spark(x, y, r) { return '<path d="' + star(x, y, r, r * 0.36, 4) + '" fill="' + LG + '" stroke="#a8721e" stroke-width="1"/>'; }
function text(t, size, y, f) { return '<text x="0" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (f || DR) + '" font-family="Georgia,serif">' + t + "</text>"; }
function add(o) { var k; for (k in o) { X[k] = X[k] || o[k]; } }
/* a head seen from the side, with something in it */
var HEAD = P(SKIN, "M-9,17V9C-17,4 -17,-15 -1,-16C11,-17 14,-7 13,-3L17,4L12,6V11C12,13 8,13 5,12V17Z", 1.9);
/* a face from the front: hair, eyes, mouth */
function face(hair, more, mouth) {
  return hair + Ci(0, 2, 10.5, SKIN, 1.9) + S("M-4,1V2.200M4,1V2.200", LINE, 2.4) + S(mouth || "M-4,6Q0,9.500 4,6", LINE, 1.7) + more;
}
add({
  /* a kiss */
  basium: [idea(P(LIP, "M-16,-1C-11,-10 -5,-10 0,-5.500C5,-10 11,-10 16,-1C9,10 -9,10 -16,-1Z", 1.9) + S("M-14,-1C-6,1.500 6,1.500 14,-1", LINE, 1.7) + heart(12, -14, 0.5) + heart(-13, -13, 0.36)), 60, 30, 30],
  /* a column that has fallen to pieces */
  exitium: [idea(P(STONE, "M-17,17V12H5V17Z", 1.7) + P("#fbf6e8", "M-14,12V-7L-10,-3L-6,-9L-2,-2L2,-5V12Z", 1.8) + S("M-9.500,11V1M-3.500,11V3", SD, 1.3) + P("#fbf6e8", "M8,16L18,9L14,1L5,8Z", 1.8) + S("M9,12L15,7.500", SD, 1.3) + P(STONE, "M-3,-15L6,-18L9,-12L1,-10Z", 1.6)), 60, 30, 30],
  /* a young face and an old one */
  adulescentia: [idea(face(P(HAIR, "M-12,6C-15,-15 15,-15 12,6Z", 1.8), P(HAIR, "M-10.500,1C-9,-8 -3,-6 1,-7C5,-8 10,-5 10.500,1C12,-12 -12,-12 -10.500,1Z", 1.4) + el(-6.500, 5, 1.8, 1.2, "#f0a08c", 0.1) + el(6.500, 5, 1.8, 1.2, "#f0a08c", 0.1)) + leaf(13, -9, 30, 0.8) + leaf(-13, -9, -30, 0.8)), 60, 30, 30],
  senectus: [idea(face(P("#f4f1ea", "M-13,7C-16,-13 16,-13 13,7Z", 1.8), P("#f4f1ea", "M-9.500,5C-8,20 8,20 9.500,5C5,8.500 -5,8.500 -9.500,5Z", 1.7) + S("M-6.500,-2.500L-2.500,-1.500M6.500,-2.500L2.500,-1.500", "#b9b5a6", 1.9) + S("M-3,-6.500Q0,-7.500 3,-6.500", "#c98d6c", 1.2), "M-2.500,8.500Q0,10 2.500,8.500")), 60, 30, 30],
  /* the mind: a light in the head; reason: a balance in it */
  mens: [idea(HEAD + S("M-1,-13.500V-15M-9,-10L-10,-11M7,-10L8,-11M-11,-3H-12.500", "#a8721e", 1.5) + Ci(-1, -5, 5.5, LG, 1.5) + S("M-3,2.500H1M-2.500,4.800H.5", LINE, 1.7)), 60, 30, 30],
  ratio: [idea(HEAD + S("M-1,-11.500V6M-5,6H3M-8,-9H6", DR, 1.9) + P(LG, "M-11.500,-2L-8,-8.500L-4.500,-2Z", 1.2) + P(LG, "M2.500,-2L6,-8.500L9.500,-2Z", 1.2)), 60, 30, 30],
  /* a strong body */
  corpus: [idea(P(SKIN, "M-4,-7C-9,-8 -13,-10 -14,-15L-10,-17C-8,-12 -5,-12 0,-12C5,-12 8,-12 10,-17L14,-15C13,-10 9,-8 6,-6L5,5H-5L-6,-6Z", 1.7) + P(SKIN, "M-5,8L-7,18H-2L0,11L2,18H7L5,8Z", 1.7) + P("#fffaf0", "M-6,3H6L6.500,11H1L0,9L-1,11H-6.500Z", 1.6) + Ci(0, -14.500, 4.300, SKIN, 1.7) + P(HAIR, "M-4.300,-15C-4,-20.500 4,-20.500 4.300,-15C2,-17 -2,-17 -4.300,-15Z", 1.2)), 60, 30, 30],
  /* delight: a face that beams */
  voluptas: [idea(Ci(0, 1, 11.5, LG, 1.9) + S("M-6.500,-1Q-4.500,-4.500 -2.500,-1M2.500,-1Q4.500,-4.500 6.500,-1", LINE, 1.9) + P("#fffaf0", "M-6.500,3.500H6.500C5.500,10.500 -5.500,10.500 -6.500,3.500Z", 1.6) + spark(14, -12, 5) + spark(-15, -10, 4) + spark(15, 11, 3.5)), 60, 30, 30],
  natura: [idea(Ci(11, -11, 5, LG, 1.4) + P("#a9bf83", "M-21,12C-12,1 -2,3 3,9C9,3 16,5 21,11C15,24 -15,24 -21,12Z", 1.6) + S("M-7,10V-2", WD, 3.4) + P("#7fa650", "M-7,-17C2,-17 5,-6 -1,-2C-4,0 -10,0 -13,-2C-19,-6 -16,-17 -7,-17Z", 1.7) + Ci(6, 10, 1.6, RED, 0.8) + Ci(12, 13, 1.6, LG, 0.8) + S("M-18,17C-10,13 -4,20 4,17", "#4f97ad", 2.4)), 60, 30, 30],
  /* a judge's decision: the balance */
  iudicium: [idea(S("M0,-15V14M-8,14.500H8M-14,-9H14", LINE, 2.8) + S("M-14,-9L-19,4M-14,-9L-9,4M14,-9L9,4M14,-9L19,4", LINE, 1.3) + P(GOLD, "M-20,4H-8C-9,10 -19,10 -20,4Z", 1.6) + P(GOLD, "M8,4H20C19,10 9,10 8,4Z", 1.6) + Ci(0, -15, 2.6, RED, 1.4)), 60, 30, 30],
  /* power: crown and staff */
  imperium: [idea(S("M-13,17L13,-15", WD, 4.6) + S("M-13,17L13,-15", GOLD, 2.4) + Ci(14, -16, 3, RED, 1.4) + P(LG, "M-14,8L-16,-8L-8,-1L-2,-12L4,-1L12,-8L10,8Z", 1.8) + R(-14, 6, 24, 5, GOLD, 1, 1.6)), 60, 30, 30],
  /* comfort: a heart that is bandaged */
  solacium: [idea(heart(0, 2, 1.65) + '<g transform="rotate(-24 0 1)">' + R(-13, -4, 26, 8.5, "#fbeed2", 4, 1.6) + Ci(-3, -1.400, 0.8, "#c9a26a", 0) + Ci(3, -1.400, 0.8, "#c9a26a", 0) + Ci(-3, 1.800, 0.8, "#c9a26a", 0) + Ci(3, 1.800, 0.8, "#c9a26a", 0) + "</g>"), 60, 30, 30],
  /* the evening: the sun goes down */
  vesper: [idea(P("#8a4b3c", "M-24,5H24A24.500,24.500 0 0 1 -24,5Z", 0.4) + P("#ffd75e", "M-10,5A10,10 0 0 1 10,5Z", 1.7) + S("M0,-9V-12.500M-9,-6L-12,-9M9,-6L12,-9", "#fff2c4", 2) + S("M-24,5H24", LINE, 1.6) + S("M-8,10H8M-5,14.500H5", "#f2b56a", 1.8) + spark(15, -13, 3), null, "#f3a566"), 60, 30, 30],
  /* poverty: a coin crossed out, as on the sign of the poor */
  paupertas: [idea('<circle r="17" fill="#f3c659" stroke="' + LINE + '" stroke-width="2"/>' + S("M-5.500,-8V8M5.500,-8V8", "#a8721e", 3.4) + S("M-18,18L18,-18", LINE, 7.5) + S("M-18,18L18,-18", RED, 4.6)), 60, 30, 30],
  /* a language: a mouth that speaks, and letters */
  lingua: [idea(T(-4, 3, 0.86, HEAD) + S("M9,8.500L13,7", LINE, 1.8) + P("#fffaf0", "M4,-18H21V-6H12L8,-2V-6H4Z", 1.5) + '<text x="12.500" y="-8.500" text-anchor="middle" font-size="10" font-weight="800" fill="' + DR + '" font-family="Georgia,serif">Aa</text>'), 60, 30, 30],
  /* parts of the body */
  genu: [idea(P(SKIN, "M-18,-12L-13,-18C-4,-12 4,-7 10,-2C14,2 12,7 9,9L4,20H-5L-1,7C-8,2 -14,-5 -18,-12Z", 1.8) + S("M12,-8Q19,-1 15,8", RED, 2.4) + S("M6,-1Q9,2 6,5", "#c98d6c", 1.6)), 60, 30, 30],
  os: [idea(P(LIP, "M-15,0C-10,-10 -5,-10 0,-6.500C5,-10 10,-10 15,0C9,13 -9,13 -15,0Z", 1.9) + P("#7b2a30", "M-11,0C-6,-4 6,-4 11,0C6,7 -6,7 -11,0Z", 1.5) + P("#fff", "M-8,-1.800C-4,-3.400 4,-3.400 8,-1.800L6.500,1H-6.500Z", 1)), 60, 30, 30],
  auris: [idea(P(SKIN, "M-8,13C-14,2 -13,-15 1,-16C13,-16 14,-3 7,3C3,7 5,14 -1,16C-5,17 -7,16 -8,13Z", 1.9) + S("M-6,-3C-6,-12 7,-13 7,-5C7,0 0,1 1,7M-3,2C-2,0 0,0 1,1", "#b9764f", 1.9) + S("M15,-9Q19,-3 15,3M19.500,-11Q24,-3 19.500,5", RED, 1.8)), 60, 30, 30],
  /* a hut to shelter in */
  perfugium: [P("#efe0c0", "M-34,0V-36L0,-58L34,-36V0Z", 2.2) + P("#6b4a2e", "M-10,0V-22C-10,-33 10,-33 10,0Z", 1.9) + S("M-26,-1V-30M26,-1V-30M-18,-1V-34M18,-1V-34", "#c9b48c", 1.6) + P("#d9b56a", "M-46,-31L0,-68L46,-31L40,-24L0,-54L-40,-24Z", 2.2) + S("M-34,-33L-28,-29M-22,-43L-16,-38M-10,-53L-5,-47M34,-33L28,-29M22,-43L16,-38M10,-53L5,-47", "#a8843c", 1.7) + P("#8fac7c", "M-56,0C-50,-9 -38,-8 -36,0ZM56,0C50,-10 38,-9 35,0Z", 1.8), 116, 70, 2],
  /* a territory: boundary stones round the land */
  fines: [P("#a9bf83", "M-66,0C-54,-17 54,-17 66,0Z", 2) + S("M-52,-7C-30,-19 30,-19 52,-7", RED, 2.6).replace("/>", ' stroke-dasharray="7 6"/>') + [[-54, -3, 1], [54, -3, 1], [-20, -12, 0.8], [20, -12, 0.8]].map(function (s) { return T(s[0], s[1], s[2], P(STONE, "M-8,1V-17C-8,-25 8,-25 8,-17V1Z", 2) + S("M-3.500,-15H3.500M-3.500,-10H3.500", SD, 1.6)); }).join(""), 136, 32, 3],
  /* a window in its wall */
  fenestra: [R(-36, -82, 72, 82, "#f0dcb4", 1, 2.2) + S("M-36,-14H-24M36,-14H22M-36,-70H-28M36,-66H28", "#cdb384", 1.8) + R(-21, -68, 42, 44, WOOD, 2, 2.2) + R(-16, -63, 32, 34, "#a7d6ea", 0, 1.6) + S("M0,-63V-29M-16,-46H16", WD, 3.2) + S("M-12,-52L-6,-59M5,-35L12,-43", "#fff", 1.8) + R(-25, -26, 50, 5.5, STONE, 1, 1.8), 74, 84, 2]
});

var HT = '<path d="' + HEART + '" transform="translate(0 2) scale(2.150)" fill="#ee7a70" stroke="' + LINE + '" stroke-width=".9" stroke-linejoin="round"/>';
add({
  amor_patriae: [idea(HT + P("#a9bf83", "M-14,9C-8,-1 6,-3 13,7L0,19Z", 1.3) + P("#fff0cc", "M-7,6V-2L-2,-6L3,-2V6Z", 1.3) + P("#c8653f", "M-9,-1L-2,-7.500L5,-1Z", 1.3) + S("M8,6V-7", WD, 1.7) + P(RED, "M8,-7L15,-4.500L8,-2Z", 1.1)), 60, 30, 30],
  amor_laudis: [idea(HT + '<path d="' + star(0, 1, 9, 4) + '" fill="' + LG + '" stroke="#a8721e" stroke-width="1.400"/>' + leaf(-9, 6, -30, 0.75) + leaf(9, 6, 30, 0.75)), 60, 30, 30],
  amor_libertatis: [idea(HT + P("#fffaf0", "M-11,3C-6,1 -4,-6 -8,-10C1,-9 4,-3 4,0C8,-2 10,-1 12,1L7,3C5,9 -3,10 -11,3Z", 1.5) + S("M7,0H7.100", LINE, 1.8)), 60, 30, 30],
  /* the earth cut open: grass above, and the iron below */
  ferrumsub: [P("#8a5f3c", "M-66,-66H66V4H-66Z", 2.2) + P("#8fb56a", "M-70,-66C-50,-75 50,-75 70,-66L66,-58C36,-63 -36,-63 -66,-58Z", 1.9) + S("M-52,-73V-80M-34,-74V-82M-16,-75V-81M8,-75V-83M30,-74V-81M50,-73V-79", "#5f8a42", 2) +
    P("#6f4a2d", "M-48,-26C-46,-44 40,-46 50,-28C54,-14 40,-8 0,-8C-38,-8 -50,-12 -48,-26Z", 1.4) + P("#cfd6dc", "M-22,-31H30L40,-26L30,-21H-22Z", 1.7) + S("M-20,-26H30", "#8f9aa3", 1.4) + P(GOLD, "M-27,-36H-22V-16H-27Z", 1.5) + P(WOOD, "M-40,-29H-27V-23H-40Z", 1.5) +
    Ci(-56, -44, 3.5, STONE, 1.4) + Ci(57, -50, 4, STONE, 1.4) + Ci(-57, -8, 3, STONE, 1.3) + Ci(58, -10, 3.5, STONE, 1.3), 134, 82, 5],
  mensa: [P(WOOD, "M-44,-46H44L48,-38H-48Z", 2.2) + R(-42, -38, 84, 5, WD, 1, 1.6) + P(WOOD, "M-36,-33H-28L-31,0H-38ZM36,-33H28L31,0H38Z", 2), 98, 47, 2]
});
/* two maids of the house: plain clothes, a cloth round the hair */
var W = K.WHO;
function dye(h, map) {
  var o = {}, k, q;
  for (k in h) { o[k] = h[k]; if (typeof o[k] === "string") { for (q in map) { o[k] = o[k].split(q).join(map[q]); } } }
  return o;
}
function knot(c, hi, band) { return dye(W.mater.h, { "#7d4522": c, "#a8683c": hi, "#e2a93c": band }); }
if (W.mater && !W.ancilla) {
  W.ancilla = { h: knot("#7a4a22", "#ad7a47", "#e9dcc0"), sk: SKIN, sl: "#efe0bd", dress: "stola", c: "#a98a62", c2: "#efe0bd", ears: 1 };
  W.ancilla2 = { h: knot("#3a2517", "#6d4a30", "#e9dcc0"), sk: "#edbd92", sl: "#efe0bd", dress: "stola", c: "#8a7a5a", c2: "#efe0bd", ears: 1 };
}

/* ---- signs of a quality */
function sign(o) { var k; for (k in o) { SIGN[k] = SIGN[k] || o[k]; } }
sign({
  stultus: B(P("#c1272d", "M-8.500,5.500C-10,-2 -7,-8 -1.500,-2.500C-1,-9.500 4,-9.500 4,-2.500C8,-6.500 10,0 8.500,5.500Z", 1.4) + P("#4f97ad", "M-1.500,-2.500C-1,-9.500 4,-9.500 4,-2.500L3.500,5.500H-2.500Z", 1.1) + Ci(-7.500, -5.500, 1.7, LG, 1) + Ci(1.500, -8.500, 1.7, LG, 1) + Ci(8, -3, 1.7, LG, 1)),
  acerbus: B('<g transform="rotate(-24)">' + P("#f7dc4a", "M-9.500,0L-7,-2C-5,-7.500 5,-7.500 7,-2L9.500,0L7,2C5,7.500 -5,7.500 -7,2Z", 1.6) + S("M-3.500,-3Q0,-5 3.500,-3", "#fff8c4", 1.5) + "</g>" + leaf(5, -7, 40, 0.5)),
  dexter: B(S("M-7,0H5.500M.500,-5L6,0L.500,5", DR, 2.7)), sinister: B(S("M7,0H-5.500M-.500,-5L-6,0L-.500,5", DR, 2.7)),
  ultimus: B(S("M-8,0H2M-2,-4L2.500,0L-2,4M7,-7V7", DR, 2.4)), caecus: B(S("M-7.500,-2Q0,6 7.500,-2M-5.500,1.500L-7.500,4.500M0,3V6.500M5.500,1.500L7.500,4.500", LINE, 1.9)),
  durus: B(P("#9aa1ab", "M-8.500,6L-7,-3L-1,-7.500L6,-5L8.500,6Z", 1.6) + S("M-1,-7.500L1,-1L-3,6M1,-1L6,1", "#6a717c", 1.3)), diligens: B(S("M-2,-5.500H7.500M-2,0H7.500M-2,5.500H7.500", LINE, 1.7) + S("M-8,-5.500L-6.500,-4L-4,-7.500M-8,0L-6.500,1.500L-4,-2M-8,5.500L-6.500,7L-4,3.500", "#2f7a4a", 1.7)),
  magnanimus: B(heart(0, 0.8, 0.95)), communis: B(Ci(-4.300, -3.500, 3, SKIN, 1.3) + Ci(4.300, -3.500, 3, SKIN, 1.3) + P("#b3202a", "M-9,7C-9,-.5 .4,-.5 .4,7Z", 1.3) + P("#4f97ad", "M-.4,7C-.4,-.5 9,-.5 9,7Z", 1.3)),
  ridiculus: B(Ci(0, 0, 8, LG, 1.5) + S("M-5,-1.500L-2.500,-3.500M5,-1.500L2.500,-3.500", LINE, 1.6) + P("#fffaf0", "M-5,1H5C4,6.500 -4,6.500 -5,1Z", 1.3)), urbanus: B(P("#e9dcc0", "M-8,6V-1H-3V6ZM3,6V-1H8V6Z", 1.4) + P("#d98a62", "M-4,6V-5L0,-8.500L4,-5V6Z", 1.4) + S("M0,5V1", LINE, 2)),
  /* signs on the plate of a small word: over the line; full to the line; on tiptoe; all at once */
  nimis: S("M-8,2H8M0,8V-7M-4,-3.500L0,-8L4,-3.500", "#fff", 2.1), satis: S("M-7,-7L-5,7H5L7,-7M-6,-3H6M-3,2L-.5,4.500L3.500,0", "#fff", 1.9), furtim: P("#fff", "M-6.500,-2C-8.500,-8 -2.500,-9.500 -2.500,-3C-2.500,0 -5.500,1 -6.500,-2ZM-5.500,2.500H-2.500C-2.500,5.500 -5.500,5.500 -5.500,2.500ZM2,1C.5,-5 6.500,-6.500 6.500,0C6.500,3 3,4 2,1ZM3,5.500H6C6,8.500 3,8.500 3,5.500Z", 0.6), repente: P(LG, "M2,-9L-6,1.500H-1L-3,9L6,-2.500H1Z", 1),
  eq: S("M-7,-3.500H7M-7,3.500H7", "#fff", 2.8), sus: S("M-8,-6H8M0,8V-3M-3.500,1L0,-3L3.500,1", "#fff", 2)
});
/* numbers as the Romans write them: how many, and which in the row */
[["n5", "V", 14], ["n6", "VI", 13], ["n7", "VII", 11], ["n8", "VIII", 9], ["n17", "XVII", 9], ["n100", "C", 15], ["n2000", "MM", 11.5], ["n3000", "MMM", 8.6], ["n10000", "X·M", 9.5]].forEach(function (a) { if (!SIGN[a[0]]) { SIGN[a[0]] = B(text(a[1], a[2], a[2] * 0.36)); } });
[["o4", "IV"], ["o5", "V"], ["o6", "VI"], ["o7", "VII"], ["o8", "VIII"], ["o9", "IX"], ["o10", "X"]].forEach(function (a) { var z = a[1].length; if (!SIGN[a[0]]) { SIGN[a[0]] = B(text(a[1], z > 3 ? 8.5 : z > 2 ? 10 : 12, z > 3 ? 3.2 : 4) + S("M-8,-6.300H8M-8,6.500H8", DR, 1.6)); } });
})(typeof window === "undefined" ? global : window);
