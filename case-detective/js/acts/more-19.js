/* More sentences that act themselves out (2.47), part 19: participles. "equum agēns", "ā puerō āctus" (to lead and to drive), "labōre
   oppressus nōn venit", "perīculum āversum nōn timent", "legentēs laudat" (those who are reading), "puerōrum manentium", "quisquis" and
   "quidquid" (a page for what is not known yet, and the same one again), "nōlēns", and what still has to be done: "cūrae pellendae sunt",
   also after an ablative absolute ("labōre factō fābula nārranda est"). And word groups without a verb ("sine culpā", "in marī"). */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards || !A.FX || !A.Bits) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, SIGN = Q.SIGN, FX = A.FX, E = G.E, u = G.u, mix = G.mix, S = K.S, P = K.P, C = K.C, LINE = C.LINE, GY = T.GY, stage0 = A.stage,
  TEAL = "#0f7280", DARK = "#0a4a54", CREAM = "#fffaf0", RED = "#c1272d";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [];

/* the place of a word with this lemma and this form, or -1 */
function at(W, lem, re) { var j = -1; W.forEach(function (x, i) { if (x.lemma === lem && (!re || re.test(low(x.w)))) { j = i; } }); return j; }
/* everything that hangs on a word */
function tree(L, i, out) { out[i] = 1; L.forEach(function (l) { if (l[0] === i && !out[l[1]]) { tree(L, l[1], out); } }); return out; }
/* one page: only the words in "keep" belong to it; v = its verb */
function page(V, L, en, v, keep, f, mend, text, w) {
  var skip = {}, i, m, q;
  for (i = 0; i < V.length; i++) { if (!keep[i]) { skip[i] = 1; } }
  m = A.read(V, { l: L.filter(function (l) { return keep[l[0]] && keep[l[1]] && l[2] !== "cl"; }), box: [] }, en, { skip: skip, w: w || [v], lem: V[v].lemma, text: text || V[v].w, f: copy(f) });
  if (!m) { return null; }
  if (mend) { mend(m); }
  i = m.no;
  m.no = null;
  q = Y.model(m, V, plain(en));
  if (q && i != null) { q.denied = i; }
  return q;
}
/* the pages with their small words: "nōn" crosses its page out */
function sheet(q, pre) { var p = { q: q, pre: pre || [] }; if (q.denied != null) { p.deny = true; p.pre.push([[q.denied], "no", 0.25]); } return p; }
/* the same somebody or something on the other page: he has his name plate there already */
function again(o) { var r = {}; ["kind", "who", "num", "pl", "art", "flag", "fem"].forEach(function (k) { if (o[k] != null) { r[k] = o[k]; } }); r.i = -1; r.lem = ""; r.r = r.cs = "nom"; r.adj = []; r.all = []; r.prep = ""; return r; }

/* ---- a page for the participle, and one for the sentence without it
   p the participle, h the noun it belongs to, f its form as a verb, sign the sign between the pages */
function split(W, J, en, p, h, f, sign, mend, mend2) {
  var V = W.map(copy), L = J.l.filter(function (l) { return !(l[0] === h && l[1] === p); }), k1 = tree(L, p, {}), k2 = {}, v = -1, i, q1, q2, f2;
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } });
  if (v < 0 || v > 98 || (J.box || []).length || at(W, "tamen") >= 0 || /^\W*(although|though|since|because|if)\b/i.test(plain(en))) { return null; }
  for (i = 0; i < W.length; i++) { if (!k1[i]) { k2[i] = 1; } }
  f2 = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  if (!f2) { return null; }
  q2 = page(V, L, en, v, k2, f2, mend2);
  if (!q2) { return null; }
  V[p].r = "verb";
  V[h].r = "nom";
  V[h].pl = f.p > 3;
  k1[h] = 1;
  for (i in k1) { if (V[i].r === "abl" && V[i].lemma === "labor") { V[i].r = "means"; } }
  q1 = page(V, L.filter(function (l) { return l[0] !== h && l[1] !== h; }).concat([[p, h, ""]]), en, p, k1, f, function (m) { if (m.S) { m.S.all = []; } if (mend) { mend(m); } });
  if (!q1) { return null; }
  if (q2.V.t !== "pr" || f.t === "pr") { q1.V.t = f.t === "pr" ? q2.V.t : "pf"; }
  return A.Cards([sheet(q1), sheet(q2)], sign, V, en);
}

/* ---- "equum agēns", "mīlitēs āctūrus": he leads them; "ā puerō āctus": he drives it before him */
FX.drive19 = { set: "via", pos: [-62, 42], f: function (s) {
  var a = s.A, b = s.B, g = u(s.t, s.V - 0.2, s.V + 2.2, E.sine), dx = mix(-16, 26, g), on = g > 0 && g < 1 ? 1 : 0, h, m;
  if (!a.folk || !b || b.folk) { FX.lead.f(s); return; }
  a.f = 1;
  a.p.x = a.x + dx;
  a.walk(dx + 20, on);
  a.p.F = [27, -46 + 2 * Math.sin(s.L * 7) * on];
  a.p.n = T.mix2([-16, -23], [-15, -66 + 5 * Math.sin(s.L * 7)], u(s.q, -0.2, 0.2));
  a.p.nb = -1;
  a.p.lean = 5;
  a.p.look = [0.9, 0];
  a.p.mouth = "open";
  b.unblock();
  b.at(b.x + dx, GY + 1 - 3 * Math.abs(Math.sin(s.L * 7)) * on, s.in(b), 1.8 * Math.sin(s.L * 7) * on);
  a.commit(s.L);
  a.done = true;
  s.air.dust(on * 0.8, b.x + dx - 34, GY + 2, -1);
  /* the long rein from his hand to the head of the horse */
  h = a.pt(27, -46);
  m = [b.x + dx + 28, GY - 47];
  s.air.pic("rein", S("M0,0Q" + ((m[0] - h[0]) * 0.5).toFixed(1) + "," + ((m[1] - h[1]) * 0.5 + 5).toFixed(1) + " " + (m[0] - h[0]).toFixed(1) + "," + (m[1] - h[1]).toFixed(1), LINE, 4.6) +
    S("M0,0Q" + ((m[0] - h[0]) * 0.5).toFixed(1) + "," + ((m[1] - h[1]) * 0.5 + 5).toFixed(1) + " " + (m[0] - h[0]).toFixed(1) + "," + (m[1] - h[1]).toFixed(1), "#d8bd84", 2.4), h[0], h[1], 1, 1);
} };
KINDS.push(function (W, J, en) {
  var p = at(W, "agō", /^(agēns|agent|āct(us|ūr))/), V, led, own;
  if (p < 0 || W[p].r === "verb") { return null; }
  /* (whom he leads: "vītam agēns" is another matter) */
  own = /^āctus$/.test(low(W[p].w));
  led = J.l.filter(function (l) { return own ? l[1] === p && l[2] === "adj" : l[0] === p && W[l[1]].r === "acc"; }).map(function (l) { return W[l[own ? 0 : 1]].lemma; });
  if (led.length !== 1 || !(own ? /^equus$/ : /^(equus|mīles)$/).test(led[0])) { return null; }
  V = W.map(copy);
  V[p].deed = own ? "drive19" : "lead";
  return stage0(V, J, en);
});

/* ---- "labōre oppressus nōn venit": the load on his shoulders, and so he does not come */
KINDS.push(function (W, J, en) {
  var p = at(W, "opprimō", /^oppressus$/), h = -1;
  J.l.forEach(function (l) { if (l[1] === p && l[2] === "adj") { h = l[0]; } });
  if (p < 0 || h < 0 || W[h].r !== "nom" || !Lex.WHO[W[h].lemma] || at(W, "labor", /^labōre$/) < 0) { return null; }
  return split(W, J, en, p, h, { t: "pf", p: 3, pass: true }, "so");
});

/* ---- "perīculum āversum nōn timent": it was turned back, so nobody fears it */
FX.avert19 = { f: function (s) {
  var b = s.B, v = u(s.q, -0.5, 0.15, E.io), g = u(s.q, 0.25, 1.3, E.io), x, y, sh = -30;
  if (!b || b.folk) { return; }
  /* somebody whom the sentence does not name holds the shield */
  if (s.A && s.A.folk) { s.A.f = 1; s.A.p.x = sh - 26; s.A.p.F = [30, -48]; s.A.p.n = [20, -38]; s.A.p.lean = 7 * u(s.q, -0.4, 0); s.A.p.mouth = "flat"; }
  b.stand(s, b.x, s.in(b));
  b.unblock();
  /* (the shield belongs to the picture, too) */
  s.span = [sh - 56, 98, 0];
  x = g > 0 ? mix(sh + 50, 72, g) : mix(72, sh + 50, v);
  y = GY - 58 - 30 * Math.sin(Math.PI * g);
  b.at(x, y, 0.95 - 0.1 * g, 8 * Math.sin(s.L * 5) * (1 - g) + 14 * g);
  s.air.pic("shield19", P("#2f6d80", "M-24,-34C-12,-34 -5,-37 0,-42C5,-37 12,-34 24,-34C26,0 17,24 0,36C-17,24 -26,0 -24,-34Z", 2.6) + P("#e2a93c", "M-15,-25C-8,-25 -3,-27 0,-30C3,-27 8,-25 15,-25C16,-2 11,14 0,23C-11,14 -16,-2 -15,-25Z", 1.8) +
    '<circle cy="-5" r="6.500" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.800"/>', sh - 4 * u(s.q, 0.1, 0.25) * (1 - u(s.q, 0.25, 0.6)), GY - 44, 0.98 * s.pop(s.V - 0.6), 1);
  s.air.burst("clang", s.V + 0.18, sh + 24, GY - 60);
  s.air.pic("back19", S("M-26,12C-20,-22 16,-24 24,2", LINE, 6.4) + S("M-26,12C-20,-22 16,-24 24,2", RED, 3.6) + P(RED, "M15,0L33,-1L25,14Z", 1.6), 34, GY - 108, 1, u(s.q, 0.6, 1));
} };
KINDS.push(function (W, J, en) {
  var p = at(W, "āvertō", /^āvers(um|a)$/), h = at(W, "perīculum"), V;
  if (p < 0 || h < 0 || W[p].r !== W[h].r || W[h].r !== "acc" || J.l.some(function (l) { return l[0] === p; })) { return null; }
  V = W.map(copy);
  V[p].deed = "avert19";
  return split(V, J, en, p, h, { t: "pf", p: 3, pass: true }, "so");
});

/* ---- "nōmina puerōrum manentium sciō": the boys who stay, and their names: two boards, two names */
function board(t, y) { return Q.T(0, y, 1, P("#a8713c", "M-34,-12H34V12H-34Z") + Q.R(-30, -8.5, 60, 17, "#f6e9c6", 1, 1.4) + '<text y="5.500" text-anchor="middle" font-size="16" font-weight="800" fill="#7b181d" font-family="Georgia,serif">' + t + "</text>"); }
Q.X.nomen19 = [S("M-22,-16V12M22,-16V12", "#6f4524", 2.4) + board("TITVS", -13) + board("GAIVS", 15), 70, 26, 28];
FX.know19 = { cloud: true, f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.3), h;
  if (!a.folk || !s.B || s.neg || s.pass) { FX.know.f(s); return; }
  a.p.F = T.mix2([15.5, -23], [20, -78], v);
  a.p.eyes = s.q > 0.5 ? "happy" : "open";
  a.p.mouth = v > 0.5 ? "open" : "smile";
  a.commit(s.L);
  a.done = true;
  h = a.top();
  s.air.think("know", u(s.q, 0, 0.35, E.back), h[0] + 8, h[1], a.f, T.pic(s.B));
} };
KINDS.push(function (W, J, en) {
  var p = at(W, "(re)maneō", /^manentium$/), h = -1, v;
  J.l.forEach(function (l) { if (l[1] === p && l[2] === "adj") { h = l[0]; } });
  if (p < 0 || h < 0 || W[h].r !== "gen" || !Lex.WHO[W[h].lemma]) { return null; }
  v = at(W, "sciō");
  if (v < 0) { return null; }
  W = W.map(copy);
  W[v].deed = "know19";
  return split(W, J, en, p, h, { t: "pr", p: 6 }, "same2", null, function (m) { if (m.O && m.O.art === "nomen" && m.O.num > 1) { m.O.art = "nomen19"; m.O.num = 1; } });
});

/* ---- "legentēs laudat": those who are reading */
KINDS.push(function (W, J, en) {
  var p = at(W, "legō", /^legentēs$/), v = at(W, "laudō"), V, k2 = {}, k1 = {}, q1, q2, f, M = W.length;
  if (p < 0 || v < 0 || W[p].r !== "acc" || !J.l.some(function (l) { return l[0] === v && l[1] === p; })) { return null; }
  V = W.map(copy);
  f = A.form("laudō", W[v].w);
  if (!f) { return null; }
  V[p].fig = { kind: "folk", who: ["discipulus", "femina2"], num: 2, pl: true };
  W.forEach(function (x, i) { k2[i] = 1; });
  q2 = page(V, J.l, en, v, k2, f);
  if (!q2 || !q2.pat) { return null; }
  V.push({ w: W[p].w, lemma: "legō", r: "verb" });
  k1[M] = 1;
  q1 = page(V, [], en, M, k1, { t: "pr", p: 6 }, function (m) { m.S = again(q2.pat); });
  if (!q1) { return null; }
  q1.V.t = q2.V.t;
  return book([sheet(q1), sheet(q2)], "same2", V, en, M, p);
});
/* two pages with a word that stands on both: the added verb leaves the list of the words again, and its word lights up with it (p) */
function book(ps, sign, V, en, M, p) {
  var h = A.Cards(ps, sign, V, en), v;
  if (!h) { return null; }
  v = h.v[0];
  v.cue[p] = v.cue[M];
  v.cue.length = M;
  v.la = V.slice(0, M).map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  return h;
}

/* ---- "quisquis labōrat discit": nobody knows yet who it is; "quidquid dīcis audiō": nobody knows yet what it is */
KINDS.push(function (W, J, en) {
  var w = at(W, "quisquis"), v = [], V, L, k1, k2 = {}, f1, f2, q1, q2, thing, i;
  W.forEach(function (x, i) { if (x.r === "verb") { v.push(i); } });
  if (w !== 0 || v.length !== 2 || (J.box || []).length || !/^(nom|acc)$/.test(W[w].r) || !/^qui[sd]qui[sd]$/.test(low(W[w].w))) { return null; }
  thing = /^quidquid$/.test(low(W[w].w));
  V = W.map(copy);
  V[w].fig = thing ? { kind: "thing", art: "quid", flag: "a", num: 1 } : { kind: "folk", who: ["quis"], num: 1 };
  L = J.l.filter(function (l) { return !(l[0] === v[1] && l[1] === w); });
  if (!L.some(function (l) { return l[0] === v[0] && l[1] === w; })) { return null; }
  k1 = tree(L, v[0], {});
  for (i = 0; i < W.length; i++) { if (!k1[i]) { k2[i] = 1; } }
  f1 = A.form(W[v[0]].lemma, W[v[0]].w, null, W[v[0]].tag);
  f2 = A.form(W[v[1]].lemma, W[v[1]].w, null, W[v[1]].tag);
  if (!f1 || !f2) { return null; }
  /* (what is said and heard; "quidquid placet" would need another page) */
  if (thing && (W[w].r !== "acc" || f1.pass || f2.pass || W[v[1]].lemma === "sum" || L.some(function (l) { return l[0] === v[1] && W[l[1]].r === "acc"; }))) { return null; }
  q1 = page(V, L, en, v[0], k1, f1);
  if (!q1) { return null; }
  q2 = page(V, L, en, v[1], k2, f2, function (m) { if (thing) { m.O = again(q1.pat); } else { m.S = again(q1.V.pass ? q1.pat : q1.act); } });
  if (!q2) { return null; }
  /* (several shadows praise the one with the question mark: he is not one of them) */
  if (q2.hid) { q2.act.num = 2; q2.act.who = ["umbra", "umbra"]; }
  return A.Cards([sheet(q1), sheet(q2)], thing ? "same2" : "so", V, en);
});

/* ---- "puer nōlēns venit": he comes, but his heart is not in it */
Lex.ADJ["@nōlēns"] = "+nolens19 sad";
var UNWILLING = '<path d="' + G.HEART + '" transform="scale(3)" fill="#d9c9b0" stroke="' + LINE + '" stroke-width=".7"/>' + S("M-16,-14L16,15", LINE, 8) + S("M-16,-14L16,15", RED, 5);
FX.trudge19 = { set: "via", pos: [0, 100], walk: true, f: function (s) {
  var a = s.A, x0 = s.from ? s.from.x + 20 : -262, x1 = a.x, x, g = u(s.t, s.go, s.V + 1.6, E.sine);
  if (s.to) { x1 = s.to.x - 104; }
  x = mix(x0, x1, g);
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk((x - x0) * 0.8, 0.6 * Math.min(1, g * 8, (1 - g) * 8)); }
  a.p.head = 15 + 2 * Math.sin(s.L * 1.6);
  a.p.lean = 6;
  a.p.look = [0.3, 0.9];
  a.p.brow = -15;
  a.p.mouth = "frown";
  a.p.eyes = "open";
  a.p.F = [11, -20];
  a.p.n = [-11, -20];
  s.air.pic("unwilling", UNWILLING, x - 42, GY - 112 + 2 * Math.sin(s.L * 1.8), 1.15 * s.pop(0.5), 1);
} };
KINDS.push(function (W, J, en) {
  var p = at(W, "nōlō", /^nōlēns$/), v = at(W, "veniō"), V;
  if (p < 0 || v < 0 || !J.l.some(function (l) { return l[1] === p && l[2] === "adj" && W[l[0]].r === "nom" && Lex.WHO[W[l[0]].lemma]; })) { return null; }
  V = W.map(copy);
  V[p].lemma = "@nōlēns";
  V[v].deed = "trudge19";
  return stage0(V, J, en);
});

/* ---- "cūrae pellendae sunt": it is still to be done */
function duty(W, L, en, n, g, s, keep) {
  /* n the noun, g the gerundive, s the form of "sum" */
  var f = A.form("sum", low(W[s].w)), V = W.map(copy), q;
  if (!f) { return null; }
  V[s].lemma = W[g].lemma;
  if (W[g].deed) { V[s].deed = W[g].deed; }
  q = page(V, L.filter(function (l) { return l[1] !== g; }), en, s, keep, { t: f.t, p: f.p, pass: true }, function (m) { m.must = true; m.verb.t = "fu"; }, W[Math.min(s, g)].w + " " + W[Math.max(s, g)].w, [s, g]);
  return q;
}
KINDS.push(function (W, J, en) {
  var g = at(W, "pellō", /^pellend/), s = at(W, "sum"), n = at(W, "cūra"), keep = {}, q, h;
  if (g < 0 || s < 0 || n < 0 || W.length !== 3 || W[n].r !== "nom") { return null; }
  W.forEach(function (x, i) { keep[i] = 1; });
  q = duty(W, J.l, en, n, g, s, keep);
  if (!q) { return null; }
  h = Y.scene(q, en);
  if (h) { A.must(h); }
  return h;
});

/* ---- "labōre factō fābula nārranda est": this is done, and that is still to be done */
SIGN.done19 = '<circle r="11" fill="#3f7a3c" stroke="#fffaf0" stroke-width="2"/>' + S("M-5,0L-1.500,4.500L6,-5", "#fff", 3.4);
KINDS.push(function (W, J, en) {
  var g = at(W, "nārrō", /^nārrand/), s = at(W, "sum"), n = at(W, "fābula"), a = J.l.filter(function (l) { return l[2] === "abs"; })[0], k1 = {}, k2 = {}, V, q1, q2, h, p, j;
  if (g < 0 || s < 0 || n < 0 || !a || (J.box || []).length !== 1 || W[n].r !== "nom") { return null; }
  j = a[0]; p = a[1];
  if (W[j].lemma !== "labor" || W[p].lemma !== "faciō") { return null; }
  k1[j] = k1[p] = 1;
  [g, s, n].forEach(function (i) { k2[i] = 1; });
  if (W.some(function (x, i) { return !k1[i] && !k2[i]; })) { return null; }
  q2 = duty(W, J.l, en, n, g, s, k2);
  if (!q2) { return null; }
  V = W.map(copy);
  V[j].r = "nom";
  V[p].r = "verb";
  q1 = page(V, [[p, j, ""]], en, p, k1, { t: "pf", p: 3, pass: true });
  if (!q1) { return null; }
  h = A.Cards([{ q: q1, pre: [], sign: "done19" }, { q: q2, pre: [], sign: "must" }], "so", V, en);
  return h && loosen(h, h.pair[0], Y.clean(W[j].w + " " + W[p].w), [low(W[j].w), low(W[p].w)]);
});
/* the frame and the one plate of the phrase that is cut loose (as in absolute.js) */
function loosen(h, p, text, gone) {
  var b0 = h.build, f0 = h.frame;
  h.build = function (c) {
    var b, e, t;
    b0(c);
    b = c.ps[0];
    e = b.p0.firstChild;
    e.setAttribute("stroke", TEAL);
    e.setAttribute("stroke-width", 4);
    e.setAttribute("stroke-dasharray", "10 6");
    b.vb.root.remove();
    b.vb = new G.Verb(c.top, G.esc(text));
    e = b.vb.root.children;
    e[0].setAttribute("fill", DARK);
    e[1].setAttribute("fill", TEAL);
    e[1].setAttribute("stroke", CREAM);
    e[2].setAttribute("opacity", 0.3);
    e[3].setAttribute("fill", "#fff");
    c.row = c.row.filter(function (r) {
      if (r.b !== b || gone.indexOf(low(r.text)) < 0) { return true; }
      t = r.g.root || r.g.g;
      if (t) { t.remove(); }
      return false;
    });
  };
  h.frame = function (c, t, L, tt) {
    var b = c.ps[0], z;
    f0(c, t, L, tt);
    z = Math.min(c.big, 208 / b.vb.w);
    b.vb.at(p.x, 29, z * G.pop(t, p.t0 + 0.1));
  };
  return h;
}

/* ---- word groups without a verb: "sine culpā", "per agrōs", "cum rēge fortī". A quiet picture: a gray shadow (nobody says who it is)
   stands or walks where the little word puts it, and an arrow or a ring in the color of the case shows it once more. There is no plate for a
   verb, and the whole group stands on one tag. Each layout below gets s (the stage), a (the shadow), b (what the group names), o (its kind). */
var INK = { acc: "#7b3fb0", abl: "#0f7280" }, LAY = {};
FX.group19 = { f: function () {} };
/* somebody, no matter who: a pale gray shadow in a tunic */
(function () {
  var U = K.WHO.umbra, o = {}, k;
  for (k in U) { o[k] = U[k]; }
  o.h = {};
  for (k in U.h) { o.h[k] = typeof U.h[k] === "string" ? U.h[k].replace(/#7b6a57/g, "#a3aeb8") : U.h[k]; }
  o.sk = o.sl = o.c = "#c2cad1";
  o.c2 = "#a3aeb8";
  o.shoe = "#8f9aa4";
  o.dress = "tunic";
  K.WHO.umbra19 = o;
})();
/* a dashed way in the color of the case from x0 to x1, "up" at its middle; v: how much of it is there */
function way(s, o, x0, x1, y, up, v, y1) {
  var g = s.air.get("way19", function () { return K.grp(s.c.fx, '<path fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/><path fill="none" stroke="' + INK[o.cs] + '" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="10 8"/><path fill="' + INK[o.cs] + '" stroke="#fffaf0" stroke-width="1.800" stroke-linejoin="round" d="M-7,-11L14,0L-7,11Z"/>'); }),
    d = "", i, x = x0, z = y, px = x0, py = y, e = g.children, w;
  if (y1 == null) { y1 = y; }
  for (i = 0; i <= 20; i++) { w = v * i / 20; px = x; py = z; x = mix(x0, x1, w); z = mix(y, y1, w) - 4 * up * w * (1 - w); d += (i ? "L" : "M") + x.toFixed(1) + "," + z.toFixed(1); }
  g.style.display = v > 0.02 ? "" : "none";
  e[0].setAttribute("d", d);
  e[1].setAttribute("d", d);
  e[2].setAttribute("transform", "translate(" + x.toFixed(1) + " " + z.toFixed(1) + ") rotate(" + (Math.atan2(z - py, x - px || 0.01) * 180 / Math.PI).toFixed(1) + ")");
}
/* a dashed ring in the color of the case: here, and nowhere else */
function ring(s, o, x, y, rx, ry, v, par) {
  var pale = par === s.c.front ? 0 : 0.16;
  var g = s.air.get("ring19", function () { return K.grp(par || s.c.marks, '<ellipse fill="' + INK[o.cs] + '" fill-opacity="' + pale + '" stroke="#fffaf0" stroke-width="7"/><ellipse fill="none" stroke="' + INK[o.cs] + '" stroke-width="4" stroke-dasharray="10 7" stroke-linecap="round"/>'); }), i;
  g.style.display = v > 0.02 ? "" : "none";
  g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + Math.max(0.001, v).toFixed(3) + ")");
  for (i = 0; i < 2; i++) { g.children[i].setAttribute("rx", rx); g.children[i].setAttribute("ry", ry); }
}
function behind(s, b) { if (!b.back19) { b.back19 = 1; s.c.back.appendChild(b.root); b.unblock(); } }
function step(s, a, x0, x1, g) { a.p.x = mix(x0, x1, g); if (g > 0 && g < 1) { a.walk(a.p.x - x0, Math.min(1, g * 8, (1 - g) * 8)); } }
/* more figures of the same kind: they stand at x */
function more(s, key, who, x, f, z) {
  var e = s.air.get(key, function () { return new T.Folk(s.c.fig, { who: who, num: who.length, adj: [] }, z || 1); });
  e.x = x;
  e.f = f;
  e.p = { mouth: "smile", look: [0.6, 0] };
  return e;
}
function groundY(b) { return b.fl === "g" ? GY + 6 : GY - 66; }

/* "ab urbe", "ex Italiā": away from it */
LAY.from = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 1.6, E.sine), x0 = o.x0 == null ? -104 : o.x0;
  behind(s, b);
  b.at(-104, groundY(b) - (o.y || 0), s.in(b) * (o.z || 1.35));
  step(s, a, x0, 104, g);
  way(s, o, x0 - (o.back || 0), 128, GY - 134, 8, g);
};
/* "ē terrā": up out of the ground */
LAY.up = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 1.2, E.io), h = 1 - Math.pow(1 - g, 2);
  behind(s, b);
  b.at(-72, GY + 6, s.in(b) * 1.75);
  s.air.pic("hole", '<ellipse rx="34" ry="8" fill="#3b2415" stroke="' + LINE + '" stroke-width="2.200"/>', -72, GY - 6, s.in(b), 1, 0, s.c.back);
  a.p.x = mix(-72, 72, g);
  a.p.y = GY - 4 - 46 * 4 * g * (1 - g) * 0.7 + 4 * g;
  a.p.s = mix(0.36, 1, Math.min(1, h * 1.2));
  a.p.sh = g > 0.95 ? 1 : 0;
  a.p.F = T.mix2([30, -62], [15.5, -23], u(g, 0.8, 1));
  a.p.n = T.mix2([-30, -62], [-16, -23], u(g, 0.8, 1));
  way(s, o, -72, 84, GY - 44, 40, g, GY - 132);
};
/* "ad moenia", "in medium agrum": to it */
LAY.to = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 1.7, E.sine), x1 = o.x1 == null ? 34 : o.x1;
  behind(s, b);
  b.at(o.bx == null ? 118 : o.bx, groundY(b) + (o.y || 0), s.in(b) * (o.z || 1.35));
  if (o.add) { o.add(s, b, a, g); }
  step(s, a, -178, x1, g);
  if (o.down) { way(s, o, -178, x1, GY - 112, 34, g, GY - 134); } else { way(s, o, -170, x1 + 30, GY - 134, 8, g); }
};
/* "per agrōs", "trāns mare", "praeter mētam": through it, across it, past it */
LAY.through = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.3, s.V + 1.9, E.sine), x0 = -164, x1 = 154;
  behind(s, b);
  b.at(0, GY + 6 + (o.y || 0), s.in(b) * (o.z || 1.6));
  if (o.add) { o.add(s, b, a, g); }
  if (o.boat) {
    /* over the sea in a little ship */
    a.p.x = mix(-74, 74, g);
    a.p.s = 0.86;
    a.p.y = GY - 14 + 2 * Math.sin(s.L * 2);
    a.p.sh = 0;
    hull(s, a.p.x, GY + 6 + 2 * Math.sin(s.L * 2), 1, 2 * Math.sin(s.L * 1.7));
  } else if (o.bridge) {
    step(s, a, x0, x1, g);
    a.p.y = GY - 26 * Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(a.p.x) / 104), 2));
    s.air.pic("bridge", P("#a8713c", "M-112,2Q0,-54 112,2V12Q0,-40 -112,12Z", 2.4) + S("M-84,-10V0M-50,-20V-8M0,-26V-14M50,-20V-8M84,-10V0", "#6f4524", 2.4), 0, GY + 2, s.in(b), 1, 0, s.c.back);
  } else { step(s, a, x0, x1, g); }
  way(s, o, o.boat ? -146 : x0, o.boat ? 146 : x1 + 14, GY - 134, o.boat ? 24 : o.bridge ? 18 : 6, g);
};
function hull(s, x, y, z, r, bare) {
  if (!bare) { s.air.pic("mast", Q.X.navis[0], x, y, z * 1.32, 1, r, s.c.back); }
  s.air.pic("hull", P("#a8713c", "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    S("M-39,-12H41", "#6f4524", 1.8) + S("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6), x, y, z * 1.32, 1, r, s.c.front);
}
/* "in aedificiō vetere", "in tōtō mundō": inside it, and he stays there */
LAY.inside = function (s, a, b, o) {
  var v = s.pop(s.V - 0.2), x = o.x || 0, k = o.k || 1;
  if (b && !b.folk) { behind(s, b); b.at(x, o.by == null ? GY + 6 : o.by, s.in(b) * (o.z || 2)); }
  a.p.x = x + (o.ax || 0);
  a.p.y = o.ay == null ? GY : o.ay;
  a.p.s = k;
  if (o.ay != null) { a.p.sh = 0; }
  if (o.add) { o.add(s, b, a, v); }
  if (o.ring) { ring(s, o, x + (o.ring[4] || 0), o.ring[0], o.ring[1], o.ring[2], v, o.ring[3] ? s.c[o.ring[3]] : null); }
};
/* "ante iānuam", "prae līmine", "ante poētam": in front of it */
LAY.before = function (s, a, b, o) {
  var v = s.pop(s.V - 0.2);
  if (b.folk) { b.p.x = 62; b.f = -1; b.p.look = [0.8, 0]; a.p.x = -42; a.f = 1; ring(s, o, -42, GY + 3, 40, 10, v); return; }
  behind(s, b);
  b.at(18, GY - 2, s.in(b) * 1.95);
  a.p.x = -34;
  a.p.y = GY + 8;
  ring(s, o, -34, GY + 10, 42, 10, v);
};
/* "sub lūnā plēnā": under it */
LAY.under = function (s, a, b, o) {
  var v = u(s.t, s.V - 0.3, s.V + 0.5);
  s.air.pic("night", '<rect x="-420" y="-20" width="840" height="' + (GY + 18) + '" fill="#1d2f56" opacity=".86"/>' + '<path d="M-190,30h.1M-150,84h.1M-96,22h.1M-118,120h.1M102,26h.1M146,74h.1M188,34h.1M120,128h.1M176,120h.1M-196,130h.1" stroke="#fff6d0" stroke-width="3.400" stroke-linecap="round"/>', 0, 0, 1, 1, 0, s.c.marks);
  s.air.pic("ray", '<path d="M-22,0L22,0L62,128H-62Z" fill="#fff3b0" opacity=".34"/>', 0, 62, 1, v, 0, s.c.back);
  b.at(0, 38 + 1.5 * Math.sin(s.L * 1.4), s.in(b) * (o.z || 1));
  a.p.x = 0;
  a.p.s = 0.88;
  a.p.look = [0.2, -1];
  a.p.head = -12;
  ring(s, o, 0, GY + 4, 62, 11, s.pop(s.V - 0.2));
};
/* "inter nautās": in the middle of them */
LAY.among = function (s, a, b, o) {
  var v = s.pop(s.V - 0.2), on = o.go ? u(s.t, s.V - 0.2, s.V + 0.2) : 0, dx = on * 7 * Math.sin(s.L * 0.9), e = more(s, "others", o.who, 104 + dx, o.go ? 1 : -1);
  b.f = 1;
  b.p.x = -104 + dx;
  if (on) { b.walk(s.L * 60, on); e.walk(s.L * 60, on); b.p.lean = e.p.lean = 3; s.air.dust(0.8 * on, -150, GY + 2, -1); }
  e.show(s.in(b) > 0.5 ? 1 : 0);
  e.commit(s.L);
  a.p.x = 0;
  if (o.go) { a.p.look = [0.7, 0]; }
  ring(s, o, 0, GY + 4, 34, 9, v);
};
/* "cum rēge fortī": at his side */
LAY.beside = function (s, a, b, o) {
  var w = a.wide + b.wide - 8, x0 = -w / 2, dx = o.own ? 0 : mix(-52, 0, u(s.t, s.V - 0.1, s.V + 1.5, E.sine)), on = !o.own && s.t > s.V - 0.1 && s.t < s.V + 1.5 ? 1 : 0, sh = o.own ? -34 : 0;
  a.f = b.f = 1;
  a.p.x = x0 + a.wide / 2 + dx + sh;
  b.p.x = x0 + a.wide + b.wide / 2 - 8 + dx + sh;
  if (on) { a.walk(dx * 0.9 + 60, 0.8); b.walk(dx * 0.9 + 66, 0.8); }
  a.p.F = [27, -38];
  if (!b.away) { b.p.n = [-26, -38]; b.p.nb = -1; }
  ring(s, o, dx + sh, GY + 4, w / 2 + 6, 13, s.pop(s.V - 0.3));
};
/* "apud amīcum meum": at his house */
LAY.home = function (s, a, b, o) {
  s.air.pic("home", Q.X.casa[0], 24, GY - 4, 2.3 * s.in(b), 1, 0, s.c.back);
  b.p.x = 66;
  b.f = -1;
  a.p.x = -30;
  a.f = 1;
  if (s.t > s.V) { b.p.F = [26, -72 + 5 * Math.sin(s.L * 6)]; b.p.mouth = "open"; }
  ring(s, o, 18, GY + 4, 100, 12, s.pop(s.V - 0.2));
};
/* "sine culpā": without it: crossed out, and his hands are empty */
LAY.without = function (s, a, b, o) {
  var v = u(s.t, s.V, s.V + 0.35, E.back), g = b.fl === "g", x = o.bx == null ? 66 : o.bx, y = g ? GY - 26 : GY - 70;
  b.unblock();
  b.at(x, y, s.in(b) * (o.z || 1.3), 0, 1 - 0.45 * u(s.t, s.V, s.V + 0.4));
  a.p.x = o.own ? -118 : -62;
  a.f = 1;
  a.p.F = T.mix2([15.5, -23], [34, -44], u(s.t, s.V, s.V + 0.4));
  a.p.n = T.mix2([-16, -23], [-34, -44], u(s.t, s.V, s.V + 0.4));
  s.air.pic("no19", S("M-38,-32L38,32M38,-32L-38,32", CREAM, 14) + S("M-38,-32L38,32M38,-32L-38,32", RED, 8), x, g ? y - 22 : y, v, 1);
};
/* "propter populum līberum": it is the cause */
LAY.cause = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 0.9, E.io);
  b.p.x = -98;
  b.f = 1;
  a.p.x = 128;
  a.f = g > 0.9 ? 1 : -1;
  way(s, o, -66, 128, GY - 124, 20, g, GY - 136);
  s.air.pic("why", '<circle r="17" fill="' + CREAM + '" stroke="' + INK[o.cs] + '" stroke-width="3"/><g transform="scale(1.150)">' + SIGN.because + "</g>", 32, 44, s.pop(s.V + 0.4), 1);
  if (g > 0.9) { a.p.F = [30, -70]; a.p.n = [-30, -70]; a.p.sky = T.hop(s.t, s.V + 0.9, 12, 0.5); }
};
/* "salūtis causā": this is what it is for */
LAY.sake = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 1.8, E.sine), h;
  b.at(126, GY - 66 + 2 * Math.sin(s.L * 1.8), s.in(b) * 1.25);
  s.air.pic("aim", '<circle r="54" fill="none" stroke="#fffaf0" stroke-width="7"/><circle r="54" fill="none" stroke="' + INK[o.cs] + '" stroke-width="4" stroke-dasharray="10 7"/>', 126, GY - 66, s.pop(s.V - 0.2), 1);
  step(s, a, -170, 6, g);
  h = g > 0.9 ? 1 : 0.6;
  a.p.F = [36, -58 * h - 10];
  a.p.look = [0.9, -0.2];
  way(s, o, -164, 104, GY - 134, 10, g, GY - 128);
};
/* "dē linguā Latīnā": this is what the talk is about */
LAY.about = function (s, a, b, o) {
  var v = s.pop(s.V - 0.6), x = 46, y = 74;
  a.p.x = -96;
  a.p.F = [17, -57];
  a.p.mouth = "open";
  s.air.pic("talk", '<path d="M-52,20L-96,44L-40,40Z" fill="' + CREAM + '" stroke="' + INK[o.cs] + '" stroke-width="3" stroke-linejoin="round"/><path d="' + G.puff(74, 50, 14) + '" fill="' + CREAM + '" stroke="' + INK[o.cs] + '" stroke-width="3.400" stroke-dasharray="11 6"/><path d="M-50,22L-70,34L-40,36Z" fill="' + CREAM + '"/>', x, y, v, 1, 0, s.c.back);
  b.at(x, y, Math.min(v, s.in(b)) * 1.15);
  s.air.waves("voice", u(s.t, s.V - 0.3, s.V), -72, GY - 66, 1);
};
/* "prō puerīs": he stands up for them */
LAY.shield = function (s, a, b, o) {
  var g = u(s.t, s.V - 0.1, s.V + 0.7, E.io), x = mix(-150, -26, g);
  b.p.x = 72;
  b.f = -1;
  a.f = -1;
  if (g < 1) { a.f = 1; step(s, a, -150, -26, g); } else { a.p.x = -26; a.p.F = [32, -48]; a.p.n = [-34, -50]; a.p.lean = 3; }
  s.air.pic("guard", P("#2f6d80", "M-24,-34C-12,-34 -5,-37 0,-42C5,-37 12,-34 24,-34C26,0 17,24 0,36C-17,24 -26,0 -24,-34Z", 2.6) + P("#e2a93c", "M-15,-25C-8,-25 -3,-27 0,-30C3,-27 8,-25 15,-25C16,-2 11,14 0,23C-11,14 -16,-2 -15,-25Z", 1.8) +
    '<path d="' + G.HEART + '" transform="translate(0 -4) scale(1.500)" fill="#e2584f" stroke="' + LINE + '" stroke-width="1.200"/>', x - 40, GY - 46, 0.96 * s.pop(s.V + 0.6), 1);
  ring(s, o, 20, GY + 4, 122, 13, s.pop(s.V + 0.8));
};
/* "in magnā paupertāte": this is how things stand with him: he is in the middle of it */
LAY.state = function (s, a, b, o) {
  var v = u(s.t, s.V - 0.5, s.V - 0.1, E.io);
  s.air.pic("round", '<rect x="-74" y="-188" width="148" height="200" rx="34" fill="' + INK[o.cs] + '" fill-opacity=".1" stroke="#fffaf0" stroke-width="7"/><rect x="-74" y="-188" width="148" height="200" rx="34" fill="none" stroke="' + INK[o.cs] + '" stroke-width="4" stroke-dasharray="11 8"/>', 0, GY + 2, v, 1, 0, s.c.back);
  b.at(0, 44 + 1.6 * Math.sin(s.L * 1.6), s.in(b) * (o.z || 1.05));
  a.p.x = 0;
  a.p.s = 0.82;
  a.p.head = 12 * v;
  a.p.lean = 4 * v;
  a.p.look = [0.1, 0.9];
  if (o.add) { o.add(s, b, a, v); }
};
/* "vultū trīstī", "in genū puerī": a part of the body, seen large */
LAY.part = function (s, a, b, o) {
  var v = s.pop(s.V - 0.1), p;
  a.p.x = o.lens ? -64 : 0;
  if (o.pose) { o.pose(s, a); }
  a.commit(s.L);
  a.done = true;
  p = a.pt(o.p[0], o.p[1]);
  s.air.pic("spot19", '<ellipse rx="' + o.p[2] + '" ry="' + o.p[3] + '" fill="none" stroke="#fffaf0" stroke-width="7"/><ellipse rx="' + o.p[2] + '" ry="' + o.p[3] + '" fill="none" stroke="' + INK[o.cs] + '" stroke-width="4" stroke-dasharray="10 7"/>', p[0], p[1], v, 1);
  if (b && o.lens) {
    s.air.pic("lens", S("M0,0L" + (82 - p[0]).toFixed(1) + "," + (GY - 78 - p[1]).toFixed(1), INK[o.cs], 3), p[0], p[1], 1, v > 0.5 ? 0.8 : 0, 0, s.c.back);
    b.at(82, GY - 78, s.in(b) * 1.5);
  } else if (b) { b.show(0); b.at(0, 0, 0.001); }
};

Q.X.luna19 = ['<circle r="38" fill="#fff3b0" opacity=".35"/><circle r="29" fill="#ffe9a0" stroke="' + LINE + '" stroke-width="2.200"/><circle cx="-9" cy="-8" r="6" fill="#ecc968"/><circle cx="10" cy="6" r="8" fill="#ecc968"/><circle cx="8" cy="-14" r="3.500" fill="#ecc968"/><circle cx="-10" cy="13" r="4" fill="#ecc968"/>', 60, 30, 30];
Q.X.amor19 = Q.X.amor;
Q.X.isle19 = [Q.X.insula[0].replace(/^<path[^>]*>/, "")].concat(Q.X.insula.slice(1));
/* an empty purse, upside down: only a moth comes out */
Q.X.empty19 = [Q.Ci(0, 0, 30, "#fffaf0", 2.4) + '<circle r="30" fill="none" stroke="#e2a93c" stroke-width="4"/><circle r="32.500" fill="none" stroke="' + LINE + '" stroke-width="1.600"/><circle r="27.500" fill="none" stroke="' + LINE + '" stroke-width="1.200"/>' +
  P("#b98a55", "M-7,3L-12,-6C-17,-15 -10,-22 0,-22C10,-22 17,-15 12,-6L7,3L11,8Q0,4 -11,8Z", 2) + S("M-8,1Q0,5 8,1", RED, 3) + P("#8a5a2c", "M-9,8Q0,4 9,8Q0,12 -9,8Z", 1.2) + P("#b9ad97", "M3,18C-3,11 -8,14 -4,19C-7,22 -2,25 3,20C8,25 13,22 10,19C14,14 9,11 3,18Z", 1.4) + S("M3,17V22", LINE, 1.6), 66, 33, 33];
Q.X.aed19 = [P("#d9c6a0", "M-46,-6V-62H46V-6Z", 1.8) + P("#cdb68a", "M-54,0V-7H54V0Z", 1.8) + P("#c8643c", "M-58,-62L0,-88L58,-62Z", 2) + S("M-40,-66L0,-83L40,-66", "#9b4527", 2) + P("#f3e7cb", "M-50,-7V-62H-39V-7ZM39,-7V-62H50V-7Z", 1.8) + P("#fdf6e3", "M-53,-62V-67H-36V-62ZM36,-62V-67H53V-62Z", 1.5) +
  S("M-43,-60L-46,-46L-42,-38L-45,-26M47,-14L43,-24L46,-32M12,-70L8,-76L12,-81M-26,-62L-22,-54L-26,-47", LINE, 1.3) + S("M39,-62L27,-51M39,-56L31,-49M39,-49L31,-62M36,-49.500Q33,-53 27,-51", "#8d8471", 0.8) + P("#e9dcc0", "M22,0L26,-6L32,-4L35,0Z", 1.2), 118, 88, 0];
Q.X.tally19 = [P("#cfc3aa", "M-20,0C-24,-18 -16,-31 0,-32C17,-32 24,-17 20,0Z", 2.2) + S("M-12,-22V-8M-6,-22V-8M0,-22V-8M6,-22V-8M-16,-11L10,-20M13,-22V-8", "#7b181d", 2.2), 46, 34, 0];
var BLUE = "#4f9fbe";
/* water between two banks, w to each side */
function banks(s, w, river) {
  var d = "M" + -w + ",0", i;
  for (i = -w; i < w; i += 28) { d += "q14,-9 28,0"; }
  s.air.pic("banks", P(BLUE, d + "V80H" + -w + "Z", 2) + S(river ? "M-30,14Q-14,26 -32,44M22,10Q38,22 20,42M-4,24Q8,34 -6,54" : "M-70,16q10,-8 20,0M-20,30q10,-8 20,0M34,14q10,-8 20,0M60,38q10,-8 20,0M-60,46q10,-8 20,0", "#d6eef5", 2.6) +
    P("#8fae6b", "M-480,80V-10Q" + (-w - 60) + ",-16 " + (-w - 6) + ",-6Q" + (-w + 6) + ",30 " + (-w - 4) + ",80ZM480,80V-10Q" + (w + 60) + ",-16 " + (w + 6) + ",-6Q" + (w - 6) + ",30 " + (w + 4) + ",80Z", 2), 0, GY + 4, 1, 1, 0, s.c.back);
}
/* the water in front of whoever is in it */
var WAVES = (function () { var d = "M-480,70V4Q-460,-6 -440,4", x; for (x = -400; x <= 480; x += 40) { d += "T" + x + ",4"; } return d + "V70Z"; })();
function waves(s, y) { s.air.pic("waves", P(BLUE, WAVES, 2), 4 * Math.sin(s.L), y, 1, 1, 0, s.c.front); }

/* what each group shows. The little word gives the layout; a few words have a picture of their own */
function kindOf(p, x, W, h, ad) {
  var l = x.lemma, who = Lex.WHO[l] || Lex.CROWD[l], F, o, cs = x.r, many = /(īs|ibus|ābus|ōs|ās|ēs)$/.test(low(x.w)), has = function (z) { return ad.some(function (i) { return W[i].lemma === z; }); };
  if (who) { F = who.split("|")[0].split(" "); }
  function thing(a, f, n) { return { kind: "thing", art: a, flag: f || "g", num: n || 1 }; }
  function folk(n) { return { kind: "folk", who: F, num: n, pl: n > 1 }; }
  if (cs === "acc") {
    if (p === "per" && l === "ager") { return { lay: "through", set: "via", fig: thing("ager", "g", 2), z: 2.35, y: 2 }; }
    if (p === "trāns" && l === "mare") { return { lay: "through", set: "via", fig: thing("mare"), y: 900, boat: 1, add: function (s) { banks(s, 112); } }; }
    if (p === "trāns" && l === "flūmen") { return { lay: "through", set: "via", fig: thing("flumen"), y: 900, bridge: 1, drop: ["magnus"], add: function (s) { banks(s, 84, true); } }; }
    if (p === "praeter" && l === "mēta") { return { lay: "through", set: "via", fig: thing("meta"), z: 1.35, y: -6 }; }
    if (p === "ad" && l === "moenia") {
      return { lay: "to", set: "via", fig: thing("moenia"), z: 1.25, x1: -26, bx: 104, drop: ["urbs"], add: function (s, b) { s.air.pic("town", Q.X.urbs[0], 106, GY - 32, 1.05 * s.in(b), 1, 0, s.c.marks); } };
    }
    if (p === "in" && l === "ager" && has("medius")) { return { lay: "to", set: "via", fig: thing("ager"), z: 2.9, bx: 0, x1: 0, y: 2, down: 1, drop: ["medius"], add: function (s, b, a, g) { s.air.pic("mid19", '<ellipse rx="46" ry="12" fill="#fffaf0" stroke="' + INK.acc + '" stroke-width="4"/><ellipse rx="24" ry="6" fill="' + INK.acc + '"/>', 0, GY + 1, s.in(b), 1, 0, s.c.back); } }; }
    if (p === "ante" && l === "iānua") { return { lay: "before", set: "vicus", fig: thing("porta") }; }
    if (p === "ante" && l === "poēta") { return { lay: "before", set: "forum", fig: folk(1) }; }
    if (p === "inter" && who && many) { return { lay: "among", set: l === "nauta" ? "quay" : "via", fig: { kind: "folk", who: F.slice(0, 2), num: 2, pl: true }, who: F.slice(0, 2), go: has("proficīscor"), drop: ["proficīscor"] }; }
    if (p === "apud" && l === "amīcus") { return { lay: "home", set: "hortus", fig: folk(1), a: ["ego"] }; }
    if (p === "propter" && l === "populus") { return { lay: "cause", set: "forum", fig: folk(4) }; }
    return null;
  }
  if (cs !== "abl") { return null; }
  if (/^(ā|ab|ē|ex)$/.test(p)) {
    if (l === "urbs") { return { lay: "from", set: "via", fig: thing("urbs"), z: 1.35 }; }
    if (l === "Italia") { return { lay: "from", set: "via", fig: thing("italia"), z: 1.45 }; }
    if (l === "terra") { return { lay: "up", set: "via", fig: thing("terra") }; }
    if (l === "liber" && many) { return { lay: "from", set: "ludus", fig: thing("liber", "h", 3), z: 1.3, x0: -20, back: 64 }; }
    return null;
  }
  if (p === "cum" && who) {
    o = has("mīlle") || l === "exercitus" ? 5 : l === "familia" ? 4 : many ? 2 : 1;
    return { lay: "beside", set: l === "rēx" || l === "cōnsul" ? "forum" : "via", fig: folk(o), a: has("vester") ? ["tu", "tu2"] : has("tuus") ? ["tu"] : null, own: W.some(function (y) { return y.r === "gen"; }) };
  }
  if (p === "sine" && Lex.THING[l]) {
    o = Lex.THING[l].split(" ");
    return { lay: "without", set: "hortus", fig: thing(o[0] === "amor" ? "amor19" : o[0], o[1]), a: has("tuus") ? ["tu"] : null, own: W.some(function (y) { return y.r === "gen"; }), bx: W.some(function (y) { return y.r === "gen"; }) ? -14 : null, z: l === "dīvitiae" || l === "opēs" ? 1.25 : 1.3 };
  }
  if (p === "prō" && who) { return { lay: "shield", set: "via", fig: folk(many ? 2 : 1) }; }
  if (p === "dē" && l === "lingua") { return { lay: "about", set: "ludus", fig: thing("lingua", "a") }; }
  if (p === "prae" && l === "līmen") { return { lay: "before", set: "vicus", fig: thing("porta") }; }
  if (p === "sub" && l === "lūna") { return { lay: "under", set: "via", fig: thing("luna19", "a"), drop: ["plēnus"] }; }
  if (p === "sub" && l === "sīdus") { return { lay: "under", set: "via", fig: thing("stella", "a", 3), z: 1.1, drop: ["clārus"] }; }
  if (p === "in") {
    if (l === "mare") { return { lay: "inside", set: "mare", fig: thing("mare"), ay: GY + 30, by: GY + 900, ring: [GY - 6, 62, 13, "front"], add: function (s, b, a) { a.p.y = GY + 30 + 2 * Math.sin(s.L * 1.6); waves(s, GY - 4); } }; }
    if (l === "libellus") { return { lay: "inside", set: "ludus", fig: thing("liber", "h"), z: 3, by: GY - 82, ay: GY - 46, k: 0.72, ring: [GY - 84, 46, 58, "front"] }; }
    if (l === "mundus") { return { lay: "inside", set: "hortus", fig: thing("orbis"), z: 3.1, by: GY - 80, ay: GY - 62, k: 0.42, drop: ["tōtus"], ring: [GY - 78, 98, 90, "front"], add: function (s) {
      [[-44, GY - 88], [40, GY - 92], [-26, GY - 22], [44, GY - 34]].forEach(function (p, i) { var e = more(s, "folk" + i, ["umbra19"], p[0], i % 2 ? -1 : 1, 0.42); e.p.y = p[1]; e.p.sh = 0; e.show(s.pop(s.V + 0.15 * i) > 0.5 ? 1 : 0); e.commit(s.L); });
    } }; }
    if (l === "nāvis") { return { lay: "inside", set: "mare", fig: thing("navis"), by: GY + 900, ay: GY - 4, k: 0.84, drop: ["parvus"], ring: [GY - 2, 70, 15, "marks"], add: function (s, b, a) { var y = 2 * Math.sin(s.L * 1.7); a.p.y = GY - 6 + y; a.p.lean = 4 * Math.sin(s.L * 1.7); hull(s, 0, GY + 8 + y, 0.68, 3 * Math.sin(s.L * 1.7), true); waves(s, GY + 12); } }; }
    if (l === "aedificium") { return { lay: "inside", set: "hortus", fig: thing("aed19"), z: 1.95, ring: [GY + 1, 60, 10, "back"] }; }
    if (l === "exsilium") { return { lay: "inside", set: "mare", fig: thing("isle19"), z: 2.1, x: -40, ax: -34, by: GY + 16, ay: GY - 14, drop: ["longus"], ring: [GY - 4, 112, 22, "marks"], add: function (s, b, a) { a.p.s = 0.9; a.p.head = 10; a.p.look = [0.8, 0.2]; s.air.pic("coast", P("#a9bf8d", "M-46,10Q-40,-6 -20,-6H26Q42,-6 46,10Z", 1.4), 158, 124, 1, 1, 0, s.c.marks); s.air.pic("away", Q.X.urbs[0], 160, 120, 0.6, 1, 0, s.c.marks); s.air.pic("tally", Q.X.tally19[0], 22, GY - 6, 1.15 * s.pop(s.V + 0.3), 1); waves(s, GY + 6); } }; }
    if (l === "speculum") { return { lay: "mirror", set: "cella", fig: { kind: "self" }, art: "speculum" }; }
    if (l === "vinculum") { return { lay: "inside", set: "via", fig: thing("vinculum", "h"), by: GY + 900, ring: [GY + 4, 60, 12], add: function (s, b, a, v) {
      var c = Q.X.vinculum[0], ball = '<circle r="19" fill="#5f6b78" stroke="' + LINE + '" stroke-width="2.400"/><path d="M-9,-8Q-4,-12 1,-12" stroke="#c3ccd6" stroke-width="3" fill="none" stroke-linecap="round"/>';
      a.p.F = [15, -38]; a.p.n = [-13, -38]; a.p.head = 14; a.p.lean = 3; a.p.look = [0, 0.9];
      s.air.pic("ball", ball, 92, GY - 10, v, 1);
      s.air.pic("ball2", ball, -92, GY - 10, v, 1);
      b.at(50, GY - 26, 1.05 * v, -66);
      s.air.pic("chain", c, -50, GY - 26, 1.05 * v, 1, 66);
      s.air.pic("cuffs", c, 0, GY - 45, 0.8 * v, 1, 90);
    } }; }
    if (l === "paupertās") { return { lay: "state", set: "via", fig: thing("empty19", "a"), drop: ["magnus"], z: 1.1, add: function (s, b, a) { a.p.F = [24, -34]; a.p.n = [-24, -34]; } }; }
    if (l === "fortūna") { return { lay: "state", set: "via", fig: thing("fortuna", "a") }; }
    if (l === "pēs") { return { lay: "part", set: "via", fig: thing("pes", "a"), drop: ["īnfīrmus"], p: [0, -4, 36, 13], lens: 1, pose: function (s, a) { var w = Math.sin(s.L * 5) * u(s.t, s.V - 0.4, s.V); a.p.lean = 9 * w; a.p.F = [32, -46 - 10 * w]; a.p.n = [-32, -46 + 10 * w]; a.p.brow = -14; s.air.sweat(u(s.t, s.V, s.V + 0.3), a.p.x, GY - 96); } }; }
    if (l === "genū") { return { lay: "part", set: "hortus", fig: thing("genu", "a"), a: ["puer"], drop: ["puer"], p: [5, -15, 15, 12], lens: 1 }; }
  }
  return null;
}
/* somebody and his picture in the mirror */
LAY.mirror = function (s, a, b, o) {
  a.p.x = -58;
  a.f = 1;
  b.x = 62;
  b.f = -1;
  if (s.t > s.V) { a.p.F = [24, -70 + 5 * Math.sin(s.L * 5)]; }
  s.air.pic("frame", '<ellipse rx="54" ry="82" fill="none" stroke="#fffaf0" stroke-width="7"/><ellipse rx="54" ry="82" fill="none" stroke="' + INK[o.cs] + '" stroke-width="4" stroke-dasharray="11 8"/>', 62, GY - 61, s.pop(s.V - 0.1), 1);
  s.air.pic("shine", S("M0,-9V9M-9,0H9M-5,-5L5,5M5,-5L-5,5", "#e2a93c", 2.6), 104, GY - 124, s.pop(s.V + 0.2) * (1 + 0.15 * Math.sin(s.L * 4)), 1);
  s.air.pic("shine2", S("M0,-7V7M-7,0H7", "#e2a93c", 2.6), 22, GY - 128, s.pop(s.V + 0.35) * (1 + 0.15 * Math.sin(s.L * 4 + 2)), 1);
};

/* one tag for the whole group, in the color of its case, and no plate for a verb */
function onetag(h, W, cs) {
  var b0 = h.build, text = Y.clean(W.map(function (x) { return x.w; }).join(" ")), v = h.v[0], t = 0.5;
  h.build = function (c) {
    var px, g;
    b0(c);
    c.tags.textContent = "";
    px = c.row[0] && c.row[0].g ? Math.max(17.5, c.row[0].g.h / 1.32) : 17.5;
    g = new G.Tag(c.tags, text, cs, { px: Math.min(26, px * 1.12) });
    c.row = [{ text: text, cs: cs, e: { x: 0 }, t0: t, name: "B", g: g }];
  };
  v.cue = W.map(function (x, i) { return t + 0.2 * i; });
  v.la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  return h;
}
function quiet(W, J, en, o, h) {
  var M = W.length, V = W.map(copy), L, q, z, keep = {}, i, drop = {};
  (o.drop || []).forEach(function (l) { W.forEach(function (x, i) { if (x.lemma === l && i !== h) { drop[i] = 1; } }); });
  W.forEach(function (x, i) { if (!x.r && i !== h) { drop[i] = 1; } });
  V.push({ w: "", lemma: "sum", r: "verb", deed: "group19" });
  V[h].r = "acc";
  V[h].fig = o.fig;
  L = J.l.filter(function (l) { return !drop[l[0]] && !drop[l[1]]; }).concat([[M, h, ""]]);
  for (i = 0; i <= M; i++) { if (!drop[i]) { keep[i] = 1; } }
  q = page(V, L, en, M, keep, { t: "pr", p: 3 }, function (m) { m.P = null; m.S = again({ kind: "folk", who: o.a || ["umbra19"], num: (o.a || [1]).length }); });
  if (!q || !q.pat) { return null; }
  q.group = o;
  o.cs = W[h].r;
  q.d = { set: o.set, pos: o.own ? [-118, o.bx == null ? 20 : o.bx] : [-60, 60], f: function (s) { LAY[o.lay](s, s.A, s.B, o); } };
  z = Y.scene(q, en);
  return z && onetag(z, W, o.cs);
}
KINDS.push(function (W, J, en) {
  var h = -1, p = -1, bad = false, V, o, ad = [], top = {};
  if (W.length < 2 || W.length > 4 || W.some(function (x) { return x.r === "verb"; })) { return null; }
  /* "locō inventō", "imperātōre veniente": a noun and what is done, or what it does */
  if (W.length === 2 && J.l.length === 1 && J.l[0][2] === "abs") {
    if (!/^(locus|imperātor)$/.test(W[J.l[0][0]].lemma) || !/^(inveniō|veniō)$/.test(W[J.l[0][1]].lemma)) { return null; }
    return loose(W, J.l[0][0], J.l[0][1], en);
  }
  if ((J.box || []).length) { return null; }
  /* one noun with its little word; everything else belongs to it */
  J.l.forEach(function (l) { top[l[1]] = 1; });
  W.forEach(function (x, i) { if (!top[i]) { if (h >= 0) { bad = true; } h = i; } });
  if (bad || h < 0 || !/^(acc|abl)$/.test(W[h].r)) { return null; }
  W.forEach(function (x, i) { if (!x.r) { if (p >= 0) { bad = true; } p = i; } else if (i !== h) { ad.push(i); if (x.r !== W[h].r && x.r !== "gen") { bad = true; } } });
  if (bad) { return null; }
  if (p < 0) {
    if (W[h].lemma === "causa" && ad.length === 1 && W[ad[0]].lemma === "salūs") { V = W.map(copy); o = { lay: "sake", set: "via", fig: { kind: "thing", art: "salus", flag: "a", num: 1 }, drop: ["salūs"] }; return quiet(V, J, en, o, h); }
    if (W[h].lemma === "vultus" && ad.length === 1 && W[ad[0]].lemma === "trīstis") {
      o = { lay: "part", set: "hortus", fig: { kind: "thing", art: "vultus", flag: "a", num: 1 }, a: ["vir"], drop: ["trīstis"], p: [0, -70, 40, 40], pose: function (s, a) { var v = u(s.t, s.V - 0.5, s.V); a.p.s = 1.18; a.p.mouth = v > 0.5 ? "frown" : "flat"; a.p.brow = -16 * v; a.p.look = [0.1, 0.8]; a.p.head = 6 * v; s.air.pic("tear", '<path d="M0,-6C4,0 4,4 0,4C-4,4 -4,0 0,-6Z" fill="#8fd0e6" stroke="' + LINE + '" stroke-width="1.400"/>', a.p.x + 17, GY - 72 + 16 * ((s.L * 0.6) % 1), 1.2, v * (1 - (s.L * 0.6) % 1)); } };
      return quiet(W, J, en, o, h);
    }
    return null;
  }
  o = kindOf(low(W[p].w), W[h], W, h, ad);
  return o ? quiet(W, J, en, o, h) : null;
});
function loose(W, n, p, en) {
  var V = W.map(copy), keep = {}, same = /nte$/.test(low(W[p].w)), q, h;
  V[n].r = "nom";
  V[p].r = "verb";
  V[p].w = "";
  keep[n] = keep[p] = 1;
  q = page(V, [[p, n, ""]], en, p, keep, same ? { t: "pr", p: 3 } : { t: "pf", p: 3, pass: true });
  if (!q) { return null; }
  h = Y.scene(q, en);
  return h && onetag(h, W, "abl");
}

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    A.why = "";
    h = KINDS[i](W, J, en);
    if (h) { return h; }
    if (A.why) { why = "part 19: " + A.why; }
  }
  A.why = why;
  return null;
};
})(typeof window === "undefined" ? global : window);
