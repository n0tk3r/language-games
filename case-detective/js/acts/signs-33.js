/* More of the small round signs (js/acts/things.js, SIGN). First those that say what somebody or something is like, with the radius 12.5; then those
   that a cloud, a bubble or a connector carries, with the radius 12. They are seen at 25 to 40 pixels, so each one has a single bold idea. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Cast || !A.Pic) { return; }
var K = A.Cast, Q = A.Pic, P = K.P, S = K.S, star = K.star, n = K.n, LINE = K.C.LINE, B = Q.B, R = Q.R, T = Q.T, Ci = Q.Ci, SIGN = Q.SIGN, RED = "#c1272d",
  DR = "#7b181d", GOLD = "#e2a93c", LG = "#ffd75e", BD = "#a8721e", WHITE = "#fffaf0", STONE = "#e9dcc0", SKIN = "#f5cda8", LEAF = "#7fa650", GREEN = "#4c8a45",
  BLUE = "#2f6d80", SKY = "#bfe0ea", WATER = "#5fb4d6", WOOD = "#a8713c", STEEL = "#8d97a6";
/* the disc of a connector */
function D(inner, f) { return '<circle r="12" fill="' + (f || "#fff6dc") + '" stroke="' + LINE + '" stroke-width="1.9"/>' + inner; }
/* a stroke with a dark edge, for all that must be seen from far away */
function S2(d, c, w, e) { return S(d, LINE, w + (e || 2.2)) + S(d, c, w); }
/* a stroke of dashes */
function dash(d, c, w, a) {
  return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-dasharray="' + a + '" stroke-linecap="butt"/>';
}
function starP(x, y, r, q, k, f, e, w) {
  return '<path d="' + star(x, y, r, q, k) + '" fill="' + f + '" stroke="' + e + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
}
/* a piece of a ring from one angle to another, and the arrow head at its end (angles in degrees, clockwise) */
function at(r, a) { return [n(r * Math.cos(a * Math.PI / 180)), n(r * Math.sin(a * Math.PI / 180))]; }
function turn(r, a, b, h, c) {
  var p = at(r, a), q = at(r, b), i = at(r - h, b), o = at(r + h, b), e = at(r + 0.6, b + h * 9.5);
  return S("M" + p + "A" + r + "," + r + " 0 0 1 " + q, c, 2.4) +
    '<path d="M' + i + "L" + o + "L" + e + 'Z" fill="' + c + '" stroke="' + c + '" stroke-width="1" stroke-linejoin="round"/>';
}
/* "no": a dark edge and a red stroke across */
function slash(k) { return S("M" + -k + "," + k + "L" + k + "," + -k, LINE, 4.8) + S("M" + -k + "," + k + "L" + k + "," + -k, RED, 2.9); }
/* a hand with the palm to us */
function palm(c) {
  var f = "M-4.5,0V-4.7M-1.5,0V-7.3M1.6,0V-7M4.6,0V-4.3M-4,4.5L-7.8,1", b = "M-5,-1H5C5.6,3 4.5,8.5 2.5,8.5H-2.5C-4,7.5 -5.3,4 -5,-1Z";
  return S(f, LINE, 4.6) + '<path d="' + b + '" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.2" stroke-linejoin="round"/>' + S(f, c, 2.5) +
    '<path d="' + b + '" fill="' + c + '"/>';
}
var HEART = "M0,8C-12,0 -10,-8.5 -4.7,-8.5C-2,-8.5 -.6,-6.5 0,-5C.6,-6.5 2,-8.5 4.7,-8.5C10,-8.5 12,0 0,8Z",
  CLOUD = "M-6.5,7C-11,7 -11.2,1 -7.8,.3C-9,-5 -4.3,-8 -1.5,-5.5C.5,-9 6.5,-8 6.8,-3.2C11.2,-2.5 11,6 7,7Z",
  ARROW = "M-2,-1.9H3V-5L10.5,0L3,5V1.9H-2Z",
  BANG = "M0,-6.5V1.5M0,6.4V6.5";
/* ---- what somebody or something is like */
var NEW = {
  /* eager: the heart runs ahead */
  cupidus: B(T(-2.8, 0.3, 0.86, P("#e2584f", HEART, 1.7)) + P(LG, ARROW, 1.5)),
  iratus: B(P("#d43c33", CLOUD, 1.6) + Ci(-3, 1.4, 1.5, WHITE, 0) + Ci(3, 1.4, 1.5, WHITE, 0) + S("M-5.8,-2.2L-1.7,.2M5.8,-2.2L1.7,.2", LINE, 1.9) +
    S("M-2.6,5.3Q0,3.2 2.6,5.3", LINE, 1.6), "#ffe3a3"),
  /* light: a feather on a breath of air */
  levis: B(P(WHITE,
    "M-6.3,4.8C-9,-1.5 -5,-9.3 7.8,-9.2C9.3,-6 8.3,-3.6 6.6,-1.6L3.4,-1.8L4.2,.7C3,1.8 1.9,2.6 .7,3.2L-2,2.2L-1.6,4.2C-3.3,4.9 -4.8,5 -6.3,4.8Z", 1.5) +
    S("M-9.3,8.3C-6.5,3.5 -2,-2 4.6,-6.2M-4.2,1.2L-5,-2.6M-.8,-2.4L-1.2,-6", LINE, 1.3) + S("M-1.5,8.8Q1,6.6 3.7,8T8.6,5.6", "#4f97ad", 1.8), SKY),
  /* firm: the trunk of an oak */
  firmus: B(P(LEAF, "M-6,-1.5C-10.5,-2 -10,-7.5 -6,-7.5C-5,-11 4,-11.2 5.5,-7.8C10,-8 10.5,-2 6,-1.5Z", 1.5) +
    P(WOOD, "M-9,8.5C-5.5,7.5 -3.8,4 -4,-3L-6,-5.5L-2,-4L0,-6.5L2,-4L6,-5.5L4,-3C3.8,4 5.5,7.5 9,8.5Q0,10 -9,8.5Z", 1.5) +
    S("M-1,0V5M1.7,2V6", "#6f4524", 1.2)),
  /* old: a column that is broken */
  vetus: B(R(-7, 6, 14, 2.7, STONE, 0.5, 1.5) + P(STONE, "M-4.3,6V.8L-1.2,-1L.6,2L4.3,.2V6Z", 1.5) +
    '<g transform="rotate(9) translate(.6 -.9)">' + P(STONE, "M-4.3,-6V-.9L-1.2,-2.7L.6,.3L4.3,-1.6V-6Z", 1.5) +
    R(-6.4, -8.4, 12.8, 2.6, STONE, 0.5, 1.5) + "</g>"),
  /* bright white: a shining star */
  candidus: B(starP(0, 0.4, 7.4, 3.5, 5, "#fff", LINE, 1.1) +
    S("M0,-9.8V-10M7,-7.5L7.2,-7.7M-7,-7.5L-7.2,-7.7M9,4.5L9.3,4.7M-9,4.5L-9.3,4.7M0,9.3V9.5", "#fff", 1.7), "#3f7fae"),
  /* pure: a clear drop */
  merus: B(P("#8fd3ee", "M0,-10C5.5,-3 7.3,0 7.3,3C7.3,7 4,9.3 0,9.3C-4,9.3 -7.3,7 -7.3,3C-7.3,0 -5.5,-3 0,-10Z", 1.6) +
    S("M-4,2.5C-4,4.7 -3,6 -1.3,6.5", "#fff", 2) + starP(2.2, 0.6, 3.6, 1.1, 4, "#fff", "#fff", 0.4), "#fff"),
  /* full: the jar runs over */
  plenus: B(P("#d98a4e", "M-8.2,-4.5C-9,2.5 -6.5,9.3 0,9.5C6.5,9.3 9,2.5 8.2,-4.5Z", 1.6) +
    '<ellipse cy="-4.5" rx="8.2" ry="3.9" fill="' + WATER + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    S("M-4.5,-5.2C-3,-6.4 -1,-6.7 1,-6.6", "#fff", 1.5) +
    P(WATER, "M-1.2,-1C-1.3,1 -1.5,2 -1.5,4C-1.5,6.4 1.9,6.4 1.9,4C1.9,2 3.5,1.5 3.8,-1.5Z", 1.2) + S("M-.4,-1.5H3.2", WATER, 1.8)),
  /* amazing: a burst with a "!" */
  mirabilis: B(starP(0, 0, 10.6, 6.9, 9, LG, BD, 1.3) + S("M0,-4.8V1M0,4.8V4.9", DR, 3)),
  /* equal: two bars that begin and end on the same lines */
  par: B(R(-7.5, -5.8, 15, 4.2, "#fff", 1, 1.2) + R(-7.5, 1.6, 15, 4.2, "#fff", 1, 1.2), "#3f8fa8"),
  /* fit: the peg sits in its hole */
  idoneus: B(P("#3f8fa8", "M.8,-6.8H8.5V6.8H.8V2.5C5.3,4.8 5.3,-4.8 .8,-2.5Z", 1.5) +
    P(LG, "M-8.5,-6.8H-1V-2.5C3.5,-4.8 3.5,4.8 -1,2.5V6.8H-8.5Z", 1.5)),
  /* against: head to head */
  adversus: B(P(RED, "M-10,-2H-6V-5.5L-.7,0L-6,5.5V2H-10Z", 1.3) + P("#3f8fa8", "M10,-2H6V-5.5L.7,0L6,5.5V2H10Z", 1.3) +
    S("M0,-5.5V-9M-2.7,-6L-4,-8.2M2.7,-6L4,-8.2M0,5.5V9", GOLD, 1.8)),
  /* away: only the outline is left */
  absens: B(dash("M-3.9,-4.5A3.9,3.9 0 1 1 3.9,-4.5A3.9,3.9 0 1 1 -3.9,-4.5", "#574e42", 1.9, "2.6 1.5") +
    dash("M-7,8.2C-7,2 -4,.8 0,.8C4,.8 7,2 7,8.2Z", "#574e42", 1.9, "2.6 1.6"), "#efeade"),
  /* poor: no money */
  pauper: B('<circle r="6.8" fill="#f3c659" stroke="' + LINE + '" stroke-width="1.7"/>' + S("M-2.3,-3.2V3.2M2.3,-3.2V3.2", BD, 1.8) + slash(7.4)),
  /* the only one: nobody beside him */
  solus: B(P(RED, "M-7,8.4C-7,2.6 -4,1.4 0,1.4C4,1.4 7,2.6 7,8.4Z", 1.4) + Ci(0, -3.8, 4.4, RED, 1.4)),
  /* unmoved: an anchor */
  immotus: B(S("M0,-5V8M-4.3,-2.7H4.3M-8,2.5C-7,7 -3.5,8.5 0,8.5C3.5,8.5 7,7 8,2.5", "#33475c", 2.7) +
    P("#33475c", "M-10,4.5L-8.3,.3L-5.3,3.6ZM10,4.5L8.3,.3L5.3,3.6Z", 0.1) +
    '<circle cy="-7" r="2.2" fill="#dbe9ee" stroke="#33475c" stroke-width="2"/>', "#dbe9ee"),
  /* lofty: up over the peak */
  sublimis: B(P("#8d8a93", "M-9.8,6.5L-3,-6L4,6.5Z", 1.5) + P("#fff", "M-5.3,-1.8L-3,-6L-.7,-1.9L-2,-.8L-3,-2L-4.2,-.8Z", 1.1) + S("M-9.8,6.7H9.5", LINE, 1.5) +
    P(RED, "M4.9,4V-3H2.3L6.3,-8.8L10.2,-3H7.7V4Z", 1.3), SKY),
  /* just: both sides weigh the same */
  iustus: B(S("M0,-8.5V8M-4.5,8.3H4.5M-7,-5.5H7", LINE, 2.3) + S("M-7,-5.5L-9.7,1M-7,-5.5L-4,1M7,-5.5L9.7,1M7,-5.5L4,1", LINE, 1) +
    P(LG, "M-10.7,1H-3C-3.5,5.8 -10,5.8 -10.7,1ZM10.7,1H3C3.5,5.8 10,5.8 10.7,1Z", 1.4), "#dcebd0"),
  /* generous: an open hand full of coins */
  liberalis: B(Ci(-1.5, -6.3, 2.9, LG, 1.3) + Ci(4.8, -4, 2.9, LG, 1.3) + Ci(0.8, -0.2, 2.9, LG, 1.3) +
    P(SKIN, "M-8,3C-6,.5 -5.5,-1.5 -3.7,-1.5C-2.2,-1.3 -3,1.5 -3.3,3.3H1.5L8.7,1.8C10.8,1.6 10.7,3.9 9,4.5L3,8C.5,9.3 -3,8.8 -8,8.3Z", 1.5) +
    P(RED, "M-10.5,2H-7.5V9H-8.5Q-10,6 -10.5,2Z", 1.3)),
  /* it must be */
  necesse: B(S(BANG, "#fff", 3.8), RED),
  /* bronze */
  aes: B(Ci(0, 0, 9.2, "#b5692c", 1.6) + [0, 60, 120, 180, 240, 300].map(function (a) {
    return Ci(at(6.6, a)[0], at(6.6, a)[1], 1, "#ffd9a0", 0);
  }).join("") + Ci(0, 0, 3.6, "#e8a35c", 1.4) + S("M-1.3,-1.1L-1.2,-1.2", "#fff3dc", 1.6) + S("M-6.8,-4.3C-6,-5.7 -5,-6.6 -3.7,-7.2", "#ffe9c8", 1.6)),
  /* alone: one small person and much room */
  solus: B('<circle r="9" fill="#fff" stroke="#c9b48a" stroke-width="1.5"/>' + P(RED, "M-2.9,5.2C-2.9,.8 -1.8,-.6 0,-.6C1.8,-.6 2.9,.8 2.9,5.2Z", 1.2) +
    Ci(0, -2.8, 2.3, SKIN, 1.2)),
  /* numbers: IX, X, none */
  n9: B(S("M-5.5,-5.5V5.5M-1.2,-5.5L6,5.5M6,-5.5L-1.2,5.5M-7.5,-5.5H7.7M-7.5,5.5H7.7", DR, 1.9)),
  n10: B(S("M-4.3,-5.5L4.3,5.5M4.3,-5.5L-4.3,5.5M-6.5,-5.5H6.5M-6.5,5.5H6.5", DR, 2.1)),
  n0: B('<ellipse rx="5.2" ry="7" fill="none" stroke="' + DR + '" stroke-width="2.5"/>' + S("M-6.5,7.5L6.5,-7.5", DR, 2.1)),
  /* late, slow: a snail */
  tardus: B(P("#e9cf9a", "M-9.5,7.5C-7,4 0,5.5 4.5,5L5.7,-1.5C6,-3.3 9.3,-3.3 9.3,-.8C9.3,4 8,7.5 5,7.5Z", 1.4) +
    S("M6.7,-2.7L5.7,-6M8.6,-2.3L9.6,-5.3", LINE, 1.3) +
    Ci(-1.8, -0.6, 5.8, "#c9783a", 1.6) + S("M-1.5,-.5C-1.5,-2 -4,-1.5 -3.8,.5C-3.5,2.8 1.5,2.3 1.3,-1C1.1,-3.2 -1.5,-4 -3.5,-3.3", "#6f3d18", 1.4))
};
/* ---- what a cloud, a bubble or a connector carries */
var MORE = {
  ask2: D(S("M-3.7,-3.6C-3.9,-8.4 4.2,-8.3 4,-3.5C3.9,-.7 0,-.8 0,2.3M0,6.9V7", "#fff", 3.2), "#16908a"),
  /* please: two hands pressed together */
  beg: D(P(RED, "M-7.5,9.5L-5,5H5L7.5,9.5Q0,12.5 -7.5,9.5Z", 1.2) +
    P(SKIN, "M-1,-9C-3,-9.5 -4,-8 -4,-5.5L-4.4,-1.5C-7,0 -7.5,2 -6,4L-4,7H4L6,4C7.5,2 7,0 4.4,-1.5L4,-5.5C4,-8 3,-9.5 1,-9Z", 1.5) +
    S("M0,-8.5V1.5M-3.8,-1L-.3,3M3.8,-1L-.5,4.2", LINE, 1.3)),
  /* do not */
  stop: D(palm("#ffdfc0"), RED),
  /* in order to: the arrow is in the target */
  goal: D(Ci(-1.6, 1.6, 8.2, RED, 1.4) + Ci(-1.6, 1.6, 5.4, "#fff", 0) + Ci(-1.6, 1.6, 2.6, RED, 0) + S2("M-1.6,1.6L5.5,-5.5", LG, 1.4, 1.9) +
    P(LG, "M4.7,-4.7L4.8,-7.6L7,-9.7L7.4,-7.4L9.7,-7L7.6,-4.8Z", 1.1)),
  /* therefore, so that */
  so: D(S2("M-8.3,-2.7H3M-8.3,2.7H3M1,-7L8.3,0L1,7", LG, 2.4, 2.6)),
  /* when */
  when: D(Ci(0, 0, 9.6, WHITE, 1.2) + S("M0,-7.9V-7M7.9,0H7M0,7.9V7M-7.9,0H-7", DR, 1.7) + S("M0,-5.3V0L3.9,2.7", LINE, 2.3), GOLD),
  /* since: it comes from there and goes on here */
  because: D(S2("M-5.5,-6V-.5C-5.5,2.8 -4,4 -1,4H5M1.8,-.3L6.3,4L1.8,8.3", "#f08a3c", 2.5, 2.4) + Ci(-5.5, -6, 2.9, "#f08a3c", 1.3)),
  /* the same one again */
  same2: D('<path d="M0,-4.9A5.8,5.8 0 0 1 0,4.9A5.8,5.8 0 0 1 0,-4.9Z" fill="' + LG + '"/>' +
    '<circle cx="-3.2" r="5.8" fill="none" stroke="' + DR + '" stroke-width="2.2"/><circle cx="3.2" r="5.8" fill="none" stroke="' + DR +
    '" stroke-width="2.2"/>'),
  /* only imagined */
  dream: D(P("#fff", CLOUD, 1.6) + slash(6.8), "#a9cfdd"),
  /* not real */
  unreal: D('<circle r="7.9" fill="#fff" stroke="' + RED + '" stroke-width="3.2"/>' + S("M-5.3,-5.3L5.3,5.3", RED, 3.2)),
  /* again and again */
  habit: D(turn(8.4, 200, 325, 2.5, BLUE) + turn(8.4, 20, 145, 2.5, BLUE) + Ci(0, 0, 3.1, LG, 1.1) +
    S("M0,-5V-5.1M0,5V5.1M-5,0H-5.1M5,0H5.1M-3.5,-3.5L-3.6,-3.6M3.5,-3.5L3.6,-3.6M-3.5,3.5L-3.6,3.6M3.5,3.5L3.6,3.6", "#e08a2c", 1.5)),
  /* it is allowed */
  may: D(S("M-5.8,.5L-1.7,5L6.3,-5", "#fff", 3.8), GREEN),
  /* somebody strains against a stone */
  "try": D(Ci(4.6, 2, 5.6, STEEL, 1.5) + S("M2.5,-.5C3,-1.7 4,-2.2 5,-2.2", "#c9d0da", 1.5) + S("M-9.5,8H9", LINE, 1.6) +
    S("M-6,2L-9,7.5M-6,2L-3.5,4.3L-4.5,7.5", LINE, 2.2) +
    S2("M-3.8,-1.8L-6,2.3", RED, 2.8, 2) + S2("M-3.5,-1.5L-.7,-.5", SKIN, 1.5, 1.7) + Ci(-3, -5.6, 2.5, SKIN, 1.4) +
    S("M.8,-7L2.3,-8.5M-6.5,-8L-7.8,-9", RED, 1.5)),
  /* it begins: the flag at the line */
  start: D(S("M-9,7H9", LINE, 1.8) + S("M-5,7V-8.5", LINE, 2.2) + P(RED, "M-5,-8.5C-1,-10 2,-6.5 7,-8.3V-1.5C2,.3 -1,-3.2 -5,-1.7Z", 1.4) +
    P(LG, "M-2,2.2H3V.2L8,3.6L3,7V5H-2Z", 1.2)),
  /* by means of: the hand holds the tool */
  by: D(S2("M-3.5,8.5L3,-4", WOOD, 2, 2) + '<g transform="translate(3.7 -5.4) rotate(27)">' + P(STEEL, "M-5.5,-2.3H3L6,0L3,2.3H-5.5Z", 1.4) + "</g>" +
    P(SKIN, "M-8.5,3L-5,-.7C-3,-1.5 2,.8 2.2,2.5C2.5,5 0,7.3 -2,7.5L-6.5,7.3Z", 1.4) + S("M-2.8,2L1.2,3.8M-3.7,4.3L-.2,5.9", LINE, 1)),
  /* of: a bow */
  of: D(P("#e2584f", "M-1,1L-5.5,8.8L-1.7,7.8L0,3L1.7,7.8L5.5,8.8L1,1Z", 1.3) +
    P("#e2584f", "M0,-1C-3,-6.5 -9,-7 -9.2,-3C-9.5,2 -5,3 0,-1ZM0,-1C3,-6.5 9,-7 9.2,-3C9.5,2 5,3 0,-1Z", 1.5) +
    Ci(0, -0.8, 2.3, RED, 1.3))
};
Object.keys(NEW).forEach(function (k) { SIGN[k] = NEW[k]; });
Object.keys(MORE).forEach(function (k) { SIGN[k] = MORE[k]; });
})(window);
