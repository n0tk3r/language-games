/* The verb as a noun and as an adjective (2.45): "ars legendī", "legendō discit", "librōrum legendōrum", "ambulāre bonum est",
   "cupidus discendī est", "epistula scrībenda est", and what is there: "tempus dormiendī est".
   An action used as a noun is a round picture with a rim in the color of the verb (coins.js) and stands where a noun would stand:
   in the hand as the tool, on the ribbon of the genitive, in the cloud of the one who is eager for it. The object of a gerund stands
   inside the round picture; a gerundive hangs on its noun as a small sign, like every adjective.
   The words go through turn() first, and then the reader and the stage do the rest as always. */
(function (root) {
"use strict";
var A = root.Acts, Coin = A && A.Coin, Y = A && A.Play; if (!Coin || !Y || !A.read) { return; }
var Lex = A.Lex, Pic = A.Pic, X = Pic.X, SIGN = Pic.SIGN, K = A.Cast, G = A.Stg, T = A.Bits, FX = A.FX, grp = K.grp, n = K.n, S = K.S, E = G.E, u = G.u, mix = G.mix, C = K.C, LINE = C.LINE, GY = T.GY;
var ING = /(?:[āa]|i?[ēe])n(?:s|tis|tī|tem|te|tēs|tium|tibus)$/, ND = /(?:[ae]|eu)nd(?:ī|ō|um|am|ae|ā|ōs|ās|ōrum|ārum|īs|us|a)$/, PARTS = ["S", "O", "D", "P", "A", "C", "T", "at", "to", "from", "about", "N", "K"];
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function no(why) { A.why = why; return null; }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function nd(w) { return !!w && w.r && w.r !== "verb" && ND.test(low(w.w)) && !!Coin.of(w.lemma); }
function infinitive(w) { return !!w && w.r === "verb" && /(āre|ēre|ere|īre|ārī|ērī|īrī|ī|esse|ferre)$/.test(low(w.w)) && !!Coin.of(w.lemma); }
Lex.ADJ["in the round"] = "";
/* the action as a noun, and as an adjective */
function noun(v) { var k = Coin.name(v); if (!Lex.THING[k]) { Lex.THING[k] = k + " a n"; } return k; }
function adj(v) { var k = Coin.sign(v); if (Lex.ADJ["of " + k] === undefined) { Lex.ADJ["of " + k] = "+" + k; } return "of " + k; }
/* the object stands in the round picture, the action beside it as a sign */
function filled(v, art, pl, left) {
  var k = Coin.name(v) + ">" + art + (pl ? "s" : "") + (left ? "<" : ""), q = X[art], z, up;
  if (!q) { return ""; }
  if (!X[k]) {
    z = Math.min(0.95, 38 / Math.max(q[1], q[2] + q[3]) * (pl ? 0.8 : 1));
    up = (q[2] - q[3]) / 2 * z;
    X[k] = [X[Coin.name(v)][0].replace(Coin.D[Coin.of(v)], (pl ? Pic.T(-8, up - 5, z, q[0]) + Pic.T(8, up + 5, z, q[0]) : Pic.T(0, up, z, q[0]))) + '<g transform="translate(' + (left ? -22 : 22) + ' -21) scale(1.050)">' + SIGN[Coin.sign(v)] + "</g>", 68, 34, 30];
    Lex.THING[k] = k + " a n";
  }
  return k;
}

function turn(W, J, en) {
  var L = (J.l || []).slice(), o = { W: W.map(copy), L: L, gerund: [] }, up = {}, i, w, p, k, sum = -1, cl, a, b, z;
  if ((J.box || []).length) { return null; }
  o.aim = aim(o, W);
  if (o.aim) { o.any = true; L = o.L = L.filter(function (l) { return !o.aim.skip[l[1]] && !o.aim.skip[l[0]]; }); }
  L.forEach(function (l) { up[l[1]] = l; });
  for (i = 0; i < W.length; i++) { if (W[i].lemma === "sum" && W[i].r === "verb" && !infinitive(W[i])) { sum = i; } }
  cl = L.filter(function (l) { return l[2] === "cl"; });
  /* "ambulāre bonum est": the infinitive is what is good */
  if (cl.length === 1 && sum >= 0 && cl[0][0] === sum && infinitive(W[cl[0][1]]) && !L.some(function (l) { return l[0] === sum && W[l[1]].r === "dat"; }) && !/esse$/.test(low(W[cl[0][1]].w))) {
    b = cl[0][1];
    o.W[b].lemma = noun(W[b].lemma);
    o.W[b].r = "nom";
    cl[0] = [sum, b, ""];
    o.L = L = [cl[0]].concat(L.filter(function (l) { return l[2] !== "cl" && !(l[1] === cl[0][1]); }));
    o.gerund.push(b);
    o.any = true;
    for (i = 0; i < W.length; i++) { if (W[i].lemma === "necesse") { o.W[i].r = "nom"; } }
  } else if (cl.length) { return null; }
  for (i = 0; i < W.length; i++) {
    w = W[i];
    if (!nd(w) || o.aim && o.aim.skip[i]) { continue; }
    o.any = true;
    p = up[i];
    if (p && p[2] === "adj" && W[p[0]].r && W[p[0]].r !== "verb" && !nd(W[p[0]])) {
      if (w.r === "nom" && sum >= 0 && W[p[0]].r === "nom") { o.must = i; o.whom = p[0]; continue; }
      o.W[i].lemma = adj(w.lemma);
    } else {
      o.W[i].lemma = noun(w.lemma);
      o.gerund.push(i);
    }
  }
  /* "soror legēns rīdet": the sign of what she is doing meanwhile; "litterae" are one letter */
  for (i = 0; i < W.length; i++) {
    w = W[i];
    if (up[i] && up[i][2] === "adj" && w.r && w.r !== "verb" && ING.test(low(w.w)) && Coin.of(w.lemma) && !L.some(function (l) { return l[0] === i; })) { o.any = true; o.W[i].lemma = adj(w.lemma); }
    if (w.lemma === "littera" && /^litter(ae|ārum|īs|ās)$/.test(low(w.w)) && /\ba letter\b|\bthe letter\b/i.test(en || "")) { o.any = true; o.W[i].lemma = "litterae"; }
  }
  /* "agricola fatīgātus dormit": what has been done to him */
  for (i = 0; i < W.length; i++) {
    w = W[i];
    a = Lex.VERB[w.lemma];
    if (up[i] && up[i][2] === "adj" && w.r && w.r !== "verb" && a && a.q && a.q !== "-" && low(w.w).indexOf(a.q) === 0 && /^(us|a|um|ī|ae|ō|am|ōs|ās|īs|ōrum|ārum|ā)$/.test(low(w.w).slice(a.q.length)) && Coin.of(w.lemma) &&
        !L.some(function (l) { return l[0] === i; })) { o.any = true; o.W[i].lemma = adj(w.lemma); }
  }
  /* "in urbe servandā labōrant": at it, not inside it */
  for (i = 0; i < W.length; i++) {
    if (low(W[i].w) === "in" && up[i] && W[up[i][0]].r === "abl" && W[up[i][0]].lemma === "urbs" && L.some(function (l) { return l[0] === up[i][0] && nd(W[l[1]]); })) { o.W[up[i][0]].lemma = "the city itself"; }
  }
  /* "fīnis labōrandī": where an action ends */
  for (i = 0; i < W.length; i++) { if (W[i].lemma === "fīnis" && o.gerund.some(function (g) { return up[g] && up[g][0] === i; })) { o.W[i].lemma = "end of doing"; } }
  /* "hic est modus vīvendī": this here is it */
  for (i = 0; i < W.length; i++) {
    if (sum >= 0 && W[i].lemma === "hic" && W[i].r === "nom" && up[i] && up[i][0] === sum && L.some(function (l) { return l[0] === sum && l[1] !== i && W[l[1]].r === "nom" && Lex.THING[W[l[1]].lemma]; })) {
      o.W[i].lemma = "this one";
      o.L = L = [up[i]].concat(L.filter(function (l) { return l[1] !== i; }));
      for (k = 0; k < W.length; k++) { if (k !== i && up[k] && up[k][0] === sum && W[k].r === "nom") { o.W[k].r = "pred"; } }
      o.any = true;
    }
  }
  /* the object of a gerund: out of the sentence for the reader, into the round picture afterwards */
  o.inside = {};
  o.gerund.forEach(function (g) {
    L.forEach(function (l) { if (l[0] === g && l[2] === "" && W[l[1]].r === "acc") { o.inside[g] = l[1]; } });
  });
  o.skip = {};
  if (o.aim) { for (i in o.aim.skip) { o.skip[i] = 1; } }
  Object.keys(o.inside).forEach(function (g) { take(o.inside[g]); });
  function take(j) { o.skip[j] = 1; L.forEach(function (l) { if (l[0] === j) { take(l[1]); } }); }
  /* "cupidus discendī est": one verb of two words, with what is wanted as its object */
  for (i = 0; i < W.length; i++) {
    if (W[i].lemma === "cupidus" && W[i].r === "nom" && sum >= 0) {
      z = L.filter(function (l) { return l[0] === i && W[l[1]].r === "gen"; })[0];
      if (z) { o.any = true; o.eager = [i, z[1]]; o.W[z[1]].r = "acc"; o.L = L = L.filter(function (l) { return l !== z && l[1] !== i; }).concat([[sum, z[1], ""]]); }
    }
  }
  /* "cīvis es": what you are, and the ending alone says who */
  if (sum >= 0 && !o.must) {
    a = L.filter(function (l) { return l[0] === sum && W[l[1]].r === "nom"; });
    z = A.form("sum", low(W[sum].w));
    if (a.length === 1 && z && (/^[1245]$/.test(z.p) || /^\W*(he|she|they)\b/i.test(en || "") || o.aim && /^\W*it\b/i.test(en || "") && Lex.ADJ[W[a[0][1]].lemma] !== undefined) && !L.some(function (l) { return (l[0] === sum && l !== a[0] || l[0] === a[0][1]) && W[l[1]].r && W[l[1]].r !== "gen" && !/^(meus|tuus|suus|noster|vester)$/.test(W[l[1]].lemma) && l[2] !== "adj"; }) && !/^(ego|tū|quis|is|ille|hic)$/.test(W[a[0][1]].lemma)) {
      o.any = true;
      o.W[a[0][1]].r = "pred";
    }
  }
  /* "quid ad vīvendum necesse est?" */
  if (o.aim && sum >= 0) { for (i = 0; i < W.length; i++) { if (W[i].lemma === "necesse") { o.W[i].r = "nom"; } if (low(W[i].w) === "quid") { o.W[i].lemma = "what thing"; } } }
  /* "librum lēctūra est": she is about to do it */
  for (i = 0; i < W.length; i++) {
    a = Lex.VERB[W[i].lemma];
    if (sum >= 0 && a && a.q && a.q !== "-" && W[i].r === "nom" && low(W[i].w).indexOf(a.q + "ūr") === 0 && /^ūr(us|a|um|ī|ae)$/.test(low(W[i].w).slice(a.q.length))) { o.any = true; o.soon = i; }
  }
  if (sum >= 0 && !o.any && L.every(function (l) { return l[0] !== sum || W[l[1]].r === "nom"; }) && L.filter(function (l) { return l[0] === sum; }).length === 1) { o.any = true; }
  /* "portam rosīs ōrnant" */
  for (i = 0; i < W.length; i++) {
    if (W[i].r === "abl" && up[i] && W[up[i][0]].lemma === "ōrnō" && Lex.THING[W[i].lemma] && !L.some(function (l) { return l[0] === i && !W[l[1]].r; })) { o.W[i].r = "means"; o.any = true; }
  }
  /* "legendō discit", "ex audiendō discit": the action is the tool */
  for (i = 0; i < W.length; i++) {
    if (W[i].r !== "abl" || i === o.cause) { continue; }
    a = L.filter(function (l) { return l[0] === i; });
    p = a.filter(function (l) { return !W[l[1]].r; })[0];
    if ((o.gerund.indexOf(i) >= 0 || a.some(function (l) { return l[2] === "adj" && nd(W[l[1]]); })) && (!p || /^(ex|ē)$/.test(low(W[p[1]].w)))) {
      o.W[i].r = "means";
      /* "puerīs docendīs discit": the boys stand in the round picture of the teaching */
      z = Lex.WHO[W[i].lemma] && a.filter(function (l) { return l[2] === "adj" && nd(W[l[1]]); })[0];
      if (z) { o.W[i].lemma = face(W[z[1]].lemma, "", /(īs|bus)$/.test(low(W[i].w))); o.W[z[1]].lemma = "in the round"; }
      /* "flūmine trānseundō": what no hand can hold, too */
      z = (Lex.THING[W[i].lemma] || "").split(" ");
      if (z[1] === "g" || !z[0] && Lex.PLACE[W[i].lemma]) {
        b = a.filter(function (l) { return l[2] === "adj" && nd(W[l[1]]); })[0];
        k = b && filled(W[b[1]].lemma, z[0] || Lex.PLACE[W[i].lemma][1], /(īs|bus)$/.test(low(W[i].w)));
        if (k) { o.W[i].lemma = k; o.W[b[1]].lemma = "in the round"; }
      }
    }
  }
  o.sum = sum;
  return o.any ? o : null;
}
/* "ad discendum", "ad urbem videndam", "amīcī iuvandī causā", "pācis causā": what somebody has before his eyes while he acts */
function aim(o, W) {
  var L = o.L, i, l, k, at = -1, cause = -1, up = {};
  L.forEach(function (l) { up[l[1]] = l; });
  for (i = 0; i < W.length; i++) {
    if (low(W[i].w) === "causā" && up[i]) { l = L.filter(function (l) { return l[0] === i && W[l[1]].r === "gen"; })[0]; if (l) { at = l[1]; cause = i; } }
    if (low(W[i].w) === "ad" && !W[i].r && up[i]) {
      k = up[i][0];
      if (nd(W[k]) || L.some(function (l) { return l[0] === k && l[2] === "adj" && nd(W[l[1]]); })) { at = k; }
    }
  }
  for (i = 0; at < 0 && i < W.length; i++) {
    if (low(W[i].w) === "in" && up[i] && nd(W[up[i][0]]) && W[up[i][0]].r === "abl" && up[up[i][0]] && W[up[up[i][0]][0]].r === "nom") { at = up[i][0]; k = "in"; }
  }
  /* "cupidī videndī in urbem veniunt" */
  for (i = 0; at < 0 && i < W.length; i++) {
    if (W[i].lemma === "cupidus" && W[i].r === "nom" && !W.some(function (x) { return x.lemma === "sum"; })) {
      l = L.filter(function (l) { return l[0] === i && W[l[1]].r === "gen"; })[0];
      if (l && up[i] && W[up[i][0]].r === "verb") { at = l[1]; cause = i; }
    }
  }
  if (at < 0) { return null; }
  k = { cs: k === "in" ? "abl" : "acc", i: at, all: [], cause: cause, from: up[cause >= 0 ? cause : at][0], skip: {} };
  (function take(j) { k.all.push(j); k.skip[j] = 1; L.forEach(function (l) { if (l[0] === j) { take(l[1]); } }); })(at);
  if (cause >= 0) { k.skip[cause] = 1; }
  k.all.sort(function (x, y) { return x - y; });
  k.words = W;
  return k;
}
/* what is inside the round picture */
function fill(m, t) {
  var bad = "";
  function each(o) {
    var g, w, k, c, p;
    if (!o) { return; }
    g = o.i;
    if (t.inside[g] != null) {
      w = t.W[t.inside[g]];
      k = Lex.THING[w.lemma];
      c = Lex.WHO[w.lemma];
      p = /(ās|ōs|ēs|ūs|īs|a)$/.test(low(w.w)) && low(w.w) !== low(w.lemma);
      k = k ? filled(t.was[g].lemma, k.split(" ")[0], p, o === m.S && m.verb.lem === "sum") : c ? face(t.was[g].lemma, c.split("|")[0].split(" ")[0], p) : "";
      if (!k) { bad = "inside " + w.lemma; return; }
      o.art = k;
      o.of = { all: Object.keys(t.skip).map(Number), pc: "acc", cs: "acc" };
    }
    each(o.own);
  }
  PARTS.forEach(function (k) { each(m[k]); });
  return bad;
}
/* somebody in the round picture: the head alone */
function face(v, who, pl) { return pl ? filled(v, "amici", 0) : filled(v, "amicus", 0); }
X.amicus = X.amicus || [Pic.T(0, 0, 1.15, Pic.person(0, 14, 1, "#2f6d80")), 34, 24, 18];
X.amici = X.amici || [Pic.T(-8, -1, 1.02, Pic.person(0, 14, 1, "#c1272d")) + Pic.T(8, 2, 1.02, Pic.person(0, 14, 1, "#2f6d80")), 46, 24, 20];

/* "nōs eum iuvāre oportet", "nautīs necesse est flūmen trānsīre": whoever ought to stands there and has it before his mind, as with dēbeō */
function ought(W, J, en) {
  var cl = J.l.filter(function (l) { return l[2] === "cl"; }), v, b, who = -1, nec = -1, w, L, h, m;
  if (cl.length !== 1 || (J.box || []).length) { return; }
  v = cl[0][0];
  b = cl[0][1];
  if (W[b].r !== "verb") { return; }
  if (W[v].lemma === "oportet") {
    J.l.forEach(function (l) { if (who < 0 && l[0] === b && /^(acc|asubj)$/.test(W[l[1]].r || "") && somebody(W[l[1]])) { who = l[1]; } });
  } else if (W[v].lemma === "sum") {
    W.forEach(function (x, i) { if (x.lemma === "necesse") { nec = i; } });
    if (nec >= 0) { J.l.forEach(function (l) { if (l[0] === v && W[l[1]].r === "dat") { who = l[1]; } }); }
  }
  if (who < 0) { return; }
  w = W.map(copy);
  m = w[who].r === "dat" ? "dat" : "acc";
  w[v].lemma = "dēbeō";
  w[v].known = { t: "pr", p: { "mihi": 1, "mē": 1, "tibi": 2, "tē": 2, "nōbīs": 4, "nōs": 4, "vōbīs": 5, "vōs": 5 }[low(W[who].w)] || (/(īs|bus|ōs|ās|ēs|ūs)$/.test(low(W[who].w)) ? 6 : 3) };
  w[who].r = "nom";
  if (nec >= 0) { w[nec].r = ""; w[nec].lemma = "ō"; }
  L = J.l.filter(function (l) { return l[1] !== who && l[1] !== nec; }).concat([[v, who, ""]]);
  h = stage0(w, { l: L, box: [] }, en);
  if (!h) { return h; }
  if (h.model.m.S) { h.model.m.S.cs = m; }
  if (nec >= 0) { h.model.V.text = [nec, v].sort(function (x, y) { return x - y; }).map(function (i) { return W[i].w; }).join(" "); h.v[0].cue[nec] = h.v[0].cue[v]; }
  return h;
}
/* "vēritās reperīrī potest": somebody finds it, and the arm says that it can be done */
function able(W, J, en) {
  var cl = J.l.filter(function (l) { return l[2] === "cl"; }), v, b, f, z, h, s = -1, m;
  if (cl.length !== 1 || (J.box || []).length) { return; }
  v = cl[0][0];
  b = cl[0][1];
  z = Lex.VERB[W[b].lemma];
  if (W[v].lemma !== "possum" || !z || !/(ārī|ērī|īrī|ī)$/.test(low(W[b].w)) || low(W[b].w).indexOf(z.s) !== 0) { return; }
  J.l.forEach(function (l) { if ((l[0] === v || l[0] === b) && W[l[1]].r === "nom") { s = l[1]; } });
  if (s < 0 || !(Lex.THING[W[s].lemma] || Lex.PLACE[W[s].lemma])) { return; }
  f = A.form("sum", low(W[v].w).replace(/^pos(?=s)|^pot(?=e)/, ""));
  if (!f) { return; }
  m = A.read(W, { l: J.l.filter(function (l) { return l[2] !== "cl" && l[1] !== s; }).concat([[v, s, ""]]), box: [] }, en, { skip: {}, w: [v, b], lem: W[b].lemma, text: W[Math.min(v, b)].w + " " + W[Math.max(v, b)].w, f: { t: f.t, p: f.p, pass: true } });
  if (!m) { return null; }
  h = Y.model(m, W, en);
  h = h && Y.scene(h, en);
  if (h) { beside(h, '<circle r="13" fill="#f3c659" stroke="' + LINE + '" stroke-width="2"/><path d="M-6.500,-6.500C-6.500,-9 -2,-9 -1.500,-6.500L-2,-1.500C0,-4 5,-3.500 7.500,1.500V6C3,8 -3,8 -6.500,6C-8.500,4 -7.500,-1 -6.500,-6.500Z" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.700" stroke-linejoin="round"/>'); }
  return h || null;
}
function somebody(w) { return /^(ego|tū|is|ille|hic)$/.test(w.lemma) || !!Lex.WHO[w.lemma] || !!Lex.CROWD[w.lemma]; }
var stage0 = A.stage;
/* "pulchra vīsū est", "facile dictū": an arrow leads from the quality to what one does */
function ease(W, J, en) {
  var i = -1, q = -1, s = -1, w, L, h, t, b, v, z, k = W.length, it, x;
  J.l.forEach(function (l) { z = Lex.VERB[W[l[1]].lemma]; if (l[2] === "cl" && W[l[1]].r === "verb" && z && z.q && z.q !== "-" && low(W[l[1]].w) === z.q + "ū") { i = l[1]; q = l[0]; } });
  if (i < 0 || !W[q].r || W[q].r === "verb") { return undefined; }
  if (!Coin.of(W[i].lemma)) { return no("coin " + W[i].lemma); }
  w = W.map(copy);
  w[i].mute = true;
  w[i].r = w[i].tag = "";
  w[i].lemma = "ō";
  L = J.l.filter(function (l) { return l[1] !== i; });
  /* "liber facilis lēctū est": what it is like is told of it, and does not hang on it */
  L.forEach(function (l) { if (l[1] === q && W[l[0]].r === "nom" && l[2] === "adj") { x = l[0]; } });
  if (x != null) { L.forEach(function (l) { if (l[1] === x && W[l[0]].lemma === "sum") { s = l[0]; } }); if (s >= 0) { L = L.map(function (l) { return l[1] === q ? [s, q, ""] : l; }); } }
  /* "facile dictū est": something is */
  it = !W.some(function (x, j) { return j !== q && /^nom$/.test(x.r || ""); });
  if (it) { J.l.forEach(function (l) { if (l[1] === q) { s = l[0]; } }); w.push({ w: "", lemma: "rēs", r: "nom" }); L = L.concat([[s, k, ""]]); }
  h = A.stage(w, { l: L, box: J.box }, en);
  if (!h) { return null; }
  if (h.pair || !h.model || !h.model.m.P || h.model.key !== "be") { return no("supine with more"); }
  z = h.model;
  if (it) {
    z.m.S.all = [];
    h.v[0].cue = h.v[0].cue.slice(0, k);
    h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, "");
  }
  t = h.v[0].act + 0.85;
  h.v[0].cue[i] = t;
  h.T = Math.max(h.T, h.v[0].act + 3.6);
  v = { o: { i: i, all: [i], cs: "abl", adj: [] }, pic: X[Coin.name(W[i].lemma)] };
  x = z.put;
  z.put = function (put, s) { if (x) { x(put, s); } s.goal = {}; put(v.o, "goal", s.goal, "abl", t); };
  b = h.build;
  h.build = function (c) { b(c); c.s.AT.goal = t; };
  dream(h, v, true);
  return h;
}
A.stage = function (W, J, en) {
  var z0 = J && J.l ? ease(W, J, en) : undefined;
  if (z0 === undefined && J && J.l) { z0 = ought(W, J, en); }
  if (z0 === undefined && J && J.l) { z0 = able(W, J, en); }
  if (z0 !== undefined) { return z0; }
  /* "exiēns rēx nihil dīxit": whoever goes is seen going (pair.js) */
  if (J && J.l && W.some(function (w) { return w.r === "nom" && Lex.VERB[w.lemma] && Lex.VERB[w.lemma].go && /^describes/.test(w.tag || ""); }) && (z0 = stage0(W, J, en))) { return z0; }
  /* two verbs: nest.js and pair.js know them */
  if (J && J.l && W.filter(function (w) { return w.r === "verb" && !infinitive(w); }).length > 1 && (z0 = stage0(W, J, en))) { return z0; }
  var t = J && J.l ? turn(W, J, en) : null, m, q, h, f, half, s, g;
  if (!t) { return stage0(W, J, en); }
  t.was = W;
  A.why = "";
  if (t.must != null) {
    /* "epistula mihi scrībenda est": it is still to be done, and it has to be */
    f = A.form("sum", low(W[t.sum].w));
    if (!f || !Lex.VERB[W[t.must].lemma]) { return no("must " + W[t.must].lemma); }
    t.W.forEach(function (w) { if (w.r === "dat") { w.r = "agent"; } });
    t.L = t.L.filter(function (l) { return l[1] !== t.must; });
    half = { skip: {}, w: [t.sum, t.must], lem: W[t.must].lemma, text: W[Math.min(t.sum, t.must)].w + " " + W[Math.max(t.sum, t.must)].w, f: { t: f.t, p: f.p, pass: true } };
  } else if (t.soon != null) {
    f = A.form("sum", low(W[t.sum].w));
    if (!f || f.t !== "pr") { return no("form"); }
    t.L = t.L.filter(function (l) { return l[1] !== t.soon; }).map(function (l) { return l[0] === t.soon ? [t.sum, l[1], l[2]] : l; });
    half = { skip: {}, w: [t.sum, t.soon], lem: W[t.soon].lemma, text: W[Math.min(t.sum, t.soon)].w + " " + W[Math.max(t.sum, t.soon)].w, f: { t: "fu", p: f.p } };
  } else if (t.eager) {
    f = A.form("sum", low(W[t.sum].w));
    if (!f) { return no("form"); }
    half = { skip: {}, w: [t.sum, t.eager[0]], lem: "cupiō", text: W[Math.min(t.sum, t.eager[0])].w + " " + W[Math.max(t.sum, t.eager[0])].w, f: f };
  }
  if (Object.keys(t.skip).length) {
    /* (the reader does not see the object of the gerund) */
    if (!half) {
      s = -1;
      W.forEach(function (w, i) { if (w.r === "verb" && t.gerund.indexOf(i) < 0) { s = i; } });
      if (s < 0) { return no("no verb"); }
      f = W[s].lemma === "sum" ? A.form("sum", low(W[s].w)) : A.form(W[s].lemma, low(W[s].w));
      if (!f) { return no("form " + W[s].w); }
      half = { skip: {}, w: [s], lem: W[s].lemma, text: W[s].w, f: f };
    }
    half.skip = t.skip;
  }
  m = A.read(t.W, { l: t.L, box: [] }, en, half);
  if (!m) { return null; }
  if ((s = fill(m, t))) { return no(s); }
  if (t.aim && !(g = goal(t.aim, W, J, en))) { return null; }
  bake(m, W);
  /* "it is useful for reading": something is */
  if (m.verb.lem === "sum" && !m.S && m.P && /^\W*it\b/i.test(en || "")) { m.S = { i: -1, lem: "rēs", r: "nom", cs: "nom", kind: "thing", art: "res", flag: "a", num: 1, adj: [], all: [], prep: "", end: true }; }
  if (t.eager && m.O) { m.O.cs = "gen"; m.verb.deed = "long"; }
  if (t.must != null) { if (m.A) { m.A.cs = "dat"; } m.must = true; m.verb.t = "fu"; }
  if (m.verb.deed === "be" && !m.P && !m.at && m.S && !m.S.none) { m.verb.deed = "exist"; }
  q = Y.model(m, W, en);
  if (!q) { return null; }
  if (g && m.P && (m.P.kind !== "adj" || m.K)) { return no("aim and more"); }
  if (g) {
    q.put = function (put, s) { s.goal = {}; g.o.all.length && put(g.o, "goal", s.goal); if (g.c) { put(g.c, "goal", s.goal); } };
    s = Y.times(q);
    if (!s) { return null; }
    s.AT.goal = s.V + 0.85;
    g.o.all.forEach(function (i) { s.cue[i] = s.AT.goal; });
    if (g.c) { s.cue[g.c.i] = s.AT.goal; }
    s.T = Math.max(s.T, s.V + 3.6);
  }
  h = Y.scene(q, en, g ? s : null);
  if (h && g) { dream(h, g, !!m.P); }
  if (h && m.must) { must(h); }
  return h;
};
/* the gerundive is part of the picture where the picture stands in a cloud or in a bubble */
function bake(m, W) {
  [m.about, /^(long|think|seek|know)$/.test(m.verb.deed) ? m.O : null].forEach(function (o) {
    var d = o && o.adj.filter(function (d) { return /^of coin:/.test(d[1]); })[0], q;
    if (!d || o.kind !== "thing") { return; }
    q = shown(o);
    if (!q) { return; }
    X["with " + o.art + o.num + d[1]] = q;
    o.adj = o.adj.filter(function (z) { return z !== d; });
    o.art = "with " + o.art + o.num + d[1];
    o.num = 1;
  });
}
/* the picture of somebody or something, with the sign of its gerundive: [drawing, width, up, down] */
function shown(o) {
  var q = [], i, m = Math.min(3, o.num || 1), h = "", sp, d = o.adj.filter(function (d) { return /^of coin:/.test(d[1]); })[0], z;
  for (i = 0; i < m; i++) { q.push(o.kind === "folk" ? T.face(o.who[i % o.who.length]) : X[o.art]); if (!q[i]) { return null; } }
  sp = o.kind === "folk" ? 36 : q[0][1] * 0.78;
  for (i = m - 1; i >= 0; i--) { h += Pic.T(n((i - (m - 1) / 2) * sp), i % 2 ? -4 : 0, 1, q[i][0]); }
  q = [h, q[0][1] + (m - 1) * sp, q[0][2], q[0][3]];
  if (o.owner || o.own) { return null; }
  if (d) {
    z = Math.max(0.8, Math.min(1.7, Math.max(q[1] / 50, (q[2] + q[3]) / 46)));
    q = [q[0] + Pic.T(n(q[1] / 2 + (o.kind === "folk" ? 9 : -2) * z), n(-q[2] + 5 * z), n(z), SIGN[Lex.ADJ[d[1]].slice(1)]), q[1] + (o.kind === "folk" ? 40 : 12) * z, q[2] + 8 * z, q[3]];
  }
  return q;
}
/* the aim, read like the object of a wish */
function goal(k, W, J, en) {
  var t = { W: W.map(copy), L: [], was: W, inside: {}, skip: {} }, i, w, m, o, z = W.length;
  J.l.forEach(function (l) { if (k.skip[l[0]] && k.skip[l[1]] && l[0] !== k.cause && !/^(ad|in)$/.test(low(W[l[1]].w))) { t.L.push(l); } });
  k.all.forEach(function (i) {
    w = W[i];
    if (!nd(w)) { return; }
    if (i !== k.i) { t.W[i].lemma = adj(w.lemma); return; }
    t.W[i].lemma = noun(w.lemma);
    t.L = t.L.filter(function (l) { if (l[0] === i && W[l[1]].r === "acc") { t.inside[i] = l[1]; t.skip[l[1]] = 1; return false; } return true; });
  });
  t.W[k.i].r = "acc";
  if (/^nova$/.test(low(W[k.i].w))) { t.W[k.i].lemma = "nova"; }
  t.W.push({ w: "cupit", r: "verb", lemma: "cupiō" });
  t.L.push([z, k.i, ""]);
  o = {};
  for (i = 0; i < z; i++) { if (!k.skip[i] || t.skip[i] || i === k.cause || /^(ad|in)$/.test(low(W[i].w))) { o[i] = 1; } }
  t.L.slice().forEach(function (l) { if (t.skip[l[0]]) { t.L.splice(t.L.indexOf(l), 1); t.skip[l[1]] = 1; o[l[1]] = 1; } });
  if (z > 8) { return no("aim too long"); }
  m = A.read(t.W, { l: t.L, box: [] }, en, { skip: o, w: [z], lem: "cupiō", text: "cupit", f: { t: "pr", p: 3 } });
  if (!m || !m.O) { A.why = "aim: " + A.why; return null; }
  if (m.S || m.D || m.no != null) { return no("aim with more"); }
  if ((i = fill(m, t))) { return no(i); }
  o = m.O;
  if (o.none || o.kind === "self") { return no("aim " + o.lem); }
  w = shown(o);
  if (!w) { return no("aim: whose"); }
  o.all = k.all.slice();
  o.of = null;
  o.cs = k.cause >= 0 ? "gen" : k.cs;
  return { o: o, pic: w, c: k.cause >= 0 ? { i: k.cause, all: [k.cause], cs: W[k.cause].r === "nom" ? "nom" : "abl", adj: [] } : null, wish: k.cause >= 0 && W[k.cause].r === "nom" };
}
/* a dream with a dashed edge over his head; beside a quality ("ūtilis ad legendum") an arrow leads to it */
function dream(h, g, quality) {
  var b = h.build, f = h.frame, p = g.pic, z = quality ? Math.min(60 / p[1], 60 / (p[2] + p[3])) : Math.min(70 / p[1], 54 / (p[2] + p[3])),
    inner = '<g transform="translate(0 ' + n((p[2] - p[3]) / 2 * z) + ") scale(" + n(z) + ')">' + p[0] + "</g>";
  h.build = function (c) {
    b(c);
    var e = c.dream = grp(c.fx);
    if (quality) {
      e.innerHTML = S("M-52,-24C-44,-42 -26,-46 -12,-38", LINE, 5.4) + S("M-52,-24C-44,-42 -26,-46 -12,-38", "#c1272d", 3) + K.P("#c1272d", "M-17,-45L-5,-33L-20,-31Z", 1.6) + inner;
    } else {
      e.innerHTML = '<circle r="4.500" fill="#f7fbff" stroke="#2f6d80" stroke-width="1.800"/><circle r="7" fill="#f7fbff" stroke="#2f6d80" stroke-width="2"/><g><path d="' + G.puff(48, 35, 11) +
        '" fill="#f7fbff" stroke="#2f6d80" stroke-width="2.600" stroke-dasharray="8 5"/>' + inner + (g.wish ? '<path d="' + G.HEART + '" transform="translate(38 -24) scale(1.700)" fill="#e2584f" stroke="' + C.REDD + '" stroke-width="1"/>' : "") + "</g>";
    }
  };
  h.frame = function (c, tm, L, tt) {
    var s = c.s, e = c.dream, v, a, x, y, d, W = c.stg.W / 2;
    f(c, tm, L, tt);
    v = G.pop(s.t, s.AT.goal);
    e.style.display = v > 0.01 ? "" : "none";
    if (quality) {
      x = Math.min(W - 40, s.rx + 64);
      e.setAttribute("transform", "translate(" + n(x) + " " + n(GY - 66 + 2 * Math.sin(L * 1.9)) + ") scale(" + n(Math.max(0.001, v)) + ")");
      s.goal.x = x;
      return;
    }
    a = s.A.folk ? s.A.top() : [s.A.now[0], s.A.top()[1]];
    if (c.aimAt == null) { c.aimAt = place(c, W); }
    x = c.aimAt[0];
    y = c.aimAt[1];
    d = e.childNodes;
    d[0].setAttribute("cx", n(mix(a[0], x, 0.16)));
    d[0].setAttribute("cy", n(mix(a[1], y, 0.1) - 5));
    d[1].setAttribute("cx", n(mix(a[0], x, 0.36)));
    d[1].setAttribute("cy", n(mix(a[1], y, 0.4) - 9));
    d[2].setAttribute("transform", "translate(" + n(x) + " " + n(y + 1.8 * Math.sin(L * 1.7)) + ") scale(" + n(Math.max(0.001, v)) + ")");
    s.goal.x = x;
  };
}
/* the corner over whoever has the aim, or the other one where they walk to */
function place(c, W) {
  var s = c.s, x = s.A.x || 0, walks = c.q.d.walk, side = walks ? 1 : x < -20 && (s.B || s.D || s.to) ? -1 : 1;
  return [clamp2(walks ? 138 : side < 0 ? Math.min(-140, x - 46) : Math.max(118, x + 96), -W + 62, W - 62), 62];
}
function clamp2(v, a, b) { return Math.max(a, Math.min(b, v)); }
/* the red sign of what has to be, beside the verb */
function must(s) {
  beside(s, '<circle r="13" fill="#b3202a" stroke="#fffaf0" stroke-width="2.200"/><path d="M0,-7V2M0,7.500V7.600" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>');
}
/* (tiles.js: "vītam tibi dēbeō") */
A.must = must;
function beside(s, html) {
  var b = s.build;
  s.build = function (c) {
    b(c);
    c.extra.push({ g: grp(c.top, html), w: 27, t0: c.s.V + 0.3, side: 1 });
  };
}
/* what is learned with something in the hand: the hand stays low, the owl comes to the head */
var learn0 = FX.learn.f;
FX.learn.f = function (s) {
  learn0(s);
  if (s.T && s.A.folk) { s.A.p.F = [30, -40]; s.A.commit(s.L); s.A.done = true; }
};
SIGN.must = SIGN.must || Pic.B(S("M0,-6.500V1.500M0,6V6.100", "#fff", 3.6), "#b3202a");
if (Lex.ADJ.necesse === undefined) { Lex.ADJ.necesse = "+must"; }
/* there is: it comes up out of a ring of light and stands there */
FX.exist = { f: function (s) {
  var a = s.A, v = u(s.q, -0.1, 0.5, E.back), k;
  if (a.folk) { a.p.F = T.mix2([15.5, -23], [22, -76 + 4 * Math.sin(s.L * 8)], v); a.p.mouth = v > 0.3 ? "open" : "smile"; return; }
  a.stand(s, a.x, s.in(a));
  if (s.neg) { return; }
  k = a.mid();
  s.air.burst("here", s.V + 0.1, k[0], k[1] - a.up * 0.4);
  a.at(a.now[0], a.now[1] - 5 * Math.abs(Math.sin(s.L * 2.2)) * v, a.now[2] * (1 + 0.34 * v));
} };
})(typeof window === "undefined" ? global : window);
