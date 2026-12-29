/* What kind of person or thing (2.45): "fēmina magnae sapientiae est", "puer parvō nāsō vēnit", "iter paucōrum diērum erat". The genitive
   and the ablative of description do the work of an adjective: after "est" they stand on the other side of the equals sign, and beside a
   noun they are a sign on it, the picture of the quality or the feature with the small sign of its own adjective. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play; if (!Y || !A.read) { return; }
var Lex = A.Lex, Pic = A.Pic, X = Pic.X, SIGN = Pic.SIGN, n = A.Cast.n, LINE = A.Cast.C.LINE,
  KIND = /^(clēmentia|patientia|sapientia|virtūs|ingenium|animus|opēs|labor|annus|diēs|oculus|nāsus|digitus|caput|pēs|manus|vultus)$/,
  ROMAN = { "ūnus": "I", duo: "II", "trēs": "III", quattuor: "IV", "quīnque": "V", sex: "VI", septem: "VII", "octō": "VIII", novem: "IX", decem: "X" };
function of(W, J) {
  var out = null;
  ((J && J.l) || []).forEach(function (l) {
    var h = W[l[0]], d = W[l[1]], a;
    if (out || !/^(of|adj)$/.test(l[2]) || !/^(gen|abl)$/.test(d.r || "") || !/^(nom|acc|dat|gen|pred)$/.test(h.r || "") || !KIND.test(d.lemma)) { return; }
    a = J.l.filter(function (q) { return q[0] === l[1]; });
    if (a.length !== 1 || a[0][2] !== "adj" || W[a[0][1]].r !== d.r || /^(meus|tuus|suus|noster|vester|hic|ille|is)$/.test(W[a[0][1]].lemma) || J.l.some(function (q) { return q[0] === a[0][1]; })) { return; }
    out = { h: l[0], d: l[1], a: a[0][1], l: l, m: a[0] };
  });
  return out;
}
/* the picture of the quality in a small round, with the sign of its adjective at the rim */
function sign(d, a) {
  var k = "kind:" + d.lemma + ":" + a.lemma, t = (Lex.THING[d.lemma] || "").split(" ")[0], q = X[t], z, s, deg;
  if (SIGN[k]) { return k; }
  if (/^(annus|diēs)$/.test(d.lemma)) {
    s = ROMAN[a.lemma];
    q = X.sol || X.dies;
    if (!q) { return ""; }
    z = 22 / Math.max(q[1], q[2] + q[3]);
    s = '<circle r="16" fill="#fff6dc" stroke="' + LINE + '" stroke-width="2"/><g opacity="' + (s ? 0.5 : 1) + '" transform="translate(0 ' + n((q[2] - q[3]) / 2 * z) + ") scale(" + n(z * (s ? 1.2 : 1)) + ')">' + q[0] + "</g>" +
      (s ? '<text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#7b181d" font-family="Georgia,serif">' + s + "</text>" : small(a.lemma, 0));
  } else {
    if (!q) { return ""; }
    z = 23 / Math.max(q[1], q[2] + q[3]);
    deg = /(issim|errim|illim|maxim|minim|summ)/.test(a.w) ? 2 : 0;
    s = small(a.lemma, deg);
    if (!s) { return ""; }
    s = '<circle r="16" fill="#fff6dc" stroke="' + LINE + '" stroke-width="2"/><g transform="translate(0 ' + n((q[2] - q[3]) / 2 * z) + ") scale(" + n(z) + ')">' + q[0] + "</g>" + s;
  }
  SIGN[k] = '<g transform="scale(1.120)">' + s + "</g>";
  return k;
}
function small(lem, deg) {
  var q = Lex.ADJ[lem === "superus" ? "magnus" : lem] || "", m = /^\+(\S+)/.exec(q), s = m ? m[1] : { long: "longer", short: "shorter", huge: "big" }[q] || q;
  return SIGN[s] ? '<g transform="translate(13 11) scale(.620)">' + Y.badge(s, deg) + "</g>" : "";
}
/* "oculī lacrimārum plēnī sunt", "monumentum ex aere est": what it is full of, what it is made of, stands after the equals sign */
function full(W, J) {
  var out = null, L = (J && J.l) || [], sum = -1;
  W.forEach(function (x, i) { if (x.r === "verb" && x.lemma === "sum") { sum = i; } });
  if (sum < 0 || (J.box || []).length || L.some(function (l) { return l[2] === "cl"; })) { return null; }
  L.forEach(function (l) {
    var a = W[l[0]], b = W[l[1]], up;
    if (a.lemma === "plēnus" && a.r === "nom" && /^(gen|abl)$/.test(b.r || "")) {
      out = { d: l[1], pc: b.r, w: { }, L: L.filter(function (q) { return q !== l && q[1] !== l[0]; }).concat([[sum, l[1], ""], [l[1], l[0], "adj"]]) };
      out.w[l[0]] = "full of";
    }
    if (/^(ex|ē)$/.test(String(b.w).toLowerCase()) && !b.r && /^(aes|aurum|argentum|saxum|lignum|aqua)$/.test(a.lemma) && L.some(function (q) { return q[0] === sum && q[1] === l[0]; })) { out = { d: l[0], pc: "abl", w: {}, L: L }; }
  });
  return out;
}
function same(k, W, en) {
  var w = W.map(function (x) { var o = {}, z; for (z in x) { o[z] = x[z]; } return o; }), z, h;
  for (z in k.w) { w[z].lemma = k.w[z]; }
  w[k.d].r = "pred";
  h = stage0(w, { l: k.L, box: [] }, en);
  if (!h) { return null; }
  if (!h.model.m.P || h.model.m.P.i !== k.d) { A.why = "full of"; return null; }
  h.model.m.P.pc = k.pc;
  return h;
}
if (!SIGN.full) { SIGN.full = Pic.B(A.Cast.P("#e2a93c", "M-7,-5H7L5,8H-5Z", 1.6) + A.Cast.O(0, -5, 7, 2.4, "#8fc7d8") + A.Cast.S("M-8,-8V-5M8,-8V-5M-3,-10V-8M3,-10V-8", "#2f6d80", 1.7)); }
Lex.ADJ["full of"] = "+full";
/* "omnēs praeter dominum rīdēbant", "nēmō praeter mē scit": the one exception stands apart, with a cross where he does not do it and a tick
   where he alone does */
var stage1 = A.stage;
function except(W, J, en) {
  var L = (J && J.l) || [], p = -1, x = -1, h = -1, w, hold, q, m, b, f, o, only;
  L.forEach(function (l) { if (W[l[1]].lemma === "praeter" && !W[l[1]].r && l[2] === "adj") { p = l[1]; x = l[0]; } });
  L.forEach(function (l) { if (l[1] === x && x >= 0) { h = l[0]; } });
  if (p < 0 || h < 0 || !/^(omnis|nēmō|nihil)$/.test(W[h].lemma) || L.some(function (l) { return l[0] === x && l[1] !== p; })) { return undefined; }
  only = W[h].lemma !== "omnis";
  /* who it is, read like somebody who is seen */
  m = A.read([{ w: (W[x].stands || W[x]).w, r: "acc", lemma: (W[x].stands || W[x]).lemma }, { w: "videt", r: "verb", lemma: "videō" }], { l: [[1, 0, ""]], box: [] }, "");
  if (!m || !m.O) { return null; }
  o = m.O;
  o.all = [Math.min(p, x), Math.max(p, x)];
  w = W.map(function (y) { var c = {}, z; for (z in y) { c[z] = y[z]; } return c; });
  w[p].lemma = w[x].lemma = "ō";
  w[p].r = w[x].r = "";
  hold = stage1(w, { l: L.filter(function (l) { return l[1] !== p && l[1] !== x; }), box: J.box }, en);
  if (!hold) { return null; }
  q = hold.model;
  if (q.put || q.m.to || q.m.C || q.m.D) { A.why = "except and more"; return null; }
  q.put = function (put, s) { s.apart = { x: 0 }; put(o, "apart", s.apart, W[x].apart || "acc", 0.35); };
  b = hold.build;
  f = hold.frame;
  hold.build = function (c) {
    b(c);
    var s = c.s, e = o.kind === "folk" ? new A.Bits.Folk(s.c.fig, o, 0.86) : new A.Bits.Item(s.c.front, o, 0.95), a = s.A, t = [a, s.B].filter(Boolean), l = 999, r = -999;
    t.forEach(function (z) { var k = z.folk ? z.x : z.x || 0, d = (z.wide || z.w || 50) / 2; l = Math.min(l, k - d); r = Math.max(r, k + d); });
    if (s.cloud || q.d.cloud) { r = 212; }
    e.x = 212 - r > 212 + l ? Math.max(r + 44, Math.min(160, (r + 212) / 2)) : Math.min(l - 44, Math.max(-160, (l - 212) / 2));
    if (W[h].r === "acc" && s.B) { s.B.x -= 34; e.x = Math.min(174, s.B.x + 78); }
    e.f = e.x > 0 ? -1 : 1;
    s.apart.e = e;
    s.apart.x = e.x;
    s.apart.g = A.Cast.grp(c.top, only ? '<circle r="13" fill="#3f7a3c" stroke="#fffaf0" stroke-width="2.200"/>' + A.Cast.S("M-6,0L-1.500,5L7,-6", "#fff", 3.8) :
      '<circle r="13" fill="#c1272d" stroke="#fffaf0" stroke-width="2.200"/>' + A.Cast.S("M-5.500,-5.500L5.500,5.500M5.500,-5.500L-5.500,5.500", "#fff", 3.8));
  };
  hold.frame = function (c, tm, L, tt) {
    f(c, tm, L, tt);
    var s = c.s, z = s.apart, e = z.e, v = A.Stg.pop(s.t, s.V + 0.75), k;
    if (e.folk) {
      e.p = { mouth: only && s.q > 0.8 ? "open" : only ? "smile" : "flat", look: [0.8, 0], eyes: only && s.q > 1 ? "happy" : "open", brow: only ? 0 : 5 };
      if (only && s.q > 0.8) { e.p.F = [22, -74]; }
      e.show(1);
      e.commit(L);
      k = e.top();
    } else { e.stand(s, e.x, 1); k = e.top(); }
    z.g.setAttribute("transform", "translate(" + n(k[0] + (e.folk ? 24 : 26)) + " " + n(k[1] + 4) + ") scale(" + n(Math.max(0.001, v)) + ")");
  };
  return hold;
}
/* the picture of what the book is about, on its cover; what sets free, and from what; who speaks for whom */
function other(W, J, en) {
  var L = (J && J.l) || [], v = -1, w, l, i, h, b = -1, x = -1, k, q, z, r;
  if (L.some(function (l) { return l[2] === "cl"; }) || (J.box || []).length) { return undefined; }
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } });
  if (v < 0 || v > 98) { return undefined; }
  w = W.map(function (y) { var c = {}, z; for (z in y) { c[z] = y[z]; } return c; });
  if (W[v].lemma === "scrībō") {
    /* "librum dē vīvendō scrīpsit" */
    L.forEach(function (l) { if (l[0] === v && W[l[1]].lemma === "liber" && W[l[1]].r === "acc") { b = l[1]; } });
    L.forEach(function (l) { if (/^dē$/i.test(W[l[1]].w) && !W[l[1]].r) { x = l[0]; k = l[1]; } });
    if (b < 0 || x < 0 || L.some(function (l) { return l[0] === x && l[1] !== k; })) { return undefined; }
    r = W[x].lemma;
    q = X[(Lex.THING[r] || (A.Coin && A.Coin.of(r) ? A.Coin.name(r) : "")).split(" ")[0]];
    if (!q) { return undefined; }
    z = "liber_on_" + r;
    if (!X[z]) { h = 46 / Math.max(q[1], q[2] + q[3]); X[z] = [X.liber[0] + '<g transform="translate(' + n(X.liber[1] / 2 + 16) + " " + n((X.liber[3] - X.liber[2]) / 2 + (q[2] - q[3]) / 2 * h) + ") scale(" + n(h) + ')">' + q[0] + "</g>", X.liber[1] + 50, X.liber[2], X.liber[3]]; }
    Lex.THING[z] = z + " h";
    w[b].lemma = z;
    w[x].lemma = w[k].lemma = "ō";
    w[x].r = "";
    h = stage1(w, { l: L.filter(function (l) { return l[1] !== x && l[1] !== k; }), box: [] }, en);
    if (h && h.model.m.O) { h.model.m.O.of = { all: [Math.min(x, k), Math.max(x, k)], pc: "abl", cs: "abl" }; }
    return h;
  }
  if (W[v].lemma === "līberō") {
    /* "lēgēs nōs ab iniūriā līberant" */
    L.forEach(function (l) { if (/^(ā|ab)$/i.test(W[l[1]].w) && !W[l[1]].r && W[l[0]].r === "abl") { x = l[0]; k = l[1]; } });
    if (x < 0 || !Lex.THING[W[x].lemma] || Lex.PLACE[W[x].lemma] || L.some(function (l) { return l[0] === x && l[1] !== k; })) { return undefined; }
    w[x].r = "means";
    w[k].lemma = "ō";
    w[v].deed = "unchain";
    h = stage1(w, { l: L.filter(function (l) { return l[1] !== k; }), box: [] }, en);
    if (h && h.model.m.T) { h.model.m.T.all = [Math.min(x, k), Math.max(x, k)]; }
    if (h) { r = h.frame; h.frame = function (c, tm, L, tt) { r(c, tm, L, tt); if (c.s.T && c.s.loose) { c.s.T.at.apply(c.s.T, c.s.loose); } }; }
    return h;
  }
  /* "deus per sacerdōtem fātur" */
  L.forEach(function (l) { if (W[l[1]].lemma === "per" && !W[l[1]].r && Lex.WHO[W[l[0]].lemma]) { x = l[0]; k = l[1]; } });
  if (x < 0 || !/^(for|loquor|dīcō|moneō|vocō)$/.test(W[v].lemma) || L.some(function (l) { return l[0] === v && l[1] !== x && W[l[1]].r === "acc"; })) { return undefined; }
  w[k].lemma = "ō";
  w[v].deed = "through";
  h = stage1(w, { l: L.filter(function (l) { return l[1] !== k; }), box: [] }, en);
  if (h && h.model.m.O) { h.model.m.O.all = [Math.min(x, k), Math.max(x, k)]; }
  return h;
}
/* "tot amīcōs habēs quot ego habeō": two pages with as many on each */
function many(W, J, en) {
  var c = (J.l || []).filter(function (l) { return l[2] === "cl"; }), box = (J.box || [])[0], t = -1, q = -1, o = -1, w, a = {}, b = {}, i, v, z, m1, m2, q1, q2, f1, f2;
  if (!A.Cards || c.length !== 1 || !box || J.box.length > 1) { return undefined; }
  W.forEach(function (x, i) { if (x.lemma === "tot") { t = i; } if (x.lemma === "quot") { q = i; } });
  J.l.forEach(function (l) { if (l[1] === t) { o = l[0]; } });
  if (t < 0 || q < 0 || o < 0 || box.indexOf(q) < 0 || W[q].r !== "acc" || W[o].r !== "acc") { return undefined; }
  v = c[0][0];
  z = c[0][1];
  f1 = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  f2 = A.form(W[z].lemma, W[z].w, null, W[z].tag);
  if (!f1 || !f2) { A.why = "as many: form"; return null; }
  w = W.map(function (y) { var c = {}, z; for (z in y) { c[z] = y[z]; } return c; });
  w[q].lemma = W[o].lemma;
  w[q].pl = true;
  for (i = 0; i < W.length; i++) { (box.indexOf(i) >= 0 ? a : b)[i] = 1; }
  m1 = A.read(w, { l: J.l.filter(function (l) { return l[2] !== "cl"; }), box: [] }, en, { skip: a, w: [v], lem: W[v].lemma, text: W[v].w, f: f1 });
  m2 = m1 && A.read(w, { l: J.l.filter(function (l) { return l[2] !== "cl"; }), box: [] }, en, { skip: b, w: [z], lem: W[z].lemma, text: W[z].w, f: f2 });
  if (!m1 || !m2 || !m1.O || !m2.O) { return null; }
  m1.O.num = m2.O.num = Math.min(3, m1.O.num);
  m2.O.adj = [[q, "quot", 0]];
  q1 = Y.model(m1, w, en);
  q2 = q1 && Y.model(m2, w, en);
  return q2 ? A.Cards([{ q: q1, pre: [] }, { q: q2, pre: [] }], "same2", W, en) : null;
}
/* "fīliae mātrem amant et verentur": both pages show whom */
function both(W, J, en) {
  var v = [], c = -1, o = -1, a = {}, b = {}, i, f1, f2, m1, m2, q1, q2, L = J.l || [], w;
  if (!A.Cards || !A.Nest || !A.Nest.same || (J.box || []).length || L.some(function (l) { return l[2] === "cl"; })) { return undefined; }
  W.forEach(function (x, i) { if (x.r === "verb") { v.push(i); } if (/^(et|atque|ac)$/i.test(x.w)) { c = c < 0 ? i : 99; } });
  if (v.length !== 2 || c !== v[0] + 1 || c !== v[1] - 1 || c > 98) { return undefined; }
  L.forEach(function (l) { if (l[0] === v[0] && W[l[1]].r === "acc") { o = l[1]; } });
  if (o < 0 || L.some(function (l) { return l[0] === v[1]; })) { return undefined; }
  w = W.map(function (y) { var c = {}, z; for (z in y) { c[z] = y[z]; } return c; });
  f1 = A.form(W[v[0]].lemma, W[v[0]].w, null, W[v[0]].tag);
  f2 = A.form(W[v[1]].lemma, W[v[1]].w, null, W[v[1]].tag);
  /* ("you will warn me and I will think" is about two people) */
  if (!f1 || !f2 || f1.p !== f2.p) { return undefined; }
  a[v[1]] = a[c] = 1;
  for (i = 0; i < W.length; i++) { if (i !== v[1]) { b[i] = 1; } }
  m1 = A.read(w, { l: L, box: [] }, en, { skip: a, w: [v[0]], lem: W[v[0]].lemma, text: W[v[0]].w, f: f1 });
  m2 = m1 && A.read(w, { l: L, box: [] }, en, { skip: b, w: [v[1]], lem: W[v[1]].lemma, text: W[v[1]].w, f: f2 });
  q1 = m2 && Y.model(m1, w, en);
  if (!q1 || !q1.pat || q1.pat.kind !== "folk" || !q1.act || q1.act.kind !== "folk") { return undefined; }
  m2.S = A.Nest.same(q1.act, []);
  m2.O = A.Nest.same(q1.pat, [], "acc");
  m2.O.r = "acc";
  q2 = Y.model(m2, w, en);
  return q2 ? A.Cards([{ q: q1, pre: [] }, { q: q2, pre: [[[c], "", 0.1]] }], "and", W, en) : undefined;
}
/* "quot hominēs tot sententiae": without a word for "are" */
function silent(W, J, en) {
  var v = W.length, a = [], w, h;
  if (W.some(function (x) { return x.r === "verb"; }) || !W.some(function (x) { return x.lemma === "tot"; }) || !W.some(function (x) { return x.lemma === "quot"; })) { return undefined; }
  W.forEach(function (x, i) { if (x.r === "nom" && !/^(tot|quot)$/.test(x.lemma)) { a.push(i); } });
  if (a.length !== 2) { return undefined; }
  w = W.concat([{ w: "sunt", r: "verb", lemma: "sum" }]);
  h = stage1(w, { l: J.l.concat([[v, a[0], ""], [v, a[1], ""]]), box: [] }, en);
  if (!h) { return null; }
  h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  h.v[0].cue = h.v[0].cue.slice(0, v);
  h.model.V.text = "(sunt)";
  return h;
}
var stage0 = function (W, J, en) {
  var x = J && J.l ? except(W, J, en) : null;
  if (x === undefined && J && J.l) { x = silent(W, J, en); }
  if (x === undefined && J && J.l) { x = other(W, J, en); }
  if (x === undefined && J && J.l) { x = many(W, J, en); }
  if (x === undefined && J && J.l) { x = both(W, J, en); }
  return x === undefined || !J || !J.l ? stage1(W, J, en) : x;
};
A.stage = function (W, J, en) {
  var k = of(W, J), w, sum = -1, noms, L, h, q, pc, o, s, e;
  if (!k) { k = full(W, J); return k ? same(k, W, en) : stage0(W, J, en); }
  w = W.map(function (x) { var o = {}, z; for (z in x) { o[z] = x[z]; } return o; });
  W.forEach(function (x, i) { if (x.r === "verb" && x.lemma === "sum") { sum = i; } });
  noms = J.l.filter(function (l) { return l[0] === sum && W[l[1]].r === "nom"; });
  pc = W[k.d].r;
  if (sum >= 0 && noms.length === 1 && noms[0][1] === k.h && !/^\W*it\b/i.test(en || "")) {
    /* "fēmina magnae sapientiae est" */
    w[k.d].r = "pred";
    w[k.d].pl = false;
    if (W[k.a].lemma === "superus") { w[k.a].lemma = "magnus"; }
    L = J.l.map(function (l) { return l === k.l ? [sum, k.d, ""] : l; });
    h = stage0(w, { l: L, box: J.box }, en);
    if (!h) { return null; }
    if (!h.model.m.P || h.model.m.P.i !== k.d) { A.why = "kind"; return null; }
    h.model.m.P.pc = pc;
    return h;
  }
  /* "it was a journey of a few days": it is there, and that is what it is like */
  if (sum >= 0) { e = String(en || "").replace(/\bit (is|was)\b/i, "There $1"); }
  s = sign(W[k.d], W[k.a]);
  if (!s) { A.why = "kind " + W[k.d].lemma + " " + W[k.a].lemma; return null; }
  Lex.ADJ["is " + s] = "+" + s;
  Lex.ADJ["part of a kind"] = "";
  w[k.d].lemma = "is " + s;
  w[k.a].lemma = "part of a kind";
  L = J.l.map(function (l) { return l === k.l ? [k.h, k.d, "adj"] : l === k.m ? [k.h, k.a, "adj"] : l; });
  h = stage0(w, { l: L, box: J.box }, e || en);
  if (!h) { return null; }
  h.v[0].en = en;
  q = h.model.m;
  ["S", "O", "D", "P", "A", "C", "T", "about", "K"].forEach(function (z) {
    if (q[z] && q[z].all.indexOf(k.d) >= 0) { o = q[z]; } else if (q[z] && q[z].own && q[z].own.all.indexOf(k.d) >= 0) { o = q[z].own; }
  });
  if (!o || o.of) { A.why = "kind of what"; return null; }
  o.all = o.all.filter(function (i) { return i !== k.d && i !== k.a; });
  o.of = { all: [k.a, k.d].sort(function (x, y) { return x - y; }), pc: pc, cs: pc };
  return h;
};
})(typeof window === "undefined" ? global : window);
