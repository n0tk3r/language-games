/* The scenes, second half */
(function (root) {
"use strict";
if (!root.Acts || !root.Acts.ScH) { return; }
var K = root.Acts.Cast, G = root.Acts.Stg, B = root.Acts.Sets, H = root.Acts.ScH, el = K.el, grp = K.grp, n = K.n, k = G.k, u = G.u, mix = G.mix,
  E = G.E, C = K.C, GY = G.GY, AD = H.AD, CH = H.CH, PY = H.PY, plate = H.plate, hop = H.hop, local = H.local, mix2 = H.mix2;
var SC = root.Acts.list;

/* words that only one of the two sentences has: the entry and the meaning for a tap on them */
var FIELD = ["ager", "field, farm"], WATER = ["aqua", "water"], SAVE = ["servō", "saves"], SON = ["fīlius", "son"], COME = ["veniō", "comes"];
/* ---------- chapter 14: the ablative as a tool, the ablative as company */
/* a plant that hangs its head at g = 0 and stands up at g = 1 */
function Plant(par, x, y, s) {
  this.x = x;
  this.y = y;
  this.s = s;
  this.g = grp(par);
  this.st = [];
  for (var i = 0; i < 5; i++) {
    this.st.push([el("path", { fill: "none", stroke: C.LINE, "stroke-width": 5, "stroke-linecap": "round" }, this.g),
      el("path", { fill: "none", "stroke-width": 2.6, "stroke-linecap": "round" }, this.g),
      el("ellipse", { rx: 6.4, ry: 3.7, stroke: C.LINE, "stroke-width": 1.5 }, this.g)]);
  }
}
function hex(a, b, x) {
  var r = "#", i, p, q;
  for (i = 1; i < 7; i += 2) {
    p = parseInt(a.substr(i, 2), 16);
    q = parseInt(b.substr(i, 2), 16);
    r += ("0" + Math.round(p + (q - p) * x).toString(16)).slice(-2);
  }
  return r;
}
Plant.prototype.at = function (g, sw) {
  var me = this, gg = Math.max(0, Math.min(1, g));
  this.g.setAttribute("transform", "translate(" + n(this.x) + " " + n(this.y) + ") scale(" + n(this.s) + ")");
  this.st.forEach(function (o, i) {
    var a = (i - 2), up = -34 + Math.abs(a) * 7, ex = mix(a * 9 + (a >= 0 ? 7 : -7), a * 7.5 + sw * 2, g), ey = mix(-7 - Math.abs(a), up, g),
      cx = mix(a * 5, a * 2, g), cy = mix(-26 + Math.abs(a) * 3, up * 0.55, g), d = "M0,0Q" + n(cx) + "," + n(cy) + " " + n(ex) + "," + n(ey),
      an = mix(a >= 0 ? 78 : 102, -90 + a * 24, g), leafc = a % 2 ? 1 : 0;
    o[0].setAttribute("d", d);
    o[1].setAttribute("d", d);
    o[1].setAttribute("stroke", hex("#b99a55", "#5d9a3c", gg));
    o[2].setAttribute("fill", leafc ? hex("#cfae68", "#7fb84e", gg) : hex("#d8b46a", "#ffd24f", gg));
    o[2].setAttribute("transform", "translate(" + n(ex) + " " + n(ey) + ") rotate(" + n(an) + ")");
  });
};
SC.push({
  id: "aqua", ch: 14, T: [7.4, 5.6], name: "With what? With whom?",
  v: [
    { la: "Agricola agrōs aquā servat", sw: "aqu<b>ā</b>", idea: "Water is his tool, so <i>aquā</i> stands alone.", en: "The farmer saves the fields with water.", cue: [1.7, 0.5, 2.5, 0.15], act: 4.7,
      w: [["Agricola", "nom", "", 0], ["agrōs", "acc", "", FIELD], ["aquā", "means", "", WATER], ["servat", "verb", "", SAVE]] },
    { la: "Agricola cum fīliō venit", sw: "cum fīli<b>ō</b>", idea: "His son is no tool. He comes along, so he gets <i>cum</i>.", en: "The farmer comes with his son.", cue: [1.2, 2.1, 0.15], act: 2.8,
      w: [["Agricola", "nom", "", 0], ["cum fīliō", "accomp", "", SON], ["venit", "verb", "", COME]] }
  ],
  build: function (c, v){
  var i;
  c.bg.innerHTML = B.SET.ager({ dry: !v });
  if (!v) {
    c.sun = grp(c.bg, '<g data-r="1">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) {
      return '<path d="M-3.500,-24L0,-35L3.500,-24Z" fill="#f3b23c" transform="rotate(' + q * 45 + ')"/>';
    }).join("") + '</g><circle r="19" fill="#ffd75e" stroke="#e59a2a" stroke-width="2.500"/>');
    c.cp = el("clipPath", { id: "wet" + (H.uid = (H.uid || 0) + 1) }, c.bg);
    c.cr = el("ellipse", { cx: 112, cy: 240, rx: 1, ry: 1 }, c.cp);
    c.fresh = grp(c.bg, '<path d="M-400,170Q0,160 400,170V260H-400Z" fill="#8fa84e"/><path d="M-400,196Q0,186 400,196V260H-400Z" fill="#7f9a45"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (q) {
      return B.tuft(-300 + q * 56, 182 + (q * 7) % 9, 0.8, "#6b8a3a") + B.tuft(-270 + q * 56, 236 + (q * 5) % 8, 1.1, "#5f7d34");
    }).join(""));
    c.fresh.setAttribute("clip-path", "url(#wet" + H.uid + ")");
    c.bg.appendChild(c.sun);
    c.ch0 = el("path", { d: "M-8,208H232M14,208L42,176H232", fill: "none", stroke: "#8a5f30", "stroke-width": 12, "stroke-linecap": "round" }, c.back);
    c.wat = el("path", { d: "M-8,208H232", fill: "none", stroke: "#6fb8d6", "stroke-width": 7.5, "stroke-linecap": "round", "stroke-dasharray": "0 400" },
      c.back);
    c.watb = el("path", { d: "M14,208L42,176H232", fill: "none", stroke: "#6fb8d6", "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": "0 400" },
      c.back);
    c.wat2 = el("path", { d: "M-4,206.500H228M46,175H228", fill: "none", stroke: "#d8f1f8", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-dasharray":
      "14 18" }, c.back);
    c.pl = [];
    for (i = 0; i < 5; i++) { c.pl.push(new Plant(c.back, 62 + i * 35, 172, 0.95)); }
    for (i = 0; i < 5; i++) { c.pl.push(new Plant(c.fig, 40 + i * 40, 201 - (i % 2) * 2, 1.2)); }
    c.a = new K.Figure("agricola", c.fig);
    c.bk = new K.Thing("situla", c.front);
    c.full = c.bk.root.querySelector("ellipse");
    c.pour0 = el("path", { fill: "none", stroke: "#2f7f9d", "stroke-width": 10, "stroke-linecap": "round" }, c.front);
    c.pour = el("path", { fill: "none", stroke: "#8fd0e6", "stroke-width": 6.4, "stroke-linecap": "round" }, c.front);
    c.front.appendChild(c.bk.root);
    c.drop = [];
    for (i = 0; i < 6; i++) {
      c.drop.push(el("path", { d: "M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z", fill: "#8fd0e6", stroke: "#2f7f9d", "stroke-width": 1.2 }, c.front));
    }
    c.ta = plate(c, "Agricola", "nom");
    c.tg = plate(c, "agrōs", "acc");
    c.tq = plate(c, "aqu<b>ā</b>", "abl", { string: 12, px: 17 });
    c.vb = new G.Verb(c.top, "servat");
    c.sp = new G.Burst(c.fx, "spark", 8, 84);
  } else {
    c.a = new K.Figure("agricola", c.fig);
    c.b = new K.Figure("puer", c.fig);
    c.dust = new G.Dust(c.back, 4, "#f0dcae");
    c.ta = plate(c, "Agricola", "nom");
    c.tb = plate(c, "cum fīli<b>ō</b>", "abl");
    c.vb = new G.Verb(c.top, "venit");
  }
},
frame: function (c, t, L, tt){
  var p, q, h, w, x, i, s;
  if (c.v) {
    x = k(t, [[0.1, -c.stg.W / 2 - 40], [3.7, 34, E.lin]]);
    w = 1 - u(t, 3.5, 3.8);
    s = x + c.stg.W / 2 + 40;
    p = { x: x, y: GY, s: AD, f: 1, look: [0.8, 0.1], mouth: "smile", n: null };
    q = { x: x - 66, y: GY, s: 1.04, f: 1, look: [0.6, -0.3], mouth: "open", eyes: t > 4 ? "happy" : "open" };
    h = [x - 39, GY - 46 + 3 * Math.sin(s / 11) * w];
    delete p.n;
    p.n = local(p, h[0], h[1]);
    p.nb = -1;
    q.F = local(q, h[0], h[1]);
    q.fb = 1;
    var hi = u(t, 3.75, 4.15) * (1 - u(t, 5.3, 5.7));
    p.F = mix2([14 + 11 * w * Math.sin(s / 9), -24], [20 + 3 * Math.sin(L * 7), -62], hi);
    if (t > 3.95) { p.mouth = "open"; }
    q.n = mix2([-15 - 9 * w * Math.sin(s / 7), -26], [-19 - 3 * Math.sin(L * 7.4), -60], hi);
    if (hi > 0) { q.nb = -1; }
    q.sky = w * Math.abs(Math.sin(s / 13)) * 3.5 + hop(t, 4, 9);
    q.y -= q.sky;
    G.alive(p, L, 0.5);
    G.alive(q, L, 1.9);
    G.walk(p, s, w, AD);
    G.walk(q, s * 1.02 + 6, w, 0.92);
    c.a.pose(p);
    c.b.pose(q);
    c.dust.at(L, x - 26, GY + 1, -1, w * 0.45);
    i = -c.stg.W / 2 + 5;
    c.ta.at(Math.max(i + c.ta.w / 2 + (t > 1.7 ? 0 : 0), x + 14), PY, G.pop(t, 1.2));
    c.tb.at(Math.max(i + c.tb.w / 2, x - 78), PY, G.pop(t, 2.1));
    c.vb.at(x - 72, 40, G.pop(t, 2.8));
    return;
  }
  x = k(t, [[0.15, -c.stg.W / 2 - 60], [2.75, -62]]);
  w = u(t, 0.15, 0.4) * (1 - u(t, 2.45, 2.8));
  s = x + c.stg.W / 2 + 60;
  var pr = u(t, 3.1, 3.7) * (1 - u(t, 5.3, 5.8)), fl = u(t, 3.55, 5.0, E.lin), good = u(t, 4.1, 5.6);
  p = { x: x, y: GY, s: AD, f: 1, look: [0.6, t < 3 ? 0 : 0.7], brow: -12 * (1 - u(t, 4.4, 4.8)), browY: t < 4.4 ? 1 : 0, mouth: t < 3 ? "frown" : t < 4.6 ?
    "flat" : "open", eyes: t > 5.6 ? "happy" : "open", lean: 9 * pr };
  p.F = k(t, [[2.9, [17, -26]], [3.5, [27, -48]], [5.4, [27, -48]], [6, [17, -28]]]);
  p.n = k(t, [[2.95, [-16, -23]], [3.5, [17, -34]], [5.4, [17, -34]], [6, [-16, -23]]]);
  p.n = mix2(p.n, [-18 - 2 * Math.sin(L * 7), -60], u(t, 6.05, 6.45));
  if (t > 6) { p.nb = -1; }
  G.alive(p, L, 0.6);
  i = p.F;
  G.walk(p, s, w, AD);
  p.F = i;
  if (t > 5.7) { p.sky = hop(t, 5.8, 10); p.y -= p.sky; }
  c.a.pose(p);
  h = c.a.handF();
  c.bk.at(h[0], h[1], 74 * pr + 4 * Math.sin(s / 8) * w, 1.12);
  var bx = h[0] + 9 * pr, by = h[1] + 16 - 7 * pr, d = "M" + n(bx) + "," + n(by) + "Q" + n(bx + 24) + "," + n(by + 1) + " " + n(bx + 32) + ",206";
  c.pour.setAttribute("d", d);
  c.pour0.setAttribute("d", d);
  i = 74;
  s = u(t, 3.5, 3.75, E.lin);
  w = u(t, 5.3, 5.5, E.lin);
  c.full.setAttribute("fill", w > 0 ? "#6b4526" : "#8cc3d6");
  c.full.nextSibling.style.display = w > 0 ? "none" : "";
  d = n(0) + " " + n(w * 110) + " " + n((s - w) * 110) + " 300";
  c.pour.setAttribute("stroke-dasharray", d);
  c.pour0.setAttribute("stroke-dasharray", d);
  c.pour.style.display = c.pour0.style.display = s > 0 && w < 1 ? "" : "none";
  c.wat.setAttribute("stroke-dasharray", n(241 * fl) + " 400");
  c.wat.style.display = c.watb.style.display = fl > 0 ? "" : "none";
  c.watb.setAttribute("stroke-dasharray", n(236 * Math.max(0, (fl - 0.08) / 0.92)) + " 400");
  c.wat2.style.display = fl > 0.98 ? "" : "none";
  c.wat2.setAttribute("stroke-dashoffset", n(-L * 16));
  c.drop.forEach(function (e, j) {
    var v = (L * 1.8 + j / 6) % 1;
    e.setAttribute("transform", "translate(" + n(bx + 32 + (j - 2.5) * 9 * v * 1.4) + " " + n(203 - 46 * v * (1 - v) * (1 + (j % 3) * 0.3)) + ")");
    e.setAttribute("opacity", n(s > 0.9 && w < 0.2 ? 1 - v * 0.6 : 0));
  });
  c.pl.forEach(function (o, j) {
    j = j < 5 ? j + 0.6 : j - 5;
    var a = 3.9 + j * 0.24;
    o.at(t < a ? 0.02 + 0.02 * Math.sin(L * 1.5 + j) : E.back(u(t, a, a + 0.8, E.lin)), Math.sin(L * 1.8 + j));
  });
  i = u(t, 3.9, 6.2, E.out);
  c.cr.setAttribute("rx", n(1 + 560 * i));
  c.cr.setAttribute("ry", n(1 + 110 * i));
  c.sun.setAttribute("transform", "translate(150 44) scale(" + n(1.25 - 0.3 * good) + ")");
  c.sun.firstChild.setAttribute("transform", "rotate(" + n(L * 14) + ")");
  c.tg.at(122, PY + 9, G.pop(t, 0.5));
  c.ta.at(Math.max(-c.stg.W / 2 + c.ta.w / 2 + 5, x - 48), PY + 5, G.pop(t, 1.7));
  i = u(t, 3.6, 4.3);
  c.tq.at(mix(h[0] + 13, 22, i), mix(h[1] + 57, 228, i), G.pop(t, 2.5), 1, 3 * Math.sin(L * 2) * (1 - i));
  c.vb.at(60, 33, G.pop(t, 4.7));
  c.sp.at(t, 4.9, 122, 150);
}
});

/* ---------- chapter 18: the same deed, told from the other side */
SC.push({
  id: "laud", ch: 18, T: 6.6, name: "Active or passive",
  v: [
    { sw: "lauda<b>t</b>", idea: "The light is on the one who does it: active.", en: "The teacher praises the boy.", cue: [0.6, 2.9, 0.15], act: 2.1,
      w: [["Magister", "nom", "", 2], ["puerum", "acc", "", 0], ["laudat", "verb", "active", 3]] },
    { la: "Puer ā magistrō laudātur", sw: "laudā<b>tur</b>", first: "The light is on the one who gets the praise: passive.", idea: "Same deed, but the light is on the one who gets it: passive.", cue: [0.6, 1.7, 1.7, 0.15], act: 2.1 }
  ],
  build: function (c, v){
  c.bg.innerHTML = B.SET.ludus();
  c.dark = el("rect", { x: -400, y: -10, width: 800, height: 280, fill: "#2a1420", opacity: 0 }, c.back);
  c.cone = grp(c.back, '<path d="M-16,-12H16L62,190Q0,212 -62,190Z" fill="#fff3b8" opacity=".62"/><ellipse cx="0" cy="193" rx="62" ry="14" fill="#fff3b8" opacity=".85"/>');
  c.a = new K.Figure("magister", c.fig);
  c.b = new K.Figure("puer", c.fig);
  c.arr0 = el("path", { fill: "none", stroke: C.LINE, "stroke-width": 9, "stroke-linecap": "round" }, c.fx);
  c.arr = el("path", { fill: "none", stroke: "#f3c659", "stroke-width": 5, "stroke-linecap": "round" }, c.fx);
  c.hd = el("path", { d: "M-11,-9L6,0L-11,9L-7,0Z", fill: "#f3c659", stroke: C.LINE, "stroke-width": 2.2, "stroke-linejoin": "round" }, c.fx);
  c.ta = plate(c, v ? "ā magistrō" : "Magister", v ? "abl" : "nom");
  c.tb = plate(c, v ? "Puer" : "puer<b>um</b>", v ? "nom" : "acc");
  c.vb = new G.Verb(c.top, v ? "laudā<b>tur</b>" : "lauda<b>t</b>");
  c.st = new G.Burst(c.fx, "spark", 9, 50);
  c.say = grp(c.front);
  el("path", { d: "M-24,-15H24Q34,-15 34,-5V5Q34,15 24,15H-14L-35,23L-27,12Q-34,9 -34,4V-5Q-34,-15 -24,-15Z", fill: "#fffdf4", stroke: C.LINE, "stroke-width":
    2.4, "stroke-linejoin": "round" }, c.say);
  el("text", { x: 0, y: 6, "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#2b1d14", "font-family": G.SERIF },
    c.say).textContent = "Bene!";
},
frame: function (c, t, L, tt){
  var v = c.v, ax = -84, bx = 84, sx = v ? bx : ax, p, q, on = u(t, 0.4, 1), h, f = u(t, 2.35, 3.05, E.lin), hx, hy, d, a, sB = CH,
    clap = t > 3.4 ? Math.abs(Math.sin(tt * 8)) : 0;
  c.dark.setAttribute("opacity", n(0.34 * on));
  c.cone.setAttribute("transform", "translate(" + sx + " 0) scale(" + n(0.6 + 0.4 * on) + " 1)");
  c.cone.setAttribute("opacity", n(on * (0.92 + 0.08 * Math.sin(L * 2))));
  p = { x: ax, y: GY, s: AD, f: 1, look: [0.9, 0.2], mouth: t < 1.3 ? "smile" : "open", browY: k(t, [[1.3, 0], [1.6, 3.5]]), lean:
    k(t, [[1.6, 0], [2.1, -5], [2.4, 9], [3.3, 3]]), eyes: t > 3.4 ? "happy" : "open" };
  p.F = k(t, [[0.8, [16, -30]], [1.5, [16, -30]], [2.1, [24, -46]], [2.4, [32, -58]], [3.1, [26, -52]], [3.4, [20 , -46]]]);
  d = u(t, 3.2, 3.6);
  p.F = mix2(p.F, [20 + clap * 4.5, -47 - clap * 1.5], d);
  p.n = mix2([-15, -26], [15 - clap * 4, -43], d);
  G.alive(p, L, 0.3);
  c.a.pose(p);
  q = { x: bx, y: GY, s: sB, f: -1, look: [0.9, -0.3], mouth: t < 2.2 ? "flat" : t < 3.05 ? "o" : "open", eyes: t < 2.2 ? "open" : t < 3.1 ? "wide" : "happy",
    browY: k(t, [[2.1, 0], [2.3, 4], [3.2, 2]]), blush: k(t, [[2.9, 0.42], [3.3, 1]]), n: [-15, -24], F: [15, -24], sky: hop(t, 3.1, 11) + hop(t, 3.75, 7) };
  q.y -= q.sky;
  if (t > 3.05) {
    d = u(t, 3.05, 3.3);
    q.n = mix2([-15, -24], [-21, -62], d * (1 - u(t, 4.4, 4.8)));
    q.F = mix2([15, -24], [20, -62], d * (1 - u(t, 4.4, 4.8)));
    q.nb = -1;
  }
  G.alive(q, L, 1.4);
  c.b.pose(q);
  d = u(t, 2.1, 2.9);
  a = "M" + (ax + 34) + ",62Q" + 0 + ",-4 " + (bx - 30) + ",58";
  c.arr.setAttribute("d", a);
  c.arr0.setAttribute("d", a);
  a = n(d * 168) + " 400";
  c.arr.setAttribute("stroke-dasharray", a);
  c.arr0.setAttribute("stroke-dasharray", a);
  c.arr.style.display = c.arr0.style.display = d > 0 ? "" : "none";
  c.hd.style.display = d > 0.02 ? "" : "none";
  a = mix(ax + 34, bx - 30, 1);
  hx = (1 - d) * (1 - d) * (ax + 34) + d * d * (bx - 30);
  hy = (1 - d) * (1 - d) * 62 + 2 * d * (1 - d) * -4 + d * d * 58;
  c.hd.setAttribute("transform", "translate(" + n(hx) + " " + n(hy) + ") rotate(" +
    n(Math.atan2(2 * (1 - d) * (-4 - 62) + 2 * d * (58 + 4), 2 * (1 - d) * (-ax - 34) + 2 * d * (bx - 30)) * 57.3) + ") scale(1.150)");
  c.st.at(t, 3.05, bx, GY - 84);     /* the praise goes over from the one to the other */
  c.say.setAttribute("transform", "translate(" + n(k(t, [[1.7, ax + 66], [3.0, 8, E.io]])) + " " + n(k(t, [[1.7, 116], [3.0, 112]]) + 1.2 * Math.sin(L * 2)) +
    ") scale(" + n(Math.max(0.001, G.pop(t, 1.35, [3.0]) * mix(0.9, 1.12, u(t, 1.7, 3)))) + ")");
  c.vb.at(0, 27, G.pop(t, 2.1, [3.05]));
  c.ta.at(ax, PY, G.pop(t, v ? 1.7 : 0.6));
  c.tb.at(bx, PY, G.pop(t, v ? 0.6 : 2.9));
}
});

/* ---------- chapter 23: whose participle? */
SC.push({
  id: "curr", ch: 23, T: 5.4, name: "Who is running?",
  v: [
    { la: "Puer puellam currentem videt", sw: "curr<b>entem</b>", idea: "<i>Currentem</i> belongs to <i>puellam</i>, so she is running.", cue: [0.5, 1.5, 2.2, 0.15], act: 3.4 },
    { sw: "curr<b>ēns</b>", idea: "<i>Currēns</i> belongs to <i>puer</i>, so now he is running.", en: "The boy sees the girl as he runs.", cue: [0.5, 2.6, 1.3, 0.15], act: 3.4,
      w: [["Puer", "nom", "", 0], ["puellam", "acc", "", 1], ["currēns", "nom", "describes Puer", 2], ["videt", "verb", "", 3]] }
  ],
  build: function (c, v){
  c.bg.innerHTML = B.SET.via();
  c.a = new K.Figure("puer", c.fig);
  c.b = new K.Figure("puella", c.fig);
  c.dust = new G.Dust(c.back, 6);
  c.sp = [];
  for (var i = 0; i < 3; i++) { c.sp.push(el("path", { fill: "none", stroke: "#fffaf0", "stroke-width": 3.4, "stroke-linecap": "round" }, c.back)); }
  c.ray0 = el("path", { fill: "none", stroke: C.LINE, "stroke-width": 6.4, "stroke-linecap": "round", "stroke-dasharray": "0.1 11" }, c.fx);
  c.ray = el("path", { fill: "none", stroke: C.GOLD, "stroke-width": 3.6, "stroke-linecap": "round", "stroke-dasharray": "0.1 11" }, c.fx);
  c.tip = el("path", { d: "M-8,-8L7,0L-8,8L-4.500,0Z", fill: C.GOLD, stroke: C.LINE, "stroke-width": 2, "stroke-linejoin": "round" }, c.fx);
  c.ta = plate(c, "Puer", "nom");
  c.tc = v ? plate(c, "curr<b>ēns</b>", "nom") : null;
  c.tb = plate(c, v ? "puellam" : "puellam curr<b>entem</b>", "acc");
  c.vb = new G.Verb(c.top, "videt");
},
frame: function (c, t, L, tt){
  /* to and fro: the runner keeps running, the other one stands */
  var v = c.v, run = v ? c.a : c.b, st = v ? c.b : c.a, W = c.stg.W / 2, x0, x1, per = 2.05, t0 = 1.55, x, f = v ? 1 : -1, m, q, p, i, y = GY + 3,
    sx = v ? 128 : -148, e, g, o, wob;
  x0 = v ? -W - 50 : W + 50;
  x1 = v ? 16 : -30;
  var far = v ? -150 : 146;
  if (tt < t0) {
    x = mix(x0, x1, u(tt, 0.35, t0, E.sine));
  } else {
    m = (tt - t0) % 4.1;
    i = m < 1.6 ? 0 : 1;
    g = i ? (m - 1.6) / 2.5 : m / 1.6;
    m = E.sine(g);
    x = i ? mix(far, x1, m) : mix(x1, far, m);
    e = i ? 1 : -1;
    f = f * e * (g < 0.03 ? mix(-1, 1, 0.5 + g / 0.06) : g > 0.97 ? mix(-1, 1, 0.5 + (1 - g) / 0.06) : 1);
  }
  if (Math.abs(f) < 0.5) { f = f < 0 ? -0.5 : 0.5; }
  q = { x: x, y: y, s: CH, f: f, look: [0.5, 0], mouth: "open", eyes: "open" };
  if (v) { q.look = [0.95, 0]; q.turn = 3; } else { q.eyes = tt > 3 && (tt - t0) % 4.1 > 1.6 ? "happy" : "open"; }
  G.run(q, tt * 13.5, 1);
  run.pose(q);
  p = { x: sx, y: y, s: CH, f: v ? -1 : 1, mouth: "smile", look: [Math.min(1, Math.abs(x - sx) / 90), 0], turn: 2, n: [-15, -24], F: [15.5, -24] };
  if (!v) {
    p.F = mix2(p.F, [21, -59 - 1.5 * Math.sin(L * 8)], u(t, 3.2, 3.6));
    p.mouth = t > 3.4 ? "open" : "o";
    p.browY = k(t, [[1.1, 0], [1.4, 3], [4, 1]]);
    p.turn = k(Math.min(Math.abs(x - sx), 200), [[60, 0], [200, 3]]);
  } else {
    p.f = 1;
    p.look = [0.7, -0.6];
    p.turn = 2;
    p.n = [-15, -24];
    p.F = [20, -52];
    p.head = -4 + 3 * Math.sin(L * 1.4);
  }
  G.alive(p, L, 0.9);
  st.pose(p);
  c.dust.at(L, x - f * 18, y + 1, -f, 0.9);
  for (i = 0; i < 3; i++) {
    wob = 8 * Math.sin(L * 20 + i * 2);
    c.sp[i].setAttribute("d", "M" + n(x - f * (40 + i * 5)) + "," + (y - 78 + i * 25) + "h" + n(-f * (20 + wob + i * 4)));
  }
  e = c.a.world([12, -71]);
  g = c.b.world([0, -70]);
  o = u(t, 3.4, 3.8);
  var dir = g[0] > e[0] ? 1 : -1, a0 = e[0] + dir * 22, a1 = g[0] - dir * 32;
  if ((a1 - a0) * dir < 6 || (v && c.a.q.f * dir < 0)) { o = 0; }
  i = "M" + n(a0) + "," + n(e[1]) + "L" + n(mix(a0, a1, Math.min(1, o))) + "," + n(mix(e[1], g[1], o));
  c.ray.setAttribute("d", i);
  c.ray0.setAttribute("d", i);
  c.ray.setAttribute("stroke-dashoffset", n(-(L * 26 % 11.1)));
  c.ray0.setAttribute("stroke-dashoffset", n(-(L * 26 % 11.1)));
  c.ray.style.display = c.ray0.style.display = c.tip.style.display = o > 0 ? "" : "none";
  c.tip.setAttribute("transform", "translate(" + n(mix(a0, a1, Math.min(1, o))) + " " + n(mix(e[1], g[1], o)) + ") rotate(" +
    n(Math.atan2(g[1] - e[1], a1 - a0) * 57.3) + ") scale(1.1)");
  c.vb.at(v ? sx - 92 : sx + 92, 40, G.pop(t, 3.4));
  var lim = W - c.tb.w / 2 - 5;
  if (v) {
    i = c.ta.w + c.tc.w + 4;
    e = Math.min(sx - c.tb.w / 2 - i / 2 - 9, Math.max(-W + i / 2 + 5, x));
    c.ta.at(e - i / 2 + c.ta.w / 2, PY + 6, G.pop(t, 0.6));
    c.tc.at(e + i / 2 - c.tc.w / 2, PY + 6, G.pop(t, 1.3));
    c.tb.at(sx, PY + 6, G.pop(t, 2.6));
  } else {
    c.ta.at(sx, PY + 6, G.pop(t, 0.5));
    c.tb.at(Math.max(sx + c.ta.w / 2 + c.tb.w / 2 + 9, Math.min(lim, x)), PY + 6, G.pop(t, 1.6));
  }
}
});

/* ---------- chapter 24: the ablative absolute stands by itself */
SC.push({
  id: "sign", ch: 24, T: 7.8, name: "First this, then that",
  v: [{ la: "Signō datō nautae nāvigāvērunt", idea: "<i>Signō datō</i> is a little picture of its own, over and done first.", cue: [0.7, 1.7, 3.6, 4.9], act: 4.9 }],
  build: function (c){
  var i, s;
  c.bg.innerHTML = B.SET.portus();
  c.wave = grp(c.bg);
  s = "";
  for (i = -14; i < 14; i++) { s += "M" + i * 34 + ",186q8.500,-8 17,0t17,0"; }
  c.wave.innerHTML = '<path d="' + s + '" fill="none" stroke="#e9f6f4" stroke-width="2.200" opacity=".6" stroke-linecap="round"/>';
  /* the ship */
  c.ship = grp(c.back);
  c.wake = grp(c.ship);
  c.mast = grp(c.ship, K.S("M8,-24V-138", C.LINE, 7.5) + K.S("M8,-24V-138", "#a8713c", 3.6) + K.S("M-34,-124H50", C.LINE, 7) +
    K.S("M-34,-124H50", "#a8713c", 3.2) + K.S("M8,-136L-62,-34M8,-136L78,-40", "#6b4a2c", 1.5));
  c.sail = el("path", { fill: "#fbf0d6", stroke: C.LINE, "stroke-width": 2.4, "stroke-linejoin": "round" }, c.ship);
  c.sail2 = el("path", { fill: "none", stroke: "#c1272d", "stroke-width": 5, opacity: 0.85 }, c.ship);
  c.pen = el("path", { fill: C.RED, stroke: C.LINE, "stroke-width": 1.6, "stroke-linejoin": "round" }, c.ship);
  c.n1 = new K.Figure("nauta", c.ship);
  c.n2 = new K.Figure("nauta2", c.ship);
  c.hull = grp(c.ship, K.P("#a8713c",
    "M-84,-46C-92,-52 -96,-62 -90,-70C-84,-66 -78,-58 -72,-44C-30,-33 36,-33 72,-42C82,-46 88,-56 94,-62C98,-50 92,-20 62,-4H-50C-74,-12 -84,-28 -84,-46Z",
    2.6) + K.S("M-78,-33C-30,-23 40,-23 82,-34M-70,-20C-28,-12 34,-12 74,-21", "#6f4524", 2, 0.75) +
    '<path d="M-74,-43C-30,-32 36,-32 74,-42" stroke="#c1272d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M66,-30q8,-6 14,0q-6,5 -14,0Z" fill="#fff6d8" stroke="' +
    C.LINE + '" stroke-width="1.600"/><circle cx="73" cy="-30" r="2.300" fill="#1c110b"/>' + [0, 1, 2, 3].map(function (q){
    return '<circle cx="' + (-46 + q * 26) + '" cy="-22" r="4" fill="#5a3316"/>';
  }).join(""));
  c.water = el("path", { fill: "#6fb0c2" }, c.back);
  /* the quay, and the tower with its watchman */
  c.quay = grp(c.fig, '<path d="M-400,204H-74L-62,260H-400Z" fill="#e2c896" stroke="' + C.LINE +
    '" stroke-width="2.200"/><path d="M-400,204H-74L-72,213H-400Z" fill="#f2deb2"/>' +
    K.S("M-400,232H-68M-340,213V232M-270,213V232M-200,213V232M-130,213V232M-370,232V250M-300,232V250M-230,232V250M-160,232V250M-100,232V250", "#b08a55", 1.5,
    0.6));
  c.watch = new K.Figure("puer2", c.fig);
  c.fl = grp(c.fig);
  c.pole0 = el("path", { fill: "none", stroke: C.LINE, "stroke-width": 5.6, "stroke-linecap": "round" }, c.fl);
  c.pole = el("path", { fill: "none", stroke: "#b98a52", "stroke-width": 2.8, "stroke-linecap": "round" }, c.fl);
  c.flag = el("path", { fill: C.RED, stroke: C.LINE, "stroke-width": 2, "stroke-linejoin": "round" }, c.fl);
  c.tower = grp(c.fig, K.P("#efd9ab", "M-186,204L-181,142H-119L-114,204Z", 2.4) +
    K.P("#f7e7c2", "M-190,142V126H-178V133H-166V126H-154V133H-146V126H-134V133H-122V126H-110V142Z", 2.2) +
    '<path d="M-159,204V182Q-150,170 -141,182V204Z" fill="#7a5030" stroke="' + C.LINE + '" stroke-width="2"/>' +
    K.S("M-178,160H-166M-134,156H-122M-180,184H-168M-130,186H-119", "#b9965c", 1.8, 0.8));
  c.dim = el("rect", { x: -78, y: -10, width: 500, height: 280, fill: "#2a2036", opacity: 0 }, c.front);
  c.dim2 = el("rect", { x: -400, y: -10, width: 322, height: 280, fill: "#efe3c6", opacity: 0 }, c.front);
  c.box = el("rect", { x: -214, y: 8, width: 132, height: 234, rx: 12, fill: "none", stroke: "#0b7488", "stroke-width": 4, "stroke-dasharray": "9 6" }, c.fx);
  c.box0 = el("rect", { x: -214, y: 8, width: 132, height: 234, rx: 12, fill: "none", stroke: "#fffaf0", "stroke-width": 7.5 }, c.fx);
  c.fx.insertBefore(c.box0, c.box);
  c.ts0 = plate(c, "Signō", "abl");
  c.ts = plate(c, "Signō datō", "abl");
  c.tn = plate(c, "nautae", "nom");
  c.vb = new G.Verb(c.top, "nāvigāvērunt");
  c.done = grp(c.top, '<circle r="13" fill="#3f8f4f" stroke="#fffaf0" stroke-width="2.600"/><path d="M-6,0L-1.500,5L6.500,-5" stroke="#fff" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
},
frame: function (c, t, L, tt){
  var p, q, up = k(t, [[0.9, 0], [1.6, 1, E.back], [3, 1], [3.7, 0, E.sine]]), wv = Math.sin(L * 9), h, a, d, x, y, s, i, un = E.out(u(t, 3.9, 4.8, E.lin)),
    go = u(t, 4.7, 7.6), bob = Math.sin(L * 1.7), first = u(t, 0.25, 0.7), dn = u(t, 2.7, 3.2),
    swing = t > 1.6 && t < 3.2 ? Math.sin((t - 1.6) * 8) : 0.12 * Math.sin(L * 1.6);
  p = { x: -156, y: 150, s: 0.86, f: 1, sh: 0, look: [0.9, 0], mouth: t > 1.3 && t < 3 ? "shout" : "smile", F: mix2([18, -34], [15 + 9 * swing, -72], up), n:
    mix2([-14, -28], [-19, -40], up), nb: -1, brow: 0, browY: 3 * up, lean: 4 * swing * up, eyes: t > 5 ? "happy" : "open" };
  G.alive(p, L, 0.2);
  c.watch.pose(p);
  h = c.watch.handF();
  a = (mix(177, 4, up) + 24 * swing * up) * Math.PI / 180;
  x = h[0] + 57 * Math.sin(a);
  y = h[1] - 57 * Math.cos(a);
  d = "M" + n(h[0] - 14 * Math.sin(a)) + "," + n(h[1] + 14 * Math.cos(a)) + "L" + n(x) + "," + n(y);
  c.pole.setAttribute("d", d);
  c.pole0.setAttribute("d", d);
  i = 0.2 + 0.8 * Math.max(0, Math.min(1, up * 1.6 - 0.6));
  s = 3 * wv;
  var ux = -Math.sin(a), uy = Math.cos(a);
  c.flag.setAttribute("d", "M" + n(x) + "," + n(y) + "Q" + n(x + i * 12) + "," + n(y - 5 + s) + " " + n(x + i * 22) + "," + n(y + 1 - s) + "T" + n(x + i * 38) +
    "," + n(y + 2 + s) + "L" + n(x + i * 37 + ux * 22) + "," + n(y + uy * 22 + 2 + s) + "Q" + n(x + i * 30 + ux * 22) + "," + n(y + uy * 22 - 3 - s) + " " +
    n(x + i * 20 + ux * 22) + "," + n(y + uy * 22 - s) + "T" + n(x + ux * 24) + "," + n(y + uy * 24) + "Z");
  /* the ship: it goes out to sea only when the signal has been given */
  x = k(t, [[4.7, 46], [7.6, 134, E.sine]]);
  s = k(t, [[4.7, 1], [7.6, 0.72]]);
  y = k(t, [[4.7, 218], [7.6, 188]]) + bob * 1.6;
  c.ship.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") rotate(" + n(bob * 1.3 - 1.5 * go) + ") scale(" + n(s) + ")");
  d = -118 + 66 * un;
  i = (4 + 13 * u(t, 4.6, 5.1)) * un + 1.5 * un * Math.sin(L * 2.6);
  c.sail.setAttribute("d", "M-33,-121H49Q" + n(52 + i) + "," + n(mix(-118, -88, un)) + " " + n(46 + i * 0.6) + "," + n(d) + "Q" + n(10 + i) + "," +
    n(d + 7 * un + 4) + " " + n(-30 + i * 0.6) + "," + n(d) + "Q" + n(-28 + i) + "," + n(mix(-118, -88, un)) + " -33,-121Z");
  c.sail2.setAttribute("d", "M" + n(-29 + i * 0.8) + "," + n(mix(-119, -87, un)) + "Q" + n(12 + i) + "," + n(mix(-117, -80, un)) + " " + n(48 + i * 0.8) + "," +
    n(mix(-119, -87, un)));
  c.sail2.setAttribute("opacity", n(un * 0.85));
  c.pen.setAttribute("d", "M8,-139L" + n(32 + 2 * wv) + "," + n(-137 + 2 * wv) + "L8,-128Z");
  [c.n1, c.n2].forEach(function (f, j) {
    var pull = u(t, 3.6, 3.9) * (1 - u(t, 4.8, 5.1)), cheer = u(t, 5.1, 5.4),
      z = { x: j ? 46 : -34, y: -12, s: 0.86, f: j ? -1 : H.turn(t, 3.33, -1, 1), sh: 0, look: [0.8, t < 3.4 ? -0.4 : -0.5], mouth: t > 3.3 ? "open" : "flat",
        n: [-14, -28], F: [15, -30], eyes: cheer > 0.5 ? "happy" : t > 3.2 && t < 4 ? "wide" : "open" };
    a = Math.sin(L * 12) * pull;
    z.n = mix2(z.n, [14, -62 + 9 * a], pull);
    z.F = mix2(z.F, [19, -70 - 9 * a], pull);
    z.lean = -5 * a * pull;
    if (cheer) { z.F = mix2(z.F, [20 + 2.5 * Math.sin(L * 8 + j), -64], cheer); }
    G.alive(z, L, j * 2 + 1);
    f.pose(z);
  });
  s = 201 + bob;
  d = "M-60," + n(k(t, [[4.7, 212], [7.6, 190]]) + 1);
  a = k(t, [[4.7, 212], [7.6, 188]]);
  d = "M-90," + n(a) + "Q-60," + n(a - 4 + bob) + " -30," + n(a) + "T30," + n(a) + "T90," + n(a) + "T150," + n(a) + "T210," + n(a) + "T270," + n(a) + "T330," +
    n(a) + "T400," + n(a) + "V260H-90Z";
  c.water.setAttribute("d", d);
  c.wave.setAttribute("transform", "translate(" + n(-(L * 9 % 34)) + " -8)");
  c.dim.setAttribute("opacity", n(0.38 * first * (1 - dn)));
  c.dim2.setAttribute("opacity", n(0.36 * u(t, 3.4, 4)));
  c.box.setAttribute("opacity", n(first));
  c.box0.setAttribute("opacity", n(first));
  c.ts0.at(-148, 226, t < 1.7 ? G.pop(t, 0.7) : 0);
  c.ts.at(-148, 226, t < 1.7 ? 0 : 1 + 0.16 * Math.sin(Math.PI * u(t, 1.7, 2.15)));
  s = G.pop(t, 2.7);
  c.done.setAttribute("transform", "translate(-86 14) scale(" + n(Math.max(0.001, s)) + ")");
  c.tn.at(k(t, [[4.7, 46], [7.6, 132]]), k(t, [[4.7, 232], [7.6, 214]]), G.pop(t, 3.6));
  c.vb.at(k(t, [[4.7, 70], [7.6, 82]]), 30, G.pop(t, 4.9));
}
});

/* ---------- chapter 25: what he thinks goes into the accusative and the infinitive */
function lesson(par) {
  var g = grp(par);
  g.f = [new K.Figure("puer", g), new K.Figure("puer3", g), new K.Figure("puer2", g)];
  g.desk = grp(g, K.P("#8a5a30", "M-146,-38H-130L-126,3H-140ZM146,-38H130L126,3H140Z", 2.2) + K.P("#a0652f", "M-156,-40H156V-27H-156Z", 2.2) +
    K.P("#c08a4e", "M-166,-48H166V-37H-166Z", 2.4) + K.S("M-160,-45H158", "#e6b77c", 2, 0.9));
  g.tb = [];
  g.stl = [];
  g.idea = [];
  [-104, 0, 104].forEach(function (x, i) {
    g.tb.push(grp(g, '<path d="M' + (x - 17) + ",-47L" + (x - 13) + ",-58H" + (x + 15) + "L" + (x + 19) + ',-47Z" fill="#b9793f" stroke="' + C.LINE +
      '" stroke-width="2"/><path d="M' + (x - 11.5) + ",-49.500L" + (x - 9.5) + ",-55.500H" + (x + 11.5) + "L" + (x + 13.5) + ',-49.500Z" fill="#4c3527"/>'));
    g.stl.push(el("path", { stroke: C.BRASS, "stroke-width": 3, "stroke-linecap": "round" }, g));
    g.idea.push(new G.Bit(g, K.star(0, 0, 11, 4.8), C.GOLD, C.BRASSD));
  });
  return g;
}
function lessonAt(g, t, L, tt) {
  g.f.forEach(function (f, i) {
    var x = [-104, 0, 104][i], w = Math.sin(tt * 9 + i * 2), cyc = (tt * 0.24 + i * 0.36) % 1, th = cyc > 0.73, ps = u(cyc, 0.7, 0.77) * (1 - u(cyc, 0.95, 1)),
      p = { x: x, y: 0, s: CH, f: 1, sh: 0, look: th ? [0.4, -1] : [0.15, 1], mouth: th ? "open" : "smile", head: mix(7 + w * 0.8, -5, ps), eyes: "open", browY:
        4 * ps, n: mix2([4 + w * 3, -47 - w * 0.6], [-8, -44], ps), F: [17, -44], nb: 1 };
    G.alive(p, L, i * 1.3);
    f.pose(p);
    var h = f.handN();
    g.stl[i].setAttribute("d", "M" + n(h[0] - 6) + "," + n(h[1] - 13) + "L" + n(h[0] + 3) + "," + n(h[1] + 4));
    g.stl[i].style.display = "";
    var s = (cyc - 0.74) / 0.22;
    g.idea[i].at(x + 4, -118 - 9 * Math.min(1, Math.max(0, s) * 2), s > 0 && s < 1 ? Math.min(1, s * 5) * 1.15 : 0, s > 0.7 ? (1 - s) / 0.3 : 1, s * 60);
  });
}
SC.push({
  id: "disc", ch: 25, T: [5, 7.8], name: "Said or thought",
  v: [
    { sw: "Puer<b>ī</b> disc<b>unt</b>", idea: "A plain statement: we see the boys learning.", en: "The boys are learning.", cue: [0.6, 0.15], act: 1.4,
      w: [["Puerī", "nom", "", 2], ["discunt", "verb", "", 3]] },
    { la: "Magister putat puerōs discere", sw: "puer<b>ōs</b> disc<b>ere</b>", first: "We see the boys only in his thought: <i>puerōs discere</i>.", idea: "Now we see them only in his thought: <i>puerōs discere</i>.", cue: [2.7, 0.15, 4.2, 4.9], act: 3.4 }
  ],
  build: function (c, v){
  c.bg.innerHTML = B.SET.ludus();
  if (v) {
    c.a = new K.Figure("magister", c.fig);
    c.bub = grp(c.front);
    c.bs = el("path", { d: G.puff(152, 74, 15), fill: "#4a3526", opacity: 0.25, transform: "translate(3 5)" }, c.bub);
    c.bp = el("path", { d: G.puff(152, 74, 15), fill: "#fffdf4", stroke: C.LINE, "stroke-width": 2.8 }, c.bub);
    c.dots = [0, 1, 2].map(function (i) { return el("circle", { r: 4 + i * 3, fill: "#fffdf4", stroke: C.LINE, "stroke-width": 2.4 }, c.front); });
  }
  c.g = lesson(v ? c.front : c.fig);
  c.tp = plate(c, "Puer<b>ī</b>", "nom");
  c.vd = new G.Verb(c.top, "disc<b>unt</b>");
  if (v) {
    c.tm = plate(c, "Magister", "nom");
    c.vp = new G.Verb(c.top, "putat");
    c.to = plate(c, "puer<b>ōs</b>", "acc");
    c.vi = new G.Verb(c.top, "disc<b>ere</b>", { px: 21 });
  }
},
frame: function (c, t, L, tt){
  var v = c.v, m, x, y, s, p, W = c.stg.W / 2, ax, bx, by = 92, i;
  lessonAt(c.g, t, L, tt);
  if (!v) { c.g.setAttribute("transform", "translate(0 " + (GY + 4) + ")"); c.tp.at(0, PY + 4, G.pop(t, 0.6)); c.vd.at(0, 31, G.pop(t, 1.4)); return; }
  /* the picture of before shrinks into his thought */
  ax = -Math.min(W - 64, 184);
  bx = Math.min(W - 160, 82) ;
  m = u(t, 1.3, 2.7, E.io);
  s = mix(1, 0.6, m);
  x = mix(0, bx, m);
  y = mix(GY + 4, by + 38, m);
  c.g.setAttribute("transform", "translate(" + n(x) + " " + n(y) + ") scale(" + n(s) + ")");
  c.bub.setAttribute("transform", "translate(" + n(mix(0, bx, m)) + " " + n(mix(120, by, m)) + ") scale(" + n(mix(2.6, 1, m)) + " " +
    n(mix(2.4, 1, m) * (1 + 0.012 * Math.sin(L * 1.7))) + ")");
  c.bub.setAttribute("opacity", n(u(t, 1.3, 1.8)));
  /* the old words go along into the thought, and there they change */
  i = mix(1, 0.92, m);
  c.tp.at(mix(0, bx - 46, m), mix(PY + 4, by + 58, m), t < 4.2 ? i * (1 - 0.35 * u(t, 4.05, 4.2)) : 0);
  c.vd.at(mix(0, bx + 46, m), mix(31, by + 58, m), t < 4.9 ? mix(1, 0.86, m) * (1 - 0.35 * u(t, 4.75, 4.9)) : 0);
  p = { x: k(t, [[1.1, -W - 45], [2.3, ax]]), y: GY, s: AD, f: 1, look: [0.7, -0.9], mouth: t > 4.4 ? "smile" : "flat", head: -4 + 2 * Math.sin(L * 1.1), F:
    [13, -42], n: [-3, -34], nb: 1, fb: 1, browY: 3, eyes: "open" };
  p.F = k(t, [[2.2, [16, -26]], [2.7, [17, -50]]]);
  p.n = k(t, [[2.2, [-14, -26]], [2.7, [4, -32]]]);
  G.alive(p, L, 0.5);
  m = p.F;
  x = p.n;
  G.walk(p, p.x + W, u(t, 1.1, 1.3) * (1 - u(t, 2, 2.35)), AD);
  p.F = m;
  p.n = x;
  c.a.pose(p);
  c.dots.forEach(function (d, i) {
    var q = G.pop(t, 2.8 + i * 0.12);
    d.setAttribute("transform", "translate(" + n(mix(ax + 34, bx - 128, i / 2.4)) + " " + n(mix(82, 122, 0) - 6 + i * 3 + 1.5 * Math.sin(L * 1.7 + i)) +
      ") scale(" + n(Math.max(0.001, q)) + ")");
  });
  c.tm.at(Math.max(-W + c.tm.w / 2 + 4, ax), PY, G.pop(t, 2.7));
  c.vp.at(Math.max(-W + c.vp.w / 2 + 6, ax), 30, G.pop(t, 3.4));
  c.to.at(bx - 46, by + 58, t < 4.2 ? 0 : 0.6 + 0.4 * E.el(Math.min(1, (t - 4.2) / 0.7)));
  c.vi.at(bx + 46, by + 58, t < 4.9 ? 0 : 0.6 + 0.4 * E.el(Math.min(1, (t - 4.9) / 0.7)));
}
});

/* ---------- chapter 28: a purpose is still only a wish */
SC.push({
  id: "prim", ch: 28, T: 7, name: "What for?",
  v: [{ la: "Puer currit ut prīmus veniat", idea: "The running is real. Coming first is only what he is after.", cue: [0.5, 1.2, 2.7, 3.1, 3.7], act: 1.2 }],
  build: function (c){
  c.bg.innerHTML = B.SET.via({ city: 1 });
  c.gr = grp(c.bg);
  c.gr.innerHTML = '<path d="M-400,183Q0,175 400,183V213Q0,208 -400,213Z" fill="#ecd9a8"/>';
  c.st = grp(c.bg);
  c.st.innerHTML = B.stones([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (q) { return [-480 + q * 80 + 11, 189 + (q % 2) * 0, 7]; }).concat([0, 1, 2,
    3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (q) { return [-440 + q * 80, 204, 8]; })), "#cdb27a") +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (q) {
    return B.tuft(-470 + q * 80, 174, 0.75, "#7f9a52") + B.tuft(-440 + q * 80, 238, 1.1, "#6f8a45");
  }).join("");
  c.b = new K.Figure("puer3", c.fig);
  c.a = new K.Figure("puer2", c.fig);
  c.p = new K.Figure("puer", c.fig);
  c.du = [new G.Dust(c.back, 5), new G.Dust(c.back, 5)];
  c.bub = grp(c.front);
  el("path", { d: G.puff(106, 54, 13), fill: "#fdf8e6", "fill-opacity": 0.96, stroke: "#7a5a34", "stroke-width": 3, "stroke-dasharray": "8 6" }, c.bub);
  c.dots = [0, 1, 2].map(function (i) {
    return el("circle", { r: 3.6 + i * 2.6, fill: "#fdf8e6", stroke: "#7a5a34", "stroke-width": 2.4, "stroke-dasharray": "4 3" }, c.front);
  });
  c.dr = grp(c.bub);
  c.dr.innerHTML = '<ellipse cx="-14" cy="33" rx="78" ry="7" fill="#e6cf96"/>';
  c.post = grp(c.dr, K.S("M-32,34V-38", C.LINE, 6.5) + K.S("M-32,34V-38", "#c1272d", 3) + '<circle cx="-32" cy="-37" r="4.500" fill="' + C.GOLD + '" stroke="' +
    C.LINE + '" stroke-width="1.800"/>');
  c.d2 = new K.Figure("puer3", c.dr);
  c.d1 = new K.Figure("puer2", c.dr);
  c.dp = new K.Figure("puer", c.dr);
  c.dw = new K.Thing("wreath", c.dp.top);
  c.ds = new G.Burst(c.dr, "spark", 7, 40);
  c.tp = plate(c, "Puer", "nom");
  c.vb = new G.Verb(c.top, "currit");
  c.tut = plate(c, "ut", "conj", { px: 17 });
  c.tu = plate(c, "prīmus", "nom", { px: 17 });
  c.vv = new G.Verb(c.top, "veni<b>a</b>t", { px: 20 });
},
frame: function (c, t, L, tt){
  var ds = tt * 150, W = c.stg.W / 2, x, i, p, bx, by = 71, m, s, h;
  c.st.setAttribute("transform", "translate(" + n(-(ds % 80)) + " 0)");
  x = k(t, [[0, -W - 40], [1.5, -116], [3, -112]]) + 4 * Math.sin(L * 1.3);
  p = { x: x, y: GY + 6, s: CH, f: 1, look: [0.9, -0.1], brow: 8, mouth: t < 2.4 ? "open" : "grit" };
  G.run(p, tt * 14.5, 1);
  c.p.pose(p);
  c.a.pose(G.run({ x: x - 66 + 5 * Math.sin(L * 0.9 + 1), y: GY - 4, s: 0.98, f: 1, look: [0.9, 0], mouth: "grit" }, tt * 14 + 1.7, 1));
  c.b.pose(G.run({ x: x + 58 + 4 * Math.sin(L * 1.1), y: GY - 7, s: 0.98, f: 1, look: [-0.7, 0], mouth: "open" }, tt * 15 + 3.2, 1));
  c.du[0].at(L, x - 22, GY + 8, -1, 0.9);
  c.du[1].at(L + 0.3, x + 50, GY - 4, -1, 0.7);
  bx = Math.min(W - 117, 122);
  h = c.p.world([6, -96]);
  m = u(t, 2.4, 2.8, E.lin);
  s = E.back(u(t, 2.55, 3.15, E.lin));
  c.bub.setAttribute("transform", "translate(" + n(mix(h[0], bx, E.out(m))) + " " + n(mix(h[1], by, E.out(m)) + 1.4 * Math.sin(L * 1.6)) + ") scale(" +
    n(Math.max(0.001, s)) + ")");
  c.dots.forEach(function (d, i) {
    var q = G.pop(t, 2.3 + i * 0.1);
    d.setAttribute("transform", "translate(" + n([h[0] + 2, h[0] + 15, h[0] + 42][i]) + " " + n([h[1] - 9, h[1] - 25, h[1] - 38][i]) + ") scale(" +
      n(Math.max(0.001, q)) + ")");
  });
  /* in the hope he is first past the post, again and again */
  i = Math.max(0, tt - 3.4) % 4.4;
  var dx = k(i, [[0, -92], [1.1, -8, E.lin], [1.4, 4, E.out]]), w = i > 1.1;
  p = { x: dx, y: 32, s: 0.62, f: 1, mouth: "open", eyes: w ? "happy" : "open", sh: 0 };
  if (w) {
    p.n = [-20, -64];
    p.F = [21, -64];
    p.nb = -1;
    p.sky = 9 * Math.abs(Math.sin((i - 1.1) * 6)) * (i < 3.2 ? 1 : 0);
    p.y -= p.sky;
  } else {
    G.run(p, tt * 14, 1);
  }
  c.dp.pose(p);
  c.dw.at(0, w ? -40 * (1 - E.bounce(u(i, 1.1, 1.7, E.lin))) : 0, 0, 1, w ? 1 : 0);
  [c.d1, c.d2].forEach(function (f, j) {
    var z = { x: k(i, [[0, -104 - j * 10], [1.1, -68 - j * 16, E.lin], [1.9, -55 - j * 20, E.out]]), y: 30 - j * 2, s: 0.5, f: 1, sh: 0, mouth: i > 1.4 ? "o" :
        "grit", look: [0.9, 0] };
    if (i < 1.7) { G.run(z, tt * 13 + j * 2, 1); }
    f.pose(z);
  });
  c.ds.at(i, 1.1, 4, -18);
  c.dr.setAttribute("opacity", n(u(t, 2.9, 3.2) * u(i, 0, 0.25) * (1 - u(i, 4.1, 4.4))));
  c.tp.at(x, PY + 9, G.pop(t, 0.5));
  c.vb.at(Math.max(-W + c.vb.w / 2 + 6, x - 48), 32, G.pop(t, 1.2));
  i = c.tut.w + c.tu.w + c.vv.w + 8;
  h = bx - i / 2 + 12;
  c.tut.at(h + c.tut.w / 2, by + 50, G.pop(t, 2.7));
  c.tu.at(h + c.tut.w + 4 + c.tu.w / 2, by + 50, G.pop(t, 3.1));
  c.vv.at(bx + 12 + i / 2 - c.vv.w / 2, by + 50, G.pop(t, 3.7));
}
});

})(window);
