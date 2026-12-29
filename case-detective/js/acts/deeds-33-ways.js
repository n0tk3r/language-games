/* Case Detective: more deeds for the little stage (see deeds.js): coming back, crossing a river, ships that sink, sitting and resting, being born,
   wilting and growing, a stroll, what is put first, the danger that is met, the sun that breaks through, going out and going in. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Bits || !A.FX) { return; }
var K = A.Cast, G = A.Stg, T = A.Bits, FX = A.FX, Pic = A.Pic, X = Pic.X, el = K.el, grp = K.grp, n = K.n, P = K.P, S = K.S, C = K.C, E = G.E, u = G.u,
    mix = G.mix,
  mix2 = T.mix2, clamp = T.clamp, w = T.w, hop = T.hop, LINE = C.LINE, GY = T.GY, Ci = Pic.Ci, REST_F = [15.5, -23], REST_N = [-16, -23];
var STONE = "#e9dcc0", STONE2 = "#f6ecd2", SHADE = "#b9a987", WOOD = "#a8713c", WD = "#6f4524", RED = "#c1272d", DR = "#7b181d", GOLD = "#ffd75e",
    BRASS = "#e2a93c",
  SEA = "#4f97ad", FOAM = "#eaf6f4", UID = 0;

/* ---------- small helpers */
/* the deed plays small: in a bubble, or in the cloud of what does not happen (that one knows no places) */
function tight(s) { return !!s.inner || s.from === undefined; }
function half(e) { return (e.folk ? e.wide + 8 : e.w) / 2; }
/* somebody or something keeps its name plate at x, but its own picture is not seen */
function unseen(e, x) {
  if (!e) { return; }
  if (e.folk) { e.show(0); e.p.x = x; return; }
  if (e.unblock) { e.unblock(); }
  e.at(x, GY - 14, 1, 0, 0);
}
/* everybody in a group goes a way of his own, and whoever comes with them too. go(k, o): k is his place in the row, o how far he stands from the middle of
   the group; it tells: x, up (off the ground), walked, amt (how much he walks), q (more of the pose), hide */
function ways(s, a, go) {
  a.p.each = function (q, i, fig) {
    var mine = a.figs.indexOf(fig) >= 0 || !s.C, e = mine ? a : s.C, o = e.p.x + e.off(i) - a.p.x, g = go(mine ? i : a.m + i, o), k;
    q.ddx = g.x - a.p.x - o;
    q.sky = g.up || 0;
    for (k in g.q) { q[k] = g.q[k]; }
    if (g.amt) { G.walk(q, Math.abs(g.walked), g.amt, fig.sz); }
    fig.root.style.display = g.hide ? "none" : "";
  };
}
/* how much room the companion takes (he walks behind) */
function mate(s) { return s.C ? (s.C.folk ? s.C.wide - 6 : s.C.w) : 0; }

/* an arrow on the ground that draws itself (v from 0 to 1); dots: the dotted way before it */
function arrow(s, key, d, v, tip, dots, o) {
  var html = (dots ? S(dots, DR, 3.2).replace("/>", ' stroke-dasharray="1 8.500"/>') : "") +
      S(d, LINE, 8.6).replace("/>", ' data-d="1" pathLength="100" stroke-dasharray="100 200"/>') +
      S(d, RED, 4.8).replace("/>", ' data-d="1" pathLength="100" stroke-dasharray="100 200"/>') +
      '<g data-h="1">' + P(RED, "M-7,-9.500L10,0L-7,9.500Z", 2) + "</g>",
    b = s.air.pic(key, html, 0, 0, 1, v > 0.01 ? (o == null ? 1 : o) : 0, 0, s.c.marks), h = b.querySelector("[data-h]");
  [].forEach.call(b.querySelectorAll("[data-d]"), function (e) { e.setAttribute("stroke-dashoffset", n(100 * (1 - Math.min(1, v * 1.02)))); });
  h.setAttribute("transform", "translate(" + n(tip[0]) + " " + n(tip[1]) + ") rotate(" + n(tip[2] || 0) + ") scale(" +
      n(Math.max(0.001, u(v, 0.86, 1, E.back))) + ")");
}
/* a dotted way with a small head */
function trail(s, key, d, v, tip) {
  var b = s.air.pic(key, S(d, DR, 3.4).replace("/>", ' stroke-dasharray="1 8.500"/>') + '<g data-h="1">' + P(RED, "M-7,-8.500L9,0L-7,8.500Z", 1.8) + "</g>",
      0, 0, 1,
    v, 0, s.c.marks);
  b.querySelector("[data-h]").setAttribute("transform", "translate(" + n(tip[0]) + " " + n(tip[1]) + ") rotate(" + n(tip[2] || 0) + ")");
}
/* a block of stone to stand on, with a sign on its front */
function step(s, key, x, wd, h, v, sign) {
  s.air.pic(key, P(STONE, "M" + n(-wd / 2) + ",8V" + n(-h) + "H" + n(wd / 2) + "V8Z", 2) + P(STONE2, "M" + n(-wd / 2 - 4) + "," + n(-h) + "H" +
      n(wd / 2 + 4) + "V" +
    n(-h - 6) + "H" + n(-wd / 2 - 4) + "Z", 2) + (sign ? '<g transform="translate(0 ' + n(4 - h / 2) + ')">' + sign + "</g>" : ""), x, GY + (1 - v) * 8, 1,
    v > 0.02 ? 1 : 0, 0, s.c.back).setAttribute("transform", "translate(" + n(x) + " " + n(GY + 8 - 8 * v) + ") scale(1 " + n(Math.max(0.001, v)) + ")");
}
/* somebody or something stands on a step */
function onStep(s, e, h, v, size) {
  var y;
  if (e.folk) { e.p.y = GY - (h + 6) * v; return; }
  e.stand(s, e.x, s.in(e));
  y = e.now[2] * mix(1, size || 1, v);
  e.unblock();
  e.at(e.x, e.fl === "g" ? GY + 4 - (h + 6) * v : mix(GY - 60, GY - h - 12 - e.dn * y, v) + 2 * Math.sin(s.L * 1.8 + e.x) * (e.fl === "a" ? 1 : 0), y);
}
/* a wreath on the head of the first (all: of everybody); whoever has a hat or a crown keeps it and holds the wreath up */
function laurel(s, e, v, all) {
  var h;
  if (e.folk && !e.figs[0].C.h.hat) {
    e.figs.forEach(function (f, i) {
      if (i && !all) { return; }
      f.laurel = f.laurel || grp(f.top, K.WREATH);
      f.laurel.style.display = v > 0.02 ? "" : "none";
      f.laurel.setAttribute("transform", "translate(0 " + n(-22 * (1 - v)) + ")");
      f.laurel.setAttribute("opacity", n(clamp(v * 1.5, 0, 1)));
    });
    return;
  }
  if (!e.folk) { h = e.top(); s.air.pic("laurel", X.corona[0], h[0], h[1] + 5 - 18 * (1 - v), 1.08, v > 0.02 ? clamp(v, 0, 1) : 0); return; }
  /* (after he has raised his hand) */
  e.p.F = mix2(e.p.F || REST_F, [34, -68], v);
  e.commit(s.L);
  e.done = true;
  h = e.handF();
  s.air.pic("laurel", X.corona[0], h[0] + 9 * e.f, h[1] - 7, 0.86 * v, 1, 16 * e.f);
}
/* rays round something bright */
function rays(s, key, x, y, r0, r1, v, par) {
  var d = "", i, a;
  for (i = 0; i < 12; i++) {
    a = i * Math.PI / 6;
    d += "M" + n(r0 * Math.cos(a)) + "," + n(r0 * Math.sin(a)) + "L" + n((i % 2 ? r1 * 0.86 : r1) * Math.cos(a)) + "," +
        n((i % 2 ? r1 * 0.86 : r1) * Math.sin(a));
  }
  s.air.pic(key, S(d, BRASS, 4.6), x, y, 0.7 + 0.3 * v, v, 14 * Math.sin(s.L * 0.5), par || s.c.back);
}

/* ---------- coming back: out along the dots, round, and home again */
FX["return"] = { set: "via", pos: [0, 100], walk: true, f: function (s) {
  var a = s.A, small = tight(s), r = s.from || s.to ? 1 : -1, hw = half(a), far = small ? 138 - hw : 262, m = a.m || 1,
    x1 = s.to ? s.to.x - (s.to.folk ? 40 : 44) - hw + 26 : s.from ? Math.max(a.x, s.from.x + 66 + hw) : a.x + (small ? -28 : 0),
    x0 = s.from ? s.from.x + 18 : -far * r, g = u(s.t, Math.max(0.3, s.V - 1.25), s.V + 0.75, E.sine), x = mix(x0, x1, g), v = w(s, 0.55, 0.9), h, i, t, z;
  if (small && s.to) { x1 = Math.min(x1, 168 - hw); }
  /* the way: it turns round far out */
  t = s.from ? s.from.x + 52 : clamp(x1 - r * 158, small ? -150 : -196, small ? 150 : 196);
  z = x1 - r * (hw + 3);
  s.span = [Math.min(t, z) - (r > 0 ? 26 : 10), Math.max(t, z) + (r < 0 ? 26 : 10), 0];
  h = GY + (small ? -5 : 9);
  arrow(s, "back", "M" + n(z - r * 16) + "," + (h - 22) + "H" + n(t) + "C" + n(t - r * 22) + "," + (h - 22) + " " + n(t - r * 22) + "," + h + " " +
      n(t) + "," + h + "H" + n(z - r * 10), u(s.q, -0.5, 0.85), [z - r * 5, h, r > 0 ? 0 : 180]);
  if (!a.folk) {
    a.stand(s, a.x, 1);
    a.unblock();
    a.at(x, a.now[1] - hop(s.t, s.V + 0.75, 12), 1);
    if (g >= 1) { s.air.burst("glad", s.V + 0.75, x1, a.top()[1]); }
    return;
  }
  a.p.f = a.f = r;
  a.p.x = x;
  if (small && g < 0.12) { a.show(clamp(g * 9, 0, 1)); } else { a.show(1); }
  if (g > 0 && g < 1) { a.walk(x - x0, Math.min(1, g * 8, (1 - g) * 8)); }
  a.p.mouth = "open";
  a.p.n = [-3, -43];
  if (v > 0) { a.p.F = mix2(REST_F, [22, -77 + 5 * Math.sin(s.L * 9)], v); a.p.eyes = v > 0.6 ? "happy" : "open"; a.p.blush = 0.8; }
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - r * 14, GY + 2, -r);
  a.commit(s.L);
  a.done = true;
  /* what he had with him on the way: a bundle on a stick, over the shoulder of the last one */
  i = m - 1;
  h = a.pt(-3, -43, i);
  bundle(s, h, r, small ? clamp(g * 9, 0, 1) : 1, i);
  if (s.to && s.to.folk && g > 0.6) { s.to.p.F = [21, -74 + 4 * Math.sin(s.L * 8)]; s.to.p.eyes = "happy"; s.to.p.mouth = "open"; }
  if (s.to && !s.to.folk) { s.air.burst("home", s.V + 0.7, s.to.x, s.to.top()[1]); }
} };
/* a stick over the shoulder with all he has in a cloth; h: the hand */
function bundle(s, h, r, o) {
  s.air.pic("bundle", K.stem("M6,5L-46,-31", WOOD, 3.2) + P("#c8653f", "M-55,-24C-61,-12 -52,-2 -42,-3C-31,-3 -25,-12 -31,-23C-36,-29 -49,-30 -55,-24Z", 2) +
    P("#c8653f", "M-47,-27L-55,-36L-45,-33L-37,-37L-40,-27Z", 1.8) + S("M-52,-16L-34,-8M-45,-24L-49,-5", "#f0c08e", 1.8, 0.9), h[0], h[1], 1, o, 0, s.c.back)
    .setAttribute("transform", "translate(" + n(h[0]) + " " + n(h[1]) + ") scale(" + r + " 1) rotate(" + n(2 * Math.sin(s.L * 2)) + ")");
}

/* ---------- over the river on three stones */
function river(s, small, ed, st) {
  var d, l, f;
  if (small) {
    /* (only the piece they cross) */
    d = "M-24,176C-44,180 -52,186 -50,193C-49,200 -58,204 -64,208H60C62,203 50,200 50,193C50,186 38,182 28,176Z";
    l = "M-16,182q8,-4 16,0t16,0M-44,204q8,-4 16,0t16,0M14,205q8,-4 16,0t16,0";
  } else {
    /* it comes winding down from the hills and grows wide in front */
    d = "M-12,167C-18,177 -57,172 -62,190C-66,208 -86,232 -98,254H106C94,230 67,210 62,192C58,175 20,180 10,167Z";
    l = "M-8,181q8,-4 16,0t16,0M-52,190q5,-3 10,0M-44,206q8,-5 16,0t16,0M12,207q8,-5 16,0t16,0" +
      "M-60,226q10,-6 20,0t20,0M14,230q10,-6 20,0t20,0M-76,243q10,-6 20,0M-10,245q10,-6 20,0t20,0";
  }
  f = s.air.pic("river", '<path d="' + d + '" fill="#6f7f3f" stroke="#6f7f3f" stroke-width="7" stroke-linejoin="round" opacity=".55"/><path d="' + d +
      '" fill="' + SEA + '" stroke="' + LINE +
    '" stroke-width="2" stroke-linejoin="round"/><g data-f="1">' + S(l, "#cfe9ee", 2.2, 0.85) + "</g>", 0, 0, 1, 1, 0, s.c.marks);
  f.querySelector("[data-f]").setAttribute("transform", "translate(" + n(3 * Math.sin(s.L * 1.3)) + " " + n(1.2 * Math.sin(s.L * 2.1)) + ")");
  [-st, 0, st].forEach(function (x, i) {
    s.air.pic("stone" + i, '<ellipse cy="5" rx="17" ry="6" fill="#2f6d80" opacity=".5"/>' +
        P("#b9b0a0", "M-15,2C-16,-5 -8,-8 0,-8C9,-8 16,-5 15,2C13,8 -13,8 -15,2Z", 2) +
      S("M-9,-3Q-3,-5.500 4,-5", "#e2dccd", 2.2) + S("M-19,7Q-10,11 0,8T19,7", FOAM, 2, 0.9), x, GY + 1 + (i % 2 ? 1 : -1), small ? 0.86 : 1, 1, 0, s.c.marks);
  });
}
/* the way through the air or on the ground, in dashes, with a head at its end */
function leaps(s, key, d, v, tip) {
  s.air.pic(key, S(d, "#fffaf0", 6.6, 0.9) + S(d, RED, 3.4).replace("/>", ' stroke-dasharray="6 6.500"/>') + '<g transform="translate(' + n(tip[0]) + " " +
      n(tip[1]) + ") rotate(" + tip[2] + ')">' +
    P(RED, "M-7,-8.500L9,0L-7,8.500Z", 2) + "</g>", 0, 0, 1, v, 0, s.c.fx);
}
FX.cross = { set: "via", pos: [-114, 0], walk: true, f: function (s) {
  var a = s.A, b = s.B, small = tight(s), wet = !b || !b.folk && /^(flumen|mare|lacus|aqua|litus)/.test(b.o.art), ed = small ? 52 : 62,
      st = small ? 30 : 36,
    xs = Math.max((small ? -168 : -208) + half(a), Math.min(-114, -ed - half(a) + 6)), xe, hill, v, y, k;
  if (b && wet) { unseen(b, 0); }
  if (b && !wet) {
    b.x = 0;
    if (b.folk) { b.p.y = GY - 10; } else {
      b.stand(s, 0, s.in(b));
      b.unblock();
      if (b.fl === "g") { b.at(0, GY + 4, 1.35 * s.in(b)); } else { b.at(0, 84 + 2 * Math.sin(s.L * 1.8), b.now[2]); }
    }
  }
  if (wet) { river(s, small, ed, st); }
  hill = b && !b.folk && b.fl === "g" && /^(mons|arx|insula|alpes)/.test(b.o.art) ? small ? 16 : 34 : 0;
  xe = Math.min((small ? 168 : 206) - half(a), Math.max(106, (hill ? Math.min(b.w * 0.66, 84) : ed + 4) + half(a) + mate(s)));
  v = w(s, 1.5, 1.9);
  if (!a.folk) {
    v = w(s, -0.2, 1.6);
    a.stand(s, a.x, s.in(a));
    if (v > 0) { a.unblock(); }
    a.at(mix(xs, xe, v), a.now[1] - Math.max(hill, 26) * Math.sin(Math.PI * v), a.now[2]);
  } else {
    a.p.x = mix(xs, xe, w(s, 0, 1.6));
    a.p.mouth = v > 0.3 ? "open" : "smile";
    if (v > 0.3) { a.p.eyes = "happy"; a.p.blush = 0.8; }
    ways(s, a, function (i, o) {
      var q = s.q + 0.4 - i * 0.24, x0 = xs + o, x1 = xe + o, keys = [x0, -ed - 9, -st, 0, st, ed + 11, x1],
        T0 = [0, 0.32, 0.62, 0.92, 1.22, 1.52, 1.52 + Math.max(0.15, Math.abs(x1 - ed - 11) / 170)], k = 0, g, x, on;
      if (!wet) {
        g = u(q, 0, 1.8, E.sine);
        x = mix(x0, x1, g);
        on = g > 0 && g < 1 ? 1 : 0;
        return { x: x, up: hill * Math.pow(Math.sin(Math.PI * clamp((x + 78) / 156, 0, 1)), 1.2), walked: x - x0, amt: on };
      }
      while (k < 5 && q > T0[k + 1]) { k++; }
      g = clamp((q - T0[k]) / (T0[k + 1] - T0[k]), 0, 1);
      x = mix(keys[k], keys[k + 1], E.sine(g));
      if (k === 0 || k === 5) { return { x: x, walked: x - keys[k], amt: g > 0 && g < 1 ? Math.min(1, g * 6, (1 - g) * 6) : 0 }; }
      g = E.sine(g);
      on = Math.sin(Math.PI * g);
      return { x: x, up: 4 + 20 * on, q: { sh: 0, ln: [-7, 7 * on, 20 * on], lf: [8, 10 * on, -12 * on], n: [-27, -56 - 6 * on], F: [28, -56 - 6 * on],
          nb: -1, mouth: "o" } };
    });
    if (v > 0) { a.p.F = mix2(REST_F, [22, -77 + 5 * Math.sin(s.L * 9)], v); }
  }
  /* the way he took */
  v = w(s, 1.45, 1.8);
  y = GY - 14;
  k = xe - half(a) - mate(s);
  if (wet) {
    leaps(s, "hops", "M" + -(ed + 12) + "," + (y + 2) + "Q" + n(-(ed + st + 12) / 2) + "," + (y - 46) + " " + -st + "," + y + "Q" + -st / 2 + "," + (y - 46) +
        " 0," + y + "Q" + st / 2 + "," + (y - 46) + " " + st + "," + y +
      "Q" + n((ed + st + 8) / 2) + "," + (y - 46) + " " + (ed + 5) + "," + (y - 4), v, [ed + 8, y + 3, 64]);
  } else if (hill) {
    y = GY - b.up * 1.35 - 10;
    leaps(s, "hops", "M-92," + (GY - 6) + "C-70," + (GY - 34) + " -44," + n(y) + " 0," + n(y) + "S66," + (GY - 44) + " 84," + (GY - 16), v, [87, GY - 11, 52]);
  } else {
    trail(s, "over", "M-150," + (GY + 12) + "H" + n(k - 12), v, [k - 2, GY + 12, 0]);
  }
} };

/* ---------- ships go down: the water hides what lies under it */
function dip(s, a, y) {
  if (!a.dip) {
    var id = "dip" + (++UID), g = a.root.parentNode, c = el("clipPath", { id: id }, g);
    a.dipR = el("path", {}, c);
    a.dip = el("g", { "clip-path": "url(#" + id + ")" }, g);
    a.dip.appendChild(a.root);
    a.kids = [].map.call(a.root.childNodes, function (k) {
      var q = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(k.getAttribute("transform")) || [0, 0, 0];
      return { g: k, x: +q[1], y: +q[2] };
    });
  }
  a.dipR.setAttribute("d", "M-420,-60H420V" + n(y) + "H-420Z");
}
FX.sink = { set: "mare", f: function (s) {
  var a = s.A, small = tight(s), yw = GY - 6, z = a.m > 2 ? 1.5 : 1.42, v = w(s, 0.2, 2.1, E.io), k, i, d;
  if (a.folk) { a.p.mouth = "o"; a.p.eyes = "wide"; return; }
  if (a.unblock) { a.unblock(); }
  dip(s, a, yw + 1);
  z *= s.in(a);
  a.at(a.x, yw + 10, z);
  /* (the sign of "many" goes down with them) */
  a.sunk = w(s, 0.9, 1.5);
  k = a.z * z;
  a.kids.forEach(function (c, j) {
    var g = w(s, 0.2 + 0.18 * j, 1.8 + 0.18 * j, E.io), r = 3.5 * Math.sin(s.L * 1.7 + j * 1.4) * (1 - 0.6 * g) - [21, 15, 26, 18][j] * w(s, 0.05 + 0.18 * j,
        1.1 + 0.18 * j);
    c.g.setAttribute("transform", "translate(" + n(c.x - 4 * g) + " " + n(c.y + 42 * g + 1.2 * Math.sin(s.L * 1.7 + j)) + ") rotate(" + n(r) + ")");
  });
  /* the waves before them */
  for (i = small ? -160 : -420, d = "M" + i + ",2"; i < (small ? 160 : 420); i += 40) { d += "q10,-8 20,0t20,0"; }
  s.air.pic("sea", small ? '<path d="' + d + 'V14Q150,22 130,22H-130Q-150,22 -160,14Z" fill="' + SEA + '" stroke="' + LINE +
      '" stroke-width="2" stroke-linejoin="round"/>' + S(d, FOAM, 3) :
    S(d, "#5c9fb1", 7) + S(d, FOAM, 3.4), 4 * Math.sin(s.L * 1.2), yw + 1, 1, 1, 0, s.c.front);
  a.kids.forEach(function (c, j) {
    var x = a.x + (c.x - 6 * v) * k, on = w(s, 0.5 + 0.18 * j, 1 + 0.18 * j), rx = 15 * k, b;
    s.air.pic("ring" + j, S("M" + n(-rx) + ",0Q0," + n(rx * 0.24) + " " + n(rx) + ",0M" + n(-rx * 1.5) + ",3Q0," + n(rx * 0.42) + " " + n(rx * 1.5) + ",3",
        "#fff", 2.8, 0.95), x, yw + 4 +
      Math.sin(s.L * 2), 1 + 0.05 * Math.sin(s.L * 2.6), on, 0, s.c.front);
    for (i = 0; i < 4; i++) {
      b = (s.L * 0.45 + i / 4 + j * 0.3) % 1;
      s.air.pic("bub" + j + i, '<circle r="5.500" fill="#dff1f4" stroke="' + LINE +
          '" stroke-width="1.600"/><circle cx="-1.700" cy="-1.800" r="1.500" fill="#fff"/>',
        x + [20, -24, 32, -10][i] * Math.min(1.2, k) + 2.5 * Math.sin(s.L * 5 + i), yw + (small ? 14 : 20) - (small ? 24 : 36) * b,
            (0.6 + 0.6 * b) * (a.m > 2 ? 0.8 : 1), on * Math.min(1, b * 6, (1 - b) * 5));
    }
  });
} };

/* ---------- sitting. The figures are drawn on their feet: whoever sits gets a lap in the color of his clothes and shorter, bent legs */
function lap(fig, kind) {
  if (fig.lap) { return fig.lap; }
  var c = fig.C, bare = /^(tunic|clavi)$/.test(c.dress), col = c.dress === "pallium" ? "#e9dcc0" : c.c, hem = c.c2, id = "lap" + (++UID), clip, g, h, foot;
  clip = el("clipPath", { id: id }, fig.up);
  el("path", { d: "M-60,-130H60V-24H-60Z" }, clip);
  g = grp(null);
  function shin(d) { return S(d, LINE, 10.6) + S(d, c.sk, 6.4); }
  function shoe(x, y, r) {
    return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' +
        (c.shoe ? P(c.shoe, "M-4.500,-4C-5,2 -4,2.600 0,2.600H7C10,2.600 9.500,-2 5,-3.500L3.500,-5.500H-3.500Z", 1.9) :
      P(c.sk, "M-4,-4C-5,2 -4,2.400 0,2.400H7C10,2.400 9.500,-1.600 5,-3L3.500,-5H-3.500Z", 1.9) +
          S("M-4.200,-3.500Q0,-1 4.500,-3.800M1,-2.500L4.500,1.500M-4,2.700H8", "#7a4a26", 1.7)) + "</g>";
  }
  if (kind === "ground") {
    /* the legs lie stretched out in front, the toes up */
    h = shin("M20,-31L45,-29") + shoe(49, -29.5, -80) + shin("M16,-26L39,-24.500") + shoe(43, -25, -84) +
      (bare ? P(col, "M-17,-37C-21,-30 -21,-20.500 -13,-20.500H20C26,-21 27,-35.500 21,-36.500C16,-37 13,-37 11,-39Z") +
          S("M20.500,-21.800C24.500,-24 25,-33 20.500,-35.400", hem, 2.6, 0.9) :
      P(col, "M-17,-37C-21,-30 -22,-20.500 -13,-20.500H33C39,-21 41,-34 35,-35C27,-36.500 17,-36 11,-39Z") +
          S("M33.500,-21.800C38,-24 38.500,-31.500 34.500,-33.800", hem, 2.6, 0.9)) +
      S("M-6,-27.500Q6,-25.500 16,-27", LINE, 1.3, 0.35);
  } else {
    /* on a seat: the knees in front, the feet on the ground */
    foot = bare ? 0 : 1;
    h = shin("M27,-22L33,-10") + shoe(34, -8.5, 0) + shin("M17,-21L21,-8") + shoe(22, -6.5, 0) +
      (foot ? P(col, "M10,-28L31,-31C37,-29 38,-20 38,-12Q30,-9 25,-11L24.500,-9Q17,-6.500 11,-9.500Z") +
          S("M11.500,-12Q18,-9.500 24.500,-12M26.500,-13.500Q32,-12 37,-14.500", hem, 2.4, 0.9) : "") +
      P(col, "M-17,-37C-20,-30 -21,-19 -13,-18.500H15C22,-18 28,-18.500 33,-20C38,-23 37,-31.500 31,-33C24,-35 17,-36 12,-39Z") +
      (foot ? "" : S("M15,-19.300Q25,-18.500 32.500,-21.500", hem, 2.6, 0.9)) + S("M-4,-27Q10,-23.500 21,-26.500Q24,-24 24,-20", LINE, 1.3, 0.4);
  }
  g.innerHTML = h;
  fig.up.insertBefore(g, fig.head);
  fig.lap = g;
  fig.lapClip = "url(#" + id + ")";
  return g;
}
/* v: 0 stands, 1 sits; low: how far down he comes (figure units); back: how far he leans back; gap: more room between the figures */
function seated(s, a, kind, v, low, back, gap, more) {
  a.p.each = function (q, i, fig) {
    var g = lap(fig, kind), on = v > 0.45;
    g.style.display = on ? "" : "none";
    fig.legF.g.style.display = fig.legN.g.style.display = on ? "none" : "";
    fig.torso.setAttribute("clip-path", on ? fig.lapClip : "none");
    if (fig.cape) { fig.cape.setAttribute("clip-path", on ? fig.lapClip : "none"); }
    q.sky = hop(s.t, s.V - 0.1, 9, 0.4) - low * fig.sz * (q.s || 1) * v;
    q.ddx = (i - (a.m - 1) / 2) * -gap * (a.f < 0 ? -1 : 1);
    q.lean = (q.lean || 0) - back * v;
    q.sh = 0;
    if (more) { more(q, i, fig); }
    g.setAttribute("transform", "rotate(" + n(-q.lean) + " 0 -27)");
  };
}
FX.sit = { f: function (s) {
  var a = s.A, v = w(s, -0.05, 0.3), wd;
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  wd = a.wide + (a.m - 1) * 12 + 26 + mate(s);
  /* "humī", "in terrā": no bench */
  if (!s.low) { s.air.pic("bench", '<ellipse cx="0" cy="5" rx="' + n(wd / 2 + 6) + '" ry="6" fill="' + C.SHD + '" opacity=".17"/>' + P(STONE, "M" + n(-wd / 2 + 8) +
      ",5V-8H" + n(-wd / 2 + 22) + "V5ZM" +
    n(wd / 2 - 22) + ",5V-8H" + n(wd / 2 - 8) + "V5Z", 2) + P(STONE2, "M" + n(-wd / 2) + ",-7H" + n(wd / 2) + "V-16H" + n(-wd / 2) + "Z", 2) +
        S("M" + n(-wd / 2 + 7) + ",-11H" + n(-wd / 2 + 20) + "M" +
    n(wd / 2 - 24) + ",-10H" + n(wd / 2 - 9), SHADE, 1.6), a.x - 4 - mate(s) / 2, GY + 2, 1, 1, 0, s.c.back); }
  a.p.n = mix2(REST_N, [13, -34], v);
  a.p.F = mix2(REST_F, [29, -35], v);
  a.p.nb = 1;
  /* (first they stand in front of the bench, not on it) */
  if (!s.low) { a.p.y = GY + 14 * (1 - v); }
  a.p.mouth = "smile";
  a.p.head = 3 * Math.sin(s.L * 1.1) * v;
  if (s.q > 0.7) { a.p.eyes = "happy"; a.p.blush = 0.8; }
  if (s.low) { seated(s, a, "ground", v, 21, 3, 18); } else { seated(s, a, "seat", v, 6, 0, 12); }
} };

/* ---------- resting under a tree */
FX.rest = { set: "hortus", f: function (s) {
  var a = s.A, v = w(s, -0.05, 0.4), x, i, q, far;
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  far = (a.m - 1) / 2 * (a.dx + 18);
  x = a.x - far - 30 - mate(s);
  s.air.pic("tree", '<ellipse cx="' + n(far + 24) + '" cy="4" rx="' + n(58 + far) + '" ry="7" fill="' + C.SHD + '" opacity=".15"/>' +
      P(WD, "M-13,4C-8,-20 -9,-50 -7,-84H9C9,-50 10,-20 16,4Q8,1 2,4Q-6,1 -13,4Z") +
    S("M-2,-10C-1,-30 -2,-46 0,-60M5,-22V-40", "#4f3018", 1.6, 0.7) + "<g data-c=\"1\">" +
    P("#7fa650", "M-46,-78C-62,-86 -56,-108 -38,-108C-36,-128 -8,-134 4,-122" +
      "C20,-134 46,-124 44,-106C62,-102 62,-80 46,-76C34,-68 14,-70 2,-74C-14,-68 -34,-68 -46,-78Z") +
    S("M-34,-96C-30,-108 -18,-112 -8,-108M10,-112C20,-116 30,-110 32,-102M-14,-84C-4,-80 6,-82 12,-88", "#a9c97a", 2.6, 0.9) + Ci(-28, -86, 4.2, RED, 1.4) +
        Ci(26, -90, 4.2, RED, 1.4) +
    Ci(4, -98, 4.2, RED, 1.4) + "</g>", x, GY - 2, 1, 1, 0, s.c.back).querySelector("[data-c]").setAttribute("transform", "rotate(" +
        n(1.3 * Math.sin(s.L * 1.1)) + " 0 -84)");
  a.p.n = mix2(REST_N, [6, -33], v);
  a.p.F = mix2(REST_F, [15, -33], v);
  a.p.eyes = v > 0.6 ? "shut" : "open";
  a.p.mouth = "smile";
  a.p.blush = 0.8;
  a.p.sq = 0.012 * Math.sin(s.L * 1.5);
  seated(s, a, "ground", v, 21, 9, 18, function (q, i) { q.head = -4 * v + (i % 2 ? -5 : 0) * v; });
  /* a small breeze, and a leaf in it */
  q = w(s, 0.5, 1);
  for (i = 0; i < 2; i++) {
    s.air.pic("wind" + i, S(i ? "M-24,0C-8,-6 4,4 18,-1C26,-4 24,-12 18,-10" : "M-32,0C-14,-7 2,5 20,-1C30,-5 28,-15 20,-13", "#fffaf0", 5) +
      S(i ? "M-24,0C-8,-6 4,4 18,-1C26,-4 24,-12 18,-10" : "M-32,0C-14,-7 2,5 20,-1C30,-5 28,-15 20,-13", "#7fb0bd", 2.6), a.x + far + 76 - i * 18 +
          5 * Math.sin(s.L * 1.2 + i), GY - 84 + i * 24, 1,
      q * (0.75 + 0.25 * Math.sin(s.L * 1.6 + i)));
  }
  i = (s.L * 0.22) % 1;
  s.air.pic("leaf", K.leaf(0, 0, 0, 1), a.x + far + 26 + 66 * i, GY - 112 + 96 * i + 7 * Math.sin(i * 14), 1, q * Math.min(1, i * 6, (1 - i) * 5),
      60 * Math.sin(i * 12));
} };

/* ---------- a new child: a cradle under a star */
var CRADLE = '<ellipse cy="5" rx="56" ry="6" fill="' + C.SHD + '" opacity=".17"/>';
/* a river: no cradle, it springs from the mountain and runs down to us */
var BROOK = P(SEA, "M-4,0C-2,8 2,10 -2,20C-6,30 -2,40 14,46C34,54 50,54 60,66H134C122,51 86,47 60,42C34,38 15,34 13,26C11,18 12,8 5,0C3,-3 -2,-3 -4,0Z", 1.9) +
  S("M2,6C5,14 3,20 3,26M14,38C26,44 40,46 52,50M78,60C84,54 96,58 104,54", FOAM, 2.2);
function spring(s, a) {
  var m = s.at && s.at.a && s.at.o.art === "mons" ? s.at : null, v = w(s, 0, 1.3, E.io), up = w(s, -0.6, 0), z, x, y, k, c, b;
  if (!m) { s.air.pic("mons", X.mons[0], a.x - 50, GY - 8, 1.5, 1, 0, s.c.back); }
  z = m ? m.z : 1.5;
  /* right under the snow of the mountain that stands nearest to the free side */
  x = (m ? m.x + (m.m - 1) / 2 * 106 * (m.m > 2 ? 0.636 : 0.74) * z : a.x - 50) + 2 * z;
  y = GY - 8 - 34 * z;
  k = (GY + 3 - y) / 66;
  a.at(x + 66 * k, GY + 3, 0.8, 0, 0);
  c = s.air.get("brookclip", function () {
    var e = el("clipPath", { id: "brook" + (++UID) }, s.c.back);
    e.r = el("rect", { x: -20, y: -8, width: 170, height: 1 }, e);
    e.ref = "url(#" + e.id + ")";
    return e;
  });
  c.r.setAttribute("height", n(Math.max(0.1, 76 * v)));
  b = s.air.pic("brook", '<g data-b="1">' + BROOK + "</g>", x, y, k, v > 0.01 ? 1 : 0, 0, s.c.back);
  b.firstChild.setAttribute("clip-path", c.ref);
  /* the star of the newborn stands over the spring, the water leaps out of it */
  s.air.pic("star", X.stella[0] + S("M0,-36V-44M34,-12L42,-15M-34,-12L-42,-15M22,28L27,35M-22,28L-27,35", BRASS, 4), x, y - 62 - (1 - up) * 24,
    0.5 * (1 + 0.05 * Math.sin(s.L * 3.4)), up, 5 * Math.sin(s.L * 1.3));
  z = "M-3,0C-5,-8 -11,-11 -16,-6M0,-2V-13M3,0C5,-8 11,-11 16,-6";
  s.air.pic("leap", S(z, LINE, 6) + S(z, "#8fd0e6", 3.2), x, y + 1, (0.95 + 0.12 * Math.sin(s.L * 6)) * w(s, 0, 0.3, E.back), 1);
  s.air.burst("glad", s.V + 0.3, x, y - 10);
}
FX.born = { f: function (s) {
  var a = s.A, m = a.m || 1, z = m > 2 ? 0.74 : m > 1 ? 0.9 : 1.12, sp = m > 2 ? 92 : 112, v, i, x, hair, k, p, c, up;
  if (!a.folk && a.o.art === "flumen") { spring(s, a); return; }
  up = w(s, -0.6, 0);
  if (a.folk) { a.show(0); a.p.sh = 0; } else { a.unblock(); }
  /* (the ribbon of the mother is tied to the cradle, not to the face of the child) */
  if (a.folk && (s.own || []).some(function (o) { return o.e === a; })) { a.p.y = GY + 27; a.p.each = function (q) { q.ddx = -31; }; }
  for (i = 0; i < m; i++) {
    x = a.x + (i - (m - 1) / 2) * sp * (a.folk ? 1 : 0);
    if (!a.folk && i) { break; }
    if (!a.folk) { z = 1.12; }
    v = w(s, 0.05 + 0.2 * i, 0.5 + 0.2 * i, E.back);
    k = "b" + i;
    c = 4 * Math.sin(s.L * 1.7 + i) * v;
    /* the light of the star falls on it */
    s.air.pic(k + "beam", '<path d="M-7,-106L-54,0Q0,14 54,0L7,-106Z" fill="#fff3b0" opacity=".62"/>', x, GY + 2, z, w(s, -0.5, 0.2), 0, s.c.back);
    s.air.pic(k + "back", CRADLE + '<g data-r="1">' + S("M-46,-5Q0,12 46,-5", LINE, 8) + S("M-46,-5Q0,12 46,-5", WD, 4) +
      P(WOOD, "M-54,-60C-54,-72 -40,-74 -36,-64L-30,-8H-44Z") + S("M-47,-62C-46,-66 -42,-66 -41,-62", "#e0b27a", 2) +
          P(STONE2, "M-40,-34C-42,-52 -18,-60 -6,-46L40,-34V-22H-36Z", 1.9) + "</g>", x, GY, z, 1, 0, s.c.back)
      .querySelector("[data-r]").setAttribute("transform", "rotate(" + n(c) + ")");
    if (a.folk) {
      hair = (/#[0-9a-f]{6}/.exec(a.figs[i].C.h.front) || ["#6b3d1c"])[0];
      p = s.air.pic(k + "child", '<g data-r="1"><g data-v="1">' + P(C.CREAM, "M-38,-46C-40,-68 -4,-72 -1,-48C0,-34 -8,-28 -18,-28C-30,-28 -37,-34 -38,-46Z") +
        '<g data-a="1">' + S("M0,0L10,-20", LINE, 11.4) + S("M0,0L10,-20", C.CREAM, 7.2) + S("M7,-14L10,-20", C.SKIN, 7) + Ci(11, -23, 5, C.SKIN, 2) + "</g>" +
        '<ellipse cx="-18.500" cy="-47" rx="15.500" ry="15" fill="' + C.SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
        P(hair, "M-24,-59C-23,-66 -14,-67 -13,-60C-11,-65 -5,-61 -9,-57C-13,-60 -18,-60 -24,-59Z", 1.6) +
        '<ellipse cx="-27" cy="-42" rx="3.600" ry="2.300" fill="#e9705f" opacity=".7"/>' +
        '<ellipse cx="-9" cy="-42" rx="3.600" ry="2.300" fill="#e9705f" opacity=".7"/>' +
        Ci(-24, -48, 2.7, "#2a1a10", 0) + Ci(-12, -48, 2.7, "#2a1a10", 0) + Ci(-24.8, -49, 0.9, "#fff", 0) + Ci(-12.800, -49, 0.9, "#fff", 0) +
        '<path d="M-22,-42Q-18,-41 -14,-42Q-14.500,-36.500 -18,-36.500Q-21.500,-36.500 -22,-42Z" fill="#5c1a17" stroke="' + LINE +
            '" stroke-width="1.300" stroke-linejoin="round"/></g></g>', x, GY, z,
        v > 0.02 ? 1 : 0, 0, s.c.back);
      p.querySelector("[data-r]").setAttribute("transform", "rotate(" + n(c) + ")");
      p.querySelector("[data-v]").setAttribute("transform", "translate(0 " + n(26 * (1 - v)) + ")");
      p.querySelector("[data-a]").setAttribute("transform", "translate(5 -36) rotate(" + n(14 * Math.sin(s.L * 7 + i)) + ")");
    } else {
      a.stand(s, a.x, 1);
      a.unblock();
      a.at(a.x, GY - 34 - (a.fl === "g" ? 0 : a.dn * 0.9) + (a.fl === "g" ? 10 : 0) + 12 * (1 - v), Math.max(0.01, 0.95 * v));
      if (a.root.parentNode !== s.c.back) { s.c.back.appendChild(a.root); }
    }
    s.air.pic(k + "front", '<g data-r="1">' + (a.folk ? P("#d98a62", "M-10,-33C0,-46 26,-46 42,-32L40,-22H-12Z") + S("M-6,-34C6,-42 24,-42 36,-33", "#f3c39a",
        2.2) : "") +
      P(WOOD, "M-48,-31C-30,-24 26,-24 50,-34C50,-20 46,-10 40,-3H-40C-46,-12 -48,-22 -48,-31Z") + S("M-41,-20Q0,-12 44,-22M-37,-10Q0,-4 40,-11", WD, 1.8,
          0.75) +
      '<path d="' + G.HEART + '" transform="translate(2 -15) scale(1.050)" fill="#e2584f" stroke="' + DR + '" stroke-width="1.300"/></g>', x, GY, z, 1, 0,
          s.c.front)
      .querySelector("[data-r]").setAttribute("transform", "rotate(" + n(c) + ")");
    /* the star */
    s.air.pic(k + "star", X.stella[0] + S("M0,-36V-44M34,-12L42,-15M-34,-12L-42,-15M22,28L27,35M-22,28L-27,35", BRASS, 4), x, GY - 106 * z - (1 - up) * 24,
        0.56 * z * (1 + 0.05 * Math.sin(s.L * 3.4)), up,
      5 * Math.sin(s.L * 1.3));
    s.air.burst(k + "glad", s.V + 0.3 + 0.2 * i, x - 14 * z, GY - 70 * z);
  }
} };

/* ---------- a flower wilts: its colors go, it bends, the petals fall */
function tint(a, b, x) {
  var r = "#", i, p, q;
  for (i = 1; i < 7; i += 2) { p = parseInt(a.substr(i, 2), 16); q = parseInt(b.substr(i, 2), 16);
      r += ("0" + Math.round(mix(p, q, x)).toString(16)).slice(-2); }
  return r;
}
function rose(v) {
  var stem = tint(C.STEM, "#8a7142", v), green = tint(C.LEAF, "#b09358", v), hx = mix(0, 30, v), hy = mix(-104, -66, v), t = mix(0, -118, v), bl;
  bl = K.bloom(0, -9, 1.35 - 0.2 * v).split("#d8363f").join(tint("#d8363f", "#9c6440", v)).split("#ff9d8f").join(tint("#ff9d8f", "#c79a6c",
      v)).split("#7c121b").join(tint("#7c121b", "#5b3a22", v));
  return K.stem("M0,-34C" + n(-3 * v) + "," + n(mix(-58, -74, v)) + " " + n(mix(0, 2, v)) + "," + n(mix(-80, -106, v)) + " " + n(mix(0, 18, v)) + "," +
      n(mix(-98, -100, v)) + "S" + n(mix(0, 30, v)) + "," +
    n(mix(-104, -84, v)) + " " + n(hx) + "," + n(hy), stem, 3.2) +
    '<g transform="translate(' + n(-1 * v) + " -58) rotate(" + n(78 * v) + ')">' + P(green, "M0,0C10,0 18,-6 20,-14C10,-15 2,-9 0,0Z", 1.6) + "</g>" +
    '<g transform="translate(' + n(-2 * v) + " -50) rotate(" + n(-82 * v) + ')">' + P(green, "M0,0C-10,0 -18,-6 -20,-14C-10,-15 -2,-9 0,0Z", 1.6) + "</g>" +
    '<g transform="translate(' + n(hx) + " " + n(hy) + ") rotate(" + n(-t + 40 * v) + ')">' + bl + "</g>";
}
FX.wilt = { f: function (s) {
  var a = s.A, m, z, v = w(s, 0.05, 2), i, j, x, b, key, d, q, p;
  if (a.folk) { return; }
  if (s.from === undefined && a.fl === "a") {
    /* in the cloud of what never happens: so large that it is seen beside the red cross */
    a.at(a.x, 92, (2.7 - 0.25 * v) * Math.min(1, 74 / a.w), 14 * v, 1 - 0.3 * v);
    return;
  }
  if (!/^rosa|^flos/.test(a.o.art)) { a.stand(s, a.x, s.in(a)); a.at(a.now[0], a.now[1], a.now[2] * (1 - 0.3 * v), 24 * v, 1 - 0.4 * v); return; }
  m = a.m;
  z = m > 2 ? 0.86 : m > 1 ? 1 : 1.12;
  unseen(a, a.x);
  for (i = 0; i < m; i++) {
    x = a.x + (i - (m - 1) / 2) * 78 * z - 8;
    d = clamp(v * 1.12 - 0.06 * i, 0, 1);
    b = s.air.pic("rose" + i, "", x, GY + 3, z * s.in(a), 1, 0, s.c.back);
    key = Math.round(d * 60);
    if (b.k !== key) { b.k = key; b.innerHTML = rose(key / 60); }
    b.setAttribute("transform", b.getAttribute("transform") + " rotate(" + n(1.6 * Math.sin(s.L * 1.6 + i) * (1 - 0.7 * d)) + ")");
    s.air.pic("pot" + i, '<ellipse cy="1" rx="22" ry="4" fill="' + C.SHD + '" opacity=".17"/>' + P("#c8653f", "M-17,-28H17L12,0H-12Z") +
        P("#dd8258", "M-21,-37H21V-27H-21Z") +
      S("M-6,-37L-2,-31L-5,-27L-1,-20L-4,-14M9,-27L6,-20L9,-15", "#5f2c18", 1.7, 0.9) + S("M-12,-22L-9,-6", "#eba47e", 2.4, 0.9), x, GY + 3, z * s.in(a), 1,
          0, s.c.back);
    for (j = 0; j < 3; j++) {
      q = u(s.q, 0.9 + 0.35 * j + 0.1 * i, 1.9 + 0.35 * j + 0.1 * i, E.lin);
      p = [[34, 26, -12], [44, 48, 8], [24, -31, 160]][j];
      s.air.pic("petal" + i + j, P(tint("#d8363f", "#a8683f", d), "M-8,0C-7,-7 5,-8 9,-1C5,5 -5,5 -8,0Z", 1.6), x + z * (mix(p[0], p[1], q) +
          8 * Math.sin(q * 9) * (1 - q)),
        GY + 3 + z * mix(-62, -1 + (j === 1 ? 5 : 2), q), z, q > 0 ? 1 : 0, p[2] + 240 * (1 - q));
    }
  }
} };

/* ---------- growing in three steps */
/* the water of a river: between its banks it rises from mark to mark, and the stones in it go under */
function flood(s, a, k) {
  var x = clamp(a.x, -14, 14), W = tight(s) ? 118 : 150, y = GY - 4 - 44 * k, d, i, o, e, h = 4 + 1.5 * k;
  (s.own || []).forEach(function (q) {
    /* (the river is here already: its small picture and the ribbon are not needed) */
    if (q.e === a && !q.back && !q.w.folk) { q.w.root.setAttribute("visibility", "hidden"); q.x = x - 40; o = q; }
  });
  a.unblock();
  a.at(x, GY, 0.001, 0, 0);
  a.x = x + (o ? 30 : 0);
  function bank(m) {
    return '<g transform="scale(' + m + ' 1)">' + P("#c9a56a", "M" + W + ",-58H72C66,-46 70,-34 58,-24C48,-16 50,-4 36,4C24,11 10,12 0,12H" + W + "Z", 2.1) +
      P("#8fac7c", "M" + (W + 4) + ",-56C" + (W - 8) + ",-68 84,-68 66,-57C70,-49 82,-52 90,-50C104,-46 120,-52 " + (W + 4) + ",-48Z", 2) +
      S("M84,-34h9M72,-14h10M104,-22h8M96,-4h9", "#8a6a44", 2.4) + "</g>";
  }
  s.air.pic("bed", P("#c9a56a", "M-76,-40H76V12H-76Z", 0.1), x, GY + 4, 1, s.in(a), 0, s.c.back);
  s.air.pic("bank", bank(1) + bank(-1), x, GY + 4, 1, s.in(a), 0, s.c.front);
  d = "M-76,8V0";
  for (i = -76; i < 76; i += 19) { d += "q4.750," + n(-h - 1.6 * Math.sin(s.L * 2.4 + i)) + " 9.500,0t9.500,0"; }
  e = s.air.pic("water", '<path fill="' + SEA + '" opacity=".93"/><path fill="none" stroke="' + FOAM + '" stroke-width="3" stroke-linecap="round"/>' +
    '<g data-l="1">' + S("M-40,16h16M8,12h20M-12,26h15M-30,36h12M22,30h10", "#8fc3d2", 2.4) + "</g>", x + 2 * Math.sin(s.L * 1.3), y, 1, s.in(a), 0, s.c.fig);
  e.childNodes[0].setAttribute("d", d + "V" + n(GY + 10 - y) + "H-76Z");
  e.childNodes[1].setAttribute("d", d.replace("M-76,8V0", "M-76,0"));
  e.lastChild.setAttribute("transform", "scale(1 " + n(0.35 + 0.65 * k) + ")");
  /* the post with its marks */
  s.air.pic("post", P(WOOD, "M-5,8V-86H5V8Z") + S("M-5,-14H5M-5,-28H5M-5,-42H5M-5,-56H5M-5,-70H5", "#4f3018", 1.6), x - 2, GY, 1, s.in(a), 0, s.c.back);
  return [x, y];
}
FX.grow = { f: function (s) {
  var a = s.A, k = (w(s, 0, 0.32, E.back) + w(s, 0.55, 0.87, E.back) + w(s, 1.1, 1.42, E.back)) / 3, z, i, x, h, y, v;
  function up(key, x, y, h, on) {
    s.air.pic(key, P(RED, "M-6,0V" + n(16 - h) + "H-13L0," + -h + "L13," + n(16 - h) + "H6V0Z", 2), x, y - 2.5 * Math.abs(Math.sin(s.L * 2.6)),
        Math.max(0, on), 1, 0, s.c.fx);
  }
  if (a.folk) {
    a.p.s = mix(0.66, 1.08, k);
    a.p.mouth = k > 0.3 ? "open" : "smile";
    if (s.q > 1.5) { T.happy(a.p, 1); a.p.F = [22, -77]; a.p.n = [-22, -77]; a.p.nb = -1; }
    a.p.each = function (q, i) { q.sky = hop(s.t, s.V + 0.02 + 0.03 * i, 5, 0.3) + hop(s.t, s.V + 0.57 + 0.03 * i, 5, 0.3) + hop(s.t, s.V + 1.12 + 0.03 * i,
        5, 0.3); q.ddx = a.off(i) * -0.12 * (1 - k); };
    /* the post where they are measured */
    x = a.x + a.wide / 2 + 20;
    s.air.pic("post", P(WOOD, "M-6,4V-132H6V4Z") + S("M-5,-12H0M-5,-24H0M-5,-36H0M-5,-48H0M-5,-60H0M-5,-72H0M-5,-84H0M-5,-96H0M-5,-108H0M-5,-120H0",
        "#4f3018", 1.5, 0.8), x, GY, 1, 1, 0, s.c.back);
    for (i = 0; i < 3; i++) {
      h = 104 * a.figs[0].sz * mix(0.66, 1.08, (i + 1) / 3);
      v = [w(s, 0.2, 0.45, E.back), w(s, 0.75, 1, E.back), w(s, 1.3, 1.55, E.back)][i];
      s.air.pic("mark" + i, S("M-13,0H8", LINE, 6) + S("M-13,0H8", RED, 3.2), x, GY - h, v, 1, 0, s.c.fx);
    }
    up("up", x + 25, GY - 34, 66, w(s, 0.1, 0.4, E.back) * mix(0.35, 1, k));
    return;
  }
  if (a.o.art === "aqua") {
    h = flood(s, a, k);
    /* one arrow, longer with every step */
    [24, 38, 52].forEach(function (z, i) { up("up" + i, h[0] + 25, h[1] - 8, z, i === (k < 0.34 ? 0 : k < 0.67 ? 1 : 2) ? w(s, 0, 0.3, E.back) : 0); });
    return;
  }
  a.stand(s, a.x, s.in(a));
  /* (what is very large already grows in the space there is) */
  h = tight(s) ? 242 : 330;
  y = a.fl === "g" ? (GY + 6 - (tight(s) ? 42 : 50)) / a.up : 9;
  v = Math.min(a.now[2] * Math.min(1.6, Math.max(1.2, h / a.w)), h / a.w, y);
  z = mix(Math.min(a.now[2], v * 0.76), v, k);
  y = a.fl === "g" ? GY + 6 : a.fl === "h" ? GY - 34 - a.dn * z : Math.max(a.now[1], 50 + a.up * z);
  x = a.x - 34 * w(s, -0.2, 0.3);
  if (a.block) { a.block.setAttribute("transform", "translate(" + n(x) + " " + (GY + 4) + ")"); }
  a.at(x, y, z);
  /* three arrows, each one higher */
  x += a.w * z / 2 + 20;
  h = a.fl === "h" ? GY - 26 : a.fl === "g" ? GY + 2 : a.now[1] + 20;
  up("up0", x, h, 26, w(s, 0, 0.3, E.back));
  up("up1", x + 24, h, 42, w(s, 0.55, 0.85, E.back));
  up("up2", x + 48, h, 60, w(s, 1.1, 1.4, E.back));
  s.air.burst("glad", s.V + 1.3, a.now[0], a.top()[1]);
} };

/* ---------- a stroll: the garden slides by */
var BUSH = [P("#7fa650", "M-34,0C-44,-8 -36,-24 -24,-22C-22,-36 -2,-38 4,-28C14,-36 30,-28 28,-18C40,-16 40,-2 32,0Z") +
    S("M-24,-14C-20,-20 -12,-20 -8,-16M6,-20C12,-24 18,-22 20,-16", "#a9c97a", 2.2) +
      Ci(-16, -10, 3.6, RED, 1.3) + Ci(2, -20, 3.6, RED, 1.3) + Ci(18, -8, 3.6, RED, 1.3),
    P("#5f8f4f", "M0,-86C14,-60 15,-22 5,-8H-5C-15,-22 -14,-60 0,-86Z") + S("M0,-8V0", WD, 5) + S("M-5,-52C-6,-38 -6,-28 -4,-18", "#86b36f", 2.2),
    P(STONE, "M-12,0V-6H-8L-7,-40H7L8,-6H12V0Z") + P("#d98a62", "M-13,-44C-14,-56 14,-56 13,-44C10,-38 -10,-38 -13,-44Z") +
        P("#7fa650", "M-13,-54C-20,-64 -8,-74 0,-68C8,-74 20,-64 13,-54Z", 1.8) + Ci(-4, -61, 3, RED, 1.2) + Ci(6, -60, 3, RED, 1.2),
    P("#8fb35f", "M-26,0C-32,-10 -20,-20 -10,-15C-4,-24 12,-22 14,-13C26,-16 32,-4 24,0Z") + Ci(-12, -8, 3.2, "#fffaf0", 1.2) + Ci(4, -14, 3.2, "#fffaf0",
        1.2) + Ci(15, -6, 3.2, "#fffaf0", 1.2)];
FX.stroll = { set: "hortus", walk: true, pos: [0, 100], f: function (s) {
  var a = s.A, small = tight(s), v = w(s, -0.3, 0.2), go = Math.max(0, s.tt - s.V + 0.1) * 42, i, x, W = small ? 136 : 420, L = 2 * W, m = small ? 4 : 9, h,
      k, stay = s.at && s.at.a, th, g;
  if (!a.folk) { a.stand(s, a.x + 30 * Math.sin(s.L * 0.8) * v, s.in(a)); return; }
  if (stay) {
    /* in a place that is named he walks up and down */
    th = Math.max(0, s.tt - s.V + 0.3) * 0.62;
    x = 58 * Math.sin(th);
    a.p.x = 40 + x;
    a.p.f = Math.cos(th) >= 0 ? 1 : -1;
    a.walk(x * 1.1, v);
  } else {
    a.p.x = a.x;
    a.walk(go, v);
    /* (vases and cypresses between buildings, nothing at sea) */
    for (i = 0; i < m && !s.sea && !s.deck; i++) {
      x = ((i * L / m + 40 - go) % L + L) % L - W;
      g = clamp((W - Math.abs(x)) / 26, 0, 1);
      s.air.pic("bush" + i, BUSH[(s.at ? [2, 1, 2, 1] : [0, 1, 3, 2])[i % 4]], x, GY - 6, small && i % 4 === 1 ? 0.9 : 1.08, small ? g : 1, 0, s.c.back);
    }
  }
  /* hands behind the back */
  a.p.n = mix2(REST_N, [-15, -31], v);
  a.p.nb = 1;
  a.p.F = mix2(REST_F, [-2, -31], v);
  a.p.fb = -1;
  a.figs.forEach(function (f) {
    var back = v > 0.4 && !s.C, now = f.armN.g.nextSibling === f.torso;
    if (back !== now) { f.up.insertBefore(f.armN.g, back ? f.torso : null); }
  });
  k = Math.sin(s.L * 0.9);
  a.p.look = [k > 0 ? 0.9 : -0.9, -0.3];
  a.p.head = 4 * k * v;
  a.p.turn = 1.5 + 1.8 * k * v;
  a.p.lean = -4 * v;
  a.p.mouth = v > 0.4 ? "o" : "smile";
  a.p.blush = 0.8;
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -62);
  for (i = 0; i < 3; i++) {
    k = (s.L * 0.32 + i / 3) % 1;
    s.air.pic("note" + i, Pic.NOTE, h[0] + (a.p.f == null ? 1 : a.p.f) * (16 + 66 * k), h[1] - 4 - 46 * k + 5 * Math.sin(k * 9), 1.05 + 0.25 * k,
        v * Math.min(1, k * 6, (1 - k) * 4), 12 * Math.sin(k * 8));
  }
} };

/* ---------- what is put first: it stands high in front, the other low behind it */
function numeral(k) { return S(k > 1 ? "M-5,-7V7M5,-7V7M-10,-7H10M-10,7H10" : "M0,-9V9M-5,-9H5M-5,9H5", DR, 3.4); }
FX.prefer = { pos: [-112, 14], f: function (s) {
  var a = s.A, b = s.B, d = s.D, v = w(s, 0, 0.45, E.back), g = w(s, 0.5, 0.8), x, hb = b && b.folk ? 15 : 40, hd = b && b.folk ? 0 : 8;
  if (!b) { return; }
  /* (what floats is tall with its wreath: a lower step, so that the wreath stays clear of the verb) */
  if (b.fl === "a") { hb = 27; hd = 4; }
  b.x = d ? (tight(s) ? 2 : 10) : 60;
  if (d) {
    d.x = clamp(b.x + 100, 0, (tight(s) ? 168 : 206) - half(d));
    step(s, "stepD", d.x, Math.max(66, (d.wide || Math.min(100, d.w)) + 6), hd, v, "");
    onStep(s, d, hd, v, 0.86);
    if (d.folk) { d.f = -1; d.p.look = [0.8, -0.5]; d.p.mouth = g > 0.5 ? "flat" : "smile"; d.p.brow = -9 * g; }
  }
  step(s, "stepB", b.x, clamp((b.wide || b.w) + 4, 62, 150), hb, v, hb < 30 ? "<g transform=\"scale(" + (hb < 20 ? 0.7 : 0.95) + ")\">" + numeral(1) +
    "</g>" : numeral(1));
  onStep(s, b, hb, v, b.fl === "a" ? 1 : 1.12);
  if (b.folk) { T.happy(b.p, g); b.p.F = mix2(REST_F, [22, -76], g); b.f = -1; }
  laurel(s, b, w(s, 0.7, 1.05, E.back));
  s.air.burst("glad", s.V + 0.75, b.x, tight(s) ? 84 : b.folk ? GY - 128 - hb * 0.5 : b.top()[1]);
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  x = Math.min(-100, b.x - half(b) - half(a) - 14);
  x = Math.max(x, (tight(s) ? -168 : -206) + half(a));
  a.p.x = mix(a.x, x, w(s, -0.3, 0.1));
  /* he lifts it up, then he points at it */
  a.p.F = s.q < 0.5 ? mix2(REST_F, [33, -66], v) : mix2([33, -66], [39, -58], g);
  a.p.n = s.q < 0.5 ? mix2(REST_N, [22, -64], v) : mix2([22, -64], T.HEART, g);
  a.p.lean = 5 * v;
  a.p.look = [0.9, -0.5];
  T.happy(a.p, g);
} };

/* ---------- standing above the other */
FX.excel = { pos: [-98, 40], f: function (s) {
  var a = s.A, b = s.B || s.D, small = tight(s), v = w(s, 0, 0.45, E.back), g = w(s, 0.45, 0.8), h = (a.folk ? 30 : 48) - (small ? 10 : 0),
      wa = clamp((a.wide || a.w) + 8, 66, 150), y, r;
  /* (his head keeps clear of the verb at the top) */
  a.x = small ? (b ? -half(a) - 12 : 0) : Math.max(-210 + half(a), Math.min(b ? -98 : -84, -66 - half(a)));
  if (b) { b.x = Math.max(small ? 48 : 40, a.x + wa / 2 + half(b) + 14); }
  step(s, "low", b ? b.x : a.x + 54, b ? clamp((b.wide || b.w) + 6, 62, 150) : 110, 6, v, "");
  if (!b) { step(s, "low2", a.x - 54, 60, 6, v, ""); }
  step(s, "high", a.x, wa, h, v, numeral(1));
  onStep(s, a, h, v, 1.16);
  if (b) { onStep(s, b, 6, v, 0.92); }
  y = a.folk ? GY - h - 80 : a.mid()[1];
  r = a.folk ? clamp(half(a) * 0.8, 40, small ? 40 : 90) : a.w * 0.58 + 5;
  rays(s, "glory", a.x, y, r, r + (a.folk ? 13 : small ? 9 : 14), w(s, 0.8, 1.2));
  s.air.burst("glad", s.V + 0.7, a.x, small ? 78 : a.folk ? GY - 140 : a.top()[1]);
  if (a.folk) {
    T.happy(a.p, g);
    a.p.n = mix2(REST_N, [-19, -34], g);
    a.p.nb = -1;
    a.p.F = mix2(REST_F, [23, -77], g);
  }
  laurel(s, a, w(s, 0.6, 0.95, E.back), true);
  if (b && b.folk) {
    b.f = -1;
    b.p.look = [0.8, -1];
    b.p.head = -9 * g;
    b.p.mouth = g > 0.5 ? "o" : "smile";
    b.p.eyes = g > 0.5 ? "wide" : "open";
    b.p.F = mix2(REST_F, [17, -50], g);
  }
} };

/* ---------- he goes to meet the danger, the shield before him */
FX.face = { pos: [-130, 122], f: function (s) {
  var a = s.A, b = s.B, g = w(s, -0.2, 1), v = w(s, -0.5, 0), x, x1, h, i, k;
  if (!a.folk) { force2(s); return; }
  a.x = Math.max(a.x, (tight(s) ? -168 : -210) + half(a));
  if (b && tight(s)) { b.x = Math.min(b.x, 162 - half(b) * 1.18); }
  if (b) {
    if (b.folk) { b.p.brow = 14 * v; b.p.mouth = "shout"; b.p.F = mix2(REST_F, [30, -58], v); b.p.lean = 5 * v; } else {
      b.stand(s, b.x, s.in(b));
      k = 1.18 + 0.05 * Math.sin(s.L * 7) * v;
      if (b.fl === "a") { b.at(b.now[0] - 6 * Math.sin(s.L * 3.1) * v, b.now[1] - 4, b.now[2] * k, 3 * Math.sin(s.L * 6) * v); }
    }
  }
  x1 = b ? b.x - half(b) * (b.folk ? 1 : 1.18) - half(a) - 60 : 0;
  x1 = Math.max(x1, a.x + 20);
  x = mix(a.x, x1, g);
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - a.x, Math.min(1, g * 8, (1 - g) * 8)); } else if (g >= 1) { a.p.ln = [-11, 0, 0]; a.p.lf = [10, 0, 0]; }
  a.p.F = mix2(REST_F, [27, -47], v);
  a.p.n = mix2(REST_N, [-20, -37], v);
  a.p.nb = -1;
  a.p.lean = 6 * g;
  a.p.brow = 13 * v;
  a.p.mouth = v > 0.5 ? "flat" : "smile";
  a.p.look = [0.95, -0.1];
  a.commit(s.L);
  a.done = true;
  for (i = a.m - 1; i >= 0; i--) {
    if (i && a.m > 1) { continue; }
    h = a.pt(33, -44, i);
    s.air.pic("shield" + i, X.virtus[0], h[0] + 1, h[1], 0.95 * a.figs[i].sz * v, 1, 5 + 2 * Math.sin(s.L * 9) * g, s.c.front);
  }
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - 14, GY + 2, -1);
  if (!b) { return; }
  /* what comes from there breaks on the shield */
  h = a.pt(33, -44);
  k = w(s, 0.9, 1.1);
  s.air.waves("threat", k, b.x - half(b) * 1.18 - 4, b.folk ? GY - 66 : b.mid()[1], -1, "#d98a2b");
  s.air.pic("clash", S("M0,0L12,-13M2,8L17,4M-3,-9L2,-23", LINE, 6) + S("M0,0L12,-13M2,8L17,4M-3,-9L2,-23", GOLD, 3), h[0] + 26, h[1] - 14,
      k * (0.9 + 0.16 * Math.sin(s.L * 12)), 1, 8);
  s.air.burst("hit", s.V + 0.95, h[0] + 26, h[1] - 8, "spark", 0);
} };
/* (a thing or an idea in his place) */
function force2(s) { T.force(s); T.other(s); }

/* ---------- the sun breaks through */
var GRAY = X.nubes ? X.nubes[0].split("#fffaf0").join("#9aa7ad").split("#cfdadb").join("#c9d2d5") : "";
FX.shine = { set: "via", pos: [-14, 128], f: function (s) {
  var a = s.A, b = s.B, small = tight(s), v = w(s, -0.1, 1.2), g = w(s, 0.3, 1.5), x, y, h, ed = small ? 132 : 188, r;
  if (!small) {
    s.air.pic("gloom", '<rect x="-420" y="-20" width="840" height="290" fill="#4f5f6b"/>', 0, 0, 1, 0.42 * (1 - w(s, 0.2, 1.3)), 0, s.c.marks);
  }
  if (a.folk) {
    /* a face that clears up */
    a.p.mouth = v > 0.5 ? "open" : "frown";
    a.p.brow = -12 * (1 - v);
    if (v > 0.6) { a.p.eyes = "happy"; a.p.blush = 1; }
    x = a.x;
    y = GY - 80;
    r = 48;
  } else {
    a.unblock();
    r = a.w / 2 * (small ? 1.25 : 1.5);
    x = mix(b ? 62 : small ? 104 : 178, a.x, v);
    y = mix(GY + 6, 116, Math.sin(v * Math.PI / 2)) + 2 * Math.sin(s.L * 1.4);
    a.at(x, y, (small ? 1.25 : 1.5) * (0.7 + 0.3 * v) * s.in(a) * (1 + 0.02 * Math.sin(s.L * 3)), 8 * Math.sin(s.L * 0.6));
  }
  s.air.pic("glow", '<circle r="' + n(r + (small ? 27 : 40)) + '" fill="#fff3b0" opacity=".55"/><circle r="' + n(r + (small ? 13 : 18)) +
      '" fill="#ffe88f" opacity=".6"/>', x, y, 0.4 + 0.6 * g, g, 0, s.c.back);
  rays(s, "beams", x, y, r + 5, r + 21, g);
  /* the clouds make way and pout */
  [[-66, 96, -ed, 1.35], [6, 82, small ? -84 : -112, 1.15], [72, 100, ed, 1.45]].forEach(function (c, i) {
    var q = w(s, 0.15 + 0.1 * (2 - i), 1.25 + 0.1 * (2 - i));
    s.air.pic("cloud" + i, GRAY + S("M-8,1h4M5,1h4M-3,7Q0.500,3.500 4,7", LINE, 1.9), mix(c[0], c[2], q) + 3 * Math.sin(s.L * 0.9 + i),
        mix(c[1], [80, 66, 84][i], q), c[3] * mix(1.25, small ? 0.5 : 0.66, q),
      (i === 1 ? 1 - q : 1 - 0.25 * q) * (0.4 + 0.6 * u(s.t, 0, 0.3)), 0, s.c.fx);
  });
  if (b) {
    T.other(s);
    if (b.folk) { b.p.eyes = g > 0.8 ? "happy" : "open"; b.p.mouth = g > 0.8 ? "open" : "flat"; b.p.look = [0.7, -0.9]; b.p.F = mix2(REST_F, [22, -72], g);
        return; }
    h = b.now;
    b.at(h[0], b.fl === "a" ? GY - 44 : h[1], h[2] * (1 + 0.14 * g));
    h = b.mid();
    s.air.pic("veil", GRAY, h[0] - 4 - 40 * g, h[1] - 2 - 10 * g, 1.2, 1 - g, 0, s.c.fx);
    s.air.burst("clear", s.V + 1.2, h[0], b.top()[1]);
  }
} };

/* ---------- driven out */
/* "librum exigere": to bring a work to its end. The last line is written, then it is done */
var PAGE = S("M-22,34L-30,82M22,34L30,82M0,34V80", WD, 4.6) + P(C.CREAM, "M-32,-42Q0,-49 32,-42V42Q0,35 -32,42Z", 2) +
  S("M-23,-31Q0,-36 23,-31M-23,-19Q0,-24 23,-19M-23,-7Q0,-12 23,-7M-23,5Q0,0 23,5", "#8a6a44", 2.8) +
  '<path data-l="1" fill="none" stroke="' + RED + '" stroke-width="3.400" stroke-linecap="round"/>' +
  P("#e2a93c", "M-40,-50H-30V50H-40Z", 2) + P("#e2a93c", "M30,-50H40V50H30Z", 2);
function finish(s, a, b) {
  var v = w(s, -0.2, 0.1), g = w(s, 0.1, 1.05, E.lin), up = w(s, 1.2, 1.5, E.back), x = 42, y = GY - 78, z = a.figs[0].sz, i, d = "M-23,18", e, p, h;
  a.x = -20 - (a.wide - 52 * z) / 2;
  a.f = 1;
  if (b.unblock) { b.unblock(); }
  b.at(x, y, 1.7, 0, 0);
  e = s.air.pic("page", PAGE, x, y, s.in(b), 1, 0, s.c.back).querySelector("[data-l]");
  for (i = 0; i < 8 * g; i++) { d += "q2.300," + (i % 2 ? 4.5 : -4.5) + " " + n(4.6 * Math.min(1, 8 * g - i)) + ",0"; }
  e.setAttribute("d", d);
  e.style.display = g > 0.01 ? "" : "none";
  /* the hand goes along the line */
  p = [x - 23 + 30 * g, y + 20];
  a.p.F = mix2(REST_F, mix2([(p[0] - a.x) / z, (p[1] - GY) / z], [25, -80], up), v);
  a.p.n = mix2(REST_N, mix2([-15, -34], [-26, -76], up), v);
  a.p.lean = 7 * v * (1 - up);
  a.p.look = up > 0.5 ? [0.7, -0.2] : [0.9, 0.5];
  a.p.mouth = "smile";
  if (up > 0.5) { T.happy(a.p, 1); a.p.sky = hop(s.t, s.V + 1.3, 9); }
  a.commit(s.L);
  a.done = true;
  h = a.handF();
  s.air.pic("quill", P("#fffaf0", "M0,0C4,-10 12,-22 24,-28C24,-16 14,-6 3,-1Z", 1.7) + S("M0,0L18,-22", "#b9a987", 1.4), h[0] + 1, h[1] + 1, 1.15, v, 0,
    s.c.front);
  s.air.pic("done", '<g transform="scale(1.750)">' + Pic.SIGN.salvus + "</g>", x + 34, y + 36, up, 1, 0, s.c.front);
  s.air.burst("glad", s.V + 1.3, x + 6, y - 44);
}
FX.expel = { set: "via", pos: [-92, -22], walk: true, f: function (s) {
  var a = s.A, b = s.B, small = tight(s), v = w(s, -0.35, 0), g = w(s, 0.02, 1.35, E.out), xb, x1, x, h, r;
  if (!b) { return; }
  if (a.folk && !b.folk && /^(liber|carmen|fabula|opus|monumentum)$/.test(b.o.art)) { finish(s, a, b); return; }
  a.x = s.from ? -84 : -92;
  a.x = Math.min(a.x, -58 - half(a) * 0.6);
  a.x = Math.max(a.x, (small ? -166 : -204) + half(a));
  xb = (a.folk ? a.x + half(a) + 34 : a.x + a.w / 2 + 20) + half(b) - 8;
  /* (the small sign of a thing hangs at its corner and must not touch what it drives away) */
  if (!a.folk && s.signs.some(function (o) { return o.e === a; })) { xb += 26; }
  x1 = s.to ? s.to.x - 50 : Math.min(142, (small ? 158 : 206) - half(b));
  x = mix(xb, x1, g);
  if (a.folk) {
    a.f = 1;
    a.p.x = a.x + 16 * w(s, -0.1, 0.15);
    a.p.F = mix2(REST_F, [38, -53], v);
    a.p.n = mix2(REST_N, [27, -45], v);
    a.p.lean = 12 * v * (1 - 0.35 * w(s, 0.7, 1.2));
    a.p.lf = [mix(6, 14, v), 0, 0];
    a.p.ln = [mix(-6, -13, v), 0, 0];
    a.p.brow = 14 * v;
    a.p.mouth = v > 0.5 ? "grit" : "flat";
    if (s.q > 1) { a.p.mouth = "flat"; }
  } else {
    T.force(s);
  }
  s.air.dust(g > 0.02 && g < 0.97 ? 0.8 : 0, x - 18, GY + 2, -1);
  if (!b.folk) {
    b.stand(s, xb, s.in(b));
    b.unblock();
    b.at(x, b.now[1] - 10 * Math.abs(Math.sin(g * 9)) * (1 - g), b.now[2], 10 * Math.sin(g * 9) * (1 - g) + 7 * g);
    s.air.pic("shove", S("M0,0H-26M-4,-17H-34M-4,17H-30", "#fffaf0", 5.4) + S("M0,0H-26M-4,-17H-34M-4,17H-30", RED, 2.8), x - half(b) - 8, b.mid()[1], 1,
        w(s, 0.3, 0.7));
    return;
  }
  b.f = 1;
  b.p.x = x;
  r = (1 - g) * w(s, 0, 0.12);
  b.p.each = function (q, i, fig) {
    delete q.ln;
    delete q.lf;
    if (s.q > 0 && g < 0.985) { G.walk(q, (x - xb) * 1.4 + i * 7, 1, fig.sz); } else if (g >= 0.985) { q.ln = [-12, 2, 22]; q.lf = [10, 0, 0]; }
    q.sky = 12 * Math.abs(Math.sin(g * 8 + i)) * (1 - g);
  };
  b.p.lean = mix(0, 11, w(s, 0, 0.2)) + 8 * r;
  b.p.look = [-0.95, -0.1];
  b.p.head = -9 * w(s, 0, 0.3);
  b.p.turn = 1.5 - 4.5 * w(s, 0.1, 0.4);
  b.p.brow = -14 * w(s, 0, 0.2);
  b.p.mouth = s.q > 1 ? "frown" : s.q > 0 ? "o" : "smile";
  b.p.n = mix2(REST_N, [-2, -43], v);
  b.p.F = mix2(REST_F, mix2([20, -30], [30, -58], r), v);
  b.commit(s.L);
  b.done = true;
  h = b.pt(-2, -43, b.m - 1);
  bundle(s, h, 1, s.in(b), 0);
  h = b.pt(-24, -30, b.m - 1);
  s.air.pic("shove", S("M0,0H-22M-3,-15H-30M-3,15H-26", "#fffaf0", 5.4) + S("M0,0H-22M-3,-15H-30M-3,15H-26", RED, 2.8), h[0] - 10, h[1] + 14, 1,
      w(s, 0.3, 0.7));
} };

/* ---------- it hurts: the head, the belly */
var THROB = '<path d="' + K.star(0, 0, 15, 7, 8) + '" fill="#e8483f" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/><path d="' +
    K.star(0, 0, 7.5, 3.6, 8) + '" fill="' + GOLD + '"/>',
  DROP = '<path d="M0,-7C5,0 5,5 0,5C-5,5 -5,0 0,-7Z" fill="#8fd0e6" stroke="' + LINE + '" stroke-width="1.500"/>';
FX.hurt = { f: function (s) {
  var a = s.A, v = w(s, 0, 0.3), ph = 0.5 + 0.5 * Math.sin(s.L * 7), i, h, t;
  if (!a.folk) {
    a.stand(s, a.x, s.in(a));
    h = a.now;
    a.at(h[0] + 1.6 * Math.sin(s.L * 21) * v, h[1], h[2] * (1 + 0.04 * ph * v));
    s.air.pic("throb0", THROB, h[0] + a.w * 0.34, a.top()[1] + 6, (1.05 + 0.25 * ph) * v, 1, 6 * Math.sin(s.L * 3));
    s.air.waves("ow", v, a.x + a.w / 2 + 4, a.mid()[1], 1, "#e8483f");
    s.air.waves("ow2", v, a.x - a.w / 2 - 4, a.mid()[1], -1, "#e8483f");
    return;
  }
  a.p.brow = -17 * v;
  a.p.blush = 0.42;
  a.p.each = function (q, i) {
    if (i % 2) {
      q.F = mix2(REST_F, [7, -37], v);
      q.n = mix2(REST_N, [2, -31], v);
      q.lean = 9 * v;
      q.mouth = v > 0.4 ? "wobble" : "smile";
      q.look = [0.2, 0.9];
    } else {
      q.F = mix2(REST_F, [24, -79], v);
      q.n = mix2(REST_N, [-24, -79], v);
      q.nb = -1;
      q.head = 5 * Math.sin(s.L * 2.4) * v;
      q.lean = -3 * v;
      q.eyes = v > 0.5 ? "shut" : "open";
      q.mouth = v > 0.4 ? "grit" : "smile";
    }
    q.ddx = a.off(i) * 0.45;
  };
  a.commit(s.L);
  a.done = true;
  for (i = 0; i < a.m; i++) {
    h = i % 2 ? a.pt(17, -31, i) : a.pt(6, -101, i);
    s.air.pic("throb" + i, THROB + (i % 2 ? "" : S("M-20,-8L-27,-12M20,-8L27,-12M0,-19V-26", "#e8483f", 3.6)), h[0], h[1], (0.88 + 0.24 * ph) * v, 1,
        8 * Math.sin(s.L * 3 + i));
    t = (s.L * 0.7 + i * 0.4) % 1;
    h = a.pt(-14, -63, i);
    s.air.pic("tear" + i, DROP, h[0] - 5 * t, h[1] + 24 * t * t, 1, w(s, 0.4, 0.7) * Math.min(1, t * 6, (1 - t) * 4));
  }
} };

/* ---------- to stay for the night */
function dark(s, v) { s.air.pic("dark", '<rect x="-420" y="-20" width="840" height="290" fill="#1d2f4d"/>', 0, 0, 1, 0.62 * v, 0, s.c.marks); }
/* "nocte dormīmus": it is dark, with the moon and the stars */
var lies = FX.lie.f;
FX.lie.f = function (s) {
  var v = u(s.t, s.V - 0.9, s.V + 0.1);
  lies(s);
  if (tight(s) || !s.play || s.play.key !== "lie" || !s.play.words.some(function (w) { return w.lemma === "nox" && w.r === "abl"; })) { return; }
  dark(s, v);
  s.air.pic("moon", P("#fff3c4", "M9,-24C-14,-23 -25,4 -10,20C1,30 18,27 25,15C7,18 -8,0 9,-24Z", 1.9), 150, 78, 1.1, v, 0, s.c.back);
  [[-150, 60, 0.24], [-108, 88, 0.16], [-62, 58, 0.2], [58, 92, 0.17], [104, 62, 0.24], [188, 62, 0.18], [-190, 98, 0.17], [250, 60, 0.22], [-250, 56, 0.2]].forEach(function (q, i) {
    s.air.pic("star" + i, '<path d="' + K.star(0, 1, 27, 11.5) + '" fill="' + GOLD + '"/>', q[0], q[1], q[2] * (1 + 0.16 * Math.sin(s.L * 2.4 + i * 1.9)), v, 0, s.c.back);
  });
};
FX.stopover = { set: "via", f: function (s) {
  var a = s.A, small = tight(s), v = u(s.t, s.V - 0.9, s.V + 0.1), i, x, y, st;
  FX.lie.f(s);
  if (a.folk) { a.p.ddx = undefined; }
  x = a.x;
  if (!small) { dark(s, v); }
  /* a piece of the night, with the moon and the stars in it */
  s.air.pic("sky", (small ? '<path d="' + G.puff(74, 30, 13) + '" fill="#2c4263" stroke="' + LINE + '" stroke-width="2"/>' : "") +
    P("#fff3c4", "M9,-24C-14,-23 -25,4 -10,20C1,30 18,27 25,15C7,18 -8,0 9,-24Z", 1.9), x + (small ? 46 : 74), small ? 74 : 70, small ? 0.82 : 1.05, v, 0,
        s.c.back);
  st = small ? [[2, 66, 0.2], [82, 62, 0.22], [92, 84, 0.16], [-4, 86, 0.15]] : [[-150, 60, 0.24], [-108, 88, 0.16], [-62, 52, 0.2], [18, 74, 0.17],
      [134, 56, 0.24], [168, 92, 0.18], [-190, 98, 0.17],
    [250, 60, 0.22], [310, 90, 0.18], [-250, 56, 0.2], [-316, 86, 0.22]];
  st.forEach(function (q, i) {
    s.air.pic("star" + i, '<path d="' + K.star(0, 1, 27, 11.5) + '" fill="' + GOLD + '"/>', q[0] + (small ? x : 0), q[1],
        q[2] * (1 + 0.16 * Math.sin(s.L * 2.4 + i * 1.9)), v, 0, s.c.back);
  });
  /* the inn with a light in its window */
  if (!(s.at && s.at.a)) {
    s.air.pic("inn", Pic.house(62, 46, "#cdb48a", "#a34a2a") + Pic.R(14, -36, 13, 13, GOLD, 1, 1.8) + S("M20.500,-36V-23M14,-29.500H27", LINE, 1.4) +
        Pic.R(-27, -36, 13, 13, GOLD, 1, 1.8) +
      S("M-20.500,-36V-23M-27,-29.500H-14", LINE, 1.4), x - (small ? 86 : 118) - (a.m > 1 && !small ? 16 : 0), GY - 10, small ? 0.95 : 1.3, 1, 0, s.c.back);
  }
  if (!a.folk) { return; }
  /* the breath of a sleeper */
  y = GY + 4;
  for (i = 0; i < 3; i++) {
    st = (s.L * 0.35 + i / 3) % 1;
    s.air.pic("zz" + i, S("M-5,-6H5L-5,6H5", LINE, 6) + S("M-5,-6H5L-5,6H5", "#fffaf0", 3), x - 34 + (small ? 8 : 22) * st,
        y - 60 - (small ? 32 : 46) * st - (a.m - 1) * 20, (small ? 0.6 : 0.7) + (small ? 0.6 : 1) * st, Math.sin(Math.PI * st) * w(s, 0, 0.3));
  }
} };

/* ---------- to go, and no more is said: away to the right, from the one who speaks or thinks, whole from the first moment. "peregrīnor": with a bundle,
   to a land of palms and elephants */
var PALM = K.stem("M0,2C5,-24 3,-46 10,-66", WD, 6) + [[-3, -68, 14], [24, -66, -14], [2, -77, 58], [18, -77, 122], [10, -80, 90]].map(function (q) {
  return K.leaf(q[0], q[1], q[2], 1.9); }).join("");
/* "ante tē": who goes after them */
function after(s) {
  var q = s.play, r = null;
  (q ? q.m.more : []).forEach(function (x) {
    var t = x[0].map(function (i) { return String(q.words[i].w).toLowerCase(); }).join(" ");
    if (/^ante (tē|vōs)$/.test(t)) { r = /vōs/.test(t) ? 2 : 1; }
  });
  return r;
}
FX.go = { set: "via", walk: true, f: function (s) {
  var a = s.A, small = tight(s), abroad = s.play && s.play.V.lem === "peregrīnor", t = after(s), hw = half(a), mt = mate(s), lim = small ? 168 : 206,
    x1 = small ? (abroad ? -4 : 62) : (abroad ? 10 : 122), x0 = Math.max(small ? (abroad ? -72 : -60) : -126, -lim + hw + mt), g = w(s, -0.1, 1.6, E.sine),
    x = mix(x0, x1, g), v = w(s, 1.1, 1.6), i = a.m - 1, b, p, k;
  if (!a.folk) { a.stand(s, a.x, s.in(a)); return; }
  s.span = [x0 - hw - mt - (abroad ? 36 : 4), abroad ? 160 : x1 + hw + 6, 0];
  function stride(q, k, fig, on, way) {
    if (on > 0 && on < 1) { G.walk(q, Math.abs(way) + k * 7, Math.min(1, on * 9, (1 - on) * 9), fig.sz); }
    if (on >= 1) { q.ln = [-11, 1.5, 15]; q.lf = [10, 0, 0]; q.lean = (q.lean || 0) + 3; }
  }
  a.f = 1;
  a.p.x = x;
  a.p.mouth = "open";
  a.p.look = [0.95, -0.1];
  if (g >= 1) { a.p.eyes = "happy"; }
  if (v > 0) { a.p.F = mix2(REST_F, [33, -52], v); }
  a.p.each = function (q, k, fig) { stride(q, k, fig, g, x - x0); };
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - hw - mt, GY + 2, -1);
  if (abroad) {
    a.p.n = [-3, -43];
    a.commit(s.L);
    a.done = true;
    bundle(s, a.pt(-3, -43, i), 1, 1, i);
    p = small ? 106 : 140;
    s.air.pic("palm", PALM, p + 14, GY - 8, 1.3, 1, 1.2 * Math.sin(s.L * 1.3), s.c.back);
    s.air.pic("far", X.elephantus[0], p, GY + 3, 0.8, 1, 0, s.c.back).setAttribute("transform", "translate(" + p + " " + (GY + 3) + ") scale(-.8 .8)");
  }
  k = x1 - hw - mt - 4;
  if (!small && k - x0 > 60) { trail(s, "gone", "M" + n(x0 - 20) + "," + (GY + 12) + "H" + n(k - 10), w(s, 0.7, 1.2), [k, GY + 12, 0]); }
  if (!t) { return; }
  /* the other one is still on his way behind them; over their heads who is the first and who the second */
  b = s.air.get("after", function () { return new T.Folk(s.c.fig, { kind: "folk", who: ["tu", "tu2"], num: t, adj: [], all: [] }); });
  g = w(s, 0.5, 2.1, E.sine);
  b.p = { x: mix(-206 + half(b), -48 - half(b), g), mouth: "smile", look: [0.95, -0.1], f: 1 };
  p = b.p.x + 206 - half(b);
  b.p.each = function (q, k, fig) { stride(q, k, fig, g, p); };
  b.commit(s.L);
  [[a, "o1", 0.9], [b, "o2", 1.7]].forEach(function (q) {
    p = q[0].top();
    s.air.pic(q[1], A.Pic.SIGN[q[1]], p[0], p[1] - 15, w(s, q[2], q[2] + 0.35, E.back), 1);
  });
} };

/* ---------- doors: one goes out, one goes in. side: where the wall stands before whoever is inside (-1 left, 1 right) */
var HOUSE = /^(casa|ludus|domus|villa|taberna|templum|carcer|curia|theatrum)/,
    WALL = /^(urbs|roma|civitas|arx|porta|castra|oppidum|moenia|murus|graecia|italia|patria)/;
function door(s, x, side, kind, open) {
  var gate = kind === "gate", f = gate ? STONE : "#f3e0b8", top = 128, hole = gate ? "M-31,0V-90C-31,-126 31,-126 31,-90V0Z" : "M-31,0V-118H31V0Z",
      o = 65 * side, i = -53 * side, L0 = Math.min(o, i),
    W = 118, h, b, k, q = "";
  if (gate) {
    for (k = 0; k < 4; k++) { q += "v-9h13.100v9h13.100"; }
    h = P(f, "M" + L0 + ",0V" + -top + q + "v-9h13.100V0Z");
  } else {
    h = P(f, "M" + L0 + ",0V" + -top + "h" + W + "V0Z") + P("#c8653f", "M" + (L0 - 7) + "," + (4 - top) + "L" + (L0 + 9) + "," + (-top - 17) + "H" +
        (L0 + W - 9) + "L" + (L0 + W + 7) + "," + (4 - top) + "Z") +
      S("M" + (L0 + 14) + "," + (-top + 1) + "L" + (L0 + 22) + "," + (-top - 14) + "M" + (L0 + 37) + "," + (-top + 1) + "L" + (L0 + 41) + "," + (-top - 14) +
          "M" + (L0 + 60) + "," + (-top + 1) + "V" + (-top - 14) + "M" +
      (L0 + 83) + "," + (-top + 1) + "L" + (L0 + 79) + "," + (-top - 14) + "M" + (L0 + 105) + "," + (-top + 1) + "L" + (L0 + 98) + "," + (-top - 14),
          "#8e3f22", 1.6, 0.7);
  }
  b = s.air.pic("door", h + P("#5a3b24", hole) + P("#3f2817", gate ? "M-31,0V-90C-31,-126 31,-126 31,-90V-14H-31Z" : "M-31,-14V-118H31V-14Z", 0) +
      S("M-31,-14H31", "#2a1a10", 1.4) +
    '<g data-l="1">' + P("#93603a", gate ? "M0,0V-90C0,-126 62,-126 62,-90V0Z" : "M0,0V-118H62V0Z") + S("M20,-2V-104M41,-2V-104", WD, 2) +
        S("M4,-28H58M4,-84H58", WD, 4) + Ci(52, -54, 3.6, BRASS, 1.6) + "</g>" +
    P(STONE2, "M-38,8L-33,0H33L38,8Z", 1.8), x, GY, 1, 1, 0, s.c.back);
  /* the leaf turns on the other side */
  b.querySelector("[data-l]").setAttribute("transform", "translate(" + -31 * side + " 0) scale(" + n(side * mix(1, -0.33, open)) + " 1) skewY(" +
      n(7 * open) + ")");
  s.air.pic("jamb", '<path d="M' + 31 * side + ",0V" + (gate ? -94 : -118) + "V" + (3 - top) + "H" + o + 'V0Z" fill="' + f + '"/>' + S("M" + 31 * side +
      ",0V" + (gate ? -91 : -118) + "M" + o + "," + (3 - top) + "V0H" + 31 * side, LINE, 2.1) +
    (gate ? S("M" + 40 * side + ",-30H" + 54 * side + "M" + 46 * side + ",-62H" + 60 * side + "M" + 40 * side + ",-100H" + 52 * side, SHADE, 2) : S("M" +
        38 * side + ",-8H" + 58 * side, "#d9c08c", 2)), x, GY, 1, 1, 0, s.c.front);
}
/* where the door stands, and what of the place itself is seen: a town looks over its wall; a wood or a field has no door */
function place(s, e, x, side, open) {
  var art = e && e.o ? e.o.art : "", kind = !e || HOUSE.test(art) ? "house" : WALL.test(art) ? "gate" : e.folk ? "" : "open";
  if (!kind) { kind = "house"; }
  if (e && e.fl === "a") { kind = "gate"; }
  if (kind === "open") {
    e.at(x, GY - 4, tight(s) ? 0.86 : 1);
    /* the first trees of a wood stand before him */
    if (art === "silva") { s.air.pic("woods", '<g transform="scale(' + -side + ' 1)">' + X.silva[0] + "</g>", x + (tight(s) ? 24 : 38) * side, GY + 5,
        tight(s) ? 0.9 : 1.08, 1, 0, s.c.front); }
    return kind;
  }
  if (e && !e.folk) {
    if (e.fl === "a") {
      e.unblock();
      if (tight(s)) { e.at(x + 6 * side, GY - 124, 0.6); } else { e.at(x + 6 * side, GY - 122 - e.dn * 0.72, 0.84); }
    } else if (kind === "gate" && !tight(s) && art !== "porta") {
      e.at(x + 6 * side, GY - 110, 0.62);
    } else {
      e.at(x, GY - 4, 1, 0, 0);
    }
  }
  door(s, x, side, kind, open);
  return kind;
}
FX.goout = { set: "via", pos: [-136, 100], walk: true, f: function (s) {
  var a = s.A, small = tight(s), src = s.from || (s.B && !s.B.folk ? s.B : null), kind, x1, g,
    xd = small ? -98 : s.doorX || (s.nest ? -158 : -136), v = w(s, 1.2, 1.6);
  if (!s.from && s.B && s.B.folk) { s.B.x = small ? 120 : 150; }
  if (src && src !== s.from) { src.stand(s, xd, s.in(src)); src.unblock(); }
  kind = place(s, src && src.folk ? null : src, xd, -1, u(s.t, s.V - 1.1, s.V - 0.5));
  s.span = [xd - 74, xd + 60, kind === "open" ? 0 : 150];
  /* (beside a cloud he stops in front of the door) */
  x1 = s.nest ? -106 - (a.wide - 60) / 2 : s.to ? s.to.x - 44 - half(a) * 0.6 : Math.min(66 + mate(s) / 2, (small ? 166 : 200) - half(a));
  if (!a.folk) {
    g = w(s, -0.1, 1.4);
    a.stand(s, a.x, 1);
    a.unblock();
    a.at(mix(xd, x1, g), a.now[1], mix(0.8, 1, g), 0, s.q < -0.4 ? 0 : 1);
  } else {
    a.x = xd;
    g = w(s, 0, 1.5);
    a.p.x = mix(xd - 12, x1, g);
    a.p.mouth = "open";
    a.p.look = [0.9 - 1.8 * v, 0];
    if (v > 0) { a.p.n = mix2(REST_N, [-23, -76 + 5 * Math.sin(s.L * 9)], v); a.p.nb = -1; }
    if (kind === "open") { a.p.s = (a.grow || 1) * mix(0.45, 1, g); }
    ways(s, a, function (i, o) {
      var x0 = xd - 27, e = x1 + o, d = 0.26 * i, k = w(s, 0.05 + d, 1.45 + 0.7 * d), x = mix(x0, e, k);
      return { x: x, up: kind === "open" ? 8 * (1 - k) : 0, walked: x - x0, amt: k > 0 && k < 1 ? Math.min(1, k * 9, (1 - k) * 9) : 0, hide: s.q < (i ? d +
          0.02 : -0.62) };
    });
    s.air.dust(a.p.x - half(a) > xd + 70 && g < 0.98 ? 0.6 : 0, a.p.x - half(a), GY + 2, -1);
  }
  g = x1 - half(a) - mate(s) - 2;
  if (g - 9 > xd + 58 && !s.nest && !small) { trail(s, "out", "M" + (xd + 12) + "," + (GY + 12) + "H" + n(g - 9), w(s, 0.9, 1.4), [g, GY + 12, 0]); }
} };
FX.goin = { set: "via", pos: [-130, 120], walk: true, f: function (s) {
  var a = s.A, small = tight(s), aim = s.to || (s.B && !s.B.folk ? s.B : null), xd = small ? 97 : 128, m = a.m || 1, kind, x0 = (small ? -166 : -196) +
      half(a), xe, g, v = w(s, 1.15, 1.5), sp, h, l;
  if (aim && aim !== s.to) { aim.stand(s, xd, s.in(aim)); aim.unblock(); }
  kind = place(s, aim && aim.folk ? null : aim, xd, 1, u(s.t, s.V - 0.6, s.V));
  s.span = [xd - 60, xd + 74, kind === "open" ? 0 : 150];
  if (s.to && s.to.folk) { s.to.show(0); }
  if (s.from) { x0 = s.from.x + 40; }
  xe = kind === "open" ? xd - 6 : xd + (m > 1 ? 22 : 14);
  /* (the name of the place stays behind the one who goes in) */
  if (aim && aim.now && kind !== "open") { aim.now = [Math.max(aim.now[0], xe + 16), aim.now[1], aim.now[2]]; }
  if (!a.folk) {
    g = w(s, -0.1, 1.4);
    a.stand(s, a.x, 1);
    a.unblock();
    a.at(mix(x0, xe, g), a.now[1], s.in(a) * mix(1, kind === "open" ? 0.6 : 0.85, g));
  } else {
    sp = m > 2 ? 47 : 54;
    a.p.x = mix(x0, xe - (m - 1) / 2 * sp, w(s, -0.2, 1.3));
    a.p.mouth = "open";
    a.p.look = [0.9 - 1.85 * v, 0];
    if (v > 0) { a.p.n = mix2(REST_N, [-23, -76 + 5 * Math.sin(s.L * 9)], v); a.p.nb = -1; a.p.blush = 0.9; }
    if (kind === "open") { a.p.s = (a.grow || 1) * mix(1, small ? 0.72 : 0.84, w(s, 0, 1.3)); }
    ways(s, a, function (i, o) {
      var s0 = x0 + o, e = xe - i * sp * (kind === "open" ? 0.8 : 1), k = w(s, -0.25 + 0.12 * i, 1.25 + 0.1 * i), x = mix(s0, e, k), q = {};
      if (k >= 1) { q.ln = [-10, 1.5, 14]; q.lf = [9, 0, 0]; }
      return { x: x, up: kind === "open" ? 9 * k : 0, walked: x - s0, amt: k > 0 && k < 1 ? Math.min(1, k * 9, (1 - k) * 9) : 0, q: q };
    });
    g = w(s, -0.2, 1.3);
    s.air.dust(g > 0.05 && g < 0.95 ? 0.6 : 0, a.p.x - half(a), GY + 2, -1);
  }
  h = xe - (m - 1 + (s.C ? s.C.m || 1 : 0)) * (sp || 0) - 32;
  l = Math.max(small ? -150 : -186, h - 150);
  if (h - l > 40) { trail(s, "in", "M" + n(l) + "," + (GY + 12) + "H" + n(h - 10), w(s, 0.8, 1.3), [h, GY + 12, 0]); }
} };
})(window);
