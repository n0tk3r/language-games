/* Three kinds of questions (2.45): "Audīsne?", "Nōnne audīs?", "Num audīs?". The scene of the statement plays before a large question
   mark, and the small word stands on a plate beside the verb. -ne leaves the answer open; nōnne hopes for a yes: a green tick comes to
   the question mark, and they nod; num hopes for a no: a red cross comes, and they shake their heads. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play; if (!Y || !A.read) { return; }
var Lex = A.Lex, Pic = A.Pic, SIGN = Pic.SIGN, K = A.Cast, G = A.Stg, T = A.Bits, C = K.C, LINE = C.LINE, S = K.S, n = K.n, grp = K.grp, u = G.u, E = G.E, GY = T.GY;
var FONT = "font-family=\"'Alegreya Variable',Alegreya,Georgia,serif\"";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function mark(f) { return '<text x="0" y="6" text-anchor="middle" font-size="17" font-weight="800" fill="' + (f || "#fff") + '" font-family="Georgia,serif">?</text>'; }
var YES = S("M-6,0L-1.500,5L7,-6", "#fff", 3.8), NO = S("M-5.500,-5.500L5.500,5.500M5.500,-5.500L-5.500,5.500", "#fff", 3.8), GREEN = "#3f7a3c", RED = "#c1272d", BLUE = "#2f6d80";
SIGN["ask-open"] = Pic.B(mark(), BLUE);
SIGN["ask-yes"] = '<g transform="translate(-2 -1) scale(.880)">' + Pic.B(mark(), BLUE) + '</g><g transform="translate(6 6) scale(.520)">' + Pic.B(YES, GREEN) + "</g>";
SIGN["ask-no"] = '<g transform="translate(-2 -1) scale(.880)">' + Pic.B(mark(), BLUE) + '</g><g transform="translate(6 6) scale(.520)">' + Pic.B(NO, RED) + "</g>";
/* which question it is: { kind, i: the word, ne: true if it hangs on that word } */
function kind(W, en) {
  var w = W[0], v, z;
  if (!w || !/\?\s*(<\/[a-z]+>)?\s*$/.test(en || "")) { return null; }
  if (w.lemma === "nōnne") { return { kind: "yes", i: 0 }; }
  if (w.lemma === "num" && !w.r) { return { kind: "no", i: 0 }; }
  if (w.lemma === "ubi" && !w.r) { return { kind: "open", i: 0, where: true }; }
  v = low(w.w);
  if (!/ne$/.test(v)) { return null; }
  z = v.slice(0, -2);
  if (w.r === "verb" ? A.form(w.lemma, z) : w.r && !(/^abl|means|where|time|manner|accomp|sep|from|agent/.test(w.r))) { return { kind: "open", i: 0, ne: z.length }; }
  return null;
}
var HOOK = "M-29,-34C-29,-70 31,-70 29,-32C28,-10 0,-10 0,22";
var stage0 = A.stage;
/* what the sentences say about their words by the English beside them: the sentences built from tiles do not mark a subjunctive;
   "vereor" is to be afraid of or to respect; "alone"; and a stone is moved with both hands */
function told(W, J, en) {
  var out = W, cl = J && J.l && J.l.some(function (l) { return l[2] === "cl"; });
  function set(i, k, v) { var z, o; if (out === W) { out = W.slice(); } if (out[i] === W[i]) { o = {}; for (z in W[i]) { o[z] = W[i][z]; } out[i] = o; } out[i][k] = v; }
  W.forEach(function (x, i) {
    if (x.r === "verb" && !x.tag && cl && !A.form(x.lemma, x.w) && A.forms && A.forms(x.lemma, low(x.w)).some(function (f) { return f.sub; })) { set(i, "tag", "subjunctive"); }
    if (x.r === "verb" && x.lemma === "vereor" && /\brespect/i.test(en || "")) { set(i, "deed", "respect"); }
    if (x.lemma === "sōlus" && x.r === "nom" && /\balone\b/i.test(en || "") && J && J.l && J.l.some(function (l) { return l[1] === i && W[l[0]].lemma === "sum"; })) { set(i, "lemma", "all alone"); }
    if (x.r === "verb" && x.lemma === "moveō" && /\bmoved?\b/i.test(en || "") && W.some(function (y) { return y.r === "acc" && /^(saxum|mēnsa|nāvis|arbor)$/.test(y.lemma); })) { set(i, "deed", "shove"); }
  });
  return out;
}
/* "opīnāmur rēgem iūstum esse", built from tiles: the king is the one who is just */
function just(W, J) {
  var L = J && J.l, e = -1, a = -1, b = -1;
  if (!L || !L.some(function (l) { return l[2] === "cl" && W[l[1]].lemma === "sum" && /^esse$/i.test(low(W[l[1]].w)) && (e = l[1]) >= 0; }) || W.some(function (x) { return x.r === "asubj" || x.r === "pred"; })) { return null; }
  L.forEach(function (l) {
    if (l[0] !== e || W[l[1]].r !== "acc") { return; }
    if (Lex.ADJ[W[l[1]].lemma] !== undefined && !Lex.WHO[W[l[1]].lemma]) { b = b < 0 ? l[1] : 99; } else { a = a < 0 ? l[1] : 99; }
  });
  if (a < 0 || b < 0 || a > 98 || b > 98) { return null; }
  W = W.map(function (x, i) { var o = {}, z; if (i !== a && i !== b && i !== e) { return x; } for (z in x) { o[z] = x[z]; } return o; });
  W[a].r = "asubj";
  W[b].tag = "describes " + low(W[a].w);
  W[e].tag = "infinitive";
  return { W: W, J: { l: [[a, b, "adj"]].concat(L.filter(function (l) { return l[1] !== b; })), box: J.box } };
}
A.stage = function (W0, J, en) {
  var W = told(W0, J, en), k = kind(W, en), w, h, q;
  q = just(W, J);
  if (q) { W = q.W; J = q.J; }
  if (!k) { return room(stage0(W, J, en)); }
  w = W.map(function (x) { var o = {}, z; for (z in x) { o[z] = x[z]; } return o; });
  if (k.ne) { w[0].w = w[0].w.slice(0, k.ne); } else { w[0].lemma = "ō"; w[0].r = ""; }
  h = stage0(w, order(w, J), en);
  if (!h) { return null; }
  q = h.model;
  if (!q || q.nosigns) { A.why = "question by hand"; return null; }
  if (k.ne) {
    w[0].w = W[0].w;
    if (q.V.w.indexOf(0) >= 0) { q.V.stem = q.V.text; q.V.text = q.V.w.slice().sort(function (a, b) { return a - b; }).map(function (i) { return W[i].w; }).join(" "); }
  }
  /* ("ubi nāta es, fīlia mea?": the question word is no part of the call) */
  if (!k.ne && q.m.S && q.m.S.cs === "voc") { q.m.S.all = q.m.S.all.filter(function (i) { return i !== k.i; }); }
  h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  asked(h, k);
  return h;
};
/* whose it is stands clear: beside the door they go out of, beside the house they sleep in; the hand that holds something, beside it */
function room(h) {
  var q = h && h.model, m = q && q.m, b, f, D;
  if (!m || h.pair) { return h; }
  if (q.key === "goout" && m.S && (m.S.owner || m.S.own)) {
    D = {};
    for (b in q.d) { D[b] = q.d[b]; }
    D.pos = [-98, 104];
    q.d = D;
    b = h.build;
    h.build = function (c) { b(c); c.s.doorX = -98; };
  }
  if (q.key === "stopover" && m.at && (m.at.owner || m.at.own)) {
    b = h.build;
    h.build = function (c) {
      var s;
      b(c);
      s = c.s;
      s.at.x += 44;
      s.A.x += 44;
      s.own.forEach(function (o) { if (o.k === "at" && o.w && o.w.folk) { o.x = o.w.x = Math.max((o.w.wide || 40) / 2 - 204, s.at.x - s.at.w / 2 - (o.w.wide || 40) / 2 - 2); o.w.f = 1; } });
    };
  }
  if (m.T && m.T.lem === "manus" && /^(hold|have|carry|take)$/.test(q.key)) {
    f = h.frame;
    h.frame = function (c, tm, L, tt) {
      var s = c.s;
      /* (set before the frame is drawn: "dextrā" and the name go with the hand) */
      if (s.T && s.A.folk) { s.loose = [(s.A.p.x == null ? s.A.x : s.A.p.x) - (s.A.wide || 50) / 2 - 24, GY - 74 + 2 * Math.sin(L * 1.8), 0.8 * s.in(s.T), 0]; s.signs.forEach(function (g) { if (g.e === s.T) { g.side = true; } }); }
      f(c, tm, L, tt);
    };
  }
  return h;
}
/* "Bonusne est magister?": the noun is the subject, whichever comes first */
function order(W, J) {
  var v = -1, a = [], l;
  W.forEach(function (x, i) { if (x.r === "verb" && x.lemma === "sum") { v = i; } });
  if (v < 0 || !J || !J.l) { return J; }
  l = J.l.filter(function (q) { return q[0] === v && W[q[1]].r === "nom"; });
  if (l.length !== 2) { return J; }
  a = l.filter(function (q) { var x = W[q[1]]; return Lex.WHO[x.lemma] || Lex.THING[x.lemma] || Lex.PLACE[x.lemma] || Lex.CROWD[x.lemma]; });
  if (a.length !== 1) { return J; }
  return { l: [a[0]].concat(J.l.filter(function (q) { return q !== a[0]; })), box: J.box };
}
/* the question mark behind them, and the answer that is hoped for */
function asked(h, k) {
  var b = h.build, f = h.frame;
  h.T += k.kind === "open" ? 0 : 0.6;
  h.build = function (c) {
    var g, w, t;
    b(c);
    c.askG = grp(c.sub ? c.s.c.fx : c.s.c.marks, S(HOOK, BLUE, 27) + '<circle cy="56" r="15.500" fill="' + BLUE + '"/>' + S(HOOK, "#fffaf0", 18) + '<circle cy="56" r="11" fill="#fffaf0"/>');
    if (k.kind !== "open") { c.ansG = grp(c.top, '<circle r="17" fill="' + (k.kind === "yes" ? GREEN : RED) + '" stroke="#fffaf0" stroke-width="2.600"/><g transform="scale(1.350)">' + (k.kind === "yes" ? YES : NO) + "</g>"); }
    if (c.extra) {
      g = grp(c.top);
      t = k.ne ? "-ne" : G.esc(Y.clean(h.v[0].la.split(" ")[0]));
      w = k.ne ? 58 : G.tw(t, 16, "700 PXpx \"Alegreya Variable\",Alegreya,Georgia,serif") + 42;
      g.innerHTML = '<rect x="' + -w / 2 + '" y="-12.500" width="' + w + '" height="25" rx="8" fill="#6b4a2c" stroke="#fffaf0" stroke-width="1.800"/><g transform="translate(' + (-w / 2 + 15) + ' 0) scale(.800)">' + SIGN["ask-" + k.kind] +
        '</g><text x="12" y="5" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" ' + FONT + ">" + t + "</text>";
      c.extra.push({ g: g, w: w, t0: k.ne && h.model.V.w.indexOf(0) >= 0 ? c.s.V + 0.2 : 0.35, side: 1 });
    }
  };
  h.frame = function (c, tm, L, tt) {
    var s = c.s, v, z, a, x, y, e;
    f(c, tm, L, tt);
    if (c.askX == null) { c.askX = free(c); }
    v = G.pop(s.t, 0.2);
    x = c.askX;
    y = 124;
    if (c.sub) { x = c.sub.x; y = 96; v *= 0.62; }
    c.askG.setAttribute("transform", "translate(" + n(x) + " " + n(y + 2 * Math.sin(L * 1.6)) + ") rotate(" + n(3 * Math.sin(L * 1.3)) + ") scale(" + n(Math.max(0.001, v * 0.78)) + ")");
    if (k.where && s.A && s.A.folk && h.model.V.deed !== "born") { s.A.show(0.3); }
    if (!c.ansG) { return; }
    z = s.V + 1.5;
    v = G.pop(s.t, z);
    c.ansG.style.display = v > 0.01 ? "" : "none";
    c.ansG.setAttribute("transform", "translate(" + n(x + (c.sub ? 26 : 38)) + " " + n(y + (c.sub ? 20 : 26)) + ") scale(" + n(Math.max(0.001, v * (c.sub ? 0.8 : 1))) + ")");
    a = s.A;
    if (a && a.folk && !c.sub) {
      e = u(s.t, z, z + 0.25) * (1 - u(s.t, z + 1.3, z + 1.6));
      if (e > 0) {
        if (k.kind === "yes") { a.p.look = [0.6, 0.7 * Math.sin((s.t - z) * 9)]; a.p.head = 6 * Math.sin((s.t - z) * 9) * e; } else { a.p.head = 10 * Math.sin((s.t - z) * 9) * e; a.p.look = [0.9 * Math.sin((s.t - z) * 9), 0]; }
        a.commit(L);
      }
    }
  };
}
/* the emptiest place behind them */
function free(c) {
  var s = c.s, W = c.stg.W / 2 - 60, list = [], best = 0, d0 = -1;
  [s.A, s.B, s.D, s.C, s.K, s.to, s.from, s.at && s.at.a ? s.at : null, s.R && (s.R.ent || s.R.both)].concat((s.own || []).map(function (o) { return o.back ? null : o.w; })).forEach(function (e) {
    if (e) { list.push([e.folk ? (e.p.x == null ? e.x : e.p.x) : e.now ? e.now[0] : e.x, (e.wide || e.w || 40) / 2]); }
  });
  if (c.q.d.walk) { return W; }
  if (c.q.key === "be" && s.R) { list.push([s.rx, 34], [s.eqx, 30]); }
  if (s.A && s.A.folk && s.B && /^(help|give|kiss|hug|touch|embrace)$/.test(c.q.d.deed || c.q.key)) { list.push([(s.A.x + s.B.x) / 2, Math.abs(s.A.x - s.B.x) / 2]); }
  [0, 60, -60, 110, -110, W, -W].forEach(function (x) {
    var d = Math.min.apply(null, list.map(function (q) { return Math.abs(q[0] - x) - q[1]; }).concat([120]));
    if (d > d0 + 4) { d0 = d; best = x; }
  });
  return best;
}
})(typeof window === "undefined" ? global : window);
