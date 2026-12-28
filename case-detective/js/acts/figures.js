/* The players of the little stage: jointed figures drawn in the hand of the game's own pictures (js/scenes.js) and
   of the Inspector. A figure is posed by numbers: every frame sets where the hands and feet are, how the body
   leans, where the eyes look. Figure units: the ground is y = 0, an adult is about 105 tall, drawn facing right. */
(function (root) {
"use strict";
var NS = "http://www.w3.org/2000/svg", LINE = "#3a2416", SHD = "#42200c", SKIN = "#f5cda8", TAN = "#edbd92", RED = "#c1272d", REDD = "#7b181d",
  CREAM = "#fffaf0", BRASS = "#e2a93c", BRASSD = "#a8721e", GOLD = "#ffd75e", LEAF = "#7fa650", STEM = "#4f7d35", WOOD = "#93603a", TOGA = "#fbf1d8";
function el(tag, at, par) {
  var e = document.createElementNS(NS, tag), k;
  for (k in at) { e.setAttribute(k, at[k]); }
  if (par) { par.appendChild(e); }
  return e;
}
function grp(par, html) { var g = el("g", {}, par); if (html) { g.innerHTML = html; } return g; }
function n(v) { return Math.round(v * 100) / 100; }
function P(fill, d, w) {
  return '<path d="' + d + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + (w || 2.1) + '" stroke-linejoin="round" stroke-linecap="round"/>';
}
function S(d, col, w, o) {
  return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' +
    (o ? ' opacity="' + o + '"' : "") + "/>";
}
function O(cx, cy, rx, ry, fill, more) {
  return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.1"' +
    (more || "") + "/>";
}
function leaf(x, y, a, s) {
  return '<path fill="' + LEAF + '" stroke="' + LINE + '" stroke-width="1.4" stroke-linejoin="round" transform="translate(' + x + " " + y + ") rotate(" + a +
    ") scale(" + (s || 1) + ')" d="M-8,0Q0,-6 8,0Q0,6 -8,0Z"/>';
}
var WREATH = leaf(-26, -80, -66) + leaf(-21.5, -90, -40) + leaf(-12, -96.5, -14) + leaf(26, -80, 66) + leaf(21.5, -90, 40) + leaf(12, -96.5, 14) +
    '<circle cx="0" cy="-97.5" r="2.8" fill="' + GOLD + '" stroke="' + LINE + '" stroke-width="1.4"/>';

/* ---- hair and hats. The head is the ellipse (0, -70) 24 x 22. Hair always covers the whole skull. */
function shortHair(c, hi) {
  return {
    back: P(c, "M-25.5,-62C-31,-74 -29,-88 -20,-93C-11,-99 11,-99 20,-93C29,-88 31,-74 25.500,-62C25,-57 22,-54 20,-53H-20C-22,-54 -25,-57 -25.500,-62Z"),
    front: P(c, "M-24,-68C-27.500,-86 -14,-96 1,-95.500C15,-96 27.500,-86 24,-68C22.500,-73 21.500,-76 18.500,-79C16,-76.500 13,-76.500 11.500,-80.500C8.500,-76 3,-76 1.500,-80C-2.500,-75.500 -8,-76 -9,-79.500C-12.500,-75.500 -17,-76.500 -18,-78.500C-21.500,-76 -23,-73 -24,-68Z") +
      S("M-13,-89.500Q-4,-93 7,-91", hi, 2.2, 0.8)
  };
}
var H = {};
H.puer = shortHair("#6b3d1c", "#a3683a");
H.puer.front += P("#6b3d1c", "M-2,-94C-4,-100 0,-104 5,-104C3,-101 5,-98 8,-95Z");
H.puer2 = {
  back: P("#b8742f", "M-26,-64C-31,-70 -31,-80 -27,-84C-27,-92 -18,-97 -12,-95.500C-6,-101 6,-101 12,-95.500C18,-97 27,-92 27,-84C31,-80 31,-70 26,-64C26,-57 22,-54 20,-53H-20C-22,-54 -26,-57 -26,-64Z"),
  front: P("#b8742f", "M-24,-69C-28,-80 -22,-90 -13,-91C-6,-97 6,-97 13,-91C22,-90 28,-80 24,-69C23,-75 19,-78.500 15,-76C12,-81 6,-81 3,-77C0,-81.500 -6,-81.500 -9,-77C-13,-80.500 -19,-79 -20,-75C-22.500,-74 -23.500,-72 -24,-69Z") +
    S("M-14,-87Q-8,-91 -2,-88.500", "#e0a45c", 2.2, 0.8)
};
H.puer3 = shortHair("#3f2817", "#7a5535");
H.vir = shortHair("#3a2517", "#735034");
H.vir.beard = "#3a2517";
H.puella = {
  back: P("#573019", "M-26.500,-66C-29,-95 29,-95 26.500,-66C26.500,-54 23,-47.500 19,-45.500H-19C-23,-47.500 -26.500,-54 -26.500,-66Z") +
    '<circle fill="#573019" stroke="' + LINE + '" stroke-width="2.1" cx="-20.5" cy="-91" r="9.5"/><circle fill="#573019" stroke="' + LINE +
    '" stroke-width="2.1" cx="20.5" cy="-91" r="9.5"/>',
  front: P("#573019", "M-24.200,-69C-26.500,-88 -12,-94 0,-94C12,-94 26.500,-88 24.200,-69C21.500,-77.500 16,-82.500 7,-83.500C2,-79 -7,-77 -14,-78C-18.500,-77 -22,-74 -24.200,-69Z") +
    S("M-13,-89.500Q-4,-92.800 6,-90.800", "#8a5a36", 2.2, 0.8) +
    '<ellipse fill="' + RED + '" stroke="' + REDD +
      '" stroke-width="1.8" cx="-15.3" cy="-85.8" rx="4.2" ry="2.7" transform="rotate(-42 -15.3 -85.8)"/><ellipse fill="' + RED + '" stroke="' + REDD +
      '" stroke-width="1.8" cx="15.3" cy="-85.8" rx="4.2" ry="2.7" transform="rotate(42 15.3 -85.8)"/>'
};
H.poeta = {
  back: P("#8f5d2c", "M-25,-64C-30,-72 -28,-84 -21,-88C-18,-95 -8,-98 0,-94.500C8,-98 18,-95 21,-88C28,-84 30,-72 25,-64C25,-58 22,-55 20,-54H-20C-22,-55 -25,-58 -25,-64Z"),
  front: P("#8f5d2c", "M-23.500,-72C-23.500,-84 -13,-92 0,-92C13,-92 23.500,-84 23.500,-72C21,-77.500 17,-79.500 13,-77C10,-81.500 4,-82 1,-78C-3,-82.500 -9,-82 -12,-77.500C-16,-80 -21,-77.500 -23.500,-72Z") +
    WREATH
};
/* the farmer: brown hair under a plaited straw hat */
H.agricola = {
  back: P("#7a4a22", "M-25.500,-63C-29,-76 -26,-88 0,-88C26,-88 29,-76 25.500,-63C25,-57 22,-54 20,-53H-20C-22,-54 -25,-57 -25.500,-63Z"),
  front: P("#7a4a22", "M-24,-68C-25,-76 -24,-82 -20,-84H20C24,-82 25,-76 24,-68C22,-74 19,-78 15,-78.500C10,-75.500 4,-75.500 0,-78C-5,-75 -12,-75.500 -16,-78C-20,-77 -23,-73 -24,-68Z"),
  hat: P("#e8c778", "M-17,-86C-17,-104 -9,-109 0,-109C9,-109 17,-104 17,-86Z") + S("M-13,-97Q0,-93 13,-97M-10,-104Q0,-101 10,-104", "#b98f3c", 1.5, 0.9) +
    S("M-16.500,-89.500Q0,-84.500 16.500,-89.500", "#a34a2a", 4) +
    P("#f0d48c", "M-38,-82C-34,-90 -18,-89 0,-86C18,-89 34,-90 38,-82C30,-78 14,-79.500 0,-79.500C-14,-79.500 -30,-78 -38,-82Z") +
      S("M-31,-83.500Q-16,-86.500 0,-83.200Q16,-86.500 31,-83.500", "#b98f3c", 1.4, 0.85)
};
/* the teacher: thick gray hair and a full beard */
H.magister = {
  back: P("#b9b3a8", "M-26,-62C-31,-72 -30,-88 -20,-94C-10,-100 10,-100 20,-94C30,-88 31,-72 26,-62C26,-56 22,-53 20,-52H-20C-22,-53 -26,-56 -26,-62Z"),
  front: P("#cfc9bd", "M-24,-68C-28,-86 -14,-97 0,-96C14,-97 28,-86 24,-68C22,-74 20,-78 16,-80C11,-76 4,-77.500 2,-81C-2,-77 -10,-76 -14,-80C-19,-78 -22,-74 -24,-68Z") +
    S("M-12,-90.500Q-3,-94 7,-92", "#f1ede3", 2.2, 0.9),
  beard: "#cfc9bd", big: 1
};
/* the mother: chestnut hair parted in the middle, drawn back into a knot, with a ribbon */
H.mater = {
  back: '<ellipse cx="-24" cy="-80" rx="11.5" ry="10" fill="#7d4522" stroke="' + LINE + '" stroke-width="2.1"/>' +
    S("M-31,-82Q-25,-87 -18,-84M-32,-77Q-26,-80 -19,-77", "#a8683c", 1.7, 0.8) +
    P("#7d4522", "M-26,-64C-30,-94 30,-94 26,-64C26,-55 23,-50 20,-48H-20C-23,-50 -26,-55 -26,-64Z"),
  front: P("#7d4522", "M-24.200,-66C-27,-86 -14,-95.500 0,-95.500C14,-95.500 27,-86 24.200,-66C21,-73 17,-79 4,-86C-4,-79 -19,-75 -24.200,-66Z") +
    S("M-19,-84Q-10,-92 2,-91.500", "#a8683c", 2.2, 0.8) + S("M-22.500,-83Q-1,-96.500 22,-82", "#e2a93c", 3.2)
};
/* the sailor: ginger hair, a felt seaman's cap */
H.nauta = {
  back: P("#c07a35", "M-25.500,-63C-30,-74 -28,-88 0,-90C28,-88 30,-74 25.500,-63C25,-57 22,-54 20,-53H-20C-22,-54 -25,-57 -25.500,-63Z"),
  front: P("#c07a35", "M-24,-67C-26,-78 -22,-86 -18,-87H18C22,-86 26,-78 24,-67C22.500,-73 20,-77 17,-78.500C13,-75 8,-75.500 5,-79C1,-75 -5,-75 -8,-79C-12,-75.500 -17,-76 -19,-78C-22,-76 -23,-72 -24,-67Z"),
  hat: P("#8e2a26", "M-24.500,-83C-24,-98 -13,-107 -2,-108C1,-111.500 5,-110.500 4,-107C16,-105 24,-97 24.500,-83Z") +
    S("M-15,-96Q-9,-103 0,-103.500", "#c25a4c", 2.4, 0.8) +
    P("#e8d9b4", "M-26.500,-81C-28,-86 -26.500,-89 -24.500,-90C-12,-94 12,-94 24.500,-90C26.500,-89 28,-86 26.500,-81C12,-85.500 -12,-85.500 -26.500,-81Z")
};
/* who there is. h: the head (above), sk: the skin, sl: the sleeve, dress: the kind of clothes, c and c2: their colors, and what else belongs to the figure */
var WHO = {
    puella: { h: H.puella, sk: SKIN, sl: RED, dress: "dress", c: RED, c2: BRASS, shoe: REDD },
    poeta: { h: H.poeta, sk: SKIN, sl: TOGA, dress: "toga", c: TOGA, c2: BRASS, ears: 1 },
    puer: { h: H.puer, sk: SKIN, sl: "#d79a3c", dress: "tunic", c: "#d79a3c", c2: "#8a4b1c", ears: 1, bulla: 1 },
    puer2: { h: H.puer2, sk: SKIN, sl: "#93a05c", dress: "tunic", c: "#93a05c", c2: "#5c4636", ears: 1, bulla: 1 },
    puer3: { h: H.puer3, sk: TAN, sl: "#e7d6ae", dress: "tunic", c: "#e7d6ae", c2: RED, ears: 1, bulla: 1 },
    vir: { h: H.vir, sk: TAN, sl: CREAM, dress: "clavi", c: CREAM, c2: "#a34a2a", ears: 1, adult: 1 },
    agricola: { h: H.agricola, sk: TAN, sl: "#b9854f", dress: "tunic", c: "#b9854f", c2: "#5a3316", ears: 1, adult: 1, patch: 1 },
    agricola2: { h: H.agricola, sk: SKIN, sl: "#93a05c", dress: "tunic", c: "#93a05c", c2: "#5a3316", ears: 1, adult: 1 },
    magister: { h: H.magister, sk: SKIN, sl: "#e9dcc0", dress: "pallium", c: "#f3e8cd", c2: "#a34a2a", ears: 1 },
    mater: { h: H.mater, sk: SKIN, sl: "#e7d2a2", dress: "stola", c: "#c8653f", c2: "#e7d2a2", ears: 1 },
    nauta: { h: H.nauta, sk: TAN, sl: "#4a5f86", dress: "tunic", c: "#4a5f86", c2: "#e8d9b4", ears: 1, adult: 1, rope: 1 },
    nauta2: { h: { back: H.nauta.back.replace(/#c07a35/g, "#4a2f1a"), front: H.nauta.front.replace(/#c07a35/g, "#4a2f1a"), hat:
      H.nauta.hat.replace(/#8e2a26/g, "#c9a45c").replace(/#c25a4c/g, "#ecd296") }, sk: SKIN, sl: "#e8d9b4", dress: "tunic", c: "#e8d9b4", c2: "#8e2a26", ears:
      1, adult: 1, rope: 1 }
  };
/* ---- clothes: drawn from the neck (y = -54) to the hem. */
function clothes(C) {
  var c = C.c, c2 = C.c2, s = "";
  function shade(d, o) { return '<path d="' + d + '" fill="' + SHD + '" opacity="' + (o || 0.13) + '"/>'; }
  if (C.dress === "tunic" || C.dress === "clavi") {
    s += P(c, "M-12.500,-55C-15.500,-44 -18,-31 -20.500,-17.500Q0,-12 20.500,-17.500C18,-31 15.500,-44 12.500,-55Q0,-50.500 -12.500,-55Z") +
      shade("M-12.500,-55C-15.500,-44 -18,-31 -20.500,-17.500Q-15,-15.700 -9,-15.200C-9.500,-30 -9,-42 -8,-53.500Z");
    if (C.dress === "clavi") { s += S("M-6.500,-52.800C-7.800,-42 -9,-28 -9.500,-15.600M7.500,-52.800C8.800,-42 10,-28 10.500,-15.600", c2, 3.4); }
    s += S("M-20,-19.800Q0,-14.300 20,-19.800", C.dress === "clavi" ? "#e9dcc0" : c2, 2.6, 0.9);
    s += S("M-9,-54Q0,-47.500 9,-54", c2, 2.8);
    s += S("M-16.800,-34.500Q0,-30.500 16.800,-34.500", LINE, 5.4) + S("M-16.300,-34.500Q0,-30.500 16.300,-34.500", C.rope ? "#e2c98c" : C.dress === "clavi" ?
      "#7a4a26" : c2, 2.8, 1);
    if (C.rope) { s += S("M6,-32L7.500,-24M6,-32L3,-25", "#e2c98c", 2.4); }
    s += S("M-6,-29V-20M5,-29.500V-22M11,-30L12.500,-21", LINE, 1.2, 0.35);
    if (C.patch) {
      s += '<rect x="4" y="-27.500" width="8.500" height="7.500" rx="1" fill="#d6a76c" stroke="' + LINE +
        '" stroke-width="1.2" stroke-dasharray="2 1.4" transform="rotate(5 8 -24)"/>';
    }
    if (C.bulla) {
      s += S("M-7.500,-53.500Q0,-42 7.500,-53.500", BRASSD, 1.5) + '<circle cx="0" cy="-44.500" r="3.4" fill="' + GOLD + '" stroke="' + BRASSD +
        '" stroke-width="1.5"/>';
    }
  } else if (C.dress === "dress") {
    s += P(c, "M-12.500,-55C-15.500,-41 -20,-24 -24,-9.500Q0,-2.500 24,-9.500C20,-24 15.500,-41 12.500,-55Q0,-50.500 -12.500,-55Z") +
      shade("M-12.500,-55C-15.500,-41 -20,-24 -24,-9.500Q-17,-7 -10,-6C-10.500,-22 -9.500,-40 -8,-53.500Z", 0.17) +
      S("M-9,-54Q0,-46.500 9,-54", CREAM, 3.2) + S("M-17.300,-34Q0,-29.500 17.300,-34", BRASS, 2.9) + S("M-23,-12.500Q0,-5.500 23,-12.500", BRASS, 2.2) +
        S("M-7,-27L-9.500,-12M4,-28L5,-10M12,-29L15.500,-13", REDD, 1.3, 0.55);
  } else if (C.dress === "toga") {
    s += P(c, "M-13,-55C-16,-38 -19,-20 -19.500,-5.500Q0,0 19.500,-5.500C19,-20 16,-38 13,-55Q0,-50.500 -13,-55Z") +
      shade("M-13,-55C-16,-38 -19,-20 -19.500,-5.500Q-14,-3.500 -8.500,-3C-8.500,-20 -8.500,-38 -8,-53.500Z", 0.12) +
      P("#f0dfb4", "M-12.500,-54C-6,-41 6,-31 17.300,-26.500L18.700,-15.500C5,-20 -9.500,-31 -16,-45Z", 1.8) +
        S("M-16,-45C-9.500,-31 5,-20 18.700,-15.500", BRASS, 2.6) + S("M-5,-6.500V-19M6,-5V-12", LINE, 1.3, 0.4);
  } else if (C.dress === "pallium") {
    s += P("#e9dcc0", "M-13,-55C-16,-38 -19,-20 -19.500,-5.500Q0,0 19.500,-5.500C19,-20 16,-38 13,-55Q0,-50.500 -13,-55Z") +
      shade("M-13,-55C-16,-38 -19,-20 -19.500,-5.500Q-14,-3.500 -8.500,-3C-8.500,-20 -8.500,-38 -8,-53.500Z", 0.12) +
      P(c2, "M-13.500,-55C-8,-51 -2,-46 3,-38C8,-30 15,-24 19,-21.500L19.500,-7C10,-10 -4,-20 -10,-30C-14,-37 -16.500,-46 -13.500,-55Z", 1.9) +
        S("M-9,-48C-4,-38 4,-26 17,-16M-12,-40C-7,-29 2,-19 15,-11.500", "#6f2c17", 1.4, 0.6) + S("M-8,-6V-16", LINE, 1.3, 0.4);
  } else if (C.dress === "stola") {
    s += P(c, "M-12.500,-55C-15.500,-39 -21,-20 -23,-5.500Q0,1 23,-5.500C21,-20 15.500,-39 12.500,-55Q0,-50.500 -12.500,-55Z") +
      shade("M-12.500,-55C-15.500,-39 -21,-20 -23,-5.500Q-16,-3.300 -10,-2.700C-10,-20 -9.500,-40 -8,-53.500Z", 0.15) +
      S("M-22,-9Q0,-2.500 22,-9", c2, 2.8) + S("M-14.500,-39.500Q0,-35 14.500,-39.500", BRASS, 2.8) +
        S("M-7,-32L-9.500,-10M3,-33L4,-8M11,-33L15,-11", "#8a3a1f", 1.4, 0.55) + S("M-9,-54Q0,-47 9,-54", c2, 3);
  }
  return s;
}
/* ---- faces. The parts that move are groups of their own */
var MOUTH = {
      smile: S("M-3,-57.500Q2.500,-52.300 8.500,-57.800", LINE, 2.2),
      flat: S("M-2,-55.500H7", LINE, 2.2),
      frown: S("M-3,-53.500Q2.500,-58.500 8,-53.500", LINE, 2.2),
      open: '<path stroke="' + LINE +
        '" stroke-width="1.6" stroke-linejoin="round" fill="#5c1a17" d="M-4.500,-58.500Q2.500,-60 9.500,-58.500Q9,-50 2.500,-50Q-4,-50 -4.500,-58.500Z"/><ellipse cx="2.500" cy="-52.400" rx="3.400" ry="1.700" fill="#ee7b78"/>',
      o: '<ellipse stroke="' + LINE + '" stroke-width="1.6" cx="2.500" cy="-55.500" rx="3.300" ry="4.100" fill="#5c1a17"/>',
      shout: '<path stroke="' + LINE +
        '" stroke-width="1.6" stroke-linejoin="round" fill="#5c1a17" d="M-5,-57Q2.500,-61.500 10,-57Q10.500,-48.500 2.500,-48.500Q-5.500,-48.500 -5,-57Z"/><path d="M-3,-57.300Q2.500,-60 8,-57.300L7.500,-55.500H-2.500Z" fill="#fff"/><ellipse cx="2.500" cy="-51" rx="3.800" ry="1.900" fill="#ee7b78"/>',
      grit: '<rect x="-4.500" y="-58.500" width="14" height="6.400" rx="3" fill="#fff" stroke="' + LINE + '" stroke-width="1.7"/>' +
        S("M0,-58V-52.500M4.700,-58V-52.500M-4,-55.300H9", LINE, 1),
      wobble: S("M-4,-55Q-1.500,-58 0.800,-55.300T5.500,-55.300T9.500,-55.500", LINE, 2.1)
    };
function eyeArt(x) {
  return '<g transform="translate(' + x + ' -69)"><g data-e="lid"><ellipse rx="5.600" ry="6.600" fill="#fffdf6" stroke="' + LINE +
    '" stroke-width="1.100" stroke-opacity=".55"/><g data-e="iris"><circle cx=".6" cy=".7" r="4.300" fill="#7a431c"/><circle cx=".6" cy=".7" r="2.500" fill="#1c110b"/><circle cx="-1" cy="-1.200" r="1.600" fill="#fff"/></g>' +
    '<path d="M-5.900,-2.400Q-3,-7.700 0,-7.200Q3.400,-7.500 5.900,-2.800" fill="none" stroke="' + LINE + '" stroke-width="2" stroke-linecap="round"/></g></g>';
}
/* two-bone reach: from s to t with bones a and b; dir says to which side the joint bends */
function ik(sx, sy, tx, ty, a, b, dir) {
  var dx = tx - sx, dy = ty - sy, d = Math.sqrt(dx * dx + dy * dy) || 0.001, m = (a + b) * 0.995, k, q;
  if (d > m) { tx = sx + dx / d * m; ty = sy + dy / d * m; d = m; dx = tx - sx; dy = ty - sy; }
  k = (a * a - b * b + d * d) / (2 * d); q = Math.sqrt(Math.max(0, a * a - k * k));
  return [sx + dx / d * k - dy / d * q * dir, sy + dy / d * k + dx / d * q * dir, tx, ty];
}
var SH = { n: [-10.5, -49.5], f: [10.5, -49.5] }, HIP = -27;
function Figure(who, par) {
  var C = WHO[who], me = this, g;
  this.C = C;
  this.who = who;
  this.root = el("g", { "class": "fig" }, par);
  this.shadow = el("ellipse", { rx: 20, ry: 3.6, cy: 1.5, fill: SHD, opacity: 0.17 }, this.root);
  this.flip = el("g", {}, this.root);
  function limb(p, w, col) {
    var o = el("path", { fill: "none", stroke: LINE, "stroke-width": w + 4.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, p),
      i = el("path", { fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
    return [o, i];
  }
  function leg(p) {
    var k = grp(p);
    return { g: k, l: limb(k, 6.4, C.sk), foot: grp(k, (C.shoe ? P(C.shoe, "M-4.500,-4C-5,2 -4,2.600 0,2.600H7C10,2.600 9.500,-2 5,-3.500L3.500,-5.500H-3.500Z",
      1.9) : P(C.sk, "M-4,-4C-5,2 -4,2.400 0,2.400H7C10,2.400 9.500,-1.600 5,-3L3.500,-5H-3.500Z", 1.9) +
      S("M-4.200,-3.500Q0,-1 4.500,-3.800M1,-2.500L4.500,1.500M-4,2.700H8", "#7a4a26", 1.7))) };
  }
  function armOf(p) {
    var k = grp(p), a = { g: k, l: limb(k, 7, C.sk) };
    a.hold0 = grp(k);
    a.hand = el("circle", { r: 5.3, fill: C.sk, stroke: LINE, "stroke-width": 2.1 }, k);
    a.hold1 = grp(k);
    a.sl = limb(k, 9.8, C.sl);
    return a;
  }
  this.legF = leg(this.flip);
  this.legN = leg(this.flip);
  this.up = grp(this.flip);
  if (C.cape) { this.cape = grp(this.up, C.cape); }
  this.armF = armOf(this.up);
  this.torso = grp(this.up, clothes(C) + (C.over || ""));
  this.head = grp(this.up);
  g = this.head;
  this.hB = grp(g, C.h.back);
  if (C.ears) { grp(g, O(-23.5, -66.5, 3.6, 5, C.sk) + O(23.5, -66.5, 3.4, 5, C.sk)); }
  this.face0 = grp(g, O(0, -70, 24, 22, C.sk));
  this.feat = grp(g);
  this.blush = grp(this.feat,
    '<ellipse cx="-14.500" cy="-60.500" rx="5" ry="3.300" fill="#e9705f"/><ellipse cx="18" cy="-60.500" rx="4.400" ry="3.300" fill="#e9705f"/>');
  if (C.h.beard) {
    grp(this.feat, C.h.big ?
      P(C.h.beard, "M-21,-66C-21,-60 -17,-58 -13,-60C-8,-63.500 -3,-62.500 2.500,-61C8,-62.500 13,-63.500 17,-60C20,-58 22,-60 22.500,-66C24,-54 18,-41 3,-37C-13,-40 -22,-54 -21,-66Z") +
      S("M-8,-47Q-3,-43 -1,-41M9,-47Q6,-43 5,-41M-14,-53Q-12,-49 -10,-48", "#9e988b", 1.5, 0.8)
      : P(C.h.beard, "M-22.500,-68C-21.500,-60 -17,-54.500 -8,-51.800C-3,-50 8,-50 12.500,-51.800C18.500,-54.500 22,-60 22.800,-68C25,-54 16,-45.800 1.500,-45.500C-14,-45.800 -24.500,-54 -22.500,-68Z",
        1.8));
  }
  grp(this.feat, S("M3.200,-64.500q2.800,1.900 -.3,3.800", "#c98d6c", 1.8));
  this.eyes = grp(this.feat, eyeArt(-7.5) + eyeArt(11.5));
  this.lids = this.eyes.querySelectorAll('[data-e="lid"]');
  this.iris = this.eyes.querySelectorAll('[data-e="iris"]');
  this.happy = grp(this.feat, S("M-13,-67.500q5.500,-6.800 11,0M6,-67.500q5.500,-6.800 11,0", LINE, 2.5));
  this.shut = grp(this.feat, S("M-13,-69q5.500,4.500 11,0M6,-69q5.500,4.500 11,0", LINE, 2.3));
  this.br = [el("path", { d: "M-5.5,1Q0,-2.4 5.500,1", fill: "none", stroke: C.h.beard || (/#[0-9a-f]{6}/.exec(C.h.front) || [LINE])[0], "stroke-width": 2.7,
    "stroke-linecap": "round" }, this.feat), null];
  this.br[1] = this.br[0].cloneNode();
  this.feat.appendChild(this.br[1]);
  if (C.h.big) { this.br[0].setAttribute("stroke", "#8f897c"); this.br[1].setAttribute("stroke", "#8f897c"); }
  this.mouths = {};
  Object.keys(MOUTH).forEach(function (k) {
    me.mouths[k] = grp(me.feat, C.h.beard && k !== "open" && k !== "shout" ? MOUTH[k] : MOUTH[k]);
    me.mouths[k].style.display = "none";
  });
  this.hF = grp(g, C.h.front);
  this.hat = grp(g, C.h.hat || "");
  this.top = grp(g);     /* whatever lands on the head: a wreath, a cap */
  this.armN = armOf(this.up);
  if (C.blank) { this.feat.style.display = "none"; }
  if (C.faint) { this.root.setAttribute("stroke-dasharray", "5 4"); this.flip.setAttribute("opacity", 0.55); }
  this.last = {};
}
var REST = { x: 0, y: 0, s: 1, f: 1, rot: 0, sq: 0, bob: 0, lean: 0, skew: 0, head: 0, hx: 0, hy: 0, turn: 0, look: [0, 0], blink: 0, eyes: "open", brow: 0,
    browY: 0, mouth: "smile", blush: 0.42,
    n: [-16, -23], F: [15.5, -23], nb: 1, fb: 1, ln: [-6, 0, 0], lf: [6, 0, 0], sh: 1, o: 1, nr: null, fr: null, sky: 0 };
Figure.prototype.pose = function (p) {
  var q = {}, k, a, me = this, s, ca, sa, neck;
  for (k in REST) { q[k] = p[k] === undefined ? REST[k] : p[k]; }
  if (Math.abs(q.f) < 0.2) { q.f = q.f < 0 ? -0.2 : 0.2; }     /* turning round: never thinner than paper */
  this.q = q;
  s = q.s;
  this.root.setAttribute("transform", "translate(" + n(q.x) + " " + n(q.y) + ")");
  this.root.setAttribute("opacity", n(q.o));
  this.shadow.setAttribute("transform", "translate(0 " + n(-q.sky) + ") scale(" + n(s * (1 - Math.min(0.5, Math.abs(q.sky - 0) / 80))) + " " + n(s) + ")");
  this.shadow.style.display = q.sh ? "" : "none";
  this.flip.setAttribute("transform", "scale(" + n(q.f * s) + " " + n(s) + ") rotate(" + n(q.rot) + ") scale(" + n(1 + q.sq * 0.6) + " " + n(1 - q.sq) + ")");
  function leg(L, hx, v) {
    var j = ik(hx, HIP - q.bob, v[0], -4 - v[1], 12.2, 12.2, -1),
      d = "M" + n(hx) + "," + n(HIP - q.bob) + "L" + n(j[0]) + "," + n(j[1]) + "L" + n(j[2]) + "," + n(j[3]);
    L.l[0].setAttribute("d", d);
    L.l[1].setAttribute("d", d);
    L.foot.setAttribute("transform", "translate(" + n(j[2]) + " " + n(j[3] + 1.5) + ") rotate(" + n(v[2] || 0) + ")");
  }
  leg(this.legN, -5.5, q.ln);
  leg(this.legF, 5.5, q.lf);
  this.up.setAttribute("transform", "translate(0 " + n(-q.bob) + ") rotate(" + n(q.lean) + " 0 " + HIP + ")");
  this.torso.setAttribute("transform", "translate(0 -55) skewX(" + n(q.skew) + ") translate(0 55)");
  function arm(A, o, t, dir, rot) {
    var j = ik(o[0], o[1], t[0], t[1], 14.5, 14.5, dir), d = "M" + n(o[0]) + "," + n(o[1]) + "L" + n(j[0]) + "," + n(j[1]) + "L" + n(j[2]) + "," + n(j[3]), an,
      f = 0.78;
    A.l[0].setAttribute("d", d);
    A.l[1].setAttribute("d", d);
    d = "M" + n(o[0]) + "," + n(o[1]) + "L" + n(o[0] + (j[0] - o[0]) * f) + "," + n(o[1] + (j[1] - o[1]) * f);
    A.sl[0].setAttribute("d", d);
    A.sl[1].setAttribute("d", d);
    A.hand.setAttribute("cx", n(j[2]));
    A.hand.setAttribute("cy", n(j[3]));
    an = rot == null ? Math.atan2(j[3] - j[1], j[2] - j[0]) * 180 / Math.PI - 90 : rot;
    d = "translate(" + n(j[2]) + " " + n(j[3]) + ") rotate(" + n(an) + ")";
    A.hold0.setAttribute("transform", d);
    A.hold1.setAttribute("transform", d);
    A.at = [j[2], j[3]];
  }
  arm(this.armN, SH.n, q.n, q.nb, q.nr);
  arm(this.armF, SH.f, q.F, q.fb, q.fr);
  neck = "translate(" + n(q.hx) + " " + n(-54 + q.hy) + ") rotate(" + n(q.head) + ") translate(0 47.500)";
  this.head.setAttribute("transform", neck);
  this.feat.setAttribute("transform", "translate(" + n(q.turn) + " 0)");
  ca = q.eyes;
  this.eyes.style.display = ca === "open" || ca === "wide" ? "" : "none";
  this.happy.style.display = ca === "happy" ? "" : "none";
  this.shut.style.display = ca === "shut" ? "" : "none";
  sa = Math.max(0.1, 1 - q.blink) * (ca === "wide" ? 1.14 : 1);
  a = "scale(" + (ca === "wide" ? 1.12 : 1) + " " + n(sa) + ")";
  this.lids[0].setAttribute("transform", a);
  this.lids[1].setAttribute("transform", a);
  a = "translate(" + n(q.look[0] * 1.9) + " " + n(q.look[1] * 2.2) + ") scale(" + (ca === "wide" ? 0.82 : 1) + ")";
  this.iris[0].setAttribute("transform", a);
  this.iris[1].setAttribute("transform", a);
  this.br[0].setAttribute("transform", "translate(-8 " + n(-80 - q.browY + q.brow * 0.08) + ") rotate(" + n(q.brow - 5) + ")");
  this.br[1].setAttribute("transform", "translate(12.500 " + n(-80 - q.browY + q.brow * 0.08) + ") rotate(" + n(5 - q.brow) + ")");
  this.blush.setAttribute("opacity", n(q.blush));
  if (this.last.m !== q.mouth) { for (k in this.mouths) { this.mouths[k].style.display = k === q.mouth ? "" : "none"; } this.last.m = q.mouth; }
  return this;
};
/* where a point of the upper body (a hand, the crown of the head) is in the picture */
Figure.prototype.world = function (pt) {
  var q = this.q, r = q.lean * Math.PI / 180, x = pt[0], y = pt[1] - HIP, X = x * Math.cos(r) - y * Math.sin(r),
    Y = x * Math.sin(r) + y * Math.cos(r) + HIP - q.bob, t = q.rot * Math.PI / 180;
  X *= 1 + q.sq * 0.6;
  Y *= 1 - q.sq;
  return [q.x + q.f * q.s * (X * Math.cos(t) - Y * Math.sin(t)), q.y + q.s * (X * Math.sin(t) + Y * Math.cos(t))];
};
Figure.prototype.handN = function () { return this.world(this.armN.at); };
Figure.prototype.handF = function () { return this.world(this.armF.at); };

/* ---- things that are held or carried */
function star(cx, cy, R, r, k) {
  var d = "", i, a, q;
  k = k || 5;
  for (i = 0; i < 2 * k; i++) {
    a = (-90 + i * 180 / k) * Math.PI / 180;
    q = i % 2 ? r : R;
    d += (i ? "L" : "M") + n(cx + q * Math.cos(a)) + "," + n(cy + q * Math.sin(a));
  }
  return d + "Z";
}
function stem(d, col, w) { return S(d, LINE, w + 2.4) + S(d, col, w); }
function bloom(x, y, s) {
  return '<g transform="translate(' + x + " " + y + ") scale(" + s +
    ')"><path d="M-11,0C-11,-9 -5.500,-12.500 0,-12.500C5.500,-12.500 11,-9 11,0C11,6.500 6,10 0,10C-6,10 -11,6.500 -11,0Z" fill="#d8363f" stroke="' + REDD +
    '" stroke-width="2"/>' + S("M-6,-4C-2,-8.500 5.500,-7.500 6.500,-2C6.500,2.500 0,4.500 -2.500,.5C-3.500,-2.500 .5,-4 2.500,-2", "#7c121b", 1.7) +
    S("M-8.300,-2.500C-8,-7 -4,-10 0,-10", "#ff9d8f", 1.8) + "</g>";
}
var THING = {
      /* a bunch of three roses, held at (0, 0) */
      rosae: stem("M-12.500,-22L-1.500,-3L-5.500,11M12.500,-22L1.500,-3L5.500,11M0,-29V11", STEM, 2.6) + P(LEAF, "M-6,-11C-14,-10 -18.500,-14 -19.500,-19C-14,-20.500 -8.500,-17 -6,-11ZM6,-11C14,-10 18.500,-14 19.500,-19C14,-20.500 8.500,-17 6,-11Z", 1.4) +
        bloom(-12.5, -30, 0.86) + bloom(12.5, -30, 0.86) + bloom(0, -39.5, 0.95) + '<rect x="-5" y="-6" width="10" height="5.6" rx="2.2" fill="' + CREAM + '" stroke="' + LINE + '" stroke-width="1.4"/>',
      wreath: WREATH,
      scroll: '<rect x="-17" y="-4.200" width="34" height="8.400" rx="4" fill="#f1e2bb" stroke="' + LINE + '" stroke-width="2"/><path d="M-1.500,-4.200V4.200" stroke="' + RED + '" stroke-width="3"/>',
      lyra: P("#c98a3c", "M-13,12C-19,0 -17,-14 -10,-25L-6,-23C-11,-13 -11,-2 -7,5H7C11,-2 11,-13 6,-23L10,-25C17,-14 19,0 13,12Q0,20 -13,12Z") + S("M-4,5V-18M0,5V-18M4,5V-18", "#7a4a26", 1.3) + P("#e2a93c", "M-11,-21H11V-17H-11Z", 1.8) + '<circle cx="0" cy="10" r="2.6" fill="#7a4a26"/>',
      hoe: stem("M0,30V-52", WOOD, 3.4) + P("#8d97a6", "M-2,-54L14,-52L16,-44L-2,-47Z", 1.9),
      /* a bucket of water on a rope handle, held at (0, 0) */
      situla: S("M-10,9Q0,-13 10,9", LINE, 3.4) + S("M-10,9Q0,-13 10,9", "#d8bd84", 1.4) + P("#e0bb82", "M-12.500,9H12.500L9.500,31H-9.500Z") + S("M-11.500,15H11.500M-10.300,25H10.300", "#7a4a22", 2.4) + '<ellipse cx="0" cy="9" rx="12.500" ry="3.600" fill="#8cc3d6" stroke="' + LINE + '" stroke-width="1.900"/><path d="M-7,8.500Q-3,7 1,8.300" stroke="#fff" stroke-width="1.300" fill="none" stroke-linecap="round"/>',
      pila: '<circle r="7" fill="#c8653f" stroke="' + LINE + '" stroke-width="2"/>' + S("M-6,-2Q0,2 6,-2M0,-7Q-3,0 0,7", CREAM, 1.6)
    };
function Thing(kind, par, extra) { this.root = el("g", {}, par); this.root.innerHTML = extra || THING[kind] || ""; }
Thing.prototype.at = function (x, y, r, s, o, f) {
  this.root.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(r || 0) + ") scale(" + n((f || 1) * (s == null ? 1 : s)) + " " +
    n(s == null ? 1 : s) + ")");
  this.root.setAttribute("opacity", o == null ? 1 : n(o));
  this.root.style.display = o === 0 ? "none" : "";
  return this;
};

root.Acts = root.Acts || {};
root.Acts.Cast = { Figure: Figure, Thing: Thing, THING: THING, WHO: WHO, el: el, grp: grp, n: n, P: P, S: S, O: O, star: star, stem: stem, bloom: bloom, leaf:
  leaf, WREATH: WREATH, ik: ik,
  C: { LINE: LINE, SHD: SHD, SKIN: SKIN, RED: RED, REDD: REDD, CREAM: CREAM, BRASS: BRASS, BRASSD: BRASSD, GOLD: GOLD, LEAF: LEAF, STEM: STEM, WOOD: WOOD } };
})(window);
