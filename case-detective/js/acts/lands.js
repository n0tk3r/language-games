/* Three more backgrounds: the forum, a quay by the sea, the open sea. */
(function (root) {
"use strict";
var B = root.Acts && root.Acts.Sets; if (!B) { return; }
var p = B.p, s = B.s, r = B.r, uid = 0;
B.SET.forum = function () {
  var q = "", i;
  for (i = -7; i <= 7; i++) { q += "M" + (i * 58) + ",170L" + (i * 96) + ",252"; }
  return B.sky("#c4e0e4", "#fdf1cf", "#eff0da") + B.cloud(-140, 30, 1) + B.cloud(120, 22, 1.1) + B.cloud(300, 44, 0.8) +
    p("M-400,146Q-240,112 -80,134Q90,106 240,130Q330,112 400,126V200H-400Z", "#d3dbb6") +
    '<g opacity=".92">' + B.temple(-214, 164, 1.25, "#efe3c6", "#dcc79b") + B.temple(214, 164, 1.25, "#efe3c6", "#dcc79b") +
      B.temple(0, 150, 0.7, "#f3e7cb", "#e2cfa6") + "</g>" + B.cypress(-116, 166, 78, "#8fac7c") + B.cypress(118, 166, 78, "#8fac7c") +
      B.cypress(-304, 166, 90, "#86a473") + B.cypress(306, 166, 90, "#86a473") +
    B.ground(166, "#efdcae", "#d6b67c", 0) + s(q + "M-400,184H400M-400,208H400M-400,236H400", "#b89662", 1.3, 0.4);
};
B.SET.quay = function () {
  var q = "", i;
  for (i = -7; i <= 7; i++) { q += "M" + (i * 60) + ",182L" + (i * 88) + ",252"; }
  return B.SET.portus() + r(-400, 170, 800, 90, "#d9bf8c") + r(-400, 168, 800, 6, "#efdcae") + s(q + "M-400,196H400M-400,222H400", "#a8854f", 1.4, 0.45) +
    [-190, 186].map(function (x) {
    return r(x - 7, 150, 14, 22, "#8a5a30", ' rx="3"') + r(x - 9, 147, 18, 6, "#a8713c", ' rx="2"');
  }).join("");
};
B.SET.mare = function () {
  var q = "", i, id = "ma" + (++uid);
  for (i = 0; i < 26; i++) { q += "M" + (-396 + (i * 97) % 790) + "," + (150 + (i * 13) % 92) + "q9,-5 18,0q9,5 18,0"; }
  return B.sky("#aed6e4", "#fdf0cd", "#e3eedd") + B.cloud(-120, 34, 1.1) + B.cloud(90, 24, 1) + B.cloud(250, 46, 0.9) +
    p("M-400,134Q-330,108 -250,124Q-190,116 -150,134ZM210,134Q280,104 350,120L400,116V134Z", "#bccfb8") + "<defs>" + B.grad(id, "#9fcfd8", "#4f93aa") +
    "</defs>" + r(-400, 132, 800, 130, "url(#" + id + ")") + s(q, "#e9f6f4", 2, 0.6);
};
})(window);
