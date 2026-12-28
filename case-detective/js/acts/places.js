/* The painted backgrounds of the little stage. x runs from -400 to 400 with the middle at 0 (a wide stage shows about -398 to 398, a phone -225 to 225),
   y from 0 to 250; the figures stand at y = 192. Far things are paler and have no outline, so that the figures stand out. */
(function (root) {
"use strict";
if (!root.Acts || !root.Acts.Cast) { return; }
var K = root.Acts.Cast, n = K.n, uid = 0;
function p(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
function s(d, c, w, o) {
  return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' +
    (o ? ' opacity="' + o + '"' : "") + "/>";
}
function r(x, y, w, h, f, more) {
  return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + f + '"' + (more || "") + "/>";
}
function grad(id, a, b, c) {
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/>' +
    (c ? '<stop offset=".6" stop-color="' + c + '"/>' : "") + '<stop offset="1" stop-color="' + b + '"/></linearGradient>';
}
function sky(a, b, c) { var id = "sk" + (++uid); return "<defs>" + grad(id, a, b, c) + "</defs>" + r(-400, -10, 800, 230, "url(#" + id + ")"); }
function ground(y, a, b, bow) {
  var id = "gr" + (++uid);
  return "<defs>" + grad(id, a, b) + "</defs>" + p("M-400," + (y + (bow || 0)) + "Q0," + (y - (bow || 0)) + " 400," + (y + (bow || 0)) + "V260H-400Z", "url(#" +
    id + ")");
}
function cloud(x, y, k, o) {
  return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')" opacity="' + (o || 0.85) +
    '"><path d="M-34,8C-44,8 -44,-5 -32,-5C-30,-16 -14,-19 -8,-10C-2,-19 16,-17 17,-6C27,-9 36,-2 32,8Z" fill="#fffdf4"/></g>';
}
function cypress(x, y, h, f, f2) {
  var w = h * 0.13;
  return p("M" + n(x) + "," + n(y - h) + "C" + n(x + w * 1.3) + "," + n(y - h * 0.62) + " " + n(x + w * 1.5) + "," + n(y - h * 0.16) + " " + n(x + w * 0.35) +
    "," + y + "H" + n(x - w * 0.35) + "C" + n(x - w * 1.5) + "," + n(y - h * 0.16) + " " + n(x - w * 1.3) + "," + n(y - h * 0.62) + " " + n(x) + "," +
    n(y - h) + "Z", f) +
    p("M" + n(x) + "," + n(y - h) + "C" + n(x - w * 1.3) + "," + n(y - h * 0.62) + " " + n(x - w * 1.5) + "," + n(y - h * 0.16) + " " + n(x - w * 0.35) + "," +
      y + "C" + n(x - w * 0.7) + "," + n(y - h * 0.3) + " " + n(x - w * 0.3) + "," + n(y - h * 0.7) + " " + n(x) + "," + n(y - h) + "Z", f2 || "#42200c", f2 ?
      1 : 0.1);
}
/* an umbrella pine */
function pine(x, y, h, f, t) {
  return s("M" + x + "," + y + "C" + (x + 2) + "," + (y - h * 0.4) + " " + (x - 2) + "," + (y - h * 0.5) + " " + x + "," + (y - h * 0.72), t || "#a58a63",
    h * 0.06) + s("M" + x + "," + (y - h * 0.55) + "L" + n(x - h * 0.17) + "," + n(y - h * 0.76) + "M" + x + "," + (y - h * 0.55) + "L" + n(x + h * 0.17) +
    "," + n(y - h * 0.76), t || "#a58a63", h * 0.035) +
    p("M" + n(x - h * 0.42) + "," + n(y - h * 0.74) + "C" + n(x - h * 0.46) + "," + n(y - h * 0.9) + " " + n(x - h * 0.2) + "," + n(y - h * 0.98) + " " +
      n(x - h * 0.08) + "," + n(y - h * 0.94) + "C" + n(x + h * 0.06) + "," + n(y - h * 1.03) + " " + n(x + h * 0.34) + "," + n(y - h * 0.96) + " " +
      n(x + h * 0.36) + "," + n(y - h * 0.86) + "C" + n(x + h * 0.47) + "," + n(y - h * 0.82) + " " + n(x + h * 0.44) + "," + n(y - h * 0.72) + " " +
      n(x + h * 0.36) + "," + n(y - h * 0.72) + "Q" + x + "," + n(y - h * 0.66) + " " + n(x - h * 0.42) + "," + n(y - h * 0.74) + "Z", f);
}
function column(x, y, h, w, f, sh) {
  return r(x - w / 2, y - h, w, h, f) + r(x - w / 2, y - h, w * 0.3, h, sh || "#42200c", ' opacity="' + (sh ? 1 : 0.1) + '"') +
    r(x - w * 0.8, y - h - 3, w * 1.6, 5, f, ' rx="1"') + r(x - w * 0.75, y - 4, w * 1.5, 4, f, ' rx="1"') +
    s("M" + n(x + w * 0.05) + "," + n(y - h + 6) + "V" + n(y - 7) + "M" + n(x + w * 0.28) + "," + n(y - h + 6) + "V" + n(y - 7), "#42200c", 0.8, 0.14);
}
function roof(x, y, w, h, f, f2) {
  var q = "", i;
  for (i = x - w / 2 + 7; i < x + w / 2 - 4; i += 9) { q += "M" + n(i) + "," + n(y) + "L" + n(i + (x - i) * 0.12) + "," + n(y - h); }
  return p("M" + n(x - w / 2) + "," + y + "L" + n(x - w / 2 + 8) + "," + n(y - h) + "H" + n(x + w / 2 - 8) + "L" + n(x + w / 2) + "," + y + "Z", f) +
    s(q, f2, 1.4, 0.6) + r(x - w / 2 - 2, y - 1.5, w + 4, 4, f2, ' rx="1.500"');
}
function temple(x, y, k, f, f2) {
  var c = "", i;
  for (i = 0; i < 6; i++) { c += column(-30 + i * 12, 0, 34, 5, f); }
  return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + r(-42, 0, 84, 4, f2) + r(-38, -3, 76, 4, f) +
    r(-29, -34, 58, 32, "#8a6a4a", ' opacity=".28"') + c + r(-36, -43, 72, 7, f) + p("M-39,-43L0,-60L39,-43Z", f2) +
    p("M-30,-45L0,-57L30,-45Z", "#42200c", 0.08) + "</g>";
}
function bush(x, y, k, f, dots, dc) {
  var q = "", i, P = [[-14, -9], [-3, -15], [9, -11], [17, -5], [-20, -4], [2, -6]];
  if (dots) { for (i = 0; i < P.length; i++) { q += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="2.6" fill="' + dc + '"/>'; } }
  return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' +
    p("M-26,2C-34,-6 -24,-15 -17,-12C-14,-22 2,-24 6,-16C14,-22 27,-13 23,-6C31,-3 28,2 25,2Z", f) +
    p("M-26,2C-34,-6 -24,-15 -17,-12C-22,-4 -14,0 -4,2Z", "#42200c", 0.1) + q + "</g>";
}
function tuft(x, y, k, c) {
  return s("M" + (x - 4 * k) + "," + (y - 6 * k) + "L" + x + "," + y + "L" + (x + 1 * k) + "," + (y - 8 * k) + "M" + x + "," + y + "L" + (x + 6 * k) + "," +
    (y - 5 * k), c, 1.7 * k, 0.75);
}
function stones(a, c) {
  return a.map(function (q) {
    return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + n(q[2] * 0.42) + '" fill="' + c + '" opacity=".55"/>';
  }).join("");
}
function sheaf(x, y, k) {
  var q = "", i;
  for (i = -4; i <= 4; i++) {
    q += "M" + n(i * 0.8) + ",-12L" + n(i * 4.2) + "," + n(-33 + Math.abs(i) * 1.6) + "M" + n(i * 0.8) + ",-12L" + n(i * 2.6) + ",0";
  }
  return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + s(q, "#c99b3f", 3.4) + s(q, "#efcf78", 1.5) +
    r(-6, -15, 12, 5, "#a34a2a", ' rx="2"') + "</g>";
}
var SET = {
      /* a villa garden with rose bushes */
      hortus: function () {
        var c = "", i; for (i = 0; i < 7; i++) { c += column(-352 + i * 38, 160, 62, 9, "#f7ecd2"); }
        return sky("#bfdde4", "#fdf1cf", "#e9efda") + cloud(-60, 40, 0.9) + cloud(150, 28, 1.1) + cloud(320, 52, 0.8) +
          p("M-400,150Q-260,112 -120,138Q20,106 160,134Q280,108 400,136V200H-400Z", "#cbd9b9") + p("M-400,164Q-200,136 0,156Q210,134 400,158V210H-400Z", "#b7cb9c") +
          temple(56, 143, 0.55, "#efe3c6", "#e2cfa6") + cypress(118, 158, 66, "#8fac7c") + cypress(138, 160, 82, "#86a473") + cypress(214, 162, 92, "#86a473") + cypress(238, 162, 72, "#8fac7c") + pine(322, 166, 96, "#9cb782") +
          r(-372, 98, 240, 64, "#e8cfa4") + r(-372, 98, 240, 64, "#7a4a26", ' opacity=".18"') + r(-318, 116, 24, 44, "#a86b45", ' opacity=".55"') + r(-214, 116, 24, 44, "#a86b45", ' opacity=".55"') + c + r(-376, 90, 248, 9, "#f3e3bf") + roof(-252, 90, 258, 24, "#d98a62", "#c06c47") +
          ground(166, "#e9d6a6", "#d9bd82", 3) + r(-400, 160, 800, 5, "#efe0b8") + bush(-118, 170, 1.05, "#93ad68", 1, "#d8565a") + bush(-24, 168, 0.86, "#9db673", 1, "#d8565a") + bush(48, 168, 0.95, "#93ad68", 1, "#e9b3a8") + bush(172, 170, 1.1, "#8fa964", 1, "#d8565a") + bush(268, 170, 1, "#9db673", 1, "#e9b3a8") + bush(-206, 171, 0.95, "#8fa964", 1, "#d8565a") +
          stones([[-160, 214, 7], [-90, 236, 9], [20, 224, 6], [110, 240, 8], [190, 216, 7], [280, 232, 9], [-260, 230, 8]], "#c7a66a") + tuft(-196, 240, 1, "#94a45e") + tuft(202, 242, 1.1, "#94a45e") + tuft(60, 246, 0.9, "#94a45e");
      },
      /* a street in the late afternoon */
      vicus: function () {
        function house(x, w, h, f, rf, rf2, win) { var y = 168; return r(x, y - h, w, h, f) + r(x, y - h, w * 0.14, h, "#42200c", ' opacity=".07"') + roof(x + w / 2, y - h, w + 14, 17, rf, rf2) + win.map(function (q) { return r(x + q[0], y - q[1], q[2], q[3], "#8a5a3c", ' opacity=".62" rx="1.500"') + r(x + q[0] - 2, y - q[1] + q[3], q[2] + 4, 3, "#c9a26e"); }).join(""); }
        return sky("#f3c98e", "#fdeec6", "#f9dfae") + cloud(-130, 34, 1, 0.6) + cloud(120, 26, 1.2, 0.55) +
          p("M-400,140Q-210,108 -20,132Q170,102 400,134V200H-400Z", "#e6c58f") + temple(8, 134, 0.6, "#f2dfb6", "#e3c48e") + cypress(-58, 160, 74, "#b0a968") + cypress(70, 160, 60, "#b0a968") +
          house(-390, 104, 84, "#ecca93", "#cd7a50", "#b1603b", [[18, 66, 16, 20], [62, 66, 16, 20], [36, 34, 26, 34]]) + house(-272, 96, 66, "#f3dcae", "#d58a5f", "#b96c44", [[16, 50, 14, 18], [58, 38, 24, 38]]) + house(-164, 78, 92, "#e6bd87", "#c97449", "#a95b36", [[14, 76, 14, 18], [48, 76, 14, 18], [26, 36, 24, 36]]) +
          house(104, 88, 78, "#f3dcae", "#d58a5f", "#b96c44", [[14, 62, 15, 19], [56, 62, 15, 19], [32, 34, 24, 34]]) + house(206, 98, 98, "#ecca93", "#c97449", "#a95b36", [[16, 80, 16, 20], [62, 80, 16, 20], [36, 38, 26, 38]]) + house(318, 90, 70, "#f3dcae", "#cd7a50", "#b1603b", [[18, 52, 16, 20], [54, 36, 24, 36]]) +
          ground(166, "#e5c793", "#cfa66b", 1) + s("M-400,186Q-300,183 -210,186T-20,186T180,186T400,185M-400,210Q-280,206 -160,210T100,210T400,208M-400,236Q-240,232 -90,236T220,236T400,235M-340,166L-352,186M-262,166L-270,186M-180,166L-186,186M-100,166L-104,186M-26,166L-26,186M50,166L54,186M130,166L136,186M214,166L222,186M300,166L312,186M-300,186L-312,210M-196,186L-206,210M-90,186L-96,210M10,186L12,210M110,186L118,210M210,186L224,210M-240,210L-254,236M-120,210L-128,236M0,210V236M126,210L136,236M250,210L266,236", "#b48a52", 1.5, 0.45);
      },
      /* plowed land and a farmhouse; o.dry: brown and thirsty */
      ager: function (o) {
        o = o || {};
        var a = o.dry ? ["#d9b982", "#c79a5c", "#e6cc98", "#b98a4e"] : ["#c9b46a", "#b48a4a", "#dcc77c", "#a87c40"], q = "", i;
        for (i = -9; i <= 9; i++) { q += "M" + (i * 26) + ",168Q" + (i * 40) + ",205 " + (i * 62) + ",252"; }
        return sky(o.sky ? o.sky[0] : o.dry ? "#f2dcae" : "#bfe0e8", o.sky ? o.sky[1] : "#fdf0cd", o.sky ? o.sky[2] : o.dry ? "#fae7bd" : "#e6efdc") + (o.noCloud ? "" : cloud(-110, 38, 0.95) + cloud(96, 28, 1.15) + cloud(290, 48, 0.9)) +
          p("M-400,146Q-240,104 -70,136Q90,100 240,132Q330,116 400,130V200H-400Z", o.dry ? "#dfcb97" : "#c6d6b4") + p("M-400,160Q-220,134 -30,152Q180,130 400,154V210H-400Z", o.dry ? "#d3bb80" : "#b1c795") +
          r(-300, 116, 78, 48, "#f3e1b8") + r(-300, 116, 12, 48, "#42200c", ' opacity=".07"') + roof(-261, 117, 94, 22, "#d58a5f", "#b96c44") + r(-272, 136, 18, 28, "#9a6a45", ' opacity=".7" rx="1.500"') + r(-244, 130, 12, 12, "#9a6a45", ' opacity=".7" rx="1"') + pine(-196, 164, 84, o.dry ? "#b4b06c" : "#9ab57f") + cypress(-324, 164, 80, o.dry ? "#a8a565" : "#86a473") +
          cypress(196, 160, 62, o.dry ? "#a8a565" : "#8fac7c") + cypress(214, 160, 76, o.dry ? "#a8a565" : "#86a473") + pine(300, 162, 88, o.dry ? "#b4b06c" : "#9ab57f") +
          ground(166, a[0], a[1], 2) + s(q, a[3], 7, 0.26) + s(q.replace(/M(-?\d+)/g, function (m, v) { return "M" + (+v + 7); }), a[2], 3, 0.5) + r(-400, 163, 800, 5, o.dry ? "#c9b074" : "#a9bd80");
      },
      /* the portico of a school */
      ludus: function () {
        var c = "", i, w = ""; for (i = -4; i <= 4; i++) { if (Math.abs(i) > 1) { c += column(i * 86, 178, 176, 20, "#f6ead0"); } }
        for (i = -7; i <= 7; i++) { w += "M" + (i * 56) + ",166L" + (i * 92) + ",252"; }
        return r(-400, -10, 800, 190, "#f1dcb2") + r(-400, 118, 800, 52, "#b9503a") + r(-400, 114, 800, 5, "#e2a93c") + r(-400, 166, 800, 4, "#7b2f22", ' opacity=".5"') + s("M-400,124H400M-400,162H400", "#8b3526", 1.4, 0.6) +
          '<g opacity=".95">' + r(-74, 22, 148, 76, "#fbf3dc", ' rx="3"') + r(-70, 26, 140, 68, "#cfe0dc", ' rx="2"') + p("M-70,78Q-40,58 -10,72Q20,54 70,74V94H-70Z", "#b7cb9c") + temple(8, 78, 0.5, "#f3e7cb", "#dcc79b") + cypress(-34, 84, 30, "#86a473") + cypress(48, 84, 26, "#86a473") + '<rect x="-74" y="22" width="148" height="76" rx="3" fill="none" stroke="#b9503a" stroke-width="3"/></g>' +
          ground(168, "#e8d2a4", "#cdaa70", 0) + s(w + "M-400,186H400M-400,210H400M-400,238H400", "#b08a55", 1.3, 0.4) + c + r(-400, -10, 800, 14, "#f3e3bf") + r(-400, 4, 800, 4, "#d5b67c");
      },
      /* open country with a road and a milestone */
      via: function (o) {
        o = o || {};
        return sky("#b9dbe4", "#fdf2d2", "#e8efda") + cloud(-150, 34, 1) + cloud(40, 46, 0.8) + cloud(210, 26, 1.15) +
          p("M-400,142Q-250,100 -110,134Q40,96 190,130Q300,106 400,126V200H-400Z", "#cddab9") + p("M-400,158Q-180,128 20,150Q220,126 400,150V210H-400Z", "#b9cd9d") +
          (o.city ? '<g opacity=".9">' + r(150, 116, 90, 26, "#ead9b0") + s("M150,116V110H158V116M166,116V110H174V116M182,116V110H190V116M198,116V110H206V116M214,116V110H222V116M230,116V110H238V116", "#ead9b0", 3) + temple(196, 116, 0.45, "#f3e7cb", "#dcc79b") + "</g>" : temple(-214, 140, 0.58, "#efe3c6", "#e2cfa6")) +
          pine(-286, 164, 92, "#9cb782") + pine(-150, 158, 66, "#a6bf8c") + cypress(292, 160, 78, "#8fac7c") + cypress(310, 160, 62, "#86a473") + cypress(118, 156, 50, "#93ae80") +
          ground(164, "#b9cb84", "#93ab5e", 3) + p("M-400,183Q0,175 400,183V213Q0,208 -400,213Z", "#ecd9a8") + p("M-400,183Q0,175 400,183V186Q0,178 -400,186Z", "#c9ab6c", 0.6) + p("M-400,210Q0,205 400,210V213Q0,208 -400,213Z", "#c9ab6c", 0.5) +
          stones([[-300, 199, 9], [-190, 194, 7], [-120, 203, 8], [-40, 193, 6], [36, 202, 8], [120, 194, 7], [196, 203, 8], [280, 196, 9]], "#cdb27a") + tuft(-250, 236, 1.1, "#6f8a45") + tuft(-70, 240, 1, "#6f8a45") + tuft(92, 238, 1.1, "#6f8a45") + tuft(236, 242, 1, "#6f8a45") + tuft(-168, 176, 0.7, "#7f9a52") + tuft(64, 172, 0.7, "#7f9a52");
      },
      /* a harbor: the quay in front, the sea behind; the ship and the watchtower are the scene's own */
      portus: function () {
        var q = "", i; for (i = 0; i < 16; i++) { q += "M" + (-390 + i * 52) + "," + (140 + (i * 7) % 26) + "q8,-4 16,0"; }
        return sky("#aed6e4", "#fdf0cd", "#e3eedd") + cloud(-40, 36, 0.9) + cloud(170, 26, 1.1) + cloud(-300, 40, 1) + p("M-400,124Q-320,96 -230,116Q-160,104 -110,124ZM170,124Q250,92 330,112Q370,104 400,112V126H170Z", "#bccfb8") +
          "<defs>" + grad("sea" + (++uid), "#9fcfd8", "#5fa3b8") + "</defs>" + r(-400, 122, 800, 90, "url(#sea" + uid + ")") + s(q, "#e9f6f4", 1.8, 0.7);
      }
    };
root.Acts.Sets = { SET: SET, p: p, s: s, r: r, column: column, roof: roof, temple: temple, cypress: cypress, pine: pine, bush: bush, tuft: tuft, sheaf: sheaf,
  cloud: cloud, sky: sky, ground: ground, stones: stones, grad: grad };
})(window);
