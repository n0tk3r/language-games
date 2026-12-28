/* More people for the little stage: everybody whom the chapters' sentences name often. Drawn like the first figures (js/acts/figures.js):
   hair, a hat or a crown, clothes; "over" lies on the clothes, "cape" hangs behind them. */
(function (root) {
"use strict";
var K = root.Acts && root.Acts.Cast; if (!K) { return; }
var W = K.WHO, P = K.P, S = K.S, C = K.C, LINE = C.LINE, SKIN = C.SKIN, TAN = "#edbd92", TOGA = "#fbf1d8", CREAM = C.CREAM, GOLD = "#e2a93c", CRIM = "#a5232f";
function dye(h, map) {
  var o = {}, k, q;
  for (k in h) { o[k] = h[k]; if (typeof o[k] === "string") { for (q in map) { o[k] = o[k].split(q).join(map[q]); } } }
  return o;
}
function plus(h, more) { var o = {}, k; for (k in h) { o[k] = h[k]; } for (k in more) { o[k] = more[k]; } return o; }
var short = function (c, hi) { return dye(W.puer3.h, { "#3f2817": c, "#7a5535": hi }); },
  curls = function (c, hi) { return dye(W.puer2.h, { "#b8742f": c, "#e0a45c": hi }); },
  knot = function (c, hi, band) { return dye(W.mater.h, { "#7d4522": c, "#a8683c": hi, "#e2a93c": band || "#e2a93c" }); };
var buns = function (c, hi, band) { return dye(W.puella.h, { "#573019": c, "#8a5a36": hi, "#c1272d": band || "#c1272d" }); },
  beard = function (c, hi) { return dye(W.vir.h, { "#3a2517": c, "#735034": hi }); };
var fringe = function (c, hi) {
    return P(c, "M-24.200,-68C-27,-87 -13,-95 0,-95C13,-95 27,-87 24.200,-68C22,-75 20,-79 16,-80.500C10,-77 3,-77 -2,-80C-8,-76.500 -17,-76 -20,-78C-22.500,-75 -23.500,-72 -24.200,-68Z") +
      S("M-13,-89.500Q-4,-93 7,-91", hi, 2.2, 0.8);
  };
/* two plaits; a tail; a knot on the crown of the head */
function plaits(c, hi, tie) {
  return { back: P(c, "M-26,-64C-29,-94 29,-94 26,-64C26,-55 23,-50 19,-48H-19C-23,-50 -26,-55 -26,-64Z") + [-1, 1].map(function (s) {
    return '<g transform="scale(' + s + ' 1)">' +
      P(c, "M22,-62C30,-62 32,-54 29,-49C33,-45 32,-39 28,-36C30,-31 27,-27 24,-26C20,-28 19,-33 21,-37C17,-41 18,-46 21,-49C17,-53 18,-60 22,-62Z") +
      S("M22,-50Q26,-48 29,-50M21.500,-38Q25,-35.500 28,-37", hi, 1.5, 0.9) + P(tie, "M21,-29H28L28.500,-25.500H20.500Z", 1.4) + "</g>";
  }).join(""), front: fringe(c, hi) };
}
function tail(c, hi, tie) {
  return { back: P(c, "M-20,-86C-34,-92 -42,-80 -38,-68C-36,-60 -38,-54 -43,-50C-34,-48 -27,-54 -26,-64Z") + S("M-27,-83Q-34,-76 -32,-64", hi, 1.7, 0.8) +
    P(c, "M-26,-64C-29,-94 29,-94 26,-64C26,-56 23,-52 20,-51H-20C-23,-52 -26,-56 -26,-64Z"), front: fringe(c, hi) +
    '<ellipse cx="-23" cy="-85" rx="4.400" ry="3" fill="' + tie + '" stroke="' + LINE + '" stroke-width="1.500" transform="rotate(-50 -23 -85)"/>' };
}
function top(c, hi, band) {
  return { back: '<ellipse cx="0" cy="-98" rx="11" ry="9.500" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.100"/>' +
    S("M-7,-99Q0,-104 7,-99", hi, 1.7, 0.8) + P(c, "M-26,-64C-30,-94 30,-94 26,-64C26,-56 23,-51 20,-50H-20C-23,-51 -26,-56 -26,-64Z"), front:
    P(c, "M-24.200,-66C-27,-86 -14,-95.500 0,-95.500C14,-95.500 27,-86 24.200,-66C21,-73 14,-81 0,-84C-14,-81 -21,-73 -24.200,-66Z") +
    S("M-16,-85Q-8,-91 3,-91", hi, 2.2, 0.8) + S("M-20.500,-85.500Q0,-97.500 20.500,-85.500", band, 3) };
}
var CROWN = P(GOLD, "M-21,-84L-24.500,-103L-14,-94.500L-8,-107L0,-96L8,-107L14,-94.500L24.500,-103L21,-84Q0,-90.500 -21,-84Z") +
      S("M-20,-87Q0,-93.500 20,-87", "#a8721e", 1.8) +
      '<circle cx="0" cy="-94" r="2.700" fill="#c1272d"/><circle cx="-11.500" cy="-92" r="1.900" fill="#2f7a86"/><circle cx="11.500" cy="-92" r="1.900" fill="#2f7a86"/>';
var DARKCROWN = CROWN.split(GOLD).join("#9b8a55").split("#c1272d").join("#5b1420");
var DIADEM = P(GOLD, "M-22,-82.500Q0,-98 22,-82.500L20.500,-79Q0,-93 -20.500,-79Z", 1.7) + P(GOLD, "M-5,-91L0,-101L5,-91Q0,-93 -5,-91Z", 1.7) +
    '<circle cx="0" cy="-93.500" r="2.200" fill="#c1272d"/>';
function helm(col, crest, big) {
  return (crest ? P(crest, big ? "M-27,-88C-34,-110 -14,-124 4,-122C22,-121 31,-106 27,-92C22,-103 10,-108 0,-108C-12,-108 -22,-101 -27,-88Z" :
    "M-14,-105C-14,-116 14,-116 14,-105L12,-99H-12Z") + S(big ? "M-22,-101L-26,-105M-14,-107L-17,-114M-3,-109.500L-4,-118M8,-108.500L10,-117M18,-103L23,-110" :
    "M-8,-104V-111M0,-105V-113M8,-104V-111", "#6e1118", 1.5, 0.7) : "") +
    P(col, "M-26,-72C-28,-96 -14,-105 0,-105C14,-105 28,-96 26,-72L21.500,-72C21.500,-80 18,-83 13,-83.500H-13C-18,-83 -21.500,-80 -21.500,-72Z") +
      P(col, "M-26,-73C-27,-64 -24,-57 -19,-54.500C-18.500,-61 -20,-66 -21.500,-72ZM26,-73C27,-64 24,-57 19,-54.500C18.500,-61 20,-66 21.500,-72Z", 1.8) +
      S("M-22,-85Q0,-91.500 22,-85", "#5d6672", 2) + S("M-13,-97Q-6,-101.500 2,-101.500", "#fff", 2.4, 0.6);
}
var LAUREL = K.WREATH.split("#7fa650").join("#d9b24a");
/* breastplate of iron hoops, a leather belt with straps; the leader's is of bronze */
function lorica(c, hi) {
  return P(c, "M-12.500,-54.500C-15,-46 -16.500,-39 -17.300,-32Q0,-27.500 17.300,-32C16.500,-39 15,-46 12.500,-54.500Q0,-50 -12.500,-54.500Z", 1.9) +
    S("M-14.500,-46.500Q0,-42.500 14.500,-46.500M-15.800,-40.500Q0,-36.500 15.800,-40.500M-16.800,-34.800Q0,-30.500 16.800,-34.800", LINE, 1.3, 0.65) +
    S("M-10,-49.500Q-7,-48.300 -3,-48", hi, 2, 0.8) + S("M-11,-30L-12,-20M-4,-28.800L-4.500,-18.500M4,-28.800L4.500,-18.500M11,-30L12,-20", "#7a4a26", 4) +
    S("M-9,-54Q0,-48.500 9,-54", "#c1272d", 3.4);
}
function cape(c, c2) {
  return P(c, "M-12,-55C-22,-44 -28,-24 -30,-8Q-15,-3 0,-6Q15,-3 30,-8C28,-24 22,-44 12,-55Z") + S("M-19,-34L-23,-10M19,-34L23,-10", c2, 1.6, 0.6);
}
var STRAP = S("M-10,-53L13,-31", LINE, 4.4) + S("M-10,-53L13,-31", "#8a5a30", 2.6) + P("#a8713c", "M8,-33L19,-30.500L17,-19.500L6,-22Z", 1.7) +
    S("M7.500,-29L18,-26.500", "#6f4524", 1.3);
var SCARF = P("#c1272d", "M-11,-55Q0,-47 11,-55L10,-50Q0,-43 -10,-50ZM-3,-47L-7,-36L-1,-38L1,-46Z", 1.6);
function add(o) { for (var k in o) { W[k] = o[k]; } }
add({
  puer4: { h: short("#8a5a2b", "#bb8450"), sk: SKIN, sl: "#b9766a", dress: "tunic", c: "#b9766a", c2: "#f1dfb4", ears: 1, bulla: 1 },
  puella2: { h: plaits("#a8692e", "#d79a55", "#2f7a86"), sk: SKIN, sl: "#2f8791", dress: "dress", c: "#2f8791", c2: GOLD, shoe: "#1f5a61" },
  puella3: { h: tail("#3c2415", "#6d4a30", "#c1272d"), sk: TAN, sl: "#e0a23c", dress: "dress", c: "#e0a23c", c2: "#8a4b1c", shoe: "#7a4a1e", ears: 1 },
  filius: { h: curls("#6d4322", "#a87543"), sk: SKIN, sl: "#5b8ea8", dress: "tunic", c: "#5b8ea8", c2: "#f1dfb4", ears: 1, bulla: 1 },
  filius2: { h: short("#a5652b", "#d59a58"), sk: SKIN, sl: "#c26a45", dress: "tunic", c: "#c26a45", c2: "#5c2f1a", ears: 1, bulla: 1 },
  filia: { h: tail("#8a5426", "#bd854a", "#c1272d"), sk: SKIN, sl: "#e58f76", dress: "dress", c: "#e58f76", c2: "#a5232f", shoe: "#8a3a2a", ears: 1 },
  filia2: { h: buns("#a8692e", "#d79a55", "#2f7a86"), sk: SKIN, sl: "#8fae74", dress: "dress", c: "#8fae74", c2: "#4b6b34", shoe: "#4b5b2a" },
  amicus: { h: short("#5a3b1f", "#8f6840"), sk: SKIN, sl: "#5f9488", dress: "tunic", c: "#5f9488", c2: "#f1dfb4", ears: 1 },
  amicus2: { h: curls("#2f1f14", "#63482f"), sk: TAN, sl: "#d9914c", dress: "tunic", c: "#d9914c", c2: "#6f3a18", ears: 1 },
  amica: { h: top("#5a3319", "#94623a", "#e2a93c"), sk: SKIN, sl: "#5f9488", dress: "dress", c: "#5f9488", c2: "#f1dfb4", shoe: "#36564f", ears: 1 },
  amica2: { h: plaits("#3c2415", "#6d4a30", "#c1272d"), sk: TAN, sl: "#d9914c", dress: "dress", c: "#d9914c", c2: "#7a3d18", shoe: "#7a3d18" },
  discipulus: { h: short("#7a4a22", "#ad7a47"), sk: SKIN, sl: "#e9dcc0", dress: "tunic", c: "#e9dcc0", c2: "#3f7d8a", ears: 1, over: STRAP },
  discipulus2: { h: curls("#b8742f", "#e0a45c"), sk: SKIN, sl: "#cddbd0", dress: "tunic", c: "#cddbd0", c2: "#a34a2a", ears: 1, over: STRAP },
  discipulus3: { h: short("#2f1f14", "#63482f"), sk: TAN, sl: "#ecd0a0", dress: "tunic", c: "#ecd0a0", c2: "#4b6b34", ears: 1, over: STRAP },
  discipula: { h: plaits("#6a3d1c", "#a06d3e", "#c1272d"), sk: SKIN, sl: "#e9dcc0", dress: "dress", c: "#e9dcc0", c2: "#3f7d8a", shoe: "#7a4a26", over: STRAP },
  ego: { h: short("#7d4520", "#b57a48"), sk: SKIN, sl: CREAM, dress: "tunic", c: CREAM, c2: "#c1272d", ears: 1, over: SCARF },
  ego2: { h: buns("#7d4520", "#b57a48"), sk: SKIN, sl: CREAM, dress: "dress", c: CREAM, c2: "#c1272d", shoe: "#8a2a20", over: SCARF },
  ego3: { h: curls("#4a2f1a", "#7f5a38"), sk: TAN, sl: CREAM, dress: "tunic", c: CREAM, c2: "#c1272d", ears: 1, over: SCARF },
  tu: { h: curls("#93591f", "#cc9148"), sk: SKIN, sl: "#7fa9b8", dress: "clavi", c: "#a9c9d2", c2: "#2f6d80", ears: 1 },
  tu2: { h: tail("#4a2f1a", "#7f5a38", "#2f6d80"), sk: TAN, sl: "#7fa9b8", dress: "dress", c: "#a9c9d2", c2: "#2f6d80", shoe: "#2f5563", ears: 1 },
  tu3: { h: short("#3a2517", "#735034"), sk: SKIN, sl: "#7fa9b8", dress: "clavi", c: "#a9c9d2", c2: "#2f6d80", ears: 1 },
  ille: { h: short("#8b7355", "#b39a78"), sk: SKIN, sl: "#cdbb98", dress: "tunic", c: "#cdbb98", c2: "#8b7a58", ears: 1, adult: 1 },
  ille2: { h: curls("#6f5b43", "#9c8464"), sk: TAN, sl: "#b9aa8c", dress: "tunic", c: "#b9aa8c", c2: "#7a6a4c", ears: 1, adult: 1 },
  illa: { h: top("#8b7355", "#b39a78", "#7a6a4c"), sk: SKIN, sl: "#cdbb98", dress: "dress", c: "#cdbb98", c2: "#8b7a58", shoe: "#6f5f44", ears: 1 },
  illa2: { h: tail("#6f5b43", "#9c8464", "#7a6a4c"), sk: TAN, sl: "#b9aa8c", dress: "dress", c: "#b9aa8c", c2: "#7a6a4c", shoe: "#6f5f44", ears: 1 },
  vir2: { h: short("#5a3b1f", "#8f6840"), sk: SKIN, sl: "#e9dcc0", dress: "clavi", c: "#e9dcc0", c2: "#3f7d8a", ears: 1, adult: 1 },
  pater: { h: beard("#6a4222", "#9a6c40"), sk: SKIN, sl: "#f0e2bf", dress: "pallium", c: "#f0e2bf", c2: "#4f7f63", ears: 1, adult: 1 },
  femina: { h: knot("#3f2717", "#6d4a30", "#c1272d"), sk: TAN, sl: "#f0dfb8", dress: "stola", c: "#3f8a88", c2: "#f0dfb8", ears: 1 },
  femina2: { h: top("#94591f", "#c98d48", "#2f7a86"), sk: SKIN, sl: "#f3e3bf", dress: "stola", c: "#d9a13b", c2: "#a34a2a", ears: 1 },
  poeta2: { h: plus(curls("#4a2f1a", "#7f5a38"), { hat: K.WREATH }), sk: TAN, sl: TOGA, dress: "toga", c: TOGA, c2: "#c9a35c", ears: 1 },
  civis: { h: short("#6b4425", "#9a6d42"), sk: SKIN, sl: TOGA, dress: "toga", c: TOGA, c2: "#c9a35c", ears: 1 },
  civis2: { h: curls("#3a2517", "#6d4a30"), sk: TAN, sl: "#f3e6c8", dress: "toga", c: "#f3e6c8", c2: "#8a6a3a", ears: 1 },
  civis3: { h: beard("#8a5a2b", "#bb8450"), sk: SKIN, sl: "#efe0bd", dress: "toga", c: "#efe0bd", c2: "#a88a50", ears: 1 },
  rex: { h: plus(beard("#6a3f1c", "#9f6c3c"), { hat: CROWN }), sk: SKIN, sl: "#b3202a", dress: "pallium", c: "#f7e6bd", c2: "#b3202a", ears: 1, king: 1 },
  rex2: { h: plus(dye(W.magister.h, {}), { hat: CROWN }), sk: TAN, sl: "#2f7a86", dress: "pallium", c: "#f7e6bd", c2: "#2f7a86", ears: 1, king: 1 },
  regina: { h: plus(knot("#3a2113", "#6a4329", "#3a2113"), { hat: DIADEM }), sk: SKIN, sl: "#f7e6bd", dress: "stola", c: "#b3202a", c2: GOLD, ears: 1, king: 1 },
  regina2: { h: plus(top("#a8692e", "#d79a55", "#a8692e"), { hat: DIADEM }), sk: SKIN, sl: "#f7e6bd", dress: "stola", c: "#2f7a86", c2: GOLD, ears: 1, king: 1 },
  tyrannus: { h: plus(beard("#1f1712", "#4a3a30"), { hat: DARKCROWN }), sk: TAN, sl: "#4a2f3a".replace("3a", "2c"), dress: "pallium", c: "#d9c79c", c2: "#4b2024", ears: 1, king: 1, stern: 1 },
  tyrannus2: { h: plus(beard("#3a2a20", "#5f4a3c"), { hat: DARKCROWN }), sk: SKIN, sl: "#3b4640", dress: "pallium", c: "#d9c79c", c2: "#3b4640", ears: 1, king: 1, stern: 1 },
  consul: { h: short("#59493a", "#8b7863"), sk: SKIN, sl: "#fdf8ea", dress: "toga", c: "#fdf8ea", c2: CRIM, ears: 1, over: S("M-19,-8Q0,-2.500 19,-8", CRIM, 3) },
  consul2: { h: beard("#4a3421", "#7b5b3d"), sk: TAN, sl: "#fdf8ea", dress: "toga", c: "#fdf8ea", c2: CRIM, ears: 1, over: S("M-19,-8Q0,-2.500 19,-8", CRIM, 3) },
  iudex: { h: dye(W.magister.h, { "#b9b3a8": "#8d877c", "#cfc9bd": "#a49d91" }), sk: SKIN, sl: "#efe6d2", dress: "toga", c: "#efe6d2", c2: "#3f3a36", ears: 1 },
  iudex2: { h: short("#8d877c", "#b8b1a5"), sk: TAN, sl: "#efe6d2", dress: "toga", c: "#efe6d2", c2: "#3f3a36", ears: 1 },
  cicero: { h: short("#a49d91", "#cfc9bd"), sk: SKIN, sl: "#fbf3e0", dress: "toga", c: "#fbf3e0", c2: "#7b181d", ears: 1 },
  caesar: { h: plus(short("#6b563f", "#9a8160"), { hat: LAUREL }), sk: SKIN, sl: CRIM, dress: "toga", c: CRIM, c2: GOLD, ears: 1 },
  miles: { h: plus(short("#5a3b1f", "#8f6840"), { hat: helm("#aeb6c0", "#c1272d") }), sk: SKIN, sl: "#b3202a", dress: "tunic", c: "#b3202a", c2: "#7b181d", ears: 0, adult: 1, over: lorica("#c3cad3", "#fff") },
  miles2: { h: plus(short("#3a2517", "#735034"), { hat: helm("#aeb6c0", "#c1272d") }), sk: TAN, sl: "#b3202a", dress: "tunic", c: "#b3202a", c2: "#7b181d", ears: 0, adult: 1, over: lorica("#b7bec8", "#fff") },
  dux: { h: plus(short("#4a3421", "#7b5b3d"), { hat: helm("#d9a441", "#c1272d", 1) }), sk: SKIN, sl: "#f0e2bf", dress: "tunic", c: "#f0e2bf", c2: "#7b181d", ears: 0, adult: 1, over: lorica("#d9a441", "#fff0b8"), cape: cape("#b3202a", "#6e1118") },
  dux2: { h: plus(short("#7a4a22", "#ad7a47"), { hat: helm("#d9a441", "#f3ead2", 1) }), sk: TAN, sl: "#f0e2bf", dress: "tunic", c: "#f0e2bf", c2: "#1f5a61", ears: 0, adult: 1, over: lorica("#d9a441", "#fff0b8"), cape: cape("#2f7a86", "#1c4f58") },
  hostis: { h: plus(beard("#7a3f1a", "#a96a3a"), { hat: helm("#7d7468", "") }), sk: SKIN, sl: "#6b7048", dress: "tunic", c: "#6b7048", c2: "#3b3a26", ears: 0, adult: 1, patch: 1, stern: 1, cape: cape("#7a6248", "#4f3d2a") },
  hostis2: { h: plus(beard("#3a2517", "#735034"), { hat: helm("#7d7468", "") }), sk: TAN, sl: "#7a5a3a", dress: "tunic", c: "#7a5a3a", c2: "#3b2a1c", ears: 0, adult: 1, patch: 1, stern: 1 },
  senex: { h: dye(W.magister.h, { "#b9b3a8": "#e6e2d8", "#cfc9bd": "#f4f1e9", "#9e988b": "#c4beb0", "#f1ede3": "#ffffff" }), sk: SKIN, sl: "#d8dcd8", dress: "pallium", c: "#e8e6dc", c2: "#6f8791", ears: 1, old: 1 },
  senex2: { h: dye(W.magister.h, { "#b9b3a8": "#d8d2c4", "#cfc9bd": "#ebe6da" }), sk: TAN, sl: "#e0d3b8", dress: "pallium", c: "#efe3c8", c2: "#8a6a4a", ears: 1, old: 1 },
  medicus: { h: beard("#5d4a38", "#8b745c"), sk: SKIN, sl: "#f6f0e0", dress: "pallium", c: "#f6f0e0", c2: "#5e8f57", ears: 1, adult: 1, over: S("M-9,-50Q0,-34 9,-50", "#3d6638", 1.6) + K.leaf(0, -38, 90, 0.8) },
  medica: { h: knot("#6a4222", "#9a6c40", "#5e8f57"), sk: SKIN, sl: "#f6f0e0", dress: "stola", c: "#f6f0e0", c2: "#5e8f57", ears: 1, adult: 1, over: S("M-9,-50Q0,-34 9,-50", "#3d6638", 1.6) + K.leaf(0, -38, 90, 0.8) },
  medicus2: { h: short("#4a3421", "#7b5b3d"), sk: TAN, sl: "#f6f0e0", dress: "pallium", c: "#f6f0e0", c2: "#5e8f57", ears: 1, adult: 1 },
  magister2: { h: beard("#8d7a62", "#b8a68c"), sk: TAN, sl: "#e9dcc0", dress: "pallium", c: "#f3e8cd", c2: "#3f7d8a", ears: 1 },
  magistra: { h: knot("#8f8273", "#b8ac9c", "#a34a2a"), sk: SKIN, sl: "#f3e8cd", dress: "stola", c: "#a34a2a", c2: "#f3e8cd", ears: 1 },
  adulescens: { h: curls("#7a3f1a", "#b0703c"), sk: SKIN, sl: "#e7d6ae", dress: "clavi", c: "#e7d6ae", c2: "#4f7f63", ears: 1 },
  adulescens2: { h: short("#2f1f14", "#63482f"), sk: TAN, sl: "#e3c98f", dress: "clavi", c: "#e3c98f", c2: "#a34a2a", ears: 1 },
  servus: { h: short("#6b4425", "#9a6d42"), sk: SKIN, sl: "#a98a62", dress: "tunic", c: "#a98a62", c2: "#6b4e2e", ears: 1, patch: 1 },
  servus2: { h: curls("#3a2517", "#6d4a30"), sk: TAN, sl: "#b59a74", dress: "tunic", c: "#b59a74", c2: "#6b4e2e", ears: 1, patch: 1 },
  scriptor: { h: beard("#4a3421", "#7b5b3d"), sk: SKIN, sl: "#eadcb8", dress: "pallium", c: "#eadcb8", c2: "#7a5a34", ears: 1 },
  scriptor2: { h: curls("#59493a", "#8b7863"), sk: TAN, sl: "#eadcb8", dress: "pallium", c: "#eadcb8", c2: "#4f7f63", ears: 1 },
  sacerdos: { h: plus(short("#8d877c", "#b8b1a5"), { hat: P("#fffaf0", "M-29,-60C-34,-88 -20,-101 0,-101C20,-101 34,-88 29,-60C26,-66 24,-76 20,-82C10,-90 -10,-90 -20,-82C-24,-76 -26,-66 -29,-60Z") + S("M-20,-84Q0,-95 20,-84", CRIM, 2) }), sk: SKIN, sl: "#fffaf0", dress: "toga", c: "#fffaf0", c2: CRIM, ears: 0 },
  fur: { h: plus(short("#2a1d14", "#55402f"), { hat: P("#4d4438", "M-27,-58C-35,-88 -18,-106 0,-104C18,-106 35,-88 27,-58C25,-68 23,-77 19,-82C10,-87 -10,-87 -19,-82C-23,-77 -25,-68 -27,-58Z") }), sk: SKIN, sl: "#4d4438", dress: "tunic", c: "#5d5344", c2: "#2f2920", ears: 0, adult: 1, stern: 1, cape: cape("#4d4438", "#2f2920") },
  fur2: { h: plus(short("#5a3319", "#94623a"), { hat: P("#5b4a3a", "M-27,-58C-35,-88 -18,-106 0,-104C18,-106 35,-88 27,-58C25,-68 23,-77 19,-82C10,-87 -10,-87 -19,-82C-23,-77 -25,-68 -27,-58Z") }), sk: TAN, sl: "#5b4a3a", dress: "tunic", c: "#6b5846", c2: "#332a20", ears: 0, adult: 1, stern: 1 },
  /* somebody whom the sentence asks for, and nobody at all */
  quis: { h: short("#7b6a57", "#7b6a57"), sk: "#8f7d69", sl: "#8f7d69", dress: "toga", c: "#8f7d69", c2: "#7b6a57", blank: 1, ears: 1 },
  umbra: { h: short("#7b6a57", "#7b6a57"), sk: "#8f7d69", sl: "#8f7d69", dress: "toga", c: "#8f7d69", c2: "#7b6a57", blank: 1, ears: 1 },
  nemo: { h: short("#fffaf0", "#fffaf0"), sk: "#fffaf0", sl: "#fffaf0", dress: "tunic", c: "#fffaf0", c2: "#fffaf0", blank: 1, ears: 1, faint: 1 }
});
W.sacerdos2 = W.sacerdos;
})(window);
