/* The same deed twice (2.47): two people or two things that a sentence sets side by side get a page each in the open book. "neque cōnsul
   neque rēgīna" (both crossed out), "aut pater aut māter" (a road that forks), "nōn sōlum hunc sed etiam illum", "amīcum et frūctum", and
   what is compared: "melius scrībit quam pater", "urbem antīquiōrem quam Rōmam", "pācem mālumus quam bellum" (the open side of the sign
   between the pages turns to what is more). */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, ADJ = Lex.ADJ, WHO = Lex.WHO, K = A.Cast, Q = A.Pic, SIGN = Q.SIGN, stage0 = A.stage, CREAM = "#fffaf0";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }
SIGN.gt = Q.B(K.S("M-5,-7L6,0L-5,7", "#fff", 3.6), "#b3202a");
SIGN.lt = Q.B(K.S("M5,-7L-6,0L5,7", "#fff", 3.6), "#b3202a");
SIGN.either = Q.B(K.S("M0,8.500V4C0,1 -2,0 -5,-2.500M0,4C0,1 2,0 5,-2.500", "#fff", 2.8) + '<path d="M-10,-6.500L-2.500,-5.800L-7.300,.300ZM10,-6.500L2.500,-5.800L7.300,.300Z" fill="#fff"/>', "#2f6d80");

/* one page: the words in "skip" belong to the other one */
function page(W, L, en, v, skip, f, mend, text, w) {
  var m = A.read(W, { l: L.filter(function (l) { return !skip[l[0]] && !skip[l[1]] && l[2] !== "cl"; }), box: [] }, en, { skip: skip, w: w || [v], lem: W[v].lemma, text: text || W[v].w, f: copy(f) }), q, i;
  if (!m) { return null; }
  if (mend) { mend(m); }
  i = m.no;
  m.no = null;
  q = Y.model(m, W, plain(en));
  /* "never", "not": the page is crossed out */
  if (q && i != null) { q.denied = i; }
  if (q) { q.badges = true; }
  return q;
}
/* everything that hangs on a word */
function tree(L, i, out) { out[i] = 1; L.forEach(function (l) { if (l[0] === i && !out[l[1]]) { tree(L, l[1], out); } }); return out; }
/* the pages with their small words */
function sheet(q, pre) { var p = { q: q, pre: pre || [] }; if (q.denied != null) { p.deny = true; p.pre.push([[q.denied], "no", 0.25]); } return p; }
function many(w, r) { w = low(w); return r === "acc" ? /(ōs|ās|ēs|īs|[^aeiouāēīōū]ia|a)$/.test(w) : r === "nom" ? /(ī|ae|ēs|a)$/.test(w) : /(īs|ibus|ābus)$/.test(w); }
function person(q) { return q && q.act && q.act.kind === "folk" && !q.act.hid; }
/* the plate of a page without a verb of its own: "quam" */
function plate(h, i, text) {
  var b0 = h.build;
  h.build = function (c) {
    var b, e;
    b0(c);
    b = c.ps[i];
    b.vb.root.remove();
    b.vb = new G.Verb(c.top, G.esc(text));
    if (!text) { b.vb.root.style.display = "none"; }
    e = b.vb.root.children;
    e[0].setAttribute("fill", "#4d3a22");
    e[1].setAttribute("fill", "#7d6138");
    e[1].setAttribute("stroke", CREAM);
    e[2].setAttribute("opacity", 0.3);
    e[3].setAttribute("fill", "#fff");
  };
  return h;
}
function one(W, r) { var v = -1; W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } }); return v < 99 && v >= 0 ? v : -1; }

/* ---- two subjects, two objects */
function two(W, J, en) {
  var v = one(W), L = J.l.map(function (l) { return l.slice(); }), c = [], a = -1, b = -1, kind = "", f, s1 = {}, s2 = {}, q1, q2, V, i, d, pre1 = [], pre2 = [], kids, ps, deny = false, h, z;
  if (v < 0 || (J.box || []).length) { return null; }
  V = W.map(copy);
  W.forEach(function (x, i) { if (!x.r && /^(neque|nec|aut|et|ac|atque|sed|etiam|nōn|sōlum)$/.test(low(x.w))) { c.push(i); } });
  z = c.map(function (i) { return low(W[i].w).replace("nec", "neque").replace(/^(ac|atque)$/, "et"); }).join(" ");
  kids = L.filter(function (l) { return l[0] === v && /^(nom|acc|dat)$/.test(W[l[1]].r || ""); }).map(function (l) { return l[1]; });
  if (z === "neque neque") { kind = "and"; deny = true; } else if (z === "aut" || z === "aut aut") { kind = "either"; } else if (z === "et") { kind = "and"; } else if (z === "nōn sōlum sed etiam") { kind = "and"; }
  else if (!z && W.filter(function (x) { return x.lemma === "alter" && x.r === "dat"; }).length === 2) { kind = "twice"; } else { return null; }
  if (kind === "twice") {
    /* "to one son a field, to the other money" */
    d = kids.filter(function (i) { return W[i].r === "dat"; });
    c = kids.filter(function (i) { return W[i].r === "acc"; });
    if (d.length !== 2 || c.length !== 2) { return null; }
    if (V[d[1]].lemma === "alter") { V[d[1]].lemma = V[d[0]].lemma; V[d[1]].called = W[d[1]].w; }
    a = c[0]; b = c[1];
    tree(L, d[1], s1); tree(L, b, s1); tree(L, d[0], s2); tree(L, a, s2);
    c = [];
  } else {
    i = c[c.length - 1];
    b = kids.filter(function (k) { return k > i; })[0];
    if (b == null) { return null; }
    a = kids.filter(function (k) { return k < i && W[k].r === W[b].r; }).pop();
    if (a == null || W[a].r === "dat") { return null; }
    tree(L, b, s1); tree(L, a, s2);
    c.forEach(function (i) { s1[i] = s2[i] = 1; });
    if (deny) { pre1 = [[[c[0]], "no", 0.25]]; pre2 = [[[c[1]], "no", 0.25]]; }
    else if (c.length === 4) { pre1 = [[[c[0], c[1]], "", 0.1]]; pre2 = [[[c[2], c[3]], "", 0.1]]; }
    else if (c.length === 2) { pre1 = [[[c[0]], "", 0.1]]; pre2 = [[[c[1]], "", 0.1]]; } else { pre2 = [[[c[0]], "", 0.1]]; }
  }
  f = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  if (!f) { A.why = "two: form"; return null; }
  if (W[b].r === "nom" && f.p > 3) { f = copy(f); f.p -= 3; }
  q1 = page(V, L, en, v, s1, f);
  if (!q1) { A.why = "two: " + A.why; return null; }
  /* "the queen and her fame": hers who stands on the first page */
  if (q1.pat && q1.pat.kind === "folk") { L.forEach(function (l) { if (l[0] === b && V[l[1]].r === "gen" && V[l[1]].lemma === "is") { V[l[1]].fig = { kind: "folk", who: q1.pat.who, num: q1.pat.num }; } }); }
  q2 = page(V, L, en, v, s2, f, function (m) {
    /* it is the same person who does it */
    if (W[b].r !== "nom" && person(q1)) { m.S = N.same(q1.act, []); }
    /* "to one son, to the other": two sons, not one and the same */
    if (kind === "twice" && m.D && m.D.kind === "folk" && m.D.who.length > 1) { m.D.who = m.D.who.slice(1).concat(m.D.who[0]); m.D.adj = m.D.adj.concat([[d[1], "alter", 0]]); }
    /* "not only this man but also that one" */
    if (m.O && m.O.kind === "folk" && m.O.lem === "ille" && q1.pat && q1.pat.lem === "hic" && m.O.who[0] === q1.pat.who[0] && m.O.who[0] === "ille") { m.O.who = ["vir2", "civis2"]; }
    /* (the other son is another one) */
    if (kind === "twice" && m.D && m.D.kind === "folk" && m.D.who.length > 1) { m.D.who = m.D.who.slice().reverse(); }
  });
  if (!q2) { A.why = "two: " + A.why; return null; }
  ps = [sheet(q1, pre1), sheet(q2, pre2)];
  if (deny) { ps[0].deny = ps[1].deny = true; }
  h = A.Cards(ps, kind === "twice" ? "and" : kind, V, en);
  if (!h) { A.why = "two: " + A.why; }
  return h;
}

/* four of them with their sign beside them: the page makes room for the sign, too */
function roomy(d) {
  var o = copy(d), f = d.f;
  o.f = function (s) { var a = s.A; f(s); if (s.inner === 2 && a.folk && a.m > 3) { s.span = [a.x - a.wide / 2 - 38, a.x + a.wide / 2 + 6, 0]; } };
  return o;
}
/* ---- "quam" */
function quam(W, J, en) {
  var q = -1, k = -1, v = one(W), L = J.l.map(function (l) { return l.slice(); }), V, s1 = {}, s2 = {}, f, f2, q1, q2, h, o = -1, a = -1, M = W.length, less, x, i;
  if (v < 0 || (J.box || []).length) { return null; }
  W.forEach(function (x, i) { if (!x.r && low(x.w) === "quam") { q = q < 0 ? i : 99; } });
  if (q > 98) { return null; }
  if (q >= 0) { L.forEach(function (l) { if (l[1] === q) { k = l[0]; } }); L = L.filter(function (l) { return l[1] !== q; }); }
  else { W.forEach(function (x, i) { if (x.r === "compar") { k = L.some(function (l) { return l[1] === i && W[l[0]].r === "compar"; }) ? k : i; } }); }
  if (k < 0) { return null; }
  V = W.map(copy);
  f = A.form(W[v].lemma, W[v].w, null, W[v].tag);
  if (!f) { A.why = "than: form"; return null; }
  /* what is compared hangs on the comparative */
  L.forEach(function (l) { if (l[1] === k) { a = l[0]; } });
  L = L.filter(function (l) { return l[1] !== k; });
  if (a < 0) { return null; }
  less = /^minus$/.test(low(W[a].w));
  L.forEach(function (l) { if (l[1] === a && l[2] === "adj") { o = l[0]; } });
  tree(L, k, s1);
  if (q >= 0) { s1[q] = 1; }
  for (i = 0; i < M; i++) { if (i !== v && !s1[i]) { s2[i] = 1; } }
  if (q >= 0) { s2[q] = 1; }
  /* the other one, or the other thing, with the same verb: its page has "quam" where the verb would stand */
  function other(f2, r, mend) {
    var z = {}, L2;
    V.push({ w: W[q].w, lemma: W[v].lemma, r: "verb", deed: V[v].deed });
    for (i = 0; i < M; i++) { if (!s1[i] || i === q) { z[i] = 1; } }
    V[k].r = r;
    L2 = L.filter(function (l) { return !z[l[0]] && !z[l[1]]; }).concat([[M, k, ""]]);
    /* (what they do it to stands on both pages) */
    if (r === "nom") { L.forEach(function (l) { if (l[0] === v && W[l[1]].r === "acc" && l[1] !== a && !s1[l[1]]) { delete z[l[1]]; L2.push([M, l[1], ""]); L.forEach(function (n) { if (n[0] === l[1]) { delete z[n[1]]; L2.push(n); } }); } }); }
    return page(V, L2, en, M, z, f2, mend, W[q].w, [M]);
  }
  function show(sign) {
    var h = A.Cards([sheet(q1), sheet(q2)], sign, V, en);
    if (!h) { return null; }
    h.v[0].cue.length = M;
    return plate(h, 1, W[q].w);
  }
  function he(m) { if (person(q1)) { m.S = N.same(q1.act, []); } }
  if (q >= 0 && W[k].r === "nom") {
    /* "he writes better than his father": the other one does the same */
    x = low(W[k].w);
    f2 = { t: f.t, p: x === "ego" ? 1 : x === "tū" ? 2 : x === "nōs" ? 4 : x === "vōs" ? 5 : /(ēs|ae|ī|a)$/.test(x) && !/^(fēmina|puella|soror|rēgīna|nauta|poēta|agricola|māter)$/.test(x) ? 6 : 3 };
    q1 = page(V, L, en, v, s1, f);
    if (q1 && person(q1) && W[a].r === "nom") { q1.d = roomy(q1.d); }
    q2 = q1 && other(f2, "nom");
    if (!q2) { A.why = "than: " + A.why; return null; }
    return show(less ? "lt" : "gt");
  }
  if (q >= 0 && W[k].r === "acc" && (W[v].lemma === "mālō" || !W[a].r)) {
    /* "we prefer peace to war", "I endured poverty more easily than riches" */
    q1 = page(V, L, en, v, s1, f);
    q2 = q1 && other(f, "acc", he);
    if (!q2) { A.why = "rather: " + A.why; return null; }
    return show(less ? "lt" : "gt");
  }
  if (q >= 0 && W[k].r === "whole" && W[a].r === "acc") {
    /* "she has more wisdom than money" */
    L.forEach(function (l) { if (l[0] === a && l[2] === "of") { o = l[1]; } });
    if (o < 0) { return null; }
    V[o].r = "acc";
    V[a].lemma = "@many";
    q1 = page(V, L.filter(function (l) { return l[1] !== a && l[0] !== a; }).concat([[v, o, ""], [o, a, "adj"]]), en, v, s1, f);
    q2 = q1 && other(f, "acc", he);
    if (!q2) { A.why = "more of: " + A.why; return null; }
    /* what there is more of stands in the genitive, on both pages */
    if (q1.pat && q1.pat.all && q1.pat.all.indexOf(o) >= 0) { q1.pat.all = q1.pat.all.filter(function (i) { return i !== o; }); q1.pat.of = { all: [o], pc: "gen", cs: "gen" }; }
    if (q2.pat) { q2.pat.cs = "gen"; }
    return show("gt");
  }
  if (o >= 0 && /^(acc|dat|compar)$/.test(W[k].r) && /^(acc|dat)$/.test(W[o].r) && ADJ[W[a].lemma] !== undefined) {
    /* "I saw a city more ancient than Rome": the city, and then what it is like beside Rome */
    s1[a] = 1;
    /* "few men": none of them is a woman */
    q1 = page(V, L, en, v, s1, f, function (m) { if (m.O && m.O.lem === "paucī" && /\bmen\b/.test(plain(en))) { m.O.who = ["civis", "vir2"]; } });
    if (!q1) { A.why = "than: " + A.why; return null; }
    s2 = {};
    for (i = 0; i < M; i++) { s2[i] = 1; }
    [o, a, k].concat(q >= 0 ? [q] : []).forEach(function (i) { delete s2[i]; });
    L.forEach(function (l) { if (l[0] === k) { delete s2[l[1]]; V[l[1]].r = q >= 0 ? "nom" : "compar"; } });
    V[o].r = "nom"; V[a].r = "nom"; V[a].tag = "describes " + low(W[o].w);
    if (q >= 0) { V[k].r = "nom"; }
    V[o].pl = many(W[o].w, W[o].r);
    V[k].pl = many(W[k].w, q >= 0 ? W[k].r : "abl");
    V.push({ w: "est", lemma: "sum", r: "verb" });
    L = L.filter(function (l) { return l[0] === k; }).concat([[M, o, ""], [o, a, "adj"], [a, k, ""]], q >= 0 ? [[k, q, "adj"]] : []);
    x = q1.pat && q1.pat.kind === "folk" ? q1.pat : q1.rec && q1.rec.kind === "folk" ? q1.rec : null;
    q2 = page(V, L, en, M, s2, { t: "pr", p: V[o].pl ? 6 : 3 }, function (m) {
      /* the same one again: it has its name on the first page; what it is like keeps the case of the sentence */
      if (x && m.S.kind === "folk") { m.S = N.same(x, []); } else { m.S.all = []; }
      if (m.P) { m.P.pc = m.P.cs = W[o].r; }
      if (m.K && q >= 0) { m.K.pc = m.K.cs = W[k].r; m.K.all = m.K.all.filter(function (i) { return i !== q; }); }
    }, "est", [M]);
    if (!q2) { A.why = "than: page: " + A.why; return null; }
    q2.near = true;
    h = A.Cards([sheet(q1), sheet(q2)], "same2", V, en);
    if (!h) { return null; }
    h.v[0].cue.length = M;
    return plate(h, 1, q >= 0 ? W[q].w : "");
  }
  A.why = "than: other";
  return null;
}

/* "who is wiser than Cicero?": nobody knows yet who stands on the higher step */
function asks(W, J, en) {
  var v = one(W), m, q;
  if (v < 0 || W[v].lemma !== "sum" || (J.box || []).length || !W.some(function (x) { return x.lemma === "quis" && x.r === "nom"; }) || !W.some(function (x) { return x.r === "compar"; })) { return null; }
  m = A.read(W, { l: J.l, box: [] }, en, { skip: {}, w: [v], lem: "sum", text: W[v].w, f: A.form("sum", W[v].w) });
  if (!m || !m.K) { A.why = "who is: " + A.why; return null; }
  m.ask = false;
  q = Y.model(m, W, plain(en));
  return q ? Y.scene(q, en) : null;
}

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why;
  if (h || !W || !J || !J.l) { return h; }
  A.why = "";
  h = two(W, J, en) || asks(W, J, en) || quam(W, J, en);
  if (h) { return h; }
  A.why = A.why || why;
  return null;
};
})(typeof window === "undefined" ? global : window);
