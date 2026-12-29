/* What the sentences of the earlier chapters need before the stage puts them together (2.46): a small word may belong to the participle
   beside it, "nūllus" denies, a second name stands for the same person, and a participle that the English tells as a sentence of its
   own gets a page of its own. Loaded last: it looks at the words first and hands them on. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play; if (!Y || !A.read || !A.pair || !A.stage) { return; }
var Lex = A.Lex, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(en) { return String(en || "").replace(/<[^>]*>/g, "").toLowerCase(); }
/* the word tiles carry no notes: a participle beside its noun gets the one that the questions have */
function noted(W, J) {
  var out = W;
  J.l.forEach(function (l) {
    var x = W[l[1]];
    if (l[2] === "adj" && !x.tag && x.r && x.r !== "verb" && Lex.VERB[x.lemma] && W[l[0]].r !== "verb") {
      if (out === W) { out = W.map(copy); }
      out[l[1]].tag = "describes " + W[l[0]].w;
    }
  });
  return out;
}
/* a participle that goes with a noun: its place, or -1 */
function participle(W, J) {
  var p = -1;
  J.l.forEach(function (l) {
    var x = W[l[1]];
    if (l[2] === "adj" && Lex.VERB[x.lemma] && x.r && x.r !== "verb" && !/nd(us|a|um|ī|ae|ōs|ās|ō|īs|am)$/.test(low(x.w))) { p = p < 0 ? l[1] : 99; }
  });
  return p === 99 ? -1 : p;
}
/* "Vir servātus nunc valet" (since he has been saved), "Dux equōs currentēs videt": two pages, or what he sees in a frame */
function apart(W, J, en) {
  var e = plain(en), p = participle(W, J), v = -1, h = -1, now, L = J.l;
  if (p < 0 || J.box && J.box.length) { return undefined; }
  W.forEach(function (x, i) { if (x.r === "verb") { v = v < 0 ? i : 99; } });
  if (v < 0 || v === 99) { return undefined; }
  L.forEach(function (l) { if (l[1] === p) { h = l[0]; } });
  now = /n(s|tem|tis|tī|tēs|tia|tium|tibus|te)$/.test(low(W[p].w));
  /* ("quasi dormiēns": he only looks as if) */
  if (p > 0 && W[p - 1].lemma === "quasi") { return undefined; }
  /* "carmen hodiē audītum": the small word before the participle is its own */
  if (p > 0 && !W[p - 1].r && Lex.ADV[W[p - 1].lemma] !== undefined && p - 1 !== v - 1 && h >= 0 && h < p - 1 && !L.some(function (l) { return l[1] === p - 1; })) {
    L = L.concat([[p, p - 1, ""]]);
  } else if (!/^(when|since|although|because)\b/.test(e) && !(now && W[h].r === "acc" && /^(videō|audiō|spectō|cernō)$/.test(W[v].lemma))) { return undefined; }
  /* (the word tiles carry no notes) */
  if (!W[p].tag) { W = W.map(copy); W[p].tag = "describes " + W[h].w; }
  A.why = "";
  return A.pair(W, { l: L, box: [] }, en) || undefined;
}
/* "Nūllum cōnsilium habēmus": what is said of nothing and nobody is crossed out */
function none(W, J) {
  var j = -1, h = -1;
  J.l.forEach(function (l) { if (l[2] === "adj" && W[l[1]].lemma === "nūllus" && /^(acc|dat)$/.test(W[l[0]].r)) { j = l[1]; h = l[0]; } });
  if (j < 0 || W.some(function (x) { return x.lemma === "nōn" || x.lemma === "numquam"; })) { return null; }
  W = W.map(copy);
  W[j].lemma = "nōn";
  W[j].r = "";
  return { W: W, J: { l: J.l.filter(function (l) { return l[1] !== j; }), box: J.box } };
}
/* "Agricolam, amīcum meum, videō": the second name is written beside the first, and what belongs to it belongs to him */
function twice(W, J) {
  var a = J.l.filter(function (l) { return l[2] === "adj" && W[l[1]].r === "app"; }), L, h, j;
  if (a.length !== 1) { return null; }
  h = a[0][0];
  j = a[0][1];
  W = W.map(copy);
  L = J.l.map(function (l) { return l[0] === j ? [h, l[1], l[2]] : l.slice(); });
  W[j].r = W[h].r;
  W[j].lemma = "@app";
  return { W: W, J: { l: L, box: J.box } };
}
/* words with two meanings: the English tells which one it is */
function sense(W, J, en) {
  var out = W, e = plain(en);
  function set(i, k, x) { if (out === W) { out = W.map(copy); } out[i][k] = x; }
  W.forEach(function (x, i) {
    /* "pecūniam praestat": he supplies it */
    if (x.lemma === "praestō" && x.r === "verb" && /\b(suppl|offer|provid|giv)/.test(e) && Lex.VERB["praebeō"]) { set(i, "deed", Lex.VERB["praebeō"].deed); }
    /* "aqua bona est, bibimus": we drink, not "we drank" */
    if (x.r === "verb" && !x.tag && low(x.w) === "bibimus" && !/\b(drank|have|had|did)\b/.test(e)) { set(i, "tag", "@now"); }
    /* "magnā cum laude": how it is done, beside the verb */
    if (x.lemma === "laus" && /^(manner|abl)$/.test(x.r || "") && J.l.some(function (l) { return l[0] === i && low(W[l[1]].w) === "cum"; })) { set(i, "aside", "good"); }
    /* "aquam manū tetigit": her own hand, not a hand on the ground */
    if (x.lemma === "manus" && /^(means|abl)$/.test(x.r || "") && W.some(function (y) { return /^(tangō|scrībō)$/.test(y.lemma) && y.r === "verb"; }) && !J.l.some(function (l) { return l[0] === i; })) { set(i, "aside", ""); }
    /* "ad magistrum vocābāminī": they are sent to somebody */
    if (x.lemma === "vocō" && x.r === "verb" && /(or|ris|tur|mur|minī|ntur)$/.test(low(x.w)) && J.l.some(function (l) { return l[0] === i && W[l[1]].r === "acc" && Lex.WHO[W[l[1]].lemma] && J.l.some(function (k) { return k[0] === l[1] && low(W[k[1]].w) === "ad"; }); })) { set(i, "deed", "send"); }
    /* "in monte scrībit", "in īnsulā vīvunt", "in casā labōrat": there they are, on the rock, on the sand, in the room */
    if (/^(mōns|īnsula|casa)$/.test(x.lemma) && /^(where|abl)$/.test(x.r || "") && J.l.some(function (l) { return l[0] === i && low(W[l[1]].w) === "in"; }) && !J.l.some(function (l) { return l[0] === i && low(W[l[1]].w) !== "in"; }) &&
        J.l.some(function (l) { return l[1] === i && W[l[0]].r === "verb" && /^(scrībō|vīvō|labōrō|quaerō)$/.test(W[l[0]].lemma); })) { set(i, "lemma", "@" + x.lemma); }
    /* "fābula quam nārrat": which he tells */
    if (x.lemma === "quam" && !x.r && /\b(which|whom|that|who)\b/.test(e) && J.l.some(function (l) { return l[1] === i && l[2] === "adj" && W[l[0]].r && W[l[0]].r !== "verb"; }) && J.l.some(function (l) { return l[1] === i && l[2] !== "adj" && W[l[0]].r === "verb"; })) {
      set(i, "lemma", "quī");
      set(i, "r", "acc");
    }
  });
  return out === W ? null : { W: out, J: J };
}
Lex.ADJ["@app"] = "";
Lex.PLACE["@mōns"] = ["mons", ""];
Lex.PLACE["@īnsula"] = ["insula", ""];
Lex.PLACE["@casa"] = ["cella", ""];
A.stage = function (W, J, en) {
  var t, h;
  /* (the bold marks of the English are not words) */
  en = String(en || "").replace(/<[^>]*>/g, "");
  if (!J || !J.l || !W) { return stage0(W, J, en); }
  W = noted(W, J);
  h = apart(W, J, en);
  if (h !== undefined) { return h; }
  [sense, none, twice].forEach(function (f) { t = f(W, J, en); if (t) { W = t.W; J = t.J; } });
  A.why = "";
  return stage0(W, J, en);
};
})(typeof window === "undefined" ? global : window);
