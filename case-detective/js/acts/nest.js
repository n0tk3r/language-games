/* Case Detective: a sentence with an infinitive. Whoever can, ought, wants, says or thinks stands at the left; what the
   infinitive tells is a second, smaller play in his thought (a cloud), in his words (a bubble) or before his eyes (a frame).
   The subject of the infinitive keeps the plate of the accusative. An infinitive of the past is an old photograph in there, one
   of the future a sketch: before, during or after the main verb.
     Acts.nest(words, joins, english)   a scene for js/acts/host.js, or null (see stage.js) */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Play || !A.Bits) { return; }
var K = A.Cast, G = A.Stg, T = A.Bits, Y = A.Play, SIGN = A.Pic.SIGN, X = A.Pic.X, C = K.C, grp = K.grp, el = K.el, n = K.n, Sv = K.S, E = G.E, u = G.u,
  mix = G.mix, LINE = C.LINE, GY = T.GY, VERB = A.Lex.VERB;
/* the main verb: [what it is, the sign on the cloud, with a subject of its own in the accusative (1 always, 0 never, 2 perhaps)] */
var OUT = { possum: ["can", "arm", 0], "dēbeō": ["ought", "must", 0], "audeō": ["dare", "fortis", 0], "volō": ["want", "heart", 2], "nōlō":
    ["want", "unloved", 2],
      "mālō": ["want", "prefer", 2], "cupiō": ["want", "heart", 2], "iubeō": ["order", "must", 1], "dīcō": ["say", "", 1], ait: ["say", "", 1], "nārrō":
        ["say", "", 1],
      "nūntiō": ["say", "", 1], "prōnūntiō": ["say", "", 1], "negō": ["say", "", 1], "prōmittō": ["say", "", 1], "dēmōnstrō": ["say", "", 1], "ostendō":
        ["say", "", 1],
      "putō": ["think", "", 1], "cōgitō": ["think", "", 1], "crēdō": ["think", "", 1], "sentiō": ["think", "", 1], "sciō": ["know", "salvus", 1], "intellegō":
        ["know",
      "salvus", 1], "spērō": ["hope", "hope", 1], "videō": ["see", "eye", 1], "cernō": ["see", "eye", 1], "audiō": ["hear", "ear", 1], "gaudeō":
        ["glad", "beatus", 1] };
/* the main verbs that are not among the deeds */
var MAIN = { "dēbeō": { c: 2, s: "dēb", f: "dēbu" }, "audeō": { c: 2, s: "aud", f: "-" }, "iubeō": { c: 2, s: "iub", f: "iuss" }, "putō":
    { c: 1, s: "put", f: "putāv" },
      "crēdō": { c: 3, s: "crēd", f: "crēdid" }, "sentiō": { c: 4, s: "sent", f: "sēns" }, "negō": { c: 1, s: "neg", f: "negāv" }, "prōmittō":
        { c: 3, s: "prōmitt", f: "prōmīs" }, "nōlō": { c: 3, s: "nōl", f: "nōlu" } };
/* the main verbs of chapters 33 to 40 */
(function () {
  var z = { arbitror: ["think", "", 1], "opīnor": ["think", "", 1], reor: ["think", "", 1], "exīstimō": ["think", "", 1], fateor: ["say", "", 1], "cōnor": ["try", "try", 0], experior: ["try", "try", 0], "soleō": ["habit", "habit", 0],
    "cōgō": ["order", "must", 1], "incipiō": ["start", "start", 0], "coepī": ["start", "start", 0], "sinō": ["say", "may", 1], "patior": ["say", "may", 1] }, k;
  for (k in z) { OUT[k] = z[k]; }
})();
var PF = "ī istī it imus istis ērunt".split(" "), PP = "eram erās erat erāmus erātis erant".split(" ");
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function no(why) { A.why = why; return null; }
function main(lem, w) {
  var f = low(w), i, r;
  if (lem === "ait") { return f === "ait" ? { t: "pr", p: 3 } : f === "aiunt" ? { t: "pr", p: 6 } : null; }
  if (lem === "possum") {
    if (/^potu/.test(f)) {
      i = PF.indexOf(f.slice(4));
      if (i >= 0) { return { t: "pf", p: i + 1 }; }
      i = PP.indexOf(f.slice(4));
      return i < 0 ? null : { t: "pp", p: i + 1 };
    }
    r = A.form("sum", f.replace(/^pos(?=s)|^pot(?=e)/, ""));
    return r && f !== r ? { t: r.t, p: r.p } : null;
  }
  if (f === "nōlī" || f === "nōlīte") { return { t: "pr", p: f === "nōlī" ? 2 : 5, imp: true }; }
  return A.form(lem, f, MAIN[lem]);
}
/* the infinitive: its time beside the main verb, and whether it is passive */
function infin(lem, w) {
  var v = VERB[lem], f = low(w), r;
  if (!v) { return null; }
  if (lem === "sum") { return f === "esse" ? { t: "pr" } : f === "fuisse" ? { t: "pf" } : null; }
  if (v.f && v.f !== "-" && f === v.f + "isse") { return { t: "pf" }; }
  if (/^(velle|mālle)$/.test(f) || /ferre$/.test(f)) { return { t: "pr" }; }
  if (/ferrī$/.test(f)) { return { t: "pr", pass: true }; }
  if (f.indexOf(v.s) !== 0) { return null; }
  r = f.slice(v.s.length);
  if (lem === "dō") { return r === "are" ? { t: "pr" } : r === "arī" ? { t: "pr", pass: true } : null; }
  if (r === ["", "āre", "ēre", "ere", "īre", "ere"][v.c]) { return { t: "pr" }; }
  if (r === ["", "ārī", "ērī", "ī", "īrī", "ī"][v.c]) { return { t: "pr", pass: !v.dep }; }
  /* "redīre", "abīsse" */
  r = A.form(lem, w, null, "infinitive");
  return r && r.inf ? { t: r.t, pass: r.pass } : null;
}
/* "ventūrum esse", "laudātam esse" */
function twoWords(lem, w) {
  var v = VERB[lem], f = low(w);
  if (lem === "sum") { return /^futūr/.test(f) ? { t: "fu" } : null; }
  if (!v || !v.q || v.q === "-" || f.indexOf(v.q) !== 0) { return null; }
  f = f.slice(v.q.length);
  return /^ūr(um|am|ōs|ās|a)$/.test(f) ? { t: "fu" } : /^(um|am|ōs|ās|a)$/.test(f) ? { t: "pf", pass: !v.dep && !v.semi } : null;
}
/* an adverb of the time belongs to the main verb, the others to the verb they stand before */
var TIMES = /^(crās|hodiē|nunc|tum|heri|mox|ōlim|nūper|quondam|iam)$/;

A.nest = function (words, joins, en) {
  var L = joins && joins.l, N = words.length, cl, a, b, i, k, W2, skip1 = {}, skip2 = {}, kid = {}, o, f1, f2, vb, sub = -1, m1, m2, q1, q2, w, p, deny,
    e = String(en || "")
      .replace(/<[^>]*>/g, "").toLowerCase();
  if (!L || (joins.box || []).length) { return no("clauses"); }
  cl = L.filter(function (l) { return l[2] === "cl"; });
  if (cl.length !== 1) { return no("clauses"); }
  a = cl[0][0];
  b = cl[0][1];
  o = OUT[words[a].lemma];
  if (!o || !words[b] || words[b].r !== "verb") { return no("main verb " + words[a].lemma); }
  f1 = words[a].known || main(words[a].lemma, words[a].w);
  if (!f1 || f1.pass || /subjunctive/.test(words[a].tag || "")) { return no("main form " + words[a].w); }
  /* the words of the two halves */
  L.forEach(function (l) { if (l !== cl[0]) { (kid[l[0]] = kid[l[0]] || []).push(l[1]); } });
  function take(j, s) { if (s[j]) { return; } s[j] = 1; (kid[j] || []).forEach(function (x) { take(x, s); }); }
  take(a, skip2);
  take(b, skip1);
  if (Object.keys(skip1).some(function (j) { return skip2[j]; })) { return no("halves"); }
  /* from the right, so that two small words in a row go to the same verb */
  for (i = N - 1; i >= 0; i--) {
    if (skip1[i] || skip2[i]) { continue; }
    w = words[i];
    /* "nautās heri profectōs esse": it stands in the midst of them */
    if (!w.r && TIMES.test(w.lemma) && skip1[i - 1] && skip1[i + 1]) { take(i, skip1); continue; }
    if (w.lemma === "quam" && i + 1 < N) {
      take(i, skip2[i + 1] || TIMES.test(words[i + 1].lemma) || !skip1[i + 1] && !skip1[i + 2] ? skip2 : skip1);
      continue;
    }
    if (w.r === "voc" || w.lemma === "nōn" || w.lemma === "ō" || TIMES.test(w.lemma)) {
      take(i, skip2);
    } else if (!w.r && i + 1 < N && skip1[i + 1]) {
      take(i, skip1);
    } else {
      take(i, skip2);
    }
  }
  W2 = words.map(function (w) { return { w: w.w, r: w.r, lemma: w.lemma, tag: w.tag }; });
  /* "fortiōrem quam illum": the second of the comparison */
  W2.forEach(function (w) { if (/^after quam/.test(w.tag || "") && w.r === "acc") { w.r = "nom"; } });
  /* the verb of the infinitive: one word, or a participle with esse */
  vb = { w: [b], lem: words[b].lemma };
  f2 = infin(vb.lem, words[b].w);
  if (vb.lem === "sum") {
    for (i in skip1) {
      i = +i;
      if (i !== b && words[i].r === "acc" && (p = twoWords(words[i].lemma, words[i].w)) && /describes/.test(words[i].tag || "") && VERB[words[i].lemma]) {
        f2 = p;
        vb = { w: [i, b], lem: words[i].lemma };
        break;
      }
    }
  } else if (!f2) {
    for (i in skip1) { i = +i; if (words[i].lemma === "sum" && low(words[i].w) === "esse") { f2 = twoWords(vb.lem, words[b].w); vb.w = [b, i]; } }
  }
  if (!f2) { return no("infinitive " + words[b].w); }
  vb.w.forEach(function (j) { W2[j].r = "verb"; });
  vb.w.sort(function (x, y) { return x - y; });
  vb.text = vb.w.map(function (j) { return words[j].w; }).join(" ");
  /* who does it: a subject of its own, or the one who can, ought, wants */
  for (i in skip1) { if (words[i].r === "asubj") { if (sub >= 0) { return no("two subjects"); } sub = +i; } }
  if (sub < 0 && (o[2] === 1 ||
            (o[2] === 2 && /\b(want|wants|wanted|wish|wishes|wished|prefer|prefers)( |s )(the|us|me|him|her|them|you|his|their|my|our|your|all|everyone)\b/.test(e)))) {
    for (i in skip1) { if (sub < 0 && vb.w.indexOf(+i) < 0 && /^acc$/.test(words[i].r || "") && !/describes/.test(words[i].tag || "")) { sub = +i; } }
  }
  if (o[2] === 1 && sub < 0) { return no("whose infinitive"); }
  if (sub >= 0 && !o[2]) { return no("subject with " + o[0]); }
  var J2 = { l: [], box: [] };
  if (sub >= 0) {
    w = low(words[sub].w);
    p = /^(mē|tē|sē)$/.test(w) ? false : words[sub].lemma === "litterae" ? false : A.Lex.THING[words[sub].lemma] &&
      / n\b/.test(A.Lex.THING[words[sub].lemma]) || /^(is|hic|ille)$/.test(words[sub].lemma) &&
        /a$/.test(w) ? /a$/.test(w) : /(ās|ōs|ēs|ūs|īs)$/.test(w);
    W2[sub].r = "nom";
    W2[sub].pl = p;
    f2.p = w === "mē" ? 1 : w === "tē" ? 2 : w === "nōs" ? 4 : w === "vōs" ? 5 : p ? 6 : 3;
    /* everything hangs on the verb */
    J2.l = [];
    L.forEach(function (l) {
      if (skip2[l[0]] || skip2[l[1]] || l[2] === "cl") { return; }
      if (vb.w.indexOf(l[1]) >= 0) { return; }
      J2.l.push([vb.w.indexOf(l[0]) >= 0 ? b : l[0], l[1], l[2]]);
    });
    if (!J2.l.some(function (l) { return l[1] === sub; })) { J2.l.push([b, sub, ""]); }
  } else {
    J2.l = L.filter(function (l) { return l[2] !== "cl"; });
    f2.p = f1.p;
  }
  vb.w = [b].concat(vb.w.filter(function (j) { return j !== b; }));
  vb.f = f2;
  vb.skip = skip2;
  /* "dīves esse vult": the quality goes with the infinitive */
  if (/^(sum|fīō)$/.test(vb.lem) && sub < 0) {
    k = -1;
    for (i in skip2) { if (/^(nom|pred)$/.test(words[i].r || "") && (/describes/.test(words[i].tag || "") || vb.lem === "fīō") && Math.abs(i - b) < 3) { k = +i; } }
    if (k >= 0) {
      delete skip2[k];
      skip1[k] = 1;
      (kid[k] || []).forEach(function (x) { delete skip2[x]; skip1[x] = 1; });
      if (words[k - 1] && words[k - 1].lemma === "quam") { delete skip2[k - 1]; skip1[k - 1] = 1; }
      W2[k].r = "pred";
      J2.l = L.filter(function (l) { return l[2] !== "cl" && l[1] !== k; }).concat([[b, k, ""]]);
    }
  }
  /* the main half */
  m1 = A.read(words, joins, en, { skip: skip1, w: [a], lem: words[a].lemma, text: words[a].w, f: f1, main: true });
  if (!m1) { A.why = "main: " + A.why; return null; }
  if (m1.O || m1.D || m1.P || m1.A || m1.C || m1.T || m1.at || m1.to || m1.from || m1.about || m1.N || m1.K || m1.ask) { return no("main with more"); }
  if (m1.S) { m1.S.owner = null; }
  if (m1.S && (m1.S.kind !== "folk" || m1.S.own || m1.S.none)) { return no("main subject"); }
  q1 = Y.model(m1, words, en);
  if (!q1) { return null; }
  if (!q1.act.adj.some(function (d) { return /^o\d$/.test(A.Lex.ADJ[d[1]] || ""); })) { q1.act.num = Math.min(2, q1.act.num); }
  /* the half of the infinitive */
  m2 = A.read(W2, J2, en, vb);
  if (!m2) { A.why = "infinitive: " + A.why; return null; }
  if (m2.no != null || m2.ask) { return no("not in there"); }
  if (m1.no != null && /^(nōlō|negō)$/.test(words[a].lemma)) { return no("denied twice"); }
  if (sub < 0) { m2.S = same(q1.act, []); } else if (m2.S && m2.S.kind === "self") { m2.S = same(q1.act, [sub]); }
  if (!m2.S) { return no("infinitive without a subject"); }
  if (sub >= 0) {
    m2.S.cs = "acc";
    if (m2.P) { m2.P.cs = "acc"; }
    if (m2.K && m2.K.cs === "nom") { m2.K.cs = "acc"; }
    /* "he says that he": two different people */
    if (m2.S.kind === "folk" && /^(is|ille|hic)$/.test(m2.S.lem) && !m1.S) {
      m2.S.who = m2.S.who.map(function (z) { return { ille: "vir2", ille2: "civis2", illa: "femina2", illa2: "femina" }[z] || z; });
    }
  }
  /* "that he (her son) is afraid" */
  if (sub >= 0 && m2.S.kind === "folk" && words[sub].lemma === "is" && /\((her|his) son\)/.test(e)) { m2.S.who = ["filius"]; }
  /* sē, sibi beside a subject of its own: the one who says or thinks it, who stands outside */
  if (sub >= 0 && W2[sub].lemma !== "suī") {
    ["O", "D"].forEach(function (z) { if (m2[z] && m2[z].kind === "self") { m2[z] = same(q1.act, m2[z].all, m2[z].cs); } });
  }
  if (m2.O && m2.O.lem === "suus") { return no("own"); }
  q2 = Y.model(m2, words, en);
  if (!q2) { return null; }
  q2.inner = true;
  deny = m1.no != null || words[a].lemma === "nōlō" || words[a].lemma === "negō";
  if (deny && o[2] === 1 && words[a].lemma !== "negō") { return no("not said"); }
  return build(q1, q2, f1.imp ? ["want", "must", 2] : o, deny, en, words);
};
function same(a, all, cs) { return { i: -1, lem: "", r: "nom", cs: cs || "nom", kind: "folk", who: a.who, num: a.num, adj: [], all: all, prep: "" }; }

/* ---------- the picture */
var CLIP = 0, BX = 66, BY = 113, FL = 173;
var MARK = {
      heart: '<path d="' + G.HEART + '" transform="scale(2.7)" fill="#e2584f" stroke="' + C.REDD + '" stroke-width=".8"/>',
      unloved: '<path d="' + G.HEART + '" transform="scale(2.7)" fill="#d9c9b0" stroke="' + LINE + '" stroke-width=".700"/><path d="M-12,-9L12,11" stroke="' +
        LINE + '" stroke-width="6" stroke-linecap="round"/><path d="M-12,-9L12,11" stroke="#c1272d" stroke-width="3.400" stroke-linecap="round"/>',
      must: '<circle r="11" fill="#b3202a" stroke="#fffaf0" stroke-width="2"/><path d="M0,-6.500V1.500M0,6V6.100" stroke="#fff" stroke-width="3.600" stroke-linecap="round" fill="none"/>',
      arm: '<circle r="12" fill="#f3c659" stroke="' + LINE +
        '" stroke-width="1.800"/><path d="M-6.500,-6.500C-6.500,-9 -2,-9 -1.500,-6.500L-2,-1.500C0,-4 5,-3.500 7.500,1.500V6C3,8 -3,8 -6.500,6C-8.500,4 -7.500,-1 -6.500,-6.500ZM-2,-1.500C-2.500,.5 -2,2 -.5,2.500" fill="#fffaf0" stroke="' +
        LINE +
        '" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/>',
      eye: '<circle r="12" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.800"/><path d="M-8.500,0Q0,-8 8.500,0Q0,8 -8.500,0Z" fill="#fff" stroke="' +
        LINE + '" stroke-width="1.700"/><circle r="3" fill="#3a2416"/>',
      ear: '<circle r="12" fill="#fffaf0" stroke="' + LINE +
        '" stroke-width="1.800"/><path d="M-4,-1.500C-4,-7 5,-7.500 5,-1.500C5,2 1,2.500 1,5.500C1,8 -3,8 -3.500,5.500M-1,-1C-1,-3.500 2,-3.500 2,-1" fill="none" stroke="' +
        LINE +
        '" stroke-width="1.800" stroke-linecap="round"/>',
      hope: '<g transform="scale(.42)">' + X.spes[0] + "</g>",
      metus: '<circle r="12.500" fill="#fffaf0" stroke="' + LINE + '" stroke-width="1.800"/><g transform="translate(0 -1) scale(.400)">' + X.metus[0] + "</g>"
    };
var POSE = {
    can: { F: [25, -66], n: [-19, -34], mouth: "open", head: -3 }, ought: { F: [14, -60], n: [-10, -36], mouth: "flat", head: 3, look: [0.6, -0.7] },
    dare: { F: [20, -66], n: [-18, -40], mouth: "flat", brow: 9, lean: 3 }, want:
      { F: [14, -52], n: [8, -50], mouth: "smile", look: [0.6, -0.8], head: -5, blush: 1 },
    hope: { F: [12, -56], n: [6, -54], mouth: "smile", look: [0.4, -1], head: -6 }, order: { F: [38, -56], n: [-14, -34], mouth: "talk", brow: 9 },
    say: { F: [30, -54], n: [-14, -30], mouth: "talk" }, think: { F: [9, -54], n: [6, -36], mouth: "flat", look: [0.6, -0.9], head: -5 },
    know: { F: [20, -78], n: [-12, -34], mouth: "open", look: [0.6, -0.4] }, see:
      { F: [20, -76], n: [-14, -28], mouth: "smile", look: [0.9, 0], lean: 5, fb: 1 },
    hear: { F: [27, -64], n: [-14, -28], mouth: "smile", look: [0.8, -0.2], head: 7, lean: 4, fb: 1 }, glad:
      { F: [22, -70], n: [-22, -66], mouth: "open", blush: 1 },
    "try": { F: [22, -58], n: [-20, -56], mouth: "flat", brow: 9, lean: 5 }, start: { F: [27, -72], n: [-14, -34], mouth: "open", look: [0.6, -0.4] },
    habit: { F: [12, -56], n: [6, -54], mouth: "smile", look: [0.4, -1], head: -6 }, may: { F: [24, -70], n: [-22, -66], mouth: "open", blush: 1 },
    fear: { F: [11, -66], n: [-9, -66], mouth: "o", brow: -14, look: [0.6, -0.6], lean: -4 },
    quest: { F: [28, -58], n: [-14, -30], mouth: "talk", brow: -8 }, doubt: { F: [17, -70], n: [-17, -36], mouth: "flat", brow: -8, look: [0.4, -0.9], head: 6 },
    beg: { F: [30, -50], n: [22, -46], mouth: "talk", brow: -12, lean: 6 }, warn: { F: [27, -78], n: [-14, -34], mouth: "talk", brow: 9 },
    cheer: { F: [27, -84], n: [-24, -50], mouth: "talk", brow: -4 }
  };
/* ex: where the panel stands and how wide it is (x, w: half of it), hear: somebody at the right listens,
   pre: small words before the second verb ("ut", "nē", "cūr"): [[places], sign, seconds] */
function build(q1, q2, o, deny, en, words, ex) {
  var h1, h2, V, t0, cue, i, S, m = q1.m;
  /* "vīsum veniunt": nobody says what they want to see, so there is a fine building before their eyes */
  if (o[0] === "goal" && q2.key === "see" && !q2.pat) {
    q2.pat = { i: -1, lem: "", r: "acc", cs: "acc", kind: "thing", art: "forum", flag: "g", num: 1, adj: [], all: [], prep: "" };
  }
  h1 = Y.times(q1);
  h2 = Y.times(q2);
  if (!h1 || !h2) { return null; }
  ex = ex || {};
  V = (m.S ? h1.AT.A : 0) + 0.75;
  if (ex.hear) { V += 0.6; }
  t0 = V + 0.3;
  cue = words.map(function () { return 0.15; });
  if (m.S) { m.S.all.forEach(function (i) { cue[i] = h1.AT.A; }); }
  [[m.O || m.about, "B"], [m.D, "D"]].forEach(function (z) {
    if (z[0]) { z[0].all.concat(z[0].own ? z[0].own.all : []).forEach(function (i) { cue[i] = h1.AT[z[1]]; }); }
  });
  q1.V.w.forEach(function (i) { cue[i] = V; });
  if (m.no != null) { cue[m.no] = V - 0.3; }
  m.more.forEach(function (x) { x[0].forEach(function (i) { cue[i] = V + 0.25; }); });
  [q2.m.S, q2.m.O, q2.m.D, q2.m.P, q2.m.A, q2.m.C, q2.m.T, q2.m.at, q2.m.to, q2.m.from, q2.m.about, q2.m.N, q2.m.K, q2.m.ship].forEach(function (z) {
    if (!z) { return; }
    z.all.concat(z.own ? z.own.all : [], z.of ? z.of.all : [], z.also ? z.also.all : []).forEach(function (i) { cue[i] = t0 + h2.cue[i]; });
  });
  q2.V.w.forEach(function (i) { cue[i] = t0 + h2.V; });
  q2.m.more.forEach(function (x) { x[0].forEach(function (i) { cue[i] = t0 + h2.V + 0.25; }); });
  (ex.pre || []).forEach(function (x) { x[0].forEach(function (i) { cue[i] = t0 + x[2]; }); });
  if (!ex.deed) { q1.key = "nest"; }
  q1.sub = q2;
  /* (ex.deed: he does not only stand and think of it, he acts) */
  q1.d = { pos: [-150, 0], walk: ex.deed && ex.deed.walk, f: function (s) { if (ex.deed) { s.A.x = s.A.x0; ex.deed.f(s); } play(s, o, deny, !!ex.deed); }, nest: function (c, q, tm) { inner(c, q, tm, q2, h2, t0, o, deny, ex); } };
  h1.V = V;
  h1.cue = cue;
  h1.T = t0 + h2.T;
  S = Y.scene(q1, en, h1);
  S.v[0].act = t0 + h2.V;
  return S;
}
/* the cloud, the bubble or the frame, with the second play in it */
function inner(c, q, tm, q2, h2, t0, o, deny, ex) {
  var s = c.s, g = grp(s.c.fx), b = {}, cc = { v: 0, stg: { W: 424, h: 250 } }, look = q2.V.t === "pr" ? 1 : q2.V.t === "fu" ? 2 : 0,
    HW = ex.w || 142, PW = HW - 16, kind = ex.kind ? ex.kind : /^(say|order)$/.test(o[0]) ? "say" : /^(see|hear)$/.test(o[0]) ?
      "view" : "think",
    z, i, d, tm2, a = s.A;
  a.x = -206 + a.wide / 2;
  if (a.m === 1) { a.x = -160; } else if (/^tu/.test(a.o.who[0])) { a.x += 10; }
  a.x0 = a.x;
  a.f = 1;
  if (ex.hear) {
    d = s.D || s.B;
    d.x = 206 - d.wide / 2 - (d.m > 1 && /^tu/.test(d.o.who[0]) ? 12 : 0);
    d.f = -1;
    b.hear = d;
  }
  b.X = ex.x == null ? BX : ex.x;
  b.w = HW;
  b.g = g;
  b.kind = kind;
  b.look = look;
  if (o[0] === "see") { b.ray = el("path", { fill: "#fff3b0", opacity: 0.55 }, g); }
  if (kind === "think") { b.dots = [4.5, 7.5].map(function (r) { return el("circle", { r: r, fill: "#fffaf0", stroke: LINE, "stroke-width": 1.9 }, g); }); }
  b.p = grp(g);
  d = kind === "think" ? G.puff(HW, 71, HW > 130 ? 15 : 13) : kind === "say" ?
    "M-" + (HW - 12) + ",-66H" + (HW - 12) + "Q" + HW + ",-66 " + HW + ",-54V54Q" + HW + ",66 " + (HW - 12) + ",66H-" + (HW - 12) + "Q-" + HW + ",66 -" + HW +
    ",54V-8L-" + (HW + (ex.hear ? 20 : 28)) + ",-2L-" + HW + ",-26V-54Q-" + HW + ",-66 -" + (HW - 12) + ",-66Z" :
    "M-" + (HW - 6) + ",-66H" + (HW - 6) + "Q" + HW + ",-66 " + HW + ",-60V60Q" + HW + ",66 " + (HW - 6) + ",66H-" + (HW - 6) + "Q-" + HW + ",66 -" + HW + ",60V-60Q-" + HW +
    ",-66 -" + (HW - 6) + ",-66Z";
  b.p.innerHTML = '<path d="' + d + '" fill="' + (kind === "view" ? "#fffdf2" : "#fffaf0") + '" stroke="' + (kind === "view" ? "#a8713c" : LINE) +
    '" stroke-width="' + (kind === "view" ? 5 : 2.4) +
    '" stroke-linejoin="round"/>' + (look === 0 ? photo(PW) : look === 2 ? paper(PW) : "");
  /* nothing of it shows outside */
  z = el("clipPath", { id: "nest" + (++CLIP) }, b.p);
  el("path", { d: look !== 1 ? "M-" + PW + ",-66H" + PW + "V57H-" + PW + "Z" : kind === "say" ? "M-" + HW + ",-66H" + HW + "V66H-" + HW + "Z" : d }, z);
  z = grp(b.p);
  z.setAttribute("clip-path", "url(#nest" + CLIP + ")");
  if (q2.key === "sail") { grp(z, wave()); }
  /* "nōn", "nōlī", "negō": a large red cross behind them, so that no face is crossed out */
  if (deny) { b.cross = grp(z, Sv("M-104,-47L104,47M104,-47L-104,47", LINE, 17) + Sv("M-104,-47L104,47M104,-47L-104,47", "#c1272d", 11)); }
  b.in0 = grp(z);
  ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) { cc[k] = grp(b.in0); });
  tm2 = { AT: h2.AT, V: h2.V, go: h2.go, neg: false, cue: h2.cue, fix: q2.fix };
  if (!q2.fix) {
    z = { v: 0, stg: cc.stg };
    ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) { z[k] = document.createElementNS("http://www.w3.org/2000/svg", "g"); });
    Y.build(z, q2, tm2);
    tm2.fix = q2.fix = Y.tidy(z, tm2);
  }
  Y.build(cc, q2, tm2);
  /* as large as it fits, in the middle */
  i = q2.room || (q2.room = room(cc, q2, h2, HW - 18, look === 1 ? 112 : 107, 0, kind === "think" && look === 1));
  b.z = i[0];
  b.x = i[1];
  b.up = i[2];
  /* the plate of somebody who walks in comes with him, not before */
  if (WALK.test(q2.key)) {
    q2.enter = q2.enter || enter(cc, h2, b);
    cc.row.forEach(function (r, i) { r.t0 = Math.max(r.t0, q2.enter[i]); });
  }
  if (MARK[o[1]] || SIGN[o[1]]) { b.mark = grp(b.p, MARK[o[1]] || SIGN[o[1]]); }
  if (b.mark && deny && o[1] === "arm") { grp(b.mark, Sv("M-9,-9L9,9", LINE, 5.4) + Sv("M-9,-9L9,9", "#c1272d", 3.2)); }
  /* "cūr iuvāre nōllet": the sign of the verb that helps */
  if (ex.help && (MARK[ex.help] || SIGN[ex.help])) {
    b.aid = grp(b.p, MARK[ex.help] || SIGN[ex.help]);
    b.aid.setAttribute("transform", "translate(" + (HW - (kind === "think" ? 34 : 20)) + " -44)");
  }
  /* they keep their colors in a sketch */
  [b.mark, b.cross, b.aid].forEach(function (g) {
    [].forEach.call(g ? g.querySelectorAll("*") : [], function (e) {
      ["fill", "stroke"].forEach(function (k) { if (e.getAttribute(k)) { e.style[k] = e.getAttribute(k); } });
    });
  });
  b.c = cc;
  c.sub = s.sub = { q: q2, pre: ex.pre, x: b.X + b.x, z: b.z, t0: t0, V: h2.V, row: cc.row,
    top: 41 - 14 * (Math.min(1.32, Math.max(1, 0.62 / (c.stg.h / 250 || 1))) - 1), vb: new G.Verb(c.top, G.esc(Y.clean(q2.V.text)))};
  s.nest = b;
}
/* when each of the plates has its figure inside the window */
function enter(c, h, b) {
  var t, r = c.row.map(function () { return -1; });
  for (t = 0; t < h.V + 2; t += 0.1) {
    Y.frame(c, t, t, t);
    c.row.forEach(function (o, i) { if (r[i] < 0 && Math.abs(b.x + o.x * b.z) < b.w - 14) { r[i] = t; } });
  }
  return r;
}
/* how much room the second play takes: [its size, how far it is moved, how far it is lifted]
   (round: in a cloud, which is narrow at the bottom) */
function room(c, q, h, F, up1, z0, round) {
  var s = c.s, l = 0, r = 0, up = 0, z, T0, k, broad;
  function see(e) {
    var x, w;
    if (!e || (e.folk ? e.figs[0].root.style.display === "none" : !e.now || e.now[2] < 0.1)) { return; }
    if (q.key === "lie" && e.m > 1 && s.span) { return; }
    x = e.folk ? (e.p.x == null ? e.x : e.p.x) + (e.p.ddx || 0) : e.now[0];
    if (z0 && e.folk && (q.key === "lie" || q.key === "fall")) {
      /* (a panel shows them whole, head and feet) */
      l = Math.min(l, e.x - (q.key === "fall" ? 44 : e.m === 1 && e.o.adj && e.o.adj.length ? 108 : 84));
      r = Math.max(r, e.x + (q.key === "fall" ? 100 + 40 * (e.m - 1) : e.m > 1 ? 124 : 64));
      up = Math.max(up, q.key === "fall" ? 90 : 122 + 26 * (e.m - 1));
      return;
    }
    if (q.key === "lie" && e.folk) { l = e.x - (e.m > 1 ? 60 : 80); r = e.x + (e.m > 1 ? 118 : 52); up = 122; return; }
    w = e.folk ? e.wide / 2 + 6 : Math.max(e.w * e.now[2], e.block && e.block.style.display !== "none" ? 58 : 0) / 2 + (e.fl === "a" ? 4 : 18);
    l = Math.min(l, x - w);
    r = Math.max(r, x + w);
    up = Math.max(up, GY + (e.folk ? (TALL.test(e.o.who.join(" ")) ? 20 : 12) - e.top()[1] : e.up * e.now[2] - e.now[1]));
  }
  l = 999;
  r = -999;
  /* (in a panel whoever walks in comes from outside of it) */
  for (k = z0 && WALK.test(q.key) ? 3 : 0; k < 4; k++) {
    T0 = h.V + [0, 0.8, 1.6, 3][k];
    Y.frame(c, T0, T0, T0);
    [s.A, s.B, s.D, s.C, s.to, s.from, s.K, s.at && s.at.a ? s.at : null].concat(s.R ? [s.R.ent, s.R.both, s.R.suit] : [],
      s.own.map(function (o) { return o.back ? null : o.w; })).forEach(see);
  }
  /* (a door, a way that is drawn, a bubble) */
  [s.span, s.puff].forEach(function (e) { if (e) { l = Math.min(l, e[0]); r = Math.max(r, e[1]); up = Math.max(up, e[2]); } });
  /* (the hand of "hoc" that points to a thing) */
  s.signs.forEach(function (g) {
    var e = g.e, d;
    if (g.hand && z0 && e && e.folk) {
      d = (e.p.x == null ? e.x : e.p.x) - (e.f > 0 || e.m > 1 && e === s.A ? 1 : -1) * (e.wide / 2 + (g.hand === "near" ? 15 : 34) + 4);
      l = Math.min(l, d - 20);
      r = Math.max(r, d + 20);
    }
    if (!g.hand || !e || e.folk || !e.now || e.now[2] < 0.1 || (e === s.B && s.D && s.D.folk)) { return; }
    d = e.w * e.now[2] / 2 + (g.hand === "near" ? 38 : 57);
    if (e.now[0] < -20) { l = Math.min(l, e.now[0] - d); } else { r = Math.max(r, e.now[0] + d); }
  });
  /* (what somebody is like, in a round beside them) */
  if (q.badges && s.A && s.A.folk && s.signs.some(function (g) { return !g.hand && g.e === s.A; })) { l -= 24; }
  if (z0 && q.key === "stray") { l = s.A.x - 78 - s.A.wide / 2; r = s.A.x + 78 + s.A.wide / 2; }
  if (q.key === "be" && s.R && s.R.sign) { l = Math.min(l, s.rx - 38); r = Math.max(r, s.rx + 38); }
  if (s.Ng) { l = Math.min(l, s.nx - 50); r = Math.max(r, s.nx + 50); }
  if (/^(say|tell|call|warn|greet|praise|blame|recite|think|know|long|seek|await|ask|love|rejoice|be|hush|can|wish)$/.test(q.key)) { up = Math.max(up, 142); }
  l = Math.max(-212, l);
  r = Math.min(212, r);
  up1 = low0(q) ? (up1 || 112) - 8 : up1 || 112;
  /* (what stands broad on the ground would lose its corners in a cloud) */
  broad = round && s.span && s.span[3];
  if (broad) { F -= 26; up1 -= 10; }
  z = clamp(Math.min(2 * F / (r - l), up1 / up), z0 || (F < 124 ? 0.44 : 0.52), 0.86);
  return [z, clamp(-(l + r) / 2 * z, -F - l * z, F - r * z), broad ? 10 : 0];
}
var WALK = /^(come|run|flee|leave|leave2|goout|goin|return|cross|stroll|send|sail|lead|drag|follow)$/;
/* with a crown, a helmet, a hat or hair put up */
var TALL = /rex|regina|miles|dux|hostis|custos|agricola|puella|femina|mater|filia|soror|illa|sacerdos|tyrannus/;
/* marks under the feet, or water */
function low0(q) { return /^(stay|stand|sail)$/.test(q.key); }
function clamp(v, a, b) { return a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)); }
function photo(W) {
  return '<path d="M-' + W + ",-52H" + W + "V57H-" + W + 'Z" fill="#ecd9b0" stroke="#7a5a34" stroke-width="1.600"/>' + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (z) {
    var x = z[0] * (W + 3), y = z[1] < 0 ? -55 : 60;
    return '<path d="M' + x + "," + y + "h" + -18 * z[0] + "L" + x + "," + (y - 18 * z[1]) + 'Z" fill="#8a6a44" stroke="#5f4526" stroke-width="1"/>';
  }).join("");
}
function paper(W) {
  var h = "", i;
  for (i = -Math.floor((W - 4) / 18); i <= (W - 4) / 18; i++) { h += "M" + i * 18 + ",-52V57"; }
  for (i = 0; i < 6; i++) { h += "M-" + W + "," + (-45 + i * 19) + "H" + W; }
  return '<path d="M-' + W + ",-52H" + W + "V57H-" + W + 'Z" fill="#fbf5e2" stroke="#9db3cf" stroke-width="1.200"/><path d="' + h +
    '" fill="none" stroke="#9db3cf" stroke-width=".700" opacity=".600"/>';
}
function wave() {
  return '<path d="M-158,46Q-148,38 -138,46T-118,46T-98,46T-78,46T-58,46T-38,46T-18,46T2,46T22,46T42,46T62,46T82,46T102,46T122,46T142,46T162,46V80H-158Z" fill="#7fb6cf" stroke="#3f7f9e" stroke-width="1.500"/>';
}
function play(s, o, deny, acts) {
  var a = s.A, b = s.nest, c = s.sub, p = POSE[o[0]] || POSE.think, v = u(s.q, -0.05, 0.3), h, on = u(s.t, c.t0 - 0.2, c.t0 + 0.2, E.back), q = s.t - c.t0 - c.V, talk, x0,
    y0;
  if (!acts) {
  a.p.F = T.mix2([15.5, -23], p.F, v);
  a.p.n = T.mix2([-16, -23], p.n, v);
  if (p.fb) { a.p.fb = 1; }
  a.p.look = p.look && v > 0.3 ? p.look : [0.8, 0];
  a.p.head = (p.head || 0) * v;
  a.p.lean = (p.lean || 0) * v;
  if (p.brow) { a.p.brow = p.brow * v; }
  if (p.blush) { a.p.blush = mix(0.42, p.blush, v); }
  talk = p.mouth === "talk";
  a.p.mouth = v < 0.3 ? "smile" : talk ? (Math.sin(s.L * 9) > -0.2 ? "open" : "o") : p.mouth;
  if (deny) {
    x0 = u(q, 0.7, 0.9) * (1 - u(q, 2, 2.3));
    a.p.head = 10 * Math.sin(q * 8) * x0 + (a.p.head || 0) * (1 - x0);
    if (q > 0.7 && !talk) {
      a.p.mouth = "frown";
      a.p.look = [0.3, 0.2];
      if (o[0] === "can" || o[0] === "want") { a.p.F = T.mix2(p.F, [19, -30], u(q, 0.7, 1)); a.p.n = T.mix2(p.n, [-19, -30], u(q, 0.7, 1)); }
    }
  } else if (q > 1.6 && /^(glad|can|want|hope)$/.test(o[0])) {
    a.p.eyes = "happy";
    a.p.mouth = "open";
  }
  a.commit(s.L);
  a.done = true;
  }
  if (b.hear) {
    /* whoever listens looks up at the words, and nods or shrinks back */
    b.hear.p.look = [0.6, -0.4];
    b.hear.p.head = -4 + (deny ? 0 : 7 * Math.max(0, Math.sin(q * 6)) * u(q, 1, 1.2) * (1 - u(q, 2.2, 2.5)));
    if (q > 1) { b.hear.p.mouth = deny ? "o" : "open"; }
  }
  h = a.pt(16, -72);
  b.g.style.display = on > 0.01 ? "" : "none";
  x0 = b.X;
  y0 = BY + (b.kind === "think" ? 1.4 * Math.sin(s.L * 1.5) : 0);
  /* it opens from the head */
  b.p.setAttribute("transform", "translate(" + n(mix(h[0] + 20, x0, Math.min(1, on))) + " " + n(mix(h[1], y0, Math.min(1, on))) + ") scale(" +
    n(Math.max(0.001, on)) + ")");
  if (b.dots) {
    /* two small clouds on the way from the head to the large one, where there is room for them */
    h = a.top();
    x0 = h[0] + 27;
    b.dots.forEach(function (e, i) {
      e.style.display = x0 + i * 16 < b.X - b.w + 4 ? "" : "none";
      e.setAttribute("cx", n(mix(x0, b.X - b.w + 2, i ? 0.6 : 0.08)));
      e.setAttribute("cy", n(h[1] + (i ? 5 : 15) + 1.2 * Math.sin(s.L * 1.7 + i)));
    });
  }
  if (b.ray) {
    x0 = a.pt(14, -72);
    b.ray.setAttribute("d", "M" + n(x0[0] + 6) + "," + n(x0[1]) + "L" + (b.X - b.w) + "," + (BY - 60) + "V" + (BY + 60) + "Z");
    b.ray.setAttribute("opacity", n(0.6 * u(s.t, c.t0, c.t0 + 0.3)));
  }
  if (o[0] === "hear") { s.air.waves("snd", v, b.X - b.w - 6, GY - 74, -1); }
  if (b.mark) {
    b.mark.setAttribute("transform", "translate(" + (8 - b.w) + " -50) scale(" + n(Math.max(0.001, 1.35 * G.pop(s.t, c.t0 + 0.15) * (1 + 0.05 * Math.sin(s.L * 3)))) + ")");
  }
  b.in0.setAttribute("transform", "translate(" + n(b.x) + " " + n(FL - (b.up || 0) - (/^(lie|fall)$/.test(s.sub.q.key) && b.look !== 1 ? s.sub.q.key === "lie" ? 22 : 17 : low0(s.sub.q) ? 9 : b.look === 1 ? 0 : 6) - BY - GY * b.z) + ") scale(" + n(b.z) + ")");
  Y.frame(b.c, Math.max(0, s.t - c.t0), s.L, Math.max(0, s.tt - c.t0));
  if (b.cross) {
    x0 = u(q, 0.8, 1.05, E.back);
    b.cross.setAttribute("transform", "scale(" + n(Math.max(0.001, x0 * (b.w < 142 ? (b.w - 24) / 118 : 1))) + " " + n(Math.max(0.001, x0)) + ")");
    b.cross.setAttribute("opacity", 0.75);
  }
}
/* ---------- every deed that is played small: what hangs in the air stands clear of the faces */
/* a cloud of thought begins where the head ends; s.puff: the room it takes */
function clear(s) {
  if (s.air.small) { return; }
  s.air.small = 1;
  s.air.think = function (key, on, x, y, dir, pic, more) {
    var a = s.A, z = s.cloud ? 1.42 : 1, q;
    if (a.folk && dir > 0) { x = Math.max(x, a.pt(0, -72)[0] + 31 * a.figs[0].sz + 54 * z - (z > 1 ? 88 : 58)); }
    q = T.Air.prototype.think.call(this, key, on, x, y, dir, pic, more);
    if (this.it[key]) { s.puff = [q[0] - 56 * z, q[0] + 56 * z, GY - q[1] + 41 * z]; }
    return q;
  };
}
/* an idea in his hands: he holds it lower and farther out, so that his face stays free */
function lower(s, k) {
  var a = s.A, b = s.B, d, v = k === "take" ? u(s.q, 0.55, 0.85) : 1, go, x;
  if (!a.folk || !b || b.folk || b.fl !== "a" || b.now[2] < 0.1) { return; }
  d = b.x >= a.x ? 1 : -1;
  if (k === "take") {
    go = (a.off(0) * a.f + 12) * u(s.q, -0.1, 0.55);
    a.p.x -= d * go;
    if (a.done) { a.commit(s.L); b.at(b.now[0] - d * go * v, b.now[1], b.now[2]); }
  } else { d = a.f; }
  if (!a.done || v <= 0) { return; }
  x = 29 * a.figs[0].sz + 0.46 * b.w * b.now[2] - d * (b.now[0] - a.pt(0, -72)[0]);
  if (x > 0) { b.at(b.now[0] + d * Math.min(24, x) * v, b.now[1] + 8 * v, b.now[2], 3 * Math.sin(s.L * 1.6)); }
}
/* the scroll he reads from: below the chin */
function scroll(s) {
  var a = s.A, g = s.air.it.scroll, h;
  if (!a.folk || !g || g.style.display === "none") { return; }
  a.p.F = [33, -29];
  a.p.n = [15, -29];
  a.commit(s.L);
  h = a.pt(26, -31);
  s.air.pic("scroll", "", h[0], h[1], 1.05, 1, 0, s.c.front);
}
["read", "think", "know", "long", "await", "seek", "have", "take"].forEach(function (k) {
  var d = A.FX[k], f = d && d.f;
  if (!f) { return; }
  d.f = function (s) {
    if (s.inner) { clear(s); }
    f(s);
    if (s.inner && k === "read") { scroll(s); }
    if (s.inner && /^(have|take)$/.test(k)) { lower(s, k); }
  };
});
A.Nest = { build: build, same: same, main: main, infin: infin, twoWords: twoWords, OUT: OUT, MARK: MARK, POSE: POSE, room: room, photo: photo, paper: paper, wave: wave, low0: low0 };
})(window);
