/* What the stage needs to hear about a sentence before it puts it together (2.45). The sentences built from word tiles carry no notes about
   their words: notes() adds which infinitive, which supine, how long, and whom "quī" points back to. And a few turns of phrase are told
   in words that the stage knows: "frāter sororve", "decem annōs nātus est", "in pectore tuō spēs est", "vōbīs puer sum, mihi vir". */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards || !A.forms) { return; }
var Lex = A.Lex, Pic = A.Pic, X = Pic.X, T = A.Bits, n = A.Cast.n, PARTS = ["S", "O", "D", "P", "A", "C", "T", "at", "to", "from", "about", "N", "K"], stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function num(a, b) { return a - b; }
function mute(x) { x.mute = true; x.r = ""; x.lemma = "ō"; }
function noun(x) { return !!x.r && x.r !== "verb" && (!!Lex.WHO[x.lemma] || !!Lex.THING[x.lemma] || !!Lex.PLACE[x.lemma] || !!Lex.CROWD[x.lemma] || !!Lex.SUB[x.lemma] || /^(nēmō|nihil|quis)$/.test(x.lemma)); }
/* the phrases with a certain word, on one stage or on the pages of a book */
function get(h, i) {
  var r = [];
  (h.pair ? h.pair.map(function (p) { return p.q; }) : [h.model]).forEach(function (q) {
    PARTS.forEach(function (k) { var o = q && q.m && q.m[k]; if (o && (o.i === i || o.all.indexOf(i) >= 0)) { r.push(o); } });
  });
  return r;
}

/* ---------- the notes that a sentence of word tiles does not have */
function notes(W, J, en) {
  var out = W.map(copy), L = J.l.slice(), up = {}, any = false, i, j, f, z;
  L.forEach(function (l) { up[l[1]] = l; });
  function tag(i, s) { out[i].tag = s; any = true; }
  for (i = 0; i < W.length; i++) {
    f = low(W[i].w);
    z = Lex.VERB[W[i].lemma];
    if (W[i].r === "verb" && z) {
      if (up[i] && up[i][2] === "cl" && N.infin(W[i].lemma, W[i].w)) { tag(i, "infinitive"); } else if (up[i] && up[i][2] === "cl" && z.q && z.q !== "-" && (f === z.q + "um" || f === z.q + "ū")) {
        tag(i, "supine");
      } else if (/^\W*let\b/i.test(en || "") && A.forms(W[i].lemma, f).some(function (x) { return x.sub; })) { tag(i, "subjunctive"); }
    }
    if (W[i].r === "acc" && /^(hōra|annus|diēs|mēnsis|nox)$/.test(W[i].lemma) && up[i] && W[up[i][0]].r === "verb") { tag(i, "how long"); }
    /* "rēgīna sōla est quae rīdeat" */
    if (W[i].lemma === "quī" && W[i].r && !L.some(function (l) { return l[1] === i && l[2] === "adj"; })) {
      for (j = i - 1; j >= 0 && !noun(W[j]); j--) { }
      if (j >= 0) { L.push([j, i, "adj"]); tag(i, "points back to " + W[j].w); }
    }
  }
  return any ? { W: out, J: { l: L, box: J.box } } : null;
}
/* "ausae sunt" beside another verb: one verb of two words */
function merge(W, J, en) {
  var p = -1, s = -1, a, h, w, f;
  if (!J.l.some(function (l) { return l[2] === "cl"; })) { return undefined; }
  J.l.forEach(function (l) { if (l[2] === "adj" && W[l[0]].r === "verb" && W[l[1]].r === "verb" && W[l[1]].lemma === "sum" && low(W[l[1]].w) !== "esse" && Math.abs(l[0] - l[1]) === 1) { p = l[0]; s = l[1]; } });
  if (p < 0) { return undefined; }
  a = Math.min(p, s);
  f = function (i) { return i > a ? i - 1 : i; };
  w = W.map(copy);
  w[a].w = W[a].w + " " + W[a + 1].w;
  w[a].lemma = W[p].lemma;
  w.splice(a + 1, 1);
  h = A.stage(w, { l: J.l.filter(function (l) { return !(l[0] === p && l[1] === s); }).map(function (l) { return [f(l[0]), f(l[1]), l[2]]; }), box: (J.box || []).map(function (b) { return b.map(f).filter(function (x, i, l) { return l.indexOf(x) === i; }); }) }, en);
  if (h) { h.v[0].cue.splice(a + 1, 0, h.v[0].cue[a]); }
  return h;
}

/* ---------- turns of phrase. Each gives nothing if the sentence is not its own, and null if it is but has no picture */
/* "frāter sororve": now the one, now the other */
function either(W, J, en) {
  var y = -1, w, h;
  W.forEach(function (x, i) { if (i && /ve$/.test(low(x.w)) && /^(nom|acc)$/.test(x.r || "") && W[i - 1].r === x.r && Lex.WHO[x.lemma] && Lex.WHO[W[i - 1].lemma]) { y = i; } });
  if (y < 0) { return undefined; }
  w = W.map(copy);
  mute(w[y]);
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== y && l[0] !== y; }), box: J.box }, en);
  if (!h) { return null; }
  get(h, y - 1).forEach(function (o) {
    o.who = [o.who[0], Lex.WHO[W[y].lemma].split("|")[0].split(" ")[0]];
    o.num = 2;
    o.alt = true;
    o.all = o.all.concat(y).sort(num);
  });
  h.v[0].cue[y] = h.v[0].cue[y - 1];
  return h;
}
var commit0 = T.Folk.prototype.commit;
T.Folk.prototype.commit = function (L) {
  commit0.call(this, L);
  if (this.o && this.o.alt) {
    var k = Math.max(0, Math.min(1, 0.5 + 1.3 * Math.sin(L * 1.9)));
    this.figs.forEach(function (f, i) { f.root.style.opacity = n(0.24 + 0.76 * (i ? 1 - k : k)); });
  }
};
/* one verb of the sentence, or -1 */
function verb(W) { var v = -1; W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } }); return v > 98 ? -1 : v; }
function has(W, lem) { for (var i = 0; i < W.length; i++) { if (W[i].lemma === lem) { return i; } } return -1; }
/* one page: these words and no others */
function page(w, L, en, keep, v, half) {
  var s = {}, i, m;
  for (i = 0; i < w.length; i++) { if (!keep[i]) { s[i] = 1; } }
  m = A.read(w, { l: L, box: [] }, en, { skip: s, w: half && half.w || [v], lem: half && half.lem || w[v].lemma, text: half && half.text || w[v].w, f: half && half.f || A.form(w[v].lemma, w[v].w, null, w[v].tag) });
  return m;
}
/* "nōbīs terra magna est, deō parva": one page for each pair of eyes */
function eyes(W, J, en) {
  var v = verb(W), d = [], p = [], s = -1, q;
  if (v < 0 || W[v].lemma !== "sum") { return undefined; }
  W.forEach(function (x, i) { if (x.r === "dat" && /^for whom/.test(x.tag || "")) { d.push(i); } });
  if (d.length !== 2) { return undefined; }
  J.l.forEach(function (l) { if (l[0] === v && W[l[1]].r === "nom") { p.push(l[1]); } });
  p.sort(num);
  if (p.length === 3) { s = p.filter(function (i) { return Lex.ADJ[W[i].lemma] === undefined; })[0]; p = p.filter(function (i) { return i !== s; }); }
  if (p.length !== 2 || s === undefined) { return null; }
  q = d.map(function (d, k) {
    var w = W.map(copy), keep = {}, L, m, q;
    keep[d] = keep[p[k]] = keep[v] = 1;
    L = s >= 0 ? [[v, s, ""], [v, p[k], ""], [p[k], d, ""]] : [[v, p[k], ""], [v, d, ""]];
    if (s >= 0) { keep[s] = 1; w[d].tag = ""; if (W[s].lemma === "terra" && /\bearth\b/i.test(en || "")) { w[s].fig = { kind: "thing", art: /^magn/.test(low(W[p[k]].w)) ? "orbis magnus" : "orbis", flag: "a", num: 1 }; } } else { w[p[k]].r = "pred"; w[d].aside = "care"; }
    m = page(w, L, en, keep, v);
    if (!m) { return null; }
    if (k) { if (s >= 0) { m.S.all = []; } m.verb.w = []; m.verb.text = "(" + W[v].w + ")"; }
    q = Y.model(m, w, en);
    if (q && k && q.act) { q.act.end = false; }
    return q;
  });
  return q[0] && q[1] ? A.Cards([{ q: q[0], pre: [] }, { q: q[1], pre: [] }], "but", W, en) : null;
}
/* "eīs nocet, nōn nōbīs": it does it to these, and not to those */
function these(W, J, en) {
  var v = verb(W), d = [], no = -1, k = {}, m1, m2, q1, q2;
  if (v < 0) { return undefined; }
  J.l.forEach(function (l) { if (l[0] === v && W[l[1]].r === "dat") { d.push(l[1]); } });
  W.forEach(function (x, i) { if (x.lemma === "nōn") { no = i; } });
  d.sort(num);
  if (d.length !== 2 || no !== d[1] - 1 || no < v) { return undefined; }
  k[v] = k[d[0]] = 1;
  m1 = page(W.map(copy), J.l, (en || "").replace(/^\W*it\b/i, "he"), k, v);
  k = {};
  k[v] = k[d[1]] = 1;
  m2 = m1 && page(W.map(copy), J.l, (en || "").replace(/^\W*it\b/i, "he"), k, v);
  if (!m2) { return null; }
  [m1, m2].forEach(function (m) { if (/^\W*it\b/i.test(en || "")) { m.S = { i: -1, lem: "rēs", r: "nom", cs: "nom", kind: "thing", art: "res", flag: "a", num: 1, adj: [], all: [], prep: "", end: true }; } });
  m2.verb.w = [];
  m2.verb.text = "(" + W[v].w + ")";
  if (m2.S) { m2.S.end = false; }
  q1 = Y.model(m1, W, en);
  q2 = q1 && Y.model(m2, W, en);
  return q2 ? A.Cards([{ q: q1, pre: [] }, { q: q2, pre: [[[no], "no", 0.1]], deny: true }], "but", W, en) : null;
}
/* "puella sequī vult, nōn dūcī": what she wants, and what she does not want */
function wishes(W, J, en) {
  var c = J.l.filter(function (l) { return l[2] === "cl"; }), v, a, b, no, k = {}, m1, m2, q1, q2, f, t;
  if (c.length !== 2 || c[0][0] !== c[1][0] || !/^(volō|cupiō)$/.test(W[c[0][0]].lemma)) { return undefined; }
  v = c[0][0];
  a = Math.min(c[0][1], c[1][1]);
  b = Math.max(c[0][1], c[1][1]);
  no = b - 1;
  if (W[no].lemma !== "nōn" || !N.infin(W[a].lemma, W[a].w) || !N.infin(W[b].lemma, W[b].w)) { return undefined; }
  W.forEach(function (x, i) { if (i !== a && i !== b && i !== no && i !== v) { k[i] = 1; } });
  f = A.form(W[v].lemma, W[v].w);
  function form(i) { var z = N.infin(W[i].lemma, W[i].w); return { t: "pr", p: f ? f.p : 3, pass: !!z.pass }; }
  t = [a, v].sort(num);
  k[a] = 1;
  m1 = page(W.map(copy), J.l.map(function (l) { return l[0] === v && l[2] !== "cl" ? [a, l[1], l[2]] : l; }).filter(function (l) { return l[2] !== "cl"; }), en, k, a, { w: t, text: W[t[0]].w + " " + W[t[1]].w, f: form(a) });
  delete k[a];
  k[b] = 1;
  m2 = m1 && page(W.map(copy), J.l.map(function (l) { return l[0] === v && l[2] !== "cl" ? [b, l[1], l[2]] : l; }).filter(function (l) { return l[2] !== "cl"; }), en, k, b, { f: form(b) });
  if (!m2 || !m1.S || !m2.S) { return null; }
  m2.S.all = [];
  /* (to follow is to follow somebody) */
  if (!m1.O && W[a].lemma === "sequor") { m1.O = { i: -1, lem: "vir", r: "acc", cs: "acc", kind: "folk", who: ["vir2"], num: 1, adj: [], all: [], prep: "", end: true }; }
  q1 = Y.model(m1, W, en);
  q2 = q1 && Y.model(m2, W, en);
  return q2 ? A.Cards([{ q: q1, pre: [], style: "cloud", sign: "heart" }, { q: q2, pre: [[[no], "no", 0.1]], style: "cloud", sign: "unloved", deny: true }], "but", W, en) : null;
}
/* "sedeāmus et mare spectēmus": two wishes */
function lets(W, J, en) {
  var v = [], et = -1, k, m, q;
  W.forEach(function (x, i) { if (x.r === "verb") { v.push(i); } if (x.lemma === "et") { et = i; } });
  if (v.length !== 2 || et < v[0] || et > v[1] || !v.every(function (i) { return /subjunctive/.test(W[i].tag || ""); }) || !/^\W*let us\b/i.test(en || "")) { return undefined; }
  q = v.map(function (v, j) {
    k = {};
    W.forEach(function (x, i) { if (j ? i > et : i < et) { k[i] = 1; } });
    m = page(W.map(copy), J.l, en, k, v, { f: { t: "fu", p: 4 } });
    if (m) { m.verb.let = true; }
    return m ? Y.model(m, W, en) : null;
  });
  return q[0] && q[1] ? A.Cards([{ q: q[0], pre: [] }, { q: q[1], pre: [[[et], "", 0.1]] }], "and", W, en) : null;
}
/* "frāter meus decem annōs nātus est": the years stand after the equals sign */
function age(W, J, en) {
  var v = verb(W), y = has(W, "annus"), a = -1, w, m, h, z, k = {};
  if (v < 0 || W[v].lemma !== "nāscor" || y < 0 || W[y].r !== "acc" || !/\byears? old\b/i.test(en || "")) { return undefined; }
  J.l.forEach(function (l) { if (l[0] === y && l[2] === "adj") { a = l[1]; } });
  if (a < 0 || Lex.ADJ[W[a].lemma] === undefined) { return null; }
  w = W.map(copy);
  w[y].fig = { kind: "thing", art: "annus", flag: "a", num: 1 };
  w[y].r = "pred";
  w[y].tag = "";
  W.forEach(function (x, i) { k[i] = 1; });
  m = page(w, J.l, en, k, v, { lem: "sum", f: { t: "pr", p: 3 } });
  if (!m || !m.P) { return null; }
  m.P.pc = "acc";
  h = Y.model(m, W, en);
  return h ? Y.scene(h, en) : null;
}
/* "in pectore tuō spēs est": the hope is in the heart */
function inside(W, J, en) {
  var v = verb(W), p = has(W, "pectus"), s = -1, o = -1, i = -1, w, h, q, z, t;
  if (v < 0 || W[v].lemma !== "sum" || p < 0 || W[p].r !== "abl") { return undefined; }
  J.l.forEach(function (l) { if (l[0] === v && W[l[1]].r === "nom") { s = l[1]; } if (l[0] === p) { if (low(W[l[1]].w) === "in") { i = l[1]; } else { o = l[1]; } } });
  t = s >= 0 && (Lex.THING[W[s].lemma] || "").split(" ");
  if (!t || !X[t[0]] || i < 0) { return null; }
  q = X[t[0]];
  z = 40 / Math.max(q[1], q[2] + q[3]);
  h = "heart with " + t[0];
  X[h] = ['<path d="' + A.Stg.HEART + '" transform="translate(0 -4) scale(5.400)" fill="#e2584f" stroke="#8f1d21" stroke-width=".5"/><g transform="translate(0 ' + n(-5 + (q[2] - q[3]) / 2 * z) + ") scale(" + n(z) + ')">' + q[0] + "</g>", 92, 48, 44];
  w = W.map(copy);
  Lex.THING[h] = "";
  w[s].lemma = h;
  w[s].fig = { kind: "thing", art: h, flag: "a", num: 1 };
  mute(w[i]);
  mute(w[p]);
  w[v].deed = "exist";
  h = stage0(w, { l: J.l.filter(function (l) { return l[0] !== p && l[1] !== p; }).concat(o >= 0 ? [[s, o, "adj"]] : []), box: [] }, en);
  if (!h) { return null; }
  z = h.model.m.S;
  z.all = [s];
  z.of = { all: [i, p].concat(o >= 0 ? [o] : []).sort(num), pc: "abl", cs: "abl" };
  z.of.all.forEach(function (i) { h.v[0].cue[i] = h.v[0].cue[s]; });
  return h;
}
/* "haec arbor mea est": the ribbon says whose */
function mine(W, J, en) {
  var v = verb(W), o = -1, s = -1, h, z;
  if (v < 0 || W[v].lemma !== "sum") { return undefined; }
  J.l.forEach(function (l) { if (l[0] === v && /^(nom|pred)$/.test(W[l[1]].r || "")) { if (/^(meus|tuus|noster|vester)$/.test(W[l[1]].lemma)) { o = l[1]; } else { s = l[1]; } } });
  if (o < 0 || s < 0) { return undefined; }
  h = W.map(copy);
  h[v].deed = "exist";
  h[o].r = W[s].r;
  h = stage0(h, { l: J.l.map(function (l) { return l[1] === o ? [s, o, "adj"] : l; }), box: [] }, en);
  if (!h) { return null; }
  z = h.model.m.S;
  z.all = z.all.filter(function (i) { return i !== o; });
  z.of = { all: [o], pc: "nom", cs: "nom" };
  h.v[0].cue[o] = h.v[0].cue[v] + 0.3;
  return h;
}
/* "quis est cuius vōcem audiam?": the voice of somebody unknown */
function whose(W, J, en) {
  var g = -1, o = -1, v = -1, e = -1, i, w, m, k = {}, h;
  J.l.forEach(function (l) { if (l[2] === "of" && W[l[1]].lemma === "quī" && W[l[1]].r === "gen") { g = l[1]; o = l[0]; } });
  if (g < 0) { return undefined; }
  J.l.forEach(function (l) { if (l[1] === o) { v = l[0]; } });
  W.forEach(function (x, j) { if (x.r === "verb" && j !== v) { e = j; } });
  i = has(W, "quis");
  if (v < 0 || e < 0 || W[e].lemma !== "sum" || i < 0) { return undefined; }
  w = W.map(copy);
  w[g].fig = { kind: "folk", who: ["quis"], num: 1 };
  W.forEach(function (x, j) { if (j !== i && j !== e) { k[j] = 1; } });
  m = page(w, J.l, en, k, v);
  if (!m || !m.O || !m.O.own) { return null; }
  m.verb.t = "pr";
  m.O.own.all = m.O.own.all.concat(i).sort(num);
  m.more.push([[e], ""]);
  h = Y.model(m, W, en);
  return h ? Y.scene(h, en) : null;
}
/* "odium inter nōs", "inter montēs": it stands in the middle */
function between(W, J, en) {
  var p = has(W, "inter"), x = -1, s = -1, v = verb(W), w, h, z, q, r, k, us, o, no = -1;
  if (p < 0 || v < 0 || W[v].lemma !== "sum") { return undefined; }
  J.l.forEach(function (l) { if (l[1] === p) { x = l[0]; } if (l[0] === v && W[l[1]].r === "nom") { s = l[1]; } });
  if (x < 0 || s < 0) { return null; }
  J.l.forEach(function (l) { if (l[0] === s && W[l[1]].lemma === "nūllus") { no = l[1]; } });
  q = X[(Lex.THING[W[s].lemma] || "").split(" ")[0]];
  us = W[x].lemma === "ego";
  r = us ? T.face("ego") : X[(Lex.THING[W[x].lemma] || "").split(" ")[0]];
  if (!q || !r) { return null; }
  z = us ? 1.05 : 0.8;
  k = us ? 1.5 : 0.72;
  o = W[s].lemma + " between " + W[x].lemma + (no < 0 ? "" : " no");
  if (us) { h = r[3] * z; } else { h = 0; }
  X[o] = [Pic.T(-(q[1] * k + r[1] * z) / 2 - (us ? 6 : -14), 0, z, r[0]) + Pic.T((q[1] * k + r[1] * z) / 2 + (us ? 6 : -14), 0, us ? z : z * 0.92, us ? T.face("amicus")[0] : r[0]) +
    Pic.T(0, us ? (q[2] - q[3]) / 2 * k - 6 : 3, k, q[0]) + (no < 0 ? "" : A.Cast.S("M-30,-36L30,24M30,-36L-30,24", A.Cast.C.LINE, 7.5) + A.Cast.S("M-30,-36L30,24M30,-36L-30,24", "#c1272d", 4.5)),
    q[1] * k + 2 * r[1] * z + (us ? 12 : -28), Math.max(q[2] * k, r[2] * z) + 2, h + 2];
  w = W.map(copy);
  Lex.THING[o] = "";
  w[s].lemma = o;
  w[s].fig = { kind: "thing", art: o, flag: us ? "a" : "g", num: 1 };
  w[v].deed = "exist";
  mute(w[p]);
  mute(w[x]);
  W.forEach(function (y, i) { if (i !== s && i !== v) { mute(w[i]); } });
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] === s; }), box: [] }, en);
  if (!h) { return null; }
  z = h.model.m.S;
  z.all = no < 0 ? [s] : [no, s].sort(num);
  z.of = { all: [p, x], pc: "acc", cs: "acc" };
  J.l.forEach(function (l) { if (l[0] === x && l[1] !== p) { z.of.all.push(l[1]); } });
  z.of.all.sort(num);
  z.all.forEach(function (i) { h.v[0].cue[i] = h.v[0].cue[s]; });
  z.of.all.forEach(function (i) { h.v[0].cue[i] = h.v[0].cue[s] + 0.4; });
  return h;
}
/* "bonus ergā omnēs est": he is good, and he shows it to all of them */
function toward(W, J, en) {
  var p = has(W, "ergā"), x = -1, a = -1, v = verb(W), w, h, z, k = W.length;
  if (p < 0 || v < 0 || W[v].lemma !== "sum") { return undefined; }
  J.l.forEach(function (l) { if (l[1] === p) { x = l[0]; } if (l[0] === v && W[l[1]].r === "nom" && Lex.ADJ[W[l[1]].lemma] !== undefined) { a = l[1]; } });
  if (x < 0 || a < 0 || J.l.some(function (l) { return l[0] === v && l[1] !== a && W[l[1]].r === "nom"; })) { return null; }
  w = W.map(copy);
  mute(w[p]);
  w[v].deed = "smileat";
  w.push({ w: "", lemma: "vir", r: "nom", fig: { kind: "folk", who: ["civis2"], num: 1 } });
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== p && l[1] !== a; }).concat([[v, k, ""], [k, a, "adj"]]), box: [] }, en);
  if (!h || h.pair) { return null; }
  z = h.model.m;
  z.S.all = [a];
  z.S.cs = "nom";
  if (z.O) { z.O.all = [p, x].sort(num); }
  h.v[0].cue = h.v[0].cue.slice(0, k);
  h.v[0].cue[p] = h.v[0].cue[x];
  h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  return h;
}
/* "nēmō est quī pācem petītum veniat": nobody comes for it */
function nobody(W, J, en) {
  var s = has(W, "nēmō"), r = has(W, "quī"), v = -1, e = -1, w, h, f;
  if (s < 0 || r < 0 || W[r].r !== "nom") { return undefined; }
  J.l.forEach(function (l) { if (l[1] === r && l[2] !== "adj") { v = l[0]; } if (l[1] === s) { e = l[0]; } });
  if (v < 0 || e < 0 || W[e].lemma !== "sum" || !J.l.some(function (l) { return l[0] === v && l[2] === "cl" && !N.infin(W[l[1]].lemma, W[l[1]].w); })) { return undefined; }
  f = A.forms(W[v].lemma, low(W[v].w)).filter(function (x) { return x.sub; })[0];
  if (!f) { return null; }
  w = W.map(copy);
  mute(w[e]);
  mute(w[r]);
  w[v].tag = "";
  w[v].known = { t: "pr", p: f.p };
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== r && l[1] !== s; }).concat([[v, s, ""]]), box: J.box }, en);
  if (!h) { return null; }
  h.v[0].cue[e] = h.v[0].cue[s] + 0.2;
  h.v[0].cue[r] = h.v[0].cue[s] + 0.3;
  return h;
}
/* "nūlla arbor est quae stāret", "rēgīna sōla est quae rīdeat", "nihil est quō egeam": one picture, not two */
function single(W, J, en) {
  var r = has(W, "quī"), v = -1, e = -1, s = -1, no = -1, so = -1, w, L, f, m, o, keep = {}, art, g;
  if (r < 0 || !W[r].r) { return undefined; }
  J.l.forEach(function (l) { if (l[1] === r) { if (l[2] === "adj") { s = l[0]; } else { v = l[0]; } } });
  J.l.forEach(function (l) { if (l[1] === s && l[2] !== "adj") { e = l[0]; } });
  if (s < 0 || v < 0 || e < 0 || W[e].lemma !== "sum" || W[v].r !== "verb") { return undefined; }
  J.l.forEach(function (l) { if (W[l[1]].lemma === "nūllus" && l[0] === s) { no = l[1]; } if (W[l[1]].lemma === "sōlus" && (l[0] === s || l[0] === e)) { so = l[1]; } });
  if (!(W[r].r === "nom" && noun(W[s]) && (no >= 0 || so >= 0 && so !== s) || W[r].r !== "nom" && W[s].lemma === "nihil" && W[r].r !== "acc")) { return undefined; }
  f = A.forms(W[v].lemma, low(W[v].w)).filter(function (x) { return x.sub; })[0];
  if (!f) { return null; }
  w = W.map(copy);
  L = J.l.filter(function (l) { return l[0] !== e && l[1] !== r && l[1] !== no && l[1] !== so && l[1] !== s; });
  if (W[r].r === "nom") {
    L.push([v, s, ""]);
    w[s].r = "nom";
    if (so >= 0) { L.push([s, so, "adj"]); }
    if (no >= 0) {
      art = (Lex.THING[W[s].lemma] || "").split(" ");
      g = X[art[0]];
      if (!g) { return null; }
      X["no " + art[0]] = ['<g opacity=".42">' + g[0] + "</g>" + A.Cast.S("M-19,-19L19,19M19,-19L-19,19", A.Cast.C.LINE, 10).replace("<path", '<path transform="translate(0 ' + n((g[3] - g[2]) / 2) + ')"') +
        A.Cast.S("M-19,-19L19,19M19,-19L-19,19", "#c1272d", 6).replace("<path", '<path transform="translate(0 ' + n((g[3] - g[2]) / 2) + ')"'), g[1], g[2], g[3]];
      w[s].fig = { kind: "thing", art: "no " + art[0], flag: art[1] || "a", num: 1 };
    }
  } else {
    L.push([v, r, ""]);
    w[r].fig = { kind: "thing", art: "nihil", flag: "a", num: 1 };
  }
  W.forEach(function (x, i) { keep[i] = i !== e && i !== no && i !== (W[r].r === "nom" ? r : s); });
  m = page(w, L, en, keep, v, { f: { t: /^(pr|im)$/.test(f.sub) ? (/^er/.test(low(W[e].w)) ? "im" : "pr") : "pf", p: f.p } });
  if (!m) { return null; }
  o = PARTS.map(function (k) { return m[k]; }).filter(function (o) { return o && o.i === (W[r].r === "nom" ? s : r); })[0];
  if (!o) { return null; }
  if (no >= 0) { o.all.push(no); o.all.sort(num); }
  o.also = { all: [W[r].r === "nom" ? r : s], cs: "nom" };
  m.more.push([[e], ""]);
  /* (no tree that does not: every one of them pleases him) */
  g = no >= 0 && m.no != null;
  m = Y.model(m, W, en);
  m = m && Y.scene(m, en);
  if (m && g) {
    f = m.frame;
    m.frame = function (c, tm, L, tt) {
      f(c, tm, L, tt);
      var d = c.s.D;
      if (d && d.folk && c.s.q > 0.7) { d.p.eyes = "happy"; d.p.mouth = "open"; d.p.brow = 0; d.commit(L); }
    };
  }
  return m;
}
/* "quī metuit līber mihi nōn est": the one who fears, in my eyes */
function fearful(W, J, en) {
  var r = has(W, "quī"), v = -1, e = -1, d = -1, w, h, k;
  if (r !== 0 || W[0].r !== "nom") { return undefined; }
  J.l.forEach(function (l) { if (l[1] === r) { v = l[0]; } });
  W.forEach(function (x, i) { if (x.r === "verb" && i !== v) { e = e < 0 ? i : 99; } if (/^for whom/.test(x.tag || "")) { d = i; } });
  if (v < 0 || e < 0 || e > 98 || W[e].lemma !== "sum" || d < 0 || !/^(metuō|timeō)$/.test(W[v].lemma) || J.l.some(function (l) { return l[0] === v && l[1] !== r; })) { return undefined; }
  w = W.map(copy);
  w[r].fig = { kind: "folk", who: ["civis2"], num: 1 };
  w[v].r = "nom";
  w[v].lemma = "full of fear";
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== r && l[2] !== "cl" && l[0] !== v && l[1] !== v; }).concat([[e, r, ""], [r, v, "adj"]]), box: [] }, en);
  return h || null;
}
/* "nēmō nisi rēx scit": he is the exception, as after "praeter" */
function unless(W, J, en) {
  var p = has(W, "nisi"), x = p + 1, y = -1, v = verb(W), w, h, b;
  if (p < 0 || v < 0 || !W[x] || !/^(nom|acc)$/.test(W[x].r || "")) { return undefined; }
  J.l.forEach(function (l) { if (l[0] === v && /^(nēmō|nihil)$/.test(W[l[1]].lemma)) { y = l[1]; } });
  if (y < 0) { return undefined; }
  w = W.map(copy);
  w[p].lemma = "praeter";
  w[p].r = "";
  if (W[x].lemma === "suī") { J.l.forEach(function (l) { if (l[0] === v && W[l[1]].r === "nom" && l[1] !== y) { w[x].stands = { w: W[l[1]].w, lemma: W[l[1]].lemma }; } }); }
  w[x].apart = W[x].r;
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== x; }).concat([[y, x, ""], [x, p, "adj"]]), box: J.box }, en);
  if (!h || W[x].lemma !== "suī") { return h; }
  /* himself: he stands in a mirror */
  b = h.build;
  h.build = function (c) {
    b(c);
    c.mirror = A.Cast.grp(c.s.c.back, '<ellipse cx="0" cy="-58" rx="45" ry="66" fill="#dcecf0" stroke="#8a5a34" stroke-width="7"/><ellipse cx="0" cy="-58" rx="45" ry="66" fill="none" stroke="#e2a93c" stroke-width="3.5"/>');
    c.mirror.setAttribute("transform", "translate(" + n(c.s.apart.x) + " " + n(T.GY) + ")");
  };
  return h;
}
/* "vītam tibi dēbeō" */
function owing(W, J, en) {
  var v = verb(W), w, h;
  if (v < 0 || W[v].lemma !== "dēbeō" || !J.l.some(function (l) { return l[0] === v && W[l[1]].r === "acc"; }) || !J.l.some(function (l) { return l[0] === v && W[l[1]].r === "dat"; })) { return undefined; }
  w = W.map(copy);
  w[v].deed = "owe";
  h = stage0(w, J, en);
  if (h && !h.pair && A.must) { A.must(h); }
  return h;
}
/* "vae mihi": one cry */
function woe(W, J, en) {
  var a = has(W, "vae"), d = -1, w, h, m;
  J.l.forEach(function (l) { if (l[0] === a && W[l[1]].r === "dat") { d = l[1]; } });
  if (a < 0 || d < 0) { return undefined; }
  w = W.map(copy);
  mute(w[d]);
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== d; }), box: J.box }, en);
  if (!h) { return null; }
  m = h.pair ? null : h.model.m;
  if (!m) { return null; }
  m.more.forEach(function (x) { if (x[0].indexOf(a) >= 0) { x[0].push(d); x[0].sort(num); } });
  h.v[0].cue[d] = h.v[0].cue[a];
  return h;
}
/* "flūmen secūtus mare invēnī": nobody is named, and yet he did both */
function self(W, J, en) {
  var p = -1, v = verb(W), f, w, h, k = W.length, z;
  if (v < 0) { return undefined; }
  J.l.forEach(function (l) { z = Lex.VERB[W[l[1]].lemma]; if (l[0] === v && W[l[1]].r === "nom" && z && z.dep && low(W[l[1]].w).indexOf(z.q) === 0) { p = l[1]; } });
  f = A.form(W[v].lemma, W[v].w);
  if (p < 0 || !f || !/^[1245]$/.test(f.p) || J.l.some(function (l) { return l[0] === v && l[1] !== p && W[l[1]].r === "nom"; })) { return undefined; }
  z = { 1: ["ego", "ego"], 2: ["tū", "tū"], 4: ["nōs", "ego"], 5: ["vōs", "tū"] }[f.p];
  w = W.map(copy);
  w[p].tag = "describes the subject";
  w.push({ w: "", lemma: z[1], r: "nom" });
  h = stage0(w, { l: J.l.filter(function (l) { return l[1] !== p; }).concat([[v, k, ""], [k, p, "adj"]]), box: [] }, en);
  if (!h) { return null; }
  get(h, k).forEach(function (o) { o.all = o.all.filter(function (i) { return i !== k; }); o.end = true; });
  h.v[0].cue = h.v[0].cue.slice(0, k);
  h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  return h;
}

/* ---------- small words that say which picture is meant */
var LEMMA = [["lūdus", /\bgames\b/i, "public games"], ["lūdus", /\bgame\b/i, "a game"]];
function hints(W, J, en) {
  var out = W, v = [], L = J.l;
  function set(i, k, x) { if (out === W) { out = W.slice(); } if (out[i] === W[i]) { out[i] = copy(W[i]); } out[i][k] = x; }
  W.forEach(function (x, i) { if (x.r === "verb") { v.push(i); } });
  W.forEach(function (x, i) {
    if (x.lemma === "cupīdō" && x.r === "acc" && L.some(function (l) { return l[0] === i && l[2] === "of"; })) { set(i, "lemma", "desire of it"); }
    LEMMA.forEach(function (z) { if (x.lemma === z[0] && z[1].test(en || "")) { set(i, "lemma", z[2]); } });
    /* "sī quid facile est": anything; "cui ūtilis est?": to somebody unknown */
    if (x.lemma === "quis" && i && /^(sī|nisi|nē|num)$/.test(low(W[i - 1].w)) && low(x.w) === "quid" && /\banything\b/i.test(en || "")) { set(i, "lemma", "what thing"); }
    if (x.lemma === "quis" && x.r === "dat" && v.length === 1 && W[v[0]].lemma === "sum") { set(i, "lemma", "aliquis"); }
    /* "dolor est": there is pain, beside another verb */
    if (v.length > 1 && x.r === "verb" && x.lemma === "sum" && !x.deed && (/\bthere (is|are|was|were|will|would|has|have|had)\b/i.test(en || "") || /\bit (is|was|will be) night\b/i.test(String(en || "").replace(/<[^>]*>/g, "")) || W.some(function (y) { return y.lemma === "quandō"; })) && !L.some(function (l) { return l[2] === "cl" && W[l[0]].r !== "verb"; }) && !L.some(function (l) { return l[0] === i && l[2] !== "cl" && (/^(pred|dat|loc|abl|gen)$/.test(W[l[1]].r || "") || l[1] !== i && W[l[1]].r === "nom" && Lex.ADJ[W[l[1]].lemma] !== undefined); }) &&
        L.filter(function (l) { return l[0] === i && W[l[1]].r === "nom"; }).length === 1) { set(i, "deed", "exist"); }
    /* "sator urbis nōbīs pater est" */
    if (x.lemma === "pater" && x.r === "nom" && v.length === 1 && W[v[0]].lemma === "sum" && L.some(function (l) { return l[0] === v[0] && l[1] < i && W[l[1]].r === "nom" && Lex.WHO[W[l[1]].lemma] && L.some(function (k) { return k[0] === l[1] && k[2] === "of"; }); })) { set(i, "r", "pred"); }
    /* "trēs hōrās": how long, beside what is read all that time */
    if (/^(hōra|annus|diēs|mēnsis)$/.test(x.lemma) && x.r === "acc" && L.some(function (l) { return l[1] === i && W[l[0]].r === "verb" && L.some(function (k) { return k[0] === l[0] && k[1] !== i && W[k[1]].r === "acc"; }); })) { set(i, "aside", "clock"); }
    /* "eāmus domum, amīcī": whom he calls */
    if (x.r === "voc" && v.length === 1 && /\blet us\b/i.test(en || "")) { set(i, "aside", x.lemma === "amīcus" && /ī$/.test(low(x.w)) ? "@amici" : ""); }
    if (x.lemma === "nē" && v.length === 1 && /^\W*let us not\b/i.test(en || "")) { set(i, "lemma", "nōn"); }
    /* "sequiminī mē, amīcī": a command, not "you follow" */
    if (x.r === "verb" && !x.tag && /!\W*$/.test(en || "") && !/^\W*(let|alas|woe|how)\b/i.test(en) && A.forms(x.lemma, low(x.w)).some(function (f) { return f.imp; })) { set(i, "tag", "imperative"); }
    if (x.lemma === "nāvigō" && L.some(function (l) { return l[0] === i && W[l[1]].r === "acc"; }) && L.some(function (l) { return l[0] === i && W[l[1]].r === "abl"; })) { set(i, "deed", "voyage"); }
    /* "nēmō nōbīs cārius": for whom, on a plate, beside a comparison */
    if (x.r === "dat" && !x.tag && W.some(function (y) { return y.lemma === "quam"; }) && L.some(function (l) { return l[1] === i && /^cāri(or|us)/.test(low(W[l[0]].w)); })) { set(i, "aside", "carus"); }
    if (x.r === "dat" && /^for whom/.test(x.tag || "") && v.length > 1) { set(i, "aside", "care"); }
    /* "Rōmam lūdōs vīsum eō": the city on a plate, beside the cloud with what one goes for */
    if (/^to where/.test(x.tag || "") && x.lemma === "Rōma" && W.some(function (y) { return /supine/.test(y.tag || ""); })) { set(i, "aside", "@roma"); }
    /* (the games of the girls are played with dice and a ball) */
    if (x.lemma === "lūdus" && /\bgames\b/i.test(en || "")) { set(i, "fig", L.some(function (l) { return l[0] === i && l[2] === "of"; }) ? { kind: "thing", art: "lusus", flag: "a", num: 1 } : { kind: "thing", art: "ludi_publici", flag: "g", num: 1 }); }
    /* "clārā vōce" with a verb of speaking */
    if (x.lemma === "vōx" && x.r === "abl" && v.length === 1 && /^(loquor|dīcō|for|clāmō|canō)$/.test(W[v[0]].lemma) && !L.some(function (l) { return l[0] === i && !W[l[1]].r; })) { set(i, "aside", "@vox"); }
  });
  return out;
}
/* the plate of "nōbīs", and that of "amīcī", hangs on the verb */
function hang(W, J) {
  var v = -1, L = J.l;
  W.forEach(function (x, i) { if (x.r === "verb" && v < 0) { v = i; } });
  L = L.map(function (l) { return W[l[1]].aside === "carus" ? [v, l[1], ""] : l; });
  W.forEach(function (x, i) { if (x.r === "voc" && x.aside != null && v >= 0 && !L.some(function (l) { return l[1] === i; })) { L.push([v, i, ""]); } });
  return { l: L, box: J.box };
}
A.stage = function (W, J, en) {
  var t, h, i, f = [merge, either, eyes, these, wishes, lets, age, inside, mine, whose, between, toward, nobody, single, fearful, unless, owing, woe, self];
  if (!J || !J.l) { return stage0(W, J, en); }
  if (!W.some(function (w) { return w.tag; })) { t = notes(W, J, en); }
  for (i = 0; i < f.length; i++) {
    A.why = "";
    h = f[i](t ? t.W : W, t ? t.J : J, en);
    if (h !== undefined) { return h; }
  }
  A.why = "";
  i = hints(W, J, en);
  h = stage0(i, hang(i, J), en);
  if (h || !t) { return h; }
  /* (what the stage does not read by itself is read with the notes) */
  i = hints(t.W, t.J, en);
  return stage0(i, hang(i, t.J), en);
};
})(typeof window === "undefined" ? global : window);
